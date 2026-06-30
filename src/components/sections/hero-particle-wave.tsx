"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
};

const MOUSE_RADIUS = 130;
const CONNECTION_DIST = 100;
const CONN_DIST_SQ = CONNECTION_DIST * CONNECTION_DIST;

function getAccentRgb(): [number, number, number] {
  const el = document.createElement("span");
  el.style.cssText = "position:fixed;top:-9999px;left:-9999px;color:var(--accent);pointer-events:none;";
  document.body.appendChild(el);
  const raw = getComputedStyle(el).color;
  document.body.removeChild(el);
  const m = raw.match(/\d+/g);
  return m ? [+m[0], +m[1], +m[2]] : [0, 122, 61];
}

export function HeroParticleWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;
    let particles: Particle[] = [];
    let cr = 0, cg = 0, cb = 0;

    const init = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const { width, height } = parent.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      [cr, cg, cb] = getAccentRgb();

      const count = Math.max(50, Math.floor((width * height) / 12000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.35,
        size: 0.8 + Math.random() * 2,
        alpha: 0.18 + Math.random() * 0.38,
      }));
    };

    const draw = () => {
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;
      ctx.clearRect(0, 0, W, H);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const active = mx >= 0 && mx <= W && my >= 0 && my <= H;

      if (!reducedMotion) {
        for (const p of particles) {
          // Mouse repulsion
          if (active) {
            const dx = p.x - mx;
            const dy = p.y - my;
            const distSq = dx * dx + dy * dy;
            if (distSq < MOUSE_RADIUS * MOUSE_RADIUS && distSq > 0) {
              const dist = Math.sqrt(distSq);
              const force = ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) * 0.9;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          // Damping + drift
          p.vx *= 0.92;
          p.vy *= 0.92;
          p.x += p.vx;
          p.y += p.vy;

          // Wrap edges
          if (p.x < -10) p.x = W + 10;
          else if (p.x > W + 10) p.x = -10;
          if (p.y < -10) p.y = H + 10;
          else if (p.y > H + 10) p.y = -10;
        }
      }

      // Connection lines
      ctx.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const bp = particles[j];
          const dx = a.x - bp.x;
          const dy = a.y - bp.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < CONN_DIST_SQ) {
            const alpha = (1 - Math.sqrt(dSq) / CONNECTION_DIST) * 0.14;
            ctx.strokeStyle = `rgba(${cr},${cg},${cb},${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(bp.x, bp.y);
            ctx.stroke();
          }
        }
      }

      // Particles
      for (const p of particles) {
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cursor glow
      if (active) {
        const grad = ctx.createRadialGradient(mx, my, 0, mx, my, 160);
        grad.addColorStop(0, `rgba(${cr},${cg},${cb},0.10)`);
        grad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        ctx.globalAlpha = 1;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mx, my, 160, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion) frameId = requestAnimationFrame(draw);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMouseOut = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    init();
    draw();

    // Pause le RAF quand le canvas n'est plus visible (user scrollé plus bas)
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!frameId && !reducedMotion) frameId = requestAnimationFrame(draw);
      } else {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    }, { threshold: 0 });
    io.observe(canvas.parentElement ?? canvas);

    window.addEventListener("mousemove", onMouseMove);
    document.documentElement.addEventListener("mouseleave", onMouseOut);
    const ro = new ResizeObserver(init);
    ro.observe(canvas.parentElement ?? canvas);

    return () => {
      cancelAnimationFrame(frameId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("mousemove", onMouseMove);
      document.documentElement.removeEventListener("mouseleave", onMouseOut);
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
