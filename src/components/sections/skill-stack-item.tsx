"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { SkillItem } from "@/lib/skills";
import { SkillBadge } from "@/components/ui/skill-badge";

type SkillStackItemProps = {
  skill: SkillItem;
  index: number;
};

// Pas de useScroll par élément — 24 scroll listeners simultanés causaient du jank.
// L'effet de fondu haut/bas est géré par un mask CSS sur .skills-stack-stage.
export function SkillStackItem({ skill, index }: SkillStackItemProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="skills-stack__item-enter">
      <motion.div
        className="skills-stack__item"
        initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.94 }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 0.5,
          delay: index * 0.05,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <SkillBadge skill={skill} />
      </motion.div>
    </div>
  );
}
