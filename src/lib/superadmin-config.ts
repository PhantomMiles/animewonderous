/** Server-side configuration and pure authorization rules for global administrators. */

export type GlobalUserRole = 'USER' | 'SUPERADMIN';

export type SuperAdminRecord = {
  email: string | null;
  emailVerified: Date | null;
  role: GlobalUserRole;
  banned: boolean;
};

export function normalizeEmail(email: string | null | undefined): string | null {
  const normalized = email?.trim().toLowerCase();
  if (!normalized) return null;
  const at = normalized.indexOf('@');
  const domain = normalized.slice(at + 1);
  if (at <= 0 || at !== normalized.lastIndexOf('@') || !domain.includes('.') || domain.startsWith('.') || domain.endsWith('.')) {
    return null;
  }
  return normalized;
}

export function parseSuperAdminEmails(value: string | undefined): ReadonlySet<string> {
  return new Set(
    (value ?? '')
      .split(',')
      .map((email) => normalizeEmail(email))
      .filter((email): email is string => email !== null),
  );
}

/** Old/missing token versions are invalid. */
export function isAuthVersionCurrent(tokenVersion: unknown, databaseVersion: number): boolean {
  return (
    typeof tokenVersion === 'number' &&
    Number.isSafeInteger(tokenVersion) &&
    tokenVersion >= 0 &&
    tokenVersion === databaseVersion
  );
}

export function getSuperAdminEmails(): ReadonlySet<string> {
  return parseSuperAdminEmails(process.env.SUPERADMIN_EMAILS);
}

export function isSuperAdminEmail(
  email: string | null | undefined,
  allowlist: ReadonlySet<string> = getSuperAdminEmails(),
): boolean {
  const normalized = normalizeEmail(email);
  return normalized !== null && allowlist.has(normalized);
}

export function resolveSuperAdminRole(
  email: string | null | undefined,
  emailVerified: Date | null | undefined,
  allowlist: ReadonlySet<string> = getSuperAdminEmails(),
): GlobalUserRole {
  return emailVerified && isSuperAdminEmail(email, allowlist) ? 'SUPERADMIN' : 'USER';
}

export function isAuthorizedSuperAdmin(
  user: SuperAdminRecord | null | undefined,
  allowlist: ReadonlySet<string> = getSuperAdminEmails(),
): boolean {
  return Boolean(
    user &&
      !user.banned &&
      user.role === 'SUPERADMIN' &&
      user.emailVerified &&
      isSuperAdminEmail(user.email, allowlist),
  );
}
