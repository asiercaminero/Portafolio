import Link from "next/link";
import type { ReactNode } from "react";
import type { ExternalLink, Fact } from "@/content/types";
import { SplitReveal, Spark } from "@/components/fx/Interactive";
import { Reveal } from "@/components/ui/Reveal";

/** Contenedor centrado de 1280 px con márgenes laterales. */
export function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-6 md:px-10 ${className}`}>{children}</div>;
}

/** Etiqueta pequeña en mayúsculas. Ámbar por defecto: la chispa de la marca. */
export function Label({
  children,
  className = "",
  tone = "spark",
  as: Tag = "p",
}: {
  children: ReactNode;
  className?: string;
  tone?: "spark" | "ash" | "iris";
  as?: "p" | "span" | "h2" | "h3" | "dt";
}) {
  const color = tone === "spark" ? "text-spark" : tone === "iris" ? "text-iris" : "text-ash";
  return <Tag className={`t-label ${color} ${className}`}>{children}</Tag>;
}

const isExternal = (href: string) => /^https?:/.test(href);

/** Botón violeta en forma de píldora: la única acción principal de cada vista. */
export function Button({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const cls = `t-nav inline-flex h-12 items-center gap-3 rounded-full bg-iris px-7 text-bone transition-[transform,background-color] duration-300 hover:bg-[#6c3cff] active:scale-[0.97] ${className}`;
  const inner = (
    <>
      {children}
      <span aria-hidden className="transition-transform duration-300 group-hover/btn:translate-x-1">
        →
      </span>
    </>
  );
  if (href.startsWith("mailto:"))
    return (
      <a href={href} className={`group/btn ${cls}`}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={`group/btn ${cls}`}>
      {inner}
    </Link>
  );
}

/** Enlace fantasma: sin contenedor, gris ceniza que pasa a blanco. */
export function GhostLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const cls = `t-nav link-ghost text-ash hover:text-bone ${className}`;
  if (isExternal(href))
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <span aria-hidden> ↗</span>
        <span className="sr-only"> (se abre en una pestaña nueva)</span>
      </a>
    );
  if (href.startsWith("mailto:") || href.startsWith("#"))
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Apertura de página interior: etiqueta, titular gigante y entradilla. */
export function PageIntro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <header>
      <Frame className="pb-16 pt-36 md:pb-24 md:pt-48">
        <Reveal immediate y={12}>
          <Label>{label}</Label>
        </Reveal>
        <h1 className="t-display mt-8 max-w-[14ch] text-balance">
          <SplitReveal text={title} immediate delay={0.1} />
        </h1>
        {children && (
          <Reveal immediate delay={0.35} className="t-body mt-10 max-w-[34rem] text-mist text-pretty">
            {children}
          </Reveal>
        )}
      </Frame>
    </header>
  );
}

/** Cabecera de sección en dos columnas: titular a la izquierda, texto a la derecha. */
export function SectionHead({
  label,
  title,
  id,
  children,
  size = "lg",
}: {
  label: string;
  title: string;
  id?: string;
  children?: ReactNode;
  size?: "lg" | "md";
}) {
  return (
    <div className="grid gap-8 md:grid-cols-12 md:gap-10">
      <h2 id={id} className={`${size === "lg" ? "t-heading-lg" : "t-heading"} text-balance md:col-span-7`}>
        <SplitReveal text={title} />
      </h2>
      <Reveal className="md:col-span-5 md:pt-4" delay={0.15}>
        <Label>{label}</Label>
        {children && <div className="t-body mt-5 max-w-[30rem] text-mist text-pretty">{children}</div>}
      </Reveal>
    </div>
  );
}

/** Datos clave: etiqueta pequeña en ceniza y valor en blanco. Sin reglas: solo espacio. */
export function Facts({ facts, className = "", columns = 2 }: { facts: Fact[]; className?: string; columns?: 2 | 3 }) {
  if (!facts.length) return null;
  return (
    <dl className={`grid gap-x-10 gap-y-8 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""} ${className}`}>
      {facts.map((f) => (
        <div key={f.label}>
          <dt className="t-label text-ash">{f.label}</dt>
          <dd className="t-title mt-3">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Lista con triángulos de colores como viñeta. */
export function SparkList({ items, className = "" }: { items: ReactNode[]; className?: string }) {
  if (!items.length) return null;
  return (
    <ul className={`grid gap-4 ${className}`}>
      {items.map((it, i) => (
        <li key={i} className="t-body flex gap-4">
          <Spark index={i} className="mt-[0.4em] h-3.5 w-3.5" />
          <span className="text-pretty">{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** Etiquetas en línea: nombres cortos separados por espacio, sin cajas. */
export function Chips({ items, className = "", tone = "text-mist" }: { items: ReactNode[]; className?: string; tone?: string }) {
  if (!items.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((it, i) => (
        <li key={i} className={`t-small rounded-full bg-white/[0.07] px-3.5 py-1.5 ${tone}`}>
          {it}
        </li>
      ))}
    </ul>
  );
}

export function ExternalLinks({ links }: { links: ExternalLink[] }) {
  if (!links.length) return null;
  return (
    <ul className="grid gap-6">
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} target="_blank" rel="noopener noreferrer" className="group block">
            <span className="t-title link-ghost text-bone">{l.label}</span>
            <span aria-hidden className="t-title text-iris"> ↗</span>
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
            {l.note && <span className="t-small mt-2 block text-ash">{l.note}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
