// Cloudflare Turnstile (free bot check) for the public forms. Switched on by setting
// NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY; without them the forms work as before.
export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

// Returns true if the visitor passed the check (or Turnstile is not configured).
export async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token || typeof token !== "string" || token.length > 2048) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, ...(ip && ip !== "unknown" ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(5000),
    });
    const out = await res.json();
    return out.success === true;
  } catch (e) {
    // Cloudflare unreachable: let the request through rather than lose a real lead.
    // The other limits (origin, honeypot, rate limit) still apply.
    console.error("Turnstile check unavailable:", e.message);
    return true;
  }
}
