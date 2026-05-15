const requests = new Map<string, number[]>();

export function checkRateLimit(ip: string, maxPerHour = 5): boolean {
  const now = Date.now();
  const windowStart = now - 60 * 60 * 1000;
  const timestamps = (requests.get(ip) ?? []).filter((t) => t > windowStart);
  if (timestamps.length >= maxPerHour) return false;
  requests.set(ip, [...timestamps, now]);
  return true;
}
