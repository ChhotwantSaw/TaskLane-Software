// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { priceItems, lateFee, feeStatus, ledger, summarize, toCsv, formatINR, reminderMessage } from "../lib/payments/fees.js";
import { createMemoryStore } from "../lib/payments/store.js";
import { createFeeOrder, handleWebhook, getGateway } from "../lib/payments/index.js";
import { receiptPdf, buildReceipt } from "../lib/payments/receipt.js";
import { signToken, verifyToken } from "../lib/payments/signing.js";
import * as razorpay from "../lib/payments/gateways/razorpay.js";
import * as cashfree from "../lib/payments/gateways/cashfree.js";
import { sampleSchool, sampleStudent, sampleRegister } from "../lib/schools/sampleSchool.js";
import { schoolJsonLd, schoolLlmsTxt } from "../lib/schools/schoolSeo.js";
import { waLink, sectionsMessage } from "../lib/schools/whatsapp.js";

const rule = { graceDays: 5, type: "perDay", amountPaise: 1000, capPaise: 20000 };

test("formats rupees the Indian way", () => {
  assert.equal(formatINR(12345600), "₹1,23,456");
  assert.equal(formatINR(150050), "₹1,500.50");
});

test("GST is split into CGST and SGST, or IGST, only on taxable items", () => {
  const items = [{ amountPaise: 100000 }, { amountPaise: 50000, taxable: true }];
  assert.deepEqual(priceItems(items).totalPaise, 150000);
  const intra = priceItems(items, { ratePercent: 18 });
  assert.equal(intra.totalPaise, 159000);
  assert.deepEqual(intra.taxes.map((t) => t.label), ["CGST 9%", "SGST 9%"]);
  assert.equal(priceItems(items, { ratePercent: 18, interState: true }).taxes[0].label, "IGST 18%");
});

test("late fee respects grace days, per-day rate and cap", () => {
  assert.equal(lateFee({ dueDate: "2026-12-10", onDate: "2026-12-15", rule }), 0);
  assert.equal(lateFee({ dueDate: "2026-12-10", onDate: "2026-12-18", rule }), 3000);
  assert.equal(lateFee({ dueDate: "2026-12-10", onDate: "2027-02-10", rule }), 20000);
  assert.equal(lateFee({ dueDate: "2026-12-10", onDate: "2026-12-20", rule: { graceDays: 0, type: "flat", amountPaise: 5000 } }), 5000);
});

test("partial payments: pending, partial, overdue and paid", () => {
  const base = { duePaise: 200000, dueDate: "2026-12-10", rule };
  assert.equal(feeStatus({ ...base, asOf: "2026-12-01" }).status, "pending");
  assert.equal(feeStatus({ ...base, asOf: "2026-12-12", payments: [{ amountPaise: 100000, paidOn: "2026-12-09" }] }).status, "partial");
  const overdue = feeStatus({ ...base, asOf: "2026-12-20", payments: [{ amountPaise: 100000, paidOn: "2026-12-09" }] });
  assert.equal(overdue.status, "overdue");
  assert.equal(overdue.lateFeePaise, 5000);
  assert.equal(overdue.balancePaise, 105000);
  const paidLate = feeStatus({ ...base, asOf: "2026-12-30", payments: [{ amountPaise: 100000, paidOn: "2026-12-09" }, { amountPaise: 105000, paidOn: "2026-12-20" }] });
  assert.equal(paidLate.status, "paid");
});

test("sample fee register has every status the admin view shows", () => {
  const rows = ledger({ ...sampleRegister, rule });
  const s = summarize(rows);
  assert.equal(rows.length, 10);
  assert.ok(s.paid > 0 && s.overdue > 0, JSON.stringify(s));
});

test("CSV export quotes text and blocks spreadsheet formulas", () => {
  const csv = toCsv([{ a: '=HYPERLINK("x")', b: "Kumar, R." }], [{ label: "A", value: (r) => r.a }, { label: "B", value: (r) => r.b }]);
  assert.equal(csv, 'A,B\r\n"\'=HYPERLINK(""x"")","Kumar, R."\r\n');
});

