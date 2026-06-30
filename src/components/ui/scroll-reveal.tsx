"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef } from "react";

type ScrollRevealProps = ComponentPropsWithoutRef<"div"> & {
  delay?: number;
};

export function ScrollReveal({
  delay = 0,
  className,
  children,
  style,
  ...props
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={cn("animate-scroll-reveal", isVisible && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </div>
  );
}
