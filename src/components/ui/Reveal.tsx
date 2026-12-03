"use client";

import { motion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Respeta «prefers-reduced-motion» en todas las animaciones de Motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Aparición al entrar en pantalla: sube 32 px y se enfoca. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
  immediate = false,
  y = 32,
  "aria-labelledby": labelledBy,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "p" | "tr";
  immediate?: boolean;
  y?: number;
  "aria-labelledby"?: string;
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      aria-labelledby={labelledBy}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0, filter: "blur(0px)" } }
        : { whileInView: { opacity: 1, y: 0, filter: "blur(0px)" }, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}
