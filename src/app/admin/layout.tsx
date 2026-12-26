import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { isSuperAdminUserId } from '@/lib/superadmin';

export const dynamic = 'force-dynamic';

/** One server-side authorization gate for every page nested under /admin. */
export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) redirect('/?auth=signin');
  if (!(await isSuperAdminUserId(userId))) redirect('/');

  return children;
}
