"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useLenis } from "lenis/react";
import Magnetic from "./Magnetic";
import { FlipText, RevealWords } from "./Text";
import { profile } from "@/lib/data";

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Amman", hour: "2-digit", minute: "2-digit" }).format(new Date());
    setT(f());
    const id = setInterval(() => setT(f()), 15_000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t || "--:--"}</span>;
}

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const curve = useTransform(scrollYProgress, [0, 0.6], [120, 0]);
  const x = useTransform(scrollYProgress, [0, 1], [-120, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [-200, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [120, 90]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden bg-cream text-ink">
      {/* curved edge from the dark section above */}
      <motion.div style={{ height: curve }} className="pointer-events-none absolute inset-x-0 top-0 z-10">
        <div className="absolute bottom-0 left-[-10%] h-[1550%] w-[120%] rounded-b-[50%] bg-ink shadow-[0_40px_60px_rgba(0,0,0,0.25)]" />
      </motion.div>

      <motion.div style={{ y }} className="px-5 pb-10 pt-24 md:px-10 md:pt-40">
        <div className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-ink/50 md:mb-16">
          <span className="text-accent">(06)</span>
          <span className="h-px w-10 bg-ink/20" />
          <span>Contact</span>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink font-serif text-3xl italic text-cream md:h-24 md:w-24 md:text-5xl">
            R
          </span>
          <h2 className="text-[13vw] font-medium leading-[0.9] tracking-tighter md:text-[8vw]">
            <RevealWords text="Let's work" />
          </h2>
        </div>
        <h2 className="text-[13vw] font-medium leading-[0.9] tracking-tighter md:text-[8vw]">
          <RevealWords text="together" className="font-serif font-normal italic text-accent" delay={0.1} />
          <motion.svg
            style={{ rotate }}
            viewBox="0 0 24 24"
            className="ml-4 inline-block h-[0.6em] w-[0.6em] align-baseline"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M7 17L17 7M17 7H8M17 7v9" />
          </motion.svg>
        </h2>

        <div className="relative mt-16 md:mt-24">
          <div className="h-px w-full bg-ink/15" />
          <motion.div style={{ x }} className="absolute right-4 top-0 -translate-y-1/2 md:right-[12%]">
            <Magnetic strength={0.5}>
              <a
                href={`mailto:${profile.email}`}
                className="group relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-ink text-cream md:h-48 md:w-48"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0" />
                <span className="relative text-sm md:text-base">Get in touch</span>
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <div className="mt-28 flex flex-col gap-4 md:mt-20 md:flex-row">
          <Magnetic>
            <button
              onClick={copy}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-ink/20 px-7 py-4 text-base md:text-lg"
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0" />
              <span className="relative transition-colors duration-500 group-hover:text-cream">{profile.email}</span>
              <span className="relative font-mono text-[10px] uppercase tracking-widest text-ink/50 transition-colors duration-500 group-hover:text-cream/60">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "c" : "n"}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    className="inline-block"
                  >
                    {copied ? "Copied ✓" : "Copy"}
                  </motion.span>
                </AnimatePresence>
              </span>
            </button>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.phoneHref}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-ink/20 px-7 py-4 text-base md:text-lg"
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0" />
              <span className="relative transition-colors duration-500 group-hover:text-cream">{profile.phone}</span>
            </a>
          </Magnetic>
        </div>

        {/* footer */}
        <footer className="mt-24 flex flex-col justify-between gap-10 border-t border-ink/15 pt-8 md:mt-40 md:flex-row md:items-end">
          <div className="flex gap-10">
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Version</p>
              <p className="text-sm">{new Date().getFullYear()} © Edition</p>
            </div>
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Local time</p>
              <p className="text-sm">
                <Clock /> Amman, JO
              </p>
            </div>
          </div>
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Socials</p>
            <div className="flex flex-wrap gap-6 text-sm">
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="group">
                  <FlipText text={s.label} />
                </a>
              ))}
              <a href={profile.resume} target="_blank" rel="noreferrer" className="group text-accent">
                <FlipText text="Résumé" />
              </a>
              <button onClick={() => lenis?.scrollTo(0, { duration: 2 })} className="group">
                <FlipText text="Back to top ↑" />
              </button>
            </div>
          </div>
        </footer>

        <p
          aria-hidden
          className="mt-16 select-none whitespace-nowrap text-center text-[12.5vw] font-medium leading-[0.8] tracking-[-0.06em] text-ink"
        >
          Rua&apos;a<span className="font-serif font-normal italic text-accent">.</span>Alshadfan
        </p>
      </motion.div>
    </section>
  );
}
