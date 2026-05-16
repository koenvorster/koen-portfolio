import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getRedis } from '@/lib/redis';
import type { Transactie } from '@/types/boekhouding';

const transactieSchema = z.object({
  datum: z.string().min(1),
  beschrijving: z.string().min(1),
  bedrag: z.number().positive(),
  type: z.enum(['inkomst', 'uitgave']),
  categorie: z.enum(['freelance', 'hosting', 'software', 'hardware', 'reizen', 'abonnement', 'andere']),
  btw: z.number().nonnegative().optional(),
  factuurNummer: z.string().optional(),
  gekoppeldeOfferteId: z.string().optional(),
});

function parseTransactie(item: unknown): Transactie | null {
  try {
    return JSON.parse(typeof item === 'string' ? item : JSON.stringify(item)) as Transactie;
  } catch {
    return null;
  }
}

export async function GET() {
  const redis = getRedis();
  if (!redis) {
    return NextResponse.json({ error: 'Redis niet geconfigureerd' }, { status: 503 });
  }
  try {
    const raw = await redis.lrange('boekhouding:transacties', 0, -1);
    const transacties = raw.map(parseTransactie).filter(Boolean) as Transactie[];
    return NextResponse.json(transacties);
  } catch {
    return NextResponse.json({ error: 'Fout bij ophalen transacties' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const redis = getRedis();
  if (!redis) {
    return NextResponse.json({ error: 'Redis niet geconfigureerd' }, { status: 503 });
  }
  try {
    const body = await req.json() as unknown;
    const parsed = transactieSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const transactie: Transactie = {
      id: crypto.randomUUID(),
      ...parsed.data,
    };
    await redis.lpush('boekhouding:transacties', JSON.stringify(transactie));
    return NextResponse.json(transactie, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Interne fout' }, { status: 500 });
  }
}
