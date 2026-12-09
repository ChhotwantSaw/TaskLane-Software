"use client";
// Test-mode fee payment: a parent's payment page, a stand-in for the payment company's
// checkout, and the receipt. Runs the real order, webhook and receipt code. No money moves.
import { useMemo, useState } from "react";
import Icon from "./Icon";
import { sampleSchool, sampleStudent } from "@/lib/schools/sampleSchool";
import { formatINR, priceItems } from "@/lib/payments/fees";

const METHODS = [
  { id: "upi", label: "UPI", note: "Google Pay, PhonePe, Paytm or any UPI app" },
  { id: "card", label: "Debit or credit card", note: "Visa, Mastercard, RuPay" },
  { id: "netbanking", label: "Net banking", note: "All major banks" },
];
const btn = "inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold text-white transition disabled:opacity-60";

async function post(url, body) {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const out = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(out.error || "Something went wrong. Please try again.");
  return out;
}

export default function PaymentDemo() {
  const [picked, setPicked] = useState(["tuition-jan", "transport-jan"]);
  const [stage, setStage] = useState("choose"); // choose | checkout | done
  const [method, setMethod] = useState("upi");
  const [order, setOrder] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const items = sampleSchool.feeItems.filter((f) => picked.includes(f.id));
  // One key per fee selection: a retry after a network error returns the same order.
  const pickedKey = [...picked].sort().join(",");
  const idempotencyKey = useMemo(() => (crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`).replace(/[^\w-]/g, "").slice(0, 64), [pickedKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const total = priceItems(items, sampleSchool.gst).totalPaise;
  const flip = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  async function start() {
    setError(""); setBusy(true);
    try {
      setOrder(await post("/api/payments/order", { items: picked, idempotencyKey }));
      setStage("checkout");
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }

  async function pay() {
    setError(""); setBusy(true);
    try {
      setReceipt(await post("/api/payments/mock-complete", { orderToken: order.orderToken, method }));
      setStage("done");
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }

  const reset = () => { setStage("choose"); setOrder(null); setReceipt(null); setError(""); };

  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-slate-900/10">
      <div className="flex items-center justify-between gap-3 bg-orange-50 px-5 py-3">
        <span className="font-bold text-orange-900">{sampleSchool.name}</span>
        <span className="rounded-full bg-amber-300 px-2.5 py-1 text-xs font-bold text-amber-950">TEST MODE</span>
      </div>

      <div aria-live="polite" className="p-5">
        {stage === "choose" && (
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-sm text-muted">Paying for</p>
              <p className="font-semibold">{sampleStudent.name} · {sampleStudent.className}</p>
            </div>
            <fieldset>
              <legend className="mb-2 text-sm font-semibold">Choose fees to pay</legend>
              <ul className="flex flex-col gap-2">
                {sampleSchool.feeItems.map((f) => (
                  <li key={f.id}>
                    <label className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border border-slate-300 px-3 has-[:checked]:border-brand has-[:checked]:bg-blue-50">
                      <input type="checkbox" checked={picked.includes(f.id)} onChange={() => flip(f.id)} className="h-5 w-5 accent-brand" />
                      <span className="flex-1 text-[15px]">{f.label}</span>
                      <span className="font-semibold">{formatINR(f.amountPaise)}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
            <div className="flex items-center justify-between border-t border-line pt-3 text-lg font-bold"><span>Total</span><span>{formatINR(total)}</span></div>
            <button type="button" onClick={start} disabled={busy || !picked.length} className={`${btn} bg-emerald-700 hover:bg-emerald-800`}>
              {busy ? "Starting..." : `Pay ${formatINR(total)}`}
            </button>
          </div>
        )}

        {stage === "checkout" && order && (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-muted">Secure checkout by the payment company (test)</p>
            <p className="text-2xl font-extrabold">{formatINR(order.amountPaise)}</p>
            <fieldset>
              <legend className="mb-2 text-sm font-semibold">Pay with</legend>
              <div className="flex flex-col gap-2">
                {METHODS.map((m) => (
                  <label key={m.id} className="flex min-h-[52px] cursor-pointer items-center gap-3 rounded-xl border border-slate-300 px-3 has-[:checked]:border-brand has-[:checked]:bg-blue-50">
                    <input type="radio" name="pay-method" value={m.id} checked={method === m.id} onChange={() => setMethod(m.id)} className="h-5 w-5 accent-brand" />
                    <span><span className="block font-semibold">{m.label}</span><span className="text-sm text-muted">{m.note}</span></span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="button" onClick={pay} disabled={busy} className={`${btn} bg-brand hover:bg-brand-dark`}>
              {busy ? "Paying..." : `Pay ${formatINR(order.amountPaise)} (test)`}
            </button>
            <button type="button" onClick={reset} className="min-h-[44px] text-sm font-semibold text-muted underline">Cancel</button>
          </div>
        )}

        {stage === "done" && receipt && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-100 text-emerald-800"><Icon name="check" /></span>
              <div><p className="text-lg font-bold">Payment successful</p><p className="text-sm text-muted">Test mode. No money was charged.</p></div>
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 rounded-xl bg-paper p-4 text-[15px]">
              <dt className="text-muted">Receipt no</dt><dd className="font-semibold">{receipt.receiptNo}</dd>
              <dt className="text-muted">Student</dt><dd>{receipt.student}</dd>
              <dt className="text-muted">Amount</dt><dd className="font-semibold">{formatINR(receipt.totalPaise)}</dd>
              <dt className="text-muted">Paid by</dt><dd>{METHODS.find((m) => m.id === receipt.method)?.label}</dd>
              <dt className="text-muted">Date</dt><dd>{new Date(receipt.paidAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</dd>
            </dl>
            <div className="rounded-2xl rounded-tl-sm bg-[#DCF8C6] p-3 text-[14px] leading-relaxed text-stone-900">
              <p className="text-xs font-semibold text-emerald-900">WhatsApp to parent</p>
              Fee received: {formatINR(receipt.totalPaise)} for {receipt.student}. Receipt {receipt.receiptNo} is attached. Thank you! - {sampleSchool.name}
            </div>
            <a href={`/api/payments/receipt?token=${encodeURIComponent(receipt.receiptToken)}`} className={`${btn} bg-brand hover:bg-brand-dark`}>
              <Icon name="download" className="h-5 w-5" />Download PDF receipt
            </a>
            <button type="button" onClick={reset} className="min-h-[44px] text-sm font-semibold text-muted underline">Try again</button>
          </div>
        )}

        {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-800">{error}</p>}
      </div>
    </div>
  );
}