test("signed tokens reject tampering and expiry", () => {
  const t = signToken({ n: 1, exp: Date.now() + 1000 }, "s");
  assert.equal(verifyToken(t, "s").n, 1);
  assert.equal(verifyToken(t.slice(0, -2) + "xx", "s"), null);
  assert.equal(verifyToken(signToken({ n: 1, exp: Date.now() - 1 }, "s"), "s"), null);
});

test("orders use server prices and are idempotent", async () => {
  const store = createMemoryStore();
  const gateway = getGateway("mock");
  const a = await createFeeOrder({ school: sampleSchool, student: sampleStudent, itemIds: ["tuition-jan", "transport-jan", "tuition-jan"], idempotencyKey: "key-12345678", store, gateway });
  assert.equal(a.order.amountPaise, 260000);
  const b = await createFeeOrder({ school: sampleSchool, student: sampleStudent, itemIds: ["admission"], idempotencyKey: "key-12345678", store, gateway });
  assert.equal(b.order.id, a.order.id);
  await assert.rejects(createFeeOrder({ school: sampleSchool, student: sampleStudent, itemIds: ["made-up"], store, gateway }), /at least one fee/);
});

test("webhook: bad signature rejected, payment recorded once, receipt issued", async () => {
  const store = createMemoryStore();
  const gateway = getGateway("mock");
  const { order } = await createFeeOrder({ school: sampleSchool, student: sampleStudent, itemIds: ["tuition-jan"], store, gateway });
  const hook = gateway.simulatePaymentWebhook({ orderId: order.id, gatewayOrderId: order.gatewayOrderId, amountPaise: order.amountPaise, method: "upi" });

  const forged = await handleWebhook({ rawBody: hook.rawBody, headers: new Headers({ "x-mock-signature": "0".repeat(64) }), school: sampleSchool, store, gateway });
  assert.equal(forged.status, 401);

  const first = await handleWebhook({ ...hook, school: sampleSchool, store, gateway });
  assert.equal(first.body.status, "paid");
  assert.equal(first.receipt.receiptNo, "LSPS-00001");
  const again = await handleWebhook({ ...hook, school: sampleSchool, store, gateway });
  assert.equal(again.body.duplicate, true);
  assert.equal((await store.listPayments()).length, 1);

  const second = gateway.simulatePaymentWebhook({ orderId: order.id, gatewayOrderId: order.gatewayOrderId, amountPaise: order.amountPaise, method: "card" });
  const twice = await handleWebhook({ ...second, school: sampleSchool, store, gateway });
  assert.equal(twice.body.needsRefund, true);
});

test("webhook: wrong amount is held for review, not marked paid", async () => {
  const store = createMemoryStore();
  const gateway = getGateway("mock");
  const { order } = await createFeeOrder({ school: sampleSchool, student: sampleStudent, itemIds: ["tuition-jan"], store, gateway });
  const hook = gateway.simulatePaymentWebhook({ orderId: order.id, gatewayOrderId: order.gatewayOrderId, amountPaise: 100, method: "upi" });
  const r = await handleWebhook({ ...hook, school: sampleSchool, store, gateway });
  assert.equal(r.body.status, "review");
  assert.equal((await store.getOrder(order.id)).status, "review");
});

test("Razorpay webhook signature and parsing", () => {
  process.env.RAZORPAY_WEBHOOK_SECRET = "rzp_secret";
  const body = JSON.stringify({ event: "order.paid", payload: { payment: { entity: { id: "pay_1", order_id: "order_1", amount: 180000, method: "upi", notes: {} } }, order: { entity: { receipt: "LSPS-1" } } } });
  const sig = createHmac("sha256", "rzp_secret").update(body).digest("hex");
  assert.equal(razorpay.verifyWebhook(body, new Headers({ "x-razorpay-signature": sig })), true);
  assert.equal(razorpay.verifyWebhook(body + " ", new Headers({ "x-razorpay-signature": sig })), false);
  const e = razorpay.parseWebhook(body, new Headers({ "x-razorpay-event-id": "evt_1" }));
  assert.deepEqual([e.type, e.orderId, e.paymentId, e.amountPaise, e.eventId], ["payment.succeeded", "LSPS-1", "pay_1", 180000, "evt_1"]);
});

