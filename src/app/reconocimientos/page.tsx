import type { Metadata } from "next";
import Link from "next/link";
import { awards } from "@/content/achievements";
import { getProject } from "@/content/projects";
import { awardImages } from "@/lib/media";
import { ExternalLinks, Frame, Label, PageIntro } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { SplitReveal } from "@/components/fx/Interactive";
import { StatRow } from "@/components/projects/AwardList";
import { Gallery } from "@/components/projects/Gallery";

export const metadata: Metadata = {
  title: "Logros",
  description:
    "Reconocimientos obtenidos en equipo con Electrobump: premio a la creatividad y originalidad en BBVA Making Cities 2030 y primer puesto en YouLead.",
  alternates: { canonical: "/reconocimientos" },
};

export default function AwardsPage() {
  return (
    <>
      <PageIntro label="Logros · en equipo" title="Dos concursos, un mismo equipo.">
        Electrobump lo desarrollamos cuatro estudiantes de Bachillerato en La Salle Bilbao, y estos reconocimientos
        pertenecen a los cuatro.
      </PageIntro>

      <Frame className="pb-12 md:pb-20">
        <StatRow
          stats={[
            { value: String(awards.length).padStart(2, "0"), label: "Concursos de innovación con Electrobump" },
            { value: "1.º", label: "Puesto en YouLead, Valencia" },
            { value: "2.000 €", label: "Premio de Making Cities 2030, para el centro educativo" },
          ]}
        />
      </Frame>

      {awards.map((a, i) => {
        const project = a.project ? getProject(a.project) : undefined;
        const images = awardImages(a);
        return (
          <article key={a.id} id={a.id} aria-labelledby={`${a.id}-t`} className="scroll-mt-24 py-20 md:py-28">
            <Frame className="grid gap-14 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-7">
                <Label>
                  {String(i + 1).padStart(2, "0")} · {a.year} · {a.place}
                </Label>
                <h2 id={`${a.id}-t`} className="t-heading-lg mt-6 text-balance">
                  <SplitReveal text={a.title} />
                </h2>
                <Reveal delay={0.1}>
                  <p className="t-small mt-4 text-ash">{a.organization}</p>
                  <div className="flow t-body mt-10 max-w-[38rem] text-mist text-pretty">
                    {a.description.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </Reveal>
                {a.links && a.links.length > 0 && (
                  <Reveal className="mt-12 max-w-[38rem]">
                    <Label tone="ash">En prensa</Label>
                    <div className="mt-6">
                      <ExternalLinks links={a.links} />
                    </div>
                  </Reveal>
                )}
              </div>

              <Reveal delay={0.15} className="grid content-start gap-10 md:col-span-4 md:col-start-9">
                <div>
                  <p className="t-label text-ash">Reconocimiento</p>
                  <p className="t-subheading mt-3">{a.recognition}</p>
                </div>
                {a.prize && (
                  <div>
                    <p className="t-label text-ash">Premio</p>
                    <p className={`${a.prize.length > 12 ? "t-subheading" : "t-heading-lg"} mt-3 text-spark`}>{a.prize}</p>
                    {a.prizeNote && <p className="t-small mt-3 text-ash">{a.prizeNote}</p>}
                  </div>
                )}
                {project && (
                  <div>
                    <p className="t-label text-ash">Proyecto</p>
                    <Link href={`/proyectos/${project.slug}`} className="t-title link-ghost mt-3 inline-block text-bone">
                      {project.title} →
                    </Link>
                  </div>
                )}
              </Reveal>

              {images.length > 0 && (
                <div className="md:col-span-12">
                  <Gallery images={images} />
                </div>
              )}
            </Frame>
          </article>
        );
      })}
    </>
  );
}
