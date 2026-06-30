import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import "./sweep-button.css";

export type SweepButtonVariant = "accent" | "pricing" | "secondary";

type SweepButtonProps = {
  href?: string;
  variant?: SweepButtonVariant;
  size?: "sm" | "md" | "lg";
  showArrow?: boolean;
  header?: boolean;
  className?: string;
  children: ReactNode;
  external?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variantClass: Record<SweepButtonVariant, string> = {
  accent: "site-btn-sweep--accent",
  pricing: "site-btn-sweep--pricing",
  secondary: "site-btn-sweep--secondary",
};

const sizeClass = {
  sm: "site-btn-sweep--sm",
  md: "site-btn-sweep--md",
  lg: "site-btn-sweep--lg",
};

/**
 * @example
 * <SweepButton href="#waitlist" variant="accent" showArrow>
 *   Rejoindre la waitlist
 * </SweepButton>
 *
 * @example
 * <SweepButton href="#solution" variant="accent" showArrow>
 *   Découvrir la solution
 * </SweepButton>
 *
 * @example
 * <SweepButton href="#about" variant="accent">
 *   En savoir plus
 * </SweepButton>
 */
export function SweepButton({
  href,
  variant = "accent",
  size = "md",
  showArrow = false,
  header = false,
  className,
  children,
  external,
  type = "button",
  onClick,
  ...props
}: SweepButtonProps) {
  const classes = cn(
    "site-btn-sweep",
    variantClass[variant],
    sizeClass[size],
    header && "site-btn-header-sweep",
    className,
  );

  const inner = (
    <span className="site-btn-sweep__inner">
      {children}
      {showArrow && (
        <ArrowRight className="site-btn-sweep__arrow h-4 w-4" aria-hidden />
      )}
    </span>
  );

  if (href) {
    const linkOnClick = onClick as AnchorHTMLAttributes<HTMLAnchorElement>["onClick"];
    return (
      <Link
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={linkOnClick}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {inner}
    </button>
  );
}
