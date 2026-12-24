type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

export function allowAttempt(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  if (buckets.size > 4000) {
    for (const [stored, bucket] of buckets) {
      if (bucket.resetAt <= now) {
        buckets.delete(stored);
      }
    }
  }
  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (current.count >= limit) {
    return false;
  }
  current.count += 1;
  return true;
}

export function clientIp(headerList: Headers): string {
  const real = headerList.get("x-real-ip")?.trim();
  if (real) {
    return real.slice(0, 64);
  }
  const forwarded = headerList.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) {
    return forwarded.slice(0, 64);
  }
  return "unknown";
}
