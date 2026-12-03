import type { SkillGroup, SkillLevel } from "./types";

/**
 * Niveles:
 *   practica  → aplicado en proyectos propios
 *   basico    → conocimientos básicos
 *   formacion → lo estoy aprendiendo en el ciclo
 */
export const skillLevels: Record<SkillLevel, { label: string; description: string }> = {
  practica: { label: "Experiencia práctica", description: "Aplicado en proyectos reales." },
  basico: { label: "Conocimientos básicos", description: "Primeros pasos y uso básico." },
  formacion: { label: "En formación", description: "Lo estoy aprendiendo en el ciclo." },
};

export const skillGroups: SkillGroup[] = [
  {
    id: "electronica",
    title: "Electrónica y robótica",
    skills: [
      { name: "Arduino IDE", level: "practica", projects: ["esp32-robot"] },
      { name: "ESP32", level: "practica", projects: ["esp32-robot"] },
      { name: "Soldadura electrónica", level: "practica", projects: ["fpv-drone-01", "fpv-drone-02"] },
      { name: "Sensores", level: "practica", projects: ["esp32-robot"] },
      { name: "Montaje de componentes electrónicos", level: "practica", projects: ["fpv-drone-01", "fpv-drone-02", "esp32-robot"] },
      { name: "Integración de hardware", level: "practica", projects: ["esp32-robot", "fpv-drone-02"] },
    ],
  },
  {
    id: "drones",
    title: "Drones FPV",
    skills: [
      { name: "Selección de componentes", level: "practica", projects: ["fpv-drone-01", "fpv-drone-02"] },
      { name: "Construcción de drones de 5 pulgadas", level: "practica", projects: ["fpv-drone-01", "fpv-drone-02"] },
      { name: "Reparación y mantenimiento", level: "practica", projects: ["fpv-drone-02"] },
      { name: "Sistemas de vídeo analógico", level: "practica", projects: ["fpv-drone-01", "fpv-drone-02"] },
      { name: "Betaflight", level: "basico", projects: ["fpv-drone-01", "fpv-drone-02"] },
    ],
  },
  {
    id: "automatizacion",
    title: "Automatización industrial",
    note: "Herramientas que utilizo durante el ciclo formativo.",
    skills: [
      { name: "Programación de PLC", level: "basico" },
      { name: "Siemens LOGO! Soft Comfort", level: "formacion" },
      { name: "Factory I/O", level: "formacion" },
      { name: "Simulación de procesos industriales", level: "formacion" },
    ],
  },
  {
    id: "diseno",
    title: "Diseño y fabricación",
    skills: [
      { name: "AutoCAD", level: "basico" },
      { name: "SolidWorks", level: "basico" },
      { name: "Impresión 3D", level: "basico" },
    ],
  },
  {
    id: "iot",
    title: "IoT y comunicaciones",
    note: "Conocimientos adquiridos durante la formación académica.",
    skills: [
      { name: "Node-RED", level: "formacion" },
      { name: "MQTT", level: "formacion" },
      { name: "MQTTX", level: "formacion" },
    ],
  },
  {
    id: "sistemas",
    title: "Sistemas y bases de datos",
    note: "Conocimientos adquiridos durante la formación académica.",
    skills: [
      { name: "VirtualBox", level: "formacion" },
      { name: "Ubuntu", level: "formacion" },
      { name: "DBeaver", level: "formacion" },
    ],
  },
  {
    id: "ia",
    title: "Inteligencia artificial como herramienta",
    note: "Uso la IA como apoyo para aprender, programar y desarrollar proyectos.",
    skills: [
      { name: "Claude Code" },
      { name: "Codex" },
      { name: "Programación asistida por IA", level: "practica", projects: ["esp32-robot"] },
    ],
  },
];

/** Competencias transversales, vinculadas a proyectos reales. */
export const softSkills: { name: string; projects: string[] }[] = [
  { name: "Investigación", projects: ["electrobump", "fpv-drone-01"] },
  { name: "Aprendizaje autodidacta", projects: ["fpv-drone-01", "fpv-drone-02"] },
  { name: "Iniciativa", projects: ["fpv-drone-01", "fpv-drone-02"] },
  { name: "Trabajo en equipo", projects: ["electrobump"] },
  { name: "Diseño conceptual", projects: ["electrobump"] },
  { name: "Resolución de problemas", projects: ["esp32-robot", "fpv-drone-02"] },
  { name: "Adaptación", projects: ["esp32-robot"] },
  { name: "Curiosidad tecnológica", projects: ["fpv-drone-01", "esp32-robot"] },
];
