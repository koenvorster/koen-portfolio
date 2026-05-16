import Link from 'next/link';
import { KeyRound, Mail, ArrowLeft, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Wachtwoord vergeten | Koen Vorsters',
  description: 'Reset je beheerder wachtwoord via Keycloak.',
};

interface ResetPasswordPageProps {
  searchParams?: Promise<{ sent?: string }>;
}

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const params = searchParams ? await searchParams : undefined;
  const sent = params?.sent === 'true';

  return (
    <div className="mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-3xl items-center px-sm py-3xl sm:px-md lg:px-lg">
      <section className="w-full rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg shadow-sm sm:p-xl">

        {/* Header */}
        <div className="mb-md flex items-center gap-sm text-accent-light dark:text-accent-dark">
          <ShieldCheck className="h-6 w-6" />
          <span className="text-small font-semibold uppercase tracking-[0.2em]">
            Wachtwoord reset
          </span>
        </div>

        <h1 className="text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark">
          {sent ? 'Controleer je e-mail' : 'Wachtwoord vergeten?'}
        </h1>

        {sent ? (
          /* ── Sent state ── */
          <div className="mt-md space-y-md">
            <div className="flex items-start gap-sm rounded-2xl border border-status-success/20 bg-status-success/5 p-md">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-status-success" />
              <div>
                <p className="text-body-sm font-semibold text-status-success">Reset-link verstuurd</p>
                <p className="mt-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
                  Als je account bestaat in Keycloak, ontvang je een e-mail met een link om je wachtwoord te resetten.
                  De link is 30 minuten geldig.
                </p>
              </div>
            </div>

            <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
              Geen e-mail ontvangen? Controleer je spam-map of neem contact op met de beheerder.
            </p>

            <Link
              href="/auth/signin"
              className="inline-flex items-center gap-xs text-body-sm font-medium text-accent-light dark:text-accent-dark hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Terug naar inloggen
            </Link>
          </div>
        ) : (
          /* ── Reset form (redirect to Keycloak) ── */
          <div className="mt-md space-y-md">
            <p className="text-body text-text-secondary-light dark:text-text-secondary-dark">
              Je wachtwoord wordt gereset via <strong>Keycloak</strong> (self-hosted SSO).
              Klik hieronder en volg de instructies op het Keycloak-scherm.
            </p>

            {/* Info card */}
            <div className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md space-y-xs">
              <p className="text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark">
                Wat gebeurt er?
              </p>
              <ol className="list-decimal list-inside space-y-xs text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
                <li>Je wordt doorgestuurd naar Keycloak</li>
                <li>Voer je gebruikersnaam of e-mailadres in</li>
                <li>Je ontvangt een reset-link per e-mail</li>
                <li>Stel je nieuwe wachtwoord in</li>
                <li>Log daarna opnieuw in</li>
              </ol>
            </div>

            <div className="flex flex-col gap-sm sm:flex-row">
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a
                href="/api/auth/keycloak-reset-password?redirect_after=/auth/reset-password?sent=true"
                className="inline-flex items-center justify-center gap-sm rounded-xl bg-accent-light dark:bg-accent-dark px-lg py-sm text-body-sm font-semibold text-secondary-light dark:text-secondary-dark shadow-sm transition-opacity hover:opacity-90"
              >
                <KeyRound className="h-4 w-4" />
                Wachtwoord resetten via Keycloak
              </a>

              <Link
                href="/auth/signin"
                className="inline-flex items-center justify-center gap-xs rounded-xl border border-border-light dark:border-border-dark px-lg py-sm text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark transition-colors hover:border-accent-light/20 dark:hover:border-accent-dark/20 hover:text-accent-light dark:hover:text-accent-dark"
              >
                <ArrowLeft className="h-4 w-4" />
                Annuleren
              </Link>
            </div>
          </div>
        )}

        {/* Footer note */}
        <p className="mt-xl text-small text-text-secondary-light dark:text-text-secondary-dark">
          Beheer je account direct in{' '}
          <a
            href={`${process.env.NEXT_PUBLIC_KEYCLOAK_URL ?? 'http://localhost:8180'}/realms/portfolio/account`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent-light dark:text-accent-dark hover:underline"
          >
            Keycloak Account Console
          </a>
          .
        </p>
      </section>
    </div>
  );
}
