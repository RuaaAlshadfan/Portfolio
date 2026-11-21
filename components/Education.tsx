"use client";

import { motion } from "motion/react";
import { RevealWords, SectionLabel } from "./Text";
import { education } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Education() {
  return (
    <section id="education" className="relative px-5 pb-32 pt-24 md:px-10 md:pb-48 md:pt-32">
      <SectionLabel index="05" label="Education & Certifications" />
      <h2 className="mb-14 text-[13vw] font-medium leading-[0.9] tracking-tighter md:mb-20 md:text-[8vw]">
        <RevealWords text="Always" className="block" />
        <RevealWords text="learning" delay={0.1} className="block font-serif font-normal italic text-accent" />
      </h2>

      <div className="border-b border-line">
        {education.map((e, i) => (
          <motion.div
            key={e.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease, delay: i * 0.08 }}
            data-cursor="hover"
            className="group relative grid gap-3 overflow-hidden border-t border-line px-2 py-8 md:grid-cols-12 md:items-center md:gap-6 md:px-6 md:py-12"
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-cream transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100" />
            <span className="relative font-mono text-xs uppercase tracking-[0.2em] text-mute transition-colors duration-500 group-hover:text-ink/60 md:col-span-2">
              {e.period}
            </span>
            <h3 className="relative text-2xl font-medium tracking-tight transition-all duration-500 group-hover:translate-x-3 group-hover:text-ink md:col-span-6 md:text-4xl">
              {e.title}
            </h3>
            <div className="relative transition-colors duration-500 md:col-span-4 md:text-right">
              <p className="font-serif text-xl italic text-accent">{e.org}</p>
              <p className="mt-1 text-sm text-cream/50 transition-colors duration-500 group-hover:text-ink/60">{e.note}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
