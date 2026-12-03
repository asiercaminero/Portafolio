import type { Metadata } from "next";
import { awards } from "@/content/achievements";
import { Container, PageIntro } from "@/components/ui/primitives";
import { AwardFeature } from "@/components/projects/AwardFeature";

export const metadata: Metadata = {
  title: "Premios y reconocimientos",
  description:
    "Reconocimientos obtenidos con Electrobump: premio a la creatividad y originalidad en BBVA Making Cities 2030 y primer puesto en YouLead.",
  alternates: { canonical: "/reconocimientos" },
};

export default function AwardsPage() {
  return (
    <>
      <PageIntro
        index="04"
        eyebrow="Premios y reconocimientos"
        title="Reconocimientos"
        lede="Dos concursos, un mismo proyecto y un mismo equipo. Electrobump lo desarrollamos cuatro estudiantes de Bachillerato en La Salle Bilbao, y estos reconocimientos pertenecen a los cuatro."
      />
      <Container className="mt-20 space-y-24 md:mt-28 md:space-y-32">
        {awards.map((a, i) => (
          <AwardFeature key={a.id} award={a} index={i} />
        ))}
      </Container>
    </>
  );
}
