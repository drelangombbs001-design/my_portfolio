"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
  Terminal,
} from "lucide-react";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="hud-panel corner-ticks overflow-hidden rounded-2xl p-6 sm:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left info column */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5">
              <div>
                <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#00E5FF]">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Direct Transmission</span>
                </div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Let&apos;s build the next system.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                  Open to Electrical &amp; Electronics Engineering internships, embedded IoT
                  collaborations, power electronics projects, and R&amp;D opportunities.
                </p>

                <div className="mt-7 space-y-3">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#060B15]/90 p-3.5">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#00E5FF]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                          Email Channel
                        </div>
                        <div className="truncate font-mono text-xs text-slate-200 sm:text-sm">
                          {PROFILE.email}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#0A101D] px-2.5 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#00F5A0]" />
                          <span className="text-[#00F5A0]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#060B15]/90 p-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#00F5A0]/30 bg-[#00F5A0]/10 text-[#00F5A0]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                        Base Location
                      </div>
                      <div className="font-mono text-xs text-slate-200 sm:text-sm">
                        {PROFILE.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#060B15] px-4 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#060B15] px-4 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Right form column */}
            <div className="rounded-xl border border-slate-800/80 bg-[#060B15]/75 p-5 sm:p-6 lg:col-span-7">
              {submitted ? (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#00F5A0]/40 bg-[#00F5A0]/12 text-[#00F5A0] shadow-[0_0_30px_-6px_rgba(0,245,160,0.65)]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    Transmission Recorded (Demo Mode)
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-400">
                    Your message passed validation cleanly. To receive live emails, connect this
                    form to Formspree, Resend, or a Next.js API route.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-lg border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#00E5FF] transition-colors hover:bg-[#00E5FF]/20"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-lg border border-slate-800 bg-[#0A111F] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#00E5FF]/70 focus:ring-1 focus:ring-[#00E5FF]/35"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full rounded-lg border border-slate-800 bg-[#0A111F] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#00E5FF]/70 focus:ring-1 focus:ring-[#00E5FF]/35"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the internship, collaboration, or project idea..."
                      className="w-full resize-none rounded-lg border border-slate-800 bg-[#0A111F] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#00E5FF]/70 focus:ring-1 focus:ring-[#00E5FF]/35"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#FFB020]/35 bg-[#FFB020]/10 px-3 py-2 font-mono text-xs text-[#FFB020]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#00E5FF] px-5 py-3 font-display text-sm font-semibold tracking-wide text-[#05080F] shadow-[0_0_26px_-8px_rgba(0,229,255,0.75)] transition-all hover:bg-[#57F0FF]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Transmit Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
