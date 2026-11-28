"use client";
// Demo card thumbnail with a play button. Opens the walkthrough (or a real recording, if `video` is set) in a modal.
import { useRef, useState } from "react";
import DemoPreview from "./DemoPreview";
import DemoPlayer from "./DemoPlayer";
import { scenes } from "./demoScenes";

export default function DemoWatch({ demo }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  const scene = scenes[demo.preview];
  if (!scene && !demo.video) return <DemoPreview id={demo.preview} />;

  const show = () => { dialog.current.showModal(); setOpen(true); };
  const close = () => dialog.current.close();

  return (
    <>
      <button type="button" onClick={show} aria-label={`Watch the ${demo.title} demo`}
        className="group relative block w-full overflow-hidden rounded-lg text-left">
        <DemoPreview id={demo.preview} />
        <span className="absolute inset-0 flex items-center justify-center bg-night/0 transition group-hover:bg-night/30">
          <span className="flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-ink shadow-lg transition group-hover:scale-105">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-[10px] text-white">▶</span>
            Watch demo
          </span>
        </span>
      </button>

      <dialog ref={dialog} onClose={() => setOpen(false)} onClick={(e) => { if (e.target === dialog.current) close(); }}
        aria-label={`${demo.title} demo`}
        className="m-auto w-[min(760px,calc(100vw-32px))] rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-night/70">
        <div className="flex flex-col gap-4 p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-brand">{demo.tag} · Demo</p>
              <h3 className="text-xl font-bold">{demo.title}</h3>
              <p className="mt-1 text-[15px] text-muted"><span className="font-semibold text-ink">The problem: </span>{demo.problem}</p>
            </div>
            <button type="button" onClick={close} aria-label="Close demo"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-2xl text-muted transition hover:bg-line">×</button>
          </div>
          {open && (demo.video
            ? <video src={demo.video} controls autoPlay className="w-full rounded-xl" />
            : <DemoPlayer scene={scene} title={demo.title} />)}
          <p className="text-xs text-muted">Illustrative walkthrough with sample data, showing the kind of tool we build.</p>
        </div>
      </dialog>
    </>
  );
}
