"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { marqueeWords } from "@/lib/data";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

function Row({ baseVelocity, children }: { baseVelocity: number; children: React.ReactNode }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const skew = useTransform(smooth, [-2000, 2000], [8, -8]);
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div className="flex flex-nowrap" style={{ x, skewX: skew }}>
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k > 0}>
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function VelocityMarquee() {
  const items = (outline: boolean) =>
    marqueeWords.map((w, i) => (
      <span key={w} className="flex items-center">
        <span
          className={`px-6 text-6xl font-medium tracking-tighter md:text-8xl ${
            outline ? "text-outline" : i % 2 ? "font-serif font-normal italic" : ""
          }`}
        >
          {w}
        </span>
        <span className="text-4xl text-accent md:text-6xl">✦</span>
      </span>
    ));

  return (
    <section aria-label="Disciplines" className="relative space-y-2 overflow-hidden py-16 md:py-24">
      <Row baseVelocity={-3}>{items(false)}</Row>
      <Row baseVelocity={3}>{items(true)}</Row>
    </section>
  );
}
