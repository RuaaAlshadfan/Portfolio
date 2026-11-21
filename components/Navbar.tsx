"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import Magnetic from "./Magnetic";
import { FlipText } from "./Text";
import { useReady } from "./Providers";
import { profile } from "@/lib/data";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const ease = [0.76, 0, 0.24, 1] as const;

export default function Navbar() {
  const lenis = useLenis();
  const ready = useReady();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 240));

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => lenis?.scrollTo(href, { duration: 1.6 }), open ? 450 : 0);
  };

  return (
    <>
      {/* Top bar */}
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 0.9, ease, delay: 0.5 }}
        className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-6 md:px-10"
      >
        <a href="#top" onClick={go("#top")} className="group flex items-center gap-2 text-sm">
          <span className="relative inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-cream font-serif text-lg italic text-ink transition-transform duration-500 group-hover:rotate-[360deg]">
            R
          </span>
          <span className="font-medium">
            <FlipText text="Rua'a Alshadfan" />
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={go(l.href)} className="group text-cream/80 hover:text-cream">
              <FlipText text={l.label} />
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Magnetic>
            <a
              href={`mailto:${profile.email}`}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-line px-5 py-2.5 text-sm"
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-cream transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px] shadow-emerald-400" />
              <span className="relative transition-colors duration-500 group-hover:text-ink">Let&apos;s talk</span>
            </a>
          </Magnetic>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="font-mono text-xs uppercase tracking-[0.2em] md:hidden"
          aria-label="Open menu"
        >
          Menu
        </button>
      </motion.header>

      {/* Floating burger */}
      <AnimatePresence>
        {(scrolled || open) && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.4, ease }}
            className="fixed right-5 top-5 z-[70] md:right-8 md:top-8"
          >
            <Magnetic strength={0.4}>
              <button
                onClick={() => setOpen((o) => !o)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className={`flex h-16 w-16 items-center justify-center rounded-full transition-colors duration-300 md:h-20 md:w-20 ${
                  open ? "bg-accent" : "bg-ink-3 ring-1 ring-line hover:bg-accent"
                }`}
              >
                <span className="relative block h-3 w-7">
                  <span
                    className={`absolute left-0 block h-[1.5px] w-full bg-cream transition-all duration-300 ${
                      open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-[1.5px] w-full bg-cream transition-all duration-300 ${
                      open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                    }`}
                  />
                </span>
              </button>
            </Magnetic>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side panel */}
      <AnimatePresence mode="wait">
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              key="panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.8, ease }}
              className="fixed right-0 top-0 z-[65] flex h-dvh w-full max-w-[480px] flex-col justify-between bg-ink-3 px-10 pb-10 pt-32 md:px-16"
            >
              {/* curved left edge */}
              <svg
                className="absolute -left-[99px] top-0 h-full w-[100px] fill-ink-3"
                viewBox="0 0 100 1000"
                preserveAspectRatio="none"
              >
                <motion.path
                  initial={{ d: "M100 0 L100 1000 Q-100 500 100 0" }}
                  animate={{ d: "M100 0 L100 1000 Q100 500 100 0" }}
                  exit={{ d: "M100 0 L100 1000 Q-100 500 100 0" }}
                  transition={{ duration: 1, ease }}
                />
              </svg>

              <div>
                <p className="mb-8 border-b border-line pb-4 font-mono text-xs uppercase tracking-[0.2em] text-mute">
                  Navigation
                </p>
                <ul className="space-y-2">
                  {links.map((l, i) => (
                    <motion.li
                      key={l.href}
                      initial={{ x: 80, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 80, opacity: 0 }}
                      transition={{ duration: 0.8, ease, delay: 0.05 * i }}
                    >
                      <a
                        href={l.href}
                        onClick={go(l.href)}
                        className="group flex items-center gap-4 text-5xl font-light tracking-tight"
                      >
                        <span className="h-2.5 w-2.5 scale-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-100" />
                        <FlipText text={l.label} />
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-mute">Socials</p>
                <div className="flex flex-wrap gap-6 text-sm">
                  {profile.socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="group">
                      <FlipText text={s.label} />
                    </a>
                  ))}
                  <a href={profile.resume} target="_blank" rel="noreferrer" className="group text-accent">
                    <FlipText text="Résumé" />
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
