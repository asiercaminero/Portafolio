import type { Metadata } from "next";
import Link from "next/link";
import { education, experience } from "@/content/education";
import { getProject } from "@/content/projects";
import { profile } from "@/content/profile";
import { FactRows, Frame, Label, PageIntro, RuledList } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Formación",
  description: "Automatización y Robótica Industrial en FP Barakaldo y Bachillerato Tecnológico en La Salle Bilbao.",
  alternates: { canonical: "/formacion" },
};

export default function EducationPage() {
  return (
    <>
      <PageIntro label="Formación" title="Formación">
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
          <section key={e.id} aria-labelledby={`${e.id}-t`} className="border-b border-calibration-gray">
            <Frame className="grid gap-12 py-20 md:grid-cols-12 md:gap-10 md:py-24">
              <div className="md:col-span-7">
                <Label>{String(i + 1).padStart(2, "0")}</Label>
                <h2 id={`${e.id}-t`} className="t-stat mt-8 max-w-[18ch] text-balance">
                  {e.title}
                </h2>
                {e.description && (
                  <div className="flow t-body-lg mt-8 max-w-[38rem] text-pretty">
                    {e.description.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                )}
                {e.areas && (
                  <div className="mt-12 max-w-[38rem]">
                    <p className="t-heading">{e.areasNote ?? "Áreas"}</p>
                    <RuledList items={e.areas} className="mt-5 sm:columns-2 sm:gap-10" />
                  </div>
                )}
              </div>
              <div className="md:col-span-4 md:col-start-9">
                <FactRows facts={facts} />
                {related.length > 0 && (
                  <div className="mt-10">
                    <Label>Proyectos de esta etapa</Label>
                    <ul className="mt-4 grid gap-3">
                      {related.map((p) => (
                        <li key={p.slug}>
                          <Link href={`/proyectos/${p.slug}`} className="t-button underline-control">
                            {p.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Frame>
          </section>
        );
      })}

      {experience.length > 0 && (
        <section aria-labelledby="experiencia" className="border-b border-calibration-gray">
          <Frame className="grid gap-10 py-20 md:grid-cols-12">
            <h2 id="experiencia" className="t-heading md:col-span-3">
              Experiencia
            </h2>
            <ul className="border-b border-calibration-gray md:col-span-9">
              {experience.map((x) => (
                <li key={x.id} className="border-t border-calibration-gray py-5">
                  <p className="t-nav text-machine-gray">{x.period}</p>
                  <p className="t-media mt-3">
                    {x.role} · {x.company}
                  </p>
                  {x.description?.map((d) => (
                    <p key={d} className="t-body mt-3 max-w-[40rem]">
                      {d}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          </Frame>
        </section>
      )}

      <section aria-labelledby="idiomas">
        <Frame className="grid gap-10 py-20 md:grid-cols-12 md:py-24">
          <div className="md:col-span-3">
            <h2 id="idiomas" className="t-heading">
              Idiomas
            </h2>
            <p className="t-body mt-3 text-machine-gray">{profile.languagesNote}</p>
          </div>
          <dl className="border-b border-calibration-gray md:col-span-9">
            {profile.languages.map((l) => (
              <div key={l.name} className="grid gap-2 border-t border-calibration-gray py-5 sm:grid-cols-12 sm:gap-6">
                <dt className="t-media sm:col-span-4">{l.name}</dt>
                <dd className="t-nav text-machine-gray sm:col-span-3 sm:pt-2">{l.level}</dd>
                <dd className="t-body text-machine-gray sm:col-span-5 sm:text-right">{"note" in l ? l.note : ""}</dd>
              </div>
            ))}
          </dl>
        </Frame>
      </section>
    </>
  );
}
