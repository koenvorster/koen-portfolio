import { Receipt } from 'lucide-react';
import { getRedis } from '@/lib/redis';
import type { Transactie } from '@/types/boekhouding';
import { BoekhoudingClient } from './BoekhoudingClient';

function parseTransactie(item: unknown): Transactie | null {
  try {
    return JSON.parse(typeof item === 'string' ? item : JSON.stringify(item)) as Transactie;
  } catch {
    return null;
  }
}

export default async function BoekhoudingPage() {
  const redis = getRedis();
  let transacties: Transactie[] = [];

  if (redis) {
    try {
      const raw = await redis.lrange('boekhouding:transacties', 0, -1);
      transacties = raw.map(parseTransactie).filter(Boolean) as Transactie[];
    } catch { /* empty fallback */ }
  }

  return (
    <>
      <header className="rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-8 shadow-sm">
        <div className="mb-4 flex items-center gap-3 text-accent-light dark:text-accent-dark">
          <Receipt className="h-6 w-6" />
          <span className="text-sm font-semibold uppercase tracking-[0.2em]">Financiën</span>
        </div>
        <h1 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark sm:text-4xl">Boekhouding</h1>
        <p className="mt-3 max-w-2xl text-text-secondary-light dark:text-text-secondary-dark">
          Beheer inkomsten, uitgaven en genereer een overzicht van je financiële activiteit.
        </p>
        {!redis && (
          <p className="mt-3 rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-4 py-2 text-sm text-text-secondary-light dark:text-text-secondary-dark">
            Redis niet geconfigureerd. Gegevens worden niet opgeslagen.
          </p>
        )}
      </header>
      <BoekhoudingClient transacties={transacties} />
    </>
  );
}
