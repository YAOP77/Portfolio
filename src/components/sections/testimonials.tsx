"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TestimonialsMarquee } from "@/components/sections/testimonials-marquee";
import { useLang } from "@/lib/lang-context";
import "./testimonials.css";

export function Testimonials() {
  const reducedMotion = useReducedMotion();
  const { lang, t } = useLang();

  return (
    <section
      id="testimonials"
      className="testimonials-section scroll-mt-24 overflow-x-clip pb-12 pt-20 md:pb-14 md:pt-24"
    >
      <motion.header
        className="testimonials-section__header mx-auto max-w-3xl px-6 text-center"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={`testi-eyebrow-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            {t.testimonials.eyebrow}
          </motion.p>
        </AnimatePresence>
        <AnimatePresence mode="wait" initial={false}>
          <motion.h2 key={`testi-title-${lang}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            {t.testimonials.title}
          </motion.h2>
        </AnimatePresence>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={`testi-outro-${lang}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="testimonials-section__outro">
            {t.testimonials.outro}
          </motion.p>
        </AnimatePresence>
      </motion.header>

      <div className="testimonials-section__stage">
        <TestimonialsMarquee />
      </div>

      <div className="testimonials-section__rail" aria-hidden>
        <svg
          className="testimonials-section__rail-svg"
          viewBox="0 0 1200 48"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line className="testimonials-section__rail-base" x1="0" y1="47.5" x2="1200" y2="47.5" />
          <line className="testimonials-section__rail-dash" x1="150" y1="47.5" x2="150" y2="6" />
          <line className="testimonials-section__rail-dash" x1="300" y1="47.5" x2="300" y2="6" />
          <line className="testimonials-section__rail-dash" x1="450" y1="47.5" x2="450" y2="6" />
          <line className="testimonials-section__rail-dash" x1="600" y1="47.5" x2="600" y2="6" />
          <line className="testimonials-section__rail-dash" x1="750" y1="47.5" x2="750" y2="6" />
          <line className="testimonials-section__rail-dash" x1="900" y1="47.5" x2="900" y2="6" />
          <line className="testimonials-section__rail-dash" x1="1050" y1="47.5" x2="1050" y2="6" />
          <g className="testimonials-section__rail-plus" transform="translate(1188 47.5)">
            <line x1="-6" y1="0" x2="6" y2="0" />
            <line x1="0" y1="-6" x2="0" y2="6" />
          </g>
        </svg>
      </div>
    </section>
  );
}
