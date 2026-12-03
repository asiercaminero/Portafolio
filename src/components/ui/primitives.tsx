import Link from "next/link";
import type { ReactNode } from "react";
import type { ExternalLink, Fact } from "@/content/types";

/** Márgenes laterales de la página: composición de borde a borde, sin caja centrada. */
export function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`px-5 md:px-10 ${className}`}>{children}</div>;
}

/** Etiqueta técnica: Machina 14 px en mayúsculas, gris máquina. */
export function Label({ children, className = "", as: Tag = "p" }: { children: ReactNode; className?: string; as?: "p" | "span" | "h2" | "h3" | "dt" }) {
  return <Tag className={`t-nav text-muted ${className}`}>{children}</Tag>;
}

/** Botón negro: radio de 24 px, 32 px de relleno lateral, sin relleno vertical. */
export function Button({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const cls = `t-button inline-flex h-11 items-center rounded-[24px] border border-ink bg-ink px-8 text-surface transition-colors duration-300 hover:bg-transparent hover:text-ink ${className}`;
  return /^(https?:|mailto:)/.test(href) ? (
    <a href={href} className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Control subrayado: acción secundaria, solo texto y una línea de 1 px. */
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const cls = `t-button underline-control text-ink ${className}`;
  if (/^https?:/.test(href))
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <span className="sr-only"> (se abre en una pestaña nueva)</span>
      </a>
    );
  if (href.startsWith("mailto:"))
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

/** Apertura de página interior: etiqueta, titular de 122 px y texto de 16 px debajo. */
export function PageIntro({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="border-b border-calibration-gray">
      <Frame className="pb-14 pt-[136px] md:pb-20 md:pt-[178px]">
        <Label>{label}</Label>
        <h1 className="t-display mt-8 max-w-[14ch] text-balance">{title}</h1>
        {children && <div className="t-body mt-8 max-w-[34rem] text-figure-black text-pretty">{children}</div>}
      </Frame>
    </header>
  );
}

/** Título de sección sobre blanco: Machina en mayúsculas con su etiqueta. */
export function SectionTitle({ label, title, id, children }: { label: string; title: ReactNode; id?: string; children?: ReactNode }) {
  return (
    <div className="grid gap-5 md:grid-cols-12 md:gap-10">
      <Label className="md:col-span-3 md:pt-3">{label}</Label>
      <div className="md:col-span-9">
        <h2 id={id} className="t-stat max-w-[18ch] text-balance text-ink">
          {title}
        </h2>
        {children && <div className="t-body-lg mt-5 max-w-[36rem] text-ink text-pretty">{children}</div>}
      </div>
    </div>
  );
}

/**
 * Raíl de especificaciones: filas alineadas a la derecha, separadas por reglas de 1 px.
 * El valor va en Machina gris máquina; la etiqueta, en texto pequeño.
 */
export function SpecRail({ rows, className = "" }: { rows: { value: string; label: string }[]; className?: string }) {
  if (!rows.length) return null;
  return (
    <dl className={`border-b border-rule ${className}`}>
      {rows.map((r) => (
        <div key={r.label} className="flex flex-col items-end border-t border-rule py-5 text-right">
          <dd className="t-stat tabular-nums text-muted">{r.value}</dd>
          <dt className="t-body mt-1 max-w-[22rem] text-muted">{r.label}</dt>
        </div>
      ))}
    </dl>
  );
}

/** Ficha de datos con valores de texto: etiqueta a la izquierda, valor a la derecha. */
export function FactRows({ facts, className = "" }: { facts: Fact[]; className?: string }) {
  if (!facts.length) return null;
  return (
    <dl className={`border-b border-rule ${className}`}>
      {facts.map((f) => (
        <div key={f.label} className="flex items-baseline justify-between gap-6 border-t border-rule py-4">
          <dt className="t-nav shrink-0 text-muted">{f.label}</dt>
          <dd className="t-body text-right text-ink">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Lista con reglas de 1 px. */
export function RuledList({ items, className = "" }: { items: ReactNode[]; className?: string }) {
  if (!items.length) return null;
  return (
    <ul className={`border-b border-rule ${className}`}>
      {items.map((it, i) => (
        <li key={i} className="t-body border-t border-rule py-3 text-ink">
          {it}
        </li>
      ))}
    </ul>
  );
}

export function ExternalLinks({ links }: { links: ExternalLink[] }) {
  if (!links.length) return null;
  return (
    <ul className="border-b border-rule">
      {links.map((l) => (
        <li key={l.href} className="border-t border-rule py-4">
          <TextLink href={l.href}>{l.label}</TextLink>
          {l.note && <p className="t-body mt-2 text-muted">{l.note}</p>}
        </li>
      ))}
    </ul>
  );
}
