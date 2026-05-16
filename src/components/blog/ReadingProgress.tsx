'use client';
import { useEffect, useState } from 'react';

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      aria-label="Reading progress"
      className="fixed top-0 left-0 z-50 h-0.5 w-full bg-text-muted/10"
    >
      <div
        className="h-full bg-gradient-to-r from-accent to-blue-600 transition-none"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
    </div>
  );
}
