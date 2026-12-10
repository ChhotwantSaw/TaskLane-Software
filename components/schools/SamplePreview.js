"use client";
// The interactive sample: the real sample website in a phone or computer frame, section
// shortcuts, and a "Sections you can choose" checklist that also updates the preview live.
import { useCallback, useEffect, useRef, useState } from "react";
import Icon, { WhatsAppIcon } from "./Icon";
import { sectionCatalog, sampleSchool } from "@/lib/schools/sampleSchool";
import { sample } from "@/lib/schools/content";
import { waLink, sectionsMessage } from "@/lib/schools/whatsapp";

const DEVICES = {
  phone: { w: 390, h: 760, bezel: 14, label: "Phone" },
  desktop: { w: 1280, h: 800, bezel: 10, label: "Computer" },
};

// whatsappNumber is passed in from the server page so this client component does not read
// the (server-only) SITE_PHONE env var directly.
export default function SamplePreview({ whatsappNumber }) {
  const [device, setDevice] = useState("phone");
  const [enabled, setEnabled] = useState(sampleSchool.sections);
  const [active, setActive] = useState("home");
  const [scale, setScale] = useState(1);
  const box = useRef(null);
  const frame = useRef(null);
  const d = DEVICES[device];

  const send = useCallback((msg) => frame.current?.contentWindow?.postMessage(msg, window.location.origin), []);

  useEffect(() => {
    if (window.innerWidth >= 1024) setDevice("desktop");
  }, []);

  // Fit the frame to the available width.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / (d.w + d.bezel * 2)));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [d]);

  // When the sample finishes loading, send it the current section choices.
  useEffect(() => {
    const onMsg = (e) => {
      if (e.origin === window.location.origin && e.data?.type === "ss-ready") send({ type: "ss-sections", enabled });
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [enabled, send]);

  const toggle = (id) => {
    const next = { ...enabled, [id]: !enabled[id] };
    setEnabled(next);
    send({ type: "ss-sections", enabled: next });
  };
  const go = (id) => { setActive(id); send({ type: "ss-goto", id }); };

  const chosen = sectionCatalog.filter((s) => enabled[s.id]).map((s) => s.label);
  const outerW = (d.w + d.bezel * 2) * scale;
  const outerH = (d.h + d.bezel * 2 + (device === "desktop" ? 28 : 0)) * scale;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="radiogroup" aria-label="Preview size" className="inline-flex rounded-xl border border-line bg-white p-1">
          {Object.entries(DEVICES).map(([id, v]) => (
            <button key={id} type="button" role="radio" aria-checked={device === id} onClick={() => setDevice(id)}
              className={`min-h-[44px] rounded-lg px-4 text-[15px] font-semibold transition ${device === id ? "bg-brand text-white" : "text-ink hover:bg-line"}`}>
              {v.label}
            </button>
          ))}
        </div>
        <p className="rounded-full bg-amber-100 px-3 py-1.5 text-sm font-semibold text-amber-950">{sample.label}</p>
      </div>

      <nav aria-label="Jump to a section of the sample website" className="-mx-6 overflow-x-auto px-6">
        <ul className="flex w-max gap-2 pb-1">
          {sectionCatalog.filter((s) => enabled[s.id]).map((s) => (
            <li key={s.id}>
              <button type="button" onClick={() => go(s.id)} aria-pressed={active === s.id}
                className={`min-h-[44px] whitespace-nowrap rounded-full border px-4 text-[15px] font-medium transition ${active === s.id ? "border-brand bg-brand text-white" : "border-slate-300 bg-white hover:border-brand"}`}>
                {s.short}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div ref={box} className="w-full">
        <div className="mx-auto" style={{ width: outerW, height: outerH }}>
          <div
            className={`origin-top-left bg-slate-900 shadow-2xl shadow-brand/20 ${device === "phone" ? "rounded-[44px]" : "rounded-2xl"}`}
            style={{ width: d.w + d.bezel * 2, transform: `scale(${scale})`, padding: d.bezel }}
          >
            {device === "desktop" && (
              <div className="flex h-7 items-center gap-1.5 px-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-red-400" /><span className="h-3 w-3 rounded-full bg-amber-400" /><span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-3 flex items-center gap-1.5 rounded-md bg-slate-700 px-3 py-0.5 text-xs text-slate-200"><Icon name="lock" className="h-3 w-3" />{sampleSchool.domain}</span>
              </div>
            )}
            <iframe
              ref={frame}
              src="/schools/sample"
              title={`Sample school website: ${sampleSchool.name} (${d.label.toLowerCase()} view)`}
              loading="lazy"
              className={`block bg-white ${device === "phone" ? "rounded-[32px]" : "rounded-b-lg"}`}
              style={{ width: d.w, height: d.h, border: 0 }}
            />
          </div>
        </div>
      </div>
      <p className="text-center text-sm text-muted">
        Scroll and tap inside the {device === "phone" ? "phone" : "screen"}. <a href="/schools/sample" target="_blank" rel="noopener" className="font-semibold text-brand underline-offset-2 hover:underline">Open the sample full screen ↗</a>
      </p>

      <div className="rounded-2xl border border-line bg-white p-5 md:p-8">
        <h3 className="text-xl font-bold">{sample.checklistTitle}</h3>
        <p className="mt-1 text-muted">{sample.checklistText}</p>
        <fieldset className="mt-5">
          <legend className="sr-only">{sample.checklistTitle}</legend>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {sectionCatalog.map((s) => (
              <li key={s.id}>
                <label className={`flex min-h-[48px] items-center gap-3 rounded-xl border px-3 transition ${enabled[s.id] ? "border-brand bg-blue-50" : "border-slate-300"} ${s.required ? "cursor-default" : "cursor-pointer hover:border-brand"}`}>
                  <input type="checkbox" checked={!!enabled[s.id]} disabled={s.required} onChange={() => toggle(s.id)} className="h-5 w-5 accent-brand" />
                  <span className="text-[15px] font-medium">{s.label}{s.required && <span className="text-muted"> (always)</span>}{s.optional && <span className="text-muted"> (optional)</span>}</span>
                </label>
              </li>
            ))}
            <li><span className="flex min-h-[48px] items-center gap-3 rounded-xl border border-brand bg-blue-50 px-3 text-[15px] font-medium"><Icon name="check" className="h-5 w-5 text-brand" />Footer with privacy policy <span className="text-muted">(always)</span></span></li>
          </ul>
        </fieldset>
        <a href={waLink(whatsappNumber, sectionsMessage(sample.checklistMessage, [...chosen, "Footer with privacy policy"]))} target="_blank" rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800">
          <WhatsAppIcon />{sample.checklistCta} ({chosen.length + 1} sections)
        </a>
      </div>
    </div>
  );
}
