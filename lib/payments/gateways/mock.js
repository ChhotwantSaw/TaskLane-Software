// Test-mode gateway. No money moves. It behaves like a real gateway: it creates orders,
// and "payments" arrive as signed webhooks that go through the same verification code.
import { randomUUID } from "node:crypto";
import { hmac, safeEqual, tokenSecret } from "../signing.js";

export const name = "mock";
// Derived from the token secret, so there is no secret written in the code.
const secret = () => hmac(tokenSecret(), "mock-webhook-signing");

export async function createOrder({ orderId, amountPaise }) {
  return { gatewayOrderId: `mock_order_${randomUUID().slice(0, 12)}`, checkout: { gateway: name, orderId, amountPaise } };
}

export async function createPaymentLink({ orderId, amountPaise }) {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  return { linkId: `mock_link_${orderId}`, url: `${base}/schools#fee-payments`, amountPaise };
}

// Builds the webhook a real gateway would send after a successful test payment.
export function simulatePaymentWebhook({ orderId, gatewayOrderId, amountPaise, method }) {
  const body = JSON.stringify({
    id: `mock_evt_${randomUUID()}`,
    event: "payment.succeeded",
    payment: { id: `mock_pay_${randomUUID().slice(0, 14)}`, order_id: gatewayOrderId, receipt: orderId, amount: amountPaise, method },
  });
  return { rawBody: body, headers: new Headers({ "x-mock-signature": hmac(secret(), body) }) };
}

export function verifyWebhook(rawBody, headers) {
  return safeEqual(headers.get("x-mock-signature"), hmac(secret(), rawBody));
}

export function parseWebhook(rawBody) {
  const e = JSON.parse(rawBody);
  if (e.event !== "payment.succeeded" && e.event !== "payment.failed") return { type: "ignored" };
  return {
    eventId: e.id,
    type: e.event,
    orderId: e.payment.receipt,
    gatewayOrderId: e.payment.order_id,
    paymentId: e.payment.id,
    amountPaise: e.payment.amount,
    method: e.payment.method || "upi",
  };
}
