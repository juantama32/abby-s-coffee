import "server-only";

interface Entry {
	count: number;
	resetAt: number;
}
const store = new Map<string, Entry>();

/**
 * Rate limit in-memory (per instance). Cukup untuk menahan spam sederhana;
 * di serverless/multi-instance ganti dengan Upstash Redis.
 */
export function rateLimit(
	key: string,
	max = 3,
	windowMs = 10 * 60 * 1000,
): boolean {
	const now = Date.now();
	if (store.size > 5000) {
		for (const [k, v] of store) if (now > v.resetAt) store.delete(k);
	}
	const entry = store.get(key);
	if (!entry || now > entry.resetAt) {
		store.set(key, { count: 1, resetAt: now + windowMs });
		return true;
	}
	if (entry.count >= max) return false;
	entry.count += 1;
	return true;
}
