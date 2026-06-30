"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Menu, X, ChevronDown, ChevronRight,
  Monitor, Sun, Moon, Download,
} from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/lang-context";
import { SweepButton } from "@/components/ui/sweep-button";

const VISIBLE_NAV_COUNT = 3;

function FadeText({ text, className }: { text: string; className?: string }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={text}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -5 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {text}
      </motion.span>
    </AnimatePresence>
  );
}

const NAV_ITEM_VARIANTS = {
  hidden:  { opacity: 0, x: -14 },
  visible: { opacity: 1, x: 0,  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Header() {
  const [scrolled,       setScrolled]       = useState(false);
  const [mobileOpen,     setMobileOpen]     = useState(false);
  const [mounted,        setMounted]        = useState(false);
  const [apparenceOpen,  setApparenceOpen]  = useState(false);
  const { theme, resolvedTheme, setTheme }  = useTheme();
  const { lang, setLang, t }                = useLang();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const visibleNav  = t.nav.slice(0, VISIBLE_NAV_COUNT);
  const overflowNav = t.nav.slice(VISIBLE_NAV_COUNT);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      {/* ── Top bar ──────────────────────────────────────────────────────────── */}
      <div className="relative z-[60] mx-auto flex h-16 max-w-6xl items-center px-6">

        {/* Logo */}
        <Link href="#" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
          <div className="relative shrink-0" style={{ width: 32, height: 32 }}>
            <Image src="/Logo/YP-Logo.png" alt="Yao Pascal logo" fill style={{ objectFit: "contain" }} />
          </div>
          <span className="text-sm font-semibold tracking-tight text-foreground">Yao Pascal</span>
        </Link>

        {/* Desktop nav — centré */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {visibleNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors duration-200 hover:text-accent"
            >
              <FadeText text={item.label} />
            </Link>
          ))}

          {overflowNav.length > 0 && (
            <div className="group/more relative">
              <button
                type="button"
                className="flex cursor-pointer items-center gap-1.5 text-sm text-muted transition-colors duration-200 hover:text-accent"
              >
                <FadeText text={t.header.explore} />
                <ChevronDown size={13} className="transition-transform duration-200 group-hover/more:rotate-180" />
              </button>

              <div className={cn(
                "absolute right-0 top-full min-w-[15rem] pt-3",
                "pointer-events-none translate-y-1 opacity-0 transition-all duration-200",
                "group-hover/more:pointer-events-auto group-hover/more:translate-y-0 group-hover/more:opacity-100",
              )}>
                <div className="overflow-hidden rounded-none border border-border bg-background py-1 shadow-xl">
                  {overflowNav.map((item) => (
                    <Link key={item.href} href={item.href}
                      className="flex items-center px-4 py-2.5 text-sm text-muted transition-colors duration-150 hover:bg-surface hover:text-foreground">
                      <FadeText text={item.label} />
                    </Link>
                  ))}
                  <a href="/cv/pascal-yao-cv.pdf" download
                    className="flex cursor-pointer items-center gap-3 px-4 py-2.5 text-sm text-muted transition-colors duration-150 hover:bg-surface hover:text-foreground">
                    <Download size={14} className="shrink-0" />
                    <FadeText text={t.header.downloadCv} />
                  </a>

                  <div className="mx-3 my-1.5 h-px bg-border" />

                  {mounted && (
                    <>
                      <button type="button"
                        onClick={() => setApparenceOpen((o) => !o)}
                        className="flex w-full cursor-pointer items-center justify-between px-4 py-2.5 transition-colors duration-150 hover:bg-surface">
                        <div className="flex items-center gap-3">
                          <Monitor size={15} className="shrink-0 text-muted" />
                          <span className="text-sm text-muted"><FadeText text={t.header.appearance} /></span>
                        </div>
                        <ChevronDown size={13} className={cn(
                          "text-muted/60 transition-transform duration-200",
                          apparenceOpen ? "-rotate-180" : "rotate-0",
                        )} />
                      </button>
                      <div className={cn(
                        "grid overflow-hidden transition-all duration-200 ease-in-out",
                        apparenceOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}>
                        <div className="min-h-0">
                          {([
                            { key: "light",  Icon: Sun,     label: t.header.themeLight  },
                            { key: "dark",   Icon: Moon,    label: t.header.themeDark   },
                            { key: "system", Icon: Monitor, label: t.header.themeSystem },
                          ] as const).map(({ key, Icon, label }) => (
                            <button key={key} type="button"
                              onClick={() => { setTheme(key); setApparenceOpen(false); }}
                              className={cn(
                                "flex w-full cursor-pointer items-center gap-3 py-2 pl-10 pr-4 text-sm transition-colors duration-150",
                                theme === key ? "font-semibold text-foreground" : "text-muted hover:bg-surface hover:text-foreground",
                              )}>
                              <Icon size={14} className="shrink-0" />
                              <FadeText text={label} />
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  <div className="mx-3 my-1.5 h-px bg-border" />

                  <div className="px-3 pb-3 pt-1.5">
                    <p className="mb-2 px-1 text-[10px] font-semibold uppercase tracking-widest text-muted/60">
                      <FadeText text={t.header.langLabel} />
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(["FR", "EN"] as const).map((l) => (
                        <button key={l} type="button" onClick={() => setLang(l)}
                          className={cn(
                            "cursor-pointer rounded-none py-1.5 text-sm font-semibold transition-colors duration-150",
                            lang === l
                              ? "bg-foreground text-background"
                              : "border border-border text-muted hover:border-foreground/40 hover:text-foreground",
                          )}>
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Desktop CTA */}
        <div className="ml-auto hidden items-center md:flex">
          <SweepButton href="#contact" variant="accent" size="sm">
            <FadeText text={t.header.cta} />
          </SweepButton>
        </div>

        {/* Mobile burger */}
        <div className="ml-auto flex items-center md:hidden">
          <button
            type="button"
            className="relative flex size-10 items-center justify-center rounded-lg text-muted transition-colors duration-200 hover:text-foreground"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span key="close"
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0,   scale: 1   }}
                  exit={{    opacity: 0, rotate:  45, scale: 0.7 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute">
                  <X size={22} />
                </motion.span>
              ) : (
                <motion.span key="menu"
                  initial={{ opacity: 0, rotate:  45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0,   scale: 1   }}
                  exit={{    opacity: 0, rotate: -45, scale: 0.7 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute">
                  <Menu size={22} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* ── Mobile menu ──────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="mobile-backdrop"
              className="fixed inset-0 z-40 bg-background/50 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{    opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Floating card panel */}
            <motion.div
              key="mobile-panel"
              className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto md:hidden"
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0 round 16px)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0%   0 round 16px)" }}
              exit={{    opacity: 0, clipPath: "inset(0 0 100% 0 round 16px)" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Card inner */}
              <div className="mx-3 mb-3 mt-2 overflow-hidden rounded-2xl border border-border/70 bg-background/97 shadow-[0_8px_32px_rgb(0,0,0,0.12)] backdrop-blur-2xl">

                {/* Nav links */}
                <motion.nav
                  className="px-2 pt-2"
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={{
                    hidden:  {},
                    visible: { transition: { staggerChildren: 0.055, delayChildren: 0.06 } },
                  }}
                >
                  {t.nav.map((item, i) => (
                    <motion.div key={item.href} variants={NAV_ITEM_VARIANTS}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="group flex items-center justify-between rounded-xl px-4 py-3.5 transition-colors duration-200 hover:bg-surface/70 active:bg-surface"
                      >
                        <span className="text-[15px] font-medium text-foreground/80 transition-colors duration-200 group-hover:text-accent">
                          <FadeText text={item.label} />
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] tabular-nums text-muted/30">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <ChevronRight
                            size={13}
                            className="text-muted/25 transition-colors duration-200 group-hover:text-accent/50"
                          />
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </motion.nav>

                {/* Divider */}
                <div className="mx-4 my-1.5 h-px bg-border/50" />

                {/* Theme + Language */}
                {mounted && (
                  <motion.div
                    className="px-4 pb-1"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.28, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Theme */}
                    <p className="mb-2.5 mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-muted/40">
                      <FadeText text={t.header.appearance} />
                    </p>
                    <div className="grid grid-cols-3 gap-1.5">
                      {([
                        { key: "light",  Icon: Sun,     label: t.header.themeLight  },
                        { key: "dark",   Icon: Moon,    label: t.header.themeDark   },
                        { key: "system", Icon: Monitor, label: t.header.themeSystem },
                      ] as const).map(({ key, Icon, label }) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setTheme(key)}
                          className={cn(
                            "flex flex-col items-center gap-1.5 rounded-xl border py-3 text-xs font-medium transition-all duration-200",
                            resolvedTheme === key || theme === key
                              ? "border-accent/30 bg-accent/[0.07] text-accent"
                              : "border-border/60 text-muted hover:border-border hover:text-foreground",
                          )}
                        >
                          <Icon size={15} strokeWidth={1.75} />
                          {label}
                        </button>
                      ))}
                    </div>

                    {/* Language */}
                    <p className="mb-2.5 mt-4 text-[10px] font-bold uppercase tracking-[0.14em] text-muted/40">
                      <FadeText text={t.header.langLabel} />
                    </p>
                    <div className="flex gap-0 rounded-xl bg-surface/60 p-1 mb-3">
                      {(["FR", "EN"] as const).map((l) => (
                        <button
                          key={l}
                          type="button"
                          onClick={() => setLang(l)}
                          className={cn(
                            "flex-1 rounded-lg py-2.5 text-sm font-semibold transition-all duration-200",
                            lang === l
                              ? "bg-background shadow-sm text-foreground"
                              : "text-muted hover:text-foreground/70",
                          )}
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Divider */}
                <div className="mx-4 h-px bg-border/50" />

                {/* CTAs */}
                <motion.div
                  className="flex flex-col gap-2.5 px-4 pb-4 pt-3"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.36, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SweepButton
                    href="#contact"
                    variant="accent"
                    size="md"
                    showArrow
                    className="w-full justify-center"
                    onClick={() => setMobileOpen(false)}
                  >
                    <FadeText text={t.header.cta} />
                  </SweepButton>
                  <a
                    href="/cv/pascal-yao-cv.pdf"
                    download
                    className="site-btn-sweep site-btn-sweep--cv site-btn-sweep--md w-full justify-center"
                  >
                    <span className="site-btn-sweep__inner justify-center">
                      <Download size={15} className="shrink-0" />
                      <FadeText text={t.header.downloadCv} />
                    </span>
                  </a>
                </motion.div>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
