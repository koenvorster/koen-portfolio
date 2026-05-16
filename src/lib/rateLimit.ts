import { getRedis } from '@/lib/redis';

const requests = new Map<string, number[]>();
const WINDOW_SECONDS = 60 * 60;

export async function checkRateLimit(ip: string, maxPerHour = 5): Promise<boolean> {
  const redis = getRedis();

  if (redis) {
    try {
      const key = `rate-limit:contact:${ip}`;
      const requestCount = await redis.incr(key);

      if (requestCount === 1) {
        await redis.expire(key, WINDOW_SECONDS);
      }

      return requestCount <= maxPerHour;
    } catch {
      // Fall back to in-memory limiting when Redis is unavailable.
    }
  }

  const now = Date.now();
  const windowStart = now - WINDOW_SECONDS * 1000;
  const timestamps = (requests.get(ip) ?? []).filter((t) => t > windowStart);
  if (timestamps.length >= maxPerHour) return false;
  requests.set(ip, [...timestamps, now]);
  return true;
}

export function resetRateLimitStore(): void {
  requests.clear();
}
