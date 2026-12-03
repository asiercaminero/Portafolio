import type { Metadata } from "next";
import Link from "next/link";
import { skillGroups, skillLevels, softSkills } from "@/content/skills";
import { getProject, projectNumber } from "@/content/projects";
import { Frame, PageIntro } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Competencias",
  description:
    "Conocimientos técnicos por áreas: electrónica, drones FPV, automatización industrial, diseño, IoT y sistemas, diferenciando experiencia práctica, conocimientos básicos y formación en curso.",
  alternates: { canonical: "/competencias" },
};

/** Referencias a proyectos como números enlazados: 01, 02… */
function ProjectRefs({ slugs }: { slugs?: string[] }) {
  if (!slugs?.length) return null;
  return (
    <span className="flex flex-wrap gap-3">
      {slugs.map((s) => {
        const p = getProject(s);
        if (!p) return null;
        return (
          <Link key={s} href={`/proyectos/${s}`} title={p.title} className="t-nav tabular-nums text-machine-gray underline-control hover:text-figure-black">
            {projectNumber(s)}
            <span className="sr-only"> {p.title}</span>
          </Link>
        );
      })}
    </span>
  );
}

export default function SkillsPage() {
  return (
    <>
      <PageIntro label="Competencias" title="Competencias">
        Lo que ya he puesto en práctica y lo que estoy aprendiendo, sin porcentajes ni barras de nivel. Los números
        enlazan con los proyectos donde lo he aplicado.
      </PageIntro>

      <Frame className="py-16 md:py-20">
        {/* Cabecera de la tabla */}
        <div className="hidden grid-cols-12 gap-6 pb-4 md:grid">
          <span className="t-nav col-span-3 text-machine-gray">Área</span>
          <span className="t-nav col-span-4 text-machine-gray">Competencia</span>
          <span className="t-nav col-span-3 text-machine-gray">Nivel</span>
          <span className="t-nav col-span-2 text-right text-machine-gray">Proyectos</span>
        </div>

        {skillGroups.map((g) => (
          <section key={g.id} aria-labelledby={`g-${g.id}`} className="grid gap-4 border-t border-calibration-gray py-8 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-3">
              <h2 id={`g-${g.id}`} className="t-heading">
                {g.title}
              </h2>
              {g.note && <p className="t-body mt-2 text-machine-gray">{g.note}</p>}
            </div>
            <ul className="md:col-span-9">
              {g.skills.map((s) => (
                <li key={s.name} className="grid grid-cols-12 gap-x-6 gap-y-1 border-t border-calibration-gray py-3 first:border-t-0 first:pt-0 md:first:pt-0">
                  <span className="t-body col-span-12 sm:col-span-5 md:col-span-5">{s.name}</span>
                  <span className="t-nav col-span-8 text-machine-gray sm:col-span-4 sm:pt-1">{s.level ? skillLevels[s.level].label : "—"}</span>
                  <span className="col-span-4 flex justify-end sm:col-span-3 sm:pt-1">
                    <ProjectRefs slugs={s.projects} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div className="border-t border-calibration-gray" />
      </Frame>

      <section aria-labelledby="transversales" className="border-t border-calibration-gray">
        <Frame className="grid gap-10 py-20 md:grid-cols-12 md:py-24">
          <div className="md:col-span-3">
            <h2 id="transversales" className="t-heading">
              Competencias transversales
            </h2>
            <p className="t-body mt-3 text-machine-gray">Con los proyectos donde las he puesto en práctica.</p>
          </div>
          <ul className="border-b border-calibration-gray md:col-span-9">
            {softSkills.map((s) => (
              <li key={s.name} className="flex items-baseline justify-between gap-6 border-t border-calibration-gray py-4">
                <span className="t-media">{s.name}</span>
                <ProjectRefs slugs={s.projects} />
              </li>
            ))}
          </ul>
        </Frame>
      </section>
    </>
  );
}
