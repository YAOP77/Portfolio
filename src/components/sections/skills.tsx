"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Section } from "@/components/ui/section";
import { SkillStackItem } from "@/components/sections/skill-stack-item";
import { skillsRows } from "@/lib/skills";
import { useLang } from "@/lib/lang-context";

const LABELS = ["Frontend", "Backend"] as const;

function StackLabel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % LABELS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span style={{ display: "block", overflow: "hidden" }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={LABELS[index]}
          className="skills-stack-bg__word"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {LABELS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Skills() {
  const { t } = useLang();

  return (
    <Section
      id="skills"
      title={t.skills.title}
      subtitle={t.skills.subtitle}
      headerAlign="center"
      className="relative"
      backdrop={
        <div className="skills-stack-bg" aria-hidden>
          <div className="skills-stack-bg__inner">
            <span className="skills-stack-bg__label">
              <StackLabel />
              <span className="skills-stack-bg__accent" />
            </span>
          </div>
        </div>
      }
    >
      <div className="skills-stack-stage">
        <div className="skills-stack">
          {skillsRows.map((row, rowIndex) => (
            <div key={rowIndex} className="skills-stack__row">
              {row.map((skill, index) => (
                <SkillStackItem
                  key={skill.name}
                  skill={skill}
                  index={rowIndex * 6 + index}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
