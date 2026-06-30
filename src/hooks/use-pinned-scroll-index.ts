"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

type Options = { stepVh?: number };

export function usePinnedScrollIndex(
  pinRef: RefObject<HTMLDivElement | null>,
  length: number,
  _options: Options = {},
) {
  const progressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const prevIndexRef = useRef(-1);

  useEffect(() => {
    const container = pinRef.current;
    if (!container || length <= 0) return;

    // Valeurs stables mises en cache — relues seulement sur resize
    let cachedOffsetTop = 0;
    let cachedScrollable = 0;

    const remeasure = () => {
      // getBoundingClientRect ici (pas dans le handler scroll) — donne la position absolue document
      // container.offsetTop serait relatif à l'offsetParent, pas à la racine
      const rect = container.getBoundingClientRect();
      cachedOffsetTop  = rect.top + window.scrollY;
      cachedScrollable = container.offsetHeight - window.innerHeight;
    };
    remeasure();

    const update = () => {
      if (cachedScrollable <= 0) return;
      const scrolled  = Math.max(0, window.scrollY - cachedOffsetTop);
      const progress  = Math.max(0, Math.min(length - 1,
        (scrolled / cachedScrollable) * (length - 1),
      ));
      progressRef.current = progress;

      // setActiveIndex uniquement quand la valeur change réellement
      const next = Math.round(progress);
      if (next !== prevIndexRef.current) {
        prevIndexRef.current = next;
        setActiveIndex(next);
      }
    };

    const onResize = () => { remeasure(); update(); };

    window.addEventListener("scroll", update,   { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, [pinRef, length]);

  const scrollToIndex = useCallback((index: number) => {
    const container = pinRef.current;
    if (!container || length <= 1) return;
    const scrollable = container.offsetHeight - window.innerHeight;
    const target = (index / (length - 1)) * scrollable;
    window.scrollTo({ top: container.offsetTop + target, behavior: "smooth" });
  }, [pinRef, length]);

  return { progressRef, activeIndex, scrollToIndex, setActiveIndex };
}
