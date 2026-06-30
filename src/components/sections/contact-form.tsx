"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { SweepButton } from "@/components/ui/sweep-button";
import { useLang } from "@/lib/lang-context";
import "./contact-form.css";

export function ContactForm() {
  const reducedMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);
  const { lang, t } = useLang();
  const f = t.contact.form;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {submitted ? (
        <motion.div
          key="success"
          className="contact-form__success"
          initial={reducedMotion ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="contact-form__success-icon"
            aria-hidden
            initial={reducedMotion ? false : { scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <CheckCircle2 />
          </motion.span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={`success-title-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="contact-form__success-title">
              {f.successTitle}
            </motion.p>
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={`success-text-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="contact-form__success-text">
              {f.successText}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          className="contact-form"
          onSubmit={handleSubmit}
          exit={reducedMotion ? undefined : { opacity: 0, y: -10, filter: "blur(4px)" }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <header className="contact-form__head">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={`form-eyebrow-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="contact-form__eyebrow">
                {f.eyebrow}
              </motion.p>
            </AnimatePresence>
            <AnimatePresence mode="wait" initial={false}>
              <motion.h3 key={`form-title-${lang}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }} className="contact-form__title">
                {f.title}
              </motion.h3>
            </AnimatePresence>
          </header>

          <div className="contact-form__fields">
            <div className="contact-form__row contact-form__row--split">
              <label className="contact-form__field">
                <span className="contact-form__label">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={`label-name-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="inline-block">{f.labelName}</motion.span>
                  </AnimatePresence>
                  {" "}<span className="contact-form__required" aria-label="requis">*</span>
                </span>
                <input
                  className="contact-form__control"
                  type="text"
                  name="name"
                  placeholder={f.placeholderName}
                  required
                />
              </label>
              <label className="contact-form__field">
                <span className="contact-form__label">
                  Email <span className="contact-form__required" aria-label="requis">*</span>
                </span>
                <input
                  className="contact-form__control"
                  type="email"
                  name="email"
                  placeholder={f.placeholderEmail}
                  required
                />
              </label>
            </div>

            <label className="contact-form__field">
              <span className="contact-form__label">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={`label-subject-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="inline-block">{f.labelSubject}</motion.span>
                </AnimatePresence>
                {" "}<span className="contact-form__required" aria-label="requis">*</span>
              </span>
              <div className="contact-form__select-wrapper">
                <select
                  className="contact-form__control contact-form__control--select"
                  name="subject"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>{f.selectDefault}</option>
                  {f.options.map((opt, i) => (
                    <option key={i} value={i === 0 ? "freelance" : i === 1 ? "full-time" : i === 2 ? "international" : "startup"}>
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="contact-form__select-icon" aria-hidden />
              </div>
            </label>

            <label className="contact-form__field contact-form__field--message">
              <span className="contact-form__label">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={`label-msg-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="inline-block">{f.labelMessage}</motion.span>
                </AnimatePresence>
              </span>
              <textarea
                className="contact-form__control contact-form__control--textarea"
                name="message"
                placeholder={f.placeholderMessage}
                required
              />
            </label>
          </div>

          <footer className="contact-form__footer">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={`form-hint-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="contact-form__hint">
                {f.hint}
              </motion.p>
            </AnimatePresence>
            <SweepButton type="submit" variant="accent" className="contact-form__submit">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={`form-submit-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="inline-block">
                  {f.submit}
                </motion.span>
              </AnimatePresence>
            </SweepButton>
          </footer>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
