import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getRedis } from '@/lib/redis';
import { ContactMessage } from '@/types/contact';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const redis = getRedis();
  if (!redis) {
    return NextResponse.json({ messages: [], error: 'Redis not configured' });
  }

  const raw = await redis.lrange('contact:messages', 0, 99);
  const messages: ContactMessage[] = raw
    .map(item => {
      try { return JSON.parse(typeof item === 'string' ? item : JSON.stringify(item)) as ContactMessage; }
      catch { return null; }
    })
    .filter(Boolean) as ContactMessage[];

  return NextResponse.json({ messages });
}
