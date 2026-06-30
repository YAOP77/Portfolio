"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

// Logo 28px ≈ hauteur visuelle de text-2xl (24px font / 32px line-height)
// Bloc final [Logo 28px] [gap 8px] [Yao Pascal ~130px] ≈ 166px
// Logo center final  : -(166/2 - 28/2) = -69px
// Texte center final : +(166/2 - 130/2) = +18px
const LOGO_SIZE    = 28;
const LOGO_FINAL_X = -69;
const TEXT_FINAL_X = 18;
// Retour depuis juste à gauche de la position finale (≈ 45px de glissement)
const LOGO_RETURN_X = LOGO_FINAL_X - 45; // -114

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeInOut" }}
        >
          {/* ── Logo ──────────────────────────────────────────────────────────
              Phase 1 (0 → 0.16)  : apparaît au centre (blur → net)
              Phase 2 (0.16→0.44) : MAINTIEN bien visible au centre
              Phase 3 (0.44→0.62) : glisse gauche + flou → disparaît
              Phase 4 (0.62→0.80) : invisible en transit
              Phase 5 (0.80→1.0)  : réapparaît depuis -114 → -69 (45px)     */}
          <motion.div
            className="absolute"
            initial={{ x: 0, opacity: 0, filter: "blur(8px)" }}
            animate={{
              x:       [0,           0,           0,           -220,         LOGO_RETURN_X, LOGO_FINAL_X],
              opacity: [0,           1,           1,           0,             0,             1           ],
              filter:  ["blur(8px)", "blur(0px)", "blur(0px)", "blur(28px)", "blur(28px)",  "blur(0px)" ],
            }}
            transition={{
              times:    [0, 0.16, 0.44, 0.62, 0.80, 1],
              duration: 4.6,
              delay:    0.3,
              ease:     "easeInOut",
            }}
            onAnimationComplete={() => setTimeout(() => setVisible(false), 700)}
          >
            <div className="relative" style={{ width: LOGO_SIZE, height: LOGO_SIZE }}>
              <Image
                src="/Logo/YP-Logo.png"
                alt="YP"
                fill
                priority
                style={{ objectFit: "contain" }}
              />
            </div>
          </motion.div>

          {/* ── "Yao Pascal" ──────────────────────────────────────────────────
              Reste invisible tant que le logo est au centre.
              Apparaît seulement quand le logo entre dans le mask flou
              à gauche (≈ t = delai logo 0.3s + 0.44 * 4.6s = 2.32s),
              puis sort du mask flou côté gauche → glisse vers la droite. */}
          <motion.span
            className="absolute select-none whitespace-nowrap text-2xl font-semibold tracking-tight text-foreground"
            initial={{ x: -60, opacity: 0, filter: "blur(24px)" }}
            animate={{ x: TEXT_FINAL_X, opacity: 1, filter: "blur(0px)" }}
            transition={{
              duration: 1,
              delay:    2.32,
              ease:     [0, 0, 0.2, 1],
            }}
          >
            Yao Pascal
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
