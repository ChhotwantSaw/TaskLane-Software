// School demo enquiries from /schools. Sends an email to the team (Resend) and, if
// SCHOOL_LEADS_WEBHOOK_URL is set, adds a row to a Google Sheet via an Apps Script web app
// (see docs/schools.md). The request succeeds if at least one of the two worked.
import { Resend } from "resend";
import { readJson, fail, clean } from "@/lib/apiGuard";
import { rateLimit, clientIp } from "@/lib/rateLimit";
import { verifyTurnstile } from "@/lib/turnstile";
import { needs as NEEDS, studentRanges } from "@/lib/schools/content";

export const runtime = "nodejs";
const HOUR = 60 * 60 * 1000;
const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,99}$/u;
const TEXT_RE = /^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} .,'&()/-]{1,149}$/u;

export async function POST(req) {
  const { data: b, response } = await readJson(req);
  if (response) return response;
  if (b.hp_x7) return Response.json({ ok: true }); // honeypot
  if (!rateLimit(`school:${clientIp(req)}`, 5, HOUR)) return fail("Too many requests. Please message us on WhatsApp instead.", 429);

  if (!(await verifyTurnstile(b.turnstile, clientIp(req)))) return fail("Please complete the quick check above the button and try again.", 400);

  const lead = {
    school: clean(b.school, 150),
    town: clean(b.town, 80),
    contact: clean(b.contact, 100),
    phone: clean(b.phone, 30),
    students: clean(b.students, 30),
    needs: (Array.isArray(b.needs) ? b.needs : []).map((n) => clean(n, 60)).filter((n) => NEEDS.includes(n)),
    message: String(b.message ?? "").trim().slice(0, 1000),
  };
  if (!TEXT_RE.test(lead.school)) return fail("Please enter your school's name.", 400);
  if (!TEXT_RE.test(lead.town)) return fail("Please enter your town or city.", 400);
  if (!NAME_RE.test(lead.contact)) return fail("Please enter the contact person's name using letters only.", 400);
  const digits = lead.phone.replace(/\D/g, "").length;
  if (digits < 10 || digits > 13) return fail("Please enter a valid mobile number.", 400);
  if (!studentRanges.includes(lead.students)) return fail("Please choose the number of students.", 400);
  if (!lead.needs.length) return fail("Please tick at least one thing you need.", 400);

  const text = [
    `School: ${lead.school}`, `Town: ${lead.town}`, `Contact person: ${lead.contact}`, `Phone: ${lead.phone}`,
    `Students: ${lead.students}`, `Needs: ${lead.needs.join(", ")}`, "", "Message:", lead.message || "-",
  ].join("\n");

  const results = await Promise.allSettled([sendEmail(lead, text), sendToSheet(lead)]);
  const delivered = results.filter((r) => r.status === "fulfilled" && r.value === true).length;
  results.forEach((r) => r.status === "rejected" && console.error("School enquiry delivery failed:", r.reason));
  if (!delivered) return fail("We could not send your enquiry. Please message us on WhatsApp or call us.", 502);
  return Response.json({ ok: true });
}

async function sendEmail(lead, text) {
  const { RESEND_API_KEY, RESEND_FROM, BOOKING_TO } = process.env;
  if (!RESEND_API_KEY || !BOOKING_TO) return false;
  const to = BOOKING_TO.split(",").map((a) => a.trim()).filter(Boolean);
  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: RESEND_FROM || "Stellar Solution <onboarding@resend.dev>",
    to,
    subject: `School demo request: ${lead.school}, ${lead.town}`,
    text,
  });
  if (error) throw new Error(`Resend: ${error.message || JSON.stringify(error)}`);
  return true;
}

async function sendToSheet(lead) {
  const { SCHOOL_LEADS_WEBHOOK_URL: url, SCHOOL_LEADS_WEBHOOK_TOKEN: token } = process.env;
  if (!url) return false;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, receivedAt: new Date().toISOString(), source: "stellarsolution.in/schools", ...lead, needs: lead.needs.join(", ") }),
    signal: AbortSignal.timeout(8000),
    redirect: "follow",
  });
  // The Apps Script in docs/schools.md replies "ok" only after it has saved the row.
  const reply = (await res.text()).trim();
  if (!res.ok || reply !== "ok") throw new Error(`Sheet webhook returned ${res.status}: ${reply.slice(0, 80)}`);
  return true;
}
