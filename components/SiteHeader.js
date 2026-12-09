import { brand } from "@/lib/content";
import Logo from "@/components/Logo";
import IndustriesMenu from "@/components/IndustriesMenu";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex min-h-[72px] w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6">
        <a
          href="/"
          className="group inline-flex items-center gap-2 font-[var(--font-brand)] text-xl font-bold tracking-[0.12em] text-ink sm:text-2xl"
          aria-label={`${brand} home`}
        >
          <Logo className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:rotate-12" />
          <span className="bg-gradient-to-r from-ink via-brand to-ink bg-clip-text text-transparent">STELLAR</span>
          <span className="text-sm font-medium tracking-[0.32em] text-muted">SOLUTION</span>
        </a>
        <nav className="flex flex-wrap items-center gap-x-3 text-sm text-slate-700">
          <a className="inline-flex min-h-[44px] items-center" href="/#software">Software</a>
          <a className="inline-flex min-h-[44px] items-center" href="/#automation">Automation &amp; AI</a>
          <a className="inline-flex min-h-[44px] items-center" href="/#optimization">Optimization</a>
          <IndustriesMenu />
          <a className="inline-flex min-h-[44px] items-center" href="/#demos">Demos</a>
          <a className="inline-flex min-h-[44px] items-center" href="/#commitments">Commitments</a>
          <a className="inline-flex min-h-[44px] items-center" href="/#process">Process</a>
          <a className="inline-flex min-h-[44px] items-center" href="/#faq">FAQ</a>
          <a href="/contact" className="inline-flex min-h-[44px] items-center rounded-lg bg-brand px-4 py-2.5 font-semibold text-white transition hover:bg-brand-dark">Book a free call</a>
        </nav>
      </div>
    </header>
  );
}
