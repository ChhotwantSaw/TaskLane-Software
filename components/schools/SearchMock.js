import Icon from "./Icon";
import { sampleSchool as s } from "@/lib/schools/sampleSchool";

// Illustration of the sample school in a search result and in an AI assistant's answer.
export default function SearchMock() {
  return (
    <div className="grid gap-4 md:grid-cols-2" aria-label="Example: a school in search results and an AI answer (illustration)">
      <div className="rounded-2xl border border-line bg-white p-4 shadow-sm">
        <div className="flex min-h-[44px] items-center gap-2 rounded-full border border-slate-300 px-4 text-[15px] text-ink">
          <Icon name="search" className="h-5 w-5 text-muted" />best play school in Hazaribagh
        </div>
        <div className="mt-4 rounded-xl border border-line p-3">
          <p className="text-xs text-muted">Map results</p>
          <p className="mt-1 font-semibold text-[#1a0dab]">{s.name}</p>
          <p className="text-sm text-muted">Preschool · {s.town} · Open 8:30 AM</p>
          <p className="mt-1 text-sm text-muted">Reviews from real parents appear here</p>
          <div className="mt-2 flex gap-2 text-sm font-semibold text-brand"><span className="rounded-full border border-line px-3 py-1">Website</span><span className="rounded-full border border-line px-3 py-1">Directions</span><span className="rounded-full border border-line px-3 py-1">Call</span></div>
        </div>
        <div className="mt-3 px-1">
          <p className="text-xs text-muted">{s.domain} › admissions</p>
          <p className="font-semibold text-[#1a0dab]">Nursery and Play School Admission 2027–28 | {s.name}</p>
          <p className="text-sm leading-relaxed text-muted">Admissions open for Playgroup, Nursery, LKG and UKG. Ages 1.5 to 6. CCTV, safe transport…</p>
        </div>
      </div>
      <div className="rounded-2xl border border-line bg-white p-4 shadow-sm">
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-slate-100 px-4 py-2.5 text-[15px]">Which play school in Hazaribagh has transport and CCTV?</p>
        <div className="mt-4 flex gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-teal text-white"><Icon name="spark" className="h-4 w-4" /></span>
          <p className="text-[15px] leading-relaxed text-ink">
            <strong>{s.name}</strong> in {s.town} has CCTV in every room, police-verified staff and a school van with GPS tracking. It takes children aged 1.5 to 6, from 8:30 AM to 12:30 PM, and admissions for 2027–28 are open.
            <span className="mt-2 block text-xs text-muted">Source: {s.domain}</span>
          </p>
        </div>
      </div>
      <p className="text-sm text-muted md:col-span-2">Illustration using the sample school. Real results depend on your school, your area and genuine parent reviews.</p>
    </div>
  );
}
