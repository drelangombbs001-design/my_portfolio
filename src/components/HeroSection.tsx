"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Activity, ArrowRight, Cpu, Mail, Radio } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-20 pb-16"
    >
      {/* Subtle atmospheric glow orbs (strictly contained, soft opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] h-[520px] w-[520px] rounded-full bg-[#00E5FF]/[0.09] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[420px] w-[420px] rounded-full bg-[#00F5A0]/[0.06] blur-[130px]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left column — Identity & primary actions */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#00E5FF]/25 bg-[#00E5FF]/[0.06] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#00E5FF]"
          >
            <Cpu className="h-3.5 w-3.5" />
            <span>{PROFILE.institution}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.06 }}
            className="font-display text-[clamp(2.65rem,6.4vw,5.15rem)] font-bold leading-[0.98] tracking-[-0.03em] text-white"
          >
            <span className="block text-white">ELANGOVAN</span>
            <span className="mt-1 block bg-gradient-to-r from-[#00E5FF] via-[#6CF0FF] to-[#00F5A0] bg-clip-text text-transparent">
              .G.R
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.14 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {PROFILE.headline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 max-w-xl font-mono text-xs tracking-[0.06em] text-slate-400"
          >
            POWER ELECTRONICS · THREE-PHASE TELEMETRY · EMBEDDED IOT · AUTOMATION
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#00E5FF] px-6 py-3 font-display text-sm font-semibold tracking-wide text-[#05080F] shadow-[0_0_28px_-6px_rgba(0,229,255,0.65)] transition-all hover:bg-[#4FF0FF] hover:shadow-[0_0_34px_-4px_rgba(0,229,255,0.85)]"
            >
              <span>Explore Systems</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="#signal-lab"
              className="inline-flex items-center gap-2 rounded-lg border border-[#00E5FF]/35 bg-[#0A101D]/80 px-5 py-3 font-display text-sm font-medium text-slate-100 transition-all hover:border-[#00E5FF]/70 hover:bg-[#00E5FF]/10 hover:text-[#00E5FF]"
            >
              <Activity className="h-4 w-4 text-[#00E5FF]" />
              <span>Launch Signal Lab</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-transparent px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Contact</span>
            </a>
          </motion.div>

          {/* Compact engineering metrics */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34 }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-slate-800/80 pt-7 sm:gap-6"
          >
            {PROFILE.metrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <div className="font-display text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-300">
                  {metric.label}
                </div>
                <div className="mt-0.5 font-mono text-[10px] tracking-[0.14em] text-slate-500">
                  {metric.unit}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column — Futuristic Floating Stator Core Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative aspect-square w-full max-w-[440px]">
            {/* Outer rotating orbital reticle */}
            <div
              aria-hidden="true"
              className="animate-orbit-slow pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#00E5FF]/20"
            />
            <div
              aria-hidden="true"
              className="animate-orbit-reverse pointer-events-none absolute inset-5 rounded-full border border-slate-700/40"
            >
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00E5FF] shadow-[0_0_12px_#00E5FF]" />
              <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#FFB020] shadow-[0_0_10px_#FFB020]" />
            </div>

            {/* Subtle radial glow behind stator */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-12 rounded-full bg-gradient-to-tr from-[#00E5FF]/15 via-transparent to-[#FFB020]/10 blur-2xl"
            />

            {/* Main bespoke stator render blended cleanly into #05080F */}
            <div className="relative h-full w-full p-6 sm:p-8">
              <div className="relative h-full w-full overflow-hidden rounded-full">
                <Image
                  src="/images/hero-stator.jpg"
                  alt="Futuristic transparent glass and obsidian three-phase electric motor stator with glowing cyan windings"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 440px"
                  className="stator-mask object-cover scale-105"
                />
              </div>
            </div>

            {/* Floating micro-telemetry pills */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              className="hud-panel absolute left-0 top-10 rounded-lg px-3 py-2 shadow-lg sm:-left-3"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00F5A0] animate-signal-pulse" />
                GRID SYNC
              </div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                50.00 Hz
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5.1, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="hud-panel absolute bottom-10 right-0 rounded-lg px-3 py-2 shadow-lg sm:-right-2"
            >
              <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-slate-400">
                <Radio className="h-3 w-3 text-[#FFB020]" />
                3-Φ LINE
              </div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-[#FFB020] tabular-nums">
                415 V RMS
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
