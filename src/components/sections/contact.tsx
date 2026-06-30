"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Section } from "@/components/ui/section";
import { ContactWarp } from "@/components/sections/contact-warp";
import { ContactForm } from "@/components/sections/contact-form";
import { useLang } from "@/lib/lang-context";

export function Contact() {
  const { lang, t } = useLang();
  const c = t.contact;

  return (
    <Section
      id="contact"
      title="Contact"
      subtitle={c.subtitle}
      headerAlign="center"
      className="pt-12 md:pt-16"
    >
      <div className="contact-section__focus">
        <div className="contact-section__meta mx-auto max-w-xl text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={`contact-desc-${lang}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }} className="text-sm leading-relaxed text-muted">
              {c.description} {siteConfig.location}. {c.availability}
            </motion.p>
          </AnimatePresence>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 max-sm:flex-col max-sm:gap-2.5">
            <a
              href={`mailto:${siteConfig.email}`}
              className="site-btn-sweep site-btn-sweep--secondary site-btn-sweep--md site-btn-sweep--contact-cta"
            >
              <span className="site-btn-sweep__inner">
                <Mail className="size-4 shrink-0" aria-hidden />
                {siteConfig.email}
              </span>
            </a>
            <a
              href="/cv/pascal-yao-cv.pdf"
              download
              className="site-btn-sweep site-btn-sweep--cv site-btn-sweep--md site-btn-sweep--contact-cta"
            >
              <span className="site-btn-sweep__inner">
                <Download className="size-4 shrink-0" aria-hidden />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={`cv-btn-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="inline-block">
                    {c.downloadCv}
                  </motion.span>
                </AnimatePresence>
              </span>
            </a>
          </div>
        </div>

        <div className="contact-section__stage">
          <ContactWarp>
            <ContactForm />
          </ContactWarp>
        </div>
      </div>
    </Section>
  );
}
