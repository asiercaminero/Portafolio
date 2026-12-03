import type { Metadata } from "next";
import Link from "next/link";
import { skillGroups, skillLevels, softSkills } from "@/content/skills";
import { getProject, projectNumber } from "@/content/projects";
import type { SkillLevel } from "@/content/types";
import { Container, PageIntro } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Competencias",
  description:
    "Conocimientos técnicos organizados por áreas: electrónica, drones FPV, automatización industrial, diseño, IoT y sistemas, diferenciando experiencia práctica, conocimientos básicos y formación en curso.",
  alternates: { canonical: "/competencias" },
};

const levelStyle: Record<SkillLevel, string> = {
  practica: "bg-accent",
  basico: "border border-accent bg-transparent",
  formacion: "border border-dashed border-fg-3 bg-transparent",
};

function ProjectRefs({ slugs }: { slugs?: string[] }) {
  if (!slugs?.length) return null;
  return (
    <span className="flex flex-wrap gap-1.5">
      {slugs.map((s) => {
        const p = getProject(s);
        if (!p) return null;
        return (
          <Link
            key={s}
            href={`/proyectos/${s}`}
            title={p.title}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 font-mono text-[0.66rem] text-fg-2 transition-colors hover:border-line-strong hover:text-fg"
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: p.accent }} aria-hidden />
            {projectNumber(s)}
            <span className="sr-only">{p.title}</span>
          </Link>
        );
      })}
    </span>
  );
}

export default function SkillsPage() {
  return (
    <>
      <PageIntro
        index="06"
        eyebrow="Competencias"
        title="Competencias"
        lede="Lo que ya he puesto en práctica y lo que estoy aprendiendo, contado con honestidad: sin porcentajes ni barras de nivel. Si una competencia la he usado en un proyecto real, la encontrarás enlazada a él."
      />

      <Container className="mt-14">
        <ul className="flex flex-wrap gap-x-8 gap-y-3 border-y border-line py-4" aria-label="Leyenda">
          {(Object.keys(skillLevels) as SkillLevel[]).map((l) => (
            <li key={l} className="flex items-center gap-3 text-sm">
              <span className={`h-2.5 w-2.5 rounded-full ${levelStyle[l]}`} aria-hidden />
              <span className="text-fg">{skillLevels[l].label}</span>
              <span className="text-fg-3">{skillLevels[l].description}</span>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="mt-16 md:mt-20">
        <div className="grid gap-x-6 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 0.06} as="section">
              <div className="border-t border-line pt-5">
                <p className="label tabular-nums text-spark">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em]">{g.title}</h2>
                {g.note && <p className="mt-2 text-sm text-fg-3">{g.note}</p>}
                <ul className="mt-6 divide-y divide-line border-y border-line">
                  {g.skills.map((s) => (
                    <li key={s.name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
                      <span className="flex items-center gap-3">
                        {s.level ? (
                          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${levelStyle[s.level]}`} title={skillLevels[s.level].label} aria-hidden />
                        ) : (
                          <span className="h-2.5 w-2.5 shrink-0" aria-hidden />
                        )}
                        <span className="text-sm">{s.name}</span>
                        {s.level && <span className="sr-only">({skillLevels[s.level].label})</span>}
                      </span>
                      <ProjectRefs slugs={s.projects} />
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <Container className="mt-28">
        <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 className="label">Competencias transversales</h2>
            <p className="mt-3 text-sm text-fg-3">Relacionadas con los proyectos donde las he puesto en práctica.</p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-none border border-line bg-line sm:grid-cols-2 md:col-span-9 lg:grid-cols-4">
            {softSkills.map((s) => (
              <li key={s.name} className="flex flex-col justify-between gap-6 bg-bg p-5">
                <span className="font-medium">{s.name}</span>
                <ProjectRefs slugs={s.projects} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </>
  );
}
