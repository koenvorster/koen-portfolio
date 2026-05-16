import { Clock, Mail, Reply } from 'lucide-react';
import { getRedis } from '@/lib/redis';
import { ContactMessage } from '@/types/contact';

export default async function AdminDashboardMessagesPage() {
  const redis = getRedis();
  let messages: ContactMessage[] = [];

  if (redis) {
    const raw = await redis.lrange('contact:messages', 0, 99);
    messages = raw
      .map((item) => {
        try {
          return JSON.parse(
            typeof item === 'string' ? item : JSON.stringify(item)
          ) as ContactMessage;
        } catch {
          return null;
        }
      })
      .filter(Boolean) as ContactMessage[];
  }

  return (
    <>
      <header className="rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg shadow-sm">
        <div className="mb-sm flex items-center gap-sm text-accent-light dark:text-accent-dark">
          <Mail className="h-5 w-5" />
          <span className="text-small font-semibold uppercase tracking-[0.2em]">
            Inbox beheer
          </span>
        </div>
        <h1 className="text-heading-1 md:text-display-sm font-bold text-text-primary-light dark:text-text-primary-dark">
          Contactberichten
        </h1>
        <p className="mt-xs max-w-2xl text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
          Bekijk alle contactaanvragen op een aparte beheerpagina zodat het dashboardoverzicht compact blijft.
        </p>
      </header>

      <section className="rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg shadow-sm">
        <div className="mb-md flex items-center gap-sm">
          <Mail className="h-5 w-5 text-accent-light dark:text-accent-dark" />
          <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark">
            Berichten ({messages.length})
          </h2>
        </div>

        {messages.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-2xl text-center text-text-secondary-light dark:text-text-secondary-dark">
            {redis
              ? 'Nog geen berichten ontvangen.'
              : 'Redis niet geconfigureerd. Voeg UPSTASH_REDIS_REST_URL en UPSTASH_REDIS_REST_TOKEN toe aan .env.local.'}
          </div>
        ) : (
          <div className="space-y-sm">
            {messages.map((message) => (
              <article
                key={message.id}
                className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md transition-colors hover:border-accent-light/30 dark:hover:border-accent-dark/30"
              >
                <div className="mb-xs flex items-start justify-between gap-sm">
                  <div>
                    <p className="text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark">{message.name}</p>
                    <p className="text-small text-text-secondary-light dark:text-text-secondary-dark">{message.email}</p>
                  </div>
                  <div className="flex items-center gap-sm shrink-0">
                    <div className="flex items-center gap-xs text-small text-text-secondary-light dark:text-text-secondary-dark">
                      <Clock className="h-3.5 w-3.5" />
                      {new Date(message.receivedAt).toLocaleString('nl-BE')}
                    </div>
                    <a
                      href={`mailto:${message.email}?subject=Re: ${encodeURIComponent(message.subject ?? 'Uw bericht')}`}
                      className="inline-flex items-center gap-xs rounded-lg border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark px-sm py-xs text-small font-medium text-text-primary-light dark:text-text-primary-dark transition-colors hover:border-accent-light/30 dark:hover:border-accent-dark/30 hover:text-accent-light dark:hover:text-accent-dark"
                    >
                      <Reply className="h-3.5 w-3.5" />
                      Beantwoorden
                    </a>
                  </div>
                </div>

                {message.subject ? (
                  <p className="mb-xs text-body-sm font-medium text-accent-light dark:text-accent-dark">
                    {message.subject}
                  </p>
                ) : null}

                <p className="whitespace-pre-wrap text-body-sm leading-relaxed text-text-secondary-light dark:text-text-secondary-dark">
                  {message.message}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}