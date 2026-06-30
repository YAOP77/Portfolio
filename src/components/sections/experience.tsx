"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { experiences } from "@/lib/site";
import { Section } from "@/components/ui/section";
import { ProjectStackBadges } from "@/components/sections/project-stack-badges";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/lang-context";
import "./experience.css";

// Grille en escalier — même taille de carreaux que HeroCornerDecor (6vw par cellule)
const EXP_COLS = 4;
const EXP_ROWS = 5;
// Col 0 = plein (rows 0-4), chaque col suivante commence une rangée plus bas → escalier top-right
const EXP_RANGE: [number, number][] = [[0, 4], [1, 4], [2, 4], [3, 4]];
const expCells: { col: number; row: number }[] = [];
for (let col = 0; col < EXP_COLS; col++) {
  const [start, end] = EXP_RANGE[col];
  for (let row = start; row <= end; row++) {
    expCells.push({ col, row });
  }
}

const ExpDecorGrid = () => (
  <div
    aria-hidden
    className="pointer-events-none absolute left-0 z-0 hidden md:block"
    style={{ top: "15rem", width: `${EXP_COLS * 6}vw`, aspectRatio: `${EXP_COLS} / ${EXP_ROWS}` }}
  >
    {expCells.map(({ col, row }, i) => (
      <motion.div
        key={i}
        className="absolute border border-foreground/[0.09]"
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, delay: i * 0.045, ease: [0.22, 1, 0.36, 1] }}
        style={{
          left:   `${(col / EXP_COLS) * 100}%`,
          top:    `${(row / EXP_ROWS) * 100}%`,
          width:  `${(1 / EXP_COLS) * 100}%`,
          height: `${(1 / EXP_ROWS) * 100}%`,
        }}
      />
    ))}
  </div>
);

export function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [cycleIndex, setCycleIndex] = useState(0);
  const { lang, t } = useLang();

  useEffect(() => {
    if (!experiences.some((e) => e.durationCycle)) return;
    const timer = window.setInterval(() => {
      setCycleIndex((current) => (current + 1) % 2);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <Section
      id="experience"
      title={t.experience.title}
      subtitle={t.experience.subtitle}
      className="experience-section"
      backdrop={
        <>
          <div className="experience-section__grid" aria-hidden />
          <ExpDecorGrid />
        </>
      }
    >
      <div className="experience-section__inner">
        <div className="experience-list">
          {experiences.map((item, index) => {
            const isOpen = openIndex === index;
            const tItem = t.experience.items[index];
            const activeDurationCycle = tItem?.durationCycle ?? item.durationCycle;
            const durationLabel = activeDurationCycle
              ? activeDurationCycle[cycleIndex]
              : item.duration;
            const isAccentDuration =
              activeDurationCycle && cycleIndex === 1 && isOpen;

            return (
              <motion.div
                key={`${item.role}-${item.period}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.52,
                  delay: index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
              <article
                className={cn("experience-card", isOpen && "experience-card--open")}
              >
                <button
                  type="button"
                  className="experience-card__trigger"
                  onClick={() => {
                    const next = isOpen ? null : index;
                    setOpenIndex(next);
                    if (next !== null) setCycleIndex(0);
                  }}
                  aria-expanded={isOpen}
                >
                  <span className="experience-card__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="experience-card__main">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p key={`role-${index}-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="experience-card__role">
                        {tItem?.role ?? item.role}
                      </motion.p>
                    </AnimatePresence>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p key={`company-${index}-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="experience-card__company">
                        {tItem?.company ?? item.company} · {tItem?.period ?? item.period}
                      </motion.p>
                    </AnimatePresence>
                  </span>
                  <span className="experience-card__duration">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span key={`dur-label-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="experience-card__duration-label">
                        {t.experience.duration}
                      </motion.span>
                    </AnimatePresence>
                    <span
                      className={cn(
                        "experience-card__duration-value",
                        isAccentDuration && "experience-card__duration-value--accent",
                      )}
                    >
                      {activeDurationCycle ? (
                        <span className="experience-card__duration-cycle">
                          {activeDurationCycle.map((word, wordIndex) => (
                            <span
                              key={word}
                              className={cn(
                                "experience-card__duration-word",
                                cycleIndex === wordIndex &&
                                  "experience-card__duration-word--active",
                              )}
                            >
                              {word}
                            </span>
                          ))}
                        </span>
                      ) : (
                        durationLabel
                      )}
                    </span>
                  </span>
                </button>
                <div
                  className={cn(
                    "experience-card__panel",
                    isOpen && "experience-card__panel--open",
                  )}
                >
                  <div className="experience-card__panel-inner">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p
                        key={`exp-desc-${index}-${lang}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="experience-card__description"
                      >
                        {tItem?.description ?? item.description}
                      </motion.p>
                    </AnimatePresence>
                    <ProjectStackBadges
                      stack={item.stack}
                      className="experience-card__stack flex flex-wrap gap-2"
                    />
                  </div>
                </div>
              </article>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
