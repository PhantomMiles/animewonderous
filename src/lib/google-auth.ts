import 'server-only';
import { prisma } from './prisma';
import {
  getSuperAdminEmails,
  normalizeEmail,
  resolveSuperAdminRole,
} from './superadmin-config';
import type { VerifiedGoogleProfile } from './google-profile';

function isUniqueConstraintError(error: unknown): boolean {
  return Boolean(
    error &&
      typeof error === 'object' &&
      'code' in error &&
      error.code === 'P2002',
  );
}

/**
 * Persist Google identity with the existing Account and User models. The site
 * uses JWT sessions, so no Prisma Adapter is needed. Google OAuth tokens are
 * deliberately not stored: the app uses Google for authentication only.
 */
export async function provisionGoogleIdentity(input: {
  providerAccountId: string;
  accountType: string;
  profile: VerifiedGoogleProfile;
}) {
  const email = normalizeEmail(input.profile.email);
  if (!email || !input.providerAccountId || input.providerAccountId !== input.profile.sub) {
    throw new Error('The Google identity could not be verified.');
  }

  const allowlist = getSuperAdminEmails();
  const now = new Date();
  const accountWhere = {
    provider_providerAccountId: {
      provider: 'google',
      providerAccountId: input.providerAccountId,
    },
  };

  // Retry once after a uniqueness race (two first logins can arrive together).
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      return await prisma.$transaction(async (tx) => {
        const linkedAccount = await tx.account.findUnique({
          where: accountWhere,
          include: { user: true },
        });

        if (linkedAccount) {
          const linkedUser = linkedAccount.user;
          if (linkedUser.banned) throw new Error('This account is unavailable.');

          const emailOwners = await tx.user.findMany({
            where: {
              email: { equals: email, mode: 'insensitive' },
              NOT: { id: linkedUser.id },
            },
            select: { id: true },
            take: 2,
          });
          if (emailOwners.length > 0) {
            throw new Error('This Google email is already associated with another Animewonderous account.');
          }

          return tx.user.update({
            where: { id: linkedUser.id },
            data: {
              email,
              emailVerified: now,
              // If the email had never been verified before Google linked it,
              // the old password may belong to someone who registered using
              // this email without proving ownership. Disable that password.
              ...(linkedUser.emailVerified ? {} : { password: null, authVersion: { increment: 1 } }),
              role: allowlist.size > 0
                ? resolveSuperAdminRole(email, now, allowlist)
                : linkedUser.role,
              name: linkedUser.name ?? input.profile.name ?? undefined,
              image: linkedUser.image ?? input.profile.picture ?? undefined,
            },
          });
        }

        const matchingUsers = await tx.user.findMany({
          where: { email: { equals: email, mode: 'insensitive' } },
          take: 2,
        });
        if (matchingUsers.length > 1) {
          throw new Error('Multiple Animewonderous accounts use this email address. Contact support before linking Google.');
        }

        let user = matchingUsers[0];
        if (user?.banned) throw new Error('This account is unavailable.');

        if (user) {
          user = await tx.user.update({
            where: { id: user.id },
            data: {
              email,
              emailVerified: now,
              // A verified Google mailbox takes ownership of an unverified
              // local email record. Remove any password set before ownership
              // was established so an email squatter cannot keep access.
              ...(user.emailVerified ? {} : { password: null, authVersion: { increment: 1 } }),
              role: allowlist.size > 0
                ? resolveSuperAdminRole(email, now, allowlist)
                : user.role,
              name: user.name ?? input.profile.name ?? undefined,
              image: user.image ?? input.profile.picture ?? undefined,
            },
          });
        } else {
          // Give Google-only users a readable username derived from their
          // Google name/email, with a deterministic Google-subject suffix.
          // Also check case-insensitively because PostgreSQL's unique text
          // constraint is case-sensitive by default.
          const sourceName = input.profile.name ?? email.split('@')[0] ?? 'wonderous-user';
          const baseUsername =
            sourceName
              .normalize('NFKD')
              .replace(/[\u0300-\u036f]/g, '')
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '_')
              .replace(/^_+|_+$/g, '')
              .slice(0, 20) || 'wonderous_user';
          const suffix = input.providerAccountId.slice(-8).toLowerCase().replace(/[^a-z0-9]/g, '');
          let username = `${baseUsername}_${suffix || 'google'}`;
          let collisionIndex = 1;

          while (await tx.user.findFirst({
            where: { username: { equals: username, mode: 'insensitive' } },
            select: { id: true },
          })) {
            collisionIndex += 1;
            if (collisionIndex > 100) {
              throw new Error('Could not allocate a unique Animewonderous username.');
            }
            username = `${baseUsername.slice(0, 25 - String(collisionIndex).length)}_${suffix || 'google'}_${collisionIndex}`;
          }

          user = await tx.user.create({
            data: {
              username,
              email,
              emailVerified: now,
              role: resolveSuperAdminRole(email, now, allowlist),
              name: input.profile.name ?? null,
              image: input.profile.picture ?? null,
            },
          });
        }

        await tx.account.create({
          data: {
            userId: user.id,
            type: input.accountType,
            provider: 'google',
            providerAccountId: input.providerAccountId,
          },
        });

        return user;
      });
    } catch (error) {
      if (!isUniqueConstraintError(error) || attempt === 1) throw error;
    }
  }

  throw new Error('Google sign-in could not be completed.');
}
