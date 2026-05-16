import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '@/lib/auth';
import { getRedis } from '@/lib/redis';
import { AdminLayoutClient } from './AdminLayoutClient';

interface AdminDashboardLayoutProps {
  children: React.ReactNode;
}

export default async function AdminDashboardLayout({ children }: AdminDashboardLayoutProps) {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect('/auth/signin?callbackUrl=/admin/dashboard');
  }

  const user = session.user;
  const displayName = user?.name ?? user?.preferredUsername ?? 'Admin';

  let unreadCount = 0;
  const redis = getRedis();
  if (redis) {
    try {
      unreadCount = await redis.llen('contact:messages');
    } catch { /* empty */ }
  }

  return (
    <AdminLayoutClient
      displayName={displayName}
      email={user?.email}
      avatarSrc={user?.image}
      unreadCount={unreadCount}
    >
      {children}
    </AdminLayoutClient>
  );
}
