// Payment service: the only module the rest of the app talks to. Switch gateways with the
// PAYMENT_GATEWAY env variable ("mock" | "razorpay" | "cashfree"); nothing else changes.
// To add PhonePe PG or another gateway, add a file in ./gateways with the same exports
// (name, createOrder, createPaymentLink, verifyWebhook, parseWebhook) and register it below.
import { randomBytes } from "node:crypto";
import * as mock from "./gateways/mock.js";
import * as razorpay from "./gateways/razorpay.js";
import * as cashfree from "./gateways/cashfree.js";
import { priceItems } from "./fees.js";
import { buildReceipt } from "./receipt.js";

const gateways = { mock, razorpay, cashfree };

export const gatewayName = () => (process.env.PAYMENT_GATEWAY || "mock").trim().toLowerCase();
export const isTestMode = () => gatewayName() === "mock";

export function getGateway(name = gatewayName()) {
  const g = gateways[name];
  if (!g) throw new Error(`Unknown PAYMENT_GATEWAY "${name}". Use one of: ${Object.keys(gateways).join(", ")}.`);
  return g;
}

const istDate = () => new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10).replace(/-/g, "");

// Builds an order from fee item ids using the school's own fee list. Amounts are never taken
// from the browser or from a token.
export function buildOrder({ school, student, itemIds, id, createdAt = new Date().toISOString() }) {
  const items = [...new Set(itemIds)].map((itemId) => school.feeItems.find((f) => f.id === itemId)).filter(Boolean);
  if (!items.length) throw Object.assign(new Error("Choose at least one fee to pay."), { status: 400 });
  return {
    id, schoolCode: school.code,
    studentId: student.id, studentName: student.name, className: student.className, parentName: student.parentName,
    items: items.map(({ id: itemId, label, amountPaise, sac, taxable }) => ({ id: itemId, label, amountPaise, sac, taxable })),
    amountPaise: priceItems(items, school.gst).totalPaise, status: "created", createdAt,
  };
}

// Creates an order for fee items chosen by id. Amounts always come from the school's own fee
// list on the server, never from the browser. The same idempotency key returns the same order,
// so a double tap on "Pay" never creates two orders.
export async function createFeeOrder({ school, student, itemIds, idempotencyKey, store, gateway = getGateway() }) {
  if (idempotencyKey) {
    const existing = await store.findOrderByIdempotencyKey(idempotencyKey);
    if (existing) return { order: existing, checkout: existing.checkout };
  }
  const draft = buildOrder({ school, student, itemIds, id: `${school.code}-${istDate()}-${randomBytes(4).toString("hex")}` });
  const description = `${school.name} fees: ${draft.items.map((i) => i.label).join(", ")}`.slice(0, 250);
  const { gatewayOrderId, checkout } = await gateway.createOrder({
    orderId: draft.id, amountPaise: draft.amountPaise, description,
    customer: { id: student.id, name: student.parentName, phone: student.parentPhone, email: student.parentEmail },
  });
  const saved = await store.saveOrder({ ...draft, idempotencyKey, gateway: gateway.name, gatewayOrderId, checkout });
  return { order: saved, checkout: saved.checkout };
}

// Handles a gateway webhook. Safe to call many times with the same event: the signature is
// checked first, each event and each payment is processed once, and the amount must match.
// If processing fails part-way, the event is released so the gateway's retry can finish it.
// Returns { status, body } for the HTTP response.
export async function handleWebhook({ rawBody, headers, school, store, gateway = getGateway() }) {
  if (!gateway.verifyWebhook(rawBody, headers)) return { status: 401, body: { error: "Invalid signature" } };

  let evt;
  try { evt = gateway.parseWebhook(rawBody, headers); } catch { return { status: 400, body: { error: "Bad payload" } }; }
  if (evt.type === "ignored") return { status: 200, body: { ok: true, ignored: true } };

  // Some events (for example Razorpay's payment.failed) only carry the gateway's order id.
  const order = (evt.orderId && await store.getOrder(evt.orderId))
    || (evt.gatewayOrderId && await store.findOrderByGatewayOrderId(evt.gatewayOrderId));
  // Acknowledge unknown orders so the gateway stops retrying, but log them for reconciliation.
  if (!order) { console.warn("Webhook for unknown order", evt.orderId, evt.gatewayOrderId, evt.paymentId); return { status: 200, body: { ok: true, unknownOrder: true } }; }

  const eventKey = `${gateway.name}:${evt.eventId}`;
  if (!(await store.claimEvent(eventKey))) return { status: 200, body: { ok: true, duplicate: true } };
  try {
    return await applyEvent({ evt, order, school, store, gateway });
  } catch (e) {
    await store.releaseEvent(eventKey); // let the gateway's retry process it again
    throw e;
  }
}

async function applyEvent({ evt, order, school, store, gateway }) {
  const record = (extra = {}) => store.recordPayment({
    paymentId: evt.paymentId, orderId: order.id, gateway: gateway.name, method: evt.method, amountPaise: evt.amountPaise,
    paidAt: new Date().toISOString(), studentId: order.studentId, studentName: order.studentName, className: order.className, ...extra,
  });
  const refund = async () => {
    await record({ note: "Duplicate payment: refund" });
    await store.updateOrder(order.id, { note: "Paid twice. Refund the extra payment." });
    return { status: 200, body: { ok: true, duplicate: true, needsRefund: true } };
  };

  if (evt.type === "payment.failed") {
    await store.markOrderFailedIfUnpaid(order.id);
    return { status: 200, body: { ok: true, status: "failed" } };
  }

  // Already paid by a different payment: a parent paid twice. Checked before the amount,
  // so a paid order is never moved back to "review".
  if (order.status === "paid" && order.paymentId !== evt.paymentId) return refund();

  if (evt.amountPaise !== order.amountPaise) {
    console.error("Amount mismatch", order.id, evt.amountPaise, order.amountPaise);
    await record({ note: "Amount does not match the order" });
    await store.updateOrder(order.id, { status: "review", note: "Amount paid does not match the order." });
    return { status: 200, body: { ok: true, status: "review" } };
  }

  const { created, payment } = await record();
  if (!created && payment.receiptNo) return { status: 200, body: { ok: true, duplicate: true, receiptNo: payment.receiptNo } };

  // Atomic: only one payment can move the order to "paid" (a conditional UPDATE in a database).
  if (!(await store.markOrderPaid(order.id, evt.paymentId))) return refund();

  const receiptNo = await store.nextReceiptNo(school.code);
  await store.updatePayment(evt.paymentId, { receiptNo });
  await store.updateOrder(order.id, { receiptNo });
  const receipt = buildReceipt({ receiptNo, school, order, payment: { ...payment, receiptNo } });
  // Live schools: send the receipt to the parent on WhatsApp or email here.
  return { status: 200, body: { ok: true, status: "paid", receiptNo }, receipt };
}
