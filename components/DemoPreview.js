// Small static mock screens for the demo cards. All data is sample data.

const frame = "flex h-40 flex-col gap-2 overflow-hidden rounded-lg border border-line bg-paper p-3 text-[11px] leading-tight text-ink";
const pill = "rounded-full px-1.5 py-0.5 text-[10px] font-semibold";

function Dashboard() {
  const rows = [
    ["#1048", "Sharma Traders", "Dispatched", "bg-teal/15 text-teal"],
    ["#1049", "Gupta Hardware", "Packing", "bg-brand/10 text-brand"],
    ["#1043", "Metro Foods", "Late 2d", "bg-red-100 text-red-700"],
  ];
  return (
    <div className={frame}>
      <div className="grid grid-cols-3 gap-2">
        {[["Orders today", "142", ""], ["To dispatch", "18", ""], ["Late", "3", "text-red-700"]].map(([k, v, c]) => (
          <div key={k} className="rounded-md bg-white p-1.5 shadow-sm">
            <div className="text-[10px] text-muted">{k}</div>
            <div className={`text-base font-bold ${c}`}>{v}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-col divide-y divide-line rounded-md bg-white shadow-sm">
        {rows.map(([id, who, s, c]) => (
          <div key={id} className="flex items-center justify-between px-2 py-1">
            <span><span className="font-semibold">{id}</span> <span className="text-muted">{who}</span></span>
            <span className={`${pill} ${c}`}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Integration() {
  const nodes = ["Website order", "Tally invoice", "Stock updated"];
  return (
    <div className={`${frame} justify-center`}>
      <div className="flex items-center justify-between gap-1">
        {nodes.map((n, i) => (
          <div key={n} className="flex items-center gap-1">
            <div className="rounded-md bg-white px-2 py-1.5 text-center font-semibold shadow-sm">{n}</div>
            {i < nodes.length - 1 && <span className="text-brand" aria-hidden="true">→</span>}
          </div>
        ))}
      </div>
      <div className="mt-1 flex flex-col gap-1 rounded-md bg-white p-2 font-mono text-[10px] text-muted shadow-sm">
        <span><span className="text-teal">✓</span> Order #1048 synced in 4s</span>
        <span><span className="text-teal">✓</span> Invoice INV-0937 created</span>
        <span><span className="text-teal">✓</span> SKU BR-220 stock 41 → 39</span>
      </div>
    </div>
  );
}

function Portal() {
  return (
    <div className={frame}>
      <div className="rounded-md bg-white p-2 shadow-sm">
        <div className="flex justify-between"><span className="font-semibold">Request A-213 · Site survey</span><span className={`${pill} bg-brand/10 text-brand`}>In review</span></div>
        <div className="mt-1.5 h-1.5 rounded-full bg-line"><div className="h-1.5 w-2/3 rounded-full bg-brand" /></div>
        <div className="mt-1 text-[10px] text-muted">Step 2 of 3 · Updated today, 11:20 AM</div>
      </div>
      <div className="flex flex-col divide-y divide-line rounded-md bg-white shadow-sm">
        <div className="flex justify-between px-2 py-1"><span>INV-0912 · ₹18,400</span><span className={`${pill} bg-teal/15 text-teal`}>Paid</span></div>
        <div className="flex justify-between px-2 py-1"><span>INV-0937 · ₹9,200</span><span className={`${pill} bg-amber-100 text-amber-800`}>Due 5 Dec</span></div>
      </div>
    </div>
  );
}

function DocQA() {
  return (
    <div className={frame}>
      <div className="self-end rounded-xl bg-brand px-2 py-1.5 text-white">How many casual leaves do new joiners get?</div>
      <div className="max-w-[90%] self-start rounded-xl bg-white px-2 py-1.5 shadow-sm">
        New joiners get 6 casual leaves a year, pro-rated from their joining month.
        <div className="mt-1 text-[10px] font-semibold text-teal">Source: HR-Policy.pdf, page 14</div>
      </div>
      <div className="self-start text-[10px] text-muted">Searched 3 documents · 212 pages</div>
    </div>
  );
}

function Extraction() {
  const fields = [
    ["Vendor", "Apex Packaging Pvt Ltd", ""],
    ["GSTIN", "27AABCA1234F1Z5", "✓"],
    ["Amount", "₹42,180.00", "✓"],
    ["PO number", "PO-7731 not found", "!"],
  ];
  return (
    <div className={frame}>
      <div className="flex justify-between"><span className="font-semibold">invoice_apex_nov.pdf</span><span className="text-muted">Extracted in 3s</span></div>
      <div className="flex flex-col divide-y divide-line rounded-md bg-white shadow-sm">
        {fields.map(([k, v, f]) => (
          <div key={k} className={`flex justify-between px-2 py-1 ${f === "!" ? "bg-amber-50" : ""}`}>
            <span className="text-muted">{k}</span>
            <span className="font-medium">{v} {f === "✓" && <span className="text-teal">✓</span>}{f === "!" && <span className="font-bold text-amber-700">⚠</span>}</span>
          </div>
        ))}
      </div>
      <div className="text-[10px] text-amber-800">1 field needs review before saving</div>
    </div>
  );
}

function Scheduler() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const staff = [["Asha", "MMEMO"], ["Ravi", "EMMOE"], ["Imran", "OEEMM"]];
  const tone = { M: "bg-brand/80 text-white", E: "bg-teal/80 text-white", O: "bg-line text-muted" };
  return (
    <div className={frame}>
      <div className="grid grid-cols-[44px_repeat(5,1fr)] gap-1 text-center">
        <span />
        {days.map((d) => <span key={d} className="text-[10px] text-muted">{d}</span>)}
        {staff.map(([n, s]) => [
          <span key={n} className="text-left font-semibold">{n}</span>,
          ...s.split("").map((c, i) => <span key={n + i} className={`rounded py-0.5 text-[10px] font-semibold ${tone[c]}`}>{c === "O" ? "Off" : c === "M" ? "AM" : "PM"}</span>),
        ])}
      </div>
      <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 text-[10px]">
        <span className="text-teal">✓ All shifts covered</span>
        <span className="text-teal">✓ 0 overtime hours</span>
        <span className="text-teal">✓ Leave requests respected</span>
      </div>
    </div>
  );
}

const previews = { dashboard: Dashboard, integration: Integration, portal: Portal, docqa: DocQA, extraction: Extraction, scheduler: Scheduler };

export default function DemoPreview({ id }) {
  const View = previews[id];
  return View ? <div aria-hidden="true"><View /></div> : null;
}
