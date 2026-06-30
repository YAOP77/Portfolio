"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import "./theme-toggle.css";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <span
        className={cn("inline-block min-h-[2.25rem] w-[4.5rem]", className)}
        aria-hidden
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn("theme-switch", isDark && "theme-switch--dark", className)}
      aria-label={isDark ? "Activer le mode clair" : "Activer le mode sombre"}
    >
      <span className="theme-switch__thumb" aria-hidden />
      <span className="theme-switch__icon theme-switch__icon--sun" aria-hidden>
        <Sun size={16} strokeWidth={1.75} />
      </span>
      <span className="theme-switch__icon theme-switch__icon--moon" aria-hidden>
        <Moon size={16} strokeWidth={1.75} />
      </span>
    </button>
  );
}
