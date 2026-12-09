// Razorpay adapter (https://razorpay.com/docs/api/). Uses hosted Checkout, so card data never
// touches our servers. Env: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET.
// In the Razorpay dashboard, add a webhook to https://<site>/api/payments/webhook with the
// "order.paid" and "payment.failed" events and the same webhook secret.
import { hmac, safeEqual } from "../signing.js";

export const name = "razorpay";
const API = "https://api.razorpay.com/v1";

function auth() {
  const { RAZORPAY_KEY_ID: id, RAZORPAY_KEY_SECRET: secret } = process.env;
  if (!id || !secret) throw new Error("Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.");
  return { id, header: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}` };
}

async function call(path, body) {
  const { header } = auth();
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { Authorization: header, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Razorpay ${path} failed: ${res.status} ${out?.error?.description || ""}`);
  return out;
}

export async function createOrder({ orderId, amountPaise, description }) {
  // "receipt" carries our own order id so the webhook can find the order again.
  const o = await call("/orders", { amount: amountPaise, currency: "INR", receipt: orderId, notes: { order_id: orderId, description } });
  return { gatewayOrderId: o.id, checkout: { gateway: name, key: auth().id, orderId: o.id, amountPaise, currency: "INR" } };
}

export async function createPaymentLink({ orderId, amountPaise, description, customer = {}, expireBy }) {
  const l = await call("/payment_links", {
    amount: amountPaise, currency: "INR", reference_id: orderId, description,
    customer: { name: customer.name, contact: customer.phone, email: customer.email },
    notify: { sms: false, email: false }, // we send the link ourselves on WhatsApp
    ...(expireBy ? { expire_by: Math.floor(expireBy / 1000) } : {}),
    notes: { order_id: orderId },
  });
  return { linkId: l.id, url: l.short_url, amountPaise };
}

export function verifyWebhook(rawBody, headers) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return false;
  return safeEqual(headers.get("x-razorpay-signature"), hmac(secret, rawBody));
}

export function parseWebhook(rawBody, headers) {
  const e = JSON.parse(rawBody);
  const pay = e.payload?.payment?.entity;
  const order = e.payload?.order?.entity;
  const eventId = headers?.get?.("x-razorpay-event-id") || `${e.event}:${pay?.id}`;
  if (e.event === "order.paid" && pay) {
    return {
      eventId, type: "payment.succeeded",
      orderId: order?.receipt || pay.notes?.order_id,
      gatewayOrderId: pay.order_id, paymentId: pay.id, amountPaise: pay.amount, method: pay.method,
    };
  }
  if (e.event === "payment.failed" && pay) {
    return { eventId, type: "payment.failed", orderId: pay.notes?.order_id, gatewayOrderId: pay.order_id, paymentId: pay.id, amountPaise: pay.amount, method: pay.method };
  }
  return { type: "ignored" };
}
