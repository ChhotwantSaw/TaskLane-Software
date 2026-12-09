// The school office's fee view: paid / pending / overdue for every child and month.
// Built with the real fee rules from lib/payments/fees.js on sample data.
import { ledger, summarize, formatINR } from "@/lib/payments/fees";
import { sampleRegister, sampleSchool } from "@/lib/schools/sampleSchool";

const chip = {
  paid: "bg-emerald-100 text-emerald-900",
  partial: "bg-sky-100 text-sky-900",
  pending: "bg-amber-100 text-amber-950",
  overdue: "bg-red-100 text-red-900",
};
const monthName = (m) => new Date(`${m}-01T00:00:00`).toLocaleString("en-IN", { month: "short", year: "numeric" });

export default function FeeAdminMock() {
  const rows = ledger({ ...sampleRegister, rule: sampleSchool.lateFeeRule });
  const sum = summarize(rows);
  const { students, months } = sampleRegister;
  const cell = (sid, m) => rows.find((r) => r.studentId === sid && r.month === m);

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-white">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-paper px-4 py-3">
        <span className="font-semibold">Fee register (school office view)</span>
        <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-950">Sample data</span>
      </figcaption>
      <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
        {[["Collected", formatINR(sum.collectedPaise)], ["Outstanding", formatINR(sum.outstandingPaise)], ["Paid", sum.paid], ["Overdue", sum.overdue]].map(([k, v]) => (
          <div key={k} className="bg-white px-4 py-3"><p className="text-xs text-muted">{k}</p><p className="text-lg font-bold">{v}</p></div>
        ))}
      </div>
      <div className="overflow-x-auto" role="region" aria-label="Fee register table" tabIndex={0}>
        <table className="w-full min-w-[420px] text-left text-sm">
          <thead className="text-muted">
            <tr><th scope="col" className="px-4 py-2 font-medium">Student</th>{months.map((m) => <th key={m} scope="col" className="px-4 py-2 font-medium">{monthName(m)}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-line">
            {students.map((s) => (
              <tr key={s.id}>
                <th scope="row" className="px-4 py-2.5 font-medium">{s.name}<span className="block text-xs font-normal text-muted">{s.className}</span></th>
                {months.map((m) => {
                  const r = cell(s.id, m);
                  return (
                    <td key={m} className="px-4 py-2.5">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${chip[r.status]}`}>{r.status}</span>
                      {r.balancePaise > 0 && <span className="mt-0.5 block text-xs text-muted">{formatINR(r.balancePaise)} due{r.lateFeePaise ? ` (incl. ${formatINR(r.lateFeePaise)} late fee)` : ""}</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-line px-4 py-2.5 text-xs text-muted">Download as a spreadsheet for your accountant in one click.</p>
    </figure>
  );
}
