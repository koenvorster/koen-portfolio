import { notFound } from 'next/navigation';
import { getRedis } from '@/lib/redis';
import type { Offerte } from '@/types/offerte';
import { PrintButton } from '@/components/ui/PrintButton';

function parseOfferte(item: unknown): Offerte | null {
  try {
    return JSON.parse(typeof item === 'string' ? item : JSON.stringify(item)) as Offerte;
  } catch {
    return null;
  }
}

export default async function PrintOffertePage({ params }: { params: Promise<{ id: string }> }) {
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
    <html lang="nl">
      <head>
        <meta charSet="utf-8" />
        <title>Offerte {offerte.nummer}</title>
        <style>{`
          @media print { .no-print { display: none !important; } }
          body { font-family: system-ui, sans-serif; color: #111; background: #fff; margin: 0; padding: 0; }
          .page { max-width: 800px; margin: 0 auto; padding: 40px; }
          table { width: 100%; border-collapse: collapse; }
          th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid #e5e7eb; }
          th { background: #f9fafb; font-weight: 600; }
          .text-right { text-align: right; }
          .totals-row td { font-weight: 700; border-top: 2px solid #111; }
        `}</style>
      </head>
      <body>
        <div className="page">
          <div className="no-print" style={{ marginBottom: '24px' }}>
            <PrintButton />
          </div>

          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px' }}>
            <div>
              <h1 style={{ fontSize: '28px', fontWeight: 700, margin: 0 }}>Koen Vorsters</h1>
              <p style={{ color: '#6b7280', margin: '4px 0 0' }}>Product Engineer</p>
              <p style={{ color: '#6b7280', margin: '2px 0 0' }}>koenvorsters.dev</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>OFFERTE</p>
              <p style={{ color: '#6b7280', margin: '4px 0 0' }}>{offerte.nummer}</p>
              <p style={{ color: '#6b7280', margin: '2px 0 0' }}>
                Aangemaakt: {new Date(offerte.aangemaakt).toLocaleDateString('nl-BE')}
              </p>
              <p style={{ color: '#6b7280', margin: '2px 0 0' }}>
                Geldig tot: {new Date(offerte.geldigTot).toLocaleDateString('nl-BE')}
              </p>
            </div>
          </div>

          {/* Klant */}
          <div style={{ marginBottom: '32px' }}>
            <p style={{ fontWeight: 600, marginBottom: '8px' }}>Aan:</p>
            <p style={{ margin: '2px 0' }}>{offerte.klant.naam}</p>
            {offerte.klant.bedrijf && <p style={{ margin: '2px 0' }}>{offerte.klant.bedrijf}</p>}
            <p style={{ margin: '2px 0', color: '#6b7280' }}>{offerte.klant.email}</p>
            {offerte.klant.adres && <p style={{ margin: '2px 0', color: '#6b7280' }}>{offerte.klant.adres}</p>}
            {offerte.klant.btwnummer && <p style={{ margin: '2px 0', color: '#6b7280' }}>BTW: {offerte.klant.btwnummer}</p>}
          </div>

          {/* Items */}
          <table>
            <thead>
              <tr>
                <th>Beschrijving</th>
                <th className="text-right" style={{ textAlign: 'right' }}>Aantal</th>
                <th className="text-right" style={{ textAlign: 'right' }}>Eenheidsprijs</th>
                <th className="text-right" style={{ textAlign: 'right' }}>Totaal</th>
              </tr>
            </thead>
            <tbody>
              {offerte.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.beschrijving}</td>
                  <td style={{ textAlign: 'right' }}>{item.hoeveelheid}</td>
                  <td style={{ textAlign: 'right' }}>€ {item.eenheidsprijs.toFixed(2)}</td>
                  <td style={{ textAlign: 'right' }}>€ {item.totaal.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totalen */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
            <div style={{ minWidth: '240px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', color: '#6b7280' }}>
                <span>Subtotaal</span><span>€ {offerte.subtotaal.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', color: '#6b7280' }}>
                <span>BTW ({offerte.btw}%)</span><span>€ {offerte.btwBedrag.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontWeight: 700, borderTop: '2px solid #111', marginTop: '4px' }}>
                <span>Totaal</span><span>€ {offerte.totaal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {offerte.notities && (
            <div style={{ marginTop: '32px', padding: '16px', background: '#f9fafb', borderRadius: '8px' }}>
              <p style={{ fontWeight: 600, marginBottom: '8px' }}>Notities</p>
              <p style={{ color: '#6b7280', whiteSpace: 'pre-wrap' }}>{offerte.notities}</p>
            </div>
          )}
        </div>
      </body>
    </html>
  );
}
