"use client";

import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/lib/site";
import { useLang } from "@/lib/lang-context";
import { SweepButton } from "@/components/ui/sweep-button";
import { HeroDecor } from "@/components/sections/hero-corner-decor";

export function Hero() {
  const { lang, t } = useLang();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen max-sm:min-h-[80vh] flex-col justify-center overflow-hidden pt-16"
    >
      <HeroDecor />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 max-sm:py-10 md:py-32 pointer-events-none">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {siteConfig.name}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={`role-${lang}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 block text-accent-brand"
            >
              {t.hero.role}
            </motion.span>
          </AnimatePresence>
        </motion.h1>

        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={`tagline-${lang}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-sm leading-relaxed text-muted md:text-base"
          >
            {t.hero.tagline}
          </motion.p>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex items-center gap-3 pointer-events-auto"
        >
          <SweepButton href="#projects" variant="accent" size="md" showArrow className="site-btn-sweep--hero-responsive">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`cta1-${lang}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="inline-block"
              >
                {t.hero.ctaPrimary}
              </motion.span>
            </AnimatePresence>
          </SweepButton>
          <SweepButton href="#contact" variant="secondary" size="md" className="site-btn-sweep--hero-responsive">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`cta2-${lang}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="inline-block"
              >
                {t.hero.ctaSecondary}
              </motion.span>
            </AnimatePresence>
          </SweepButton>
        </motion.div>
      </div>
    </section>
  );
}
