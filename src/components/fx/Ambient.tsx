"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Barra de progreso de lectura: una línea violeta finísima. */
export function Ambient() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-accent"
      style={{ scaleX: progress }}
    />
  );
}
