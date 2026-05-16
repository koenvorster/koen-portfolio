import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getRedis } from '@/lib/redis';
import type { Offerte, OfferteItem } from '@/types/offerte';

const klantSchema = z.object({
  naam: z.string().min(1),
  bedrijf: z.string().optional(),
  email: z.string().email(),
  adres: z.string().optional(),
  btwnummer: z.string().optional(),
});

const itemSchema = z.object({
  beschrijving: z.string().min(1),
  hoeveelheid: z.number().positive(),
  eenheidsprijs: z.number().nonnegative(),
});

const offerteCreateSchema = z.object({
  klant: klantSchema,
  items: z.array(itemSchema).min(1),
  btw: z.number().nonnegative(),
  geldigTot: z.string().min(1),
  notities: z.string().optional(),
});

function parseItem(item: unknown): Offerte | null {
  try {
    return JSON.parse(typeof item === 'string' ? item : JSON.stringify(item)) as Offerte;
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
    const raw = await redis.lrange('offertes', 0, -1);
    const offertes = raw.map((item) => parseItem(item)).filter(Boolean) as Offerte[];
    return NextResponse.json(offertes);
  } catch (_err) {
    return NextResponse.json({ error: 'Fout bij ophalen offertes' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const redis = getRedis();
  if (!redis) {
    return NextResponse.json({ error: 'Redis niet geconfigureerd' }, { status: 503 });
  }
  try {
    const body = await req.json() as unknown;
    const parsed = offerteCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const data = parsed.data;

    const raw = await redis.lrange('offertes', 0, -1);
    const count = raw.length;
    const year = new Date().getFullYear();

    const items: OfferteItem[] = data.items.map((item, i) => ({
      id: `item-${i + 1}`,
      beschrijving: item.beschrijving,
      hoeveelheid: item.hoeveelheid,
      eenheidsprijs: item.eenheidsprijs,
      totaal: item.hoeveelheid * item.eenheidsprijs,
    }));

    const subtotaal = items.reduce((sum, item) => sum + item.totaal, 0);
    const btwBedrag = subtotaal * (data.btw / 100);
    const totaal = subtotaal + btwBedrag;

    const offerte: Offerte = {
      id: crypto.randomUUID(),
      nummer: `OFT-${year}-${String(count + 1).padStart(3, '0')}`,
      klant: data.klant,
      items,
      status: 'concept',
      btw: data.btw,
      aangemaakt: new Date().toISOString(),
      geldigTot: data.geldigTot,
      notities: data.notities,
      subtotaal,
      btwBedrag,
      totaal,
    };

    await redis.lpush('offertes', JSON.stringify(offerte));
    return NextResponse.json(offerte, { status: 201 });
  } catch (_err) {
    return NextResponse.json({ error: 'Interne fout' }, { status: 500 });
  }
}
