import type { Metadata } from "next";
import Link from "next/link";
import { skillGroups, skillLevels, softSkills } from "@/content/skills";
import type { SkillLevel } from "@/content/types";
import { getProject } from "@/content/projects";
import { Frame, PageIntro } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { SplitReveal } from "@/components/fx/Interactive";

export const metadata: Metadata = {
  title: "Competencias",
  description:
    "Conocimientos técnicos por áreas: electrónica, drones FPV, automatización industrial, diseño, IoT y sistemas, diferenciando experiencia práctica, conocimientos básicos y formación en curso.",
  alternates: { canonical: "/competencias" },
};

const levelTone: Record<SkillLevel, string> = {
  practica: "text-spark",
  basico: "text-mist",
  formacion: "text-ash",
};

/** Proyectos donde se aplicó cada competencia, por su nombre. */
function ProjectRefs({ slugs }: { slugs?: string[] }) {
  const list = (slugs ?? []).map(getProject).filter((p) => p !== undefined);
  if (!list.length) return null;
  return (
    <span className="flex flex-wrap gap-x-4 gap-y-1">
      {list.map((p) => (
        <Link key={p.slug} href={`/proyectos/${p.slug}`} className="t-label link-ghost text-ash hover:text-bone">
          {p.title}
        </Link>
      ))}
    </span>
  );
}

export default function SkillsPage() {
  return (
    <>
      <PageIntro label="Competencias" title="Lo que sé hacer, y lo que estoy aprendiendo.">
        Sin porcentajes ni barras de nivel. Cada competencia dice si la he aplicado en un proyecto, si es un conocimiento
        básico o si la estoy aprendiendo en el ciclo.
      </PageIntro>

      <Frame className="pb-6">
        <ul className="flex flex-wrap gap-x-10 gap-y-3">
          {(Object.keys(skillLevels) as SkillLevel[]).map((k) => (
            <li key={k} className="t-label">
              <span className={levelTone[k]}>●</span> <span className="text-mist">{skillLevels[k].label}</span>
            </li>
          ))}
        </ul>
      </Frame>

      {skillGroups.map((g) => (
        <section key={g.id} aria-labelledby={`g-${g.id}`} className="py-14 md:py-20">
          <Frame className="grid gap-10 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <h2 id={`g-${g.id}`} className="t-heading text-balance">
                <SplitReveal text={g.title} />
              </h2>
              {g.note && <p className="t-small mt-4 max-w-[22rem] text-ash">{g.note}</p>}
            </div>
            <ul className="grid gap-8 sm:grid-cols-2 md:col-span-8 md:gap-x-10">
              {g.skills.map((s, i) => (
                <Reveal as="li" key={s.name} delay={i * 0.04} y={16}>
                  <p className="t-title">{s.name}</p>
                  {s.level && <p className={`t-label mt-2 ${levelTone[s.level]}`}>{skillLevels[s.level].label}</p>}
                  {s.projects && (
                    <div className="mt-2">
                      <ProjectRefs slugs={s.projects} />
                    </div>
                  )}
                </Reveal>
              ))}
            </ul>
          </Frame>
        </section>
      ))}

      <section aria-labelledby="transversales" className="py-16 md:py-24">
        <Frame className="grid gap-10 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <h2 id="transversales" className="t-heading text-balance">
              <SplitReveal text="Competencias transversales" />
            </h2>
            <p className="t-small mt-4 text-ash">Con los proyectos donde las he puesto en práctica.</p>
          </div>
          <ul className="grid gap-8 sm:grid-cols-2 md:col-span-8 md:gap-x-10">
            {softSkills.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 0.04} y={16}>
                <p className="t-subheading">{s.name}</p>
                <div className="mt-2">
                  <ProjectRefs slugs={s.projects} />
                </div>
              </Reveal>
            ))}
          </ul>
        </Frame>
      </section>
    </>
  );
}
