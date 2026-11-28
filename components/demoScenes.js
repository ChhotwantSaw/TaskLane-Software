"use client";
// Scripted walkthroughs for the demo player. Each scene is a 640x400 mock app screen.
// A step's `target` names the element (data-cursor) the cursor moves to and clicks.
// Views get { step, done }: `done` turns true once the current step's click has happened.
// All names, numbers and documents are sample data.
import { useEffect, useState } from "react";

const progress = (step, done) => ({
  at: (n) => step > n || (step === n && done), // action n has happened
  on: (n) => step >= n, // step n has started
});

const fade = (v) => `transition-all duration-500 ${v ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-2"}`;
const pill = "rounded-full px-2 py-0.5 text-[11px] font-semibold";
const panel = "rounded-lg border border-line bg-white";

function useShown(delay = 80) {
  const [v, setV] = useState(false);
  useEffect(() => { const t = setTimeout(() => setV(true), delay); return () => clearTimeout(t); }, [delay]);
  return v;
}

function Typed({ text, go, speed = 38 }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!go) { setN(0); return; }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(text.length); return; }
    let i = 0;
    const t = setInterval(() => { i += 1; setN(i); if (i >= text.length) clearInterval(t); }, speed);
    return () => clearInterval(t);
  }, [go, text, speed]);
  return <>{text.slice(0, n)}{go && n < text.length && <span className="animate-pulse text-brand">|</span>}</>;
}

function Toast({ show, children }) {
  return (
    <div className={`absolute bottom-4 right-4 flex items-center gap-2 rounded-lg bg-night px-3 py-2 text-[12px] font-medium text-white shadow-lg ${fade(show)}`}>
      <span className="text-teal">✓</span>{children}
    </div>
  );
}

function Sidebar({ items, active }) {
  return (
    <div className="flex w-[118px] shrink-0 flex-col gap-1 bg-night p-3 text-[12px] text-slate-400">
      <div className="mb-2 font-bold text-white">YourBusiness</div>
      {items.map((it) => <div key={it} className={`rounded px-2 py-1.5 ${it === active ? "bg-night-card text-white" : ""}`}>{it}</div>)}
    </div>
  );
}

function FileIcon() {
  return <svg viewBox="0 0 12 14" className="mr-1 inline h-3 w-3 align-[-1px] text-muted" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M2 1h5l3 3v9H2z M7 1v3h3" /></svg>;
}

