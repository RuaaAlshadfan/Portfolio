"use client";

import { useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "motion/react";
import { RevealWords, SectionLabel } from "./Text";
import Mockup from "./Mockup";
import { profile, projects, type Project } from "@/lib/data";

const behance = profile.socials.find((s) => s.label === "Behance")!.href;

function Card({
  p,
  i,
  total,
  progress,
  range,
  targetScale,
}: {
  p: Project;
  i: number;
  total: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const visualScale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);
  const dim = useTransform(progress, range, [0, i === total - 1 ? 0 : 0.45]);

  return (
    <div ref={ref} className="sticky top-0 flex h-[100svh] items-center justify-center px-3 md:px-10">
      <motion.a
        href={p.link ?? behance}
        target="_blank"
        rel="noreferrer"
        data-cursor-label="View"
        style={{ scale, top: `calc(-4vh + ${i * 24}px)`, backgroundColor: p.color }}
        className="group relative flex h-[82svh] w-full max-w-7xl origin-top flex-col overflow-hidden rounded-[28px] ring-1 ring-white/10 md:h-[76vh] md:flex-row"
      >
        {/* text side */}
        <div className="relative z-10 flex flex-col justify-between gap-6 p-6 md:w-[42%] md:p-10">
          <div>
            <div className="mb-6 flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-cream/50">
              <span>
                {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              <span>{p.year}</span>
            </div>
            <h3 className="text-4xl font-medium leading-[0.95] tracking-tighter md:text-6xl">{p.title}</h3>
            <p className="mt-2 font-serif text-lg italic" style={{ color: p.accent }}>
              {p.client}
            </p>
            <p className="mt-5 line-clamp-4 max-w-md text-sm leading-relaxed text-cream/70 md:line-clamp-none md:text-base">
              {p.description}
            </p>
          </div>
          <div>
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-cream/80">
                  {t}
                </span>
              ))}
            </div>
            <span className="mt-6 hidden items-center gap-2 text-sm text-cream/80 md:inline-flex">
              <span className="relative">
                See it on Behance
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
              </span>
              <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
            </span>
          </div>
        </div>

        {/* visual side */}
        <div className="relative flex-1 overflow-hidden md:m-4 md:ml-0 md:rounded-[20px]" style={{ background: `${p.accent}14` }}>
          <motion.div style={{ scale: visualScale }} className="absolute inset-0 flex items-center justify-center p-5 md:p-10">
            <div className="w-full max-w-[620px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-1 group-hover:scale-[1.03]">
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt={`${p.title} design`} className="h-full w-full rounded-xl object-cover object-top shadow-2xl" />
              ) : (
                <Mockup project={p} />
              )}
            </div>
          </motion.div>
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full blur-3xl"
            style={{ background: p.accent, opacity: 0.25 }}
          />
        </div>

        {/* darken as the next card stacks on top */}
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
      </motion.a>
    </div>
  );
}

export default function Work() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end end"] });

  return (
    <section id="work" className="relative">
      <div className="px-5 pt-24 md:px-10 md:pt-32">
        <SectionLabel index="02" label="Selected Work" />
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="text-[13vw] font-medium leading-[0.9] tracking-tighter md:text-[8vw]">
            <RevealWords text="Selected" className="block" />
            <RevealWords text="work" delay={0.1} className="block font-serif font-normal italic text-accent" />
          </h2>
          <p className="max-w-sm text-cream/60">
            Interfaces, websites and campaigns designed for healthcare, tech and growing brands — from first
            wireframe to final QA pass.
          </p>
        </div>
      </div>

      <div ref={container} className="relative mt-10">
        {projects.map((p, i) => {
          const targetScale = 1 - (projects.length - i) * 0.04;
          return (
            <Card
              key={p.title}
              p={p}
              i={i}
              total={projects.length}
              progress={scrollYProgress}
              range={[i / projects.length, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
}
