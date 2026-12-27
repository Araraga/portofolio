import { isAdminAuthenticated } from '@/lib/adminAuth';
import { getSiteContent } from '@/lib/contentStore';
import { AdminDashboard } from '@/components/AdminDashboard';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Admin CMS — Arga Aryanta',
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const content = authenticated ? getSiteContent() : null;
  return (
    <AdminDashboard
      initialAuthenticated={authenticated}
      initialContent={content}
    />
  );
}
