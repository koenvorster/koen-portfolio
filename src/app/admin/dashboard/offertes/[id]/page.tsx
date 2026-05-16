import Link from 'next/link';
import { ArrowLeft, Printer } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getRedis } from '@/lib/redis';
import type { Offerte } from '@/types/offerte';
import { OfferteStatusBadge } from '@/components/ui/OfferteStatusBadge';
import { OfferteStatusSelect } from '@/components/ui/OfferteStatusSelect';

function parseOfferte(item: unknown): Offerte | null {
  try {
    return JSON.parse(typeof item === 'string' ? item : JSON.stringify(item)) as Offerte;
  } catch {
    return null;
  }
}

export default async function OfferteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const redis = getRedis();
  let offerte: Offerte | null = null;

  if (redis) {
    try {
      const raw = await redis.lrange('offertes', 0, -1);
      const offertes = raw.map(parseOfferte).filter(Boolean) as Offerte[];
      offerte = offertes.find((o) => o.id === id) ?? null;
    } catch { /* empty fallback */ }
  }

  if (!offerte) {
    notFound();
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <Link
          href="/admin/dashboard/offertes"
          className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-text-main"
        >
          <ArrowLeft className="h-4 w-4" />
          Terug naar offertes
        </Link>
        <Link
          href={`/admin/dashboard/offertes/${offerte.id}/print`}
          className="inline-flex items-center gap-2 rounded-xl border border-text-muted/10 px-3 py-1.5 text-sm text-text-muted transition-colors hover:border-accent/20 hover:text-text-main"
        >
          <Printer className="h-4 w-4" />
          Afdrukken
        </Link>
      </div>

      <header className="rounded-3xl border border-text-muted/10 bg-secondary p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="font-mono text-lg font-semibold text-accent">{offerte.nummer}</span>
              <OfferteStatusBadge status={offerte.status} />
            </div>
            <h1 className="text-3xl font-bold text-text-main">{offerte.klant.naam}</h1>
            {offerte.klant.bedrijf && <p className="mt-1 text-text-muted">{offerte.klant.bedrijf}</p>}
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-text-main">€ {offerte.totaal.toFixed(2)}</p>
            <p className="text-sm text-text-muted">incl. BTW</p>
          </div>
        </div>
        <div className="mt-6">
          <p className="mb-2 text-sm font-medium text-text-muted">Status wijzigen</p>
          <OfferteStatusSelect offerteId={offerte.id} currentStatus={offerte.status} />
        </div>
      </header>

      {/* Klantgegevens */}
      <section className="rounded-2xl border border-text-muted/10 bg-secondary p-6">
        <h2 className="mb-4 text-lg font-semibold text-text-main">Klantgegevens</h2>
        <div className="grid gap-3 sm:grid-cols-2 text-sm">
          <div><span className="text-text-muted">Naam: </span><span className="text-text-main">{offerte.klant.naam}</span></div>
          {offerte.klant.bedrijf && <div><span className="text-text-muted">Bedrijf: </span><span className="text-text-main">{offerte.klant.bedrijf}</span></div>}
          <div><span className="text-text-muted">E-mail: </span><span className="text-text-main">{offerte.klant.email}</span></div>
          {offerte.klant.adres && <div><span className="text-text-muted">Adres: </span><span className="text-text-main">{offerte.klant.adres}</span></div>}
          {offerte.klant.btwnummer && <div><span className="text-text-muted">BTW-nr: </span><span className="text-text-main">{offerte.klant.btwnummer}</span></div>}
          <div><span className="text-text-muted">Aangemaakt: </span><span className="text-text-main">{new Date(offerte.aangemaakt).toLocaleDateString('nl-BE')}</span></div>
          <div><span className="text-text-muted">Geldig tot: </span><span className="text-text-main">{new Date(offerte.geldigTot).toLocaleDateString('nl-BE')}</span></div>
        </div>
      </section>

      {/* Regelitems */}
      <section className="rounded-2xl border border-text-muted/10 bg-secondary p-6">
        <h2 className="mb-4 text-lg font-semibold text-text-main">Regelitems</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-text-muted/10 text-left text-text-muted">
                <th className="pb-3 font-medium">Beschrijving</th>
                <th className="pb-3 text-right font-medium">Aantal</th>
                <th className="pb-3 text-right font-medium">Prijs</th>
                <th className="pb-3 text-right font-medium">Totaal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-text-muted/10">
              {offerte.items.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 text-text-main">{item.beschrijving}</td>
                  <td className="py-3 text-right text-text-muted">{item.hoeveelheid}</td>
                  <td className="py-3 text-right text-text-muted">€ {item.eenheidsprijs.toFixed(2)}</td>
                  <td className="py-3 text-right font-medium text-text-main">€ {item.totaal.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 space-y-2 border-t border-text-muted/10 pt-4 text-sm">
          <div className="flex justify-between text-text-muted">
            <span>Subtotaal</span><span>€ {offerte.subtotaal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-text-muted">
            <span>BTW ({offerte.btw}%)</span><span>€ {offerte.btwBedrag.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-text-main">
            <span>Totaal</span><span>€ {offerte.totaal.toFixed(2)}</span>
          </div>
        </div>
      </section>

      {offerte.notities && (
        <section className="rounded-2xl border border-text-muted/10 bg-secondary p-6">
          <h2 className="mb-3 text-lg font-semibold text-text-main">Notities</h2>
          <p className="whitespace-pre-wrap text-sm text-text-muted">{offerte.notities}</p>
        </section>
      )}
    </>
  );
}
