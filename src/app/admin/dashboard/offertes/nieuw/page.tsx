'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2 } from 'lucide-react';

interface ItemRow {
  id: string;
  beschrijving: string;
  hoeveelheid: number;
  eenheidsprijs: number;
}

interface FormData {
  klantNaam: string;
  klantBedrijf: string;
  klantEmail: string;
  klantAdres: string;
  klantBtwnummer: string;
  geldigTot: string;
  btw: number;
  notities: string;
}

function newRow(): ItemRow {
  return { id: crypto.randomUUID(), beschrijving: '', hoeveelheid: 1, eenheidsprijs: 0 };
}

export default function NieuweOffertePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>({
    klantNaam: '',
    klantBedrijf: '',
    klantEmail: '',
    klantAdres: '',
    klantBtwnummer: '',
    geldigTot: '',
    btw: 21,
    notities: '',
  });
  const [items, setItems] = useState<ItemRow[]>([newRow()]);

  function updateForm<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateItem(id: string, field: keyof Omit<ItemRow, 'id'>, value: string | number) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  const subtotaal = items.reduce((sum, item) => sum + item.hoeveelheid * item.eenheidsprijs, 0);
  const btwBedrag = subtotaal * (form.btw / 100);
  const totaal = subtotaal + btwBedrag;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/offertes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          klant: {
            naam: form.klantNaam,
            bedrijf: form.klantBedrijf || undefined,
            email: form.klantEmail,
            adres: form.klantAdres || undefined,
            btwnummer: form.klantBtwnummer || undefined,
          },
          items: items.map((item) => ({
            beschrijving: item.beschrijving,
            hoeveelheid: item.hoeveelheid,
            eenheidsprijs: item.eenheidsprijs,
          })),
          btw: form.btw,
          geldigTot: form.geldigTot,
          notities: form.notities || undefined,
        }),
      });
      if (!res.ok) {
        const data = await res.json() as { error: unknown };
        setError(typeof data.error === 'string' ? data.error : 'Onbekende fout');
        return;
      }
      router.push('/admin/dashboard/offertes');
    } catch {
      setError('Netwerkfout. Probeer opnieuw.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <header className="rounded-3xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark">Nieuwe offerte</h1>
        <p className="mt-2 text-text-secondary-light dark:text-text-secondary-dark">Vul de klantgegevens en regelitems in.</p>
      </header>

      {error && (
        <div className="rounded-xl border border-status-error/20 bg-status-error/10 p-4 text-sm text-status-error">
          {error}
        </div>
      )}

      {/* Klantgegevens */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-6">
        <h2 className="mb-4 text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">Klantgegevens</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">Naam *</label>
            <input
              type="text"
              required
              value={form.klantNaam}
              onChange={(e) => updateForm('klantNaam', e.target.value)}
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-3 py-2 text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light/50 dark:placeholder-text-secondary-dark/50 focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none focus:ring-2 focus:ring-accent-light/20 dark:focus:ring-accent-dark/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">Bedrijf</label>
            <input
              type="text"
              value={form.klantBedrijf}
              onChange={(e) => updateForm('klantBedrijf', e.target.value)}
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-3 py-2 text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light/50 dark:placeholder-text-secondary-dark/50 focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none focus:ring-2 focus:ring-accent-light/20 dark:focus:ring-accent-dark/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">E-mail *</label>
            <input
              type="email"
              required
              value={form.klantEmail}
              onChange={(e) => updateForm('klantEmail', e.target.value)}
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-3 py-2 text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light/50 dark:placeholder-text-secondary-dark/50 focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none focus:ring-2 focus:ring-accent-light/20 dark:focus:ring-accent-dark/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">Adres</label>
            <input
              type="text"
              value={form.klantAdres}
              onChange={(e) => updateForm('klantAdres', e.target.value)}
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-3 py-2 text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light/50 dark:placeholder-text-secondary-dark/50 focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none focus:ring-2 focus:ring-accent-light/20 dark:focus:ring-accent-dark/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">BTW-nummer</label>
            <input
              type="text"
              value={form.klantBtwnummer}
              onChange={(e) => updateForm('klantBtwnummer', e.target.value)}
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-3 py-2 text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light/50 dark:placeholder-text-secondary-dark/50 focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none focus:ring-2 focus:ring-accent-light/20 dark:focus:ring-accent-dark/20"
            />
          </div>
        </div>
      </section>

      {/* Offerte details */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-6">
        <h2 className="mb-4 text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">Offertedetails</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">Geldig tot *</label>
            <input
              type="date"
              required
              value={form.geldigTot}
              onChange={(e) => updateForm('geldigTot', e.target.value)}
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-3 py-2 text-text-primary-light dark:text-text-primary-dark focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none focus:ring-2 focus:ring-accent-light/20 dark:focus:ring-accent-dark/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">BTW (%)</label>
            <input
              type="number"
              min={0}
              max={100}
              value={form.btw}
              onChange={(e) => updateForm('btw', Number(e.target.value))}
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-3 py-2 text-text-primary-light dark:text-text-primary-dark focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none focus:ring-2 focus:ring-accent-light/20 dark:focus:ring-accent-dark/20"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">Notities</label>
            <textarea
              value={form.notities}
              onChange={(e) => updateForm('notities', e.target.value)}
              rows={3}
              className="w-full rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-3 py-2 text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light/50 dark:placeholder-text-secondary-dark/50 focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none focus:ring-2 focus:ring-accent-light/20 dark:focus:ring-accent-dark/20"
            />
          </div>
        </div>
      </section>

      {/* Regelitems */}
      <section className="rounded-2xl border border-border-light dark:border-border-dark bg-secondary-light dark:bg-secondary-dark p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark">Regelitems</h2>
          <button
            type="button"
            onClick={() => setItems((prev) => [...prev, newRow()])}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border-light dark:border-border-dark px-3 py-1.5 text-sm text-text-secondary-light dark:text-text-secondary-dark transition-colors hover:border-accent-light/20 dark:hover:border-accent-dark/20 hover:text-text-primary-light dark:hover:text-text-primary-dark"
          >
            <Plus className="h-3.5 w-3.5" />
            Voeg item toe
          </button>
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-[1fr_80px_100px_100px_40px] gap-2 text-xs font-semibold uppercase tracking-wider text-text-secondary-light dark:text-text-secondary-dark">
            <span>Beschrijving</span>
            <span>Aantal</span>
            <span>Prijs (€)</span>
            <span>Totaal (€)</span>
            <span />
          </div>
          {items.map((item) => (
            <div key={item.id} className="grid grid-cols-[1fr_80px_100px_100px_40px] items-center gap-2">
              <input
                type="text"
                placeholder="Omschrijving"
                value={item.beschrijving}
                onChange={(e) => updateItem(item.id, 'beschrijving', e.target.value)}
                className="rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light/50 dark:placeholder-text-secondary-dark/50 focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none"
              />
              <input
                type="number"
                min={0.01}
                step={0.01}
                value={item.hoeveelheid}
                onChange={(e) => updateItem(item.id, 'hoeveelheid', Number(e.target.value))}
                className="rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none"
              />
              <input
                type="number"
                min={0}
                step={0.01}
                value={item.eenheidsprijs}
                onChange={(e) => updateItem(item.id, 'eenheidsprijs', Number(e.target.value))}
                className="rounded-xl border border-border-light dark:border-border-dark bg-bg-tertiary-light dark:bg-bg-tertiary-dark px-3 py-2 text-sm text-text-primary-light dark:text-text-primary-dark focus:border-accent-light/40 dark:focus:border-accent-dark/40 focus:outline-none"
              />
              <span className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                {(item.hoeveelheid * item.eenheidsprijs).toFixed(2)}
              </span>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                disabled={items.length === 1}
                className="flex items-center justify-center rounded-lg p-1.5 text-text-secondary-light dark:text-text-secondary-dark transition-colors hover:text-status-error disabled:opacity-30"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Totaalberekening */}
        <div className="mt-6 space-y-2 border-t border-border-light dark:border-border-dark pt-4 text-sm">
          <div className="flex justify-between text-text-secondary-light dark:text-text-secondary-dark">
            <span>Subtotaal</span>
            <span>€ {subtotaal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-text-secondary-light dark:text-text-secondary-dark">
            <span>BTW ({form.btw}%)</span>
            <span>€ {btwBedrag.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-base font-bold text-text-primary-light dark:text-text-primary-dark">
            <span>Totaal</span>
            <span>€ {totaal.toFixed(2)}</span>
          </div>
        </div>
      </section>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-accent-light dark:bg-accent-dark px-6 py-2.5 text-sm font-semibold text-secondary-light dark:text-secondary-dark transition-colors hover:opacity-90 disabled:opacity-50"
        >
          {loading ? 'Opslaan...' : 'Offerte aanmaken'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-xl border border-border-light dark:border-border-dark px-6 py-2.5 text-sm font-semibold text-text-secondary-light dark:text-text-secondary-dark transition-colors hover:border-accent-light/20 dark:hover:border-accent-dark/20 hover:text-text-primary-light dark:hover:text-text-primary-dark"
        >
          Annuleren
        </button>
      </div>
    </form>
  );
}
