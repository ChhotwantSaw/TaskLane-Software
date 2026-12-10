"use client";
// One dropdown in the desktop header (Services, Industries, How we work). Items come from lib/nav.js.
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/schools/Icon";

export default function NavDropdown({ group }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const button = useRef(null);
  const menuId = `nav-${group.id}`;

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
        aria-controls={menuId}
        onClick={() => setOpen(!open)}
        className={`inline-flex min-h-[44px] items-center gap-1 rounded-lg px-3 transition hover:bg-slate-100 hover:text-ink ${open ? "bg-slate-100 text-ink" : ""}`}
      >
        {group.label}
        <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 8l5 5 5-5" /></svg>
      </button>
      <div
        id={menuId}
        hidden={!open}
        className="absolute left-0 top-full z-30 mt-2 w-80 max-w-[calc(100vw-3rem)] rounded-xl border border-line bg-white p-2 shadow-xl shadow-slate-900/10"
      >
        <ul className="flex flex-col gap-1">
          {group.items.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)} className="flex gap-3 rounded-lg p-3 transition hover:bg-paper">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-brand"><Icon name={item.icon} className="h-5 w-5" /></span>
                <span className="flex flex-col">
                  <span className="flex items-center gap-2 font-semibold text-ink">
                    {item.title}
                    {item.tag && <span className="rounded-full bg-amber-300 px-2 py-0.5 text-[11px] font-bold text-amber-950">{item.tag}</span>}
                  </span>
                  <span className="text-[13px] leading-snug text-muted">{item.text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        {group.footer && (
          <p className="mt-1 border-t border-line px-3 pb-1 pt-2.5 text-[13px] text-muted">
            {group.footer.text}. <a href={group.footer.href} onClick={() => setOpen(false)} className="font-semibold text-brand hover:underline">{group.footer.link}</a>
          </p>
        )}
      </div>
    </div>
  );
}