/* 1. Operations dashboard */
function Dashboard({ step, done }) {
  const { at } = progress(step, done);
  const shown = useShown();
  const rows = [
    { id: "#1043", who: "Metro Foods, Pune", via: "WhatsApp", late: true },
    { id: "#1046", who: "Sharma Traders, Nagpur", via: "Website", s: "Packing" },
    { id: "#1047", who: "Gupta Hardware, Indore", via: "Phone", late: true, assign: true },
    { id: "#1048", who: "Om Sai Stores, Nashik", via: "Website", s: "Dispatched" },
    { id: "#1049", who: "Krishna Agencies, Surat", via: "WhatsApp", s: "New" },
  ];
  const status = (r) => {
    if (r.assign && at(4)) return ["Dispatched", "bg-teal/15 text-teal"];
    if (r.assign && at(3)) return ["Assigned · Ravi", "bg-brand/10 text-brand"];
    if (r.late && at(1)) return ["Late 2 days", "bg-red-100 text-red-700"];
    if (r.late) return ["Packing", "bg-line text-muted"];
    if (r.s === "Dispatched") return [r.s, "bg-teal/15 text-teal"];
    return [r.s, "bg-line text-muted"];
  };
  const filtered = at(2);
  const list = filtered ? rows.filter((r) => r.late) : rows;
  const late = at(4) ? 1 : 2;
  return (
    <div className="flex h-full">
      <Sidebar items={["Orders", "Dispatch", "Customers", "Reports"]} active="Orders" />
      <div className="relative flex flex-1 flex-col gap-3 p-4">
        <div className="grid grid-cols-3 gap-3">
          {[["Orders today", "142", ""], ["To dispatch", "18", ""], ["Late", String(late), at(1) ? "text-red-700" : ""]].map(([k, v, c]) => (
            <div key={k} className={`${panel} p-2.5`}>
              <div className="text-[11px] text-muted">{k}</div>
              <div className={`text-xl font-bold transition-colors ${c}`}>{v}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 text-[12px]">
          <span className={`${pill} ${!filtered ? "bg-ink text-white" : "bg-line text-muted"}`}>All 5</span>
          <span data-cursor="filter-late" className={`${pill} ${filtered ? "bg-red-600 text-white" : "bg-red-50 text-red-700"}`}>Late {late}</span>
          <span className="ml-auto text-muted">Sources: Website · WhatsApp · Phone</span>
        </div>
        <div className={`${panel} divide-y divide-line`}>
          {list.map((r, i) => {
            const [s, c] = status(r);
            return (
              <div key={r.id} className={`flex items-center gap-3 px-3 py-2 text-[12px] ${fade(shown)}`} style={{ transitionDelay: `${i * 120}ms` }}>
                <span className="w-12 font-semibold">{r.id}</span>
                <span className="flex-1">{r.who}</span>
                <span className="w-16 text-muted">{r.via}</span>
                {r.assign && filtered && !at(3) && <span data-cursor="assign" className="rounded-md bg-brand px-2 py-1 text-[11px] font-semibold text-white">Assign</span>}
                <span className={`${pill} ${c}`}>{s}</span>
              </div>
            );
          })}
        </div>
        <Toast show={at(3) && !at(4)}>Ravi notified on WhatsApp</Toast>
        <Toast show={at(4)}>#1047 dispatched · team updated</Toast>
      </div>
    </div>
  );
}

/* 2. Systems integration */
function Integration({ step, done }) {
  const { on } = progress(step, done);
  const shown = useShown();
  const lit = (i) => (i === 0 ? shown : on(i));
  const nodes = [
    ["Website", "New order #1050", "Brass hinges × 24 · ₹6,480"],
    ["Inventory", "Stock reserved", "BR-220: 41 → 17 in stock"],
    ["Tally", "Invoice created", "INV-0938 · ₹7,646.40 incl. GST"],
    ["WhatsApp", "Customer notified", "\"Order #1050 confirmed. Delivery Thursday.\""],
  ];
  const log = [
    "10:42:01  Order #1050 received from website",
    "10:42:02  Stock reserved: BR-220 × 24",
    "10:42:04  Invoice INV-0938 created in Tally",
    "10:42:06  WhatsApp confirmation sent to customer",
    "10:42:06  All systems in sync · retry queue empty",
  ];
  return (
    <div className="flex h-full flex-col gap-4 bg-paper p-5">
      <div className="flex items-center justify-between">
        <div className="text-[15px] font-bold">Order sync</div>
        <span className={`${pill} bg-teal/15 text-teal`}>● Live</span>
      </div>
      <div className="flex items-stretch gap-2">
        {nodes.map(([sys, head, body], i) => (
          <div key={sys} className="flex flex-1 items-center gap-2">
            <div className={`flex h-[118px] flex-1 flex-col gap-1 rounded-lg border-2 bg-white p-2.5 transition-all duration-500 ${lit(i) ? "border-teal shadow-md" : "border-line opacity-50"}`}>
              <div className="text-[11px] font-semibold uppercase tracking-wide text-muted">{sys}</div>
              <div className={`text-[12px] font-semibold ${lit(i) ? "" : "text-muted"}`}>{lit(i) ? "✓ " : ""}{head}</div>
              <div className={`text-[11px] leading-snug text-muted ${fade(lit(i))}`}>{body}</div>
            </div>
            {i < nodes.length - 1 && <span className={`text-lg transition-colors duration-500 ${lit(i + 1) ? "text-teal" : "text-line"}`}>→</span>}
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 rounded-lg bg-night p-3 font-mono text-[11px] text-slate-300">
        <div className="mb-1 text-slate-500">Sync log</div>
        {log.map((l, i) => (
          <div key={l} className={fade(lit(Math.min(i, 3)) && (i < 4 || on(4)))}>
            <span className="text-teal">✓</span> {l}
          </div>
        ))}
      </div>
    </div>
  );
}

/* 3. Client portal */
function Portal({ step, done }) {
  const { at } = progress(step, done);
  const shown = useShown();
  if (step === 0) {
    return (
      <div className="flex h-full items-center justify-center bg-paper">
        <div className={`${panel} flex w-[300px] flex-col gap-3 p-5 shadow-sm`}>
          <div className="text-[16px] font-bold">Client portal</div>
          <div className="text-[12px] text-muted">Sign in to track your requests</div>
          <div className="rounded-md border border-line px-3 py-2 text-[13px]"><Typed text="meena@metrofoods.in" go={shown} /></div>
          <div className="rounded-md border border-line px-3 py-2 text-[13px] tracking-widest">••••••••</div>
          <div data-cursor="signin" className="rounded-md bg-brand py-2 text-center text-[13px] font-semibold text-white">{at(0) ? "Signing in…" : "Sign in"}</div>
        </div>
      </div>
    );
  }
  const invoices = at(3);
  const requests = [
    ["A-213", "Site survey", 66, "In review", "bg-brand/10 text-brand"],
    ["A-209", "Equipment install", 100, "Completed", "bg-teal/15 text-teal"],
    ["A-201", "AMC renewal", 100, "Completed", "bg-teal/15 text-teal"],
  ];
  return (
    <div className="relative flex h-full flex-col gap-3 bg-paper p-5">
      <div className="flex items-center justify-between">
        <div className="text-[15px] font-bold">Welcome back, Meena</div>
        <div className="flex gap-1 text-[12px] font-semibold">
          <span className={`rounded-md px-3 py-1.5 ${!invoices ? "bg-ink text-white" : "text-muted"}`}>Requests</span>
          <span data-cursor="invoices-tab" className={`rounded-md px-3 py-1.5 ${invoices ? "bg-ink text-white" : "text-muted"}`}>Invoices</span>
        </div>
      </div>
      {!invoices ? (
        <div className="flex gap-3">
          <div className={`${panel} flex-1 divide-y divide-line`}>
            {requests.map(([id, t, p, s, c]) => (
              <div key={id} data-cursor={id === "A-213" ? "req-a213" : undefined}
                className={`flex flex-col gap-1.5 px-3 py-2.5 text-[12px] ${id === "A-213" && at(2) ? "bg-brand/5" : ""}`}>
                <div className="flex justify-between"><span><b>{id}</b> · {t}</span><span className={`${pill} ${c}`}>{s}</span></div>
                <div className="h-1.5 rounded-full bg-line"><div className="h-1.5 rounded-full bg-brand" style={{ width: `${p}%` }} /></div>
              </div>
            ))}
          </div>
          <div className={`${panel} w-[220px] p-3 text-[12px] ${fade(at(2))}`}>
            <div className="mb-2 font-semibold">A-213 · Site survey</div>
            {[["Request submitted", "25 Nov", true], ["Survey completed", "27 Nov", true], ["Quote being prepared", "Today", false]].map(([t, d, ok]) => (
              <div key={t} className="flex items-start gap-2 py-1">
                <span className={`mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full ${ok ? "bg-teal" : "animate-pulse bg-brand"}`} />
                <span className="flex-1">{t}</span><span className="text-muted">{d}</span>
              </div>
            ))}
            <div className="mt-2 rounded-md bg-paper p-2 text-[11px] text-muted">"Quote will be shared by tomorrow evening." · Project team</div>
          </div>
        </div>
      ) : (
        <div className={`${panel} divide-y divide-line`}>
          {[["INV-0912", "₹18,400", "Paid", "bg-teal/15 text-teal", "download"], ["INV-0937", "₹9,200", "Due 5 Dec", "bg-amber-100 text-amber-800"], ["INV-0870", "₹12,000", "Paid", "bg-teal/15 text-teal"]].map(([id, amt, s, c, cur]) => (
            <div key={id} className="flex items-center gap-3 px-3 py-2.5 text-[12px]">
              <span className="w-20 font-semibold">{id}</span><span className="flex-1">{amt}</span>
              <span className={`${pill} ${c}`}>{s}</span>
              <span data-cursor={cur} className="rounded-md border border-line px-2 py-1 text-[11px] font-semibold">Download PDF</span>
            </div>
          ))}
        </div>
      )}
      <Toast show={at(4)}>INV-0912.pdf downloaded</Toast>
    </div>
  );
}

/* 4. Document Q&A assistant */
function DocQA({ step, done }) {
  const { at, on } = progress(step, done);
  const shown = useShown();
  const docs = [["HR-Policy.pdf", "64 pages"], ["Leave-Rules-2026.pdf", "12 pages"], ["Travel-Policy.pdf", "18 pages"]];
  const q1 = "How many casual leaves do new joiners get?";
  return (
    <div className="flex h-full">
      <div className="flex w-[210px] shrink-0 flex-col gap-2 border-r border-line bg-paper p-3">
        {!at(3) ? (
          <>
            <div className="text-[12px] font-semibold">Company documents</div>
            {docs.map(([n, p], i) => (
              <div key={n} className={`${panel} p-2 text-[11px] ${fade(shown)}`} style={{ transitionDelay: `${i * 250}ms` }}>
                <div className="font-semibold"><FileIcon />{n}</div>
                <div className="text-muted">{p} · <span className="text-teal">Indexed ✓</span></div>
              </div>
            ))}
          </>
        ) : (
          <div className={`flex flex-col gap-2 text-[11px] ${fade(at(3))}`}>
            <div className="text-[12px] font-semibold">HR-Policy.pdf · page 14</div>
            <div className={`${panel} p-2.5 leading-relaxed text-muted`}>
              4.2 Leave for new employees. <mark className="rounded bg-amber-100 px-0.5 text-ink">Employees in their first year receive 6 casual leaves, pro-rated from the month of joining.</mark> Sick leave is covered in section 4.3.
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 text-[12px]">
        <div className="flex flex-1 flex-col gap-2">
          <div className={`max-w-[85%] self-end rounded-xl bg-brand px-3 py-2 text-white ${fade(at(1))}`}>{q1}</div>
          <div className={`max-w-[88%] self-start rounded-xl bg-paper px-3 py-2 ${fade(on(2))}`}>
            New joiners get 6 casual leaves a year, pro-rated from their joining month.
            <div><span data-cursor="cite" className={`mt-1 inline-block rounded px-1.5 py-0.5 text-[11px] font-semibold text-teal ${at(3) ? "bg-teal/15" : "bg-white"}`}>Source: HR-Policy.pdf, page 14</span></div>
          </div>
          <div className={`max-w-[85%] self-end rounded-xl bg-brand px-3 py-2 text-white ${fade(on(4))}`}>Can I carry forward unused casual leave?</div>
          <div className={`max-w-[88%] self-start rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 ${fade(on(4))}`} style={{ transitionDelay: on(4) ? "900ms" : "0ms" }}>
            I could not find this in your documents, so I won't guess. I've passed your question to HR with a summary.
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-line px-3 py-2">
          <span className="flex-1 text-muted">{step === 1 && !done ? <span className="text-ink"><Typed text={q1} go speed={32} /></span> : "Ask about your documents…"}</span>
          <span data-cursor="send" className="rounded-md bg-brand px-2.5 py-1 text-[11px] font-semibold text-white">Ask</span>
        </div>
      </div>
    </div>
  );
}

/* 5. Invoice processing */
function Extraction({ step, done }) {
  const { at, on } = progress(step, done);
  const shown = useShown();
  const rows = [
    ["Apex Packaging Pvt Ltd", "27AABCA1234F1Z5", "₹42,180", "PO-7702"],
    ["Shree Logistics", "24AAFCS5521K1Z2", "₹8,950", "PO-7731", true],
    ["Kamal Steel Works", "23AAKFK0199M1ZQ", "₹1,16,300", "PO-7690"],
  ];
  return (
    <div className="relative flex h-full flex-col gap-3 bg-paper p-4">
      <div className="flex items-center gap-2 rounded-lg border-2 border-dashed border-slate-300 bg-white p-2.5 text-[11px]">
        <span className="font-semibold text-muted">November invoices</span>
        {["apex_packaging_nov.pdf", "shree_logistics_1126.pdf", "kamal_steel_inv88.jpg"].map((f, i) => (
          <span key={f} className={`rounded-md bg-line px-2 py-1 ${fade(shown)}`} style={{ transitionDelay: `${i * 200}ms` }}><FileIcon />{f}</span>
        ))}
      </div>
      <div className={`${panel} text-[12px]`}>
        <div className="grid grid-cols-[1.5fr_1.4fr_0.9fr_1.2fr] gap-2 border-b border-line px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-muted">
          <span>Vendor</span><span>GSTIN</span><span>Amount</span><span>PO number</span>
        </div>
        {rows.map(([v, g, a, po, bad], i) => {
          const flagged = bad && on(2) && !at(3);
          return (
            <div key={v} className={`grid grid-cols-[1.5fr_1.4fr_0.9fr_1.2fr] items-center gap-2 border-b border-line px-3 py-2 last:border-0 ${flagged ? "bg-amber-50" : ""} ${fade(on(1))}`} style={{ transitionDelay: on(1) && step === 1 ? `${i * 350}ms` : "0ms" }}>
              <span className="font-medium">{v}</span>
              <span className="font-mono text-[11px]">{g} {on(2) && <span className="text-teal">✓</span>}</span>
              <span>{a}</span>
              <span className="flex items-center gap-1.5">
                {bad && at(3) ? "PO-7713" : po}
                {on(2) && (!bad || at(3)) && <span className="text-teal">✓</span>}
                {flagged && <><span className="text-[11px] font-semibold text-amber-800">not found</span><span data-cursor="fix" className="rounded bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold text-white">Fix</span></>}
              </span>
            </div>
          );
        })}
      </div>
      <div className={`flex items-center justify-between text-[12px] ${fade(on(2))}`}>
        <span className={at(3) ? "text-teal" : "text-amber-800"}>{at(3) ? "✓ All fields checked against your records" : "⚠ 1 invoice needs review before saving"}</span>
        <span data-cursor="save" className={`rounded-md px-3 py-1.5 font-semibold text-white ${at(4) ? "bg-teal" : "bg-brand"}`}>{at(4) ? "Saved ✓" : "Save 3 invoices"}</span>
      </div>
      <Toast show={at(4)}>3 invoices added to the Purchases sheet</Toast>
    </div>
  );
}

/* 6. Shift scheduler */
function Scheduler({ step, done }) {
  const { at, on } = progress(step, done);
  const shown = useShown();
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const base = { Asha: "AALPA", Ravi: "AOAAP", Imran: "PAAOA", Priya: "OPPAO" };
  const plan = at(4) ? { ...base, Ravi: "AOAOP", Imran: "PAAAA" } : base;
  const cell = { A: ["AM", "bg-brand text-white"], P: ["PM", "bg-teal text-white"], O: ["Off", "bg-line text-muted"], L: ["Leave", "bg-amber-100 text-amber-800"] };
  const rules = ["2 people on every AM shift", "1 person on every PM shift", "Asha on leave Wednesday", "Max 5 shifts per person"];
  return (
    <div className="relative flex h-full">
      <div className="flex w-[200px] shrink-0 flex-col gap-2 border-r border-line bg-paper p-3 text-[12px]">
        <div className="font-semibold">Rules</div>
        {rules.map((r, i) => (
          <div key={r} className={`${panel} flex items-center gap-2 px-2 py-1.5 text-[11px] ${fade(shown)}`} style={{ transitionDelay: `${i * 180}ms` }}>
            <span className={on(3) ? "text-teal" : "text-muted"}>{on(3) ? "✓" : "•"}</span>{r}
          </div>
        ))}
        <div data-cursor="generate" className="mt-auto rounded-md bg-brand py-2 text-center font-semibold text-white">
          {at(1) && !on(2) ? "Generating…" : on(2) ? "Regenerate" : "Generate roster"}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="text-[14px] font-bold">Week of 1 December</div>
        <div className="grid grid-cols-[64px_repeat(5,1fr)] gap-1.5 text-center text-[11px]">
          <span />
          {days.map((d) => <span key={d} className="font-semibold text-muted">{d}</span>)}
          {Object.entries(plan).map(([name, s], r) => [
            <span key={name} className="py-1.5 text-left font-semibold">{name}</span>,
            ...s.split("").map((c, d) => {
              const [label, tone] = cell[c];
              const filled = on(2);
              const target = name === "Ravi" && d === 3;
              return (
                <span key={name + d} data-cursor={target ? "ravi-thu" : undefined}
                  className={`rounded py-1.5 font-semibold transition-all duration-500 ${filled ? tone : "border border-dashed border-slate-300 text-transparent"} ${target && at(4) ? "ring-2 ring-amber-400" : ""}`}
                  style={{ transitionDelay: filled && step === 2 ? `${(r * 5 + d) * 45}ms` : "0ms" }}>
                  {label}
                </span>
              );
            }),
          ])}
        </div>
        <div className={`grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-teal ${fade(on(3))}`}>
          <span>✓ Every shift covered</span><span>✓ Leave respected</span>
          <span>✓ No one over 5 shifts</span><span>✓ 0 overtime hours</span>
        </div>
      </div>
      <Toast show={at(4)}>Swap saved · all rules still met</Toast>
    </div>
  );
}

export const scenes = {
  dashboard: {
    View: Dashboard, screen: "Orders",
    steps: [
      { caption: "Orders from the website, WhatsApp and phone calls land in one list." },
      { caption: "Late orders are flagged automatically, so nothing slips." },
      { caption: "Filter to just the orders that need action.", target: "filter-late" },
      { caption: "Assign a late order. The driver is told on WhatsApp.", target: "assign" },
      { caption: "When it ships, the status updates for the whole team." },
    ],
  },
  integration: {
    View: Integration, screen: "Order sync",
    steps: [
      { caption: "A customer places an order on your website." },
      { caption: "Stock is checked and reserved in your inventory." },
      { caption: "The GST invoice is created in Tally. No re-typing." },
      { caption: "The customer gets a WhatsApp confirmation." },
      { caption: "Every step is logged, and failed syncs are retried." },
    ],
  },
  portal: {
    View: Portal, screen: "Requests",
    steps: [
      { caption: "Your client signs in to their own portal.", target: "signin", clickAt: 1500 },
      { caption: "They see every request and what stage it is at." },
      { caption: "Opening a request shows the latest update from your team.", target: "req-a213" },
      { caption: "Invoices are in one place, paid and due.", target: "invoices-tab" },
      { caption: "They download what they need without calling you.", target: "download" },
    ],
  },
  docqa: {
    View: DocQA, screen: "HR assistant",
    steps: [
      { caption: "Upload your company documents once." },
      { caption: "Staff ask a question in plain language.", target: "send", clickAt: 1900, ms: 3600 },
      { caption: "The answer comes with the exact page it came from." },
      { caption: "Click the source to check the original text.", target: "cite" },
      { caption: "If the answer isn't in the documents, it says so and hands over to HR.", ms: 4200 },
    ],
  },
  extraction: {
    View: Extraction, screen: "Invoice inbox",
    steps: [
      { caption: "Drop in this month's vendor invoices: PDFs or photos." },
      { caption: "Vendor, GSTIN, amount and PO number are read from each one." },
      { caption: "Each field is checked against your records. One PO doesn't match." },
      { caption: "A person fixes the flagged field in one click.", target: "fix" },
      { caption: "Clean data is saved to your purchases sheet or ERP.", target: "save" },
    ],
  },
  scheduler: {
    View: Scheduler, screen: "Roster",
    steps: [
      { caption: "Add your staff, leave and shift rules." },
      { caption: "Click generate.", target: "generate" },
      { caption: "Every shift is filled in seconds." },
      { caption: "All rules are checked: coverage, leave and maximum shifts." },
      { caption: "Change a shift and it re-checks instantly.", target: "ravi-thu" },
    ],
  },
};
