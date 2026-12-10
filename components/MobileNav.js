"use client";
// Phone and tablet menu: one button that opens the same groups as the desktop header.
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/schools/Icon";
import { nav } from "@/lib/nav";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  const link = "flex min-h-[44px] items-center gap-3 rounded-lg px-3 text-[15px] text-ink transition hover:bg-paper";

  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="grid h-11 w-11 place-items-center rounded-lg border border-line bg-white text-ink"
      >
        <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
      </button>
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-line bg-white shadow-xl shadow-slate-900/10"
      >
        <nav aria-label="Main" className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-5">
          {nav.map((g) =>
            g.items ? (
              <div key={g.id}>
                <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-muted">{g.label}</p>
                <ul>
                  {g.items.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} onClick={close} className={link}>
                        <Icon name={item.icon} className="h-5 w-5 shrink-0 text-brand" />
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <a key={g.href} href={g.href} onClick={close} className={`${link} font-semibold`}>{g.label}</a>
            )
          )}
          <a href="/contact" onClick={close} className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-brand px-4 font-semibold text-white transition hover:bg-brand-dark">Book a free call</a>
        </nav>
      </div>
    </div>
  );
}
