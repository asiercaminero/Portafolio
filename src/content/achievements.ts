import type { Award } from "./types";

/**
 * Premios y reconocimientos.
 * Las fotografías se cargan automáticamente desde /public/images/awards/<id>/
 * (o puedes listarlas en «images» con su texto alternativo).
 */
export const awards: Award[] = [
  {
    id: "making-cities-2030",
    title: "BBVA Making Cities 2030",
    year: "2024",
    date: "2024",
    place: "Bilbao",
    organization: "Universidad de Deusto, en colaboración con BBVA",
    recognition: "Premio a la creatividad y originalidad",
    prize: "2.000 €",
    prizeNote: "Premio económico concedido al centro educativo.",
    description: [
      "Making Cities 2030 es una iniciativa de la Universidad de Deusto, en colaboración con BBVA, que invita a centros educativos a proponer proyectos sobre desarrollo urbano sostenible y los Objetivos de Desarrollo Sostenible.",
      "Allí presentamos Electrobump, nuestra propuesta de badenes capaces de aprovechar la energía del paso de los coches, y el jurado la reconoció con el premio a la creatividad y originalidad.",
    ],
    project: "electrobump",
    links: [
      {
        label: "Jóvenes vascos diseñan con la ayuda de BBVA unas ciudades mejores para vivir",
        href: "https://www.eldiario.es/euskadi/eldiariobrands-euskadi/bbva/jovenes-vascos-disenan-ayuda-bbva-ciudades-mejores-vivir_1_10962856.html",
        note: "elDiario.es · contenido ofrecido por BBVA · 27 feb 2024",
      },
    ],
  },
  {
    id: "youlead",
    title: "YouLead",
    year: "2024",
    date: "2024",
    place: "Valencia",
    organization: "Concurso nacional de emprendimiento",
    recognition: "Primer puesto",
    prize: "Beca Summer Experience de EDEM",
    prizeNote: "Beca de dos semanas para la Summer Experience de EDEM.",
    description: [
      "YouLead es un concurso nacional de emprendimiento celebrado en Valencia. Allí presentamos también Electrobump y obtuvimos el primer puesto. El premio: una beca de dos semanas para la Summer Experience de EDEM.",
    ],
    project: "electrobump",
  },
];

export function getAward(id: string) {
  return awards.find((a) => a.id === id);
}
