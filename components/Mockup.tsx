"use client";

import { motion } from "motion/react";
import type { Project } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

function Bar({ w, h = 6, c = "rgba(243,239,231,0.18)", className = "" }: { w: string; h?: number; c?: string; className?: string }) {
  return <div className={`rounded-full ${className}`} style={{ width: w, height: h, background: c }} />;
}

function Frame({ url, children, accent }: { url: string; children: React.ReactNode; accent: string }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl bg-[#0e0e10] shadow-2xl ring-1 ring-white/10">
      <div className="flex items-center gap-2 border-b border-white/5 px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <div className="mx-auto flex items-center gap-1.5 rounded-md bg-white/5 px-3 py-1 font-mono text-[10px] text-cream/50">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
          {url}
        </div>
      </div>
      <div className="relative flex-1 overflow-hidden p-4 md:p-6">{children}</div>
    </div>
  );
}

function Nav({ name, accent }: { name: string; accent: string }) {
  return (
    <div className="mb-5 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="h-4 w-4 rounded-md" style={{ background: accent }} />
        <span className="text-[11px] font-semibold text-cream/90">{name}</span>
      </div>
      <div className="hidden gap-3 sm:flex">
        <Bar w="28px" h={4} />
        <Bar w="28px" h={4} />
        <Bar w="28px" h={4} />
      </div>
      <span className="rounded-full px-2.5 py-1 text-[9px] font-semibold text-ink" style={{ background: accent }}>
        Get started
      </span>
    </div>
  );
}

const Paw = ({ c }: { c: string }) => (
  <svg viewBox="0 0 64 64" className="h-full w-full" fill={c}>
    <ellipse cx="32" cy="42" rx="13" ry="11" />
    <circle cx="16" cy="26" r="6" />
    <circle cx="26" cy="16" r="6" />
    <circle cx="38" cy="16" r="6" />
    <circle cx="48" cy="26" r="6" />
  </svg>
);

function Vet({ a }: { a: string }) {
  return (
    <Frame url="vetpro.app" accent={a}>
      <Nav name="VetPro" accent={a} />
      <div className="grid grid-cols-5 gap-4">
        <div className="col-span-3 space-y-2.5 pt-2">
          <span className="inline-block rounded-full px-2 py-0.5 text-[9px]" style={{ background: `${a}22`, color: a }}>
            Trusted pet care
          </span>
          <Bar w="92%" h={14} c="rgba(243,239,231,0.85)" />
          <Bar w="70%" h={14} c="rgba(243,239,231,0.85)" />
          <Bar w="80%" h={5} />
          <Bar w="60%" h={5} />
          <div className="flex gap-2 pt-2">
            <span className="h-6 w-20 rounded-full" style={{ background: a }} />
            <span className="h-6 w-16 rounded-full ring-1 ring-white/20" />
          </div>
        </div>
        <motion.div
          initial={{ scale: 0.8, rotate: -8 }}
          whileInView={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease }}
          className="col-span-2 flex aspect-square items-center justify-center rounded-[40%] p-6"
          style={{ background: `${a}22` }}
        >
          <Paw c={a} />
        </motion.div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {["Checkups", "Vaccines", "Grooming"].map((t, i) => (
          <motion.div
            key={t}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.2 + i * 0.1 }}
            className="rounded-lg bg-white/[0.04] p-3 ring-1 ring-white/5"
          >
            <span className="mb-2 block h-5 w-5 rounded-md" style={{ background: `${a}55` }} />
            <p className="text-[10px] text-cream/80">{t}</p>
            <Bar w="70%" h={4} className="mt-1.5" />
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}

function Health({ a }: { a: string }) {
  const bars = [40, 65, 50, 85, 60, 95, 75];
  return (
    <div className="relative h-full w-full">
      <Frame url="hakeemna360.com/dashboard" accent={a}>
        <div className="flex h-full gap-4">
          <div className="hidden w-10 flex-col items-center gap-3 rounded-lg bg-white/[0.03] py-3 sm:flex">
            <span className="h-5 w-5 rounded-md" style={{ background: a }} />
            {[0, 1, 2, 3].map((k) => (
              <span key={k} className="h-4 w-4 rounded bg-white/10" />
            ))}
          </div>
          <div className="flex-1">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-cream/90">Hakeemna 360</span>
              <span className="h-5 w-5 rounded-full bg-white/10" />
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {["Patients", "Visits", "Reports"].map((k, i) => (
                <div key={k} className="rounded-lg bg-white/[0.04] p-2.5 ring-1 ring-white/5">
                  <p className="text-[9px] text-cream/50">{k}</p>
                  <Bar w={`${60 + i * 12}%`} h={8} c="rgba(243,239,231,0.8)" className="mt-1.5" />
                </div>
              ))}
            </div>
            <div className="mt-3 flex h-28 items-end gap-2 rounded-lg bg-white/[0.03] p-3 md:h-36">
              {bars.map((h, i) => (
                <motion.span
                  key={i}
                  className="flex-1 rounded-t"
                  style={{ background: i === 5 ? a : `${a}40` }}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ duration: 1, ease, delay: i * 0.06 }}
                />
              ))}
            </div>
          </div>
        </div>
      </Frame>
      {/* floating social creative */}
      <motion.div
        initial={{ y: 60, rotate: 10, opacity: 0 }}
        whileInView={{ y: 0, rotate: 6, opacity: 1 }}
        transition={{ duration: 1.1, ease, delay: 0.3 }}
        className="absolute -bottom-6 -right-3 hidden w-32 rounded-2xl bg-[#0e0e10] p-2 shadow-2xl ring-1 ring-white/10 sm:block md:w-40"
      >
        <div className="aspect-[4/5] rounded-xl p-3" style={{ background: `linear-gradient(160deg, ${a}, #3b5bdb)` }}>
          <p className="text-[9px] font-semibold uppercase tracking-wider text-ink/70">Campaign</p>
          <p className="mt-1 font-serif text-lg italic leading-tight text-ink">Your health, 360°</p>
          <span className="mt-3 inline-block rounded-full bg-ink px-2 py-0.5 text-[8px] text-cream">Book now</span>
        </div>
        <div className="mt-2 flex gap-1.5 px-1">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <Bar w="50%" h={4} />
        </div>
      </motion.div>
    </div>
  );
}

