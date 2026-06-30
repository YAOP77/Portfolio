import * as React from "react";

interface SectionDividerProps {
  side?: "left" | "right" | "both";
}

export function SectionDivider({ side = "both" }: SectionDividerProps) {
  return (
    <div aria-hidden className="pointer-events-none relative flex justify-center px-6 py-0">
      <div className="relative h-0 w-full max-w-[95%]">
        {/* Horizontal line — extent depends on side */}
        <div
          className="absolute top-0 h-px bg-foreground/25"
          style={{
            left:  side === "right" ? "50%"  : "-2rem",
            right: side === "left"  ? "50%"  : "-2rem",
          }}
        />

        {/* Left tick */}
        {(side === "left" || side === "both") && (
          <div className="absolute left-0 top-0 h-4 w-px -translate-y-1/2 bg-foreground/45" />
        )}

        {/* Right tick */}
        {(side === "right" || side === "both") && (
          <div className="absolute right-0 top-0 h-4 w-px -translate-y-1/2 bg-foreground/45" />
        )}
      </div>
    </div>
  );
}
