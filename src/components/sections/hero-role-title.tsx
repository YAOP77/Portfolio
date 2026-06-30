"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const ROLES = [
  "Développeur Full-Stack",
  "Développeur Frontend",
  "Développeur Backend",
] as const;

const GHOST_ROLE = "Développeur Full-Stack";
const BLUR_PEAK = 6;
const BLUR_STEP_S = 0.5;
const HOLD_CLEAR_S = 1.4;

function wait(seconds: number, signal: { cancelled: boolean }) {
  return new Promise<void>((resolve) => {
    window.setTimeout(() => {
      if (!signal.cancelled) resolve();
    }, seconds * 1000);
  });
}

export function HeroRoleTitle({ className }: { className?: string }) {
  const reducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const blur = useMotionValue(0);
  const filter = useTransform(blur, (v) => `blur(${v}px)`);

  useEffect(() => {
    if (reducedMotion) return;

    const signal = { cancelled: false };

    const blurTo = (value: number) =>
      animate(blur, value, {
        duration: BLUR_STEP_S,
        ease: [0.4, 0, 0.2, 1],
      });

    const transitionTo = async (nextIndex: number) => {
      await blurTo(BLUR_PEAK);
      if (signal.cancelled) return;
      setRoleIndex(nextIndex);
      await blurTo(0);
    };

    (async () => {
      let index = 0;
      blur.set(0);
      setRoleIndex(0);

      while (!signal.cancelled) {
        await wait(HOLD_CLEAR_S, signal);
        if (signal.cancelled) return;

        const nextIndex = (index + 1) % ROLES.length;
        await transitionTo(nextIndex);
        index = nextIndex;
      }
    })();

    return () => {
      signal.cancelled = true;
    };
  }, [reducedMotion, blur]);

  if (reducedMotion) {
    return (
      <span className={cn("mt-2 block text-accent-brand", className)}>{GHOST_ROLE}</span>
    );
  }

  return (
    <span className={cn("mt-2 block text-accent-brand", className)}>
      <span className="relative block">
        <span
          aria-hidden
          className="invisible block select-none whitespace-nowrap font-semibold"
        >
          {GHOST_ROLE}
        </span>
        <motion.span
          className="absolute left-0 top-0 block whitespace-nowrap"
          style={{ filter }}
          aria-live="polite"
        >
          {ROLES[roleIndex]}
        </motion.span>
      </span>
    </span>
  );
}
