"use client";

import type { SkillItem } from "@/lib/skills";
import { SkillIcon } from "@/components/ui/skill-icon";
import { cn } from "@/lib/utils";

export function SkillBadge({
  skill,
  className,
}: {
  skill: SkillItem;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "group/skill inline-flex items-center gap-1.5 rounded-2xl border border-accent/20 bg-transparent px-3 py-1.5 text-xs font-normal text-foreground/90",
        "transition-all duration-300 ease-out",
        "hover:border-accent/38 hover:shadow-[0_0_12px_rgb(0_80_33/0.14)]",
        "active:scale-[0.99]",
        className,
      )}
    >
      <SkillIcon skill={skill} size={15} />
      {skill.name}
    </span>
  );
}
