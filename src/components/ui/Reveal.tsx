"use client";

import { motion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Respeta «prefers-reduced-motion» en todas las animaciones de Motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Aparición suave al entrar en pantalla. */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  as = "div",
  immediate = false,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
  /** Animar al montar (para contenido visible desde el principio, como el hero). */
  immediate?: boolean;
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "0px 0px -8% 0px" } })}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}
