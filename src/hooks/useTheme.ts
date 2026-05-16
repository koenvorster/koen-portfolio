'use client';

import { useEffect, useState } from 'react';
import { useTheme as useNextTheme } from 'next-themes';

export type Theme = 'light' | 'dark' | 'system';

export interface UseThemeReturn {
  /** Current resolved theme ('light' | 'dark'). Undefined before hydration. */
  theme: Theme | undefined;
  /** Whether the component has mounted (safe to render theme-dependent UI). */
  mounted: boolean;
  /** True when the resolved theme is 'dark'. */
  isDark: boolean;
  /** True when the resolved theme is 'light'. */
  isLight: boolean;
  /** Toggle between 'dark' and 'light'. */
  toggle: () => void;
  /** Set an explicit theme. */
  setTheme: (theme: Theme) => void;
}

/**
 * Portfolio-safe wrapper around next-themes `useTheme`.
 *
 * Adds a `mounted` guard to avoid SSR/hydration mismatches and
 * convenience booleans (`isDark`, `isLight`) and a `toggle` helper.
 */
export function useTheme(): UseThemeReturn {
  const { theme, resolvedTheme, setTheme } = useNextTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const resolved = mounted ? (resolvedTheme as Theme | undefined) : undefined;
  const isDark = resolved === 'dark';
  const isLight = resolved === 'light';

  const toggle = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return {
    theme: mounted ? (theme as Theme | undefined) : undefined,
    mounted,
    isDark,
    isLight,
    toggle,
    setTheme: (t: Theme) => setTheme(t),
  };
}
