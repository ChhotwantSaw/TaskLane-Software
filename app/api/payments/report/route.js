// CSV exports for the school office:
//   /api/payments/report?type=payments  one line per payment, for reconciliation
//   /api/payments/report?type=ledger    paid / partial / pending / overdue per student per month
// Needs the header "Authorization: Bearer <ADMIN_TOKEN>". Disabled when ADMIN_TOKEN is not set.
import { safeEqual } from "@/lib/payments/signing.js";
import { reconciliationCsv, ledger, ledgerCsv } from "@/lib/payments/fees.js";
import { store } from "@/lib/payments/store.js";
import { sampleRegister } from "@/lib/schools/sampleSchool.js";
import { school } from "@/lib/schools/currentSchool.js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req) {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return new Response("Not found", { status: 404 });
  const auth = req.headers.get("authorization") || "";
  if (!safeEqual(auth, `Bearer ${token}`)) return new Response("Unauthorized", { status: 401 });

  const type = new URL(req.url).searchParams.get("type") || "payments";
  let csv;
  if (type === "ledger") {
    // A live school builds this from its students and payments tables.
    const r = sampleRegister;
    csv = ledgerCsv(ledger({ ...r, asOf: r.asOf, rule: school.lateFeeRule }));
  } else {
    csv = reconciliationCsv(await store.listPayments());
  }
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${school.code}-${type}-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
