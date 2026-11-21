"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useLenis } from "lenis/react";
import { useReady } from "./Providers";
import Magnetic from "./Magnetic";
import { profile, rotatingRoles } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

function Letters({ text, delay, ready }: { text: string; delay: number; ready: boolean }) {
  return (
    <span className="inline-flex" aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.06em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", rotate: 8 }}
            animate={ready ? { y: "0%", rotate: 0 } : undefined}
            transition={{ duration: 1.1, ease, delay: delay + i * 0.045 }}
          >
            {c}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function RoleRotator({ ready }: { ready: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!ready) return;
    const t = setInterval(() => setI((v) => (v + 1) % rotatingRoles.length), 2600);
    return () => clearInterval(t);
  }, [ready]);
  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.7, ease }}
          className="inline-block whitespace-nowrap text-accent"
        >
          {rotatingRoles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function FigmaCursor({
  name,
  color,
  path,
  duration,
  delay,
}: {
  name: string;
  color: string;
  path: { x: string[]; y: string[] };
  duration: number;
  delay: number;
}) {
  return (
    <motion.div
      className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
      initial={{ opacity: 0, x: path.x[0], y: path.y[0] }}
      animate={{ opacity: 1, x: path.x, y: path.y }}
      transition={{
        opacity: { delay, duration: 0.5 },
        x: { delay, duration, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
        y: { delay, duration, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" },
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill={color} className="drop-shadow-lg">
        <path d="M3 2l7.5 19 2.6-7.9L21 10.5z" stroke="#0b0b0c" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      <span
        className="ml-4 -mt-1 inline-block rounded-full rounded-tl-none px-3 py-1 text-xs font-medium text-ink"
        style={{ background: color }}
      >
        {name}
      </span>
    </motion.div>
  );
}

function AmmanClock() {
  const [time, setTime] = useState<string>("");
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Amman",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date());
    setTime(fmt());
    const t = setInterval(() => setTime(fmt()), 15_000);
    return () => clearInterval(t);
  }, []);
  return <span className="tabular-nums">{time || "--:--"}</span>;
}

export default function Hero() {
  const ready = useReady();
  const lenis = useLenis();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [0, 48]);

  // mouse spotlight
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const smx = useSpring(mx, { stiffness: 120, damping: 20 });
  const smy = useSpring(my, { stiffness: 120, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smx}px ${smy}px, rgba(255,107,61,0.16), transparent 70%)`;
  const gridMask = useMotionTemplate`radial-gradient(380px circle at ${smx}px ${smy}px, black, transparent 75%)`;

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      className="relative h-[100svh] min-h-[680px] overflow-hidden"
    >
      <motion.div style={{ borderBottomLeftRadius: radius, borderBottomRightRadius: radius }} className="absolute inset-0 overflow-hidden bg-ink">
        {/* static faint grid */}
        <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        {/* bright grid revealed under the cursor */}
        <motion.div className="bg-grid absolute inset-0 opacity-100" style={{ maskImage: gridMask, WebkitMaskImage: gridMask }} />
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />

        {/* drifting orbs */}
        <motion.div
          className="absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full bg-accent/20 blur-[120px]"
          animate={{ x: [0, 120, 0], y: [0, -60, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-violet-500/15 blur-[120px]"
          animate={{ x: [0, -100, 0], y: [0, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {ready && (
        <>
          <FigmaCursor
            name="Rua'a"
            color="#ff6b3d"
            delay={2.2}
            duration={9}
            path={{ x: ["62vw", "74vw", "58vw", "80vw"], y: ["22vh", "34vh", "46vh", "28vh"] }}
          />
          <FigmaCursor
            name="You"
            color="#8fb8ff"
            delay={3}
            duration={11}
            path={{ x: ["12vw", "30vw", "20vw", "38vw"], y: ["26vh", "18vh", "36vh", "24vh"] }}
          />
        </>
      )}

      <motion.div
        style={{ y, scale, opacity }}
        className="relative z-10 flex h-full flex-col justify-end px-5 pb-8 md:px-10 md:pb-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
          className="mb-6 flex w-fit items-center gap-2 rounded-full border border-line bg-ink-2/60 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cream/80 backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available for freelance<span className="hidden sm:inline"> · {profile.location}</span>
        </motion.div>

        <h1 className="select-none font-medium leading-[0.86] tracking-[-0.055em]">
          <span className="flex items-end gap-4 text-[17vw] md:text-[15vw]">
            <Letters text="Rua'a" delay={0.1} ready={ready} />
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={ready ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: 1, ease, delay: 0.9 }}
              className="mb-[2.2vw] hidden font-serif text-[3.2vw] font-normal italic leading-[1.05] tracking-normal text-cream/70 md:block"
            >
              designing interfaces
              <br />
              that feel <span className="text-accent">effortless</span>
            </motion.span>
          </span>

          <span className="relative block w-fit text-[17vw] md:text-[15vw]">
            <Letters text="Alshadfan" delay={0.35} ready={ready} />
            {/* Figma-style selection frame */}
            <motion.span
              aria-hidden
              initial={{ opacity: 0, scaleX: 0.96, scaleY: 0.9 }}
              animate={ready ? { opacity: 1, scaleX: 1, scaleY: 1 } : undefined}
              transition={{ duration: 0.6, ease, delay: 1.5 }}
              className="pointer-events-none absolute -inset-x-3 inset-y-[0.04em] border border-accent"
            >
              {["-left-1 -top-1", "-right-1 -top-1", "-left-1 -bottom-1", "-right-1 -bottom-1"].map((p) => (
                <span key={p} className={`absolute ${p} h-2 w-2 border border-accent bg-ink`} />
              ))}
              <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded bg-accent px-1.5 py-0.5 font-mono text-[10px] font-normal tracking-normal text-ink">
                Fill × Hug
              </span>
            </motion.span>
          </span>
        </h1>

        <div className="mt-12 grid items-end gap-8 md:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease, delay: 1.1 }}
            className="text-2xl font-light tracking-tight md:col-span-5 md:text-3xl"
          >
            <RoleRotator ready={ready} />
            <br />
            <span className="text-cream/60">based in Amman, Jordan.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease, delay: 1.25 }}
            className="md:col-span-4 md:col-start-6"
          >
            <p className="max-w-md text-sm leading-relaxed text-cream/60">
              2+ years crafting UI/UX, responsive web layouts, brand visuals and ad creatives — with a
              security-trained eye for detail and AI-assisted workflows.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    lenis?.scrollTo("#work", { duration: 1.6 });
                  }}
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-cream px-6 py-3 text-sm font-medium text-ink"
                >
                  <span className="absolute inset-0 translate-y-full rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0" />
                  <span className="relative">View selected work</span>
                  <span className="relative transition-transform duration-500 group-hover:rotate-45">↗</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-line px-6 py-3 text-sm"
                >
                  <span className="absolute inset-0 translate-y-full rounded-full bg-cream transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0" />
                  <span className="relative transition-colors duration-500 group-hover:text-ink">Download CV</span>
                  <span className="relative transition-colors duration-500 group-hover:text-ink">↓</span>
                </a>
              </Magnetic>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : undefined}
            transition={{ duration: 1, delay: 1.4 }}
            className="hidden flex-col items-end gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute md:col-span-3 md:flex"
          >
            <span>
              Local time — <AmmanClock /> GMT+3
            </span>
            <span className="flex items-center gap-3">
              Scroll
              <span className="relative block h-10 w-[1px] overflow-hidden bg-line">
                <motion.span
                  className="absolute left-0 top-0 block h-1/2 w-full bg-cream"
                  animate={{ y: ["-100%", "200%"] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
              </span>
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
