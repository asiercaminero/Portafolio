import type { Metadata } from "next";
import Link from "next/link";
import { education, experience } from "@/content/education";
import { getProject } from "@/content/projects";
import { profile } from "@/content/profile";
import { Container, PageIntro, Tag } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Formación",
  description: "Automatización y Robótica Industrial en FP Barakaldo y Bachillerato Tecnológico en La Salle Bilbao.",
  alternates: { canonical: "/formacion" },
};

export default function EducationPage() {
  return (
    <>
      <PageIntro
        index="05"
        eyebrow="Formación"
        title="Formación"
        lede="De dónde vengo y dónde estoy construyendo mi base técnica: del Bachillerato Tecnológico, donde nació Electrobump, a la automatización y la robótica industrial."
      />

      <Container className="mt-20 md:mt-28">
        <ol className="space-y-20">
          {education.map((e, i) => (
            <Reveal as="li" key={e.id}>
              <article className="grid gap-8 border-t border-line pt-6 md:grid-cols-12">
                <div className="md:col-span-3">
                  <p className="label tabular-nums text-spark">{String(i + 1).padStart(2, "0")}</p>
                  <p className="label mt-3">{e.kind}</p>
                  <p className="mt-3 text-sm text-fg-2">{e.status}</p>
                  {e.period && <p className="label mt-2">{e.period}</p>}
                </div>
                <div className="md:col-span-9">
                  <h2 className="display text-4xl text-balance md:text-6xl">{e.title}</h2>
                  <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-lg text-fg-2">
                    <span>{e.center}</span>
                    {e.language && <span className="text-fg-3">· Estudios en {e.language.toLowerCase()}</span>}
                  </p>
                  {e.description && (
                    <div className="prose-body mt-6 max-w-2xl leading-relaxed text-fg-2">
                      {e.description.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  )}
                  {e.areas && (
                    <div className="mt-8">
                      <p className="label mb-3">{e.areasNote ?? "Áreas"}</p>
                      <ul className="grid gap-px overflow-hidden rounded-none border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
                        {e.areas.map((a) => (
                          <li key={a} className="bg-bg px-4 py-3 text-sm">
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {e.relatedProjects && e.relatedProjects.length > 0 && (
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <span className="label">Proyectos de esta etapa</span>
                      {e.relatedProjects.map((slug) => {
                        const p = getProject(slug);
                        return p ? (
                          <Link key={slug} href={`/proyectos/${slug}`} className="hover:opacity-80">
                            <Tag tone="accent">{p.title}</Tag>
                          </Link>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </Container>

      {experience.length > 0 && (
        <Container className="mt-28">
          <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-12">
            <h2 className="label md:col-span-3">Experiencia</h2>
            <ul className="space-y-10 md:col-span-9">
              {experience.map((x) => (
                <li key={x.id}>
                  <p className="label">{x.period}</p>
                  <p className="mt-2 text-2xl font-medium">
                    {x.role} · {x.company}
                  </p>
                  {x.place && <p className="text-fg-2">{x.place}</p>}
                  {x.description?.map((d) => (
                    <p key={d} className="mt-3 max-w-2xl text-fg-2">
                      {d}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      )}

      <Container className="mt-28">
        <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-12">
          <h2 className="label md:col-span-3">Idiomas</h2>
          <div className="md:col-span-9">
            <ul className="grid gap-px overflow-hidden rounded-none border border-line bg-line md:grid-cols-3">
              {profile.languages.map((l) => (
                <li key={l.name} className="bg-bg p-5">
                  <p className="text-xl font-medium">{l.name}</p>
                  <p className="label mt-2 text-accent-text">{l.level}</p>
                  {l.note && <p className="mt-4 text-sm text-fg-2">{l.note}</p>}
                </li>
              ))}
            </ul>
            <p className="label mt-3 normal-case tracking-normal">{profile.languagesNote}</p>
          </div>
        </div>
      </Container>
    </>
  );
}
