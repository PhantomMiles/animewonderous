import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import Google from 'next-auth/providers/google';
import bcrypt from 'bcryptjs';
import { prisma } from './lib/prisma';
import type { UserRole } from './generated/prisma/client';
import {
  getSuperAdminEmails,
  isAuthVersionCurrent,
  isSuperAdminEmail,
  normalizeEmail,
  resolveSuperAdminRole,
} from './lib/superadmin-config';
import {
  isVerifiedGoogleProfile,
} from './lib/google-profile';
import { provisionGoogleIdentity } from './lib/google-auth';

const googleClientId = process.env.AUTH_GOOGLE_ID;
const googleClientSecret = process.env.AUTH_GOOGLE_SECRET;

const providers = [
  CredentialsProvider({
    name: 'Credentials',
    credentials: {
      username: { label: 'Username', type: 'text' },
      password: { label: 'Password', type: 'password' },
    },
    async authorize(credentials) {
      if (
        !credentials?.username ||
        typeof credentials.username !== 'string' ||
        !credentials?.password ||
        typeof credentials.password !== 'string'
      ) {
        return null;
      }

      const user = await prisma.user.findUnique({
        where: { username: credentials.username },
      });

      if (!user || !user.password || user.banned) return null;

      // The two allowlisted global administrators must authenticate through
      // Google, not a password that may have been registered before mailbox
      // ownership was verified. Normal members keep username/password login.
      const allowlist = getSuperAdminEmails();
      if (allowlist.size > 0 && isSuperAdminEmail(user.email, allowlist)) return null;

      const isValid = await bcrypt.compare(credentials.password, user.password);
      if (!isValid) return null;

      let role = user.role;
      if (allowlist.size > 0) {
        const expectedRole = resolveSuperAdminRole(user.email, user.emailVerified, allowlist);
        if (expectedRole !== user.role) {
          const updated = await prisma.user.update({
            where: { id: user.id },
            data: { role: expectedRole },
          });
          role = updated.role;
        }
      }

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image,
        username: user.username,
        role,
        authVersion: user.authVersion,
      };
    },
  }),
  ...(googleClientId && googleClientSecret
    ? [
        Google({
          clientId: googleClientId,
          clientSecret: googleClientSecret,
          authorization: {
            params: {
              scope: 'openid email profile',
            },
          },
        }),
      ]
    : []),
];

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,
  trustHost: true,
  providers,
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider !== 'google') return true;

      // A Google email is trusted only when Google explicitly marks it verified.
      if (
        !isVerifiedGoogleProfile(profile) ||
        account.providerAccountId !== profile.sub ||
        normalizeEmail(user.email) !== normalizeEmail(profile.email)
      ) {
        return false;
      }

      const linkedAccount = await prisma.account.findUnique({
        where: {
          provider_providerAccountId: {
            provider: 'google',
            providerAccountId: account.providerAccountId,
          },
        },
        include: { user: { select: { banned: true } } },
      });
      if (linkedAccount?.user.banned) return false;

      if (!linkedAccount) {
        const existingUsers = await prisma.user.findMany({
          where: { email: { equals: profile.email, mode: 'insensitive' } },
          select: { banned: true },
          take: 2,
        });
        // Case-variant duplicate accounts are ambiguous; fail closed instead of
        // linking a verified Google identity to an arbitrary local account.
        if (existingUsers.length > 1 || existingUsers[0]?.banned) return false;
      }

      return true;
    },
    async jwt({ token, user, account, profile, trigger, session }) {
      if (account?.provider === 'google') {
        if (!isVerifiedGoogleProfile(profile) || account.providerAccountId !== profile.sub) {
          return null;
        }

        const databaseUser = await provisionGoogleIdentity({
          providerAccountId: account.providerAccountId,
          accountType: account.type,
          profile,
        });

        token.id = databaseUser.id;
        token.role = databaseUser.role;
        token.username = databaseUser.username;
        token.email = databaseUser.email;
        token.name = databaseUser.name;
        token.picture = databaseUser.image;
        token.authVersion = databaseUser.authVersion;
      } else if (user) {
        token.id = user.id;
        token.role = (user as { role?: UserRole }).role;
        token.username = (user as { username?: string }).username;
        token.authVersion = user.authVersion;
      }

      // Client session updates may change presentation fields, never identity,
      // email, username or authorization claims.
      if (trigger === 'update' && session) {
        if (typeof session.image === 'string') token.picture = session.image;
        if (typeof session.name === 'string') token.name = session.name;
      }

      // Recheck every persisted JWT against the current user row. This
      // invalidates old sessions after an unverified email is claimed through
      // Google's verified identity, and also revokes sessions for banned users.
      if (!account && !user && typeof token.id === 'string') {
        const currentUser = await prisma.user.findUnique({
          where: { id: token.id },
          select: { authVersion: true, banned: true },
        });
        if (
          !currentUser ||
          currentUser.banned ||
          !isAuthVersionCurrent(token.authVersion, currentUser.authVersion)
        ) {
          return null;
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as UserRole;
        session.user.username = token.username as string;
        if (token.picture) session.user.image = token.picture as string;
        if (token.name) session.user.name = token.name as string;
      }
      return session;
    },
  },
  pages: {
    signIn: '/',
  },
  session: {
    strategy: 'jwt',
  },
});
