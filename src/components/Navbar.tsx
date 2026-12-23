"use client";

import { useEffect, useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#signal-lab", label: "Signal Lab" },
  { href: "#projects", label: "Systems" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-800/80 bg-[#05080F]/82 backdrop-blur-xl shadow-[0_8px_30px_-18px_rgba(0,229,255,0.28)]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded-md"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#00E5FF]/40 bg-[#0A101D] text-[#00E5FF] shadow-[0_0_20px_-6px_rgba(0,229,255,0.75)] transition-transform duration-200 group-hover:scale-105">
            <Zap className="h-4 w-4" strokeWidth={2.2} />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.14em] text-white">
              {PROFILE.initials}
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
              EEE · PORTFOLIO
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-slate-300 transition-colors hover:bg-[#00E5FF]/8 hover:text-[#00E5FF] whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-[#00F5A0]/30 bg-[#00F5A0]/8 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#00F5A0] transition-all hover:border-[#00F5A0]/60 hover:bg-[#00F5A0]/15 lg:inline-flex whitespace-nowrap"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0] animate-signal-pulse" />
            {PROFILE.availability}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0A101D]/90 text-slate-200 transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="border-b border-slate-800 bg-[#05080F]/96 px-5 pb-5 pt-3 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-transparent px-3.5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-slate-200 transition-colors hover:border-[#00E5FF]/25 hover:bg-[#00E5FF]/8 hover:text-[#00E5FF]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex items-center gap-2 border-t border-slate-800/80 pt-3 font-mono text-[11px] tracking-[0.12em] text-[#00F5A0]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0] animate-signal-pulse" />
                {PROFILE.availability}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
