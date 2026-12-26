export type SafeProfileUpdate = {
  image?: string;
  banner?: string;
  name?: string;
  username?: string;
};

/**
 * Construct a strict profile-update allowlist from untrusted runtime input.
 * TypeScript types are not a security boundary for Server Action arguments:
 * callers can forge extra keys such as role, email, password or banned.
 */
export function sanitizeProfileUpdate(input: unknown): SafeProfileUpdate {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Invalid profile update.');
  }

  const value = input as Record<string, unknown>;
  const result: SafeProfileUpdate = {};

  for (const key of ['image', 'banner'] as const) {
    const candidate = value[key];
    if (candidate === undefined) continue;
    if (typeof candidate !== 'string' || candidate.length > 2048) {
      throw new Error(`Invalid ${key} value.`);
    }
    result[key] = candidate;
  }

  if (value.name !== undefined) {
    if (typeof value.name !== 'string' || value.name.trim().length > 80) {
      throw new Error('Name must be 80 characters or fewer.');
    }
    result.name = value.name.trim();
  }

  if (value.username !== undefined) {
    if (
      typeof value.username !== 'string' ||
      !/^[a-zA-Z0-9_]{3,30}$/.test(value.username.trim())
    ) {
      throw new Error('Username must contain 3–30 letters, numbers or underscores.');
    }
    result.username = value.username.trim();
  }

  if (Object.keys(result).length === 0) {
    throw new Error('No valid profile fields were provided.');
  }

  return result;
}
