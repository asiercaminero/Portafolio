import type { Interest } from "./types";

/**
 * Intereses personales.
 * Las fotos se cargan automáticamente desde /public/images/interests/<id>/.
 * «entries» admite ascensiones, rutas o experiencias futuras: solo se muestran si existen.
 */
export const interests: Interest[] = [
  {
    id: "tecnologia",
    title: "Tecnología",
    summary:
      "Más que usar la tecnología, me interesa entenderla: cómo funcionan los sistemas, qué hace cada componente y cómo encajan entre sí. Y la mejor forma que conozco de aprenderlo es con un proyecto entre manos.",
    relatedProjects: ["esp32-robot", "electrobump"],
  },
  {
    id: "drones",
    title: "Drones FPV",
    summary: "Lo que empezó como curiosidad se ha convertido en un ciclo completo: construir, volar, romper, reparar, modificar y volver a volar.",
    relatedProjects: ["fpv-drone-01", "fpv-drone-02"],
  },
  {
    id: "mountain",
    title: "Montaña y alpinismo",
    summary: "Subir, explorar y desconectar. La montaña y el alpinismo son mi forma de salir del taller y descubrir entornos naturales.",
    folders: ["mountain", "alpinism"],
    entries: [],
  },
  {
    id: "gimnasio",
    title: "Gimnasio",
    summary: "El entrenamiento forma parte de mi rutina habitual: constancia, esfuerzo y la satisfacción de ir progresando poco a poco.",
  },
];
