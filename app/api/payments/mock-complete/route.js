// TEST MODE ONLY: plays the part of the payment company's checkout. It builds a signed
// webhook and sends it through the exact same webhook handler that real payments use.
import { readJson, fail, clean } from "@/lib/apiGuard";
import { rateLimit, clientIp } from "@/lib/rateLimit";
import { handleWebhook, getGateway, isTestMode, buildOrder } from "@/lib/payments/index.js";
import { signToken, verifyToken } from "@/lib/payments/signing.js";
import { store } from "@/lib/payments/store.js";
import { school, demoStudent } from "@/lib/schools/currentSchool.js";

export const runtime = "nodejs";
const METHODS = ["upi", "card", "netbanking"];

export async function POST(req) {
  if (!school.isSample && !isTestMode()) return fail("Not found.", 404);
  const { data: b, response } = await readJson(req, 4000);
  if (response) return response;
  if (!rateLimit(`paydone:${clientIp(req)}`, 20, 60 * 60 * 1000)) return fail("Too many attempts. Please try again later.", 429);

  try {
    const t = verifyToken(b.orderToken);
    if (!t?.orderId || !Array.isArray(t.itemIds) || !t.orderId.startsWith(`${school.code}-`)) return fail("This test payment has expired. Please start again.", 400);
    const method = METHODS.includes(clean(b.method, 20)) ? clean(b.method, 20) : "upi";

    // Rebuild the order from the school's own fee list (restores it on a different server instance).
    const order = await store.saveOrder({
      ...buildOrder({ school, student: demoStudent, itemIds: t.itemIds, id: t.orderId, createdAt: t.createdAt }),
      gateway: "mock", gatewayOrderId: t.gatewayOrderId,
    });
    const gateway = getGateway("mock");
    const { rawBody, headers } = gateway.simulatePaymentWebhook({ orderId: order.id, gatewayOrderId: order.gatewayOrderId, amountPaise: order.amountPaise, method });
    const result = await handleWebhook({ rawBody, headers, school, store, gateway });

    if (result.status !== 200 || !result.receipt) {
      if (result.body?.duplicate) return fail("This order is already paid.", 409);
      return fail("The test payment did not go through. Please try again.", 400);
    }
    const r = result.receipt;
    return Response.json({
      receiptNo: r.receiptNo, paidAt: r.paidAt, totalPaise: r.totalPaise, method: r.method, student: r.student.name,
      // Ids only; the receipt PDF is rebuilt from the school's data. Expires in a day.
      receiptToken: signToken({ orderId: order.id, itemIds: order.items.map((i) => i.id), receiptNo: r.receiptNo, paymentId: r.paymentId, method: r.method, paidAt: r.paidAt, exp: Date.now() + 24 * 60 * 60 * 1000 }),
    });
  } catch (e) {
    if (e.status === 400) return fail(e.message, 400);
    if (e.code === "NO_TOKEN_SECRET") { console.error(e.message); return fail("Test payments are switched off right now.", 503); }
    console.error("Test payment failed:", e);
    return fail("The test payment did not go through. Please try again.", 500);
  }
}
