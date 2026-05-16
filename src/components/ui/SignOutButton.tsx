'use client';

import { LogOut } from 'lucide-react';

interface SignOutButtonProps {
  className?: string;
}

/**
 * Redirects to /api/auth/keycloak-logout which:
 * 1. Reads the idToken from the NextAuth cookie
 * 2. Redirects to Keycloak's end_session_endpoint (ends SSO session)
 * 3. Keycloak sends the user back to the homepage
 */
export function SignOutButton({ className }: SignOutButtonProps) {
  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a
      href="/api/auth/keycloak-logout"
      className={
        className ??
        'flex w-full items-center gap-sm rounded-xl px-md py-sm text-body-sm font-medium text-text-secondary-light dark:text-text-secondary-dark transition-colors hover:bg-status-error/10 hover:text-status-error'
      }
    >
      <LogOut className="h-4 w-4" />
      Uitloggen
    </a>
  );
}
