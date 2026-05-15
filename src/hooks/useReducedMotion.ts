'use client';

import { useEffect, useState } from 'react';

/**
 * Returns true when the user has requested reduced motion
 * via the `prefers-reduced-motion: reduce` media query.
 *
 * Use this to conditionally disable or simplify Framer Motion
 * animations — respects WCAG 2.1 SC 2.3.3.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mql.matches);

    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  return reduced;
}
