// Creates a fee payment order. Amounts come from the school's fee list on the server.
import { readJson, fail, clean } from "@/lib/apiGuard";
import { rateLimit, clientIp } from "@/lib/rateLimit";
import { createFeeOrder, getGateway, isTestMode } from "@/lib/payments/index.js";
import { signToken } from "@/lib/payments/signing.js";
import { store } from "@/lib/payments/store.js";
import { school, demoStudent } from "@/lib/schools/currentSchool.js";

export const runtime = "nodejs";

// The fictional sample school can never take real money.
const gatewayFor = () => getGateway(school.isSample ? "mock" : undefined);

export async function POST(req) {
  const { data: b, response } = await readJson(req, 4000);
  if (response) return response;
  if (!rateLimit(`pay:${clientIp(req)}`, 20, 60 * 60 * 1000)) return fail("Too many attempts. Please try again later.", 429);

  const itemIds = (Array.isArray(b.items) ? b.items : []).slice(0, 20).map((i) => clean(i, 40));
  const idempotencyKey = /^[\w-]{8,64}$/.test(b.idempotencyKey || "") ? b.idempotencyKey : undefined;
  // A live school identifies the logged-in parent's child here. The sample uses one demo student.
  const student = demoStudent;

  try {
    const gateway = gatewayFor();
    const testMode = gateway.name === "mock";
    // Sign first, so a missing secret fails before any order is created.
    const sign = (order) => signToken({ orderId: order.id, itemIds: order.items.map((i) => i.id), gatewayOrderId: order.gatewayOrderId, createdAt: order.createdAt, exp: Date.now() + 60 * 60 * 1000 });
    if (testMode) sign({ id: "", items: [] });
    const { order, checkout } = await createFeeOrder({ school, student, itemIds, idempotencyKey, store, gateway });
    return Response.json({
      orderId: order.id,
      amountPaise: order.amountPaise,
      items: order.items.map(({ label, amountPaise }) => ({ label, amountPaise })),
      testMode: testMode || isTestMode(),
      checkout,
      // Test mode only: lets the test checkout finish on any server instance. Holds ids, not
      // amounts; the server rebuilds the order from its own fee list. Expires in an hour.
      ...(testMode ? { orderToken: sign(order) } : {}),
    });
  } catch (e) {
    if (e.status === 400) return fail(e.message, 400);
    if (e.code === "NO_TOKEN_SECRET") { console.error(e.message); return fail("Test payments are switched off right now.", 503); }
    console.error("Create order failed:", e);
    return fail("Could not start the payment. Please try again.", 502);
  }
}
