import { hasContact } from "@/content/profile";

/** URL pública del sitio. Define NEXT_PUBLIC_SITE_URL en Vercel / Netlify. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const siteName = "Asier Caminero";
export const siteDescription =
  "Portafolio de Asier Caminero, estudiante de Automatización y Robótica Industrial: Electrobump, dos drones FPV, un robot móvil con ESP32 y los concursos de innovación.";

export type NavItem = { href: string; label: string };

/** Navegación técnica de la cabecera (seis etiquetas, como en la referencia). */
export const nav: NavItem[] = [
  { href: "/proyectos", label: "Proyectos" },
  { href: "/reconocimientos", label: "Concursos" },
  { href: "/trayectoria", label: "Trayectoria" },
  { href: "/formacion", label: "Formación" },
  { href: "/competencias", label: "Competencias" },
  ...(hasContact ? [{ href: "/contacto", label: "Contacto" }] : []),
];
