import type { Metadata } from "next";
import { categories, projectNumber, projects } from "@/content/projects";
import { projectVisual } from "@/lib/media";
import { Frame, PageIntro } from "@/components/ui/primitives";
import { ProjectFeature } from "@/components/projects/ProjectFeature";
import { ProjectIndex } from "@/components/projects/ProjectIndex";
import { DroneSpecSheet, RobotSpecSheet } from "@/components/projects/TechSheets";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "ONYX e IGNIS-5, dos drones FPV de 5 pulgadas; AXIOM-R1, un robot con ESP32; y Electrobump, una propuesta de energía urbana.",
  alternates: { canonical: "/proyectos" },
};

export default function ProjectsPage() {
  const total = String(projects.length).padStart(2, "0");
  const rows = projects.map((p) => {
    const v = projectVisual(p);
    return {
      slug: p.slug,
      number: projectNumber(p.slug),
      title: p.title,
      subtitle: p.subtitle,
      meta: `${categories[p.category]} · ${p.dateLabel}`,
      image: v ? { src: v.src, cutout: !!v.cutout } : undefined,
    };
  });

  return (
    <>
      <PageIntro label={`Proyectos · ${total}`} title="Lo que he construido.">
        Dos drones, un robot y una idea de energía urbana. Cada proyecto empieza donde terminó el anterior.
      </PageIntro>

      <Frame className="pb-16 md:pb-24">
        <ProjectIndex rows={rows} />
      </Frame>

      {projects.map((p, i) => (
        <ProjectFeature key={p.slug} project={p} visual={projectVisual(p)} number={projectNumber(p.slug)} index={i} headingLevel={2} />
      ))}

      <DroneSpecSheet />
      <RobotSpecSheet />
    </>
  );
}
