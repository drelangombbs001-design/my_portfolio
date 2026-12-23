"use client";

import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { TIMELINE } from "@/data/portfolio";

export default function JourneySection() {
  return (
    <section id="journey" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00F5A0]">
            <Compass className="h-3.5 w-3.5" />
            <span>Academic & Build Log</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineering Journey
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm text-slate-400 sm:text-base">
            Key milestones across coursework, hardware labs, and end-to-end engineering builds.
          </p>
        </motion.div>

        <div className="relative pl-7 sm:pl-10">
          {/* Glowing vertical circuit bus line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-[#00E5FF] via-[#00F5A0]/50 to-slate-800 sm:left-[15px]"
          />

          <div className="space-y-6">
            {TIMELINE.map((item, idx) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative"
              >
                {/* Circuit node dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-[#00E5FF]/60 bg-[#05080F] shadow-[0_0_12px_rgba(0,229,255,0.6)] sm:-left-[30px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF]" />
                </span>

                <div className="hud-panel hud-panel-hover rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00E5FF]">
                      {item.period}
                    </span>
                    <span className="rounded-full border border-slate-700/80 bg-[#060B15] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-slate-300">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold text-white">
                    {item.role}
                  </h3>
                  <div className="mt-0.5 font-mono text-xs text-slate-400">
                    {item.organization}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="rounded-md border border-slate-800 bg-[#060B15]/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
