"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";

type AboutPortraitLightboxProps = {
  open: boolean;
  onClose: () => void;
  src: string;
  alt: string;
};

export function AboutPortraitLightbox({
  open,
  onClose,
  src,
  alt,
}: AboutPortraitLightboxProps) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-6 backdrop-blur-sm"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-h-[85vh] w-full max-w-md"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute -right-2 -top-2 z-10 rounded-full border border-border bg-background p-2 text-foreground shadow-lg"
              aria-label="Fermer"
            >
              <X className="size-4" />
            </button>
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-border">
              <Image src={src} alt={alt} fill className="object-cover object-[center_18%]" sizes="(max-width: 768px) 90vw, 28rem" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
