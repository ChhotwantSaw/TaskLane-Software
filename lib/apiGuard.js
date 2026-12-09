// Shared checks for public form endpoints: same-site origin and a size-limited JSON body.
import { siteUrl } from "@/lib/seo";

export function allowedOrigin(origin) {
  if (process.env.NODE_ENV !== "production") return true;
  if (!origin) return false;
  const allowed = new Set([siteUrl, siteUrl.replace("://www.", "://")]);
  if (process.env.VERCEL_URL) allowed.add(`https://${process.env.VERCEL_URL}`);
  return allowed.has(origin);
}

export const fail = (error, status) => Response.json({ error }, { status });

// Returns { data } or { response } with the error to send back.
export async function readJson(req, maxBytes = 10_000) {
  if (!allowedOrigin(req.headers.get("origin"))) return { response: fail("Invalid request.", 403) };
  if (Number(req.headers.get("content-length") || 0) > maxBytes) return { response: fail("Request too large.", 413) };
  try {
    const raw = await req.text();
    if (raw.length > maxBytes) return { response: fail("Request too large.", 413) };
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("not an object");
    return { data };
  } catch {
    return { response: fail("Invalid request.", 400) };
  }
}

export const clean = (v, max) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
