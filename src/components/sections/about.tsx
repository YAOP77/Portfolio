"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/lang-context";
import { AboutPuzzleCube } from "@/components/sections/about-puzzle-cube";
import { AboutPortraitClip } from "@/components/sections/about-portrait-clip";
import { AboutPortraitLightbox } from "@/components/sections/about-portrait-lightbox";

const PORTRAIT_SRC = "/Me/Pascal Yao.jpeg";

const portraitEntrance = {
  hidden: { opacity: 0, scale: 0.9, y: 28 },
  visible: { opacity: 1, scale: 1, y: 0 },
};

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const { lang, t } = useLang();

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative isolate scroll-mt-24 overflow-hidden py-24 md:py-32"
    >
      <AboutPortraitClip />

      <AboutPuzzleCube scrollRoot={sectionRef} />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:min-h-[28rem] lg:grid-cols-[minmax(0,1fr)_minmax(200px,280px)] lg:items-center lg:gap-12">
          <div>
            <header className="mb-12 max-w-2xl md:mb-16">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={`about-eyebrow-${lang}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="mb-3 text-sm font-medium uppercase tracking-widest text-accent"
                >
                  {t.about.eyebrow}
                </motion.p>
              </AnimatePresence>
              <AnimatePresence mode="wait" initial={false}>
                <motion.h2
                  key={`about-title-${lang}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
                >
                  {t.about.title}
                </motion.h2>
              </AnimatePresence>
            </header>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl space-y-6"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`about-desc-${lang}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  {t.about.description.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 32)}
                      className="text-sm leading-relaxed text-muted md:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          <motion.div
            initial={reducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-72px" }}
            variants={portraitEntrance}
            transition={{
              duration: reducedMotion ? 0 : 0.7,
              delay: reducedMotion ? 0 : 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex w-full justify-end self-center lg:pt-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="group relative mx-auto block aspect-square w-full max-w-[260px] cursor-zoom-in transition-transform duration-500 ease-out hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:max-w-[280px]"
              style={{ clipPath: "url(#about-portrait-clip)" }}
              aria-label="Afficher la photo en plein écran"
            >
              <Image
                src={PORTRAIT_SRC}
                alt="Pascal Yao"
                fill
                sizes="280px"
                className="object-cover object-[center_18%] transition-opacity duration-300 group-hover:opacity-95"
              />
            </button>
          </motion.div>
        </div>
      </div>

      <AboutPortraitLightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        src={PORTRAIT_SRC}
        alt="Pascal Yao"
      />
    </section>
  );
}
