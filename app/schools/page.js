import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import Icon, { WhatsAppIcon } from "@/components/schools/Icon";
import HeroMock from "@/components/schools/HeroMock";
import SamplePreview from "@/components/schools/SamplePreview";
import PaymentDemo from "@/components/schools/PaymentDemo";
import FeeAdminMock from "@/components/schools/FeeAdminMock";
import SearchMock from "@/components/schools/SearchMock";
import SchoolEnquiryForm from "@/components/schools/SchoolEnquiryForm";
import { JsonLd, siteUrl } from "@/lib/seo";
import { brand, phone, phoneHref } from "@/lib/content";
import * as c from "@/lib/schools/content";
import { waLink } from "@/lib/schools/whatsapp";
import packageData from "@/lib/schools/packages.json";

const { packages } = packageData;
const url = `${siteUrl}/schools`;
const wrap = "mx-auto w-full max-w-6xl px-6";
const h2 = "text-3xl font-bold tracking-tight md:text-4xl";
const lead = "mt-3 max-w-2xl text-lg leading-relaxed text-muted";
const card = "lift flex h-full flex-col gap-2 rounded-xl border border-line bg-white p-6";
const btn = "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold transition";
const demoLink = waLink(c.whatsappNumber, c.hero.demoMessage);

export const metadata = {
  title: c.meta.title,
  description: c.meta.description,
  keywords: c.meta.keywords,
  alternates: { canonical: "/schools" },
  openGraph: { url: "/schools", title: `${c.meta.title} | ${brand}`, description: c.meta.description },
  twitter: { card: "summary_large_image", title: `${c.meta.title} | ${brand}`, description: c.meta.description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: "School and preschool websites with online fee payment",
      serviceType: "School website design and development",
      description: c.meta.description,
      url,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: [
        ...["Hazaribagh", "Ranchi", "Ramgarh"].map((name) => ({ "@type": "City", name, containedInPlace: { "@type": "State", name: "Jharkhand" } })),
        { "@type": "Country", name: "India" },
      ],
      audience: { "@type": "Audience", audienceType: "Owners and principals of play schools, preschools and K-12 schools" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "School website packages",
        itemListElement: packages.map((p) => ({
          "@type": "Offer",
          name: p.name,
          description: p.includes.join("; "),
          ...(p.startingPrice ? { priceSpecification: { "@type": "PriceSpecification", minPrice: Number(p.startingPrice.replace(/[^\d.]/g, "")), priceCurrency: "INR" } } : {}),
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Schools", item: url },
      ],
    },
  ],
};

function Heading({ id, title, text, dark }) {
  return (
    <Reveal>
      <h2 id={id} className={`${h2} ${dark ? "text-white" : ""}`}>{title}</h2>
      {text && <p className={dark ? "mt-3 max-w-2xl text-lg leading-relaxed text-slate-300" : lead}>{text}</p>}
    </Reveal>
  );
}

export default function SchoolsPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main>
        {/* 1. Hero */}
        <section className="overflow-hidden py-14 md:py-20">
          <div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]`}>
            <div className="flex flex-col gap-5">
              <nav aria-label="Breadcrumb" className="text-sm text-muted"><a href="/" className="hover:underline">Home</a> <span aria-hidden="true">›</span> Schools</nav>
              <p className="w-fit rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-950">{c.hero.eyebrow}</p>
              <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl">{c.hero.title}</h1>
              <p className="text-lg leading-relaxed text-muted">{c.hero.text}</p>
              <p className="text-lg font-semibold text-ink">{c.hero.kicker}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={demoLink} target="_blank" rel="noopener noreferrer" className={`${btn} bg-emerald-700 text-white hover:bg-emerald-800`}><WhatsAppIcon />{c.hero.cta}</a>
                <a href="#sample" className={`${btn} border border-slate-400 hover:bg-line`}>{c.hero.cta2}</a>
              </div>
            </div>
            <HeroMock />
          </div>
        </section>

        {/* 2. Problems */}
        <section aria-labelledby="problems" className="border-y border-line bg-white py-16">
          <div className={`${wrap} flex flex-col gap-8`}>
            <Heading id="problems" title="Problems schools face today" text="If any of these sound familiar, a good website and a few simple tools fix most of them." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {c.problems.map((p, i) => (
                <Reveal key={p.title} delay={(i % 3) * 90}>
                  <div className={card}>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-red-50 text-sm font-bold text-red-800">{i + 1}</span>
                    <h3 className="text-lg font-semibold">{p.title}</h3>
                    <p className="leading-relaxed text-muted">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Features */}
        <section aria-labelledby="features" className="py-16">
          <div className={`${wrap} flex flex-col gap-8`}>
            <Heading id="features" title="What we build for your school" text="Everything a modern school needs online, set up and managed for you." />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {c.features.map((f, i) => (
                <Reveal as="li" key={f.title} delay={(i % 5) * 70}>
                  <div className="flex h-full flex-col gap-2 rounded-xl border border-line bg-white p-5">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-brand"><Icon name={f.icon} /></span>
                    <h3 className="font-semibold">{f.title}</h3>
                    <p className="text-[15px] leading-relaxed text-muted">{f.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Interactive sample */}
        <section id="sample" aria-labelledby="sample-title" className="scroll-mt-20 border-y border-line bg-gradient-to-b from-amber-50 to-paper py-16">
          <div className={`${wrap} flex flex-col gap-8`}>
            <Heading id="sample-title" title={c.sample.title} text={c.sample.text} />
            <SamplePreview whatsappNumber={c.whatsappNumber} />
          </div>
        </section>

        {/* 5. Online fee payments */}
        <section id="fee-payments" aria-labelledby="pay-title" className="scroll-mt-20 py-16">
          <div className={`${wrap} flex flex-col gap-10`}>
            <Heading id="pay-title" title={c.payments.title} text={c.payments.text} />
            <div className="grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,440px)]">
              <div className="flex flex-col gap-5">
                <ul className="flex flex-col gap-4">
                  {c.payments.points.map((p) => (
                    <li key={p.title} className="flex gap-3">
                      <Icon name="check" className="mt-0.5 h-6 w-6 shrink-0 text-teal" />
                      <div><h3 className="font-semibold">{p.title}</h3><p className="mt-0.5 leading-relaxed text-muted">{p.text}</p></div>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-muted">{c.payments.note}</p>
              </div>
              <div className="flex flex-col gap-3">
                <div><h3 className="text-xl font-bold">{c.payments.tryTitle}</h3><p className="mt-1 text-muted">{c.payments.tryText}</p></div>
                <PaymentDemo />
              </div>
            </div>
            <FeeAdminMock />
          </div>
        </section>

        {/* 6. SEO, AEO, GEO */}
        <section aria-labelledby="found" className="border-y border-line bg-white py-16">
          <div className={`${wrap} flex flex-col gap-8`}>
            <Heading id="found" title={c.discovery.title} text={c.discovery.text} />
            <SearchMock />
            <div className="grid gap-5 lg:grid-cols-3">
              {c.discovery.columns.map((col, i) => (
                <Reveal key={col.title} delay={i * 90}>
                  <div className="h-full rounded-xl border border-line bg-paper p-6">
                    <h3 className="text-lg font-semibold">{col.title}</h3>
                    <ul className="mt-3 flex flex-col gap-2.5">
                      {col.points.map((p) => <li key={p} className="flex gap-2.5 leading-relaxed text-muted"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-teal" />{p}</li>)}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="rounded-xl bg-amber-50 p-4 text-[15px] text-amber-950">{c.discovery.honest}</p>
          </div>
        </section>

        {/* 7. WhatsApp + automation */}
        <section aria-labelledby="addons" className="bg-night py-16">
          <div className={`${wrap} flex flex-col gap-8`}>
            <Heading id="addons" title={c.addons.title} text={c.addons.text} dark />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {c.addons.items.map((a, i) => (
                <Reveal as="li" key={a.title} delay={i * 70}>
                  <div className="flex h-full flex-col gap-2 rounded-xl border border-night-line bg-night-card p-5">
                    <WhatsAppIcon className="h-6 w-6 text-teal" />
                    <h3 className="font-semibold text-white">{a.title}</h3>
                    <p className="text-[15px] leading-relaxed text-slate-300">{a.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
            <a href="/#automation" className="w-fit font-semibold text-teal underline-offset-4 hover:underline">See all our automation services →</a>
          </div>
        </section>

        {/* Admin features */}
        <section aria-labelledby="admin" className="py-16">
          <div className={`${wrap} flex flex-col gap-8`}>
            <Heading id="admin" title={c.admin.title} text={c.admin.text} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {c.admin.items.map((a, i) => (
                <Reveal key={a.title} delay={i * 80}><div className={card}><h3 className="text-lg font-semibold">{a.title}</h3><p className="leading-relaxed text-muted">{a.text}</p></div></Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Trust and privacy */}
        <section aria-labelledby="trust" className="border-y border-line bg-white py-16">
          <div className={`${wrap} flex flex-col gap-8`}>
            <Heading id="trust" title={c.trust.title} />
            <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {c.trust.items.map((t) => (
                <li key={t.title} className="flex gap-3">
                  <Icon name="shield" className="mt-0.5 h-6 w-6 shrink-0 text-teal" />
                  <div><h3 className="font-semibold">{t.title}</h3><p className="mt-1 leading-relaxed text-muted">{t.text}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. How it works */}
        <section aria-labelledby="how" className="py-16">
          <div className={`${wrap} flex flex-col gap-8`}>
            <Heading id="how" title={c.howItWorks.title} text={c.howItWorks.text} />
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
              {c.howItWorks.steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 90} className="flex flex-col gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal font-bold text-night">{i + 1}</span>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="leading-relaxed text-muted">{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* 10. Packages */}
        <section id="packages" aria-labelledby="pricing" className="scroll-mt-20 border-y border-line bg-white py-16">
          <div className={`${wrap} flex flex-col gap-8`}>
            <Heading id="pricing" title="Packages" text="Pick what you need today. Add more later." />
            <div className="grid gap-5 lg:grid-cols-3">
              {packages.map((p) => (
                <div key={p.id} className={`flex flex-col gap-4 rounded-2xl border p-6 ${p.highlight ? "border-brand shadow-lg shadow-brand/15 ring-1 ring-brand" : "border-line"}`}>
                  {p.highlight && <span className="w-fit rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">Most chosen</span>}
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <p>
                    {p.startingPrice
                      ? <><span className="text-sm text-muted">Starting from </span><span className="text-3xl font-bold">₹{p.startingPrice}</span> <span className="text-sm text-muted">{p.priceNote}</span></>
                      : <span className="text-lg font-semibold text-muted">Price shared on the free demo call</span>}
                  </p>
                  <ul className="flex flex-1 flex-col gap-2">
                    {p.includes.map((i) => <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-teal" />{i}</li>)}
                  </ul>
                  <a href={waLink(c.whatsappNumber, `Hi Stellar Solution, I am interested in the "${p.name}" package for my school.`)} target="_blank" rel="noopener noreferrer"
                    className={`${btn} ${p.highlight ? "bg-brand text-white hover:bg-brand-dark" : "border border-slate-400 hover:bg-line"}`}>{p.cta}</a>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted">{c.pricingNote}</p>
          </div>
        </section>

        {/* 11. FAQ */}
        <section aria-labelledby="school-faq" className="py-16">
          <div className={`${wrap} flex max-w-3xl flex-col gap-8`}>
            <Heading id="school-faq" title="Questions school owners ask" />
            <div className="divide-y divide-line rounded-xl border border-line bg-white">
              {c.faqs.map((f) => (
                <details key={f.q} className="group p-5">
                  <summary className="flex min-h-[44px] items-center justify-between gap-4 text-lg font-semibold">
                    {f.q}
                    <svg className="chev h-5 w-5 shrink-0 text-muted" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 8l5 5 5-5" /></svg>
                  </summary>
                  <p className="faq-a mt-3 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Final CTA */}
        <section id="book" aria-labelledby="book-title" className="scroll-mt-20 bg-night py-16 md:py-20">
          <div className={`${wrap} grid items-start gap-10 lg:grid-cols-[1fr_1.3fr]`}>
            <div className="flex flex-col gap-5">
              <h2 id="book-title" className={`${h2} text-white`}>{c.cta.title}</h2>
              <p className="text-lg leading-relaxed text-slate-300">{c.cta.text}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={demoLink} target="_blank" rel="noopener noreferrer" className={`${btn} bg-emerald-700 text-white hover:bg-emerald-800`}><WhatsAppIcon />{c.cta.whatsapp}</a>
                <a href={phoneHref} className={`${btn} border border-slate-500 text-white hover:bg-night-card`}><Icon name="phone" className="h-5 w-5" />{c.cta.call}: {phone}</a>
              </div>
            </div>
            <SchoolEnquiryForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
