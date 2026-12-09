import SchoolArt from "@/components/school-template/SchoolArt";
import Icon from "./Icon";
import { sampleSchool as s } from "@/lib/schools/sampleSchool";

// Static laptop + phone mock-up of the sample school website for the hero. No JavaScript.
function MiniSite({ compact }) {
  return (
    <div className="flex h-full flex-col bg-[#FFFBF5] text-[#1C1917]">
      <div className="flex items-center justify-between gap-2 border-b border-orange-100 bg-white px-3 py-2">
        <span className="flex items-center gap-1.5 text-[10px] font-bold leading-tight text-orange-800">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-orange-700 text-[9px] text-white">LS</span>
          {compact ? "Little Sprouts" : s.name}
        </span>
        {!compact && <span className="hidden gap-3 text-[9px] text-stone-600 sm:flex"><span>About</span><span>Programs</span><span>Admissions</span><span>Fees</span><span>Contact</span></span>}
        <span className="rounded-full bg-orange-700 px-2 py-1 text-[9px] font-semibold text-white">Enquire</span>
      </div>
      <div className="bg-amber-300 py-1 text-center text-[9px] font-bold text-amber-950">{s.hero.banner}</div>
      <div className={`grid flex-1 gap-2 p-3 ${compact ? "" : "grid-cols-[1.1fr_1fr] items-center"}`}>
        <div className="flex flex-col gap-1.5">
          <p className={`${compact ? "text-[12px]" : "text-[15px]"} font-extrabold leading-tight text-orange-900`}>{s.tagline}</p>
          <p className="text-[8.5px] leading-snug text-stone-600">{s.hero.intro}</p>
          <div className="mt-1 flex gap-1.5">
            <span className="rounded-full bg-orange-700 px-2 py-1 text-[8.5px] font-semibold text-white">Book a visit</span>
            <span className="rounded-full bg-emerald-700 px-2 py-1 text-[8.5px] font-semibold text-white">Pay fees</span>
          </div>
        </div>
        <SchoolArt className="w-full rounded-lg" />
        <div className={`grid gap-1 ${compact ? "grid-cols-2" : "col-span-2 grid-cols-4"}`}>
          {s.highlights.map((h) => (
            <span key={h.title} className="rounded-md bg-white px-1.5 py-1 text-center text-[7.5px] font-semibold text-stone-700 shadow-sm">{h.title}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeroMock() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-8 pr-6 sm:pr-10" aria-hidden="true">
      <div className="rounded-xl border-[6px] border-b-[10px] border-slate-800 bg-slate-800 shadow-2xl shadow-brand/20">
        <div className="flex items-center gap-1.5 rounded-t bg-slate-700 px-2 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400" /><span className="h-1.5 w-1.5 rounded-full bg-amber-400" /><span className="h-1.5 w-1.5 rounded-full bg-green-400" />
          <span className="ml-2 flex flex-1 items-center gap-1 rounded bg-slate-800 px-2 py-0.5 text-[8px] text-slate-300"><Icon name="lock" className="h-2 w-2" />{s.domain}</span>
        </div>
        <div className="aspect-[16/10] overflow-hidden"><MiniSite /></div>
      </div>
      <div className="mx-auto h-2 w-[110%] -translate-x-[4.5%] rounded-b-xl bg-slate-600" />
      <div className="absolute bottom-0 right-0 w-[34%] min-w-[118px] overflow-hidden rounded-[18px] border-[5px] border-slate-900 bg-slate-900 shadow-2xl">
        <div className="mx-auto mb-0.5 h-1 w-8 rounded-full bg-slate-700" />
        <div className="aspect-[9/17] overflow-hidden rounded-[12px]"><MiniSite compact /></div>
      </div>
    </div>
  );
}