test("Cashfree webhook signature and parsing", () => {
  process.env.CASHFREE_SECRET_KEY = "cf_secret";
  const body = JSON.stringify({ type: "PAYMENT_SUCCESS_WEBHOOK", data: { order: { order_id: "LSPS-2" }, payment: { cf_payment_id: 42, payment_status: "SUCCESS", payment_amount: 1800.5, payment_group: "upi" } } });
  const ts = "1760000000";
  const sig = createHmac("sha256", "cf_secret").update(ts + body).digest("base64");
  assert.equal(cashfree.verifyWebhook(body, new Headers({ "x-webhook-signature": sig, "x-webhook-timestamp": ts })), true);
  assert.equal(cashfree.verifyWebhook(body, new Headers({ "x-webhook-signature": sig, "x-webhook-timestamp": "1" })), false);
  const e = cashfree.parseWebhook(body, new Headers());
  assert.deepEqual([e.type, e.orderId, e.paymentId, e.amountPaise], ["payment.succeeded", "LSPS-2", "42", 180050]);
});

test("receipt PDF is a valid one-page PDF", () => {
  const order = { id: "LSPS-1", studentName: "Aarav K.", className: "Nursery", parentName: "Mr. R. Kumar", items: [{ label: "Tuition fee (Jan) – ₹ (sample)", amountPaise: 180000 }] };
  const r = buildReceipt({ receiptNo: "LSPS-00001", school: sampleSchool, order, payment: { paidAt: "2026-12-09T10:00:00Z", method: "upi", paymentId: "p1", gateway: "mock" } });
  const pdf = receiptPdf(r).toString("latin1");
  assert.ok(pdf.startsWith("%PDF-1.4") && pdf.trimEnd().endsWith("%%EOF"));
  assert.match(pdf, /TEST MODE/);
  assert.match(pdf, /Tuition fee \\\(Jan\\\) - Rs\. {2}\\\(sample\\\)/);
  const xref = Number(pdf.match(/startxref\n(\d+)/)[1]);
  assert.equal(pdf.slice(xref, xref + 4), "xref");
});

test("school template SEO data is consistent and has no reviews", () => {
  const ld = schoolJsonLd(sampleSchool);
  const types = ld["@graph"].map((n) => [].concat(n["@type"]).join("+"));
  assert.ok(types.includes("Preschool+LocalBusiness") && types.includes("FAQPage") && types.includes("Event") && types.includes("BreadcrumbList"));
  assert.ok(!JSON.stringify(ld).includes("aggregateRating") && !JSON.stringify(ld).includes('"Review"'));
  assert.match(schoolLlmsTxt(sampleSchool), /Established: 2018/);
});

test("WhatsApp links carry the chosen sections", () => {
  const url = waLink("+91 89204 97324", sectionsMessage("Hi", ["Home", "Fees"]));
  assert.ok(url.startsWith("https://wa.me/918920497324?text="));
  assert.equal(decodeURIComponent(url.split("text=")[1]), "Hi\n\nSections I want:\n- Home\n- Fees");
});

test("reminder message includes amount and link", () => {
  const m = reminderMessage({ schoolName: "LSPS", parentName: "Kumar", studentName: "Aarav", month: "January", balancePaise: 180000, link: "https://x" });
  assert.match(m, /₹1,800/);
  assert.match(m, /https:\/\/x/);
});

// ---- Fixes from the security audit ----
import { istDate } from "../lib/payments/receipt.js";
import { tokenSecret } from "../lib/payments/signing.js";

async function paidSetup() {
  const store = createMemoryStore();
  const gateway = getGateway("mock");
  const { order } = await createFeeOrder({ school: sampleSchool, student: sampleStudent, itemIds: ["tuition-jan"], store, gateway });
  const hook = (amountPaise = order.amountPaise) => gateway.simulatePaymentWebhook({ orderId: order.id, gatewayOrderId: order.gatewayOrderId, amountPaise, method: "upi" });
  return { store, gateway, order, hook };
}

