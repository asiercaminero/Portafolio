"use client";

import { useEffect, useRef } from "react";

/** Colores de las partículas: violeta, ámbar, verde azulado, magenta y azul. */
export const PARTICLE_COLORS = ["var(--p-violet)", "var(--p-amber)", "var(--p-teal)", "var(--p-magenta)", "var(--p-blue)"];

type Blob = { x: number; y: number; r: number };
type Particle = {
  x: number; // posición objetivo normalizada (-1..1)
  y: number;
  z: number;
  sx: number; // posición inicial dispersa
  sy: number;
  size: number;
  rot: number;
  spin: number;
  color: number;
  dx: number; // desplazamiento por el cursor
  dy: number;
};
type Mote = { x: number; y: number; vx: number; vy: number; size: number; rot: number; color: number };

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(r: () => number) {
  const u = Math.max(r(), 1e-6);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
}

/**
 * Nube de triángulos de colores con contorno fino: la imagen de marca.
 * Se forma al cargar, gira despacio en 3D y se aparta del cursor.
 * Decorativa (`aria-hidden`); con «reducir movimiento» se dibuja quieta.
 */
export function Constellation({
  seed = 7,
  count = 1400,
  motes = 90,
  spread = 0.9,
  colors = PARTICLE_COLORS,
  className = "",
}: {
  seed?: number;
  count?: number;
  motes?: number;
  spread?: number;
  colors?: string[];
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = rng(seed);

    // Forma orgánica: unión de varias manchas gaussianas.
    const blobs: Blob[] = Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2 + r() * 0.8;
      const d = i === 0 ? 0 : 0.18 + r() * 0.3;
      return { x: Math.cos(a) * d * 1.15, y: Math.sin(a) * d * 0.8, r: 0.2 + r() * 0.2 };
    });
    const weights = blobs.map((b) => b.r * b.r);
    const total = weights.reduce((a, b) => a + b, 0);
    const pick = () => {
      let v = r() * total;
      for (let i = 0; i < blobs.length; i++) if ((v -= weights[i]) <= 0) return blobs[i];
      return blobs[0];
    };

    const ps: Particle[] = Array.from({ length: count }, () => {
      const b = pick();
      const a = r() * Math.PI * 2;
      return {
        x: b.x + gauss(r) * b.r * 0.55,
        y: b.y + gauss(r) * b.r * 0.55,
        z: gauss(r) * 0.32,
        sx: Math.cos(a) * (1.4 + r()),
        sy: Math.sin(a) * (1.4 + r()),
        size: 1.6 + r() * r() * 5.5,
        rot: r() * Math.PI * 2,
        spin: (r() - 0.5) * 0.012,
        color: Math.floor(r() * colors.length),
        dx: 0,
        dy: 0,
      };
    });
    const ms: Mote[] = Array.from({ length: motes }, () => ({
      x: r(),
      y: r(),
      vx: (r() - 0.5) * 0.00006,
      vy: (r() - 0.5) * 0.00006,
      size: 1.5 + r() * 3,
      rot: r() * Math.PI * 2,
      color: Math.floor(r() * colors.length),
    }));

    let w = 0;
    let h = 0;
    let dpr = 1;
    const pointer = { x: -9999, y: -9999, tx: 0, ty: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (reduce) draw(performance.now());
    };

    const tri = (x: number, y: number, s: number, a: number) => {
      ctx.moveTo(x + Math.cos(a) * s, y + Math.sin(a) * s);
      ctx.lineTo(x + Math.cos(a + 2.094) * s, y + Math.sin(a + 2.094) * s);
      ctx.lineTo(x + Math.cos(a + 4.189) * s, y + Math.sin(a + 4.189) * s);
      ctx.closePath();
    };

    const start = performance.now();
    // Agrupamos por color y profundidad para trazar pocas rutas por fotograma.
    const buckets: Path2D[] = [];

    // Los colores pueden ser variables CSS: se resuelven una vez.
    const resolve = (c: string) =>
      c.startsWith("var(") ? getComputedStyle(canvas).getPropertyValue(c.slice(4, -1)).trim() || "#888" : c;

    const cols = colors.map(resolve);

    function draw(now: number) {
      if (!ctx) return;
            const t = now - start;
      const intro = reduce ? 1 : 1 - Math.pow(1 - Math.min(1, t / 2200), 3);
      const ang = reduce ? 0.35 : t * 0.00011 + pointer.tx * 0.25;
      const tilt = reduce ? 0 : pointer.ty * 0.18;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h * 1.25) * 0.5 * spread;
      const breathe = reduce ? 1 : 1 + Math.sin(t * 0.0009) * 0.015;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.lineJoin = "round";

      for (let i = 0; i < colors.length * 2; i++) buckets[i] = new Path2D();

      for (const p of ps) {
        // Giro en Y y ligera inclinación en X.
        const x1 = p.x * ca + p.z * sa;
        const z1 = -p.x * sa + p.z * ca;
        const y1 = p.y * ct - z1 * st;
        const z2 = p.y * st + z1 * ct;
        const f = 1 / (1 - z2 * 0.45);
        let px = cx + x1 * scale * f * breathe;
        let py = cy + y1 * scale * f * breathe;
        if (intro < 1) {
          px = cx + (p.sx * scale) * (1 - intro) + (px - cx) * intro;
          py = cy + (p.sy * scale) * (1 - intro) + (py - cy) * intro;
        }
        if (!reduce) {
          const ddx = px - pointer.x;
          const ddy = py - pointer.y;
          const d2 = ddx * ddx + ddy * ddy;
          const R = 130;
          let tx = 0;
          let ty = 0;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const k = (1 - d / R) * 38;
            tx = (ddx / d) * k;
            ty = (ddy / d) * k;
          }
          p.dx += (tx - p.dx) * 0.08;
          p.dy += (ty - p.dy) * 0.08;
          p.rot += p.spin;
        }
        const near = z2 > 0 ? 1 : 0;
        const path = buckets[p.color * 2 + near];
        const s = p.size * f;
        path.moveTo(px + p.dx + Math.cos(p.rot) * s, py + p.dy + Math.sin(p.rot) * s);
        path.lineTo(px + p.dx + Math.cos(p.rot + 2.094) * s, py + p.dy + Math.sin(p.rot + 2.094) * s);
        path.lineTo(px + p.dx + Math.cos(p.rot + 4.189) * s, py + p.dy + Math.sin(p.rot + 4.189) * s);
        path.closePath();
      }

      for (let c = 0; c < colors.length; c++) {
        ctx.strokeStyle = cols[c];
        ctx.globalAlpha = 0.45 * intro;
        ctx.stroke(buckets[c * 2]);
        ctx.globalAlpha = 0.95 * intro;
        ctx.stroke(buckets[c * 2 + 1]);
      }

      // Partículas sueltas alrededor.
      ctx.globalAlpha = 0.32;
      for (const m of ms) {
        if (!reduce) {
          m.x = (m.x + m.vx + 1) % 1;
          m.y = (m.y + m.vy + 1) % 1;
          m.rot += 0.002;
        }
        ctx.strokeStyle = cols[m.color];
        ctx.beginPath();
        tri(m.x * w, m.y * h, m.size, m.rot);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let visible = true;
    const loop = (now: number) => {
      draw(now);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    if (!reduce) raf = requestAnimationFrame(loop);
    else draw(performance.now());

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [seed, count, motes, spread, colors]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none block h-full w-full ${className}`} />;
}
