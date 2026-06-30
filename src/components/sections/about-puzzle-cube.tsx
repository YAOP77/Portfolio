"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, type RefObject } from "react";

// Les valeurs stables (offsetTop, hauteur, endBound) sont mises en cache dans l'effect.
// Le handler scroll ne lit que window.scrollY — pas de getBoundingClientRect.

const FACE_BASE =
  "absolute inset-0 border border-accent bg-transparent [background-image:linear-gradient(var(--accent)_1px,transparent_1px),linear-gradient(90deg,var(--accent)_1px,transparent_1px)] [background-size:33.333%_33.333%] [background-position:-0.5px_-0.5px] opacity-90";

function PuzzleCubeMesh({
  size,
  transform,
}: {
  size: number;
  transform: string | MotionValue<string>;
}) {
  const half = size / 2;

  return (
    <motion.div
      className="about-puzzle-cube"
      style={{
        width: size,
        height: size,
        transform,
      }}
    >
      <div className={FACE_BASE} style={{ transform: `translateZ(${half}px)` }} />
      <div
        className={FACE_BASE}
        style={{ transform: `rotateY(180deg) translateZ(${half}px)` }}
      />
      <div
        className={FACE_BASE}
        style={{ transform: `rotateY(90deg) translateZ(${half}px)` }}
      />
      <div
        className={FACE_BASE}
        style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }}
      />
      <div
        className={FACE_BASE}
        style={{ transform: `rotateX(90deg) translateZ(${half}px)` }}
      />
      <div
        className={FACE_BASE}
        style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }}
      />
    </motion.div>
  );
}

type AboutPuzzleCubeProps = {
  scrollRoot: RefObject<HTMLElement | null>;
};

export function AboutPuzzleCube({ scrollRoot }: AboutPuzzleCubeProps) {
  const targetProgress = useMotionValue(0);
  const smoothProgress = useSpring(targetProgress, {
    stiffness: 42,
    damping: 32,
    mass: 0.65,
  });

  const transform = useTransform(smoothProgress, [0, 1], [
    "rotate3d(1, 1, 0.12, 0deg)",
    "rotate3d(1, 1, 0.12, 90deg)",
  ]);

  useEffect(() => {
    const root = scrollRoot.current;
    if (!root) return;

    // Valeurs mises en cache — pas de layout read dans le handler scroll
    let cachedTop      = 0;
    let cachedHeight   = 0;
    let cachedEndBound = 0;

    const remeasure = () => {
      // getBoundingClientRect + scrollY = position absolue document (pas juste offsetParent)
      const rect = root.getBoundingClientRect();
      cachedTop    = rect.top + window.scrollY;
      cachedHeight = root.offsetHeight;
      const skills = document.getElementById("skills");
      if (skills) {
        const skillsRect = skills.getBoundingClientRect();
        cachedEndBound = skillsRect.top + window.scrollY - window.innerHeight * 0.12;
      } else {
        cachedEndBound = cachedTop + cachedHeight;
      }
    };
    remeasure();

    const update = () => {
      const scrollY = window.scrollY;
      if (scrollY + window.innerHeight <= cachedTop || scrollY >= cachedTop + cachedHeight) {
        // Snap the spring target to its current output so the RAF loop stops on the next frame
        // instead of settling over ~600 ms while the section is out of view.
        targetProgress.set(smoothProgress.get());
        return;
      }

      const marker = scrollY + window.innerHeight * 0.42;
      if (marker < cachedTop || marker > cachedEndBound) return;

      const span = Math.max(1, cachedEndBound - cachedTop);
      targetProgress.set((marker - cachedTop) / span);
    };

    const onResize = () => { remeasure(); update(); };

    update();
    window.addEventListener("scroll", update,   { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, [targetProgress, smoothProgress, scrollRoot]);

  const size = 280;
  const sizeLeft = 240;
  const sizeTopLeft = 175;
  const topLeftScene = Math.ceil(sizeTopLeft * 1.72);

  return (
    <>
      {/* Haut gauche — scène assez grande pour la projection 3D (bas non coupé) */}
      <div
        className="pointer-events-none absolute left-0 top-20 z-[9] pl-4 opacity-[0.50] sm:top-28 sm:pl-6 md:top-32 lg:top-36"
        aria-hidden
      >
        <div
          className="about-puzzle-cube-scene about-puzzle-cube-scene--top-left"
          style={{
            width: topLeftScene,
            height: topLeftScene,
          }}
        >
          <PuzzleCubeMesh
            size={sizeTopLeft}
            transform="rotate3d(1, -1, 0.14, -36deg) rotateX(-24deg) rotateY(-34deg)"
          />
        </div>
      </div>

      {/* Gauche bas — demi-cube fixe, diagonale, sans animation scroll */}
      <div
        className="pointer-events-none absolute -bottom-20 -left-[38%] z-0 hidden overflow-hidden sm:block sm:-bottom-24 sm:-left-[32%] lg:-left-[28%]"
        aria-hidden
      >
        <div
          className="about-puzzle-cube-scene about-puzzle-cube-scene--left"
          style={{ width: sizeLeft * 1.4, height: sizeLeft * 1.4 }}
        >
          <PuzzleCubeMesh
            size={sizeLeft}
            transform="rotate3d(1, 1, 0.15, 42deg) rotateX(28deg) rotateY(-36deg)"
          />
        </div>
      </div>

      {/* Droite — cube animé au scroll */}
      <div
        className="pointer-events-none absolute -bottom-12 -right-8 z-0 sm:-bottom-16 sm:-right-10 lg:-bottom-24 lg:-right-4"
        aria-hidden
      >
        <div
          className="about-puzzle-cube-scene about-puzzle-cube-scene--right"
          style={{ width: size * 1.35, height: size * 1.35 }}
        >
          <PuzzleCubeMesh size={size} transform={transform} />
        </div>
      </div>
    </>
  );
}
