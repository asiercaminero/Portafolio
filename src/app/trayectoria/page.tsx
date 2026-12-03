import type { Metadata } from "next";
import { timeline, timelineKinds } from "@/content/timeline";
import { Container, PageIntro } from "@/components/ui/primitives";
import { TimelineView } from "@/components/timeline/TimelineView";

export const metadata: Metadata = {
  title: "Trayectoria",
  description: "Cronología de proyectos, reconocimientos y formación de Asier Caminero desde 2024.",
  alternates: { canonical: "/trayectoria" },
};

export default function TimelinePage() {
  return (
    <>
      <PageIntro
        index="08"
        eyebrow="Trayectoria"
        title="Trayectoria"
        lede="El camino hasta aquí, hito a hito. Una línea que se alarga con cada proyecto, cada estudio y cada experiencia nueva."
      />
      <Container className="mt-16 md:mt-24">
        <TimelineView entries={timeline} kinds={timelineKinds} />
      </Container>
    </>
  );
}
