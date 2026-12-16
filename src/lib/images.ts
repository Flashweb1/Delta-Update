// Single source of truth for which external image hosts the site trusts.
// Used by next.config.ts (to allow next/image optimization) and by
// src/lib/validation.ts (to reject article image URLs on any other host),
// so the two can never drift apart.

export const ALLOWED_IMAGE_HOSTS: { hostname: string; wildcard?: boolean }[] = [
  { hostname: "images.pexels.com" },
  { hostname: "images.unsplash.com" },
  { hostname: "supabase.co", wildcard: true },
];

function hostMatches(hostname: string): boolean {
  return ALLOWED_IMAGE_HOSTS.some((entry) =>
    entry.wildcard
      ? hostname === entry.hostname || hostname.endsWith(`.${entry.hostname}`)
      : hostname === entry.hostname,
  );
}

/**
 * Accepts a site-relative path ("/images/...") or an https URL on an allowed
 * host. Anything else (http, data:, javascript:, an untrusted host) is
 * rejected, so an editor can never paste a link that next/image refuses to
 * render, and so the admin can't be used to proxy/track via arbitrary URLs.
 */
export function isAllowedImageUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/")) return !trimmed.startsWith("//");

  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" && hostMatches(url.hostname);
  } catch {
    return false;
  }
}
