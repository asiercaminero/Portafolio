"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Tarjeta con inclinación 3D y foco de luz que sigue al cursor. */
export function TiltCard({
  children,
  className = "",
  max = 6,
  style,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (reduce) return;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`spotlight [transform-style:preserve-3d] ${className}`}
      style={{ ...style, rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
    >
      {children}
    </motion.div>
  );
}

/** Elemento magnético: se desplaza ligeramente hacia el cursor. */
export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 16 });
  const y = useSpring(0, { stiffness: 220, damping: 16 });
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Título que aparece palabra a palabra (o letra a letra) desde una máscara. */
export function SplitReveal({
  text,
  className = "",
  by = "word",
  delay = 0,
  immediate = false,
  stagger,
}: {
  text: string;
  className?: string;
  by?: "word" | "char";
  delay?: number;
  immediate?: boolean;
  stagger?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const show = immediate || inView;
  const words = text.split(" ");
  const step = stagger ?? (by === "char" ? 0.035 : 0.07);
  let i = 0;
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, wi) => (
          <span key={wi} className="inline-block whitespace-nowrap">
            {(by === "char" ? w.split("") : [w]).map((c, ci) => {
              const d = delay + i++ * step;
              return (
                <span key={ci} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] pt-[0.22em] -mt-[0.22em] align-bottom">
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={{ y: "110%", rotate: 4 }}
                    animate={show ? { y: "0%", rotate: 0 } : undefined}
                    transition={{ duration: 0.9, delay: d, ease }}
                  >
                    {c}
                  </motion.span>
                </span>
              );
            })}
            {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Contador animado al entrar en pantalla. Admite prefijos/sufijos y separador de miles. */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const out = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const match = value.match(/^(D*)([d.]+)(.*)$/);
  const initial = match ? `${match[1]}0${match[3]}` : value;

  useEffect(() => {
    const el = out.current;
    if (!el || !match || !inView) return;
    const target = Number(match[2].replace(/./g, ""));
    if (reduce || Number.isNaN(target)) {
      el.textContent = value;
      return;
    }
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = `${match[1]}${Math.round(v).toLocaleString("es-ES")}${match[3]}`),
      onComplete: () => (el.textContent = value),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      <span ref={out} aria-hidden>
        {initial}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

/** Banda infinita de texto. */
export function Marquee({ items, speed = 40, className = "" }: { items: ReactNode[]; speed?: number; className?: string }) {
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <li key={i} className="flex items-center">
          {it}
          <svg viewBox="0 0 24 24" className="mx-6 h-3.5 w-3.5 shrink-0 md:mx-10 md:h-4 md:w-4" aria-hidden>
            <path d="M12 3 L21.5 20 H2.5Z" fill="none" strokeWidth="1.6" strokeLinejoin="round" stroke={["var(--p-violet)", "var(--p-amber)", "var(--p-teal)", "var(--p-magenta)", "var(--p-blue)"][i % 5]} />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className={`marquee relative overflow-hidden ${className}`}
      style={{ "--marquee-speed": `${speed}s` } as CSSProperties}
    >
      <div className="marquee-track flex w-max">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}

/** Párrafo que se «enciende» palabra a palabra al hacer scroll. */
export function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  let accents = 0;
  const marks = words.map((w) => (/\*$/.test(w) ? accents++ : -1));
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} mark={marks[i]}>
            {w}
          </Word>
        ))}
      </span>
    </p>
  );
}

function Word({ children, progress, range, mark = -1 }: { children: string; progress: MotionValue<number>; range: [number, number]; mark?: number }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const accent = mark >= 0;
  const word = children.replace(/\*$/, "");
  return (
    <>
      <motion.span
        style={{ opacity }}
        className={accent ? "text-spark" : undefined}
      >
        {word}
      </motion.span>{" "}
    </>
  );
}

/** Desplazamiento parallax vertical. */
export function Parallax({ children, offset = 60, className = "" }: { children: ReactNode; offset?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-offset, offset]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y, scale: reduce ? 1 : 1.12 }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

/** Palabra que rota entre varias opciones. */
export function RotatingWord({ words, className = "" }: { words: string[]; className?: string }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [reduce, words.length]);
  return (
    <span className={`relative inline-grid overflow-hidden align-bottom ${className}`}>
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((w, n) => (
        <motion.span
          key={w}
          aria-hidden
          className="col-start-1 row-start-1 whitespace-nowrap"
          initial={false}
          animate={{ y: n === i ? "0%" : n === (i - 1 + words.length) % words.length ? "-110%" : "110%", opacity: n === i ? 1 : 0 }}
          transition={{ duration: 0.7, ease }}
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
}
