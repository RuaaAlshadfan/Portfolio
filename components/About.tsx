"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "motion/react";
import { RevealWords, ScrollRevealParagraph, SectionLabel } from "./Text";
import { profile, stats } from "@/lib/data";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

function SpinningBadge() {
  const text = "UI/UX DESIGNER • VISUAL DESIGNER • AMMAN, JORDAN • ";
  return (
    <div className="relative h-40 w-40 md:h-48 md:w-48">
      <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-cream font-mono text-[13px] tracking-[0.2em]">
          <textPath href="#circle">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent font-serif text-4xl italic text-ink md:h-24 md:w-24">
        R
      </div>
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const badgeY = useTransform(scrollYProgress, [0, 1], [120, -120]);

  return (
    <section id="about" ref={ref} className="relative px-5 py-24 md:px-10 md:py-40">
      <SectionLabel index="01" label="About" />

      <div className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-9">
          <ScrollRevealParagraph
            text={profile.manifesto}
            className="text-3xl font-light leading-[1.15] tracking-tight md:text-6xl"
          />
        </div>
        <motion.div style={{ y: badgeY }} className="flex justify-start md:col-span-3 md:justify-end">
          <SpinningBadge />
        </motion.div>
      </div>

      <div className="mt-24 grid gap-12 md:mt-40 md:grid-cols-12">
        <div className="md:col-span-4">
          <RevealWords
            as="h3"
            text="Design × Security × Detail"
            className="block font-serif text-4xl italic leading-tight md:text-5xl"
          />
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-cream/70 md:col-span-6 md:col-start-7">
          <p>{profile.summary}</p>
          <p>
            Beyond pixels, I&apos;ve led ERP system training for end-users, supervised daily visual
            deliverables, and run QA &amp; UI testing to catch usability bottlenecks before users do. I
            combine Figma, Adobe and Canva with generative AI tools to move from idea to polished visual —
            fast.
          </p>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-2 border-t border-line md:mt-32 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`border-line py-8 md:py-12 ${i % 2 === 0 ? "border-r" : ""} md:border-r ${
              i === stats.length - 1 ? "md:border-r-0" : ""
            } ${i < 2 ? "border-b md:border-b-0" : ""} px-4 md:px-8 first:pl-0`}
          >
            <p className="text-6xl font-medium tracking-tighter md:text-8xl">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-mute">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
