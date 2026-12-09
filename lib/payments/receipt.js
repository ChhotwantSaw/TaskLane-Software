// Fee receipts: the receipt data and a small one-page PDF, built without extra libraries.
import { priceItems } from "./fees.js";

export function buildReceipt({ receiptNo, school, order, payment }) {
  const totals = priceItems(order.items, school.gst);
  return {
    receiptNo,
    paidAt: payment.paidAt,
    school: { name: school.name, address: school.address, phone: school.phone, email: school.email, gstin: school.gst?.gstin || "" },
    student: { name: order.studentName, className: order.className, parent: order.parentName },
    items: order.items.map(({ label, amountPaise, sac }) => ({ label, amountPaise, sac: sac || "" })),
    ...totals,
    method: payment.method,
    orderId: order.id,
    paymentId: payment.paymentId,
    gateway: payment.gateway,
    testMode: payment.gateway === "mock",
  };
}

// PDF's built-in fonts only cover Latin characters, so the rupee sign becomes "Rs." here.
const pdfText = (s) => String(s ?? "")
  .replace(/₹/g, "Rs. ")
  .replace(/[–—]/g, "-")
  .replace(/[^\x20-\x7E]/g, "?")
  .replace(/[\\()]/g, (c) => `\\${c}`);
// Receipt dates are shown in India Standard Time.
export const istDate = (iso) => new Date(new Date(iso).getTime() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
const money = (p) => `Rs. ${(p / 100).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function receiptPdf(r) {
  const ops = [];
  const text = (x, y, s, { size = 10, bold = false, right = false } = {}) => {
    // Rough right alignment: Helvetica digits are about 0.55 em wide.
    const w = right ? pdfText(s).length * size * 0.52 : 0;
    ops.push(`BT /${bold ? "F2" : "F1"} ${size} Tf ${(x - w).toFixed(1)} ${y} Td (${pdfText(s)}) Tj ET`);
  };
  const line = (x1, y1, x2, y2) => ops.push(`${x1} ${y1} m ${x2} ${y2} l S`);

  let y = 790;
  if (r.testMode) { text(50, y, "TEST MODE - NO MONEY WAS CHARGED", { size: 9, bold: true }); y -= 22; }
  text(50, y, r.school.name, { size: 18, bold: true }); y -= 16;
  text(50, y, r.school.address, { size: 9 }); y -= 12;
  text(50, y, [r.school.phone, r.school.email].filter(Boolean).join("  |  "), { size: 9 }); y -= 12;
  if (r.school.gstin) { text(50, y, `GSTIN: ${r.school.gstin}`, { size: 9 }); y -= 12; }
  y -= 14;
  text(50, y, "FEE RECEIPT", { size: 14, bold: true });
  text(545, y, `Receipt no: ${r.receiptNo}`, { size: 10, right: true }); y -= 16;
  text(545, y, `Date: ${istDate(r.paidAt)}`, { size: 10, right: true }); y -= 24;
  text(50, y, `Student: ${r.student.name}`, { size: 11, bold: true }); y -= 14;
  text(50, y, `Class: ${r.student.className}     Parent: ${r.student.parent}`); y -= 22;

  line(50, y, 545, y); y -= 16;
  text(50, y, "Description", { bold: true }); text(380, y, "SAC", { bold: true }); text(545, y, "Amount", { bold: true, right: true }); y -= 8;
  line(50, y, 545, y); y -= 16;
  for (const i of r.items) {
    text(50, y, i.label); text(380, y, i.sac || "-"); text(545, y, money(i.amountPaise), { right: true }); y -= 16;
  }
  line(50, y + 6, 545, y + 6); y -= 8;
  text(380, y, "Subtotal"); text(545, y, money(r.subtotalPaise), { right: true }); y -= 16;
  for (const t of r.taxes) { text(380, y, t.label); text(545, y, money(t.amountPaise), { right: true }); y -= 16; }
  text(380, y, "Total paid", { bold: true, size: 11 }); text(545, y, money(r.totalPaise), { bold: true, size: 11, right: true }); y -= 30;

  text(50, y, `Paid by: ${String(r.method || "").toUpperCase()}     Payment id: ${r.paymentId}`, { size: 9 }); y -= 12;
  text(50, y, `Order id: ${r.orderId}`, { size: 9 }); y -= 26;
  text(50, y, "This is a computer-generated receipt and does not need a signature.", { size: 8 });

  const stream = ops.join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [];
  objects.forEach((o, i) => { offsets.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(pdf, "latin1");
}
