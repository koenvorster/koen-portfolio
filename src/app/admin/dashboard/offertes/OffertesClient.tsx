'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpDown, FilePen, Plus } from 'lucide-react';
import type { Offerte, OfferteStatus } from '@/types/offerte';
import { OfferteStatusBadge } from '@/components/ui/OfferteStatusBadge';

type OffertesFilter = 'alle' | OfferteStatus;

interface OffertesClientProps {
  offertes: Offerte[];
}

const filterLabels: Record<OffertesFilter, string> = {
  alle: 'Alle',
  concept: 'Concept',
  verstuurd: 'Verstuurd',
  geaccepteerd: 'Geaccepteerd',
  geweigerd: 'Geweigerd',
};

export function OffertesClient({ offertes }: OffertesClientProps) {
  const [activeFilter, setActiveFilter] = useState<OffertesFilter>('alle');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const filtered = offertes
    .filter((o) => activeFilter === 'alle' || o.status === activeFilter)
    .sort((a, b) => {
      const dateA = new Date(a.aangemaakt).getTime();
      const dateB = new Date(b.aangemaakt).getTime();
      return sortDir === 'desc' ? dateB - dateA : dateA - dateB;
    });

  const counts = offertes.reduce<Record<OffertesFilter, number>>(
    (acc, o) => {
      acc.alle++;
      if (o.status in acc) acc[o.status]++;
      return acc;
    },
    { alle: 0, concept: 0, verstuurd: 0, geaccepteerd: 0, geweigerd: 0 }
  );

  return (
    <div className="space-y-lg">
      {/* Page header */}
      <header className="rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-4 flex items-center gap-3 text-accent-light dark:text-accent-dark">
              <FilePen className="h-6 w-6" />
              <span className="text-sm font-semibold uppercase tracking-[0.2em]">Offertes</span>
            </div>
            <h1 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark sm:text-4xl">
              Offertebeheer
            </h1>
            <p className="mt-3 max-w-2xl text-text-secondary-light dark:text-text-secondary-dark">
              Beheer al je offertes, volg de status op en maak nieuwe aan.
              <span className="ml-2 font-medium">{counts.alle} totaal</span>
            </p>
          </div>
          <Link
            href="/admin/dashboard/offertes/nieuw"
            className="inline-flex items-center gap-2 rounded-xl bg-accent-light dark:bg-accent-dark px-4 py-2.5 text-sm font-semibold text-secondary-light dark:text-secondary-dark shadow-sm hover:opacity-90 transition-opacity"
          >
            <Plus className="h-4 w-4" />
            Nieuwe offerte
          </Link>
        </div>
      </header>

      {/* Filter tabs + sort */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(filterLabels) as OffertesFilter[]).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={[
                'inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors border',
                activeFilter === filter
                  ? 'bg-accent-light dark:bg-accent-dark text-secondary-light dark:text-secondary-dark border-accent-light dark:border-accent-dark'
                  : 'border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-bg-tertiary-light dark:hover:bg-bg-tertiary-dark',
              ].join(' ')}
            >
              {filterLabels[filter]}
              {counts[filter] > 0 && (
                <span
                  className={[
                    'rounded-full px-1.5 text-xs font-bold',
                    activeFilter === filter
                      ? 'bg-white/20 text-white'
                      : 'bg-bg-tertiary-light dark:bg-bg-tertiary-dark text-text-secondary-light dark:text-text-secondary-dark',
                  ].join(' ')}
                >
                  {counts[filter]}
                </span>
              )}
            </button>
          ))}
        </div>
        <button
          onClick={() => setSortDir(sortDir === 'desc' ? 'asc' : 'desc')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark px-4 py-1.5 text-sm text-text-secondary-light dark:text-text-secondary-dark hover:bg-bg-tertiary-light dark:hover:bg-bg-tertiary-dark transition-colors"
        >
          <ArrowUpDown className="h-4 w-4" />
          {sortDir === 'desc' ? 'Nieuwste eerst' : 'Oudste eerst'}
        </button>
      </div>

      {/* Offertes list */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <FilePen className="mx-auto mb-4 h-12 w-12 text-text-secondary-light dark:text-text-secondary-dark opacity-40" />
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
              Geen offertes gevonden voor &apos;{filterLabels[activeFilter]}&apos;
            </p>
          </div>
        ) : (
          <>
            {/* Table header */}
            <div className="hidden grid-cols-[1fr_2fr_1fr_1fr_auto_auto] gap-4 px-6 py-3 border-b border-border-light dark:border-border-dark sm:grid">
              <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary-light dark:text-text-secondary-dark">Nr.</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary-light dark:text-text-secondary-dark">Klant</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary-light dark:text-text-secondary-dark">Status</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary-light dark:text-text-secondary-dark">Bedrag</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary-light dark:text-text-secondary-dark">Datum</span>
              <span className="sr-only">Acties</span>
            </div>
            <div className="divide-y divide-border-light dark:divide-border-dark">
              {filtered.map((offerte) => (
                <div
                  key={offerte.id}
                  className="grid gap-3 px-6 py-4 sm:grid-cols-[1fr_2fr_1fr_1fr_auto_auto] sm:items-center hover:bg-bg-tertiary-light dark:hover:bg-bg-tertiary-dark transition-colors"
                >
                  <span className="font-mono text-sm font-semibold text-accent-light dark:text-accent-dark">
                    {offerte.nummer}
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium text-text-primary-light dark:text-text-primary-dark truncate">
                      {offerte.klant.naam}
                    </p>
                    {offerte.klant.bedrijf && (
                      <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark truncate">
                        {offerte.klant.bedrijf}
                      </p>
                    )}
                  </div>
                  <div>
                    <OfferteStatusBadge status={offerte.status} />
                  </div>
                  <p className="text-sm font-bold text-text-primary-light dark:text-text-primary-dark">
                    €&nbsp;{offerte.totaal.toFixed(2)}
                  </p>
                  <div className="flex flex-col gap-0.5 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                    <span>{new Date(offerte.aangemaakt).toLocaleDateString('nl-BE')}</span>
                    <span className="opacity-70">
                      Geldig: {new Date(offerte.geldigTot).toLocaleDateString('nl-BE')}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/dashboard/offertes/${offerte.id}`}
                      className="rounded-lg border border-border-light dark:border-border-dark px-3 py-1.5 text-xs text-text-secondary-light dark:text-text-secondary-dark transition-colors hover:border-accent-light/40 dark:hover:border-accent-dark/40 hover:text-text-primary-light dark:hover:text-text-primary-dark"
                    >
                      Bekijk
                    </Link>
                    <Link
                      href={`/admin/dashboard/offertes/${offerte.id}/print`}
                      className="rounded-lg border border-border-light dark:border-border-dark px-3 py-1.5 text-xs text-text-secondary-light dark:text-text-secondary-dark transition-colors hover:border-accent-light/40 dark:hover:border-accent-dark/40 hover:text-text-primary-light dark:hover:text-text-primary-dark"
                    >
                      Afdrukken
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
