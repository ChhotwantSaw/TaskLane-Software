import { Resend } from "resend";
import { TOPICS, MAX_DAYS_AHEAD, slotLabel, istToday, addDays, slotsFor } from "@/lib/booking";
import { siteUrl } from "@/lib/seo";
import { rateLimit, clientIp } from "@/lib/rateLimit";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";

const clean = (v, max) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
const MAX_BODY_BYTES = 10_000;
const HOUR = 60 * 60 * 1000;
// Letters (any language), spaces, dots, apostrophes and hyphens. Blocks links and other text
// someone could use to turn the confirmation email into spam or phishing.
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,99}$/u;

// Only accept submissions sent from this website's own pages.
function allowedOrigin(origin) {
  if (!origin) return false;
  const allowed = new Set([siteUrl, siteUrl.replace("://www.", "://")]);
  if (process.env.VERCEL_URL) allowed.add(`https://${process.env.VERCEL_URL}`);
  if (process.env.NODE_ENV !== "production") return true;
  return allowed.has(origin);
}

const fail = (error, status) => Response.json({ error }, { status });

export async function POST(req) {
  if (!allowedOrigin(req.headers.get("origin"))) return fail("Invalid request.", 403);
  if (Number(req.headers.get("content-length") || 0) > MAX_BODY_BYTES) return fail("Request too large.", 413);

  let b;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) return fail("Request too large.", 413);
    b = JSON.parse(raw);
    if (!b || typeof b !== "object") throw new Error("not an object");
  } catch { return fail("Invalid request.", 400); }

  // Honeypot: a hidden field people never see. Its name is meaningless so browser autofill leaves it empty.
  if (b.hp_x7) {
    console.warn("Booking ignored: hidden honeypot field was filled (bot or autofill).");
    return Response.json({ ok: true });
  }
  // At most 5 submissions per visitor per hour.
  if (!rateLimit(`ip:${clientIp(req)}`, 5, HOUR)) return fail("Too many requests. Please try again later or email us directly.", 429);
  if (!(await verifyTurnstile(b.turnstile, clientIp(req)))) return fail("Please complete the quick check above the button and try again.", 400);
  console.log("Booking request received for", clean(b.date, 10), clean(b.time, 5));

  const name = clean(b.name, 100);
  const email = clean(b.email, 150);
  const phone = clean(b.phone, 30);
  const company = clean(b.company, 120);
  const topic = clean(b.topic, 100);
  const message = String(b.message ?? "").trim().slice(0, 2000);
  const date = clean(b.date, 10);
  const time = clean(b.time, 5);

  const today = istToday();
  if (!NAME_RE.test(name)) return Response.json({ error: "Please enter your name using letters only." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: "Please enter a valid email." }, { status: 400 });
  const phoneDigits = phone.replace(/\D/g, "").length;
  if (phoneDigits < 7 || phoneDigits > 15) return Response.json({ error: "Please enter a valid phone number." }, { status: 400 });
  if (!TOPICS.includes(topic)) return Response.json({ error: "Please choose a topic." }, { status: 400 });
  if (message.length < 10) return Response.json({ error: "Please tell us a little about where your team loses time or leads." }, { status: 400 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date <= today || date > addDays(today, MAX_DAYS_AHEAD))
    return Response.json({ error: "Please choose a date within the next 60 days." }, { status: 400 });
  if (!slotsFor(date).includes(time)) return Response.json({ error: "Please choose a time." }, { status: 400 });

  // At most 3 confirmation emails to the same address per day.
  if (!rateLimit(`email:${email.toLowerCase()}`, 3, 24 * HOUR)) return fail("We already have requests from this email. We will be in touch soon.", 429);

  const when = `${date} at ${slotLabel(time)} IST`;
  const details = [
    `Name: ${name}`, `Email: ${email}`, `Phone: ${phone}`, `Company: ${company || "-"}`,
    `Topic: ${topic}`, `Preferred time: ${when}`, "", "What they want to improve:", message,
  ].join("\n");

  const { RESEND_API_KEY, RESEND_FROM, BOOKING_TO } = process.env;
  if (!RESEND_API_KEY || !BOOKING_TO) {
    console.error("Email not configured: set RESEND_API_KEY and BOOKING_TO.");
    return Response.json({ error: "Booking is temporarily unavailable. Please email us directly." }, { status: 500 });
  }

  const bookingRecipients = BOOKING_TO.split(",").map((address) => address.trim()).filter(Boolean);
  if (!bookingRecipients.length) {
    console.error("Email not configured: BOOKING_TO has no valid recipients.");
    return Response.json({ error: "Booking is temporarily unavailable. Please email us directly." }, { status: 500 });
  }

  const resend = new Resend(RESEND_API_KEY);
  // The visitor email greets by name only when it looks like a real name (at most 4 words,
  // 40 characters), so the form cannot be used to send sentences to someone else's inbox.
  const greetName = name.length <= 40 && name.split(/\s+/).length <= 4 ? name : "there";
  const from = RESEND_FROM || "Stellar Solution <onboarding@resend.dev>";

  try {
    const notification = await resend.emails.send({
      from,
      to: bookingRecipients,
      replyTo: email,
      subject: `New call request: ${name}, ${date} ${slotLabel(time)} IST`,
      text: details,
    });

    if (notification.error) {
      console.error("Resend notification error:", notification.error);
      return Response.json({ error: "We could not send your request. Please email us directly." }, { status: 502 });
    }
    console.log("Booking email accepted by Resend:", notification.data?.id, "to", bookingRecipients.join(", "));
  } catch (e) {
    console.error("Booking email failed:", e);
    return Response.json({ error: "We could not send your request. Please email us directly." }, { status: 502 });
  }

  // Confirmation to the visitor. A failure here does not fail the booking.
  resend.emails.send({
    from,
    to: email,
    subject: "We received your call request",
    // Only fixed wording, the validated name and the chosen slot. Free-text fields are never sent
    // to the visitor's address, so this form cannot be used to send arbitrary content to anyone.
    text: `Hi ${greetName},\n\nThanks for reaching out. We received your request for a free 30-minute call on ${when} (${topic}). We will confirm the slot by email within one business day.\n\nIf you need to change the time, just reply to this email.\n\nStellar Solution`,
  }).then((confirmation) => {
    if (confirmation.error) console.error("Resend confirmation error:", confirmation.error);
    else console.log("Confirmation email accepted by Resend:", confirmation.data?.id);
  }).catch((e) => console.error("Confirmation email failed:", e));

  return Response.json({ ok: true });
}
