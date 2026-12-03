import type { Metadata } from "next";
import { chronological, projectNumber } from "@/content/projects";
import { projectMedia } from "@/lib/media";
import { Container, PageIntro } from "@/components/ui/primitives";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Electrobump, dos drones FPV de 5 pulgadas construidos desde cero y un robot móvil con ESP32.",
  alternates: { canonical: "/proyectos" },
};

export default function ProjectsPage() {
  const items = chronological.map((p) => ({ project: p, cover: projectMedia(p).cover, number: projectNumber(p.slug) }));
  return (
    <>
      <PageIntro
        index="03"
        eyebrow="Proyectos"
        title="Proyectos"
        lede="Lo que he investigado, diseñado y construido. Una idea de energía urbana, dos drones y un robot: cada proyecto empieza donde terminó el anterior."
      />
      <Container className="mt-16 md:mt-24">
        <ProjectsExplorer items={items} />
      </Container>
    </>
  );
}
