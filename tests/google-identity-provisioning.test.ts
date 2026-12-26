import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { prismaMock, txMock } = vi.hoisted(() => ({
  prismaMock: {
    $transaction: vi.fn(),
  },
  txMock: {
    account: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
    user: {
      findMany: vi.fn(),
      findFirst: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    },
  },
}));

vi.mock('server-only', () => ({}));
vi.mock('../src/lib/prisma', () => ({ prisma: prismaMock }));

import { provisionGoogleIdentity } from '../src/lib/google-auth';

const originalSuperAdminEmails = process.env.SUPERADMIN_EMAILS;

const googleProfile = {
  sub: 'google-subject-12345678',
  email: 'josephineelonye@gmail.com',
  email_verified: true as const,
  name: 'Ify',
  picture: 'https://example.com/ify.png',
};

const newAdminUser = {
  id: 'user-1',
  username: 'ify_12345678',
  name: 'Ify',
  email: googleProfile.email,
  emailVerified: new Date('2026-12-26T00:00:00.000Z'),
  image: googleProfile.picture,
  password: null,
  role: 'SUPERADMIN',
  authVersion: 0,
  banned: false,
};

function runProvisioning() {
  return provisionGoogleIdentity({
    providerAccountId: googleProfile.sub,
    accountType: 'oauth',
    profile: googleProfile,
  });
}

beforeEach(() => {
  vi.resetAllMocks();
  process.env.SUPERADMIN_EMAILS =
    'josephineelonye@gmail.com,animewonderous@gmail.com';

  prismaMock.$transaction.mockImplementation(
    async (callback: (tx: typeof txMock) => Promise<unknown>) => callback(txMock),
  );
  txMock.account.findUnique.mockResolvedValue(null);
  txMock.account.create.mockResolvedValue({});
  txMock.user.findMany.mockResolvedValue([]);
  txMock.user.findFirst.mockResolvedValue(null);
  txMock.user.create.mockResolvedValue(newAdminUser);
  txMock.user.update.mockResolvedValue(newAdminUser);
});

afterEach(() => {
  if (originalSuperAdminEmails === undefined) {
    delete process.env.SUPERADMIN_EMAILS;
  } else {
    process.env.SUPERADMIN_EMAILS = originalSuperAdminEmails;
  }
});

