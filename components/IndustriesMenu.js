"use client";
// "Industries" dropdown in the header. Items come from `industries` in lib/content.js,
// so a new industry appears here as soon as it is added to that list.
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/schools/Icon";
import { industries, industriesIntro } from "@/lib/content";

export default function IndustriesMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div ref={box} className="relative" onBlur={(e) => { if (!box.current.contains(e.relatedTarget)) setOpen(false); }}>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="industries-menu"
        onClick={() => setOpen(!open)}
        className="inline-flex min-h-[44px] items-center gap-1"
      >
        Industries
        <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 8l5 5 5-5" /></svg>
      </button>
      <div
        id="industries-menu"
        hidden={!open}
        className="absolute left-0 top-full z-30 mt-1 w-80 max-w-[calc(100vw-3rem)] rounded-xl border border-line bg-white p-2 shadow-xl shadow-slate-900/10"
      >
        <ul className="flex flex-col gap-1">
          {industries.map((n) => (
            <li key={n.id}>
              <a href={n.href} onClick={() => setOpen(false)} className="flex gap-3 rounded-lg p-3 transition hover:bg-paper">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-brand"><Icon name={n.icon} className="h-5 w-5" /></span>
                <span className="flex flex-col">
                  <span className="flex items-center gap-2 font-semibold text-ink">
                    {n.title}
                    {n.tag && <span className="rounded-full bg-amber-300 px-2 py-0.5 text-[11px] font-bold text-amber-950">{n.tag}</span>}
                  </span>
                  <span className="text-[13px] leading-snug text-muted">{n.menuText || n.text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-1 border-t border-line px-3 pb-1 pt-2.5 text-[13px] text-muted">
          {industriesIntro.moreTitle}. <a href="/contact" onClick={() => setOpen(false)} className="font-semibold text-brand hover:underline">Ask about yours</a>
        </p>
      </div>
    </div>
  );
}
