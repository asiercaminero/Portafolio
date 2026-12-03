/**
 * Tipos del sistema de contenido.
 * Todo el contenido del portafolio vive en /src/content y se describe con estos tipos.
 * Los campos marcados con «?» son opcionales: si no tienen contenido, la web los oculta.
 */

/** Ruta pública de una imagen, relativa a /public (p. ej. "/images/projects/fpv-drone-01/frontal.webp"). */
export type ImageAsset = {
  src: string;
  alt: string;
  caption?: string;
  /** Autoría o procedencia de la imagen, si no es propia. */
  credit?: string;
  /** Proporción natural (ancho / alto). Si se omite se usa un encuadre 4:3. */
  ratio?: number;
};

export type VideoAsset =
  | { kind: "file"; src: string; title: string; poster?: string; date?: string }
  | { kind: "youtube"; id: string; title: string; date?: string }
  | { kind: "vimeo"; id: string; title: string; date?: string }
  | { kind: "link"; href: string; title: string; platform: string; date?: string };

export type ExternalLink = {
  label: string;
  href: string;
  /** Aclaración breve: tipo de fuente, medio, etc. */
  note?: string;
};

export type Fact = { label: string; value: string };

export type ProjectCategory = "innovacion" | "drones" | "robotica";

/** Bloques especiales que algunas páginas de proyecto pueden activar. */
export type ProjectModule = "energy-flow" | "drone-evolution" | "fpv-equipment" | "robot-diagram";

export type ProjectSection = {
  title: string;
  body?: string[];
  list?: string[];
};

export type Project = {
  /** Identificador y URL: /proyectos/<slug> */
  slug: string;
  title: string;
  /** Frase corta bajo el título. */
  tagline: string;
  /** Descripción breve para tarjetas y metadatos. */
  summary: string;
  /** Descripción completa (párrafos). */
  description: string[];
  /** Fecha ISO: "2024", "2025-07" o "2025-07-04". Se usa para ordenar. */
  date: string;
  /** Fecha tal y como se muestra. */
  dateLabel: string;
  category: ProjectCategory;
  type: "Proyecto académico" | "Proyecto personal" | string;
  status: string;
  /** Color propio del proyecto (hex). */
  accent: string;
  /** Destacar en la página de inicio. */
  featured?: boolean;
  /** Ficha técnica / datos clave. Solo datos confirmados. */
  facts?: Fact[];
  cover?: ImageAsset;
  gallery?: ImageAsset[];
  videos?: VideoAsset[];
  skills: string[];
  technologies?: string[];
  contribution?: string[];
  /** Secciones narrativas libres: problema, solución, motivación… */
  sections?: ProjectSection[];
  process?: { title: string; text?: string }[];
  challenges?: string[];
  learnings?: string[];
  /** Identificadores de premios (ver achievements.ts). */
  awards?: string[];
  links?: ExternalLink[];
  /** Slugs de proyectos relacionados. */
  related?: string[];
  modules?: ProjectModule[];
};

export type Award = {
  id: string;
  title: string;
  year: string;
  /** Fecha ISO para ordenar en la trayectoria. */
  date: string;
  place: string;
  organization: string;
  recognition: string;
  prize?: string;
  prizeNote?: string;
  description: string[];
  /** Slug del proyecto relacionado. */
  project?: string;
  images?: ImageAsset[];
  links?: ExternalLink[];
};

export type Education = {
  id: string;
  title: string;
  center: string;
  status: string;
  kind: "Formación Profesional" | "Bachillerato" | "Formación complementaria" | string;
  language?: string;
  /** Solo si se conocen. No inventar fechas. */
  period?: string;
  description?: string[];
  areas?: string[];
  areasNote?: string;
  notes?: string[];
  relatedProjects?: string[];
};

/** Experiencia laboral o prácticas. Vacío hasta que exista. */
export type Experience = {
  id: string;
  role: string;
  company: string;
  place?: string;
  period: string;
  date: string;
  description?: string[];
  skills?: string[];
};

export type SkillLevel = "practica" | "basico" | "formacion";

export type Skill = {
  name: string;
  level?: SkillLevel;
  /** Proyectos donde se ha aplicado. */
  projects?: string[];
};

export type SkillGroup = {
  id: string;
  title: string;
  note?: string;
  skills: Skill[];
};

export type TimelineEntry = {
  /** ISO, para ordenar. */
  date: string;
  dateLabel: string;
  kind: "proyecto" | "reconocimiento" | "formacion" | "experiencia" | "personal";
  title: string;
  description?: string;
  href?: string;
};

export type Interest = {
  id: string;
  title: string;
  summary: string;
  body?: string[];
  images?: ImageAsset[];
  /** Carpetas dentro de /public/images/interests de las que cargar fotos automáticamente. */
  folders?: string[];
  /** Entradas futuras: ascensiones, rutas, experiencias… */
  entries?: { title: string; date?: string; text?: string; image?: ImageAsset }[];
  relatedProjects?: string[];
};
