type RateLimitEntry = {
  count: number;
  resetAt: number;
};

export function createRateLimiter(windowMs: number, maxRequests: number, maxEntries = 5_000) {
  if (windowMs <= 0 || maxRequests <= 0 || maxEntries <= 0) {
    throw new Error("Rate limiter configuration must be positive.");
  }

  const entries = new Map<string, RateLimitEntry>();

  return (key: string, now = Date.now()): boolean => {
    const current = entries.get(key);

    if (!current || current.resetAt <= now) {
      if (entries.size >= maxEntries) {
        for (const [entryKey, entry] of entries) {
          if (entry.resetAt <= now) entries.delete(entryKey);
        }
        if (entries.size >= maxEntries) {
          const oldestKey = entries.keys().next().value;
          if (oldestKey !== undefined) entries.delete(oldestKey);
        }
      }

      entries.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }

    if (current.count >= maxRequests) return false;

    current.count += 1;
    return true;
  };
}
