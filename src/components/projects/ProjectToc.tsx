"use client";

import { useEffect, useState } from "react";

/** Índice lateral flotante de la página de proyecto: marca el bloque visible. */
export function ProjectToc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    els.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, [items]);

  return (
    <nav aria-label="Secciones del proyecto" className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 2xl:block">
      <ol className="flex flex-col items-end gap-2.5">
        {items.map((it, i) => {
          const on = it.id === active;
          return (
            <li key={it.id}>
              <a href={`#${it.id}`} className="group flex items-center gap-3" aria-current={on ? "true" : undefined}>
                <span
                  className={`label whitespace-nowrap rounded-full px-2 py-1 transition-all duration-300 ${
                    on ? "bg-bg-3 text-fg opacity-100" : "translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} · {it.title}
                </span>
                <span
                  className={`block h-px transition-all duration-500 ${on ? "w-8 bg-[var(--p)]" : "w-4 bg-line-strong group-hover:w-6 group-hover:bg-fg-2"}`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
