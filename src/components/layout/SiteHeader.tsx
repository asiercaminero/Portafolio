"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav } from "@/lib/site";
import { ThemeToggle } from "./theme";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#contenido"
        className="fixed left-4 top-3 z-[60] -translate-y-20 rounded-[24px] bg-accent px-4 py-2 text-sm font-semibold text-accent-fg focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${scrolled ? "border-line bg-bg/80 backdrop-blur-[16px]" : "border-transparent"}`}
      >
        <div className={`mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 transition-[padding] duration-300 md:px-10 ${scrolled ? "py-3" : "py-6"}`}>
          <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)} aria-label="Asier Caminero, inicio">
            <Mark />
            <span className="hidden whitespace-nowrap font-display text-[0.875rem] uppercase tracking-[0.02em] text-fg min-[400px]:inline">
              Asier Caminero
            </span>
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
            {nav
              .filter((n) => n.primary)
              .map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-2 font-display text-[0.8125rem] uppercase tracking-[0.02em] transition-colors ${
                      active ? "text-fg" : "text-fg-3 hover:text-fg"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-fg"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    {item.label}
                  </Link>
                );
              })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle className="h-11 w-11" />
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-indice"
              className="inline-flex h-11 items-center gap-2.5 rounded-[24px] border border-accent bg-accent px-6 text-[0.875rem] font-medium text-accent-fg transition-colors duration-300 hover:bg-transparent hover:text-fg"
            >
              <span className="relative block h-2 w-3.5" aria-hidden>
                <span
                  className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ${open ? "translate-y-1 rotate-45" : ""}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300 ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
                />
              </span>
              {open ? "Cerrar" : "Índice"}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-indice"
            role="dialog"
            aria-modal="true"
            aria-label="Índice del sitio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-bg pt-20"
          >
            <nav aria-label="Índice" className="relative mx-auto grid max-w-[1280px] gap-10 px-6 py-10 md:grid-cols-12 md:px-10 md:py-16">
              <p className="label text-spark md:col-span-3">Índice / {String(nav.length).padStart(2, "0")} secciones</p>
              <ol className="md:col-span-9">
                {nav.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 * i + 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className=""
                    >
                      <Link
                        ref={i === 0 ? firstLink : undefined}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-baseline gap-5 py-3 md:py-4"
                      >
                        <span className="label w-8 shrink-0 tabular-nums">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`display text-5xl transition-[transform,color] duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-3 md:text-7xl ${active ? "text-fg" : "text-fg-3 group-hover:text-fg"}`}
                        >
                          {item.label}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ol>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Monograma: escalones, como una pieza mecanizada. */
function Mark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-fg transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:rotate-90" aria-hidden>
      <path d="M3 21V15H9V9H15V3H21V21Z" fill="currentColor" />
    </svg>
  );
}
