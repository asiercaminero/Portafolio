import Link from "next/link";
import type { Award } from "@/content/types";
import { getProject } from "@/content/projects";
import { awardImages } from "@/lib/media";
import { Reveal } from "@/components/ui/Reveal";
import { Gallery } from "@/components/projects/Gallery";

/**
 * Concursos a la vista: un panel por concurso, lado a lado, con el reconocimiento
 * y el premio en grande. Siempre se indica que el logro es del equipo.
 */
export function AwardShowcase({ awards, headingLevel = 3 }: { awards: Award[]; headingLevel?: 2 | 3 }) {
  if (!awards.length) return null;
  const H = `h${headingLevel}` as const;
  return (
    <ol className="grid gap-6 md:grid-cols-2">
      {awards.map((a, i) => {
        const project = a.project ? getProject(a.project) : undefined;
        const images = awardImages(a);
        return (
          <Reveal as="li" key={a.id} delay={i * 0.1}>
            <article id={a.id} aria-labelledby={`${a.id}-t`} className="flex h-full scroll-mt-28 flex-col rounded-[24px] bg-white/[0.05] p-7 md:p-10">
              <p className="t-label text-ash">
                {a.year} · {a.place} · {a.organization}
              </p>
              <H id={`${a.id}-t`} className="t-heading mt-5">
                {a.title}
              </H>
              <p className="t-subheading mt-6 text-spark">{a.recognition}</p>
              {a.prize && (
                <p className="t-title mt-3 text-bone">
                  {a.prize}
                  {a.prizeNote && <span className="t-small mt-1 block text-ash">{a.prizeNote}</span>}
                </p>
              )}
              <div className="flow t-body mt-8 text-mist text-pretty">
                {a.description.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {images.length > 0 && (
                <div className="mt-8">
                  <Gallery images={images} />
                </div>
              )}
              <div className="mt-auto flex flex-wrap gap-x-8 gap-y-3 pt-8">
                {project && (
                  <Link href={`/proyectos/${project.slug}`} className="t-nav link-ghost text-bone">
                    Ver {project.title} →
                  </Link>
                )}
                {a.links?.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="t-nav link-ghost text-ash hover:text-bone">
                    En prensa ↗<span className="sr-only"> (se abre en una pestaña nueva)</span>
                  </a>
                ))}
              </div>
            </article>
          </Reveal>
        );
      })}
    </ol>
  );
}
