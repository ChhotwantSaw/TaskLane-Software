// HMAC helpers shared by the gateways, the webhook handler and signed tokens.
import { createHmac, timingSafeEqual } from "node:crypto";

export function hmac(secret, data, encoding = "hex") {
  return createHmac("sha256", secret).update(data).digest(encoding);
}

// Constant-time comparison, so an attacker cannot guess a signature byte by byte.
export function safeEqual(a, b) {
  const x = Buffer.from(String(a ?? ""));
  const y = Buffer.from(String(b ?? ""));
  return x.length === y.length && x.length > 0 && timingSafeEqual(x, y);
}

// Secret used to sign order and receipt tokens. Production always needs PAYMENT_TOKEN_SECRET
// (32+ random characters): a secret written in the code would let anyone sign their own tokens.
// Only local development and automated tests fall back to a fixed value.
export function tokenSecret() {
  const s = process.env.PAYMENT_TOKEN_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV !== "production") return "local-development-only-token-secret";
  throw Object.assign(new Error("Set PAYMENT_TOKEN_SECRET (32+ random characters) to enable payments."), { code: "NO_TOKEN_SECRET" });
}

// A compact signed token: base64url(JSON) + "." + signature. Not encrypted, so never put secrets in it.
export function signToken(payload, secret = tokenSecret()) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${hmac(secret, body, "base64url")}`;
}

export function verifyToken(token, secret = tokenSecret()) {
  const [body, sig] = String(token ?? "").split(".");
  if (!body || !sig || !safeEqual(sig, hmac(secret, body, "base64url"))) return null;
  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (data.exp && Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}
