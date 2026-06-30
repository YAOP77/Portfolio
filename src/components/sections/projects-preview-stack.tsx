"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, type RefObject } from "react";
import type { Project } from "@/lib/site";
import {
  getProjectCardMotion,
  getProjectCardTransform,
} from "@/lib/project-preview-style";
import { cn } from "@/lib/utils";

// ─── Constants ───────────────────────────────────────────────────────────────

const ENTRANCE_DURATION_MS = 920;
const ENTRANCE_STAGGER     = 0.13;
const ENTRANCE_OFFSET_PX   = 128;

const SCROLL_SPEED_PX_S  = 45;    // px/s
const INITIAL_PAUSE_MS   = 1400;  // pause before scroll starts
const SNAP_DURATION_MS   = 480;   // snap back to top duration
const PAUSE_DURATION_MS  = 700;   // pause at top before scrolling again
const DISPLAY_LERP       = 0.12;  // interpolation factor for smooth transitions

// ─── Scroll state ─────────────────────────────────────────────────────────────

type ScrollPhase = "initial_pause" | "scroll" | "snap" | "pause";

type ScrollState = {
  phase: ScrollPhase;
  offset: number;
  snapStartOffset: number;
  phaseStartTs: number;
  lastTs: number;
};

function freshScrollState(): ScrollState {
  return {
    phase:          "initial_pause",
    offset:         0,
    snapStartOffset: 0,
    phaseStartTs:   0,
    lastTs:         0,
  };
}

