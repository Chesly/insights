let quotaBlockedUntil = 0;
const QUOTA_BACKOFF_MS = 15 * 60 * 1000;

/** Shared process-level circuit breaker for Supabase's non-transient egress 402. */
export function isSupabaseQuotaBlocked(): boolean {
  return Date.now() < quotaBlockedUntil;
}

export function markSupabaseQuotaBlocked(): void {
  quotaBlockedUntil = Math.max(quotaBlockedUntil, Date.now() + QUOTA_BACKOFF_MS);
}

export function isSupabaseQuotaError(error: unknown): boolean {
  if (!error) return false;
  const value = error as { message?: string; code?: string; status?: number };
  const details = [value.message || "", value.code || "", value.status == null ? "" : String(value.status)].join(" ");
  return /(?:^|\D)402(?:\D|$)|exceed_egress_quota|egress.*quota/i.test(details);
}
