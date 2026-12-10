"use client";
// Reusable school website template. Everything comes from one school data object
// (see lib/schools/sampleSchool.js); sections switch on or off with school.sections.
// On /schools it runs inside a phone or computer frame, and the parent page can switch
// sections on or off and jump to a section with postMessage (same origin only).
import { useEffect, useMemo, useRef, useState } from "react";
import Icon, { WhatsAppIcon } from "@/components/schools/Icon";
import SchoolArt from "./SchoolArt";
import { sectionCatalog } from "@/lib/schools/sampleSchool";
import { atAGlance } from "@/lib/schools/schoolSeo";

const wrap = "mx-auto w-full max-w-5xl px-5";
const h2 = "text-2xl font-extrabold tracking-tight text-orange-900 md:text-3xl";
const btn = "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-orange-700 px-5 py-2.5 font-semibold text-white transition hover:bg-orange-800";
const btnGreen = "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 font-semibold text-white transition hover:bg-emerald-800";
const card = "rounded-2xl border border-orange-100 bg-white p-5 shadow-sm";
const field = "w-full rounded-xl border border-stone-400 bg-white p-3 text-base";
const hues = {
  amber: "from-amber-200 to-amber-400", rose: "from-rose-200 to-rose-400",
  emerald: "from-emerald-200 to-emerald-400", sky: "from-sky-200 to-sky-400",
};
const DESKTOP_NAV = ["about", "programs", "admissions", "fees", "gallery", "contact"];
const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function SchoolSite({ school }) {
  const [enabled, setEnabled] = useState(school.sections);
  const [lang, setLang] = useState("en");
  const [menu, setMenu] = useState(false);
  const [embedded, setEmbedded] = useState(true);
  const [toast, setToast] = useState("");
  const timer = useRef();
  const note = (msg) => { setToast(msg); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(""), 3500); };
  const hi = lang === "hi";
  const t = (en, hiText) => (hi && hiText ? hiText : en);
  const nav = useMemo(() => sectionCatalog.filter((s) => enabled[s.id] && s.id !== "home"), [enabled]);
  const label = (id) => { const s = sectionCatalog.find((x) => x.id === id); return t(s.label, s.hi); };
  const on = (id) => enabled[id];

  useEffect(() => {
    setEmbedded(window.self !== window.top);
    const onMsg = (e) => {
      if (e.origin !== window.location.origin || !e.data) return;
      if (e.data.type === "ss-sections") setEnabled((cur) => ({ ...cur, ...e.data.enabled }));
      if (e.data.type === "ss-goto") document.getElementById(e.data.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("message", onMsg);
    window.parent?.postMessage({ type: "ss-ready" }, window.location.origin);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  return (
    <div lang={hi ? "hi" : "en"} className="min-h-screen bg-[#FFFBF5] text-stone-900">
      {!embedded && (
        <aside aria-label="About this sample" className="bg-stone-900 px-4 py-2 text-center text-sm text-white">Sample website made by Stellar Solution. The school, names and numbers are made up.</aside>
      )}
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:p-2">Skip to content</a>

      <header className="sticky top-0 z-30 border-b border-orange-100 bg-white/95 backdrop-blur">
        <div className={`${wrap} flex min-h-[64px] items-center justify-between gap-3`}>
          <a href="#home" className="flex items-center gap-2 font-extrabold text-orange-900">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-orange-700 text-sm text-white">LS</span>
            <span className="leading-tight">{t(school.name, school.nameHi)}<span className="block text-xs font-medium text-stone-600">{school.town}</span></span>
          </a>
          <nav aria-label="Main" className="hidden items-center gap-4 text-[15px] font-medium text-stone-700 lg:flex">
            {nav.filter((s) => DESKTOP_NAV.includes(s.id)).map((s) => (
              <a key={s.id} href={`#${s.id}`} className="whitespace-nowrap hover:text-orange-800">{t(s.short, s.hi)}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setLang(hi ? "en" : "hi")} className="min-h-[44px] rounded-full border border-orange-200 px-3 text-sm font-semibold text-orange-900" aria-label={hi ? "Switch to English" : "हिंदी में देखें"}>
              {hi ? "English" : "हिंदी"}
            </button>
            <button type="button" onClick={() => setMenu(!menu)} className="grid h-11 w-11 place-items-center rounded-full border border-orange-200 text-orange-900 lg:hidden" aria-expanded={menu} aria-controls="school-menu" aria-label="Menu">
              <Icon name={menu ? "close" : "menu"} />
            </button>
          </div>
        </div>
        <nav id="school-menu" hidden={!menu} aria-label="Sections" className="border-t border-orange-100 bg-white lg:hidden">
          <ul className={`${wrap} grid grid-cols-2 gap-1 py-2`}>
            {nav.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} onClick={() => setMenu(false)} className="flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium text-stone-800 hover:bg-orange-50">{t(s.label, s.hi)}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">
        {/* Home */}
        <section id="home" className="scroll-mt-20">
          <div className="bg-amber-300 px-4 py-2 text-center text-sm font-bold text-amber-950">{t(school.hero.banner, school.hero.bannerHi)} · <a href="#admissions" className="underline">{t("Book a school visit", "स्कूल देखने आएँ")}</a></div>
          <div className={`${wrap} grid items-center gap-8 py-10 md:grid-cols-2 md:py-14`}>
            <div className="flex flex-col gap-4">
              <h1 className="text-3xl font-extrabold leading-tight text-orange-900 md:text-5xl">{t(school.tagline, school.taglineHi)}</h1>
              <p className="text-lg leading-relaxed text-stone-700">{t(school.hero.intro, school.hero.introHi)}</p>
              <div className="flex flex-wrap gap-3">
                <a href="#admissions" className={btn}>{t("Admission enquiry", "एडमिशन पूछताछ")}</a>
                {on("fees") && <a href="#fees" className={btnGreen}>{t("Pay fees online", "ऑनलाइन फीस भरें")}</a>}
              </div>
            </div>
            <SchoolArt className="w-full rounded-3xl shadow-lg" title="Illustration of the school building" />
          </div>
          <ul className={`${wrap} grid grid-cols-2 gap-3 pb-10 md:grid-cols-4`}>
            {school.highlights.map((h) => (
              <li key={h.title} className={`${card} flex flex-col items-center gap-2 text-center`}>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-orange-100 text-orange-800"><Icon name={h.icon} /></span>
                <span className="font-semibold leading-snug">{t(h.title, h.hi)}</span>
              </li>
            ))}
          </ul>
          <div className={`${wrap} pb-12`}>
            <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
              <h2 className="text-lg font-bold text-orange-900">{t("At a glance", "एक नज़र में")}</h2>
              <dl className="mt-3 grid gap-x-6 gap-y-2 text-[15px] sm:grid-cols-2">
                {atAGlance(school).map(([k, v]) => (
                  <div key={k} className="flex gap-2"><dt className="min-w-[96px] font-semibold text-stone-800">{k}</dt><dd className="text-stone-700">{v}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {on("about") && (
          <section id="about" className="scroll-mt-20 bg-white py-12">
            <div className={`${wrap} grid gap-8 md:grid-cols-2`}>
              <div className="flex flex-col gap-3">
                <h2 className={h2}>{label("about")}</h2>
                <p className="text-lg leading-relaxed text-stone-700">{school.about.story}</p>
                <p className="leading-relaxed text-stone-700"><strong className="text-orange-900">Our vision: </strong>{school.about.vision}</p>
              </div>
              <figure className={`${card} flex flex-col gap-3 bg-orange-50`}>
                <blockquote className="text-lg italic leading-relaxed text-stone-800">&ldquo;{school.about.principal.message}&rdquo;</blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-orange-700 font-bold text-white" aria-hidden="true">AS</span>
                  <span><strong>{school.about.principal.name}</strong><span className="block text-sm text-stone-600">{school.about.principal.role}</span></span>
                </figcaption>
              </figure>
            </div>
          </section>
        )}

        {on("programs") && (
          <section id="programs" className="scroll-mt-20 py-12">
            <div className={`${wrap} flex flex-col gap-6`}>
              <h2 className={h2}>{label("programs")}</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {school.programs.map((p, i) => (
                  <article key={p.name} className={`${card} flex flex-col gap-2`}>
                    <span className={`h-2 w-12 rounded-full ${["bg-amber-400", "bg-rose-400", "bg-emerald-500", "bg-sky-500"][i % 4]}`} />
                    <h3 className="text-xl font-bold text-orange-900">{p.name}</h3>
                    <p className="text-sm font-semibold text-stone-700">{p.age} · {p.time}</p>
                    <p className="leading-relaxed text-stone-700">{p.learn}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {on("admissions") && <Admissions school={school} t={t} label={label} />}
        {on("fees") && school.showFees && <Fees school={school} t={t} label={label} />}

        {on("facilities") && (
          <section id="facilities" className="scroll-mt-20 py-12">
            <div className={`${wrap} flex flex-col gap-6`}>
              <h2 className={h2}>{label("facilities")}</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {school.facilities.map((f) => (
                  <div key={f.title} className={`${card} flex gap-3`}>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-800"><Icon name={f.icon} /></span>
                    <div><h3 className="font-bold">{f.title}</h3><p className="mt-1 text-[15px] leading-relaxed text-stone-700">{f.text}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {on("gallery") && (
          <section id="gallery" className="scroll-mt-20 bg-white py-12">
            <div className={`${wrap} flex flex-col gap-6`}>
              <h2 className={h2}>{label("gallery")}</h2>
              <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {school.gallery.map((g) => (
                  <li key={g.title} className="overflow-hidden rounded-2xl border border-orange-100">
                    <div className={`grid aspect-[4/3] place-items-center bg-gradient-to-br ${hues[g.hue] || hues.amber} text-white`}><Icon name="image" className="h-10 w-10" /></div>
                    <p className="p-3 text-sm"><strong className="block">{g.title}</strong><span className="text-stone-600">{g.count} photos</span></p>
                  </li>
                ))}
              </ul>
              <h3 className="mt-4 text-xl font-bold text-orange-900">{t("Upcoming events", "आने वाले कार्यक्रम")}</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {school.events.map((e) => (
                  <li key={e.name} className={`${card} flex items-center gap-4`}>
                    <span className="flex w-14 shrink-0 flex-col items-center rounded-xl bg-orange-700 py-1.5 text-white">
                      <span className="text-xl font-extrabold leading-none">{e.date.slice(8)}</span>
                      <span className="text-xs uppercase">{new Date(e.date + "T00:00:00").toLocaleString("en-IN", { month: "short" })}</span>
                    </span>
                    <span><strong className="block">{e.name}</strong><span className="text-sm text-stone-600">{e.place}</span></span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {on("parents") && (
          <section id="parents" className="scroll-mt-20 py-12">
            <div className={`${wrap} flex flex-col gap-6`}>
              <h2 className={h2}>{label("parents")}</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <div className={card}>
                  <h3 className="flex items-center gap-2 font-bold"><Icon name="bell" className="h-5 w-5 text-orange-800" />{t("Notices", "सूचनाएँ")}</h3>
                  <ul className="mt-3 divide-y divide-orange-100">
                    {school.notices.map((n) => <li key={n.title} className="py-2.5 text-[15px]"><span className="block text-xs font-semibold text-stone-600">{fmtDate(n.date)}</span>{n.title}</li>)}
                  </ul>
                </div>
                <div className={card}>
                  <h3 className="flex items-center gap-2 font-bold"><Icon name="calendar" className="h-5 w-5 text-orange-800" />{t("Holiday list", "छुट्टियों की सूची")}</h3>
                  <ul className="mt-3 divide-y divide-orange-100">
                    {school.holidays.map((h) => <li key={h.name} className="flex justify-between gap-3 py-2.5 text-[15px]"><span>{h.name}</span><span className="font-semibold text-stone-700">{h.date}</span></li>)}
                  </ul>
                </div>
                <div className={card}>
                  <h3 className="font-bold">{t("Homework and announcements", "होमवर्क और घोषणाएँ")}</h3>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {school.homework.map((h) => <li key={h.className} className="text-[15px]"><span className="mr-2 rounded-full bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-900">{h.className}</span>{h.text}</li>)}
                  </ul>
                </div>
                <div className={card}>
                  <h3 className="font-bold">{t("Download forms", "फ़ॉर्म डाउनलोड करें")}</h3>
                  <ul className="mt-3 flex flex-col gap-1">
                    {school.downloads.map((d) => (
                      <li key={d}><button type="button" onClick={() => note("Sample: on your website, the real form downloads here.")} className="flex min-h-[44px] w-full items-center gap-2 rounded-lg px-2 text-left text-[15px] font-medium text-orange-900 hover:bg-orange-50"><Icon name="download" className="h-5 w-5" />{d}</button></li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        {on("team") && (
          <section id="team" className="scroll-mt-20 bg-white py-12">
            <div className={`${wrap} flex flex-col gap-6`}>
              <h2 className={h2}>{label("team")}</h2>
              <ul className="grid gap-4 sm:grid-cols-3">
                {school.team.map((m) => (
                  <li key={m.name} className={`${card} flex items-center gap-3`}>
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-300 to-rose-300 text-lg font-bold text-orange-950" aria-hidden="true">{m.name.split(" ").slice(-2).map((w) => w[0]).join("")}</span>
                    <span><strong className="block">{m.name}</strong><span className="text-sm text-stone-700">{m.role}</span><span className="block text-xs text-stone-600">{m.note}</span></span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {on("testimonials") && (
          <section id="testimonials" className="scroll-mt-20 py-12">
            <div className={`${wrap} flex flex-col gap-6`}>
              <h2 className={h2}>{label("testimonials")}</h2>
              {school.testimonials.length ? (
                <ul className="grid gap-4 md:grid-cols-3">
                  {school.testimonials.map((r) => <li key={r.name} className={card}><p className="leading-relaxed">&ldquo;{r.text}&rdquo;</p><p className="mt-3 font-semibold">{r.name}</p></li>)}
                </ul>
              ) : (
                <ul className="grid gap-4 md:grid-cols-3">
                  {[1, 2, 3].map((n) => (
                    <li key={n} className="flex min-h-[140px] flex-col justify-center gap-2 rounded-2xl border-2 border-dashed border-orange-300 bg-white/60 p-5 text-center text-stone-700">
                      <strong className="text-orange-900">Real parent review goes here</strong>
                      <span className="text-sm">Added only with the parent&apos;s permission. We never write reviews for a school.</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        )}

        {on("faq") && (
          <section id="faq" className="scroll-mt-20 bg-white py-12">
            <div className={`${wrap} flex max-w-3xl flex-col gap-6`}>
              <h2 className={h2}>{label("faq")}</h2>
              <div className="divide-y divide-orange-100 rounded-2xl border border-orange-100">
                {school.faqs.map((f) => (
                  <details key={f.q} className="group p-4">
                    <summary className="flex min-h-[44px] items-center justify-between gap-3 font-semibold">{f.q}<span className="chev text-orange-800" aria-hidden="true">▾</span></summary>
                    <p className="faq-a mt-2 leading-relaxed text-stone-700">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {on("news") && (
          <section id="news" className="scroll-mt-20 py-12">
            <div className={`${wrap} flex flex-col gap-4`}>
              <h2 className={h2}>{label("news")}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {school.news.map((n) => <li key={n.title} className={card}><span className="text-xs font-semibold text-stone-600">{fmtDate(n.date)}</span><p className="mt-1 font-semibold">{n.title}</p></li>)}
              </ul>
            </div>
          </section>
        )}

        {on("careers") && (
          <section id="careers" className="scroll-mt-20 py-12">
            <div className={`${wrap} flex flex-col gap-4`}>
              <h2 className={h2}>{label("careers")}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {school.careers.map((c) => <li key={c.role} className={card}><strong>{c.role}</strong> <span className="text-sm text-stone-600">({c.type})</span><p className="mt-1 text-[15px] text-stone-700">{c.note} Send your CV to {school.email}.</p></li>)}
              </ul>
            </div>
          </section>
        )}

        <Contact school={school} t={t} label={label} note={note} />
      </main>

      <footer className="bg-orange-950 py-10 text-orange-50">
        <div className={`${wrap} grid gap-8 sm:grid-cols-3`}>
          <div>
            <p className="text-lg font-bold">{school.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-orange-100">{school.address}</p>
            <p className="mt-1 text-sm text-orange-100">{school.phone} · {school.email}</p>
          </div>
          <nav aria-label="Quick links">
            <p className="font-bold">{t("Quick links", "ज़रूरी लिंक")}</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 text-sm">
              {nav.slice(0, 8).map((s) => <li key={s.id}><a href={`#${s.id}`} className="inline-flex min-h-[32px] items-center text-orange-100 hover:text-white">{t(s.label, s.hi)}</a></li>)}
            </ul>
          </nav>
          <div>
            <p className="font-bold">{t("Follow us", "हमें फ़ॉलो करें")}</p>
            <p className="mt-2 flex gap-4 text-sm"><span>Facebook</span><span>Instagram</span><span>YouTube</span></p>
            <details className="mt-4 text-sm">
              <summary className="font-semibold underline">Privacy policy</summary>
              <p className="mt-2 leading-relaxed text-orange-100">We collect parents&apos; and children&apos;s details only for admissions, fees and school updates, with consent, as required by India&apos;s Digital Personal Data Protection Act, 2023. Children&apos;s photos are shared only with that class&apos;s parents. Write to {school.email} to see, correct or delete your data.</p>
            </details>
          </div>
        </div>
        <p className={`${wrap} mt-8 text-xs text-orange-200`}>© {new Date().getFullYear()} {school.name}. Website by Stellar Solution.</p>
      </footer>
      <p role="status" aria-live="polite" className={`fixed inset-x-4 bottom-4 z-40 mx-auto max-w-sm rounded-xl bg-stone-900 px-4 py-3 text-center text-sm text-white shadow-lg transition ${toast ? "opacity-100" : "pointer-events-none opacity-0"}`}>{toast}</p>
    </div>
  );
}

function Admissions({ school, t, label }) {
  const [slot, setSlot] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section id="admissions" className="scroll-mt-20 bg-white py-12">
      <div className={`${wrap} grid gap-8 lg:grid-cols-2`}>
        <div className="flex flex-col gap-5">
          <h2 className={h2}>{label("admissions")} 2027–28</h2>
          <ol className="flex flex-col gap-3">
            {school.admissions.steps.map((s, i) => (
              <li key={s} className="flex items-center gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-orange-700 font-bold text-white">{i + 1}</span><span className="font-medium">{s}</span></li>
            ))}
          </ol>
          <p className="text-[15px] text-stone-700"><strong>Eligibility: </strong>{school.admissions.eligibility}</p>
          <div>
            <h3 className="font-bold">{t("Documents needed", "ज़रूरी दस्तावेज़")}</h3>
            <ul className="mt-2 flex flex-col gap-1.5">
              {school.admissions.documents.map((d) => <li key={d} className="flex gap-2 text-[15px]"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />{d}</li>)}
            </ul>
          </div>
        </div>
        {sent ? (
          <div role="status" className={`${card} flex flex-col justify-center gap-2 bg-emerald-50`}>
            <p className="text-xl font-bold text-emerald-900">Thank you! We will call you soon.</p>
            <p className="text-stone-700">{slot ? `Your school visit request: ${slot}. ` : ""}On your real website, this enquiry goes straight to the school&apos;s enquiry inbox and WhatsApp.</p>
            <button type="button" onClick={() => { setSent(false); setSlot(""); }} className="mt-2 w-fit text-sm font-semibold text-emerald-900 underline">Send another</button>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className={`${card} flex flex-col gap-4`} aria-label="Admission enquiry">
            <h3 className="text-lg font-bold">{t("Admission enquiry", "एडमिशन पूछताछ")}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label htmlFor="sp-parent" className="mb-1 block text-sm font-semibold">Parent&apos;s name</label><input id="sp-parent" required className={field} /></div>
              <div><label htmlFor="sp-phone" className="mb-1 block text-sm font-semibold">Mobile number</label><input id="sp-phone" type="tel" required inputMode="numeric" className={field} /></div>
              <div><label htmlFor="sp-child" className="mb-1 block text-sm font-semibold">Child&apos;s name</label><input id="sp-child" required className={field} /></div>
              <div><label htmlFor="sp-class" className="mb-1 block text-sm font-semibold">Class</label>
                <select id="sp-class" required defaultValue="" className={field}><option value="" disabled>Choose</option>{school.programs.map((p) => <option key={p.name}>{p.name}</option>)}</select></div>
            </div>
            <fieldset>
              <legend className="mb-2 text-sm font-semibold">{t("Book a school visit (optional)", "स्कूल देखने का समय चुनें")}</legend>
              <div className="flex flex-wrap gap-2">
                {school.admissions.visitSlots.map((s) => (
                  <label key={s} className="cursor-pointer">
                    <input type="radio" name="sp-slot" value={s} checked={slot === s} onChange={() => setSlot(s)} className="peer sr-only" />
                    <span className="inline-flex min-h-[44px] items-center rounded-full border border-orange-300 px-4 text-sm font-medium peer-checked:border-orange-700 peer-checked:bg-orange-700 peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-orange-700">{s}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="submit" className={`${btn} w-full sm:w-fit`}>{t("Send enquiry", "पूछताछ भेजें")}</button>
          </form>
        )}
      </div>
    </section>
  );
}

function Fees({ school, t, label }) {
  return (
    <section id="fees" className="scroll-mt-20 py-12">
      <div className={`${wrap} flex flex-col gap-6`}>
        <h2 className={h2}>{label("fees")}</h2>
        <div className="overflow-x-auto rounded-2xl border border-orange-100 bg-white" role="region" aria-label="Fee structure table" tabIndex={0}>
          <table className="w-full min-w-[320px] text-left text-[15px]">
            <caption className="sr-only">Fee structure 2027–28</caption>
            <thead className="bg-orange-50 text-orange-900"><tr><th scope="col" className="p-3">Class</th><th scope="col" className="p-3">Admission (one time)</th><th scope="col" className="p-3">Monthly</th></tr></thead>
            <tbody className="divide-y divide-orange-100">
              {school.feeTable.map((f) => <tr key={f.program}><th scope="row" className="p-3 font-semibold">{f.program}</th><td className="p-3">{f.admission}</td><td className="p-3">{f.monthly}</td></tr>)}
            </tbody>
          </table>
        </div>
        <div className={`${card} flex flex-col items-start gap-3 bg-emerald-50 sm:flex-row sm:items-center sm:justify-between`}>
          <p className="text-[15px] text-stone-800"><strong>{t("Pay fees online", "ऑनलाइन फीस भरें")}:</strong> UPI, cards or net banking. Receipt on WhatsApp instantly.</p>
          <a href="/schools#fee-payments" target="_top" className={btnGreen}>{t("Pay fees online", "ऑनलाइन फीस भरें")}</a>
        </div>
      </div>
    </section>
  );
}

function Contact({ school, t, label, note }) {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="scroll-mt-20 bg-white py-12">
      <div className={`${wrap} grid gap-8 lg:grid-cols-2`}>
        <div className="flex flex-col gap-4">
          <h2 className={h2}>{label("contact")}</h2>
          <ul className="flex flex-col gap-3 text-[15px]">
            <li className="flex gap-3"><Icon name="pin" className="h-5 w-5 shrink-0 text-orange-800" />{school.address}</li>
            <li className="flex gap-3"><Icon name="phone" className="h-5 w-5 shrink-0 text-orange-800" />{school.phone}</li>
            <li className="flex gap-3"><Icon name="chat" className="h-5 w-5 shrink-0 text-orange-800" />{school.email}</li>
            <li className="flex gap-3"><Icon name="clock" className="h-5 w-5 shrink-0 text-orange-800" />{school.hours}. {school.officeHours}</li>
          </ul>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => note("Sample: on your website, this calls the school.")} className={btn}><Icon name="phone" className="h-5 w-5" />{t("Call", "कॉल करें")}</button>
            <button type="button" onClick={() => note("Sample: on your website, this opens a WhatsApp chat with the school.")} className={btnGreen}><WhatsAppIcon />WhatsApp</button>
          </div>
          {school.mapEmbedUrl ? (
            <iframe title={`Map to ${school.name}`} src={school.mapEmbedUrl} loading="lazy" className="aspect-video w-full rounded-2xl border-0" referrerPolicy="no-referrer-when-downgrade" />
          ) : (
            <a href={school.mapLink} target="_blank" rel="noopener noreferrer" className="relative block overflow-hidden rounded-2xl border border-orange-100">
              <svg viewBox="0 0 320 150" className="w-full bg-emerald-50" aria-hidden="true">
                <path d="M0 40h320M0 100h320M80 0v150M210 0v150" stroke="#fff" strokeWidth="12" />
                <path d="M0 70 Q160 40 320 120" stroke="#fde68a" strokeWidth="8" fill="none" />
                <circle cx="160" cy="62" r="12" fill="#c2410c" /><circle cx="160" cy="62" r="4" fill="#fff" />
              </svg>
              <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-orange-900 shadow">Open in Google Maps ↗</span>
            </a>
          )}
        </div>
        {sent ? (
          <p role="status" className={`${card} self-start bg-emerald-50 font-semibold text-emerald-900`}>Thank you! On your real website, this message reaches the school office right away.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className={`${card} flex flex-col gap-3 self-start`} aria-label="Contact the school">
            <h3 className="text-lg font-bold">{t("Send us a message", "हमें संदेश भेजें")}</h3>
            <div><label htmlFor="sc-name" className="mb-1 block text-sm font-semibold">Your name</label><input id="sc-name" required className={field} /></div>
            <div><label htmlFor="sc-phone" className="mb-1 block text-sm font-semibold">Mobile number</label><input id="sc-phone" type="tel" inputMode="numeric" required className={field} /></div>
            <div><label htmlFor="sc-msg" className="mb-1 block text-sm font-semibold">Message</label><textarea id="sc-msg" rows={3} required className={field} /></div>
            <button type="submit" className={`${btn} w-full sm:w-fit`}>{t("Send", "भेजें")}</button>
          </form>
        )}
      </div>
    </section>
  );
}
