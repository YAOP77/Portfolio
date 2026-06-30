"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { generateContactWarpBeams } from "@/components/sections/contact-warp-beams";
import "./contact-warp.css";

const SIDES = ["top", "right", "bottom", "left"] as const;

type ContactWarpProps = {
  children: ReactNode;
};

export function ContactWarp({ children }: ContactWarpProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const warpRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const warp = warpRef.current;
    const panel = panelRef.current;
    if (!scene || !warp || !panel) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    warp.style.setProperty("--warp-reduced", reduced ? "0" : "1");

    generateContactWarpBeams(warp);

    const sync = () => {
      scene.style.setProperty("--panel-h", `${panel.offsetHeight}px`);
    };

    sync();

    // Enable CSS height transition only after initial measurement to avoid animating from fallback
    requestAnimationFrame(() => {
      scene.classList.add("contact-warp-scene--ready");
    });

    const ro = new ResizeObserver(sync);
    ro.observe(panel);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={sceneRef} className="contact-warp-scene">
      <div className="contact-warp__wrapper" aria-hidden>
        <div ref={warpRef} className="contact-warp__warp">
          {SIDES.map((side) => (
            <div
              key={side}
              className={`contact-warp__side contact-warp__side--${side}`}
            />
          ))}
        </div>
      </div>
      <article ref={panelRef} className="contact-warp__panel">
        {children}
      </article>
    </div>
  );
}
