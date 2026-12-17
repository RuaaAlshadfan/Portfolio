"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { RevealWords, SectionLabel } from "./Text";
import { experience } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Experience() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="relative overflow-x-clip px-5 py-24 md:px-10 md:py-40">
      <SectionLabel index="03" label="Experience" />

      <div className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <h2 className="text-[13vw] font-medium leading-[0.9] tracking-tighter md:text-[6vw]">
              <RevealWords text="Where I've" className="block" />
              <RevealWords text="been building" delay={0.1} className="block font-serif font-normal italic text-accent" />
            </h2>
            <p className="mt-6 max-w-xs text-cream/60">
              From an in-house product team to independent client work — designing, testing, training and
              leading.
            </p>
          </div>
        </div>

        <div ref={listRef} className="relative md:col-span-7 md:col-start-6">
          <div className="absolute left-[7px] top-2 h-full w-px bg-line" />
          <motion.div
            style={{ scaleY }}
            className="absolute left-[7px] top-2 h-full w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-accent"
          />

          <div className="space-y-24">
            {experience.map((job) => (
              <div key={job.role} className="relative pl-12">
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-20% 0px" }}
                  transition={{ duration: 0.6, ease }}
                  className="absolute left-0 top-2 flex h-[15px] w-[15px] items-center justify-center rounded-full bg-ink ring-1 ring-accent"
                >
                  <span className="h-[7px] w-[7px] rounded-full bg-accent" />
                </motion.span>

                <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-mute">
                  <span>{job.period}</span>
                  {/*{job.current && (
                    <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-emerald-300">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                      Now
                    </span>
                  )} */}
                </div>
                <h3 className="mt-4 text-3xl font-medium leading-tight tracking-tight md:text-5xl">
                  <RevealWords text={job.role} />
                </h3>
                <p className="mt-2 font-serif text-xl italic text-accent">
                  {job.company} <span className="text-cream/40">— {job.location}</span>
                </p>

                <ul className="mt-8 space-y-4">
                  {job.points.map((pt, k) => (
                    <motion.li
                      key={k}
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-10% 0px" }}
                      transition={{ duration: 0.7, ease, delay: k * 0.06 }}
                      className="flex gap-4 border-b border-line pb-4 text-cream/75"
                    >
                      <span className="mt-1 font-mono text-xs text-accent">{String(k + 1).padStart(2, "0")}</span>
                      <span className="leading-relaxed">{pt}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
