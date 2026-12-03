import type { Project } from "../types";

const fpvDrone01: Project = {
  slug: "fpv-drone-01",
  title: "IGNIS-5",
  subtitle: "Dron FPV de 5″ negro con detalles rojos",
  tagline: "De una caja de piezas a un dron que vuela: mi primer montaje FPV",
  summary:
    "Un dron de 5 pulgadas en rojo y negro, construido pieza a pieza: investigué y elegí cada componente, lo monté, lo soldé y lo configuré con Betaflight.",
  description: [
    "El vuelo FPV siempre me ha atraído por la libertad que transmite: ver a través de los ojos del dron y controlarlo directamente. Pero no me bastaba con comprar uno. Quería pilotar algo construido con mis propias manos.",
    "Así que me metí en este mundo de forma autodidacta. Antes de comprar una sola pieza, investigué qué hace cada componente, cómo funciona y, sobre todo, cuáles son compatibles entre sí.",
  ],
  date: "2025-07-04",
  dateLabel: "4 de julio de 2025",
  category: "drones",
  type: "Proyecto personal",
  status: "Construido",
  accent: "var(--fg)",
  featured: true,
  cover: {
    src: "/images/projects/fpv-drone-01/portada.webp",
    alt: "IGNIS-5, vista delantera, con la cámara FPV roja y la antena de vídeo.",
    ratio: 1.3333,
    cutout: true,
  },
  gallery: [
    {
      src: "/images/projects/fpv-drone-01/delantera-gopro.webp",
      alt: "IGNIS-5, vista delantera con una cámara GoPro montada.",
      ratio: 1.4883,
      cutout: true,
    },
    {
      src: "/images/projects/fpv-drone-01/trasera.webp",
      alt: "IGNIS-5, vista trasera.",
      ratio: 1.5000,
      cutout: true,
    },
  ],
  facts: [
    { label: "Fecha", value: "4 jul 2025" },
    { label: "Batería", value: "LiPo 6S · 1550 mAh" },
    { label: "Motores", value: "AE2207 V2 · 1960 KV" },
    { label: "ESC", value: "Argus 60 A" },
    { label: "Tamaño", value: "5 pulgadas" },
    { label: "Peso", value: "645 g con GoPro" },
    { label: "Controladora", value: "AxisFlying Argus F405" },
    { label: "Radio", value: "ExpressLRS 2,4 GHz" },
    { label: "Vídeo", value: "Analógico 5,8 GHz" },
    { label: "Firmware", value: "Betaflight" },
    { label: "Montaje", value: "Propio" },
    { label: "Componentes", value: "Selección propia" },
  ],
  sections: [
    {
      title: "Motivación",
      body: [
        "Volar era el objetivo, pero no el único. Quería entender qué ocurre dentro del dron: cómo se comunican las piezas, por qué vuela estable y qué hacer cuando algo deja de funcionar.",
      ],
    },
  ],
  process: [
    { title: "Investigación", text: "Qué hace cada pieza y cuáles encajan entre sí, antes de gastar nada." },
    { title: "Selección de componentes", text: "Cada componente, elegido por mí." },
    { title: "Montaje", text: "Del chasis vacío a un dron completo." },
    { title: "Soldadura", text: "Cada conexión electrónica, soldada a mano." },
    { title: "Configuración", text: "Puesta a punto básica en Betaflight, hasta el primer vuelo." },
  ],
  learnings: [
    "Llegué con nociones básicas de soldadura y salí con experiencia real: este montaje me obligó a afianzarlas conexión a conexión.",
    "Entender la compatibilidad entre componentes antes de comprarlos ahorra muchos problemas, y algo de dinero.",
  ],
  skills: [
    "Investigación técnica",
    "Selección de componentes",
    "Compatibilidad de hardware",
    "Soldadura electrónica",
    "Montaje",
    "Configuración básica de Betaflight",
    "Integración de sistemas electrónicos",
    "Aprendizaje autodidacta",
  ],
  technologies: ["Betaflight", "ExpressLRS", "Vídeo analógico 5,8 GHz", "Soldadura"],
  modules: ["drone-specs"],
  related: ["fpv-drone-02"],
};

export default fpvDrone01;
