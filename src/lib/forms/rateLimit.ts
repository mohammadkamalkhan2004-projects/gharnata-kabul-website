/**
 * Small in-memory sliding-window limiter, one bucket per visitor key (IP address).
 * Enough for a single server; swap for Redis if the site runs on several instances.
 */
const buckets = new Map<string, number[]>()

export function rateLimit(key: string, limit = 5, windowMs = 60_000, now = Date.now()): boolean {
  const recent = (buckets.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= limit) {
    buckets.set(key, recent)
    return false
  }
  recent.push(now)
  buckets.set(key, recent)
  if (buckets.size > 10_000) {
    for (const [k, times] of buckets) if (!times.some((t) => now - t < windowMs)) buckets.delete(k)
  }
  return true
}

export function resetRateLimits(): void {
  buckets.clear()
}