test("a failure part-way releases the event so the gateway retry completes it", async () => {
  const { store, gateway, order, hook } = await paidSetup();
  const h = hook();
  const real = store.nextReceiptNo;
  store.nextReceiptNo = async () => { throw new Error("database down"); };
  await assert.rejects(handleWebhook({ ...h, school: sampleSchool, store, gateway }), /database down/);
  store.nextReceiptNo = real;
  const retry = await handleWebhook({ ...h, school: sampleSchool, store, gateway });
  assert.equal(retry.body.status, "paid");
  assert.ok(retry.receipt.receiptNo);
  assert.equal((await store.getOrder(order.id)).receiptNo, retry.receipt.receiptNo);
});

test("a paid order is never moved back to review by a later payment", async () => {
  const { store, gateway, order, hook } = await paidSetup();
  await handleWebhook({ ...hook(), school: sampleSchool, store, gateway });
  const odd = await handleWebhook({ ...hook(12345), school: sampleSchool, store, gateway });
  assert.equal(odd.body.needsRefund, true);
  assert.equal((await store.getOrder(order.id)).status, "paid");
});

test("two payments at the same moment: one receipt, the other flagged for refund", async () => {
  const { store, gateway, order, hook } = await paidSetup();
  const [a, b] = await Promise.all([hook(), hook()].map((h) => handleWebhook({ ...h, school: sampleSchool, store, gateway })));
  assert.equal([a, b].filter((r) => r.receipt).length, 1);
  assert.equal([a, b].filter((r) => r.body.needsRefund).length, 1);
  assert.equal((await store.getOrder(order.id)).status, "paid");
});

test("Razorpay payment.failed is matched by the gateway order id", async () => {
  process.env.RAZORPAY_WEBHOOK_SECRET = "rzp_secret";
  const store = createMemoryStore();
  await store.saveOrder({ id: "LSPS-9", gatewayOrderId: "order_ABC", amountPaise: 100, status: "created" });
  const body = JSON.stringify({ event: "payment.failed", payload: { payment: { entity: { id: "pay_9", order_id: "order_ABC", amount: 100, method: "card", notes: {} } } } });
  const sig = createHmac("sha256", "rzp_secret").update(body).digest("hex");
  const r = await handleWebhook({ rawBody: body, headers: new Headers({ "x-razorpay-signature": sig, "x-razorpay-event-id": "e9" }), school: sampleSchool, store, gateway: razorpay });
  assert.equal(r.body.status, "failed");
  assert.equal((await store.getOrder("LSPS-9")).status, "failed");
});

test("receipt dates are in India time", () => {
  assert.equal(istDate("2027-01-09T20:30:00Z"), "2027-01-10");
});

test("production refuses to sign tokens without a real secret", () => {
  const env = { ...process.env };
  try {
    process.env.NODE_ENV = "production";
    delete process.env.PAYMENT_TOKEN_SECRET;
    assert.throws(() => tokenSecret(), /PAYMENT_TOKEN_SECRET/);
    process.env.PAYMENT_TOKEN_SECRET = "short";
    assert.throws(() => tokenSecret(), /PAYMENT_TOKEN_SECRET/);
    process.env.PAYMENT_TOKEN_SECRET = "x".repeat(40);
    assert.equal(tokenSecret(), "x".repeat(40));
  } finally {
    process.env = env;
  }
});

test("the in-memory store cannot grow without limit", async () => {
  const store = createMemoryStore({ maxEntries: 50 });
  for (let i = 0; i < 500; i++) await store.saveOrder({ id: `O${i}`, gatewayOrderId: `G${i}`, amountPaise: 1 });
  assert.equal(await store.getOrder("O0"), null);
  assert.ok(await store.getOrder("O499"));
});

test("Cashfree refuses an order without the parent's real mobile number", async () => {
  process.env.CASHFREE_APP_ID = "x"; process.env.CASHFREE_SECRET_KEY = "y";
  await assert.rejects(cashfree.createOrder({ orderId: "LSPS-1", amountPaise: 100, customer: { name: "Parent" } }), /10-digit mobile/);
});
