"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Pause, Play, RotateCcw, Waves } from "lucide-react";

type SignalMode = "balanced" | "phase-drop" | "harmonic";

const MODES: { id: SignalMode; label: string; desc: string }[] = [
  { id: "balanced", label: "Balanced 3-Φ", desc: "Clean 120° phase symmetry" },
  { id: "phase-drop", label: "Phase B Sag", desc: "Simulated single-phase voltage dip" },
  { id: "harmonic", label: "3rd Harmonic", desc: "Non-linear load distortion (18%)" },
];

export default function SignalLab() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [frequency, setFrequency] = useState(50);
  const [loadPct, setLoadPct] = useState(72);
  const [mode, setMode] = useState<SignalMode>("balanced");
  const [paused, setPaused] = useState(false);

  const phaseRef = useRef(0);

  const metrics = useMemo(() => {
    const nominalV = 415;
    const baseCurrent = (loadPct / 100) * 18.5;
    const iR = baseCurrent;
    const iY = mode === "harmonic" ? baseCurrent * 1.04 : baseCurrent;
    const iB =
      mode === "phase-drop"
        ? baseCurrent * 0.42
        : mode === "harmonic"
          ? baseCurrent * 0.98
          : baseCurrent;
    const vLL =
      mode === "phase-drop"
        ? nominalV * 0.84
        : mode === "harmonic"
          ? nominalV * 0.97
          : nominalV;
    const pf =
      mode === "balanced"
        ? 0.96
        : mode === "phase-drop"
          ? 0.78
          : 0.86;
    const thd =
      mode === "balanced"
        ? 1.8
        : mode === "phase-drop"
          ? 6.4
          : 18.2;
    const status =
      mode === "balanced"
        ? { label: "NOMINAL", color: "text-[#00F5A0] border-[#00F5A0]/35 bg-[#00F5A0]/10" }
        : mode === "phase-drop"
          ? { label: "IMBALANCE ALERT", color: "text-[#FFB020] border-[#FFB020]/35 bg-[#FFB020]/10" }
          : { label: "HIGH THD WARNING", color: "text-[#FF6B6B] border-[#FF6B6B]/35 bg-[#FF6B6B]/10" };

    return { iR, iY, iB, vLL, pf, thd, status };
  }, [loadPct, mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const draw = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!paused) {
        phaseRef.current += dt * (frequency / 50) * 3.1;
      }

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const midY = height / 2;
      const amp = (height * 0.36) * (0.28 + (loadPct / 100) * 0.72);

      // Clear background
      ctx.fillStyle = "#060B15";
      ctx.fillRect(0, 0, width, height);

      // Subtle oscilloscope graticule
      ctx.strokeStyle = "rgba(148, 163, 184, 0.09)";
      ctx.lineWidth = 1;
      const cols = 10;
      const rows = 6;
      for (let i = 1; i < cols; i++) {
        const x = (width / cols) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let j = 1; j < rows; j++) {
        const y = (height / rows) * j;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Zero axis centerline
      ctx.strokeStyle = "rgba(0, 229, 255, 0.22)";
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      const cycles = 2.6 * (frequency / 50);
      const t = phaseRef.current;

      const phases = [
        { offset: 0, color: "#00E5FF", glow: "rgba(0, 229, 255, 0.45)", scale: 1 },
        {
          offset: (2 * Math.PI) / 3,
          color: "#FFB020",
          glow: "rgba(255, 176, 32, 0.42)",
          scale: 1,
        },
        {
          offset: (4 * Math.PI) / 3,
          color: "#00F5A0",
          glow: "rgba(0, 245, 160, 0.42)",
          scale: mode === "phase-drop" ? 0.38 : 1,
        },
      ];

      phases.forEach((ph) => {
        ctx.save();
        ctx.beginPath();
        const step = 3;
        for (let x = 0; x <= width; x += step) {
          const theta = (x / width) * Math.PI * 2 * cycles - t + ph.offset;
          let wave = Math.sin(theta) * ph.scale;
          if (mode === "harmonic") {
            wave += 0.22 * Math.sin(3 * theta) + 0.08 * Math.sin(5 * theta);
            wave *= 0.86;
          }
          const y = midY - wave * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = ph.color;
        ctx.lineWidth = 2.2;
        ctx.shadowColor = ph.glow;
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.restore();
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [frequency, loadPct, mode, paused]);

  const resetLab = () => {
    setFrequency(50);
    setLoadPct(72);
    setMode("balanced");
    setPaused(false);
  };

  return (
    <section id="signal-lab" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00E5FF]">
              <Waves className="h-3.5 w-3.5" />
              <span>Interactive Telemetry Console</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Three-Phase Signal Lab
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm text-slate-400 sm:text-base">
              Real-time browser oscilloscope simulating balanced R-Y-B line currents, phase-sag faults,
              and harmonic distortion — built right into the portfolio.
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2 self-start rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] md:self-auto ${metrics.status.color}`}
          >
            <Activity className="h-3.5 w-3.5" />
            <span>{metrics.status.label}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="hud-panel corner-ticks overflow-hidden rounded-2xl p-4 sm:p-6"
        >
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Oscilloscope Canvas */}
            <div className="flex flex-col lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-200">
                    <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
                    R-Phase (0°)
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-200">
                    <span className="h-2 w-2 rounded-full bg-[#FFB020] shadow-[0_0_8px_#FFB020]" />
                    Y-Phase (120°)
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-200">
                    <span className="h-2 w-2 rounded-full bg-[#00F5A0] shadow-[0_0_8px_#00F5A0]" />
                    B-Phase (240°)
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-[#0A101D] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-200 transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
                  >
                    {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                    <span>{paused ? "Run" : "Freeze"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetLab}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-[#0A101D] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                    aria-label="Reset signal lab"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-slate-800/90 bg-[#060B15]">
                <canvas
                  ref={canvasRef}
                  className="block h-[260px] w-full sm:h-[300px]"
                  aria-label="Three-phase AC sinusoidal waveform oscilloscope"
                />
                <div className="pointer-events-none absolute left-3 top-2.5 font-mono text-[10px] tracking-[0.14em] text-slate-500">
                  CH1–CH3 · AC COUPLED · {frequency.toFixed(1)} HZ
                </div>
              </div>

              {/* Computed live telemetry readouts */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "V (L-L RMS)", value: `${metrics.vLL.toFixed(0)} V`, color: "text-white" },
                  { label: "I_R / I_Y / I_B", value: `${metrics.iR.toFixed(1)} / ${metrics.iY.toFixed(1)} / ${metrics.iB.toFixed(1)} A`, color: "text-[#00E5FF]" },
                  { label: "POWER FACTOR", value: metrics.pf.toFixed(2), color: "text-[#00F5A0]" },
                  { label: "EST. THD", value: `${metrics.thd.toFixed(1)}%`, color: metrics.thd > 5 ? "text-[#FFB020]" : "text-white" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-slate-800/80 bg-[#060B15]/80 px-3 py-2.5"
                  >
                    <div className="font-mono text-[10px] tracking-[0.12em] text-slate-500">
                      {stat.label}
                    </div>
                    <div className={`mt-1 font-mono text-sm font-semibold tabular-nums ${stat.color}`}>
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-800/80 bg-[#060B15]/60 p-4 sm:p-5 lg:col-span-4">
              <div className="space-y-5">
                <div>
                  <div className="mb-2 flex items-center justify-between font-mono text-xs">
                    <span className="uppercase tracking-[0.12em] text-slate-300">
                      Supply Frequency
                    </span>
                    <span className="font-semibold text-[#00E5FF] tabular-nums">
                      {frequency} Hz
                    </span>
                  </div>
                  <input
                    type="range"
                    min={45}
                    max={65}
                    step={1}
                    value={frequency}
                    onChange={(e) => setFrequency(Number(e.target.value))}
                    className="signal-slider"
                    aria-label="Supply frequency in Hz"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                    <span>45 Hz</span>
                    <span>50 Hz Std</span>
                    <span>65 Hz</span>
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between font-mono text-xs">
                    <span className="uppercase tracking-[0.12em] text-slate-300">
                      Motor Load Level
                    </span>
                    <span className="font-semibold text-[#FFB020] tabular-nums">
                      {loadPct}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={100}
                    step={1}
                    value={loadPct}
                    onChange={(e) => setLoadPct(Number(e.target.value))}
                    className="signal-slider amber-thumb"
                    aria-label="Motor load level percentage"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                    <span>15% Light</span>
                    <span>Rated</span>
                    <span>100% Full</span>
                  </div>
                </div>

                <div>
                  <div className="mb-2.5 font-mono text-xs uppercase tracking-[0.12em] text-slate-300">
                    Grid Condition Simulator
                  </div>
                  <div className="flex flex-col gap-2">
                    {MODES.map((m) => {
                      const active = mode === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setMode(m.id)}
                          className={`flex flex-col items-start rounded-lg border px-3.5 py-2.5 text-left transition-all ${
                            active
                              ? "border-[#00E5FF]/60 bg-[#00E5FF]/10 text-white shadow-[0_0_20px_-10px_rgba(0,229,255,0.65)]"
                              : "border-slate-800 bg-[#0A101D]/60 text-slate-300 hover:border-slate-700 hover:text-white"
                          }`}
                        >
                          <span className="font-display text-sm font-semibold">
                            {m.label}
                          </span>
                          <span className="font-mono text-[11px] text-slate-400">
                            {m.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-3 font-mono text-[10px] leading-relaxed text-slate-500">
                Educational waveform model: illustrates symmetrical 120° phase offset,
                voltage sag imbalance, and odd-harmonic distortion profiles.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
