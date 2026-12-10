import { brand } from "@/lib/content";
import { nav } from "@/lib/nav";
import Logo from "@/components/Logo";
import NavDropdown from "@/components/NavDropdown";
import MobileNav from "@/components/MobileNav";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
      <div className="relative mx-auto flex min-h-[72px] w-full max-w-6xl items-center justify-between gap-4 px-6">
        <a
          href="/"
          className="group inline-flex items-center gap-2 font-[var(--font-brand)] text-xl font-bold tracking-[0.12em] text-ink sm:text-2xl"
          aria-label={`${brand} home`}
        >
          <Logo className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:rotate-12" />
          <span className="bg-gradient-to-r from-ink via-brand to-ink bg-clip-text text-transparent">STELLAR</span>
          <span className="text-sm font-medium tracking-[0.32em] text-muted">SOLUTION</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-1 text-[15px] text-slate-700 lg:flex">
          {nav.map((g) =>
            g.items ? (
              <NavDropdown key={g.id} group={g} />
            ) : (
              <a key={g.href} href={g.href} className="inline-flex min-h-[44px] items-center rounded-lg px-3 transition hover:bg-slate-100 hover:text-ink">{g.label}</a>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a href="/contact" className="hidden min-h-[44px] items-center rounded-lg bg-brand px-4 py-2.5 text-[15px] font-semibold text-white transition hover:bg-brand-dark sm:inline-flex">Book a free call</a>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
