"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { TimelineEntry } from "@/content/types";

const kindColor: Record<TimelineEntry["kind"], string> = {
  proyecto: "var(--p-magenta)",
  reconocimiento: "var(--p-amber)",
  formacion: "var(--p-blue)",
  experiencia: "var(--p-teal)",
  personal: "var(--p-violet)",
};

/** Cronología interactiva, agrupada por año y filtrable por tipo. */
export function TimelineView({ entries, kinds }: { entries: TimelineEntry[]; kinds: Record<TimelineEntry["kind"], string> }) {
  const present = Array.from(new Set(entries.map((e) => e.kind)));
  const [active, setActive] = useState<TimelineEntry["kind"] | "todo">("todo");
  const shown = active === "todo" ? entries : entries.filter((e) => e.kind === active);

  const groups = shown.reduce<{ year: string; items: TimelineEntry[] }[]>((acc, e) => {
    const year = e.date === "9999" ? "Hoy" : e.date.slice(0, 4);
    const last = acc[acc.length - 1];
    if (last && last.year === year) last.items.push(e);
    else acc.push({ year, items: [e] });
    return acc;
  }, []);

  return (
    <div>
      <div role="group" aria-label="Filtrar trayectoria" className="flex flex-wrap gap-2">
        {(["todo", ...present] as const).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={active === k}
            onClick={() => setActive(k)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
              active === k ? "border-fg text-fg" : "border-line text-fg-2 hover:border-line-strong hover:text-fg"
            }`}
          >
            {k !== "todo" && <span className="h-2 w-2 rounded-full" style={{ background: kindColor[k] }} aria-hidden />}
            {k === "todo" ? "Todo" : kinds[k]}
          </button>
        ))}
      </div>

      <ol className="mt-14">
        <AnimatePresence initial={false} mode="popLayout">
          {groups.map((g) => (
            <motion.li
              key={g.year}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-6 border-t border-line py-10 md:grid-cols-12"
            >
              <h3 className="md:col-span-3">
                <span className="display sticky top-24 block text-6xl text-fg md:text-7xl">{g.year}</span>
              </h3>
              <ol className="relative md:col-span-9">
                <span className="absolute bottom-2 left-[5px] top-2 w-px bg-line" aria-hidden />
                {g.items.map((e) => (
                  <motion.li
                    layout
                    key={`${e.date}-${e.title}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="relative pb-8 pl-9 last:pb-0"
                  >
                    <span
                      className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-bg"
                      style={{ background: kindColor[e.kind] }}
                      aria-hidden
                    />
                    <p className="label flex flex-wrap gap-x-3 gap-y-1">
                      <span>{e.dateLabel}</span>
                      <span>{kinds[e.kind]}</span>
                    </p>
                    {e.href ? (
                      <Link href={e.href} className="group mt-2 inline-flex items-baseline gap-2 text-xl font-medium tracking-[-0.02em] md:text-2xl">
                        <span className="link-underline">{e.title}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 translate-y-0.5 text-accent-text transition-transform group-hover:translate-x-1" aria-hidden />
                      </Link>
                    ) : (
                      <p className="mt-2 text-xl font-medium tracking-[-0.02em] md:text-2xl">{e.title}</p>
                    )}
                    {e.description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-2">{e.description}</p>}
                  </motion.li>
                ))}
              </ol>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </div>
  );
}
