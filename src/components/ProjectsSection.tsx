"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  X,
} from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

const ACCENT_MAP = {
  cyan: {
    badge: "text-[#00E5FF] border-[#00E5FF]/35 bg-[#00E5FF]/10",
    borderHover: "hover:border-[#00E5FF]/50",
    dot: "bg-[#00E5FF]",
    text: "text-[#00E5FF]",
  },
  amber: {
    badge: "text-[#FFB020] border-[#FFB020]/35 bg-[#FFB020]/10",
    borderHover: "hover:border-[#FFB020]/50",
    dot: "bg-[#FFB020]",
    text: "text-[#FFB020]",
  },
  emerald: {
    badge: "text-[#00F5A0] border-[#00F5A0]/35 bg-[#00F5A0]/10",
    borderHover: "hover:border-[#00F5A0]/50",
    dot: "bg-[#00F5A0]",
    text: "text-[#00F5A0]",
  },
} as const;

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00E5FF]">
              <Layers className="h-3.5 w-3.5" />
              <span>Engineered Systems Index</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm text-slate-400 sm:text-base">
              Click any module to inspect its system architecture, hardware specifications, and
              engineering highlights. Replace template entries anytime inside{" "}
              <code className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-xs text-slate-200">
                src/data/portfolio.ts
              </code>
              .
            </p>
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    active ? "text-[#05080F]" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#00E5FF] shadow-[0_0_20px_-4px_rgba(0,229,255,0.7)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const accent = ACCENT_MAP[project.accent];
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.36, delay: idx * 0.04 }}
                  onClick={() => setSelected(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(project);
                    }
                  }}
                  className={`group hud-panel hud-panel-hover flex cursor-pointer flex-col overflow-hidden rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] ${accent.borderHover}`}
                >
                  {/* Project studio render */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-800/80 bg-[#060B15]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080D18] via-transparent to-transparent opacity-80"
                    />
                    <div className="absolute left-3 top-3 flex items-center gap-2">
                      <span className="rounded-md border border-slate-700/80 bg-[#05080F]/85 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-slate-200 backdrop-blur-md">
                        {project.code}
                      </span>
                      {project.isFlagshipWorkspace && (
                        <span className="rounded-md border border-[#00F5A0]/40 bg-[#00F5A0]/15 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#00F5A0] backdrop-blur-md">
                          FLAGSHIP BUILD
                        </span>
                      )}
                    </div>
                    <span
                      className={`absolute right-3 top-3 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur-md ${accent.badge}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                      <span className={accent.text}>{project.category}</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white transition-colors group-hover:text-[#00E5FF]">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-800 bg-[#060B15]/80 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="rounded-md border border-slate-800/60 px-2 py-0.5 font-mono text-[10px] text-slate-500">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-slate-800/70 pt-4 text-xs font-medium text-slate-300 transition-colors group-hover:text-white">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em]">
                        Inspect Architecture
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#020408]/82 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#070C17] shadow-[0_30px_90px_-20px_rgba(0,229,255,0.28)]"
            >
              {/* Modal hero image */}
              <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-slate-800 bg-[#05080F] sm:aspect-[16/7]">
                <Image
                  src={selected.image}
                  alt={selected.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070C17] via-[#070C17]/35 to-transparent" />

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-600/70 bg-[#05080F]/80 text-slate-200 backdrop-blur-md transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-7 sm:right-7">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                    <span className="text-[#00E5FF]">{selected.code}</span>
                    <span className="text-slate-500">·</span>
                    <span className="text-slate-300">{selected.category}</span>
                    <span className="text-slate-500">·</span>
                    <span className="text-slate-300">{selected.year}</span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl"
                  >
                    {selected.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">{selected.subtitle}</p>
                </div>
              </div>

              {/* Modal body */}
              <div className="space-y-7 p-5 sm:p-7">
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selected.description}
                </p>

                {/* Key specs grid */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {selected.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-lg border border-slate-800 bg-[#0B1221] p-3"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">
                        {spec.label}
                      </div>
                      <div className="mt-1 font-display text-sm font-semibold text-white">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* System architecture block pipeline */}
                <div>
                  <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#00E5FF]">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>Signal & System Architecture</span>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-4">
                    {selected.architecture.map((stage, i) => (
                      <div
                        key={stage.label}
                        className="relative flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0A111F] p-3.5"
                      >
                        <div>
                          <div className="font-mono text-[10px] text-[#00E5FF]">
                            STAGE 0{i + 1}
                          </div>
                          <div className="mt-1 font-display text-sm font-semibold text-white">
                            {stage.label}
                          </div>
                          <div className="mt-1 text-xs leading-snug text-slate-400">
                            {stage.detail}
                          </div>
                        </div>
                        {i < selected.architecture.length - 1 && (
                          <ArrowRight className="absolute -right-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-[#00E5FF]/60 sm:block" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Engineering highlights */}
                <div>
                  <div className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
                    Engineering Highlights
                  </div>
                  <ul className="space-y-2">
                    {selected.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00F5A0]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack tags + actions */}
                <div className="flex flex-col justify-between gap-4 border-t border-slate-800 pt-5 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-800 bg-[#0A111F] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    {selected.githubUrl && (
                      <a
                        href={selected.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0A111F] px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-slate-200 transition-colors hover:border-[#00E5FF]/60 hover:text-[#00E5FF]"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Repo Link</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      className="inline-flex items-center rounded-lg bg-[#00E5FF] px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#05080F] transition-colors hover:bg-[#5DF0FF]"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
