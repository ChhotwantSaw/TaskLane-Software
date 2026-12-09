// Payment storage. This in-memory version is for test mode and automated tests only:
// on Vercel every server instance has its own memory and it is wiped on each deploy.
// For a live school, replace these functions with a database (for example Postgres or
// Supabase) and keep the same function names. Notes for the database version:
//   - payment id and event id must be UNIQUE constraints (idempotency survives retries).
//   - markOrderPaid must be one conditional UPDATE:
//       UPDATE orders SET status='paid', payment_id=$2 WHERE id=$1 AND (status<>'paid' OR payment_id=$2)
//     and return whether a row changed, so two payments can never both "win".

// Oldest entries are dropped past this size, so test traffic cannot fill a server's memory.
const DEFAULT_MAX = 2000;

function capped(map, max) {
  while (map.size > max) map.delete(map.keys().next().value);
}

export function createMemoryStore({ maxEntries = DEFAULT_MAX } = {}) {
  const orders = new Map(); // orderId -> order
  const byIdempotencyKey = new Map(); // idempotency key -> orderId
  const byGatewayOrderId = new Map(); // gateway order id -> orderId
  const payments = new Map(); // gateway paymentId -> payment   (UNIQUE)
  const events = new Map(); // gateway event ids already handled (UNIQUE)
  let receiptSeq = 0;
  const trim = () => [orders, byIdempotencyKey, byGatewayOrderId, payments, events].forEach((m) => capped(m, maxEntries));

  return {
    async saveOrder(order) {
      if (order.idempotencyKey && byIdempotencyKey.has(order.idempotencyKey)) return orders.get(byIdempotencyKey.get(order.idempotencyKey));
      if (!orders.has(order.id)) {
        orders.set(order.id, { ...order });
        if (order.idempotencyKey) byIdempotencyKey.set(order.idempotencyKey, order.id);
        if (order.gatewayOrderId) byGatewayOrderId.set(order.gatewayOrderId, order.id);
        trim();
      }
      return orders.get(order.id);
    },
    async findOrderByIdempotencyKey(key) {
      const id = byIdempotencyKey.get(key);
      return id ? orders.get(id) || null : null;
    },
    async findOrderByGatewayOrderId(gatewayOrderId) {
      const id = byGatewayOrderId.get(gatewayOrderId);
      return id ? orders.get(id) || null : null;
    },
    async getOrder(id) {
      return orders.get(id) || null;
    },
    async updateOrder(id, patch) {
      const o = orders.get(id);
      if (o) orders.set(id, { ...o, ...patch });
      return orders.get(id) || null;
    },
    // Moves the order to "paid" only if it is not already paid by a different payment.
    // Returns true if this payment is the one that paid the order.
    async markOrderPaid(id, paymentId) {
      const o = orders.get(id);
      if (!o) return false;
      if (o.status === "paid") return o.paymentId === paymentId;
      orders.set(id, { ...o, status: "paid", paymentId });
      return true;
    },
    async markOrderFailedIfUnpaid(id) {
      const o = orders.get(id);
      if (o && o.status !== "paid") orders.set(id, { ...o, status: "failed" });
    },
    // Returns false when this event was already handled (gateways retry webhooks).
    async claimEvent(eventId) {
      if (events.has(eventId)) return false;
      events.set(eventId, Date.now());
      trim();
      return true;
    },
    // Undo a claim when processing failed, so the gateway's retry is processed again.
    async releaseEvent(eventId) {
      events.delete(eventId);
    },
    // Records a payment once per gateway payment id. Returns { created, payment }.
    async recordPayment(payment) {
      if (payments.has(payment.paymentId)) return { created: false, payment: payments.get(payment.paymentId) };
      payments.set(payment.paymentId, { ...payment });
      trim();
      return { created: true, payment: payments.get(payment.paymentId) };
    },
    async updatePayment(paymentId, patch) {
      const p = payments.get(paymentId);
      if (p) payments.set(paymentId, { ...p, ...patch });
    },
    async nextReceiptNo(prefix) {
      receiptSeq += 1;
      return `${prefix}-${String(receiptSeq).padStart(5, "0")}`;
    },
    async listPayments() {
      return [...payments.values()];
    },
  };
}

// One shared store per server instance.
const g = globalThis;
export const store = g.__schoolPaymentStore || (g.__schoolPaymentStore = createMemoryStore());
