'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, LayoutDashboard, Menu, ShieldCheck, X } from 'lucide-react';
import { AdminSidebarNav } from './AdminSidebarNav';
import { SignOutButton } from '@/components/ui/SignOutButton';

interface AdminLayoutClientProps {
  children: React.ReactNode;
  displayName: string;
  email?: string | null;
  avatarSrc?: string | null;
  unreadCount: number;
}

export function AdminLayoutClient({ children, displayName, email, avatarSrc, unreadCount }: AdminLayoutClientProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg-primary-light dark:bg-bg-primary-dark">
      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark px-sm py-sm lg:hidden">
        <Link href="/admin/dashboard" className="text-heading-4 font-bold text-text-primary-light dark:text-text-primary-dark">
          ⚡ Admin
        </Link>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label={sidebarOpen ? 'Sluit menu' : 'Open menu'}
          className="p-xs rounded-lg text-text-secondary-light dark:text-text-secondary-dark hover:bg-bg-tertiary-light dark:hover:bg-bg-tertiary-dark transition-colors"
        >
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="mx-auto grid w-full max-w-7xl gap-xl px-sm py-xl sm:px-md lg:grid-cols-[260px_minmax(0,1fr)] lg:px-lg lg:py-3xl">
        {/* Sidebar */}
        <aside className={[
          'fixed inset-y-0 left-0 z-40 w-72 overflow-y-auto transition-transform duration-300 pt-16 lg:static lg:pt-0 lg:z-auto lg:w-auto lg:translate-x-0 lg:self-start lg:sticky lg:top-28',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}>
          <div className="rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-md shadow-sm h-full lg:h-auto">
            {/* Header */}
            <div className="mb-md flex items-center gap-sm">
              <div className="p-xs rounded-lg bg-accent-light/10 dark:bg-accent-dark/10">
                <LayoutDashboard className="h-5 w-5 text-accent-light dark:text-accent-dark" />
              </div>
              <span className="text-small font-semibold uppercase tracking-[0.2em] text-accent-light dark:text-accent-dark">
                Admin
              </span>
            </div>

            {/* User identity */}
            <div className="mb-md flex items-center gap-sm">
              {avatarSrc ? (
                <Image
                  src={avatarSrc}
                  alt={`${displayName} avatar`}
                  width={40}
                  height={40}
                  className="rounded-xl border border-border-light dark:border-border-dark"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light/10 dark:bg-accent-dark/10 text-body-sm font-bold text-accent-light dark:text-accent-dark">
                  {displayName.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <p className="truncate text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark">
                  {displayName}
                </p>
                {email && (
                  <p className="truncate text-small text-text-secondary-light dark:text-text-secondary-dark">{email}</p>
                )}
              </div>
            </div>

            <AdminSidebarNav unreadCount={unreadCount} onNavigate={() => setSidebarOpen(false)} />

            {/* Quick actions */}
            <div className="mt-lg pt-lg border-t border-border-light dark:border-border-dark">
              <div className="rounded-2xl border border-accent-light/20 dark:border-accent-dark/20 bg-accent-light/5 dark:bg-accent-dark/5 p-md">
              <div className="mb-sm flex items-center gap-xs">
                <ShieldCheck className="h-4 w-4 text-accent-light dark:text-accent-dark" />
                <p className="text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark">Snelle acties</p>
              </div>
              <div className="flex flex-col gap-xs text-body-sm">
                <Link href="/" className="text-text-secondary-light dark:text-text-secondary-dark transition-colors hover:text-accent-light dark:hover:text-accent-dark flex items-center gap-xs">
                  <ArrowUpRight className="h-3 w-3" /> Live homepage
                </Link>
                <Link href="/blog" className="text-text-secondary-light dark:text-text-secondary-dark transition-colors hover:text-accent-light dark:hover:text-accent-dark flex items-center gap-xs">
                  <ArrowUpRight className="h-3 w-3" /> Blog overzicht
                </Link>
                <Link href="/ai/howtos" className="text-text-secondary-light dark:text-text-secondary-dark transition-colors hover:text-accent-light dark:hover:text-accent-dark flex items-center gap-xs">
                  <ArrowUpRight className="h-3 w-3" /> AI How-to&apos;s
                </Link>
              </div>
            </div>
            </div>

            {/* Sign-out */}
            <div className="mt-md border-t border-border-light dark:border-border-dark pt-md">
              <SignOutButton />
            </div>
          </div>
        </aside>

        <main className="flex flex-col gap-lg">
          {children}
        </main>
      </div>
    </div>
  );
}
