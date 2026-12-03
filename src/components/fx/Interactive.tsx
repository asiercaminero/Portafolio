"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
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

/** Barra de progreso de lectura: una línea violeta finísima en lo alto. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-iris" style={{ scaleX }} />;
}

/** Titular que aparece palabra a palabra desde una máscara. */
export function SplitReveal({
  text,
  className = "",
  delay = 0,
  immediate = false,
  stagger = 0.07,
}: {
  text: string;
  className?: string;
  delay?: number;
  immediate?: boolean;
  stagger?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const show = immediate || inView;
  const lines = text.split("\n");
  let i = 0;
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text.replace(/\n/g, " ")}</span>
      <span aria-hidden>
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(" ").map((w, wi, arr) => {
              const d = delay + i++ * stagger;
              return (
                <span key={wi} className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={{ y: "105%" }}
                    animate={show ? { y: "0%" } : undefined}
                    transition={{ duration: 1, delay: d, ease }}
                  >
                    {w}
                    {wi < arr.length - 1 ? " " : ""}
                  </motion.span>
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Contador animado al entrar en pantalla. Respeta prefijos, sufijos y separador de miles. */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const out = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const match = value.match(/^(\D*)([\d.]+)(.*)$/);
  const initial = match ? `${match[1]}0${match[3]}` : value;

  useEffect(() => {
    const el = out.current;
    if (!el || !match || !inView) return;
    const target = Number(match[2].replace(/\./g, ""));
    if (reduce || Number.isNaN(target)) {
      el.textContent = value;
      return;
    }
    const controls = animate(0, target, {
      duration: 1.8,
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

const SPARKS = ["var(--p-violet)", "var(--p-amber)", "var(--p-teal)", "var(--p-magenta)", "var(--p-blue)"];

/** Triángulo con contorno fino: la partícula de la marca. */
export function Spark({ index = 0, className = "h-3.5 w-3.5" }: { index?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden>
      <path d="M12 3 L21.5 20 H2.5Z" fill="none" strokeWidth="1.8" strokeLinejoin="round" stroke={SPARKS[index % SPARKS.length]} />
    </svg>
  );
}

/** Banda infinita de texto, separada por triángulos de colores. */
export function Marquee({ items, speed = 40, className = "" }: { items: ReactNode[]; speed?: number; className?: string }) {
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <li key={i} className="flex items-center">
          {it}
          <Spark index={i} className="mx-8 h-4 w-4 md:mx-12 md:h-5 md:w-5" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee relative overflow-hidden ${className}`} style={{ "--marquee-speed": `${speed}s` } as CSSProperties}>
      <div className="marquee-track flex w-max">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}

/** Elemento magnético: se desplaza ligeramente hacia el cursor. */
export function Magnetic({ children, strength = 0.25, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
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

/**
 * Pieza flotante: sube y baja con el scroll y se inclina hacia el cursor.
 * Pensada para las fotografías recortadas de los proyectos.
 */
export function FloatingPiece({ children, className = "", range = 70 }: { children: ReactNode; className?: string; range?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Desplazamiento en píxeles enteros y sin giro en reposo: una foto girada o
  // colocada entre píxeles se reescala en la GPU y pierde nitidez.
  const y = useTransform(scrollYProgress, (p) => (reduce ? 0 : Math.round(range - 2 * range * p)));
  const rx = useSpring(0, { stiffness: 120, damping: 18, restDelta: 0.01 });
  const ry = useSpring(0, { stiffness: 120, damping: 18, restDelta: 0.01 });

  return (
    <div
      ref={ref}
      className={className}
      style={{ perspective: 1600 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 7);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      <motion.div className="relative h-full w-full" style={{ y, rotateX: rx, rotateY: ry }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Párrafo que se «enciende» palabra a palabra al hacer scroll. Las palabras con * se marcan en ámbar. */
export function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text.replace(/\*/g, "")}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </Word>
        ))}
      </span>
    </p>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const accent = children.endsWith("*");
  return (
    <>
      <motion.span style={{ opacity }} className={accent ? "text-spark" : undefined}>
        {children.replace(/\*$/, "")}
      </motion.span>{" "}
    </>
  );
}
