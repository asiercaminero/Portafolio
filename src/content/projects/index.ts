import type { Project, ProjectCategory } from "../types";
import electrobump from "./electrobump";
import fpvDrone01 from "./fpv-drone-01";
import fpvDrone02 from "./fpv-drone-02";
import esp32Robot from "./esp32-robot";

/**
 * Para añadir un proyecto:
 *   1. Crea un archivo en esta carpeta copiando uno existente.
 *   2. Impórtalo y añádelo a esta lista.
 * La web genera automáticamente su tarjeta, su página y su entrada en el sitemap.
 */
const all: Project[] = [electrobump, fpvDrone01, fpvDrone02, esp32Robot];

/** Proyectos ordenados del más reciente al más antiguo. */
export const projects = [...all].sort((a, b) => b.date.localeCompare(a.date));

/** Orden cronológico (más antiguo primero), usado para numerar. */
export const chronological = [...all].sort((a, b) => a.date.localeCompare(b.date));

export function projectNumber(slug: string) {
  const i = chronological.findIndex((p) => p.slug === slug);
  return String(i + 1).padStart(2, "0");
}

export function getProject(slug: string) {
  return all.find((p) => p.slug === slug);
}

export const categories: Record<ProjectCategory, string> = {
  innovacion: "Innovación",
  drones: "Drones FPV",
  robotica: "Robótica",
};
