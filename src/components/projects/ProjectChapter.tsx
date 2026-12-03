import Image from "next/image";
import Link from "next/link";
import type { ImageAsset, Project } from "@/content/types";
import { categories } from "@/content/projects";

/**
 * Capítulo cinematográfico: campo negro a sangre, esquinas rectas, sin tarjeta.
 * Si el proyecto tiene fotografía, ocupa todo el capítulo; si no, el capítulo
 * queda en negro absoluto con el número del proyecto. Nunca se inventa una imagen.
 */
export function ProjectChapter({
  project,
  cover,
  number,
  total,
  priority = false,
}: {
  project: Project;
  cover?: ImageAsset;
  number: string;
  total: string;
  priority?: boolean;
}) {
  const facts = (project.facts ?? []).filter((f) => !/fecha|año/i.test(f.label)).slice(0, 3);
  const awards = project.awards?.length ?? 0;

  return (
    <section aria-labelledby={`cap-${project.slug}`} className="media relative bg-surface text-ink">
      <Link href={`/proyectos/${project.slug}`} className="group relative block min-h-[640px] h-[92svh] overflow-hidden">
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            priority={priority}
            sizes="100vw"
            className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.015]"
          />
        ) : (
          <p aria-hidden className="t-display absolute left-5 top-24 tabular-nums md:left-10 md:top-28">
            {number}
          </p>
        )}

        <div className="absolute inset-x-5 top-6 flex items-start justify-between gap-6 md:inset-x-10 md:top-8">
          <p className="t-nav tabular-nums">
            {number} / {total}
          </p>
          <p className="t-nav text-right text-muted">
            {categories[project.category]} · {project.dateLabel}
          </p>
        </div>

        {facts.length > 0 && (
          <dl className="absolute right-10 top-28 hidden w-[320px] border-b border-rule lg:block">
            {facts.map((f) => (
              <div key={f.label} className="flex items-baseline justify-between gap-6 border-t border-rule py-3">
                <dt className="t-nav text-muted">{f.label}</dt>
                <dd className="t-body text-right">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="absolute inset-x-5 bottom-8 max-w-[40rem] md:inset-x-10 md:bottom-10">
          <h3 id={`cap-${project.slug}`} className="t-media">
            {project.title}
          </h3>
          <p className="t-body-lg mt-4 text-pretty">{project.summary}</p>
          <p className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="t-button underline-control group-hover:no-underline">Ver proyecto</span>
            {awards > 0 && <span className="t-nav text-muted">{awards} reconocimientos · en equipo</span>}
          </p>
        </div>
      </Link>
    </section>
  );
}
