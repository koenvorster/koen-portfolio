'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Loader2, ShieldCheck, AlertCircle, ArrowRight, Lock } from 'lucide-react';

export default function SignInPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') ?? '/admin/dashboard';
  const urlError = searchParams.get('error');

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(
    urlError === 'AccessDenied'
      ? 'Geen beheerderstoegang. Controleer je rol in Keycloak.'
      : urlError
      ? 'Er is een aanmeldingsfout opgetreden. Probeer opnieuw.'
      : null
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await signIn('keycloak-credentials', {
      username,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError('Ongeldige gebruikersnaam of wachtwoord.');
    } else if (result?.ok) {
      router.push(callbackUrl);
      router.refresh();
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* ── Left panel: branding ── */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 bg-primary-light dark:bg-primary-dark overflow-hidden">
        {/* Decorative gradient orbs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-accent-light/20 dark:bg-accent-dark/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-accent-light/10 dark:bg-accent-dark/10 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-accent-light/5 blur-3xl pointer-events-none" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-accent-light dark:bg-accent-dark flex items-center justify-center">
            <span className="text-white text-small font-bold">KV</span>
          </div>
          <span className="text-body-sm font-semibold text-secondary-light dark:text-secondary-dark">
            Koen Vorsters
          </span>
        </div>

        {/* Center copy */}
        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-secondary-light/10 dark:border-secondary-dark/10 bg-secondary-light/5 dark:bg-secondary-dark/5">
            <ShieldCheck className="w-3.5 h-3.5 text-accent-light dark:text-accent-dark" />
            <span className="text-caption font-semibold uppercase tracking-widest text-secondary-light/60 dark:text-secondary-dark/60">
              Admin Dashboard
            </span>
          </div>

          <h1 className="text-display-sm font-bold text-secondary-light dark:text-secondary-dark leading-tight">
            Welkom terug,<br />
            <span className="text-accent-light dark:text-accent-dark">Koen.</span>
          </h1>

          <p className="text-body text-secondary-light/60 dark:text-secondary-dark/60 max-w-xs">
            Beheer je portfolio, offertes, boekhouding en contacten vanuit één beveiligd dashboard.
          </p>

          {/* Feature list */}
          <ul className="space-y-3">
            {[
              'Real-time BI dashboard',
              'Offertes & boekhouding',
              'Contactberichten beheren',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-body-sm text-secondary-light/50 dark:text-secondary-dark/50">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-light dark:bg-accent-dark shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <p className="text-small text-secondary-light/30 dark:text-secondary-dark/30">
            Beveiligd via Keycloak SSO · Self-hosted
          </p>
        </div>
      </div>

      {/* ── Right panel: login form ── */}
      <div className="flex-1 flex items-center justify-center px-sm py-xl bg-secondary-light dark:bg-secondary-dark">
        <div className="w-full max-w-md animate-slide-in-up">

          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-xl lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-accent-light dark:bg-accent-dark flex items-center justify-center">
              <span className="text-white text-small font-bold">KV</span>
            </div>
            <span className="text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark">
              Koen Vorsters
            </span>
          </div>

          {/* Heading */}
          <div className="mb-xl">
            <h2 className="text-heading-1 font-bold text-text-primary-light dark:text-text-primary-dark">
              Aanmelden
            </h2>
            <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
              Voer je beheerdersgegevens in om verder te gaan.
            </p>
          </div>

          {/* Error alert */}
          {error && (
            <div className="mb-md flex items-start gap-sm rounded-2xl border border-status-error/20 bg-status-error/5 px-md py-sm animate-slide-in-down">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-status-error" />
              <p className="text-body-sm text-status-error">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-md">
            {/* Username */}
            <div className="space-y-xs">
              <label htmlFor="username" className="block text-body-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                Gebruikersnaam
              </label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                autoFocus
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="koen"
                className="w-full rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-md py-sm text-body text-text-primary-light dark:text-text-primary-dark placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark outline-none focus:border-accent-light dark:focus:border-accent-dark focus:ring-2 focus:ring-accent-light/20 dark:focus:ring-accent-dark/20 transition-all"
              />
            </div>

            {/* Password */}
            <div className="space-y-xs">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-body-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                  Wachtwoord
                </label>
                <Link
                  href="/auth/reset-password"
                  className="text-small text-accent-light dark:text-accent-dark hover:underline"
                  tabIndex={-1}
                >
                  Vergeten?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-md py-sm pr-12 text-body text-text-primary-light dark:text-text-primary-dark placeholder:text-text-muted-light dark:placeholder:text-text-muted-dark outline-none focus:border-accent-light dark:focus:border-accent-dark focus:ring-2 focus:ring-accent-light/20 dark:focus:ring-accent-dark/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark transition-colors"
                  aria-label={showPassword ? 'Verberg wachtwoord' : 'Toon wachtwoord'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !username || !password}
              className="w-full flex items-center justify-center gap-sm rounded-xl bg-accent-light dark:bg-accent-dark px-lg py-sm text-body-sm font-semibold text-white shadow-md transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Aanmelden…
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" />
                  Aanmelden
                  <ArrowRight className="h-4 w-4 ml-auto" />
                </>
              )}
            </button>
          </form>

          {/* Divider + back link */}
          <div className="mt-xl flex items-center justify-between">
            <Link
              href="/"
              className="text-small text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark transition-colors"
            >
              ← Terug naar website
            </Link>
            <div className="flex items-center gap-xs text-small text-text-muted-light dark:text-text-muted-dark">
              <ShieldCheck className="h-3.5 w-3.5" />
              Keycloak SSO
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

