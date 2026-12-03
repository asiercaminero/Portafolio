import type { Education, Experience } from "./types";

export const education: Education[] = [
  {
    id: "automatizacion-robotica",
    title: "Automatización y Robótica Industrial",
    center: "FP Barakaldo",
    kind: "Formación Profesional",
    status: "Cursando actualmente",
    language: "Euskera",
    description: [
      "Formación centrada en los sistemas automáticos y robóticos que mueven la industria: de los sensores y actuadores a la programación de PLC. Es donde estoy construyendo mi base técnica, y lo estoy haciendo en euskera.",
    ],
    areas: [
      "Automatización industrial",
      "Programación de PLC",
      "Sistemas eléctricos",
      "Robótica",
      "Electrónica",
      "Sensores y actuadores",
      "Simulación industrial",
      "Sistemas de comunicación",
      "Diseño técnico",
    ],
    areasNote: "Áreas que estoy aprendiendo durante el ciclo.",
    relatedProjects: ["esp32-robot"],
  },
  {
    id: "prl",
    title: "Prevención de Riesgos Laborales",
    center: "FP Barakaldo",
    kind: "Formación complementaria",
    status: "45 horas · integrada en el ciclo",
    description: [
      "Formación de 45 horas realizada durante el primer trimestre de Automatización y Robótica Industrial, como parte de los propios estudios.",
    ],
  },
  {
    id: "bachillerato",
    title: "Bachillerato Tecnológico",
    center: "La Salle Bilbao",
    kind: "Bachillerato",
    status: "Completado",
    description: [
      "La etapa en la que empecé a convertir ideas en proyectos. Allí desarrollé Electrobump junto a tres compañeros y lo defendimos en los concursos Making Cities 2030 y YouLead.",
    ],
    relatedProjects: ["electrobump"],
  },
];

/**
 * Experiencia laboral y prácticas.
 * Cuando añadas una entrada, aparecerá automáticamente en Formación y en la Trayectoria.
 */
export const experience: Experience[] = [];
