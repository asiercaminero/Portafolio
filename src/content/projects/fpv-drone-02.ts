import type { Project } from "../types";

const fpvDrone02: Project = {
  slug: "fpv-drone-02",
  title: "ONYX",
  subtitle: "Dron FPV de 5″ completamente negro",
  tagline: "Segunda versión: más potencia, más fiabilidad y todo lo aprendido con el primero",
  summary:
    "Un 5 pulgadas completamente negro. Mi segundo montaje, pensado desde el principio para ganar potencia y fiabilidad a partir de los aciertos y errores del primero.",
  description: [
    "El primer dron me enseñó lo que funcionaba y lo que podía mejorar. Con esa experiencia decidí construir un segundo modelo con un objetivo claro: más potencia y más fiabilidad.",
    "No fue repetir el proceso, sino mejorarlo. Volví a investigar y a elegir personalmente cada componente, esta vez sabiendo qué preguntas hacerme.",
  ],
  date: "2026-02-16",
  dateLabel: "16 de febrero de 2026",
  category: "drones",
  type: "Proyecto personal",
  status: "Construido",
  accent: "var(--fg)",
  featured: true,
  cover: {
    src: "/images/projects/fpv-drone-02/portada.webp",
    alt: "ONYX, vista delantera, con la batería sujeta sobre el chasis.",
    ratio: 1.7768,
    cutout: true,
  },
  gallery: [
    {
      src: "/images/projects/fpv-drone-02/delantera-gopro.webp",
      alt: "ONYX, vista delantera con una cámara GoPro montada.",
      ratio: 1.2928,
      cutout: true,
    },
    {
      src: "/images/projects/fpv-drone-02/trasera.webp",
      alt: "ONYX, vista trasera.",
      ratio: 1.8660,
      cutout: true,
    },
  ],
  facts: [
    { label: "Fecha", value: "16 feb 2026" },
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
  process: [
    { title: "Nueva investigación", text: "Revisar componentes con un objetivo claro: potencia y fiabilidad." },
    { title: "Selección de componentes", text: "Elección personal, esta vez con la experiencia del primer montaje." },
    { title: "Montaje y conexiones", text: "Ensamblaje y cableado, más limpio y ordenado." },
    { title: "Soldadura", text: "Soldadura de todas las conexiones electrónicas." },
    { title: "Configuración", text: "Configuración en Betaflight y listo para volar." },
  ],
  sections: [
    {
      title: "Reparaciones y modificaciones",
      body: [
        "Quien vuela FPV sabe que tarde o temprano toca reparar. Y cada reparación es también una forma de aprender. Con ambos drones he hecho reparaciones y modificaciones como estas:",
      ],
      list: [
        "Sustitución de motores.",
        "Sustitución de cámaras FPV.",
        "Sustitución de transmisores de vídeo (VTX).",
        "Mantenimiento de componentes electrónicos.",
        "Modificaciones del montaje.",
      ],
    },
  ],
  skills: [
    "Selección de componentes",
    "Soldadura electrónica",
    "Montaje",
    "Reparación",
    "Mantenimiento",
    "Configuración básica de Betaflight",
    "Sistemas de vídeo analógico",
  ],
  technologies: ["Betaflight", "ExpressLRS", "Vídeo analógico 5,8 GHz", "RadioMaster Boxer", "Fat Shark Dominator V3"],
  modules: ["drone-specs", "fpv-equipment"],
  related: ["fpv-drone-01"],
};

export default fpvDrone02;
