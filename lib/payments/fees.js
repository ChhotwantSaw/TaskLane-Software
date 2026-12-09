// Fee rules: totals with optional GST, late fees, partial payments, paid/pending/overdue status,
// reminder messages and CSV export. All amounts are integers in paise (₹1 = 100 paise) so
// there are no rounding errors. Dates are "YYYY-MM-DD" strings in IST.

export function formatINR(paise) {
  const r = paise / 100;
  return "₹" + r.toLocaleString("en-IN", { minimumFractionDigits: paise % 100 ? 2 : 0, maximumFractionDigits: 2 });
}

const day = (s) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 86_400_000;
export const daysBetween = (from, to) => day(to) - day(from);

// Totals for a list of fee items. GST is optional: most school tuition is exempt, but some
// items (for example transport by a third party, uniforms or events) can be taxable.
// gst: { ratePercent, interState } — split into CGST + SGST, or IGST for inter-state.
export function priceItems(items, gst) {
  const subtotal = items.reduce((s, i) => s + i.amountPaise, 0);
  const taxable = items.filter((i) => i.taxable).reduce((s, i) => s + i.amountPaise, 0);
  const rate = gst?.ratePercent || 0;
  const tax = Math.round((taxable * rate) / 100);
  const taxes = !tax ? [] : gst.interState
    ? [{ label: `IGST ${rate}%`, amountPaise: tax }]
    : [{ label: `CGST ${rate / 2}%`, amountPaise: Math.floor(tax / 2) }, { label: `SGST ${rate / 2}%`, amountPaise: tax - Math.floor(tax / 2) }];
  return { subtotalPaise: subtotal, taxes, totalPaise: subtotal + tax };
}

// Late fee for a fee due on dueDate and settled (or still unpaid) on onDate.
// rule: { graceDays, type: "flat" | "perDay", amountPaise, capPaise }
export function lateFee({ dueDate, onDate, rule }) {
  if (!rule) return 0;
  const late = daysBetween(dueDate, onDate) - (rule.graceDays || 0);
  if (late <= 0) return 0;
  const fee = rule.type === "perDay" ? rule.amountPaise * late : rule.amountPaise;
  return rule.capPaise ? Math.min(fee, rule.capPaise) : fee;
}

// Status of one fee (for example one student's April fee), allowing partial payments.
// payments: [{ amountPaise, paidOn }]
export function feeStatus({ duePaise, dueDate, payments = [], asOf, rule }) {
  const sorted = [...payments].sort((a, b) => a.paidOn.localeCompare(b.paidOn));
  let paid = 0;
  let settledOn = null;
  for (const p of sorted) {
    paid += p.amountPaise;
    if (!settledOn && paid >= duePaise) settledOn = p.paidOn;
  }
  const lateFeePaise = lateFee({ dueDate, onDate: settledOn || asOf, rule });
  const totalDuePaise = duePaise + lateFeePaise;
  const balancePaise = Math.max(0, totalDuePaise - paid);
  const pastGrace = daysBetween(dueDate, asOf) > (rule?.graceDays || 0);
  const status = balancePaise === 0 ? "paid" : pastGrace ? "overdue" : paid > 0 ? "partial" : "pending";
  return { paidPaise: paid, lateFeePaise, totalDuePaise, balancePaise, status };
}

// The school's fee register: one row per student per month.
// students: [{ id, name, className, parent }]; feePlan: { monthlyPaise: { [className]: paise }, dueDay }
// payments: [{ studentId, month: "YYYY-MM", amountPaise, paidOn }]
export function ledger({ students, months, feePlan, payments, asOf, rule }) {
  const rows = [];
  for (const s of students) {
    for (const month of months) {
      const dueDate = `${month}-${String(feePlan.dueDay).padStart(2, "0")}`;
      if (dueDate > asOf && month > asOf.slice(0, 7)) continue; // not billed yet
      const duePaise = feePlan.monthlyPaise[s.className] ?? 0;
      const own = payments.filter((p) => p.studentId === s.id && p.month === month);
      rows.push({ studentId: s.id, student: s.name, className: s.className, month, dueDate, duePaise, ...feeStatus({ duePaise, dueDate, payments: own, asOf, rule }) });
    }
  }
  return rows;
}

export function summarize(rows) {
  const out = { paid: 0, partial: 0, pending: 0, overdue: 0, collectedPaise: 0, outstandingPaise: 0 };
  for (const r of rows) {
    out[r.status] += 1;
    out.collectedPaise += r.paidPaise;
    out.outstandingPaise += r.balancePaise;
  }
  return out;
}

// WhatsApp reminder text with a pay link. Kept short so it reads well on a phone.
export function reminderMessage({ schoolName, parentName, studentName, month, balancePaise, dueDate, link }) {
  return [
    `Namaste ${parentName} ji,`,
    `${studentName}'s fee for ${month} of ${formatINR(balancePaise)} is due${dueDate ? ` on ${dueDate}` : ""}.`,
    `Pay by UPI, card or net banking: ${link}`,
    `You will get the receipt on WhatsApp right after paying. Thank you! - ${schoolName}`,
  ].join("\n");
}

// CSV with quoting, and a guard so spreadsheet apps never run a cell as a formula.
export function toCsv(rows, columns) {
  const cell = (v) => {
    let s = v == null ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [columns.map((c) => cell(c.label)).join(","), ...rows.map((r) => columns.map((c) => cell(c.value(r))).join(","))].join("\r\n") + "\r\n";
}

const rupees = (p) => (p / 100).toFixed(2);

// Reconciliation report: one line per payment, to match against the gateway's settlement report.
export function reconciliationCsv(payments) {
  return toCsv(payments, [
    { label: "Paid on", value: (p) => p.paidAt },
    { label: "Receipt no", value: (p) => p.receiptNo },
    { label: "Order id", value: (p) => p.orderId },
    { label: "Gateway", value: (p) => p.gateway },
    { label: "Gateway payment id", value: (p) => p.paymentId },
    { label: "Student", value: (p) => p.studentName },
    { label: "Class", value: (p) => p.className },
    { label: "Method", value: (p) => p.method },
    { label: "Amount (INR)", value: (p) => rupees(p.amountPaise) },
  ]);
}

export function ledgerCsv(rows) {
  return toCsv(rows, [
    { label: "Student", value: (r) => r.student },
    { label: "Class", value: (r) => r.className },
    { label: "Month", value: (r) => r.month },
    { label: "Due date", value: (r) => r.dueDate },
    { label: "Fee (INR)", value: (r) => rupees(r.duePaise) },
    { label: "Late fee (INR)", value: (r) => rupees(r.lateFeePaise) },
    { label: "Paid (INR)", value: (r) => rupees(r.paidPaise) },
    { label: "Balance (INR)", value: (r) => rupees(r.balancePaise) },
    { label: "Status", value: (r) => r.status },
  ]);
}
