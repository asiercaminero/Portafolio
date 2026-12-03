import type { Project } from "../types";

const electrobump: Project = {
  slug: "electrobump",
  title: "Electrobump",
  tagline: "¿Y si cada coche que pasa por un badén ayudara a encender la ciudad?",
  summary:
    "Una propuesta de innovación energética: badenes con elementos piezoeléctricos que aprovechan parte del esfuerzo mecánico del tráfico. Trabajo en equipo, dos reconocimientos.",
  description: [
    "Cada día, miles de coches pasan sobre los badenes de una ciudad. Ese esfuerzo mecánico se pierde sin más. Electrobump parte de una idea sencilla: integrar elementos piezoeléctricos en el propio badén para transformar parte de esa energía en electricidad.",
    "La energía obtenida podría alimentar la propia infraestructura de la calle, como farolas, semáforos u otros servicios. Más que inventar algo nuevo, el proyecto propone aprovechar mejor lo que ya existe, como un pequeño paso hacia ciudades más inteligentes y sostenibles.",
  ],
  date: "2024",
  dateLabel: "2024",
  category: "innovacion",
  type: "Proyecto académico",
  status: "Finalizado · propuesta conceptual",
  accent: "var(--fg)",
  featured: true,
  facts: [
    { label: "Año", value: "2024" },
    { label: "Tipo", value: "Innovación y emprendimiento" },
    { label: "Centro", value: "La Salle Bilbao" },
    { label: "Etapa", value: "Bachillerato Tecnológico" },
    { label: "Equipo", value: "4 estudiantes" },
    { label: "Mi aportación", value: "Diseño e investigación" },
  ],
  gallery: [
    {
      src: "/images/projects/electrobump/bocetos.webp",
      alt: "Hoja de bocetos a lápiz con las piezas de MDF y goma EVA de la maqueta del badén, con sus medidas.",
      caption: "Bocetos de planificación de la maqueta: piezas, materiales y medidas.",
      credit: "Equipo Electrobump · web original del proyecto",
      ratio: 2400 / 1395,
    },
    {
      src: "/images/projects/electrobump/baden-medidas.webp",
      alt: "Modelo digital de un badén con cotas y un disco de color cobre en la franja central.",
      caption: "Modelo del badén con sus cotas, tal y como se publicó en la web del proyecto.",
      credit: "Equipo Electrobump · web original del proyecto",
      ratio: 1135 / 794,
    },
  ],
  sections: [
    {
      title: "El problema",
      body: [
        "Una ciudad nunca se apaga: el alumbrado y los semáforos consumen energía a todas horas. Mientras tanto, el tráfico atraviesa una y otra vez badenes y reductores de velocidad, y cada paso es un esfuerzo mecánico que se desperdicia.",
      ],
    },
    {
      title: "La solución propuesta",
      body: [
        "Convertir el badén en algo más que un reductor de velocidad: integrar generadores piezoeléctricos que transformen parte de esa presión en electricidad, y estudiar cómo usarla en la propia calle.",
        "Es una propuesta conceptual nacida en un contexto académico. La maqueta que construimos sirvió para explicar y defender la idea, no como prototipo funcional validado.",
      ],
    },
  ],
  contribution: [
    "Mi aportación se centró principalmente en el diseño y la investigación del proyecto: entender la tecnología piezoeléctrica y darle forma a la propuesta.",
    "Electrobump fue un trabajo en equipo de cuatro estudiantes. Los resultados y los reconocimientos pertenecen a todo el grupo.",
  ],
  process: [
    { title: "Investigación", text: "Entender cómo funciona la piezoelectricidad y dónde podría tener sentido en una ciudad." },
    { title: "Diseño conceptual", text: "Definir el sistema y cómo encajaría dentro de un badén real." },
    { title: "Desarrollo de la propuesta", text: "Ordenar la necesidad, la solución y sus beneficios en un relato claro." },
    { title: "Maqueta física", text: "Bocetos, medidas y una maqueta para que la idea se pudiera ver y tocar." },
    { title: "Página web", text: "Una web propia para presentar el proyecto." },
    { title: "Concursos", text: "Defenderlo ante jurados en dos concursos de innovación y emprendimiento." },
  ],
  skills: [
    "Investigación",
    "Diseño conceptual",
    "Innovación",
    "Trabajo en equipo",
    "Desarrollo de ideas",
    "Emprendimiento",
    "Resolución de problemas",
    "Sostenibilidad",
  ],
  technologies: ["Piezoelectricidad", "Maqueta física", "Página web"],
  awards: ["making-cities-2030", "youlead"],
  links: [
    { label: "Web original de Electrobump", href: "https://electrobump.netlify.app/", note: "Sitio del proyecto" },
  ],
  modules: ["energy-flow"],
  related: ["esp32-robot"],
};

export default electrobump;
