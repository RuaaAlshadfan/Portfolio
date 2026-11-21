"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useSetReady } from "./Providers";

const greetings = ["Hello", "مرحبا", "Bonjour", "Hola", "Ciao", "Merhaba", "Hallo", "Hello"];

export default function Preloader() {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const setReady = useSetReady();
  const lenis = useLenis();

  // Lock scrolling while the loader is visible
  useEffect(() => {
    if (!lenis) return;
    if (done) lenis.start();
    else lenis.stop();
  }, [lenis, done]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const start = performance.now();
    const duration = 2200;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      setIndex(Math.min(greetings.length - 1, Math.floor(p * greetings.length)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setDone(true);
          setReady(true);
        }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [setReady]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink-2 p-6 md:p-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-mute">
            <span>Rua&apos;a Alshadfan</span>
            <span>Portfolio ©{new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
                transition={{ duration: 0.22 }}
                className="flex items-center gap-4 font-serif text-5xl italic md:text-7xl"
              >
                <span className="inline-block h-3 w-3 rounded-full bg-accent" />
                {greetings[index]}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="flex items-end justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-mute">
              UI/UX & Visual Designer
            </span>
            <span className="font-sans text-7xl font-medium tabular-nums leading-none tracking-tighter md:text-9xl">
              {count}
              <span className="text-accent">%</span>
            </span>
          </div>

          <motion.div
            className="absolute bottom-0 left-0 h-[2px] bg-accent"
            style={{ width: `${count}%` }}
          />

          {/* Curved bottom edge that trails the exit */}
          <svg
            className="pointer-events-none absolute left-0 top-full h-[12vh] w-full fill-ink-2"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path d="M0 0 L100 0 Q50 100 0 0 Z" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
