import { db } from "@/db";
import { rateLimits } from "@/db/schema";
import { sql } from "drizzle-orm";

// A DB-backed limiter for the newsroom login endpoint specifically.
// src/lib/rateLimit.ts keeps counts in server memory, which is reset on
// every cold start and is per-instance on serverless hosting — fine for
// slowing down low-stakes spam (comments, polls, tips) but not enough to
// meaningfully throttle a password-guessing attempt against /api/auth/login.
// This table-backed version survives restarts and is shared across every
// instance, using one atomic upsert per call so concurrent requests can't
// race past the limit.
export async function loginRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): Promise<{ ok: boolean; retryAfter: number }> {
  const now = new Date();
  const freshResetAt = new Date(now.getTime() + windowMs);

  try {
    const [row] = await db
      .insert(rateLimits)
      .values({ key, count: 1, resetAt: freshResetAt })
      .onConflictDoUpdate({
        target: rateLimits.key,
        set: {
          count: sql`case when ${rateLimits.resetAt} <= now() then 1 else ${rateLimits.count} + 1 end`,
          resetAt: sql`case when ${rateLimits.resetAt} <= now() then ${freshResetAt.toISOString()}::timestamptz else ${rateLimits.resetAt} end`,
        },
      })
      .returning({ count: rateLimits.count, resetAt: rateLimits.resetAt });

    if (!row) return { ok: true, retryAfter: 0 };

    if (row.count > limit) {
      const retryAfter = Math.max(1, Math.ceil((row.resetAt.getTime() - now.getTime()) / 1000));
      return { ok: false, retryAfter };
    }
    return { ok: true, retryAfter: 0 };
  } catch (error) {
    // Fail open: a database hiccup should not lock editors out of signing
    // in, and this limiter is defense-in-depth, not the only protection
    // (the password itself, plus HTTPS and the session HMAC, still apply).
    console.error("loginRateLimit", error);
    return { ok: true, retryAfter: 0 };
  }
}
