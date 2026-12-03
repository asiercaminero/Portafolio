"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Cabecera de 98 px, blanca translúcida con desenfoque de 16 px.
 * Al hacer scroll aparece la regla inferior de 1 px.
 */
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
        className="t-button fixed left-4 top-3 z-[60] -translate-y-20 rounded-[24px] bg-figure-black px-8 py-3 text-lab-white focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-lab-white/80 backdrop-blur-[16px] transition-colors duration-300 ${
          scrolled || open ? "border-calibration-gray" : "border-transparent"
        }`}
      >
        <div className="flex h-[72px] items-center justify-between gap-8 px-5 md:h-[98px] md:px-10">
          <Link href="/" className="t-nav whitespace-nowrap text-figure-black" aria-label="Asier Caminero, inicio">
            Asier Caminero
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center">
              {nav.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className={`flex items-center ${i > 0 ? "border-l border-calibration-gray" : ""}`}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`t-nav px-5 py-2 transition-colors ${
                        active ? "text-figure-black" : "text-machine-gray hover:text-figure-black"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu"
            className="t-button inline-flex h-11 items-center rounded-[24px] border border-figure-black bg-figure-black px-8 text-lab-white transition-colors hover:bg-transparent hover:text-figure-black lg:hidden"
          >
            {open ? "Cerrar" : "Menú"}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-lab-white pt-[72px] md:pt-[98px]"
          >
            <nav aria-label="Menú" className="px-5 md:px-10">
              <ol className="border-b border-calibration-gray">
                {[{ href: "/", label: "Inicio" }, ...nav].map((item, i) => (
                  <li key={item.href} className="border-t border-calibration-gray">
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={(item.href === "/" ? pathname === "/" : isActive(pathname, item.href)) ? "page" : undefined}
                      className="flex items-baseline justify-between gap-6 py-5"
                    >
                      <span className="t-media">{item.label}</span>
                      <span className="t-nav tabular-nums text-machine-gray">{String(i).padStart(2, "0")}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
