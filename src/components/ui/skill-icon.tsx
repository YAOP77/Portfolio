"use client";

import "@/lib/icons-setup";
import { Icon } from "@iconify/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import type { SkillItem } from "@/lib/skills";

type SkillIconProps = {
  skill: SkillItem;
  size?: number;
};

export function SkillIcon({ skill, size = 16 }: SkillIconProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isLight = mounted && resolvedTheme === "light";
  const icon = isLight && skill.iconLight ? skill.iconLight : skill.icon;
  const color = isLight && skill.colorLight ? skill.colorLight : skill.color;

  return (
    <Icon
      icon={icon}
      width={size}
      height={size}
      aria-hidden
      className="shrink-0"
      style={color ? { color } : undefined}
    />
  );
}