describe('Google identity provisioning', () => {
  it('creates a passwordless SUPERADMIN for an allowlisted, verified Google email', async () => {
    const result = await runProvisioning();

    expect(result).toEqual(newAdminUser);
    expect(txMock.user.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        username: 'ify_12345678',
        email: googleProfile.email,
        emailVerified: expect.any(Date),
        role: 'SUPERADMIN',
      }),
    });
    expect(txMock.user.create.mock.calls[0][0].data).not.toHaveProperty('password');
    expect(txMock.account.create).toHaveBeenCalledWith({
      data: {
        userId: 'user-1',
        type: 'oauth',
        provider: 'google',
        providerAccountId: googleProfile.sub,
      },
    });
    expect(txMock.account.create.mock.calls[0][0].data).not.toHaveProperty('access_token');
    expect(txMock.account.create.mock.calls[0][0].data).not.toHaveProperty('refresh_token');
    expect(txMock.account.create.mock.calls[0][0].data).not.toHaveProperty('id_token');
  });

  it('links one existing unverified account and removes its untrusted password', async () => {
    const existingUser = {
      ...newAdminUser,
      emailVerified: null,
      password: 'old-password-hash',
      role: 'USER',
    };
    txMock.user.findMany.mockResolvedValue([existingUser]);

    await runProvisioning();

    expect(txMock.user.update).toHaveBeenCalledWith({
      where: { id: existingUser.id },
      data: expect.objectContaining({
        email: googleProfile.email,
        emailVerified: expect.any(Date),
        password: null,
        authVersion: { increment: 1 },
        role: 'SUPERADMIN',
      }),
    });
    expect(txMock.account.create).toHaveBeenCalledTimes(1);
  });

  it('preserves an existing password when the matched email was already verified', async () => {
    const existingUser = {
      ...newAdminUser,
      emailVerified: new Date('2026-01-01T00:00:00.000Z'),
      password: 'trusted-password-hash',
      role: 'USER',
    };
    txMock.user.findMany.mockResolvedValue([existingUser]);

    await runProvisioning();

    const update = txMock.user.update.mock.calls[0][0];
    expect(update.data).not.toHaveProperty('password');
    expect(update.data).not.toHaveProperty('authVersion');
    expect(update.data.role).toBe('SUPERADMIN');
  });

  it('does not grant global admin rights to an ordinary Google account', async () => {
    const ordinaryProfile = {
      ...googleProfile,
      sub: 'ordinary-google-subject',
      email: 'member@example.com',
    };
    txMock.user.create.mockResolvedValue({
      ...newAdminUser,
      email: ordinaryProfile.email,
      role: 'USER',
    });

    await provisionGoogleIdentity({
      providerAccountId: ordinaryProfile.sub,
      accountType: 'oauth',
      profile: ordinaryProfile,
    });

    expect(txMock.user.create.mock.calls[0][0].data.role).toBe('USER');
  });

  it('rejects an ambiguous email shared by multiple local accounts', async () => {
    txMock.user.findMany.mockResolvedValue([
      { id: 'user-a' },
      { id: 'user-b' },
    ]);

    await expect(runProvisioning()).rejects.toThrow(
      'Multiple Animewonderous accounts use this email address',
    );
    expect(txMock.user.create).not.toHaveBeenCalled();
    expect(txMock.user.update).not.toHaveBeenCalled();
    expect(txMock.account.create).not.toHaveBeenCalled();
  });

  it('rejects a banned local account instead of linking Google to it', async () => {
    txMock.user.findMany.mockResolvedValue([
      { ...newAdminUser, banned: true },
    ]);

    await expect(runProvisioning()).rejects.toThrow('This account is unavailable');
    expect(txMock.account.create).not.toHaveBeenCalled();
  });

  it('rejects a Google subject that does not match the verified profile', async () => {
    await expect(provisionGoogleIdentity({
      providerAccountId: 'different-subject',
      accountType: 'oauth',
      profile: googleProfile,
    })).rejects.toThrow('The Google identity could not be verified');

    expect(prismaMock.$transaction).not.toHaveBeenCalled();
  });

  it('refuses to move a linked Google identity onto an email owned by another user', async () => {
    txMock.account.findUnique.mockResolvedValue({
      user: { ...newAdminUser, email: 'old@example.com' },
    });
    txMock.user.findMany.mockResolvedValue([{ id: 'other-user' }]);

    await expect(runProvisioning()).rejects.toThrow(
      'This Google email is already associated with another Animewonderous account',
    );
    expect(txMock.user.update).not.toHaveBeenCalled();
  });

  it('checks username collisions case-insensitively before creating a Google-only user', async () => {
    txMock.user.findFirst
      .mockResolvedValueOnce({ id: 'existing-user' })
      .mockResolvedValueOnce(null);

    await runProvisioning();

    expect(txMock.user.findFirst).toHaveBeenCalledTimes(2);
    expect(txMock.user.create.mock.calls[0][0].data.username).toBe('ify_12345678_2');
  });

  it('retries once when two first-time Google logins collide on a unique database key', async () => {
    const uniqueError = Object.assign(new Error('Unique constraint'), {
      code: 'P2002',
    });
    prismaMock.$transaction
      .mockRejectedValueOnce(uniqueError)
      .mockImplementationOnce(
        async (callback: (tx: typeof txMock) => Promise<unknown>) => callback(txMock),
      );

    await expect(runProvisioning()).resolves.toEqual(newAdminUser);
    expect(prismaMock.$transaction).toHaveBeenCalledTimes(2);
  });
});
