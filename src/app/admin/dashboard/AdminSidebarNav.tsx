'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, BarChart3, FileText, FilePen, LayoutDashboard, Mail, Receipt } from 'lucide-react';

const dashboardLinks = [
  { href: '/admin/dashboard', label: 'Overzicht', icon: LayoutDashboard, exact: true },
  { href: '/admin/dashboard/bi', label: 'Analytics', icon: BarChart3, exact: false },
  { href: '/admin/dashboard/offertes', label: 'Offertes', icon: FilePen, exact: false },
  { href: '/admin/dashboard/boekhouding', label: 'Boekhouding', icon: Receipt, exact: false },
  { href: '/admin/dashboard/content', label: 'Content', icon: FileText, exact: false },
  { href: '/admin/dashboard/messages', label: 'Berichten', icon: Mail, exact: false, badge: true },
];

interface AdminSidebarNavProps {
  unreadCount?: number;
  onNavigate?: () => void;
}

export function AdminSidebarNav({ unreadCount = 0, onNavigate }: AdminSidebarNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Dashboard navigatie" className="space-y-xs">
      {dashboardLinks.map((link) => {
        const Icon = link.icon;
        const isActive = link.exact ? pathname === link.href : pathname.startsWith(link.href);
        const showBadge = link.badge && unreadCount > 0;

        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            aria-current={isActive ? 'page' : undefined}
            className={[
              'flex items-center justify-between rounded-xl px-md py-sm text-body-sm font-medium transition-colors',
              isActive
                ? 'bg-accent-light dark:bg-accent-dark text-secondary-light dark:text-secondary-dark shadow-sm'
                : 'text-text-secondary-light dark:text-text-secondary-dark hover:bg-bg-tertiary-light dark:hover:bg-bg-tertiary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark',
            ].join(' ')}
          >
            <span className="flex items-center gap-sm">
              <Icon className="h-4 w-4" />
              {link.label}
            </span>
            <span className="flex items-center gap-xs">
              {showBadge && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-status-error text-white text-caption font-bold px-xs">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
              {!showBadge && (
                <ArrowUpRight className={isActive ? 'h-4 w-4 text-secondary-light dark:text-secondary-dark' : 'h-4 w-4 opacity-40'} />
              )}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}