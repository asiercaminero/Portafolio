"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ImageAsset, Project, ProjectCategory } from "@/content/types";
import { categories } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";

type Item = { project: Project; cover?: ImageAsset; number: string };
type Filter = "todos" | ProjectCategory | "academico" | "personal";

const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

export function ProjectsExplorer({ items }: { items: Item[] }) {
  const [filter, setFilter] = useState<Filter>("todos");

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "todos" as Filter, label: "Todos", count: items.length },
    ...(Object.keys(categories) as ProjectCategory[]).map((c) => ({
      id: c as Filter,
      label: categories[c],
      count: items.filter((i) => i.project.category === c).length,
    })),
    { id: "academico" as Filter, label: "Académicos", count: items.filter((i) => /académico/i.test(i.project.type)).length },
    { id: "personal" as Filter, label: "Personales", count: items.filter((i) => /personal/i.test(i.project.type)).length },
  ].filter((f) => f.count > 0);

  const visible = items.filter(({ project }) => {
    if (filter === "todos") return true;
    if (filter === "academico") return /académico/i.test(project.type);
    if (filter === "personal") return /personal/i.test(project.type);
    return project.category === filter;
  });

  return (
    <div>
      <div role="group" aria-label="Filtrar proyectos" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.78rem] font-semibold uppercase tracking-[0.025em] ring-1 ring-inset transition-colors ${
              filter === f.id ? "text-fg ring-fg" : "text-fg-3 ring-line hover:text-fg hover:ring-line-strong"
            }`}
          >
            {f.label}
            <span className="font-mono text-[0.68rem] tabular-nums opacity-60">{f.count}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} proyectos mostrados
      </p>

      <motion.ul layout className="mt-16 grid gap-x-12 gap-y-24 md:grid-cols-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item, i) => (
            <motion.li
              key={item.project.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={visible.length === 1 ? "md:col-span-8" : spans[i % spans.length]}
            >
              <ProjectCard project={item.project} cover={item.cover} number={item.number} size={i % 4 === 0 || i % 4 === 3 ? "lg" : "md"} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
