"use client";

import { motion, useMotionValue, useAnimationFrame, useReducedMotion } from "framer-motion";
import { Orbitron } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const orbitron = Orbitron({ subsets: ["latin"], weight: "400" });

const MARQUEE_SPEED_PX_PER_SEC = 36;
const MARQUEE_HOVER_SLOWDOWN = 3;

function HeroMarquee({ images, reverse }: { images: string[]; reverse?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [repeatCount, setRepeatCount] = useState(2);
  const unitWidth = useRef(0);
  const initialized = useRef(false);
  const hovered = useRef(false);
  const x = useMotionValue(0);
  const reduceMotion = useReducedMotion();

  const track = Array.from({ length: repeatCount }, () => images).flat();

  useEffect(() => {
    const container = containerRef.current;
    const trackEl = trackRef.current;
    if (!container || !trackEl) return;

    const measure = () => {
      const currentUnit = trackEl.scrollWidth / repeatCount;
      if (!currentUnit) return;
      unitWidth.current = currentUnit;

      // Keep enough repeated copies rendered that the visible width is always
      // covered, even mid-loop, so the track never runs out and shows a gap.
      const needed = Math.ceil(container.clientWidth / currentUnit) + 2;
      if (needed > repeatCount) {
        setRepeatCount(needed);
        return;
      }

      if (!initialized.current) {
        initialized.current = true;
        x.set(reverse ? -currentUnit : 0);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    return () => ro.disconnect();
  }, [images, repeatCount, reverse, x]);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !unitWidth.current) return;
    const speed = hovered.current
      ? MARQUEE_SPEED_PX_PER_SEC / MARQUEE_HOVER_SLOWDOWN
      : MARQUEE_SPEED_PX_PER_SEC;
    const dir = reverse ? 1 : -1;
    let next = x.get() + dir * speed * (delta / 1000);
    if (dir === -1 && next <= -unitWidth.current) next += unitWidth.current;
    if (dir === 1 && next >= 0) next -= unitWidth.current;
    x.set(next);
  });

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.9 }}
      onMouseEnter={() => (hovered.current = true)}
      onMouseLeave={() => (hovered.current = false)}
      className="relative w-full max-w-[100vw] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
    >
      <motion.div ref={trackRef} className="flex w-max items-center gap-6" style={{ x }}>
        {track.map((src, i) => (
          <div
            key={i}
            className="relative h-16 w-28 flex-none overflow-hidden rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.4)] sm:h-20 sm:w-36 md:h-28 md:w-44"
          >
            <div
              className="absolute -inset-px bg-cover bg-center"
              style={{ backgroundImage: `url("${src}")` }}
            />
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

function HeroButton({
  target,
  onClick,
  children,
  variant = "secondary",
}: {
  target?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const styles =
    variant === "primary"
      ? "glass-pill-solid text-black"
      : "glass-pill text-[#a3e635]";

  const handleClick =
    onClick ?? (() => target && document.getElementById(target)?.scrollIntoView({ behavior: "smooth" }));

  return (
    <button
      onClick={handleClick}
      className={`h-11 rounded-none px-8 text-xs font-semibold uppercase tracking-[0.2em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a3e635] ${styles}`}
    >
      {children}
    </button>
  );
}

function Hero({ images = [], onOpenWork }: { images?: string[]; onOpenWork?: () => void }) {
  const half = Math.ceil(images.length / 2);
  const rowA = images.slice(0, half);
  const rowB = images.slice(half);

  return (
    <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 pt-28 pb-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        <h1
          className={`${orbitron.className} display-heading whitespace-nowrap leading-none text-[clamp(1.75rem,7.2vw,7.5rem)]`}
        >
          Mereces ser visto
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-4"
      >
        <HeroButton onClick={onOpenWork} variant="primary">Más trabajos</HeroButton>
        <HeroButton target="contacto">Contacto</HeroButton>
      </motion.div>

      {images.length > 0 && (
        <div className="mt-8 flex w-full flex-col gap-4">
          <HeroMarquee images={rowA} />
          {rowB.length > 0 && <HeroMarquee images={rowB} reverse />}
        </div>
      )}
    </div>
  );
}

export { Hero };
