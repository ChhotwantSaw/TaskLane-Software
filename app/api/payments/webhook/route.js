// Payment company webhooks (Razorpay or Cashfree). Point the gateway's webhook setting here.
// The signature is verified before anything else, and repeated deliveries are ignored safely.
import { handleWebhook, getGateway, isTestMode } from "@/lib/payments/index.js";
import { store } from "@/lib/payments/store.js";
import { school } from "@/lib/schools/currentSchool.js";

export const runtime = "nodejs";

export async function POST(req) {
  // Test mode never receives outside webhooks, and the sample school never takes real payments.
  if (isTestMode() || school.isSample) return new Response("Not found", { status: 404 });
  const raw = await req.text();
  if (raw.length > 100_000) return new Response("Too large", { status: 413 });
  try {
    const { status, body } = await handleWebhook({ rawBody: raw, headers: req.headers, school, store, gateway: getGateway() });
    return Response.json(body, { status });
  } catch (e) {
    console.error("Webhook failed:", e);
    return Response.json({ error: "Webhook error" }, { status: 500 }); // the gateway will retry
  }
}
