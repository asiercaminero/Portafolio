/**
 * Información personal. Es la fuente única de los datos que aparecen en la web.
 * Contacto: rellena solo lo que quieras publicar. Si todo está vacío,
 * la página /contacto y su enlace del menú no se generan.
 */
export const profile = {
  name: "Asier Caminero",
  firstName: "Asier",
  age: 19,
  location: "Bizkaia, País Vasco",
  occupation: "Estudiante de Automatización y Robótica Industrial",
  driving: "Permiso de conducir B",

  headline: "Aprender. Construir. Evolucionar.",
  intro:
    "Estudio Automatización y Robótica Industrial y aprendo como mejor sé: con las manos dentro del proyecto. Monto y reparo mis propios drones FPV, he construido un robot móvil con ESP32 y, en equipo, llevamos una idea de energía urbana a dos concursos de innovación.",

  /** Frase grande de la portada. Las palabras terminadas en * se resaltan en cobre. */
  manifesto:
    "Me interesa lo que hay dentro de las cosas.* Abrirlas, entender por qué funcionan* y volver a montarlas un poco mejor.* Cada proyecto empieza con una pregunta y termina con algo que puedo tocar, volar o conducir.",

  about: [
    "Tengo 19 años y estudio Automatización y Robótica Industrial en FP Barakaldo. Desde siempre me ha movido la misma pregunta: ¿qué hay dentro y por qué funciona? Esa curiosidad me ha llevado de la electrónica a los drones, y de los drones a la robótica.",
    "Aprendo haciendo. Investigo, elijo las piezas, monto, sueldo y configuro; y cuando algo falla, vuelvo a empezar con lo aprendido. Así nacieron mis dos drones FPV y mi robot con ESP32, y con esa misma actitud afronté junto a mi equipo los concursos de innovación con Electrobump.",
    "Fuera del taller me encontrarás en la montaña, con el alpinismo como una de mis grandes aficiones, o entrenando en el gimnasio, que forma parte de mi rutina.",
    "Todavía no he decidido hacia qué rama quiero especializarme, y por eso sigo explorando. Este portafolio es mi cuaderno de bitácora: aquí recojo lo que construyo, lo que aprendo y cómo voy evolucionando.",
  ],

  values: [
    { title: "Curiosidad", text: "Antes de usar algo, quiero entender qué hay dentro y por qué funciona." },
    { title: "Práctica", text: "La teoría cobra sentido cuando la sueldo, la monto y la pruebo." },
    { title: "Iniciativa", text: "Mis drones empezaron sin que nadie me los pidiera: solo con ganas de aprender." },
    { title: "Evolución", text: "Cada proyecto parte de lo que aprendí, y de lo que fallé, en el anterior." },
  ],

  languages: [
    { name: "Castellano", level: "Nativo" },
    { name: "Euskera", level: "B1 aproximado", note: "Curso mis estudios actuales en euskera." },
    { name: "Inglés", level: "B1 aproximado", note: "Nivel correspondiente al Bachillerato." },
  ],
  languagesNote: "Niveles orientativos, sin certificación oficial.",

  /** Deja en blanco ("") lo que no quieras mostrar. */
  contact: {
    email: "",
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
