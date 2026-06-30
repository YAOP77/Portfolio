"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/lib/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { useLang } from "@/lib/lang-context";

const socialIcons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
} as const;

export function Footer() {
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { lang, t } = useLang();

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowScrollTop(entry.isIntersecting),
      { threshold: 0.1 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <footer ref={footerRef} className="border-t border-border py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={`footer-rights-${lang}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-sm text-muted"
            >
              © {year} {siteConfig.name}. {t.footer.rights}
            </motion.p>
          </AnimatePresence>
          <div className="flex items-center gap-4">
            {(Object.entries(siteConfig.social) as [keyof typeof socialIcons, string][]).map(
              ([key, href]) => {
                const Icon = socialIcons[key];
                return (
                  <Link
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg p-2 text-muted transition-colors hover:bg-surface hover:text-foreground"
                    aria-label={key}
                  >
                    <Icon className="size-[18px]" />
                  </Link>
                );
              },
            )}
          </div>
        </div>
      </footer>

      {/* Bouton scroll-to-top — apparaît quand le footer est visible */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scroll-top"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={scrollToTop}
            aria-label={t.footer.scrollTop}
            className="fixed bottom-6 right-6 z-50 flex size-10 cursor-pointer items-center justify-center border border-border bg-background text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <ArrowUp className="size-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
