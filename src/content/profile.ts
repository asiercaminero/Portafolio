/**
 * Datos del perfil. Es la fuente única de los datos que aparecen en la web.
 * Contacto: rellena solo lo que quieras publicar. Si todo está vacío,
 * la página /contacto y su enlace del menú no se generan.
 */
export const profile = {
  name: "Asier Caminero",
  firstName: "Asier",
  location: "Bizkaia, País Vasco",
  occupation: "Estudiante de Automatización y Robótica Industrial",

  headline: "Aprender. Construir. Evolucionar.",
  intro:
    "Estudio Automatización y Robótica Industrial y aprendo como mejor sé: con las manos dentro del proyecto. Monto y reparo mis propios drones FPV, he construido un robot móvil con ESP32 y, en equipo, llevamos una idea de energía urbana a dos concursos de innovación.",

  languages: [
    { name: "Castellano", level: "Nativo" },
    { name: "Euskera", level: "B1 aproximado", note: "Curso mis estudios actuales en euskera." },
    { name: "Inglés", level: "B1 aproximado", note: "Nivel correspondiente al Bachillerato." },
  ],
  languagesNote: "Niveles orientativos, sin certificación oficial.",

  /** Deja en blanco ("") lo que no quieras mostrar. */
  contact: {
    email: "camineroasier@gmail.com",
    linkedin: "",
    github: "",
    instagram: "",
    youtube: "",
  },
};

export const contactLinks = (
  [
    { key: "email", label: "Correo electrónico", href: profile.contact.email ? `mailto:${profile.contact.email}` : "", value: profile.contact.email },
    { key: "linkedin", label: "LinkedIn", href: profile.contact.linkedin, value: profile.contact.linkedin },
    { key: "github", label: "GitHub", href: profile.contact.github, value: profile.contact.github },
    { key: "instagram", label: "Instagram", href: profile.contact.instagram, value: profile.contact.instagram },
    { key: "youtube", label: "YouTube", href: profile.contact.youtube, value: profile.contact.youtube },
  ] as const
).filter((l) => l.href);

export const hasContact = contactLinks.length > 0;
