import type { TimelineEntry } from "./types";
import { projects } from "./projects";
import { awards } from "./achievements";
import { experience } from "./education";

/**
 * Entradas manuales de la trayectoria.
 * Los proyectos, premios y experiencias se añaden automáticamente desde su propio archivo,
 * así que aquí solo van los hitos que no tienen página propia.
 */
const manual: TimelineEntry[] = [
  {
    date: "2024",
    dateLabel: "2024",
    kind: "reconocimiento",
    title: "Beca Summer Experience de EDEM",
    description: "Dos semanas de beca, el premio del primer puesto en YouLead con Electrobump.",
    href: "/reconocimientos#youlead",
  },
  {
    date: "9999",
    dateLabel: "Actualidad",
    kind: "formacion",
    title: "Automatización y Robótica Industrial",
    description: "Cursando en FP Barakaldo y sumando base técnica con cada proyecto.",
    href: "/formacion",
  },
];

const fromProjects: TimelineEntry[] = projects.map((p) => ({
  date: p.date,
  dateLabel: p.dateLabel,
  kind: "proyecto",
  title: p.slug === "electrobump" ? "Desarrollo de Electrobump" : p.title,
  description: p.summary,
  href: `/proyectos/${p.slug}`,
}));

const fromAwards: TimelineEntry[] = awards.map((a) => ({
  date: a.date,
  dateLabel: a.year,
  kind: "reconocimiento",
  title: `${a.title} · ${a.recognition}`,
  description: [a.place, a.prize].filter(Boolean).join(" · "),
  href: `/reconocimientos#${a.id}`,
}));

const fromExperience: TimelineEntry[] = experience.map((e) => ({
  date: e.date,
  dateLabel: e.period,
  kind: "experiencia",
  title: `${e.role} · ${e.company}`,
  description: e.description?.[0],
}));

const kindOrder: Record<TimelineEntry["kind"], number> = {
  proyecto: 0,
  reconocimiento: 1,
  experiencia: 2,
  formacion: 3,
  personal: 4,
};

/** Cronología completa, del más antiguo al más reciente. */
export const timeline: TimelineEntry[] = [...fromProjects, ...fromAwards, ...fromExperience, ...manual].sort(
  (a, b) => a.date.slice(0, 4).localeCompare(b.date.slice(0, 4)) || a.date.localeCompare(b.date) || kindOrder[a.kind] - kindOrder[b.kind],
);

export const timelineKinds: Record<TimelineEntry["kind"], string> = {
  proyecto: "Proyectos",
  reconocimiento: "Reconocimientos",
  formacion: "Formación",
  experiencia: "Experiencia",
  personal: "Personal",
};
