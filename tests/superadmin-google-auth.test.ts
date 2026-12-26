import { describe, expect, it } from 'vitest';
import {
  isAuthVersionCurrent,
  isAuthorizedSuperAdmin,
  isSuperAdminEmail,
  normalizeEmail,
  parseSuperAdminEmails,
  resolveSuperAdminRole,
} from '../src/lib/superadmin-config';
import { isVerifiedGoogleProfile } from '../src/lib/google-profile';
import { sanitizeProfileUpdate } from '../src/lib/profile-input';

const ADMIN_EMAILS = parseSuperAdminEmails(
  'josephineelonye@gmail.com, animewonderous@gmail.com',
);

describe('global SUPERADMIN allowlist', () => {
  it('normalizes case and whitespace', () => {
    expect(normalizeEmail('  JOSEPHINEELONYE@GMAIL.COM ')).toBe('josephineelonye@gmail.com');
  });

  it('ignores malformed and empty allowlist entries', () => {
    expect(parseSuperAdminEmails(' , bad-address, ADMIN@example.com ,, ')).toEqual(
      new Set(['admin@example.com']),
    );
  });

  it('matches exact email addresses only', () => {
    expect(isSuperAdminEmail('JosephineElonye@gmail.com', ADMIN_EMAILS)).toBe(true);
    expect(isSuperAdminEmail('josephineelonye+fake@gmail.com', ADMIN_EMAILS)).toBe(false);
    expect(isSuperAdminEmail('attacker@gmail.com', ADMIN_EMAILS)).toBe(false);
    expect(isSuperAdminEmail(null, ADMIN_EMAILS)).toBe(false);
  });

  it('grants the role only when the allowlisted email is verified', () => {
    expect(resolveSuperAdminRole('josephineelonye@gmail.com', new Date(), ADMIN_EMAILS)).toBe('SUPERADMIN');
    expect(resolveSuperAdminRole('josephineelonye@gmail.com', null, ADMIN_EMAILS)).toBe('USER');
    expect(resolveSuperAdminRole('attacker@gmail.com', new Date(), ADMIN_EMAILS)).toBe('USER');
  });

  it('requires role, verified email, allowlist membership and an unbanned account', () => {
    const valid = {
      email: 'animewonderous@gmail.com',
      emailVerified: new Date(),
      role: 'SUPERADMIN' as const,
      banned: false,
    };
    expect(isAuthorizedSuperAdmin(valid, ADMIN_EMAILS)).toBe(true);
    expect(isAuthorizedSuperAdmin({ ...valid, role: 'USER' }, ADMIN_EMAILS)).toBe(false);
    expect(isAuthorizedSuperAdmin({ ...valid, emailVerified: null }, ADMIN_EMAILS)).toBe(false);
    expect(isAuthorizedSuperAdmin({ ...valid, email: 'attacker@gmail.com' }, ADMIN_EMAILS)).toBe(false);
    expect(isAuthorizedSuperAdmin({ ...valid, banned: true }, ADMIN_EMAILS)).toBe(false);
    expect(isAuthorizedSuperAdmin(valid, new Set())).toBe(false);
  });
});

describe('JWT revocation version', () => {
  it('accepts only the current database version', () => {
    expect(isAuthVersionCurrent(0, 0)).toBe(true);
    expect(isAuthVersionCurrent(4, 4)).toBe(true);
  });

  it('rejects old, missing, malformed and non-integer versions', () => {
    expect(isAuthVersionCurrent(0, 1)).toBe(false);
    expect(isAuthVersionCurrent(undefined, 0)).toBe(false);
    expect(isAuthVersionCurrent(null, 0)).toBe(false);
    expect(isAuthVersionCurrent('0', 0)).toBe(false);
    expect(isAuthVersionCurrent(-1, -1)).toBe(false);
    expect(isAuthVersionCurrent(1.5, 1.5)).toBe(false);
  });
});

describe('profile update input allowlist', () => {
  it('keeps only permitted profile fields and strips privilege fields', () => {
    expect(sanitizeProfileUpdate({
      name: 'Ify',
      username: 'ify_01',
      image: '/avatars/ify.webp',
      role: 'SUPERADMIN',
      email: 'attacker@example.com',
      emailVerified: new Date(),
      password: 'forged-password',
      banned: false,
      authVersion: 999,
    })).toEqual({
      name: 'Ify',
      username: 'ify_01',
      image: '/avatars/ify.webp',
    });
  });

  it('rejects malformed objects and invalid profile values', () => {
    expect(() => sanitizeProfileUpdate(null)).toThrow();
    expect(() => sanitizeProfileUpdate(['SUPERADMIN'])).toThrow();
    expect(() => sanitizeProfileUpdate({ name: 12 })).toThrow();
    expect(() => sanitizeProfileUpdate({ username: 'ab' })).toThrow();
    expect(() => sanitizeProfileUpdate({ image: 'x'.repeat(2049) })).toThrow();
    expect(() => sanitizeProfileUpdate({ role: 'SUPERADMIN' })).toThrow();
  });
});

describe('Google identity verification', () => {
  it('accepts a Google profile only with sub, valid email and email_verified=true', () => {
    expect(isVerifiedGoogleProfile({
      sub: 'google-subject-123',
      email: 'josephineelonye@gmail.com',
      email_verified: true,
    })).toBe(true);
  });

  it('rejects missing or false email verification claims', () => {
    expect(isVerifiedGoogleProfile({ sub: '1', email: 'josephineelonye@gmail.com' })).toBe(false);
    expect(isVerifiedGoogleProfile({ sub: '1', email: 'josephineelonye@gmail.com', email_verified: false })).toBe(false);
    expect(isVerifiedGoogleProfile({ sub: '', email: 'josephineelonye@gmail.com', email_verified: true })).toBe(false);
    expect(isVerifiedGoogleProfile({ sub: '1', email: 'not-an-email', email_verified: true })).toBe(false);
    expect(isVerifiedGoogleProfile(null)).toBe(false);
  });
});
