'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { OfferteStatus } from '@/types/offerte';

const statusOptions: { value: OfferteStatus; label: string }[] = [
  { value: 'concept', label: 'Concept' },
  { value: 'verstuurd', label: 'Verstuurd' },
  { value: 'geaccepteerd', label: 'Geaccepteerd' },
  { value: 'geweigerd', label: 'Geweigerd' },
];

export function OfferteStatusSelect({ offerteId, currentStatus }: { offerteId: string; currentStatus: OfferteStatus }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<OfferteStatus>(currentStatus);

  async function handleChange(newStatus: OfferteStatus) {
    setLoading(true);
    try {
      await fetch(`/api/admin/offertes/${offerteId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      setStatus(newStatus);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {statusOptions.map((opt) => (
        <button
          key={opt.value}
          disabled={loading || status === opt.value}
          onClick={() => handleChange(opt.value)}
          className={[
            'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors disabled:opacity-50',
            status === opt.value
              ? 'bg-accent text-secondary'
              : 'border border-text-muted/10 text-text-muted hover:text-text-main hover:border-accent/20',
          ].join(' ')}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