function Growth({ a }: { a: string }) {
  return (
    <Frame url="numuu.com" accent={a}>
      <Nav name="Numuu" accent={a} />
      <div className="space-y-2.5">
        <Bar w="60%" h={14} c="rgba(243,239,231,0.85)" className="mx-auto" />
        <Bar w="40%" h={14} c={a} className="mx-auto" />
        <Bar w="50%" h={5} className="mx-auto" />
      </div>
      <div className="relative mt-5 h-32 rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/5 md:h-44">
        <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="g-growth" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={a} stopOpacity="0.4" />
              <stop offset="100%" stopColor={a} stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0 90 C40 85 60 70 90 72 S140 50 170 45 S230 20 300 8 L300 100 L0 100 Z"
            fill="url(#g-growth)"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          />
          <motion.path
            d="M0 90 C40 85 60 70 90 72 S140 50 170 45 S230 20 300 8"
            fill="none"
            stroke={a}
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1.6, ease }}
          />
        </svg>
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {["Learn", "Grow", "Track"].map((t) => (
          <span key={t} className="rounded-full px-3 py-1 text-[9px] text-cream/70 ring-1 ring-white/10">
            {t}
          </span>
        ))}
      </div>
    </Frame>
  );
}

function Corporate({ a }: { a: string }) {
  return (
    <Frame url="nabatalmashreq.com" accent={a}>
      <Nav name="Nab'at Al-Mashreq" accent={a} />
      <div className="relative">
        <motion.div
          className="absolute -right-6 -top-6 h-32 w-32 rounded-full blur-2xl"
          style={{ background: a }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <div className="relative max-w-[80%] space-y-2">
          <Bar w="100%" h={16} c="rgba(243,239,231,0.85)" />
          <Bar w="65%" h={16} c={a} />
        </div>
        <Bar w="55%" h={5} className="mt-3" />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.1 * i }}
            className="rounded-lg bg-white/[0.04] p-3 ring-1 ring-white/5"
          >
            <span className="mb-3 flex h-6 w-6 items-center justify-center rounded-md text-[10px] text-ink" style={{ background: a }}>
              0{i + 1}
            </span>
            <Bar w="60%" h={6} c="rgba(243,239,231,0.7)" />
            <Bar w="80%" h={4} className="mt-1.5" />
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}

function Clinic({ a }: { a: string }) {
  const days = Array.from({ length: 21 }, (_, i) => i + 1);
  return (
    <Frame url="dr-osama-aldahamsheh" accent={a}>
      <Nav name="Dr. Osama" accent={a} />
      <div className="grid grid-cols-5 gap-4">
        <div className="col-span-2 flex flex-col items-center rounded-xl bg-white/[0.03] p-3 text-center ring-1 ring-white/5">
          <div className="relative mb-3 h-16 w-16 overflow-hidden rounded-full md:h-20 md:w-20" style={{ background: `${a}30` }}>
            <span className="absolute left-1/2 top-[22%] h-[38%] w-[38%] -translate-x-1/2 rounded-full" style={{ background: a }} />
            <span className="absolute -bottom-[20%] left-1/2 h-[55%] w-[80%] -translate-x-1/2 rounded-full" style={{ background: a }} />
          </div>
          <Bar w="80%" h={8} c="rgba(243,239,231,0.85)" />
          <Bar w="60%" h={4} className="mt-2" />
        </div>
        <div className="col-span-3 rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-semibold text-cream/80">Book a visit</span>
            <span className="text-[9px] text-cream/40">‹ ›</span>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.map((d) => (
              <motion.span
                key={d}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: d * 0.02 }}
                className="flex aspect-square items-center justify-center rounded text-[8px]"
                style={
                  d === 12
                    ? { background: a, color: "#0b0b0c", fontWeight: 700 }
                    : { background: "rgba(255,255,255,0.04)", color: "rgba(243,239,231,0.6)" }
                }
              >
                {d}
              </motion.span>
            ))}
          </div>
          <span className="mt-3 block rounded-full py-1.5 text-center text-[9px] font-semibold text-ink" style={{ background: a }}>
            Confirm appointment
          </span>
        </div>
      </div>
    </Frame>
  );
}

export default function Mockup({ project }: { project: Project }) {
  const a = project.accent;
  switch (project.visual) {
    case "vet":
      return <Vet a={a} />;
    case "health":
      return <Health a={a} />;
    case "growth":
      return <Growth a={a} />;
    case "corporate":
      return <Corporate a={a} />;
    case "clinic":
      return <Clinic a={a} />;
  }
}
