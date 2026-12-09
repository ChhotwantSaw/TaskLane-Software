// TEST MODE ONLY: downloads a test receipt PDF. The token holds ids; the receipt is rebuilt
// from the school's own data and always carries the TEST MODE banner.
// A live school looks receipts up in its database behind the parent's login instead.
import { verifyToken } from "@/lib/payments/signing.js";
import { receiptPdf, buildReceipt } from "@/lib/payments/receipt.js";
import { buildOrder, isTestMode } from "@/lib/payments/index.js";
import { school, demoStudent } from "@/lib/schools/currentSchool.js";

export const runtime = "nodejs";
const notFound = () => new Response("Receipt link expired or invalid.", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });

export async function GET(req) {
  if (!school.isSample && !isTestMode()) return notFound();
  let t;
  try { t = verifyToken(new URL(req.url).searchParams.get("token")); } catch { return notFound(); }
  if (!t?.orderId || !Array.isArray(t.itemIds) || !/^[\w-]{1,40}$/.test(t.receiptNo || "")) return notFound();
  let order;
  try { order = buildOrder({ school, student: demoStudent, itemIds: t.itemIds, id: t.orderId }); } catch { return notFound(); }

  const receipt = buildReceipt({
    receiptNo: t.receiptNo, school, order,
    payment: { paidAt: t.paidAt, method: t.method, paymentId: t.paymentId, gateway: "mock" },
  });
  return new Response(receiptPdf({ ...receipt, testMode: true }), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="receipt-${t.receiptNo}.pdf"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
