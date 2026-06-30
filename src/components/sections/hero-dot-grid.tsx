"use client";

import { useEffect, useRef } from "react";

type Dot = { rx: number; ry: number; x: number; y: number; vx: number; vy: number; alpha: number };

const MOUSE_RADIUS = 85;
const SPRING       = 0.11;
const DAMPING      = 0.74;
const GRID         = 24;
const DOT_R        = 1.3;

function getFgRgb(): [number, number, number] {
  const el = document.createElement("span");
  el.style.cssText = "position:fixed;top:-9999px;color:var(--foreground);pointer-events:none;";
  document.body.appendChild(el);
  const raw = getComputedStyle(el).color;
  document.body.removeChild(el);
  const m = raw.match(/\d+/g);
  return m ? [+m[0], +m[1], +m[2]] : [255, 255, 255];
}

export function HeroDotGrid() {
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

    const readColor = () => { [cr, cg, cb] = getFgRgb(); };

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

      readColor();
      dots = [];

      for (let x = GRID / 2; x <= W; x += GRID) {
        for (let y = GRID / 2; y <= H; y += GRID) {
          // Fade: invisible on left, fully visible on right (mirrors CSS mask)
          const t = Math.max(0, Math.min(1, (x - W * 0.28) / (W * 0.44)));
          const alpha = t * 0.32; // max 32% — visible in both light & dark
          if (alpha < 0.02) continue;
          dots.push({ rx: x, ry: y, x, y, vx: 0, vy: 0, alpha });
        }
      }
    };

    const tick = () => {
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;
      ctx.clearRect(0, 0, W, H);

      const { x: mx, y: my } = mouse.current;

      for (const d of dots) {
        // Spring back to rest
        d.vx += (d.rx - d.x) * SPRING;
        d.vy += (d.ry - d.y) * SPRING;

        // Mouse repulsion
        const dx   = d.x - mx;
        const dy   = d.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_RADIUS && dist > 0) {
          const force = ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) ** 2 * 6;
          d.vx += (dx / dist) * force;
          d.vy += (dy / dist) * force;
        }

        d.vx *= DAMPING;
        d.vy *= DAMPING;
        d.x  += d.vx;
        d.y  += d.vy;

        // Dot grows slightly when displaced
        const disp = Math.min(1, Math.hypot(d.x - d.rx, d.y - d.ry) / 20);
        ctx.globalAlpha = Math.min(0.75, d.alpha + disp * 0.35);
        ctx.fillStyle   = `rgb(${cr},${cg},${cb})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, DOT_R + disp * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      frameId = requestAnimationFrame(tick);
    };

    const onMove  = (e: MouseEvent) => {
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

    // Re-read color when theme changes (dark ↔ light)
    const mo = new MutationObserver(readColor);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    const ro = new ResizeObserver(init);
    ro.observe(canvas.parentElement ?? canvas);

    return () => {
      cancelAnimationFrame(frameId);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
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
