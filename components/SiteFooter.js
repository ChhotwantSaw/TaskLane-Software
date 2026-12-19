import { brand } from "@/lib/content";
import Logo from "@/components/Logo";

export default function SiteFooter() {
  return (
    <footer className="bg-night py-8 text-sm text-slate-300">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-3 px-6">
        <span className="inline-flex items-center gap-2"><Logo className="h-5 w-5" />© {new Date().getFullYear()} {brand}</span><span className="flex flex-wrap gap-x-4"><span>Software, automation, AI and optimization</span><span>Gurugram, India</span><a href="/privacy" className="underline-offset-2 hover:underline">Privacy notice</a></span>
      </div>
    </footer>
  );
}
