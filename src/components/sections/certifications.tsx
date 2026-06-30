"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, Lock } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { useLang } from "@/lib/lang-context";

// ─── Données ──────────────────────────────────────────────────────────────────

const CERT = {
  title: "Full Stack Web & Mobile",
  school: "Simplon Côte d'Ivoire",
  schoolHref: "https://simplon.ci/",
  year: "2025",
  description:
    "Formation pratique axée sur le développement d'applications web complètes : conception d'APIs, architecture backend, interfaces modernes et travail sur des projets collaboratifs.",
  stack: ["Nest.js", "Next.js", "TypeScript", "Docker", "PostgreSQL"],
  logo: "/Certifications/Logo-Simplon.png",
};

// ─── Variants ────────────────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
};

const cardVariants = {
  hidden:   { opacity: 0, y: 36, scale: 0.97 },
  visible:  {
    opacity: 1, y: 0, scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
      staggerChildren: 0.09,
      delayChildren: 0.22,
    },
  },
};

const rowVariants = {
  hidden:  { opacity: 0, y: 14 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

// ─── Backdrop — glow centré ───────────────────────────────────────────────────

function CertBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      <div
        className="h-[32rem] w-[32rem] opacity-35"
        style={{
          background:
            "radial-gradient(circle at center, rgb(0 80 33 / 0.18) 0%, rgb(0 80 33 / 0.05) 50%, transparent 72%)",
        }}
      />
    </div>
  );
}

// ─── Card débloquée (Simplon) ─────────────────────────────────────────────────

function ActiveCertCard() {
  const { lang, t } = useLang();
  const c = t.certifications;

  return (
    <motion.div
      variants={cardVariants}
      className="relative overflow-hidden border border-border bg-background max-sm:z-10"
    >
      {/* Barre accent gauche */}
      <div className="absolute inset-y-0 left-0 w-[3px] bg-accent" />

      {/* Logo Simplon — grand, collé coin haut-droit */}
      <div className="pointer-events-none absolute -right-2 -top-2 h-56 w-56">
        <Image
          src={CERT.logo}
          alt=""
          fill
          sizes="224px"
          className="object-contain object-right-top opacity-[0.2]"
        />
      </div>

      {/* Contenu */}
      <div className="flex h-full flex-col px-7 py-7 pl-9">

        {/* En-tête */}
        <motion.div variants={rowVariants} className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 flex-shrink-0 items-center justify-center border border-accent/30 bg-accent/[0.08]">
              <GraduationCap className="size-5 text-accent" />
            </div>
            <div>
              <h3 className="text-base font-semibold tracking-tight text-foreground leading-tight">
                {CERT.title}
              </h3>
              <p className="mt-0.5 text-xs text-muted">
                <Link
                  href={CERT.schoolHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-accent"
                >
                  {CERT.school}
                </Link>
              </p>
            </div>
          </div>
          <span className="flex-shrink-0 border border-accent/25 bg-accent/[0.07] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-accent">
            {CERT.year}
          </span>
        </motion.div>

        {/* Séparateur */}
        <motion.div variants={rowVariants} className="my-5 h-px bg-border/60" />

        {/* Description */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={`cert-desc-${lang}`}
            variants={rowVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            className="text-xs leading-relaxed text-muted"
          >
            {c.certDescription}
          </motion.p>
        </AnimatePresence>

        {/* Validation */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={`cert-valid-${lang}`}
            variants={rowVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            className="mt-3 text-xs font-medium text-foreground/60"
          >
            {c.validation}
          </motion.p>
        </AnimatePresence>

        {/* Actions */}
        <motion.div variants={rowVariants} className="mt-5 flex flex-wrap items-center gap-4">
          <button
            type="button"
            disabled
            title={c.certSoon}
            className="cursor-not-allowed text-xs font-medium text-muted/40"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={`cert-btn-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="inline-block">
                {c.viewCert}
              </motion.span>
            </AnimatePresence>
          </button>
          <Link
            href={CERT.schoolHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-xs font-medium text-foreground transition-colors duration-200 hover:text-accent"
          >
            Simplon
            <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ─── Card verrouillée ─────────────────────────────────────────────────────────

function LockedCertCard() {
  const { lang, t } = useLang();
  const c = t.certifications;

  return (
    <motion.div
      variants={cardVariants}
      className="relative overflow-hidden border border-border/30 bg-background/30"
    >
      {/* Barre gauche grisée */}
      <div className="absolute inset-y-0 left-0 w-[3px] bg-border/30" />

      <div className="flex h-full flex-col items-center justify-center px-7 py-7 pl-9 min-h-[260px]">
        <div className="flex size-10 items-center justify-center border border-border/30 bg-surface/30 mb-4">
          <Lock className="size-4 text-muted/30" />
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={`locked-soon-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="text-xs font-semibold uppercase tracking-[0.18em] text-muted/35">
            {c.comingSoon}
          </motion.p>
        </AnimatePresence>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={`locked-upcoming-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-2 text-[11px] text-muted/25 text-center max-w-[140px]">
            {c.upcoming}
          </motion.p>
        </AnimatePresence>

        {/* Lignes de placeholder */}
        <div className="mt-6 w-full space-y-2 px-4 opacity-20">
          <div className="h-1.5 w-3/4 bg-border rounded-full" />
          <div className="h-1.5 w-1/2 bg-border rounded-full" />
          <div className="mt-3 flex gap-1.5">
            {[40, 32, 28].map((w) => (
              <div key={w} className="h-5 rounded-sm bg-border" style={{ width: `${w}px` }} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Section ─────────────────────────────────────────────────────────────────

export function Certifications() {
  const reducedMotion = useReducedMotion();
  const { t } = useLang();

  return (
    <Section
      id="certifications"
      title={t.certifications.title}
      subtitle={t.certifications.subtitle}
      backdrop={<CertBackdrop />}
    >
      <motion.div
        className="relative grid grid-cols-1 gap-4 md:grid-cols-3"
        variants={containerVariants}
        initial={reducedMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <ActiveCertCard />
        {/* Carte "Prochainement" 1 — empilée derrière sur mobile */}
        <div className="max-sm:pointer-events-none max-sm:absolute max-sm:bottom-0 max-sm:left-2 max-sm:right-2 max-sm:translate-y-3 max-sm:scale-[0.97] max-sm:opacity-60">
          <LockedCertCard />
        </div>
        {/* Carte "Prochainement" 2 — encore plus derrière sur mobile */}
        <div className="max-sm:pointer-events-none max-sm:absolute max-sm:bottom-0 max-sm:left-4 max-sm:right-4 max-sm:translate-y-6 max-sm:scale-[0.94] max-sm:opacity-30">
          <LockedCertCard />
        </div>
      </motion.div>
    </Section>
  );
}
