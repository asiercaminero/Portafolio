import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { ExternalLink, Fact } from "@/content/types";
import { Magnetic, SplitReveal } from "@/components/fx/Interactive";
import { Constellation } from "@/components/fx/Constellation";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-6 md:px-10 ${className}`}>
      {children}
    </div>
  );
}

/** Etiqueta pequeña en ámbar, con número opcional. */
export function Eyebrow({ index, children, className = "" }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`label flex items-center gap-3 ${className}`}>
      {index && <span className="tabular-nums text-fg">{index}</span>}
      <span>{children}</span>
    </p>
  );
}

/** Cabecera de sección: titular enorme a la izquierda, texto ligero a la derecha. */
export function SectionHeader({
  index,
  eyebrow,
  title,
  children,
  action,
  id,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  id?: string;
}) {
  return (
    <div className="grid gap-8 md:grid-cols-12 md:gap-10">
      <h2 id={id} className="display text-[clamp(2.3rem,5.2vw,4.6rem)] text-balance md:col-span-7">
        {typeof title === "string" ? <SplitReveal text={title} /> : title}
      </h2>
      <div className="flex flex-col justify-end gap-6 md:col-span-5 md:pb-2">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        {children && <div className="lede max-w-[30rem] text-fg-2 text-pretty">{children}</div>}
        {action && <div>{action}</div>}
      </div>
    </div>
  );
}

/** Introducción de página interior: titular a la izquierda y una pequeña constelación. */
export function PageIntro({
  index,
  eyebrow,
  title,
  lede,
  children,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-y-0 right-0 hidden w-[42%] bg-bg-3 md:block">
        <Constellation seed={(parseInt(index, 10) || 1) * 13} count={700} motes={40} spread={0.8} />
      </div>
      <Container className="relative pb-20 pt-36 md:pb-28 md:pt-48">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h1 className="display mt-8 max-w-4xl text-[clamp(2.8rem,7.6vw,6.4rem)] text-balance md:max-w-[54%]">
          {typeof title === "string" ? <SplitReveal text={title} immediate /> : title}
        </h1>
        {lede && <p className="lede mt-10 max-w-[34rem] text-pretty md:max-w-[46%]">{lede}</p>}
        {children}
      </Container>
    </div>
  );
}

export function Tag({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "accent";
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 font-display text-[0.75rem] uppercase tracking-[0.02em] ring-1 ring-inset ${
        tone === "accent" ? "text-accent-text ring-accent/40" : "text-fg-2 ring-line-strong"
      }`}
    >
      {children}
    </span>
  );
}

/** Enlace fantasma: texto en mayúsculas sin contenedor. */
export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const external = /^https?:/.test(href);
  const Icon = external ? ArrowUpRight : ArrowRight;
  const cls = `group inline-flex items-center gap-2 py-2 font-display text-[0.8125rem] uppercase tracking-[0.02em] text-fg-3 transition-colors duration-300 hover:text-fg ${className}`;
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <Icon
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-px"
        aria-hidden
      />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
      <span className="sr-only">(se abre en una pestaña nueva)</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Botón: píldora violeta (acción principal, una por vista) o enlace fantasma. */
export function Button({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
}) {
  if (variant === "ghost") return <ArrowLink href={href}>{children}</ArrowLink>;
  return (
    <Magnetic strength={0.2}>
      <Link
        href={href}
        className="group inline-flex h-12 items-center gap-3 rounded-[24px] border border-accent bg-accent px-8 text-[0.875rem] font-medium text-accent-fg transition-colors duration-300 hover:bg-transparent hover:text-fg"
      >
        <span>{children}</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
      </Link>
    </Magnetic>
  );
}

export function FactList({
  facts,
  className = "",
  columns = 2,
}: {
  facts: Fact[];
  className?: string;
  columns?: 1 | 2;
}) {
  if (!facts.length) return null;
  return (
    <dl className={`grid ${columns === 1 ? "grid-cols-1" : "grid-cols-2"} gap-x-8 gap-y-7 ${className}`}>
      {facts.map((f) => (
        <div key={f.label}>
          <dt className="label">{f.label}</dt>
          <dd className="mt-2 text-[1.05rem] font-normal text-fg">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ExternalLinks({ links }: { links: ExternalLink[] }) {
  if (!links.length) return null;
  return (
    <ul className="grid gap-1">
      {links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between gap-6 py-3"
          >
            <span>
              <span className="link-underline text-[1.05rem] font-normal">{l.label}</span>
              {l.note && <span className="mt-1 block text-sm text-fg-3">{l.note}</span>}
            </span>
            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 text-fg-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
              aria-hidden
            />
            <span className="sr-only">(se abre en una pestaña nueva)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
