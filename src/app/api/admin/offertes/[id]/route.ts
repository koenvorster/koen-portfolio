import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getRedis } from '@/lib/redis';
import type { Offerte } from '@/types/offerte';

const statusSchema = z.object({
  status: z.enum(['concept', 'verstuurd', 'geaccepteerd', 'geweigerd']),
});

function parseOfferte(item: unknown): Offerte | null {
  try {
    return JSON.parse(typeof item === 'string' ? item : JSON.stringify(item)) as Offerte;
  } catch {
    return null;
  }
}

async function getAllOffertes(redis: NonNullable<ReturnType<typeof getRedis>>): Promise<Offerte[]> {
  const raw = await redis.lrange('offertes', 0, -1);
  return raw.map(parseOfferte).filter(Boolean) as Offerte[];
}

async function saveAllOffertes(redis: NonNullable<ReturnType<typeof getRedis>>, offertes: Offerte[]): Promise<void> {
  await redis.del('offertes');
  if (offertes.length > 0) {
    await redis.rpush('offertes', ...offertes.map((o) => JSON.stringify(o)));
  }
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const redis = getRedis();
  if (!redis) {
    return NextResponse.json({ error: 'Redis niet geconfigureerd' }, { status: 503 });
  }
  try {
    const offertes = await getAllOffertes(redis);
    const offerte = offertes.find((o) => o.id === id);
    if (!offerte) {
      return NextResponse.json({ error: 'Niet gevonden' }, { status: 404 });
    }
    return NextResponse.json(offerte);
  } catch {
    return NextResponse.json({ error: 'Interne fout' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const redis = getRedis();
  if (!redis) {
    return NextResponse.json({ error: 'Redis niet geconfigureerd' }, { status: 503 });
  }
  try {
    const body = await req.json() as unknown;
    const parsed = statusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const offertes = await getAllOffertes(redis);
    const index = offertes.findIndex((o) => o.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Niet gevonden' }, { status: 404 });
    }
    const updated: Offerte = { ...offertes[index], status: parsed.data.status };
    offertes[index] = updated;
    await saveAllOffertes(redis, offertes);
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ error: 'Interne fout' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const redis = getRedis();
  if (!redis) {
    return NextResponse.json({ error: 'Redis niet geconfigureerd' }, { status: 503 });
  }
  try {
    const offertes = await getAllOffertes(redis);
    const remaining = offertes.filter((o) => o.id !== id);
    await saveAllOffertes(redis, remaining);
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: 'Interne fout' }, { status: 500 });
  }
}
