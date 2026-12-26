# Google sign-in and global SUPERADMIN setup

Animewonderous keeps its existing username/password login and adds Google OAuth as a second sign-in method. Google is also the trusted mailbox-ownership proof used before an allowlisted account can become a global SUPERADMIN.

## Server environment

Set these variables in local development and in each Vercel environment where Google sign-in should be enabled:

```env
AUTH_GOOGLE_ID=<Google OAuth Web client ID>
AUTH_GOOGLE_SECRET=<Google OAuth Web client secret>
SUPERADMIN_EMAILS="josephineelonye@gmail.com,animewonderous@gmail.com"
```

Keep `AUTH_GOOGLE_SECRET` and `SUPERADMIN_EMAILS` server-only. Do not prefix them with `NEXT_PUBLIC_`.

Google is registered only when both Google OAuth variables are present. Username/password login remains available for ordinary users. When `SUPERADMIN_EMAILS` is configured, those allowlisted accounts must use Google; if Google OAuth is not configured, their sign-in fails closed.

## Google Cloud OAuth client

Create an OAuth client with application type **Web application**. Add the following authorized JavaScript origins:

- `http://localhost:3000`
- `https://animewonderous.vercel.app`

Add these authorized redirect URIs:

- `http://localhost:3000/api/auth/callback/google`
- `https://animewonderous.vercel.app/api/auth/callback/google`

Register any additional custom or preview domain callback as an exact URI in Google Cloud. Do not use wildcards.

## Identity and account-linking behavior

- Google sign-in requires a non-empty Google subject, an email address, and Google's explicit `email_verified: true` profile claim.
- The Google subject is persisted in the existing Prisma `Account` table. The Google access token, refresh token and ID token are not stored because Animewonderous only needs authentication.
- If a verified Google email matches one existing Animewonderous user, the Google identity is linked to that user.
- If there is no matching user, a new user is created with a readable username derived from the verified Google name/email plus a suffix from Google's stable subject ID; collisions are checked case-insensitively. No password is created.
- If more than one case-insensitive email match exists, Google linking fails closed. Resolve duplicate case-variant accounts before retrying.
- When Google claims an existing email whose `emailVerified` was null, the old password is cleared and the user's `authVersion` is incremented. This prevents an unverified registration made by someone else from retaining a valid password or JWT after the mailbox owner proves ownership through Google.
- Existing username/password login remains available for regular users. The two emails in `SUPERADMIN_EMAILS` must sign in with Google; the Credentials provider refuses password sign-in for those allowlisted addresses.
- Google verification sets `User.emailVerified`. Only an allowlisted, verified email is eligible for the `SUPERADMIN` role.

## Existing session invalidation

The additive migration `20261226185000_add_user_auth_version` adds `User.authVersion` with a default of zero. JWTs carry that value. On every subsequent JWT session access, Auth.js compares the token version with the current database value and rejects the token if it is absent, malformed, stale, or the user has been banned.

As a result, deploying this version invalidates JWTs issued by the previous build once they are next used. All users may need to sign in again once after rollout. When Google claims an unverified email record, the version is incremented and all previously issued sessions for that account are revoked immediately.

The migration is additive and non-destructive. Do not apply it to Production until it has been reviewed and tested against a dedicated development database.

## Profile input hardening

The existing profile-update Server Action builds an explicit field allowlist before passing data to Prisma. Runtime payload keys such as `role`, `email`, `emailVerified`, `password`, `banned` and `authVersion` are discarded, regardless of the TypeScript type supplied by a browser. A forged-profile regression test covers this boundary.

## Authorization

The allowlist is authoritative. Server-side authorization requires all of the following:

1. An authenticated Animewonderous user ID.
2. A current database user row.
3. `role === 'SUPERADMIN'`.
4. A verified email.
5. Exact, normalized membership in `SUPERADMIN_EMAILS`.
6. `banned === false`.

All pages under `/admin` are checked by `src/app/admin/layout.tsx`. Server Actions and the ticket check-in API call the shared `requireSuperAdmin` / `isSuperAdminUserId` guards independently. A role or email supplied by the browser is never trusted.

## Schema generation and migration

The existing `User.username` field is unchanged. Google-only users receive a readable, collision-checked username in the server-side provisioning transaction. The new `User.authVersion` field requires the additive migration `20261226185000_add_user_auth_version`. Regenerate Prisma Client after pulling the branch with `npx prisma generate`. Do not run database migration or integration commands until the local Prisma DNS/network issue is resolved and the target is an isolated development database.

## Test status and remaining operational checks

The pure authorization and Google-profile tests live in `tests/superadmin-google-auth.test.ts`. Run them with the repository's `npm test` after installing dependencies. Also run `npx tsc --noEmit` and `npm run lint`.

The live OAuth callback cannot be validated until the Google OAuth client credentials are added and the database host resolves from the runtime. Do not treat a local mock as proof of a real Google token exchange.
