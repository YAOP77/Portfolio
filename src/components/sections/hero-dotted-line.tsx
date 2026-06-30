"use client";

import { useEffect, useRef } from "react";

type Dot = {
  rx: number; ry: number;
  x: number;  y: number;
  vx: number; vy: number;
};

const MOUSE_RADIUS = 90;
const SPRING       = 0.10;
const DAMPING      = 0.72;
const DOT_R        = 2.0;
const SPACING      = 6;    // px entre les points le long de la courbe
const NUM_LINES    = 10;   // nombre de lignes parallèles (épaisseur de la bande)
const LINE_GAP     = 22;   // px entre lignes — empilement VERTICAL
const NOISE        = 7;    // légère irrégularité (< LINE_GAP pour garder la forme)

function getAccentRgb(): [number, number, number] {
  const el = document.createElement("span");
  el.style.cssText =
    "position:fixed;top:-9999px;left:-9999px;color:var(--accent);pointer-events:none;";
  document.body.appendChild(el);
  const raw = getComputedStyle(el).color;
  document.body.removeChild(el);
  const m = raw.match(/\d+/g);
  return m ? [+m[0], +m[1], +m[2]] : [0, 180, 80];
}

function sampleCubic(
  x0: number, y0: number,
  x1: number, y1: number,
  x2: number, y2: number,
  x3: number, y3: number,
  n: number,
): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    pts.push([
      u*u*u*x0 + 3*u*u*t*x1 + 3*u*t*t*x2 + t*t*t*x3,
      u*u*u*y0 + 3*u*u*t*y1 + 3*u*t*t*y2 + t*t*t*y3,
    ]);
  }
  return pts;
}

export function HeroDottedLine() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse     = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameId = 0;
    let dots: Dot[] = [];
    let cr = 0, cg = 0, cb = 0;

    const init = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const { width: W, height: H } = parent.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width  = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      canvas.style.width  = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      [cr, cg, cb] = getAccentRgb();
      dots = [];

      /*
       * Tracé de la courbe centrale — reproduit l'annotation verte :
       *   - Part du BORD GAUCHE à ~58% de hauteur
       *   - Monte en arc vers le COIN HAUT-DROIT
       *   - Passe derrière les titres "Pascal Yao / Développeur"
       */
      const n = Math.round(Math.hypot(W * 1.1, H * 0.65) / SPACING);

      for (let l = 0; l < NUM_LINES; l++) {
        // Empilement VERTICAL : chaque ligne est décalée vers le bas
        // (la courbe va principalement vers la droite, donc ⊥ = vertical)
        const yOffset = (l - (NUM_LINES - 1) / 2) * LINE_GAP;

        const path = sampleCubic(
          W * 0.0,   H * 0.58 + yOffset,  // P0 — bord gauche, mi-hauteur
          W * 0.30,  H * 0.22 + yOffset,  // P1 — tire vers le haut-centre
          W * 0.75,  H * 0.02 + yOffset,  // P2 — s'aplatit en haut à droite
          W * 1.02,  H * 0.0  + yOffset,  // P3 — haut-droit (légèrement hors-écran)
          n,
        );

        for (const [rx, ry] of path) {
          // Légère irrégularité organique (bien < LINE_GAP pour garder la structure)
          const jx = (Math.random() - 0.5) * NOISE;
          const jy = (Math.random() - 0.5) * NOISE;
          dots.push({ rx: rx + jx, ry: ry + jy, x: rx + jx, y: ry + jy, vx: 0, vy: 0 });
        }
      }
    };

    const tick = () => {
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;
      ctx.clearRect(0, 0, W, H);

      const { x: mx, y: my } = mouse.current;

      for (const d of dots) {
        // Ressort vers la position de repos
        d.vx += (d.rx - d.x) * SPRING;
        d.vy += (d.ry - d.y) * SPRING;

        // Répulsion souris
        const dx   = d.x - mx;
        const dy   = d.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_RADIUS && dist > 0) {
          const force = ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) ** 1.5 * 7;
          d.vx += (dx / dist) * force;
          d.vy += (dy / dist) * force;
        }

        d.vx *= DAMPING;
        d.vy *= DAMPING;
        d.x  += d.vx;
        d.y  += d.vy;

        const displaced = Math.min(1, Math.hypot(d.x - d.rx, d.y - d.ry) / 28);
        ctx.globalAlpha = 0.40 + displaced * 0.45;
        ctx.fillStyle   = `rgb(${cr},${cg},${cb})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, DOT_R + displaced * 1.0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      frameId = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => { mouse.current = { x: -9999, y: -9999 }; };

    init();
    frameId = requestAnimationFrame(tick);

    // Pause le RAF quand le canvas n'est plus visible (user scrollé plus bas)
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!frameId) frameId = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    }, { threshold: 0 });
    io.observe(canvas.parentElement ?? canvas);

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    const ro = new ResizeObserver(init);
    ro.observe(canvas.parentElement ?? canvas);

    return () => {
      cancelAnimationFrame(frameId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      aria-hidden
    />
  );
}
