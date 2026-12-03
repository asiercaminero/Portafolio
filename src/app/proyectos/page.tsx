import type { Metadata } from "next";
import Link from "next/link";
import { categories, chronological, projectNumber, projects } from "@/content/projects";
import { projectMedia } from "@/lib/media";
import { Frame, PageIntro } from "@/components/ui/primitives";
import { ProjectChapter } from "@/components/projects/ProjectChapter";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Electrobump, dos drones FPV de 5 pulgadas construidos desde cero y un robot móvil con ESP32.",
  alternates: { canonical: "/proyectos" },
};

export default function ProjectsPage() {
  const total = String(projects.length).padStart(2, "0");
  return (
    <>
      <PageIntro label={`Proyectos · ${total}`} title="Proyectos">
        Lo que he investigado, diseñado y construido. Una idea de energía urbana, dos drones y un robot: cada proyecto
        empieza donde terminó el anterior.
      </PageIntro>

      {/* Índice: una fila por proyecto */}
      <Frame className="py-16 md:py-20">
        <ol className="border-b border-calibration-gray">
          {chronological.map((p) => (
            <li key={p.slug} className="border-t border-calibration-gray">
              <Link href={`/proyectos/${p.slug}`} className="group grid items-baseline gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                <span className="t-nav tabular-nums text-machine-gray sm:col-span-1">{projectNumber(p.slug)}</span>
                <span className="sm:col-span-6">
                  <span className="t-media block group-hover:text-machine-gray">{p.title}</span>
                  {p.subtitle && <span className="t-nav mt-2 block text-machine-gray">{p.subtitle}</span>}
                </span>
                <span className="t-nav text-machine-gray sm:col-span-3">{categories[p.category]}</span>
                <span className="t-nav text-machine-gray sm:col-span-2 sm:text-right">{p.dateLabel}</span>
              </Link>
            </li>
          ))}
        </ol>
      </Frame>

      {chronological.map((p, i) => (
        <ProjectChapter
          key={p.slug}
          project={p}
          cover={projectMedia(p).cover}
          number={projectNumber(p.slug)}
          total={total}
          priority={i === 0}
        />
      ))}
    </>
  );
}
