import { hasContact } from "@/content/profile";

/** URL pública del sitio. Define NEXT_PUBLIC_SITE_URL en Vercel / Netlify. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const siteName = "Asier Caminero";
export const siteDescription =
  "Portafolio personal de Asier Caminero, estudiante de Automatización y Robótica Industrial: proyectos de drones FPV, robótica con ESP32 e innovación, reconocimientos y trayectoria.";

export type NavItem = { href: string; label: string; primary?: boolean };

export const nav: NavItem[] = [
  { href: "/", label: "Inicio" },
  { href: "/proyectos", label: "Proyectos", primary: true },
  { href: "/reconocimientos", label: "Concursos", primary: true },
  { href: "/trayectoria", label: "Trayectoria", primary: true },
  { href: "/sobre-mi", label: "Sobre mí", primary: true },
  { href: "/formacion", label: "Formación" },
  { href: "/competencias", label: "Competencias" },
  ...(hasContact ? [{ href: "/contacto", label: "Contacto" }] : []),
];
