import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import HeroVisual from "@/components/HeroVisual";
import Reveal from "@/components/Reveal";
import DemoWatch from "@/components/DemoWatch";
import { faqSchema, JsonLd } from "@/lib/seo";
import { email, phone, phoneHref, serviceGroups, stack, demos, commitments, steps, faqs } from "@/lib/content";

const wrap = "mx-auto w-full max-w-6xl px-6";
const btn = "inline-flex min-h-[44px] items-center rounded-lg bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark";
const btn2 = "inline-flex min-h-[44px] items-center rounded-lg border border-slate-400 px-6 py-3 font-semibold transition hover:bg-line";
const card = "lift flex h-full flex-col gap-2 rounded-xl border border-line bg-white p-6";
// The homepage shows the featured demos; the rest open with "See more demos".
const featured = demos.filter((d) => d.featured);
const more = demos.filter((d) => !d.featured);

function DemoCard({ d }) {
  return (
    <div className={card}>
      <DemoWatch demo={d} />
      <p className="mt-2 text-sm font-semibold text-brand">{d.tag}</p>
      <h3 className="text-lg font-semibold">{d.title}</h3>
      <p className="text-[15px] leading-relaxed text-ink"><span className="font-semibold">The problem: </span>{d.problem}</p>
      <p className="leading-relaxed text-muted">{d.text}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <SiteHeader />
      <main>
        <section className="py-20 md:py-24">
          <div className={`${wrap} flex flex-wrap items-center gap-12`}>
            <div className="flex min-w-[300px] flex-1 basis-[480px] flex-col gap-6">
              <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl">
                Software, automation and AI built for operations-heavy businesses
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-muted">
                We build the web apps, integrations and dashboards your team runs on, then add automation, AI and optimization where they save the most time. Start with a free mini-test on your own data.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="/contact" className={btn}>Book a free 30-min call</a>
                <a href="#services" className={btn2}>See what we build</a>
              </div>
            
            </div>
            <div className="flex-1 basis-[340px] rounded-2xl bg-night p-8">
              <HeroVisual />
            </div>
          </div>
        </section>

        <section className="overflow-hidden border-y border-line bg-white py-5" aria-label="Technologies we use">
          <div className="marquee">
            {[...stack, ...stack].map((s, i) => (
              <span key={i} className="mx-6 whitespace-nowrap text-[15px] font-medium text-slate-600" aria-hidden={i >= stack.length}>{s}</span>
            ))}
          </div>
        </section>

        <section id="services" className="py-20">
          <div className={`${wrap} flex flex-col gap-10`}>
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight">What we build</h2>
              <p className="mt-3 max-w-2xl text-lg text-muted">Solid software first, with automation, AI and optimization added where they pay off.</p>
            </Reveal>
            <div className="grid gap-5 lg:grid-cols-3">
              {serviceGroups.map((g, i) => (
                <Reveal key={g.id} delay={i * 90}>
                  <div id={g.id} className={`${card} scroll-mt-24 gap-3`}>
                    <h3 className="text-xl font-semibold">{g.title}</h3>
                    <p className="leading-relaxed text-muted">{g.text}</p>
                    <ul className="mt-1 flex flex-col gap-2">
                      {g.items.map((s) => (
                        <li key={s.title} className="flex gap-2.5 text-[15px]">
                          <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-teal" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M4 10l4 4 8-8" /></svg>
                          {s.title}
                        </li>))}
                    </ul>
                  </div>
                </Reveal>))}
            </div>
          </div>
        </section>

        <section id="demos" className="border-y border-line bg-white py-16">
          <div className={`${wrap} flex flex-col gap-8`}>
            <Reveal><h2 className="text-3xl font-bold tracking-tight">See it working</h2>
              <p className="mt-3 max-w-xl text-lg text-muted">Common problems and the kind of tool we build for each. Press play to watch a short walkthrough with sample data.</p></Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((d, i) => <Reveal key={d.title} delay={(i % 3) * 90}><DemoCard d={d} /></Reveal>)}
            </div>
            {more.length > 0 && (
              <details className="group">
                <summary className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-400 px-5 font-semibold transition hover:bg-line">
                  <span className="group-open:hidden">See {more.length} more demos</span><span className="hidden group-open:inline">Show fewer demos</span>
                  <svg className="chev h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 8l5 5 5-5" /></svg>
                </summary>
                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {more.map((d) => <DemoCard key={d.title} d={d} />)}
                </div>
              </details>
            )}
          </div>
        </section>

        <section id="commitments" className="bg-night py-20">
          <div className={`${wrap} flex flex-col gap-8`}>
            <Reveal><h2 className="text-3xl font-bold tracking-tight text-white">Our commitments to you</h2>
              <p className="mt-3 max-w-2xl text-lg text-slate-300">We are a new team, so we do not ask for blind trust. We reduce your risk at every step and let you check our work.</p></Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {commitments.map((c, i) => (
                <Reveal key={c.title} delay={(i % 3) * 90}>
                  <div className="lift flex h-full flex-col gap-2 rounded-xl border border-night-line bg-night-card p-6">
                    <h3 className="text-lg font-semibold text-white">{c.title}</h3>
                    <p className="leading-relaxed text-slate-300">{c.text}</p>
                  </div>
                </Reveal>))}
            </div>
          </div>
        </section>

        <section id="process" className="bg-white py-16">
          <div className={`${wrap} flex flex-col gap-8`}>
            <Reveal><h2 className="text-3xl font-bold tracking-tight">How working with us goes</h2>
              <p className="mt-3 text-lg text-muted">Five steps, with a fixed price agreed before any build starts.</p></Reveal>
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((s, i) => (
                <Reveal key={s.title} delay={i * 110}>
                  <li className="flex flex-col gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal text-[15px] font-bold text-night">{i + 1}</span>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="leading-relaxed text-muted">{s.text}</p>
                  </li>
                </Reveal>))}
            </ol>
          </div>
        </section>

        <section id="faq" className="border-t border-line bg-white py-16">
          <div className={`${wrap} flex max-w-3xl flex-col gap-8`}>
            <Reveal><h2 className="text-3xl font-bold tracking-tight">Questions business owners ask</h2></Reveal>
            <Reveal className="divide-y divide-line rounded-xl border border-line">
              {faqs.map((f) => (
                <details key={f.q} className="group p-5">
                  <summary className="flex items-center justify-between gap-4 text-lg font-semibold">
                    {f.q}
                    <svg className="chev h-5 w-5 shrink-0 text-muted" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 8l5 5 5-5" /></svg>
                  </summary>
                  <p className="faq-a mt-3 leading-relaxed text-muted">{f.a}</p>
                </details>))}
            </Reveal>
          </div>
        </section>

        <section id="contact" className="py-20">
          <Reveal className="mx-auto flex w-full max-w-3xl flex-col items-center gap-5 px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tight">Tell us where your team loses time or leads</h2>
            <p className="text-lg leading-relaxed text-muted">Book a free 30-minute call. We will tell you honestly whether software, AI or neither is the right fit, and what it would take.</p>
            <a href="/contact" className={btn}>Pick a date and time</a>
            <p className="text-sm text-muted"><a href={`mailto:${email}`} className="font-medium text-ink underline-offset-2 hover:underline">{email}</a> &middot; <a href={phoneHref} className="font-medium text-ink underline-offset-2 hover:underline">{phone}</a></p>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
