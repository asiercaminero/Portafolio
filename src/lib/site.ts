import { hasContact } from "@/content/profile";

/** URL pública del sitio. Define NEXT_PUBLIC_SITE_URL en Vercel / Netlify. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const siteName = "Asier Caminero";
export const siteDescription =
  "Portafolio de Asier Caminero: los drones FPV ONYX e IGNIS-5, el robot AXIOM-R1 con ESP32 y Electrobump, premiado en equipo en dos concursos de innovación.";

export type NavItem = { href: string; label: string };

/** Navegación principal. Primero el trabajo y los logros; lo personal, al final. */
export const nav: NavItem[] = [
  { href: "/proyectos", label: "Proyectos" },
  { href: "/reconocimientos", label: "Logros" },
  { href: "/competencias", label: "Competencias" },
  { href: "/trayectoria", label: "Trayectoria" },
  { href: "/formacion", label: "Formación" },
];

/** Acción principal de la cabecera (botón violeta). */
export const navCta: NavItem | null = hasContact ? { href: "/contacto", label: "Contacto" } : null;
