'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Transactie, TransactieType, TransactieCategorie } from '@/types/boekhouding';
import { Download, Plus, Receipt, Search, X } from 'lucide-react';

interface Props {
  transacties: Transactie[];
}

const categorieLabels: Record<TransactieCategorie, string> = {
  freelance: 'Freelance',
  hosting: 'Hosting',
  software: 'Software',
  hardware: 'Hardware',
  reizen: 'Reizen',
  abonnement: 'Abonnement',
  andere: 'Andere',
};

interface FormState {
  datum: string;
  beschrijving: string;
  bedrag: string;
  type: TransactieType;
  categorie: TransactieCategorie;
  btw: string;
  factuurNummer: string;
}

function getLast12Months(): string[] {
  const months: string[] = [];
  const now = new Date();
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
  }
  return months;
}

function getMonthLabel(ym: string): string {
  const [year, month] = ym.split('-');
  const d = new Date(Number(year), Number(month) - 1, 1);
  return d.toLocaleString('nl-BE', { month: 'short', year: '2-digit' });
}

function toYM(datum: string): string {
  const d = new Date(datum);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

export function BoekhoudingClient({ transacties: initialTransacties }: Props) {
  const router = useRouter();
  const [transacties] = useState<Transactie[]>(initialTransacties);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TransactieCategorie | 'alle'>('alle');
  const debouncedSearch = useDebounce(search, 300);
  const [form, setForm] = useState<FormState>({
    datum: new Date().toISOString().slice(0, 10),
    beschrijving: '',
    bedrag: '',
    type: 'inkomst',
    categorie: 'freelance',
    btw: '',
    factuurNummer: '',
  });

  const thisYear = new Date().getFullYear();
  const omzetDitJaar = transacties
    .filter((t) => t.type === 'inkomst' && new Date(t.datum).getFullYear() === thisYear)
    .reduce((sum, t) => sum + t.bedrag, 0);
  const uitgavenDitJaar = transacties
    .filter((t) => t.type === 'uitgave' && new Date(t.datum).getFullYear() === thisYear)
    .reduce((sum, t) => sum + t.bedrag, 0);
  const nettoWinst = omzetDitJaar - uitgavenDitJaar;
  const openstaandeBtw = transacties
    .filter((t) => t.type === 'inkomst' && t.btw && new Date(t.datum).getFullYear() === thisYear)
    .reduce((sum, t) => sum + (t.bedrag * ((t.btw ?? 0) / 100)), 0);

  const last12 = getLast12Months();
  const maandOverzicht = last12.map((ym) => {
    const inkomsten = transacties
      .filter((t) => t.type === 'inkomst' && toYM(t.datum) === ym)
      .reduce((sum, t) => sum + t.bedrag, 0);
    const uitgaven = transacties
      .filter((t) => t.type === 'uitgave' && toYM(t.datum) === ym)
      .reduce((sum, t) => sum + t.bedrag, 0);
    return { ym, label: getMonthLabel(ym), inkomsten, uitgaven, netto: inkomsten - uitgaven };
  });

  const uniqueCategories = useMemo(
    () => [...new Set(transacties.map((t) => t.categorie))].sort() as TransactieCategorie[],
    [transacties]
  );

  const gesorteerd = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    return [...transacties]
      .filter((t) => {
        const matchSearch =
          !q ||
          t.beschrijving.toLowerCase().includes(q) ||
          (t.factuurNummer ?? '').toLowerCase().includes(q) ||
          categorieLabels[t.categorie].toLowerCase().includes(q);
        const matchCat = selectedCategory === 'alle' || t.categorie === selectedCategory;
        return matchSearch && matchCat;
      })
      .sort((a, b) => new Date(b.datum).getTime() - new Date(a.datum).getTime());
  }, [transacties, debouncedSearch, selectedCategory]);

  const btwKwartalen = useMemo(() => {
    const kwartalen = [
      { label: 'Q1 (jan-mrt)', months: [1, 2, 3] },
      { label: 'Q2 (apr-jun)', months: [4, 5, 6] },
      { label: 'Q3 (jul-sep)', months: [7, 8, 9] },
      { label: 'Q4 (okt-dec)', months: [10, 11, 12] },
    ];
    return kwartalen.map((q) => {
      const omzet = transacties
        .filter((t) => {
          const month = new Date(t.datum).getMonth() + 1;
          return (
            t.type === 'inkomst' &&
            new Date(t.datum).getFullYear() === thisYear &&
            q.months.includes(month)
          );
        })
        .reduce((sum, t) => sum + t.bedrag, 0);
      return { label: q.label, omzet, btw: omzet * 0.21 };
    });
  }, [transacties, thisYear]);

  function updateForm<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/boekhouding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          datum: form.datum,
          beschrijving: form.beschrijving,
          bedrag: Number(form.bedrag),
          type: form.type,
          categorie: form.categorie,
          btw: form.btw ? Number(form.btw) : undefined,
          factuurNummer: form.factuurNummer || undefined,
        }),
      });
      if (!res.ok) {
        const data = await res.json() as { error: unknown };
        setError(typeof data.error === 'string' ? data.error : 'Fout bij opslaan');
        return;
      }
      setShowForm(false);
      setForm({
        datum: new Date().toISOString().slice(0, 10),
        beschrijving: '',
        bedrag: '',
        type: 'inkomst',
        categorie: 'freelance',
        btw: '',
        factuurNummer: '',
      });
      router.refresh();
    } catch {
      setError('Netwerkfout. Probeer opnieuw.');
    } finally {
      setLoading(false);
    }
  }

  function exportCsv() {
    const headers = ['Datum', 'Beschrijving', 'Bedrag', 'Type', 'Categorie', 'BTW', 'Factuurnummer'];
    const rows = [...transacties]
      .sort((a, b) => new Date(b.datum).getTime() - new Date(a.datum).getTime())
      .map((t) => [
        t.datum,
        `"${t.beschrijving.replace(/"/g, '""')}"`,
        t.bedrag.toFixed(2),
        t.type,
        t.categorie,
        t.btw ?? '',
        t.factuurNummer ?? '',
      ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `boekhouding-${thisYear}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* KPI balk */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Omzet dit jaar', value: `€ ${omzetDitJaar.toFixed(2)}`, color: 'text-status-success' },
          { label: 'Uitgaven dit jaar', value: `€ ${uitgavenDitJaar.toFixed(2)}`, color: 'text-status-error' },
          { label: 'Netto winst', value: `€ ${nettoWinst.toFixed(2)}`, color: nettoWinst >= 0 ? 'text-status-success' : 'text-status-error' },
          { label: 'Openstaande BTW', value: `€ ${openstaandeBtw.toFixed(2)}`, color: 'text-text-primary-light dark:text-text-primary-dark' },
        ].map((kpi) => (
          <article key={kpi.label} className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-6">
            <p className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">{kpi.label}</p>
            <p className={`mt-2 text-2xl font-bold ${kpi.color}`}>{kpi.value}</p>
          </article>
        ))}
      </section>

      {/* Maandelijks overzicht */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-6">
        <h2 className="mb-4 text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">Maandelijks overzicht</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border-light dark:border-border-dark text-left text-text-secondary-light dark:text-text-secondary-dark">
                <th className="pb-3 font-medium">Maand</th>
                <th className="pb-3 text-right font-medium">Inkomsten</th>
                <th className="pb-3 text-right font-medium">Uitgaven</th>
                <th className="pb-3 text-right font-medium">Netto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light dark:divide-border-dark">
              {maandOverzicht.map((m) => (
                <tr key={m.ym}>
                  <td className="py-2.5 text-text-secondary-light dark:text-text-secondary-dark">{m.label}</td>
                  <td className="py-2.5 text-right text-status-success">€ {m.inkomsten.toFixed(2)}</td>
                  <td className="py-2.5 text-right text-status-error">€ {m.uitgaven.toFixed(2)}</td>
                  <td className={`py-2.5 text-right font-semibold ${m.netto >= 0 ? 'text-status-success' : 'text-status-error'}`}>
                    € {m.netto.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Formulier + Transacties */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">Transacties</h2>
          <div className="flex gap-2">
            <button
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-light dark:border-border-dark px-3 py-1.5 text-sm text-text-secondary-light dark:text-text-secondary-dark transition-colors hover:border-accent-light/20 dark:hover:border-accent-dark/20 hover:text-text-primary-light dark:hover:text-text-primary-dark"
            >
              <Download className="h-3.5 w-3.5" />
              CSV exporteren
            </button>
            <button
              onClick={() => setShowForm((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent-light dark:bg-accent-dark px-3 py-1.5 text-sm font-semibold text-secondary-light dark:text-secondary-dark transition-colors hover:opacity-90"
            >
              <Plus className="h-3.5 w-3.5" />
              Toevoegen
            </button>
          </div>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="mb-6 rounded-2xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-5">
            <h3 className="mb-4 font-semibold text-text-primary-light dark:text-text-primary-dark">Nieuwe transactie</h3>
            {error && (
              <div className="mb-4 rounded-xl border border-status-error/20 bg-status-error/10 p-3 text-sm text-status-error">
                {error}
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark">Datum *</label>
                <input
                  type="date"
                  required
                  value={form.datum}
                  onChange={(e) => updateForm('datum', e.target.value)}
                  className="w-full rounded-xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark">Type *</label>
                <select
                  value={form.type}
                  onChange={(e) => updateForm('type', e.target.value as TransactieType)}
                  className="w-full rounded-xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none"
                >
                  <option value="inkomst">Inkomst</option>
                  <option value="uitgave">Uitgave</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark">Beschrijving *</label>
                <input
                  type="text"
                  required
                  value={form.beschrijving}
                  onChange={(e) => updateForm('beschrijving', e.target.value)}
                  className="w-full rounded-xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light/50 dark:placeholder-text-secondary-dark/50 focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark">Bedrag (€) *</label>
                <input
                  type="number"
                  required
                  min={0.01}
                  step={0.01}
                  value={form.bedrag}
                  onChange={(e) => updateForm('bedrag', e.target.value)}
                  className="w-full rounded-xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark">Categorie *</label>
                <select
                  value={form.categorie}
                  onChange={(e) => updateForm('categorie', e.target.value as TransactieCategorie)}
                  className="w-full rounded-xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none"
                >
                  {(Object.keys(categorieLabels) as TransactieCategorie[]).map((c) => (
                    <option key={c} value={c}>{categorieLabels[c]}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark">BTW (%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={form.btw}
                  onChange={(e) => updateForm('btw', e.target.value)}
                  className="w-full rounded-xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark">Factuurnummer</label>
                <input
                  type="text"
                  value={form.factuurNummer}
                  onChange={(e) => updateForm('factuurNummer', e.target.value)}
                  className="w-full rounded-xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light/50 dark:placeholder-text-secondary-dark/50 focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none"
                />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-accent-light dark:bg-accent-dark px-4 py-2 text-sm font-semibold text-secondary-light dark:text-secondary-dark disabled:opacity-50 hover:opacity-90 transition-opacity"
              >
                {loading ? 'Opslaan...' : 'Opslaan'}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-xl border border-border-light dark:border-border-dark px-4 py-2 text-sm text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark transition-colors"
              >
                Annuleren
              </button>
            </div>
          </form>
        )}

        {/* Search + filter bar */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary-light dark:text-text-secondary-dark" />
            <input
              type="text"
              placeholder="Zoek transacties..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark pl-9 pr-8 py-2 text-sm text-text-primary-light dark:text-text-primary-dark placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark focus:outline-none focus:ring-2 focus:ring-accent-light/30 dark:focus:ring-accent-dark/30"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Categorie pills */}
          <div className="flex flex-wrap gap-2">
            {(['alle', ...uniqueCategories] as (TransactieCategorie | 'alle')[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={[
                  'rounded-full px-3 py-1.5 text-sm font-medium transition-colors border',
                  selectedCategory === cat
                    ? 'bg-accent-light dark:bg-accent-dark text-secondary-light dark:text-secondary-dark border-accent-light dark:border-accent-dark'
                    : 'border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark text-text-secondary-light dark:text-text-secondary-dark hover:bg-bg-tertiary-light dark:hover:bg-bg-tertiary-dark',
                ].join(' ')}
              >
                {cat === 'alle' ? 'Alle' : categorieLabels[cat as TransactieCategorie]}
              </button>
            ))}
          </div>
        </div>

        {/* Transacties tabel */}
        {gesorteerd.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-8 text-center text-sm text-text-secondary-light dark:text-text-secondary-dark">
            {transacties.length === 0
              ? 'Nog geen transacties geregistreerd.'
              : 'Geen transacties gevonden voor de huidige filters.'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border-light dark:border-border-dark text-left text-text-secondary-light dark:text-text-secondary-dark">
                  <th className="pb-3 font-medium">Datum</th>
                  <th className="pb-3 font-medium">Beschrijving</th>
                  <th className="pb-3 font-medium">Categorie</th>
                  <th className="pb-3 text-right font-medium">Bedrag</th>
                  <th className="pb-3 text-right font-medium">BTW</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light dark:divide-border-dark">
                {gesorteerd.map((t) => (
                  <tr key={t.id}>
                    <td className="py-3 text-text-secondary-light dark:text-text-secondary-dark">
                      {new Date(t.datum).toLocaleDateString('nl-BE')}
                    </td>
                    <td className="py-3 text-text-primary-light dark:text-text-primary-dark">{t.beschrijving}</td>
                    <td className="py-3">
                      <span className="rounded-md bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-2 py-0.5 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                        {categorieLabels[t.categorie]}
                      </span>
                    </td>
                    <td className={`py-3 text-right font-semibold ${t.type === 'inkomst' ? 'text-status-success' : 'text-status-error'}`}>
                      {t.type === 'inkomst' ? '+' : '-'} € {t.bedrag.toFixed(2)}
                    </td>
                    <td className="py-3 text-right text-text-secondary-light dark:text-text-secondary-dark">
                      {t.btw ? `${t.btw}%` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* BTW Kwartaaloverzicht */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-6">
        <h2 className="mb-4 text-lg font-semibold text-text-primary-light dark:text-text-primary-dark flex items-center gap-2">
          <Receipt className="h-5 w-5 text-accent-light dark:text-accent-dark" />
          BTW Kwartaaloverzicht {thisYear}
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {btwKwartalen.map((kwartaal) => (
            <div key={kwartaal.label} className="rounded-xl bg-bg-tertiary-light dark:bg-bg-tertiary-dark p-4">
              <p className="text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider mb-2">
                {kwartaal.label}
              </p>
              <p className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark">
                €&nbsp;{kwartaal.btw.toLocaleString('nl-BE', { minimumFractionDigits: 2 })}
              </p>
              <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">
                Omzet: €&nbsp;{kwartaal.omzet.toLocaleString('nl-BE', { minimumFractionDigits: 2 })}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-text-secondary-light dark:text-text-secondary-dark">
          BTW-tarief: 21% | Gebaseerd op inkomsten per kwartaal ({thisYear})
        </p>
      </section>
    </div>
  );
}
