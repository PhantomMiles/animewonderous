import { redirect } from 'next/navigation';
import { requireSuperAdmin } from '@/lib/superadmin';
import TicketScanner from './TicketScanner';

export const dynamic = 'force-dynamic';

export default async function TicketScanPage() {
  try {
    await requireSuperAdmin();
  } catch {
    redirect('/?auth=signin');
  }
  return <TicketScanner />;
}
