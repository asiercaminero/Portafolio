"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";

type Row = {
  slug: string;
  number: string;
  title: string;
  subtitle?: string;
  meta: string;
  image?: { src: string; cutout: boolean };
};

/**
 * Índice de proyectos: nombres gigantes en ceniza que se iluminan al pasar el ratón.
 * En escritorio, la pieza aparece y sigue al cursor. Sin reglas: solo espacio.
 */
export function ProjectIndex({ rows }: { rows: Row[] }) {
  const [active, setActive] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22 });
  const sy = useSpring(y, { stiffness: 180, damping: 22 });
  const current = rows.find((r) => r.slug === active);
  const box = useRef<HTMLDivElement>(null);
  const track = (clientX: number, clientY: number, jump = false) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    x.set(clientX - r.left);
    y.set(clientY - r.top);
    if (jump) {
      sx.jump(clientX - r.left);
      sy.jump(clientY - r.top);
    }
  };

  return (
    <div
      ref={box}
      className="relative"
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") track(e.clientX, e.clientY);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ol className="grid gap-2">
        {rows.map((r) => (
          <li key={r.slug}>
            <Link
              href={`/proyectos/${r.slug}`}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                track(e.clientX, e.clientY, !active);
                setActive(r.slug);
              }}
              className="group grid items-baseline gap-x-8 gap-y-2 py-4 md:grid-cols-12"
            >
              <span className="t-label tabular-nums text-spark md:col-span-1">{r.number}</span>
              <span className="md:col-span-7">
                <span
                  className={`t-heading-lg block transition-[color,transform] duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-3 ${
                    active && active !== r.slug ? "text-ash/40" : "text-bone"
                  }`}
                >
                  {r.title}
                </span>
                {r.subtitle && <span className="t-small mt-2 block text-ash">{r.subtitle}</span>}
              </span>
              <span className="t-label text-ash md:col-span-4 md:text-right">{r.meta}</span>
            </Link>
          </li>
        ))}
      </ol>

      <AnimatePresence>
        {current?.image && (
          <motion.div
            key={current.slug}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[260px] w-[340px] lg:block"
            style={{ x: sx, y: sy, translateX: "16%", translateY: "-55%" }}
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {current.image.cutout ? (
              <div className="plate relative h-full w-full">
                <Image src={current.image.src} alt="" fill sizes="340px" quality={90} className="object-contain p-5" />
              </div>
            ) : (
              <div className="relative h-full w-full overflow-hidden rounded-[24px]">
                <Image src={current.image.src} alt="" fill sizes="340px" className="object-cover" />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
