"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/lib/site";
import { Section } from "@/components/ui/section";
import { ProjectStackBadges } from "@/components/sections/project-stack-badges";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ProjectsPreviewStack } from "@/components/sections/projects-preview-stack";
import { usePinnedScrollIndex } from "@/hooks/use-pinned-scroll-index";
import { cn } from "@/lib/utils";

const CRAFT_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const LIST_TRANSITION_MS = 1100;
const PIN_STEP_VH = 85;
const PROJECT_LINK_CLASS =
  "group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-300 ease-out hover:text-accent";
const PROJECT_LINK_ICON_CLASS =
  "size-4 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1";

const MOBILE_IMAGE_ENTER = {
  hidden: { opacity: 0, x: -56 },
  visible: { opacity: 1, x: 0 },
};

export function Projects() {
  const pinRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const pinHeightVh =
    projects.length <= 1 ? 100 : (projects.length - 1) * PIN_STEP_VH + 100;

  const { progressRef, activeIndex, scrollToIndex, setActiveIndex } =
    usePinnedScrollIndex(pinRef, projects.length, { stepVh: PIN_STEP_VH });

  return (
    <Section
      id="projects"
      title="Projets"
      subtitle="Réalisations récentes"
      headerAlign="center"
      className="projects-section"
      headerClassName="mb-6 md:mb-8"
    >
      {/* Mobile : liste classique */}
      <div className="divide-y divide-border lg:hidden">
        {projects.map((project, index) => (
          <ScrollReveal key={project.title} delay={index * 100}>
            <article className="py-8">
              <h3 className="text-xl font-semibold tracking-tight text-accent">
                {project.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <ProjectStackBadges
                stack={project.stack}
                className="mt-4 flex flex-wrap gap-2"
              />
              <Link
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={PROJECT_LINK_CLASS}
              >
                Voir le projet
                <ArrowUpRight className={PROJECT_LINK_ICON_CLASS} />
              </Link>
              <motion.div
                className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-border/80"
                initial={reducedMotion ? false : "hidden"}
                whileInView={reducedMotion ? undefined : "visible"}
                viewport={{ once: true, margin: "-40px" }}
                variants={MOBILE_IMAGE_ENTER}
                transition={{
                  duration: 0.62,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Image
                  src={project.image}
                  alt={`Aperçu du projet ${project.title}`}
                  fill
                  className="object-cover object-top"
                  sizes="100vw"
                />
              </motion.div>
            </article>
          </ScrollReveal>
        ))}
      </div>

      {/* Desktop : scroll pin Craftwork */}
      <div
        ref={pinRef}
        className="relative -mx-6 hidden lg:block lg:-mx-0"
        style={{ height: `${pinHeightVh}vh` }}
      >
        <div className="projects-pin sticky top-0 h-svh">
          <ProjectsPreviewStack
            projects={projects}
            activeIndex={activeIndex}
            scrollContainerRef={pinRef}
            progressRef={progressRef}
          />
          <div className="projects-pin__inner">
            <div className="projects-pin__list divide-y divide-border">
              {projects.map((project, index) => {
                const isActive = activeIndex === index;

                return (
                  <article
                    key={project.title}
                    className={cn(
                      "py-9 transition-all xl:py-10",
                      isActive && "lg:py-11",
                    )}
                    style={{
                      transitionDuration: `${LIST_TRANSITION_MS}ms`,
                      transitionTimingFunction: CRAFT_EASE,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIndex(index);
                        scrollToIndex(index);
                      }}
                      className="w-full text-left"
                    >
                      <h3
                        className={cn(
                          "font-semibold tracking-tight transition-all",
                          isActive
                            ? "text-xl text-accent xl:text-2xl xl:leading-tight"
                            : "text-lg text-accent/55 hover:text-accent xl:text-xl",
                        )}
                        style={{
                          transitionDuration: `${LIST_TRANSITION_MS}ms`,
                          transitionTimingFunction: CRAFT_EASE,
                        }}
                      >
                        {project.title}
                      </h3>
                    </button>

                    <div
                      className={cn(
                        "grid transition-all",
                        isActive
                          ? "mt-5 grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      )}
                      style={{
                        transitionDuration: `${LIST_TRANSITION_MS}ms`,
                        transitionTimingFunction: CRAFT_EASE,
                      }}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-md text-base leading-relaxed text-muted">
                          {project.description}
                        </p>
                        <ProjectStackBadges
                          stack={project.stack}
                          className="mt-4 flex flex-wrap gap-2"
                        />
                        <Link
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={PROJECT_LINK_CLASS}
                        >
                          Voir le projet
                          <ArrowUpRight className={PROJECT_LINK_ICON_CLASS} />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
