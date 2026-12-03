import Image from "next/image";
import Link from "next/link";
import type { ImageAsset, Project } from "@/content/types";
import { categories } from "@/content/projects";

type ChapterProps = {
  project: Project;
  cover?: ImageAsset;
  number: string;
  total: string;
  priority?: boolean;
};

/**
 * Capítulo de proyecto, a sangre y con esquinas rectas.
 * - Fotografía recortada (fondo transparente): pieza sobre blanco laboratorio, como en un catálogo.
 * - Fotografía completa: ocupa todo el capítulo negro.
 * - Sin fotografía: negro absoluto con el número del proyecto. Nunca se inventa una imagen.
 */
export function ProjectChapter(props: ChapterProps) {
  return props.cover?.cutout ? <LabChapter {...props} cover={props.cover} /> : <MediaChapter {...props} />;
}

function chapterData(project: Project) {
  return {
    facts: (project.facts ?? []).filter((f) => !/fecha|año/i.test(f.label)).slice(0, 3),
    awards: project.awards?.length ?? 0,
  };
}

function LabChapter({ project, cover, number, total, priority = false }: ChapterProps & { cover: ImageAsset }) {
  const { facts, awards } = chapterData(project);

  return (
    <section aria-labelledby={`cap-${project.slug}`} className="border-t border-calibration-gray bg-lab-white">
      <Link
        href={`/proyectos/${project.slug}`}
        className="group grid min-h-[640px] lg:h-[92svh] lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between gap-10 px-5 pb-10 pt-8 md:px-10 lg:col-span-5 lg:pb-10">
          <div className="flex items-start justify-between gap-6">
            <p className="t-nav tabular-nums">
              {number} / {total}
            </p>
            <p className="t-nav text-right text-machine-gray">
              {categories[project.category]} · {project.dateLabel}
            </p>
          </div>

          <div className="max-w-[34rem]">
            <h3 id={`cap-${project.slug}`} className="t-media">
              {project.title}
            </h3>
            {project.subtitle && <p className="t-nav mt-3 text-machine-gray">{project.subtitle}</p>}
            <p className="t-body-lg mt-4 text-pretty">{project.summary}</p>
            {facts.length > 0 && (
              <dl className="mt-8 border-b border-calibration-gray">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-baseline justify-between gap-6 border-t border-calibration-gray py-3">
                    <dt className="t-nav text-machine-gray">{f.label}</dt>
                    <dd className="t-body text-right">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <span className="t-button underline-control group-hover:no-underline">Ver proyecto</span>
              {awards > 0 && <span className="t-nav text-machine-gray">{awards} reconocimientos · en equipo</span>}
            </p>
          </div>
        </div>

        <figure className="relative order-first h-[52svh] min-h-[320px] overflow-hidden lg:order-none lg:col-span-7 lg:h-auto">
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-contain px-5 py-8 transition-transform duration-[1200ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.02] md:px-10 lg:py-16"
          />
        </figure>
      </Link>
    </section>
  );
}

function MediaChapter({ project, cover, number, total, priority = false }: ChapterProps) {
  const { facts, awards } = chapterData(project);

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
          {project.subtitle && <p className="t-nav mt-3 text-muted">{project.subtitle}</p>}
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
