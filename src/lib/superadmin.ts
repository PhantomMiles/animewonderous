import 'server-only';
import { auth } from '../auth';
import { prisma } from './prisma';
import { isAuthorizedSuperAdmin } from './superadmin-config';

/** Always authorize from the current database row, never from a client/JWT role alone. */
export async function isSuperAdminUserId(userId: string): Promise<boolean> {
  if (!process.env.SUPERADMIN_EMAILS?.trim()) return false;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      email: true,
      emailVerified: true,
      role: true,
      banned: true,
    },
  });

  return isAuthorizedSuperAdmin(user);
}

export async function requireSuperAdmin(): Promise<string> {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) throw new Error('Not authenticated');
  if (!(await isSuperAdminUserId(userId))) throw new Error('Unauthorized');

  return userId;
}
