import "server-only";

// Simple in-memory sliding-window limiter (per server process). Good enough for one Node server;
// with several instances, move it to a shared store such as Redis.
const hits = new Map<string, number[]>();

/** Records a hit for `key` and returns true if it is over `limit` hits within `windowMs`. */
export function isRateLimited(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 10_000) for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k);
  return recent.length > limit;
}

/** Best-effort client IP from proxy headers (set by Nginx / the host in production). */
export function clientIp(headers: Headers) {
  return (headers.get("x-forwarded-for")?.split(",")[0] ?? headers.get("x-real-ip") ?? "unknown").trim().slice(0, 45);
}
