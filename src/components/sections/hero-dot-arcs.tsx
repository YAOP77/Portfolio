"use client";

import { useEffect, useRef } from "react";

function getAccentRgb(): [number, number, number] {
  const el = document.createElement("span");
  el.style.cssText =
    "position:fixed;top:-9999px;left:-9999px;color:var(--accent);pointer-events:none;";
  document.body.appendChild(el);
  const raw = getComputedStyle(el).color;
  document.body.removeChild(el);
  const m = raw.match(/\d+/g);
  return m ? [+m[0], +m[1], +m[2]] : [0, 122, 61];
}

/** Sample a quadratic bezier curve into an array of points */
function sampleQBez(
  x0: number, y0: number,
  xc: number, yc: number,
  x1: number, y1: number,
  n = 120,
): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    pts.push([u * u * x0 + 2 * u * t * xc + t * t * x1,
              u * u * y0 + 2 * u * t * yc + t * t * y1]);
  }
  return pts;
}

/** Squared distance from (px,py) to its nearest point on a polyline */
function minDistSq(px: number, py: number, pts: Array<[number, number]>): number {
  let min = Infinity;
  for (const [x, y] of pts) {
    const d = (px - x) ** 2 + (py - y) ** 2;
    if (d < min) min = d;
  }
  return min;
}

/**
 * Two halftone wings — left and right — made of a dense dot grid whose
 * dot size falls off with distance from a curved arc spine on each side.
 * The arcs are concave inward (like parentheses), widest at mid-height,
 * narrowing toward the top and bottom corners.
 */
export function HeroDotArcs() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const { width: W, height: H } = parent.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;

      canvas.width  = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      canvas.style.width  = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const [r, g, b] = getAccentRgb();

      /*
       * LEFT arc spine — concave shape facing right (like "(")
       *   starts at top-left corner, bulges to ~20% width at mid-height,
       *   returns to bottom-left corner.
       *
       * RIGHT arc spine — mirror (")")
       */
      const leftArc  = sampleQBez(0, 0,  W * 0.22, H * 0.5,  0, H);
      const rightArc = sampleQBez(W, 0,  W * 0.78, H * 0.5,  W, H);

      const GRID    = 18;    // dot spacing in px
      const MAX_R   = 5.2;   // largest dot radius
      const SIGMA   = 105;   // gaussian spread around arc spine
      const SIGMA2  = SIGMA * SIGMA;
      const CUTOFF2 = (SIGMA * 3.0) ** 2;

      for (let x = 0; x <= W; x += GRID) {
        for (let y = 0; y <= H; y += GRID) {
          const dL = minDistSq(x, y, leftArc);
          const dR = minDistSq(x, y, rightArc);
          const dSq = Math.min(dL, dR);

          if (dSq > CUTOFF2) continue;

          const strength = Math.exp(-dSq / (2 * SIGMA2));
          if (strength < 0.032) continue;

          const dotR  = MAX_R * Math.sqrt(strength);
          const alpha = Math.min(0.80, strength * 0.85);

          ctx.globalAlpha = alpha;
          ctx.fillStyle   = `rgb(${r},${g},${b})`;
          ctx.beginPath();
          ctx.arc(x, y, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
    };

    render();

    const ro = new ResizeObserver(render);
    ro.observe(canvas.parentElement ?? canvas);
    return () => ro.disconnect();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      aria-hidden
    />
  );
}
