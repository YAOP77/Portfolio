"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import {
  testimonialMarqueeColumns,
  testimonials,
  type Testimonial,
} from "@/lib/testimonials";
import { useLang } from "@/lib/lang-context";
import "./testimonials.css";

const SCROLL_HALF_DURATION_MS        = 38_000;
const SCROLL_HALF_DURATION_MS_MOBILE = 68_000;
/** Ralentissement au survol — plus long = arrêt plus doux */
const HOVER_DECEL_MS = 720;
/** Reprise après survol */
const HOVER_ACCEL_MS = 520;
const MAX_FRAME_DELTA_MS = 32;

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatMeta(testimonial: Testimonial) {
  if (testimonial.company && testimonial.role !== testimonial.company) {
    return `${testimonial.role} — ${testimonial.company}`;
  }
  return testimonial.role || testimonial.company;
}

function TestimonialCard({
  testimonial,
  testimonialIndex,
  onHoverChange,
}: {
  testimonial: Testimonial;
  testimonialIndex: number;
  onHoverChange: (hovered: boolean) => void;
}) {
  const { lang, t } = useLang();
  const tItem = t.testimonials.items[testimonialIndex];
  const translatedRole = tItem?.role ?? testimonial.role;
  const translatedQuote = tItem?.quote ?? testimonial.quote;
  const translatedMeta = testimonial.company && translatedRole !== testimonial.company
    ? `${translatedRole} — ${testimonial.company}`
    : translatedRole || testimonial.company;

  return (
    <article
      className="testimonials-card"
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onFocus={() => onHoverChange(true)}
      onBlur={() => onHoverChange(false)}
    >
      <header className="testimonials-card__head">
        <span className="testimonials-card__avatar" aria-hidden>
          {getInitials(testimonial.name)}
        </span>
        <div className="testimonials-card__identity">
          <p className="testimonials-card__name">{testimonial.name}</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={`meta-${testimonialIndex}-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="testimonials-card__meta">
              {translatedMeta}
            </motion.p>
          </AnimatePresence>
        </div>
      </header>
      <div className="testimonials-card__divider" aria-hidden />
      <div className="testimonials-card__body">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={`quote-${testimonialIndex}-${lang}`} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }} className="testimonials-card__quote">
            &ldquo;{translatedQuote}&rdquo;
          </motion.p>
        </AnimatePresence>
      </div>
    </article>
  );
}

function ColumnSet({
  setIndex,
  onHoverChange,
}: {
  setIndex: number;
  onHoverChange: (hovered: boolean) => void;
}) {
  return (
    <>
      {testimonialMarqueeColumns.map((column, columnIndex) => (
        <div key={`${setIndex}-col-${columnIndex}`} className="testimonials-marquee__column">
          {column.indices.map((testimonialIndex) => (
            <TestimonialCard
              key={`${setIndex}-${columnIndex}-${testimonialIndex}`}
              testimonial={testimonials[testimonialIndex]}
              testimonialIndex={testimonialIndex}
              onHoverChange={onHoverChange}
            />
          ))}
        </div>
      ))}
    </>
  );
}

export function TestimonialsMarquee() {
  const reducedMotion = useReducedMotion();
  const { t } = useLang();
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const hoverCountRef = useRef(0);
  const hoverActiveRef = useRef(false);
  const lastTimeRef = useRef<number | null>(null);
  const halfWidthRef = useRef(0);

  const handleHoverChange = useCallback((hovered: boolean) => {
    hoverCountRef.current = Math.max(0, hoverCountRef.current + (hovered ? 1 : -1));
    hoverActiveRef.current = hoverCountRef.current > 0;
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      halfWidthRef.current = track.scrollWidth / 2;
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);

    let frameId = 0;

    const tick = (time: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = time;
      }

      const delta = Math.min(time - lastTimeRef.current, MAX_FRAME_DELTA_MS);
      const halfWidth = halfWidthRef.current;

      if (halfWidth > 0) {
        const duration = window.innerWidth < 640 ? SCROLL_HALF_DURATION_MS_MOBILE : SCROLL_HALF_DURATION_MS;
        const targetSpeed = hoverActiveRef.current ? 0 : halfWidth / duration;
        const smoothMs = hoverActiveRef.current ? HOVER_DECEL_MS : HOVER_ACCEL_MS;
        const blend = 1 - Math.exp(-delta / smoothMs);

        velocityRef.current += (targetSpeed - velocityRef.current) * blend;

        if (Math.abs(velocityRef.current) > 0.0001) {
          offsetRef.current += velocityRef.current * delta;

          if (offsetRef.current >= halfWidth) {
            offsetRef.current %= halfWidth;
          } else if (offsetRef.current < 0) {
            offsetRef.current = (offsetRef.current % halfWidth + halfWidth) % halfWidth;
          }
        }

        track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }

      lastTimeRef.current = time;
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);

    // Pause le RAF quand la section n'est pas visible
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!frameId) frameId = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    }, { threshold: 0 });
    io.observe(track.parentElement ?? track);

    return () => {
      cancelAnimationFrame(frameId);
      io.disconnect();
      resizeObserver.disconnect();
    };
  }, [reducedMotion]);

  return (
    <div
      className="testimonials-marquee"
      aria-label={t.testimonials.ariaLabel}
    >
      <div className="testimonials-marquee__viewport">
        <div
          ref={trackRef}
          className={`testimonials-marquee__track${
            reducedMotion
              ? " testimonials-marquee__track--static"
              : " testimonials-marquee__track--animated"
          }`}
        >
          <div className="testimonials-marquee__set">
            <ColumnSet setIndex={0} onHoverChange={handleHoverChange} />
          </div>
          <div className="testimonials-marquee__set" aria-hidden>
            <ColumnSet setIndex={1} onHoverChange={handleHoverChange} />
          </div>
        </div>
      </div>

      <div className="testimonials-marquee__fade testimonials-marquee__fade--left" aria-hidden />
      <div className="testimonials-marquee__fade testimonials-marquee__fade--right" aria-hidden />
      <div className="testimonials-marquee__fade testimonials-marquee__fade--top" aria-hidden />
      <div className="testimonials-marquee__fade testimonials-marquee__fade--bottom" aria-hidden />
    </div>
  );
}
