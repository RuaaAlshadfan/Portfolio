"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { RevealWords, SectionLabel } from "./Text";
import { services, tools } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

const icons = [
  // UI/UX
  <path key="a" d="M4 5h16v11H4zM8 20h8M12 16v4" />,
  // Brand
  <path key="b" d="M12 3l2.6 5.6L20 9.5l-4 4 1 5.5-5-2.7-5 2.7 1-5.5-4-4 5.4-.9z" />,
  // Social
  <path key="c" d="M4 4h16v16H4zM4 15l5-5 4 4 3-3 4 4" />,
  // AI
  <path key="d" d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2M12 9a3 3 0 100 6 3 3 0 000-6z" />,
  // QA
  <path key="e" d="M9 12l2 2 4-4M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" />,
  // Training
  <path key="f" d="M16 20v-2a4 4 0 00-8 0v2M12 11a3 3 0 100-6 3 3 0 000 6zM20 20v-1.5a3 3 0 00-2.5-3M17 5a3 3 0 010 6" />,
];

function SpotlightCard({ s, i, className }: { s: (typeof services)[number]; i: number; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const glow = useMotionTemplate`radial-gradient(380px circle at ${mx}px ${my}px, rgba(255,107,61,0.18), transparent 70%)`;
  const border = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, rgba(255,107,61,0.9), transparent 70%)`;
  const rotateX = useTransform(rx, (v) => `${v}deg`);
  const rotateY = useTransform(ry, (v) => `${v}deg`);

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x);
    my.set(y);
    if (e.pointerType === "mouse") {
      ry.set(((x / r.width) - 0.5) * 8);
      rx.set(-((y / r.height) - 0.5) * 8);
    }
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease, delay: (i % 3) * 0.1 }}
      className={className}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY }}
        className="group relative h-full rounded-3xl bg-line p-px"
      >
        {/* glowing border */}
        <motion.div
          className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: border }}
        />
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[23px] bg-ink-2 p-7 md:p-9">
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: glow }}
          />
          <div className="relative flex items-start justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink-3 ring-1 ring-line transition-colors duration-500 group-hover:bg-accent group-hover:text-ink">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                {icons[i]}
              </svg>
            </span>
            <span className="font-mono text-xs text-mute">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <div className="relative mt-12">
            <h3 className="text-2xl font-medium tracking-tight md:text-3xl">{s.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/60">{s.body}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {s.items.map((t) => (
                <span key={t} className="rounded-full bg-ink-3 px-3 py-1 text-xs text-cream/70 ring-1 ring-line">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Toolkit() {
  const box = useRef<HTMLDivElement>(null);
  const rotations = [-6, 4, -3, 8, -8, 3, 6, -4, 2, -7, 5, -2];
  return (
    <div className="mt-24 md:mt-32">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h3 className="text-4xl font-medium tracking-tighter md:text-6xl">
          <RevealWords text="My toolkit" />
        </h3>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">↳ Go ahead, drag them around</p>
      </div>
      <div
        ref={box}
        className="bg-grid relative flex min-h-[340px] flex-wrap content-center items-center justify-center gap-4 overflow-hidden rounded-3xl bg-ink-2 p-8 ring-1 ring-line md:min-h-[420px] md:gap-6 md:p-14"
      >
        {tools.map((t, i) => (
          <motion.div
            key={t}
            drag
            dragConstraints={box}
            dragElastic={0.2}
            dragTransition={{ bounceStiffness: 300, bounceDamping: 15 }}
            whileHover={{ scale: 1.08 }}
            whileDrag={{ scale: 1.15, zIndex: 10, rotate: 0 }}
            initial={{ opacity: 0, y: -80, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: rotations[i % rotations.length] }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 14, delay: i * 0.05 }}
            data-cursor="hover"
            className={`cursor-grab select-none rounded-full px-6 py-3 text-lg font-medium shadow-xl active:cursor-grabbing md:px-8 md:py-4 md:text-2xl ${
              i % 4 === 0
                ? "bg-accent text-ink"
                : i % 4 === 1
                  ? "bg-cream text-ink"
                  : i % 4 === 2
                    ? "bg-ink-3 text-cream ring-1 ring-line"
                    : "font-serif italic text-cream ring-1 ring-cream/40"
            }`}
          >
            {t}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  const spans = [
    "md:col-span-7",
    "md:col-span-5",
    "md:col-span-4",
    "md:col-span-4",
    "md:col-span-4",
    "md:col-span-12",
  ];
  return (
    <section id="services" className="relative px-5 py-24 md:px-10 md:py-40">
      <SectionLabel index="04" label="Services & Skills" />
      <div className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
        <h2 className="text-[13vw] font-medium leading-[0.9] tracking-tighter md:text-[8vw]">
          <RevealWords text="What I" className="block" />
          <RevealWords text="bring" delay={0.1} className="block font-serif font-normal italic text-accent" />
        </h2>
        <p className="max-w-sm text-cream/60">
          Design craft first — backed by testing discipline, a technical foundation in HTML, CSS &amp;
          JavaScript, and the people skills to train and lead.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-12 md:gap-5">
        {services.map((s, i) => (
          <SpotlightCard key={s.title} s={s} i={i} className={`min-h-[280px] ${spans[i]}`} />
        ))}
      </div>

      <Toolkit />
    </section>
  );
}
