"use client";

import { motion } from "framer-motion";
import { Cloud, Cpu, Wrench, Zap } from "lucide-react";
import { CAPABILITIES, type CapabilityGroup } from "@/data/portfolio";

const ICON_MAP: Record<CapabilityGroup["id"], typeof Zap> = {
  "power-control": Zap,
  "embedded-iot": Cpu,
  "pcb-hardware": Wrench,
  "cloud-software": Cloud,
};

const ACCENT_STYLES = {
  cyan: {
    iconWrap: "border-[#00E5FF]/35 bg-[#00E5FF]/10 text-[#00E5FF]",
    code: "text-[#00E5FF]",
    chipHover: "hover:border-[#00E5FF]/45 hover:text-[#00E5FF]",
  },
  amber: {
    iconWrap: "border-[#FFB020]/35 bg-[#FFB020]/10 text-[#FFB020]",
    code: "text-[#FFB020]",
    chipHover: "hover:border-[#FFB020]/45 hover:text-[#FFB020]",
  },
  emerald: {
    iconWrap: "border-[#00F5A0]/35 bg-[#00F5A0]/10 text-[#00F5A0]",
    code: "text-[#00F5A0]",
    chipHover: "hover:border-[#00F5A0]/45 hover:text-[#00F5A0]",
  },
} as const;

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-2xl"
        >
          <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00E5FF]">
            <Cpu className="h-3.5 w-3.5" />
            <span>Technical Matrix</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineering Capabilities
          </h2>
          <p className="mt-2.5 text-sm text-slate-400 sm:text-base">
            From analog front-ends and three-phase machines to cloud-native telemetry interfaces —
            a multidisciplinary toolkit built for modern electrical engineering.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {CAPABILITIES.map((group, idx) => {
            const Icon = ICON_MAP[group.id] || Zap;
            const style = ACCENT_STYLES[group.accent];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="hud-panel hud-panel-hover rounded-2xl p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style.iconWrap}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.18em] ${style.code}`}
                      >
                        {group.code}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {group.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg border border-slate-800/90 bg-[#060B15]/85 px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors ${style.chipHover}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
