import { redirect } from 'next/navigation';
import { auth } from '../../auth';
import { prisma } from '../../lib/prisma';
import AdminDashboard from './AdminDashboard';
import { isSuperAdminUserId } from '../../lib/superadmin';

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/?auth=signin');
  }

  if (!(await isSuperAdminUserId(session.user.id))) {
    redirect('/');
  }

  const [users, orders, products, communities, paidOrdersTotal] = await Promise.all([
    prisma.user.findMany({
      select: {
        id: true,
        username: true,
        email: true,
        image: true,
        role: true,
        banned: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.order.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.product.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.community.findMany({
      include: { _count: { select: { members: true } } },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.order.aggregate({
      where: { status: 'PAID' },
      _sum: { total: true }
    })
  ]);

  const [totalUsers, totalOrders] = await Promise.all([
    prisma.user.count(),
    prisma.order.count(),
  ]);

  const data = {
    users,
    orders,
    products,
    communities,
    stats: {
      totalRevenue: paidOrdersTotal._sum.total || 0,
      totalUsers,
      totalOrders,
    },
  };

  return <AdminDashboard data={data} />;
}
