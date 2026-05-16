import { getRedis } from '@/lib/redis';
import type { Offerte } from '@/types/offerte';
import { OffertesClient } from './OffertesClient';

function parseOfferte(item: unknown): Offerte | null {
  try {
    return JSON.parse(typeof item === 'string' ? item : JSON.stringify(item)) as Offerte;
  } catch {
    return null;
  }
}

export default async function OffertesPage() {
  const redis = getRedis();
  let offertes: Offerte[] = [];

  if (redis) {
    try {
      const raw = await redis.lrange('offertes', 0, -1);
      offertes = raw.map(parseOfferte).filter(Boolean) as Offerte[];
    } catch { /* empty fallback */ }
  }

  return <OffertesClient offertes={offertes} />;
}
