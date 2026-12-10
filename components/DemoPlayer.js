"use client";
// Plays a scripted walkthrough like a screen recording: a cursor moves and clicks,
// captions explain each step, and visitors can pause, replay or jump to a step.
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const W = 640;
const H = 400;
const STEP_MS = 3200;
const CLICK_MS = 1000;

export default function DemoPlayer({ scene, title }) {
  const { View, steps, screen } = scene;
  const hasCursor = steps.some((s) => s.target);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [ended, setEnded] = useState(false);
  const [run, setRun] = useState(0);
  const [cursor, setCursor] = useState({ x: W * 0.6, y: H * 0.7 });
  const [clicking, setClicking] = useState(false);
  const [scale, setScale] = useState(1);
  const outer = useRef(null);
  const inner = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  // Scale the fixed 640x400 screen to the available width, like a video. The screen's
  // height comes from the CSS aspect-ratio below (not from `scale`), so changing the scale
  // never changes the height — this avoids a width<->height feedback loop that made the
  // player shake on browsers with classic (non-overlay) scrollbars.
  useLayoutEffect(() => {
    const el = outer.current;
    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect?.width || el.clientWidth;
      if (width) setScale(width / W);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Timeline: move to the target, click, then go to the next step.
  useEffect(() => {
    const s = steps[step];
    if (!playing) { setDone(true); return; }
    setDone(!s.target);
    const timers = [];
    if (s.target) {
      timers.push(setTimeout(() => {
        setClicking(true);
        setDone(true);
        timers.push(setTimeout(() => setClicking(false), 260));
      }, s.clickAt ?? CLICK_MS));
    }
    timers.push(setTimeout(() => {
      if (step < steps.length - 1) setStep(step + 1);
      else { setPlaying(false); setEnded(true); }
    }, s.ms ?? STEP_MS));
    return () => timers.forEach(clearTimeout);
  }, [step, playing, run, steps]);

  // Point the cursor at this step's target element.
  useEffect(() => {
    const target = steps[step].target;
    if (!target) return;
    const raf = requestAnimationFrame(() => {
      const el = inner.current?.querySelector(`[data-cursor="${target}"]`);
      if (!el) return;
      const box = inner.current.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      setCursor({ x: (r.left - box.left + r.width / 2) / scale, y: (r.top - box.top + r.height / 2) / scale });
    });
    return () => cancelAnimationFrame(raf);
  }, [step, run, scale, steps]);

  const restart = (i = 0) => { setEnded(false); setStep(i); setRun((n) => n + 1); };
  const toggle = () => {
    if (ended) { restart(0); setPlaying(true); } else setPlaying((p) => !p);
  };
  const ms = steps[step].ms ?? STEP_MS;

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b border-line bg-paper px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-300" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-green-300" />
          <span className="ml-2 truncate text-xs text-muted">{title} · {screen}</span>
          <span className="ml-auto shrink-0 rounded bg-line px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">Sample data</span>
        </div>
        <div ref={outer} className="relative w-full overflow-hidden" style={{ aspectRatio: `${W} / ${H}` }} aria-hidden="true">
          <div ref={inner} className="absolute left-0 top-0 bg-white text-ink" style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "top left" }}>
            <View key={run} step={step} done={done} />
            {hasCursor && (
              <div className="pointer-events-none absolute left-0 top-0 z-10 transition-transform duration-700 ease-in-out"
                style={{ transform: `translate(${cursor.x - 4}px, ${cursor.y - 2}px)` }}>
                <span className={`absolute -left-3 -top-3 h-8 w-8 rounded-full bg-brand/30 transition-all duration-200 ${clicking ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} />
                <svg width="20" height="22" viewBox="0 0 20 22" className={`relative drop-shadow transition-transform duration-150 ${clicking ? "scale-90" : ""}`}>
                  <path d="M2 1.5L17 12.2L10.4 13.2L14.2 20L11.4 21.3L7.8 14.6L2.8 19L2 1.5Z" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="min-h-[3rem] text-[15px] leading-relaxed text-ink" aria-live="polite">
        <span className="mr-2 text-sm font-semibold text-brand">Step {step + 1} of {steps.length}</span>{steps[step].caption}
      </p>

      <div className="flex items-center gap-3">
        <button type="button" onClick={toggle}
          className="inline-flex min-h-[44px] min-w-[96px] items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white transition hover:bg-brand-dark">
          {ended ? "↻ Replay" : playing ? "❚❚ Pause" : "▶ Play"}
        </button>
        <div className="flex flex-1 gap-1.5">
          {steps.map((s, i) => (
            <button key={i} type="button" onClick={() => restart(i)} aria-label={`Go to step ${i + 1}: ${s.caption}`}
              className="group flex min-h-[44px] flex-1 items-center">
              <span className="relative h-1.5 w-full overflow-hidden rounded-full bg-line group-hover:bg-slate-300">
                <span
                  key={`${run}-${step}-${i}`}
                  className="absolute inset-y-0 left-0 rounded-full bg-brand"
                  style={i < step || (ended && i === step) ? { width: "100%" }
                    : i === step ? { width: playing ? undefined : "100%", animation: playing ? `demo-fill ${ms}ms linear forwards` : "none" }
                      : { width: 0 }}
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
