import type { Metadata } from "next";
import Link from "next/link";
import { awards } from "@/content/achievements";
import { getProject } from "@/content/projects";
import { awardImages } from "@/lib/media";
import { ExternalLinks, Frame, Label, PageIntro } from "@/components/ui/primitives";
import { Gallery } from "@/components/projects/Gallery";

export const metadata: Metadata = {
  title: "Concursos",
  description:
    "Reconocimientos obtenidos en equipo con Electrobump: premio a la creatividad y originalidad en BBVA Making Cities 2030 y primer puesto en YouLead.",
  alternates: { canonical: "/reconocimientos" },
};

export default function AwardsPage() {
  return (
    <>
      <PageIntro label="Concursos · 02" title="Concursos">
        Dos concursos, un mismo proyecto y un mismo equipo. Electrobump lo desarrollamos cuatro estudiantes de
        Bachillerato en La Salle Bilbao, y estos reconocimientos pertenecen a los cuatro.
      </PageIntro>

      {awards.map((a, i) => {
        const project = a.project ? getProject(a.project) : undefined;
        const images = awardImages(a);
        return (
          <article key={a.id} id={a.id} aria-labelledby={`${a.id}-t`} className="scroll-mt-[98px] border-b border-calibration-gray">
            <Frame className="grid gap-12 py-20 md:grid-cols-12 md:gap-10 md:py-28">
              <div className="md:col-span-7">
                <Label>
                  {String(i + 1).padStart(2, "0")} · {a.year} · {a.place}
                </Label>
                <h2 id={`${a.id}-t`} className="t-stat mt-8 text-balance">
                  {a.title}
                </h2>
                <p className="t-body mt-3 text-machine-gray">{a.organization}</p>
                <div className="flow t-body-lg mt-10 max-w-[38rem] text-pretty">
                  {a.description.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {a.links && a.links.length > 0 && (
                  <div className="mt-12 max-w-[38rem]">
                    <Label>Publicaciones</Label>
                    <ExternalLinks links={a.links} />
                  </div>
                )}
              </div>

              {/* Raíl del premio, alineado a la derecha */}
              <dl className="self-start border-b border-calibration-gray text-right md:col-span-4 md:col-start-9">
                <div className="border-t border-calibration-gray py-5">
                  <dt className="t-body text-machine-gray">Reconocimiento</dt>
                  <dd className="t-media mt-2">{a.recognition}</dd>
                </div>
                {a.prize && (
                  <div className="border-t border-calibration-gray py-5">
                    <dt className="t-body text-machine-gray">Premio</dt>
                    <dd className={`${a.prize.length > 12 ? "t-media mt-2" : "t-stat mt-1"} text-machine-gray`}>{a.prize}</dd>
                    {a.prizeNote && <dd className="t-body mt-2 text-machine-gray">{a.prizeNote}</dd>}
                  </div>
                )}
                {project && (
                  <div className="border-t border-calibration-gray py-5">
                    <dt className="t-body text-machine-gray">Proyecto</dt>
                    <dd className="mt-3">
                      <Link href={`/proyectos/${project.slug}`} className="t-button underline-control">
                        {project.title}
                      </Link>
                    </dd>
                  </div>
                )}
              </dl>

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
