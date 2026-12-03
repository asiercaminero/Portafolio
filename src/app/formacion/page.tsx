import type { Metadata } from "next";
import Link from "next/link";
import { education, experience } from "@/content/education";
import { getProject } from "@/content/projects";
import { profile } from "@/content/profile";
import { Facts, Frame, Label, PageIntro, SparkList } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { SplitReveal } from "@/components/fx/Interactive";

export const metadata: Metadata = {
  title: "Formación",
  description: "Automatización y Robótica Industrial en FP Barakaldo y Bachillerato Tecnológico en La Salle Bilbao.",
  alternates: { canonical: "/formacion" },
};

export default function EducationPage() {
  return (
    <>
      <PageIntro label="Formación" title="Del Bachillerato a la industria.">
        Del Bachillerato Tecnológico, donde nació Electrobump, a la automatización y la robótica industrial.
      </PageIntro>

      {education.map((e, i) => {
        const facts = [
          { label: "Centro", value: e.center },
          { label: "Tipo", value: e.kind },
          { label: "Estado", value: e.status },
          ...(e.language ? [{ label: "Idioma", value: e.language }] : []),
          ...(e.period ? [{ label: "Periodo", value: e.period }] : []),
        ];
        const related = (e.relatedProjects ?? []).map(getProject).filter((p) => p !== undefined);
        return (
          <section key={e.id} aria-labelledby={`${e.id}-t`} className="py-16 md:py-24">
            <Frame className="grid gap-12 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-7">
                <Label>{String(i + 1).padStart(2, "0")}</Label>
                <h2 id={`${e.id}-t`} className="t-heading-lg mt-6 max-w-[16ch] text-balance">
                  <SplitReveal text={e.title} />
                </h2>
                {e.description && (
                  <Reveal className="flow t-body mt-8 max-w-[38rem] text-mist text-pretty">
                    {e.description.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </Reveal>
                )}
                {e.areas && (
                  <Reveal className="mt-12 max-w-[40rem]">
                    <Label tone="ash">{e.areasNote ?? "Áreas"}</Label>
                    <SparkList items={e.areas} className="mt-6 sm:grid-cols-2 sm:gap-x-10" />
                  </Reveal>
                )}
              </div>
              <Reveal delay={0.1} className="md:col-span-4 md:col-start-9 md:pt-12">
                <Facts facts={facts} className="sm:grid-cols-1" />
                {related.length > 0 && (
                  <div className="mt-10">
                    <p className="t-label text-ash">Proyectos de esta etapa</p>
                    <ul className="mt-3 grid gap-2">
                      {related.map((p) => (
                        <li key={p.slug}>
                          <Link href={`/proyectos/${p.slug}`} className="t-title link-ghost text-bone">
                            {p.title} →
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Reveal>
            </Frame>
          </section>
        );
      })}

      {experience.length > 0 && (
        <section aria-labelledby="experiencia" className="py-16 md:py-24">
          <Frame className="grid gap-10 md:grid-cols-12">
            <h2 id="experiencia" className="t-heading md:col-span-4">
              Experiencia
            </h2>
            <ul className="grid gap-10 md:col-span-8">
              {experience.map((x) => (
                <li key={x.id}>
                  <p className="t-label text-spark">{x.period}</p>
                  <p className="t-subheading mt-3">
                    {x.role} · {x.company}
                  </p>
                  {x.description?.map((d) => (
                    <p key={d} className="t-body mt-3 max-w-[40rem] text-mist">
                      {d}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          </Frame>
        </section>
      )}

      <section aria-labelledby="idiomas" className="py-16 md:py-24">
        <Frame className="grid gap-10 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <h2 id="idiomas" className="t-heading">
              Idiomas
            </h2>
            <p className="t-small mt-3 text-ash">{profile.languagesNote}</p>
          </div>
          <dl className="grid gap-10 sm:grid-cols-3 md:col-span-8">
            {profile.languages.map((l, i) => (
              <Reveal key={l.name} delay={i * 0.08}>
                <dt className="t-subheading">{l.name}</dt>
                <dd className="t-label mt-3 text-spark">{l.level}</dd>
                {"note" in l && l.note && <dd className="t-small mt-3 text-ash">{l.note}</dd>}
              </Reveal>
            ))}
          </dl>
        </Frame>
      </section>
    </>
  );
}
