// Cashfree Payments adapter (https://docs.cashfree.com/reference/pg-new-apis-endpoint).
// Uses Cashfree's hosted checkout. Env: CASHFREE_APP_ID, CASHFREE_SECRET_KEY,
// CASHFREE_ENV=sandbox|production. Webhooks are signed with the secret key.
import { hmac, safeEqual } from "../signing.js";

export const name = "cashfree";
const API_VERSION = "2023-08-01";
const base = () => (process.env.CASHFREE_ENV === "production" ? "https://api.cashfree.com/pg" : "https://sandbox.cashfree.com/pg");
const rupees = (paise) => Number((paise / 100).toFixed(2));

async function call(path, body) {
  const { CASHFREE_APP_ID: id, CASHFREE_SECRET_KEY: secret } = process.env;
  if (!id || !secret) throw new Error("Set CASHFREE_APP_ID and CASHFREE_SECRET_KEY.");
  const res = await fetch(`${base()}${path}`, {
    method: "POST",
    headers: { "x-client-id": id, "x-client-secret": secret, "x-api-version": API_VERSION, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Cashfree ${path} failed: ${res.status} ${out?.message || ""}`);
  return out;
}

// Cashfree needs the parent's real mobile number (it sends OTPs and receipts to it).
// Refuse rather than send a made-up number.
function customerDetails(c = {}) {
  const phone = (c.phone || "").replace(/\D/g, "").slice(-10);
  if (phone.length !== 10) throw Object.assign(new Error("The parent's 10-digit mobile number is needed for online payment."), { status: 400 });
  return {
    customer_id: (c.id || phone).replace(/[^\w-]/g, "").slice(0, 50),
    customer_phone: phone,
    customer_name: c.name, customer_email: c.email,
  };
}

export async function createOrder({ orderId, amountPaise, description, customer, returnUrl }) {
  const o = await call("/orders", {
    order_id: orderId, order_amount: rupees(amountPaise), order_currency: "INR", order_note: description,
    customer_details: customerDetails(customer),
    ...(returnUrl ? { order_meta: { return_url: returnUrl } } : {}),
  });
  // Cashfree identifies the order by our own order id, so that is the gateway order id too.
  return { gatewayOrderId: orderId, checkout: { gateway: name, paymentSessionId: o.payment_session_id, orderId, amountPaise } };
}

export async function createPaymentLink({ orderId, amountPaise, description, customer = {}, expireBy }) {
  const l = await call("/links", {
    link_id: orderId, link_amount: rupees(amountPaise), link_currency: "INR", link_purpose: description,
    customer_details: { customer_phone: customerDetails(customer).customer_phone, customer_name: customer.name, customer_email: customer.email },
    link_notify: { send_sms: false, send_email: false },
    ...(expireBy ? { link_expiry_time: new Date(expireBy).toISOString() } : {}),
  });
  return { linkId: l.link_id, url: l.link_url, amountPaise };
}

export function verifyWebhook(rawBody, headers) {
  const secret = process.env.CASHFREE_SECRET_KEY;
  const ts = headers.get("x-webhook-timestamp");
  if (!secret || !ts) return false;
  return safeEqual(headers.get("x-webhook-signature"), hmac(secret, ts + rawBody, "base64"));
}

export function parseWebhook(rawBody, headers) {
  const e = JSON.parse(rawBody);
  const order = e.data?.order;
  const pay = e.data?.payment;
  if (!order || !pay) return { type: "ignored" };
  const eventId = headers?.get?.("x-webhook-id") || `${e.type}:${pay.cf_payment_id}`;
  const common = {
    eventId, orderId: order.order_id, gatewayOrderId: order.order_id, paymentId: String(pay.cf_payment_id),
    amountPaise: Math.round(Number(pay.payment_amount) * 100), method: pay.payment_group,
  };
  if (e.type === "PAYMENT_SUCCESS_WEBHOOK" && pay.payment_status === "SUCCESS") return { ...common, type: "payment.succeeded" };
  if (e.type === "PAYMENT_FAILED_WEBHOOK") return { ...common, type: "payment.failed" };
  return { type: "ignored" };
}
