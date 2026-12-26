import { normalizeEmail } from './superadmin-config';

export type VerifiedGoogleProfile = {
  sub: string;
  email: string;
  email_verified: true;
  name?: string;
  picture?: string;
};

/** Require Google's explicit email_verified claim; an email string alone is not enough. */
export function isVerifiedGoogleProfile(profile: unknown): profile is VerifiedGoogleProfile {
  if (!profile || typeof profile !== 'object') return false;
  const candidate = profile as Record<string, unknown>;
  return (
    typeof candidate.sub === 'string' &&
    candidate.sub.length > 0 &&
    typeof candidate.email === 'string' &&
    normalizeEmail(candidate.email) !== null &&
    candidate.email_verified === true
  );
}