function tickScrollAnimation(
  img: HTMLImageElement,
  frame: HTMLDivElement,
  s: ScrollState,
  ts: number,
) {
  const dt = s.lastTs ? Math.min(ts - s.lastTs, 50) : 16;
  s.lastTs = ts;

  const getMaxScroll = () => {
    if (!img.naturalWidth) return 0;
    const scaledH = img.naturalHeight * (frame.offsetWidth / img.naturalWidth);
    return Math.max(0, scaledH - frame.offsetHeight);
  };

  if (s.phase === "initial_pause") {
    if (s.phaseStartTs === 0) s.phaseStartTs = ts;
    if (ts - s.phaseStartTs >= INITIAL_PAUSE_MS) {
      s.phase = "scroll";
    }
    return;
  }

  const maxScroll = getMaxScroll();

  if (s.phase === "scroll") {
    s.offset = Math.min(s.offset + (SCROLL_SPEED_PX_S * dt) / 1000, maxScroll);
    img.style.transform = `translateY(${-s.offset.toFixed(1)}px)`;
    if (maxScroll > 0 && s.offset >= maxScroll) {
      s.phase          = "snap";
      s.snapStartOffset = s.offset;
      s.phaseStartTs   = ts;
    }
  } else if (s.phase === "snap") {
    const t     = Math.min((ts - s.phaseStartTs) / SNAP_DURATION_MS, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    s.offset    = s.snapStartOffset * (1 - eased);
    img.style.transform = `translateY(${-s.offset.toFixed(1)}px)`;
    if (t >= 1) {
      s.phase        = "pause";
      s.offset       = 0;
      s.phaseStartTs = ts;
      img.style.transform = "translateY(0)";
    }
  } else {
    if (ts - s.phaseStartTs >= PAUSE_DURATION_MS) {
      s.phase = "scroll";
    }
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function smoothstep(t: number) {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped * clamped * (3 - 2 * clamped);
}

function getEntranceShift(index: number, progress: number) {
  const delay = index * ENTRANCE_STAGGER;
  const span  = Math.max(0.001, 1 - delay);
  const t     = (progress - delay) / span;
  return (1 - smoothstep(t)) * -ENTRANCE_OFFSET_PX;
}

function applyMotion(
  card: HTMLDivElement,
  offset: number,
  entranceShift: number,
) {
  const motion = getProjectCardMotion(offset);
  card.style.transform = getProjectCardTransform(motion, entranceShift);
  card.style.zIndex    = String(motion.zIndex);
  card.style.setProperty("--retreat-strength", motion.retreatStrength.toFixed(4));
  card.classList.toggle("projects-preview-stack__card--retreat", motion.isRetreat);
}

// ─── Component ───────────────────────────────────────────────────────────────

type ProjectsPreviewStackProps = {
  projects: Project[];
  activeIndex: number;
  scrollContainerRef: RefObject<HTMLElement | null>;
  progressRef: RefObject<number>;
  className?: string;
};

export function ProjectsPreviewStack({
  projects,
  activeIndex: _activeIndex,
  scrollContainerRef,
  progressRef,
  className,
}: ProjectsPreviewStackProps) {
  const reducedMotion = useReducedMotion();

  const cardRefs  = useRef<(HTMLDivElement   | null)[]>([]);
  const frameRefs = useRef<(HTMLDivElement   | null)[]>([]);
  const imgRefs   = useRef<(HTMLImageElement | null)[]>([]);

  const entranceStartRef    = useRef<number | null>(null);
  const entranceProgressRef = useRef(reducedMotion ? 1 : 0);
  const smoothDisplayRef    = useRef<number | null>(null);
  const prevActiveRef       = useRef(-1);
  const isHoveredRef        = useRef<boolean[]>(projects.map(() => false));
  const scrollStates        = useRef<ScrollState[]>(projects.map(() => freshScrollState()));
  const wasPinnedRef        = useRef(false);
  const cachedOffsetTopRef  = useRef(0);

  // Cache offsetTop — only re-read on resize, never in the RAF
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const measure = () => {
      const rect = (container as HTMLElement).getBoundingClientRect();
      cachedOffsetTopRef.current = rect.top + window.scrollY;
    };
    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, [scrollContainerRef]);

  // IntersectionObserver for entrance animation
  useEffect(() => {
    if (reducedMotion) {
      entranceProgressRef.current = 1;
      return;
    }
    const container = scrollContainerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entranceStartRef.current === null) {
          entranceStartRef.current = performance.now();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [reducedMotion, scrollContainerRef]);

  // Single RAF loop — card positions + image scroll, zero React delay
  useEffect(() => {
    let raf = 0;

    const tick = (time: number) => {
      // Entrance progress
      if (
        !reducedMotion &&
        entranceStartRef.current !== null &&
        entranceProgressRef.current < 1
      ) {
        entranceProgressRef.current = Math.min(
          1,
          (time - entranceStartRef.current) / ENTRANCE_DURATION_MS,
        );
      }

      const container = scrollContainerRef.current;
      if (!container) {
        raf = requestAnimationFrame(tick);
        return;
      }

      // Read shared progress ref (kept up-to-date by usePinnedScrollIndex)
      const continuous = progressRef.current;

      // Smooth display interpolation
      if (smoothDisplayRef.current === null) {
        smoothDisplayRef.current = continuous;
      }
      smoothDisplayRef.current += (continuous - smoothDisplayRef.current) * DISPLAY_LERP;
      const display = smoothDisplayRef.current;

      const entranceProgress = entranceProgressRef.current;
      const activeIdx = Math.round(continuous);

      // Check if the section is currently pinned
      const scrollY    = window.scrollY;
      const offsetTop  = cachedOffsetTopRef.current;
      const scrollable = Math.max(0, container.offsetHeight - window.innerHeight);
      const isPinned   = scrollable > 0 && scrollY >= offsetTop && scrollY <= offsetTop + scrollable && entranceProgress >= 1;

      // Reset when leaving the section so next visit starts fresh
      if (!isPinned && wasPinnedRef.current) {
        scrollStates.current = projects.map(() => freshScrollState());
        imgRefs.current.forEach((img) => { if (img) img.style.transform = "translateY(0)"; });
        prevActiveRef.current = -1;
      }
      wasPinnedRef.current = isPinned;

      // Update every card
      projects.forEach((_, index) => {
        const card = cardRefs.current[index];
        if (!card) return;

        const entranceShift = entranceProgress >= 1 ? 0 : getEntranceShift(index, entranceProgress);
        applyMotion(card, index - display, entranceShift);

        // Image scroll animation — only while the section is active
        if (isPinned && !reducedMotion) {
          const img   = imgRefs.current[index];
          const frame = frameRefs.current[index];
          if (img && frame) {
            const isActive  = activeIdx === index;
            const wasActive = prevActiveRef.current === index;

            if (isActive && !isHoveredRef.current[index]) {
              tickScrollAnimation(img, frame, scrollStates.current[index], time);
            } else if (!isActive && wasActive) {
              scrollStates.current[index] = freshScrollState();
              img.style.transform = "translateY(0)";
            }
          }
        }
      });

      prevActiveRef.current = activeIdx;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [projects, scrollContainerRef, progressRef, reducedMotion]);

  return (
    <div className={cn("projects-preview-stack", className)} aria-hidden>
      <div className="projects-preview-stack__stage">
        {projects.map((project, index) => {
          const initial        = getProjectCardMotion(index);
          const initialEntrance = reducedMotion ? 0 : getEntranceShift(index, 0);

          return (
            <div
              key={project.title}
              ref={(el) => { cardRefs.current[index] = el; }}
              className={cn(
                "projects-preview-stack__card",
                initial.isRetreat && "projects-preview-stack__card--retreat",
              )}
              style={{
                transform: getProjectCardTransform(initial, initialEntrance),
                zIndex:    initial.zIndex,
                ["--retreat-strength" as string]: initial.retreatStrength.toFixed(4),
              }}
              onMouseEnter={() => { isHoveredRef.current[index] = true; }}
              onMouseLeave={() => { isHoveredRef.current[index] = false; }}
            >
              <div
                className="projects-preview-stack__frame"
                ref={(el) => { frameRefs.current[index] = el; }}
              >
                <img
                  src={project.image}
                  alt=""
                  className="projects-preview-stack__media"
                  ref={(el) => { imgRefs.current[index] = el; }}
                  draggable={false}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
