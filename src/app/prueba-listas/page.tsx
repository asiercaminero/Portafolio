import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { Frame, Label } from "@/components/ui/primitives";
import { ProjectList } from "@/components/projects/ProjectList";

/** Página temporal para comparar las dos variantes del listado de proyectos. */
export const metadata: Metadata = { title: "Prueba de listas", robots: { index: false } };

export default function ListTestPage() {
  return (
    <Frame className="pb-24 pt-36">
      <Label>Opción A · lista sin fotos</Label>
      <div className="mt-8">
        <ProjectList projects={projects} variant="plain" headingLevel={2} />
      </div>
      <div className="mt-32">
        <Label>Opción B · lista con foto pequeña</Label>
      </div>
      <div className="mt-8">
        <ProjectList projects={projects} variant="thumb" headingLevel={2} />
      </div>
    </Frame>
  );
}
