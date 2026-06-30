import { cn } from "@/lib/utils";
import { forwardRef, type ReactNode } from "react";

type SectionProps = {
  id?: string;
  title: string;
  subtitle?: string;
  subtitleId?: string;
  className?: string;
  headerClassName?: string;
  subtitleClassName?: string;
  headerAlign?: "left" | "center";
  backdrop?: ReactNode;
  children: ReactNode;
};

export const Section = forwardRef<HTMLElement, SectionProps>(function Section(
  {
    id,
    title,
    subtitle,
    subtitleId,
    className,
    headerClassName,
    subtitleClassName,
    headerAlign = "left",
    backdrop,
    children,
  },
  ref,
) {
  return (
    <section
      ref={ref}
      id={id}
      className={cn("scroll-mt-24 overflow-x-clip py-24 md:py-32", className)}
    >
      {backdrop}
      <div className="relative z-[1] mx-auto max-w-6xl px-6">
        <header
          className={cn(
            "mb-12 md:mb-16",
            headerAlign === "center"
              ? "mx-auto max-w-3xl text-center"
              : "max-w-2xl",
            headerClassName,
          )}
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            {title}
          </p>
          {subtitle && (
            <h2
              id={subtitleId}
              className={cn(
                "text-3xl font-semibold tracking-tight text-foreground md:text-4xl",
                subtitleClassName,
              )}
            >
              {subtitle}
            </h2>
          )}
        </header>
        {children}
      </div>
    </section>
  );
});
