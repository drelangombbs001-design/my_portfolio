import { ArrowUp, Zap } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04060C] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00E5FF]/35 bg-[#0A101D] text-[#00E5FF]">
            <Zap className="h-3.5 w-3.5" />
          </span>
          <div>
            <div className="font-display text-sm font-bold tracking-[0.14em] text-white">
              {PROFILE.name}
            </div>
            <div className="font-mono text-[10px] tracking-[0.14em] text-slate-500">
              {PROFILE.institution.toUpperCase()}
            </div>
          </div>
        </div>

        <div className="font-mono text-[11px] tracking-[0.08em] text-slate-500">
          © {new Date().getFullYear()} {PROFILE.displayName} · Crafted with Next.js
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0A101D] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-300 transition-colors hover:border-[#00E5FF]/45 hover:text-[#00E5FF]"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Top</span>
        </a>
      </div>
    </footer>
  );
}
