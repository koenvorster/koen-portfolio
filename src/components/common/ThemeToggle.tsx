'use client';

import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

interface ThemeToggleProps {
  ariaLabelDark?: string;
  ariaLabelLight?: string;
}

export function ThemeToggle({ ariaLabelDark, ariaLabelLight }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch — only render theme-dependent content after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="p-2 rounded-lg bg-text-main/5 text-text-muted">
        <Sun className="w-5 h-5 opacity-0" aria-hidden="true" />
      </div>
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-2 rounded-lg bg-text-main/5 text-text-muted hover:text-accent hover:bg-accent/5 transition-all"
      aria-label={theme === 'dark' ? (ariaLabelLight ?? 'Switch to light theme') : (ariaLabelDark ?? 'Switch to dark theme')}
    >
      {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
}
