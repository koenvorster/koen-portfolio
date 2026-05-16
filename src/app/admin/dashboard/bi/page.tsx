import { getRedis } from '@/lib/redis';
import { projects } from '@/content/projects';
import { getAllMdxPosts } from '@/content/blog';
import type { ContactMessage } from '@/types/contact';
import type { Offerte } from '@/types/offerte';
import type { Transactie } from '@/types/boekhouding';

function parseJson<T>(item: unknown): T | null {
  try {
    return JSON.parse(typeof item === 'string' ? item : JSON.stringify(item)) as T;
  } catch {
    return null;
  }
}

function getLast6Months(): string[] {
  const months: string[] = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
  }
  return months;
}

function getMonthLabel(ym: string): string {
  const [year, month] = ym.split('-');
  const d = new Date(Number(year), Number(month) - 1, 1);
  return d.toLocaleString('nl-BE', { month: 'short' });
}

export default async function BiDashboardPage() {
  const redis = getRedis();
  let messages: ContactMessage[] = [];
  let offertes: Offerte[] = [];
  let transacties: Transactie[] = [];

  if (redis) {
    try {
      const rawMessages = await redis.lrange('contact:messages', 0, -1);
      messages = rawMessages.map((i) => parseJson<ContactMessage>(i)).filter(Boolean) as ContactMessage[];
    } catch { /* empty fallback */ }

    try {
      const rawOffertes = await redis.lrange('offertes', 0, -1);
      offertes = rawOffertes.map((i) => parseJson<Offerte>(i)).filter(Boolean) as Offerte[];
    } catch { /* empty fallback */ }

    try {
      const rawTransacties = await redis.lrange('boekhouding:transacties', 0, -1);
      transacties = rawTransacties.map((i) => parseJson<Transactie>(i)).filter(Boolean) as Transactie[];
    } catch { /* empty fallback */ }
  }

  const thisYear = new Date().getFullYear();
  const omzetDitJaar = transacties
    .filter((t) => t.type === 'inkomst' && new Date(t.datum).getFullYear() === thisYear)
    .reduce((sum, t) => sum + t.bedrag, 0);

  const openstaandeOffertes = offertes.filter((o) => o.status === 'verstuurd').length;

  // Cashflow totals
  const totalInkomen = transacties
    .filter((t) => t.type === 'inkomst')
    .reduce((sum, t) => sum + t.bedrag, 0);
  const totalUitgaven = transacties
    .filter((t) => t.type === 'uitgave')
    .reduce((sum, t) => sum + t.bedrag, 0);
  const nettoResultaat = totalInkomen - totalUitgaven;
  const openOffertesBedrag = offertes
    .filter((o) => o.status === 'verstuurd')
    .reduce((sum, o) => sum + o.totaal, 0);

  // Offerte status stats
  const offertesStats = {
    total: offertes.length,
    geaccepteerd: offertes.filter((o) => o.status === 'geaccepteerd').length,
    openstaand: offertes.filter((o) => o.status === 'verstuurd').length,
    geweigerd: offertes.filter((o) => o.status === 'geweigerd').length,
  };

  // Messages per month (last 6)
  const last6 = getLast6Months();
  const messagesPerMonth = last6.map((ym) => ({
    label: getMonthLabel(ym),
    value: messages.filter((m) => {
      const d = new Date(m.receivedAt ?? '');
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}` === ym;
    }).length,
  }));
  const maxMessages = Math.max(...messagesPerMonth.map((m) => m.value), 1);

  // Omzet vs Uitgaven per month
  const revenueMonths = last6.map((ym) => {
    const inkomsten = transacties
      .filter((t) => t.type === 'inkomst' && `${new Date(t.datum).getFullYear()}-${String(new Date(t.datum).getMonth() + 1).padStart(2, '0')}` === ym)
      .reduce((sum, t) => sum + t.bedrag, 0);
    const uitgaven = transacties
      .filter((t) => t.type === 'uitgave' && `${new Date(t.datum).getFullYear()}-${String(new Date(t.datum).getMonth() + 1).padStart(2, '0')}` === ym)
      .reduce((sum, t) => sum + t.bedrag, 0);
    return { label: getMonthLabel(ym), inkomsten, uitgaven };
  });

  // Omzet per maand (inkomsten only for improved chart)
  const maxOmzetAmount = Math.max(...revenueMonths.map((m) => m.inkomsten), 1);
  const chartMaxPx = 140;

  // Omzet vs Uitgaven chart
  const maxRevenue = Math.max(...revenueMonths.map((m) => Math.max(m.inkomsten, m.uitgaven)), 1);

  // Portfolio snapshot
  const posts = getAllMdxPosts();
  const avgReadingTime = posts.length > 0
    ? Math.round(posts.reduce((sum, p) => sum + p.readingTime, 0) / posts.length)
    : 0;

  return (
    <>
      {/* Enterprise header */}
      <div className="flex flex-wrap items-start justify-between gap-sm mb-xl">
        <div>
          <h1 className="text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark">
            Business Intelligence
          </h1>
          <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark mt-xs">
            Financieel overzicht &amp; analytics
          </p>
        </div>
        <div className="flex items-center gap-xs rounded-xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark px-md py-sm text-small text-text-secondary-light dark:text-text-secondary-dark">
          <span className="h-2 w-2 rounded-full bg-status-success animate-pulse" />
          Live data
        </div>
      </div>

      {/* KPI balk */}
      <section className="grid gap-md grid-cols-2 sm:grid-cols-4">
        <article className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg">
          <p className="text-body-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">Contactberichten</p>
          <p className="mt-xs text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark">{messages.length}</p>
          <p className="mt-xs text-small text-text-secondary-light dark:text-text-secondary-dark">Totaal ontvangen</p>
        </article>
        <article className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg">
          <p className="text-body-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">Offertes in pipeline</p>
          <p className="mt-xs text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark">{openstaandeOffertes}</p>
          <p className="mt-xs text-small text-text-secondary-light dark:text-text-secondary-dark">Status: verstuurd</p>
        </article>
        <article className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg">
          <p className="text-body-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">Omzet dit jaar</p>
          <p className="mt-xs text-heading-2 font-bold text-text-primary-light dark:text-text-primary-dark">
            €{omzetDitJaar.toLocaleString('nl-BE', { minimumFractionDigits: 2 })}
          </p>
          <p className="mt-xs text-small text-text-secondary-light dark:text-text-secondary-dark">{thisYear}</p>
        </article>
        {/* Netto resultaat */}
        <article className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg text-center">
          <p className={`text-heading-2 font-bold ${nettoResultaat >= 0 ? 'text-status-success' : 'text-status-error'}`}>
            €{Math.abs(nettoResultaat).toLocaleString('nl-BE')}
          </p>
          <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark mt-xs">Netto resultaat</p>
          <p className="text-small text-text-secondary-light dark:text-text-secondary-dark">
            {nettoResultaat >= 0 ? '▲ winst' : '▼ verlies'}
          </p>
        </article>
      </section>

      {/* Omzet per maand — improved bar chart */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg">
        <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark mb-md">
          Omzet per maand (laatste 6 maanden)
        </h2>
        <div className="flex items-end gap-sm px-sm" style={{ height: '200px' }}>
          {revenueMonths.map((item) => {
            const barPx = Math.max(4, Math.round((item.inkomsten / maxOmzetAmount) * chartMaxPx));
            return (
              <div key={item.label} className="flex flex-1 flex-col items-center gap-xs">
                <span className="text-caption font-medium text-text-secondary-light dark:text-text-secondary-dark">
                  €{(item.inkomsten / 1000).toFixed(1)}k
                </span>
                <div
                  style={{ height: `${barPx}px` }}
                  className="w-full rounded-t-md bg-gradient-to-t from-accent-light to-indigo-400 dark:from-accent-dark dark:to-indigo-300 transition-all duration-500 min-h-2"
                  title={`${item.label}: €${item.inkomsten.toFixed(2)}`}
                />
                <span className="text-caption text-text-secondary-light dark:text-text-secondary-dark">
                  {item.label.slice(0, 3)}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cashflow Overzicht */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg">
        <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark mb-sm">
          Cashflow Overzicht
        </h2>
        <div className="grid grid-cols-2 gap-md sm:grid-cols-4">
          {[
            { label: 'Totaal inkomsten', value: totalInkomen, color: 'text-status-success' },
            { label: 'Totaal uitgaven', value: totalUitgaven, color: 'text-status-error' },
            { label: 'Netto resultaat', value: totalInkomen - totalUitgaven, color: totalInkomen - totalUitgaven >= 0 ? 'text-status-success' : 'text-status-error' },
            { label: 'Openstaand (offertes)', value: openOffertesBedrag, color: 'text-status-warning' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md text-center">
              <p className={`text-heading-3 font-bold ${stat.color}`}>
                €{Math.abs(stat.value).toLocaleString('nl-BE', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-small text-text-secondary-light dark:text-text-secondary-dark mt-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-md xl:grid-cols-2">
        {/* Offerte Status Verdeling */}
        <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg">
          <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark mb-md">
            Offerte Status Verdeling
          </h2>
          <div className="flex flex-col gap-sm">
            {[
              { label: 'Geaccepteerd', count: offertesStats.geaccepteerd, color: 'bg-status-success', pct: offertesStats.geaccepteerd / Math.max(offertesStats.total, 1) },
              { label: 'In behandeling', count: offertesStats.openstaand, color: 'bg-status-warning', pct: offertesStats.openstaand / Math.max(offertesStats.total, 1) },
              { label: 'Geweigerd', count: offertesStats.geweigerd, color: 'bg-status-error', pct: offertesStats.geweigerd / Math.max(offertesStats.total, 1) },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-xs">
                  <span className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark">{item.label}</span>
                  <span className="text-body-sm font-semibold text-text-primary-light dark:text-text-primary-dark">{item.count}</span>
                </div>
                <div className="h-2 rounded-full bg-bg-tertiary-light dark:bg-bg-tertiary-dark overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.color} transition-all duration-700`}
                    style={{ width: `${Math.round(item.pct * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contactberichten per maand */}
        <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg">
          <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark mb-md">
            Contactberichten per maand
          </h2>
          <div className="flex items-end gap-xs" style={{ height: '160px' }}>
            {messagesPerMonth.map((item) => (
              <div key={item.label} className="flex flex-1 flex-col items-center gap-xs">
                <span className="text-caption font-medium text-text-secondary-light dark:text-text-secondary-dark">
                  {item.value}
                </span>
                <div
                  className="w-full rounded-t-md bg-accent-light/60 dark:bg-accent-dark/60 transition-all duration-500"
                  style={{ height: `${Math.max(4, (item.value / maxMessages) * 120)}px` }}
                  title={`${item.label}: ${item.value} berichten`}
                />
                <span className="w-full truncate text-center text-caption text-text-secondary-light dark:text-text-secondary-dark">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Omzet vs Uitgaven */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg">
        <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark mb-md">
          Omzet vs Uitgaven (laatste 6 maanden)
        </h2>
        <div className="flex items-end gap-sm" style={{ height: '180px' }}>
          {revenueMonths.map((item) => (
            <div key={item.label} className="flex flex-1 flex-col items-center gap-xs">
              <div className="flex w-full items-end gap-0.5">
                <div
                  className="flex-1 rounded-t-md bg-status-success/60 transition-all duration-500"
                  style={{ height: `${Math.max(4, (item.inkomsten / maxRevenue) * 130)}px` }}
                  title={`Inkomsten: €${item.inkomsten.toFixed(2)}`}
                />
                <div
                  className="flex-1 rounded-t-md bg-status-error/60 transition-all duration-500"
                  style={{ height: `${Math.max(4, (item.uitgaven / maxRevenue) * 130)}px` }}
                  title={`Uitgaven: €${item.uitgaven.toFixed(2)}`}
                />
              </div>
              <span className="w-full truncate text-center text-caption text-text-secondary-light dark:text-text-secondary-dark">
                {item.label}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-sm flex gap-md text-small text-text-secondary-light dark:text-text-secondary-dark">
          <span className="flex items-center gap-xs">
            <span className="inline-block h-2 w-4 rounded-sm bg-status-success/60" /> Inkomsten
          </span>
          <span className="flex items-center gap-xs">
            <span className="inline-block h-2 w-4 rounded-sm bg-status-error/60" /> Uitgaven
          </span>
        </div>
      </section>

      {/* Portfolio snapshot */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-lg">
        <h2 className="text-heading-4 font-semibold text-text-primary-light dark:text-text-primary-dark mb-md">
          Portfolio snapshot
        </h2>
        <div className="grid gap-md sm:grid-cols-3">
          <div className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md">
            <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark">Projecten</p>
            <p className="mt-xs text-heading-3 font-bold text-text-primary-light dark:text-text-primary-dark">{projects.length}</p>
          </div>
          <div className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md">
            <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark">Blogposts</p>
            <p className="mt-xs text-heading-3 font-bold text-text-primary-light dark:text-text-primary-dark">{posts.length}</p>
          </div>
          <div className="rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-md">
            <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark">Gem. leestijd</p>
            <p className="mt-xs text-heading-3 font-bold text-text-primary-light dark:text-text-primary-dark">{avgReadingTime} min</p>
          </div>
        </div>
      </section>
    </>
  );
}
