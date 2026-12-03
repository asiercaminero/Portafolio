import type { Project } from "../types";

const esp32Robot: Project = {
  slug: "esp32-robot",
  title: "AXIOM-R1",
  subtitle: "Robot ESP32 con seguimiento de líneas, conducción autónoma y control manual",
  tagline: "Un robot, tres modos: sigue la línea, conduce solo u obedece desde el navegador",
  summary:
    "Un robot móvil 4WD con ESP32 que sigue líneas, esquiva obstáculos por sí mismo y también se puede conducir desde una interfaz web. Montado prácticamente entero en casa.",
  description: [
    "El reto del ciclo de Automatización y Robótica Industrial era construir un robot móvil capaz de moverse de varias maneras: siguiendo una línea, tomando sus propias decisiones o siguiendo las órdenes de una persona.",
    "Aunque era un proyecto de clase, lo hice prácticamente todo de forma individual en casa, desde el montaje hasta las pruebas.",
  ],
  date: "2026-09",
  dateLabel: "Septiembre de 2026",
  category: "robotica",
  type: "Proyecto académico",
  status: "Finalizado",
  accent: "var(--fg)",
  featured: true,
  cover: {
    src: "/images/projects/esp32-robot/portada.webp",
    alt: "AXIOM-R1, vista delantera izquierda, con el sensor de ultrasonidos y el chasis transparente.",
    ratio: 1.2725,
    cutout: true,
  },
  gallery: [
    {
      src: "/images/projects/esp32-robot/delantera-derecha.webp",
      alt: "AXIOM-R1, vista delantera derecha.",
      ratio: 1.3333,
      cutout: true,
    },
    {
      src: "/images/projects/esp32-robot/trasera.webp",
      alt: "AXIOM-R1, vista trasera.",
      ratio: 1.3333,
      cutout: true,
    },
  ],
  facts: [
    { label: "Fecha", value: "Sep 2026" },
    { label: "Estudios", value: "Automatización y Robótica Industrial" },
    { label: "Microcontrolador", value: "ESP32" },
    { label: "Chasis", value: "4WD · motores DC" },
    { label: "Modos", value: "Manual, autónomo y seguidor de líneas" },
    { label: "Desarrollo", value: "Individual" },
    { label: "Entorno", value: "Arduino IDE" },
    { label: "Sensores", value: "HC-SR04 · QTR-8RC" },
    { label: "Motores", value: "Controlador L298N" },
  ],
  sections: [
    {
      title: "Seguidor de líneas",
      list: ["Seguimiento de líneas con el sensor QTR-8RC."],
    },
    {
      title: "Modo autónomo",
      list: ["Detección de obstáculos.", "Evasión de obstáculos con un sensor ultrasónico HC-SR04."],
    },
    {
      title: "Modo manual",
      list: ["Control mediante una interfaz web.", "Envío de instrucciones de movimiento al robot."],
    },
    {
      title: "Programación",
      body: [
        "Programé el robot en Arduino IDE y utilicé herramientas de inteligencia artificial como apoyo para desarrollar el código. Quiero ser claro: no escribí todo el código de forma independiente. La IA fue una herramienta dentro del proceso; mi trabajo fue integrarlo todo, probarlo y conseguir que funcionara en el robot real.",
      ],
    },
  ],
  challenges: [
    "Lo más difícil no fue que cada modo funcionara por separado, sino conseguir que el programa respondiera correctamente y que los distintos modos de conducción convivieran sin pisarse.",
  ],
  skills: [
    "Robótica móvil",
    "Microcontroladores",
    "ESP32",
    "Sensores",
    "Integración de hardware y software",
    "Control de movimiento",
    "Interfaces web de control",
    "Resolución de problemas",
    "Programación asistida por IA",
  ],
  technologies: ["ESP32", "Arduino IDE", "HC-SR04", "QTR-8RC", "L298N", "Servomotor MG90", "Interfaz web"],
  modules: ["robot-specs", "robot-diagram"],
  related: ["electrobump", "fpv-drone-02"],
};

export default esp32Robot;
