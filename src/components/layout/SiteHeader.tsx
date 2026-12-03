"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, navCta } from "@/lib/site";
import { Spark } from "@/components/fx/Interactive";

/** Los enlaces apuntan a secciones de la portada («/#proyectos»). */
function isActive(pathname: string, section: string | null, href: string) {
  const id = href.split("#")[1];
  if (pathname.startsWith("/proyectos/")) return id === "proyectos";
  return pathname === "/" && section === id;
}

/** Sección de la portada que ocupa el centro de la pantalla. */
function useActiveSection(pathname: string, ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");
  useEffect(() => {
    if (pathname !== "/") return;
    const els = key.split(",").map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [pathname, key]);
  return pathname === "/" ? active : null;
}

/** Marca: un triángulo con degradado violeta → verde y el nombre en blanco. */
export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8052ff" />
            <stop offset="1" stopColor="#15846e" />
          </linearGradient>
        </defs>
        <path d="M12 2.5 L22 20.5 H2Z" fill="url(#logo-g)" />
      </svg>
      <span className="text-[15px] font-medium tracking-[-0.01em]">Asier Caminero</span>
    </span>
  );
}

/**
 * Cabecera transparente sobre el vacío. Se oculta al bajar y reaparece al subir;
 * cuando hay contenido detrás, gana un fondo negro translúcido para seguir siendo legible.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const section = useActiveSection(pathname, [...nav, ...(navCta ? [navCta] : [])].map((n) => n.href.split("#")[1]).filter(Boolean));

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 240 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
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

  const items = [...nav, ...(navCta ? [navCta] : [])];

  return (
    <>
      <a
        href="#contenido"
        className="t-nav fixed left-4 top-3 z-[90] -translate-y-24 rounded-full bg-iris px-6 py-3 text-bone focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-500 ease-[var(--ease-out-soft)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${scrolled && !open ? "bg-void/75 backdrop-blur-md" : "bg-transparent"}`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-8 px-6 md:h-[88px] md:px-10">
          <Link href="/" aria-label="Asier Caminero, inicio">
            <Logo />
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
            <ul className="flex items-center gap-8">
              {nav.map((item) => {
                const active = isActive(pathname, section, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "location" : undefined}
                      className={`t-nav relative py-2 transition-colors ${active ? "text-bone" : "text-ash hover:text-bone"}`}
                    >
                      {item.label}
                      {active && (
                        <motion.span layoutId="nav-dot" className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-spark" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
            {navCta && (
              <Link
                href={navCta.href}
                aria-current={isActive(pathname, section, navCta.href) ? "location" : undefined}
                className="t-nav inline-flex h-11 items-center rounded-full bg-iris px-6 text-bone transition-colors hover:bg-[#6c3cff]"
              >
                {navCta.label}
              </Link>
            )}
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu"
            className="t-nav inline-flex h-11 items-center gap-3 rounded-full px-2 text-bone lg:hidden"
          >
            <span>{open ? "Cerrar" : "Menú"}</span>
            <span aria-hidden className="relative block h-3 w-5">
              <span className={`absolute left-0 h-px w-5 bg-bone transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-5 bg-bone transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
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
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-void pt-[96px]"
          >
            <nav aria-label="Menú" className="px-6 pb-12">
              <ol className="grid gap-2">
                {[{ href: "/", label: "Inicio" }, ...items].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.05 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={(item.href === "/" ? pathname === "/" && !section : isActive(pathname, section, item.href)) ? "location" : undefined}
                      className="flex items-center gap-4 py-2 text-[44px] leading-[1.05] tracking-[-0.04em] text-bone aria-[current=location]:text-spark"
                    >
                      <Spark index={i} className="h-4 w-4" />
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ol>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
