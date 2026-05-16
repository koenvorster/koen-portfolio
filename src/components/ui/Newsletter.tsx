'use client';

import { useState, useRef, useEffect } from 'react';
import { Mail, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { useLocale } from '@/components/common/LocaleProvider';

type State = 'idle' | 'loading' | 'success' | 'error';

declare global {
  interface Window {
    hcaptcha?: {
      render: (id: string, options: { sitekey: string; theme: string }) => string;
      reset: (id?: string) => void;
      getResponse: (id?: string) => string;
    };
  }
}

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<State>('idle');
  const [message, setMessage] = useState('');
  const captchaRef = useRef<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const sitekey = process.env.NEXT_PUBLIC_HCAPTCHA_SITEKEY;
  const { copy } = useLocale();

  useEffect(() => {
    // Load hCaptcha script
    if (!window.hcaptcha && sitekey) {
      const script = document.createElement('script');
      script.src = 'https://js.hcaptcha.com/1/api.js';
      script.async = true;
      script.defer = true;
      script.onload = () => {
        if (window.hcaptcha && containerRef.current) {
          captchaRef.current = window.hcaptcha.render('h-captcha', {
            sitekey,
            theme: 'light',
          });
        }
      };
      document.body.appendChild(script);
    }
  }, [sitekey]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const token = window.hcaptcha?.getResponse(captchaRef.current ?? undefined);
    if (!token) {
      setState('error');
      setMessage(copy.newsletter.captcha);
      return;
    }

    setState('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, hcaptchaToken: token }),
      });
      const data = await res.json();
      if (res.ok) {
        setState('success');
        setMessage(data.message ?? copy.newsletter.thanks);
        setEmail('');
        window.hcaptcha?.reset(captchaRef.current ?? undefined);
      } else {
        setState('error');
        setMessage(data.error ?? copy.newsletter.genericError);
      }
    } catch {
      setState('error');
      setMessage(copy.newsletter.networkError);
    }
  };

  if (state === 'success') {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl bg-accent/10 border border-accent/20 text-accent">
        <CheckCircle className="w-5 h-5 shrink-0" />
        <p className="text-sm font-medium">{message}</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-text-muted/10 bg-secondary p-6">
      <div className="flex items-center gap-2 mb-3">
        <Mail className="w-5 h-5 text-accent" />
        <h3 className="font-semibold text-text-main">{copy.newsletter.title}</h3>
      </div>
      <p className="text-sm text-text-muted mb-4 line-clamp-2 sm:line-clamp-none">
        {copy.newsletter.description}
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.newsletter.placeholder}
            required
            disabled={state === 'loading'}
            aria-describedby="captcha-help captcha-error"
            aria-invalid={state === 'error'}
            className="flex-1 px-4 py-2.5 rounded-xl bg-secondary border border-text-muted/20 text-text-main placeholder-text-muted/50 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60 focus:ring-offset-2 dark:focus:ring-offset-secondary-dark disabled:opacity-50 transition-colors"
          />
          <button
            type="submit"
            disabled={state === 'loading'}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent/90 disabled:opacity-50 transition-all flex items-center justify-center gap-2 shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent/60 dark:focus:ring-offset-secondary-dark"
          >
            {state === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : copy.newsletter.submit}
          </button>
        </div>
        {sitekey && (
          <>
            <p id="captcha-help" className="text-xs text-text-muted mb-2">
              {copy.newsletter.captcha}
            </p>
            <div ref={containerRef} id="h-captcha" className="flex justify-center">
              {/* hCaptcha will render here */}
            </div>
          </>
        )}
      </form>
      {state === 'error' && (
        <div
          id="captcha-error"
          role="alert"
          className="mt-3 p-3 rounded-lg bg-red-50/50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-sm text-red-700 dark:text-red-300 flex items-center gap-2"
        >
          <AlertCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
