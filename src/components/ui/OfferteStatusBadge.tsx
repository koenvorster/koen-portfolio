'use client';

import type { OfferteStatus } from '@/types/offerte';

const kleuren: Record<OfferteStatus, string> = {
  concept: 'bg-text-muted/10 text-text-muted',
  verstuurd: 'bg-blue-500/10 text-blue-400',
  geaccepteerd: 'bg-green-500/10 text-green-400',
  geweigerd: 'bg-red-500/10 text-red-400',
};

const labels: Record<OfferteStatus, string> = {
  concept: 'Concept',
  verstuurd: 'Verstuurd',
  geaccepteerd: 'Geaccepteerd',
  geweigerd: 'Geweigerd',
};

export function OfferteStatusBadge({ status }: { status: OfferteStatus }) {
  return (
    <span className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium ${kleuren[status]}`}>
      {labels[status]}
    </span>
  );
}
