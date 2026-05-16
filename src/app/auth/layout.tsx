import { Suspense } from 'react';

// Auth pages are full-screen — no Navbar/Footer wrapper needed.
// We override the root layout's <main> padding by filling the full viewport.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      {/* Negative margin to undo root layout flex padding */}
      <div className="-mt-0 contents">
        {children}
      </div>
    </Suspense>
  );
}
