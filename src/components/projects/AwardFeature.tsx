import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Award } from "@/content/types";
import { getProject } from "@/content/projects";
import { awardImages } from "@/lib/media";
import { ExternalLinks } from "@/components/ui/primitives";
import { Gallery } from "./Gallery";

/** Presentación editorial de un reconocimiento (página de premios). */
export function AwardFeature({ award, index }: { award: Award; index: number }) {
  const project = award.project ? getProject(award.project) : undefined;
  const images = awardImages(award);

  return (
    <article id={award.id} className="scroll-mt-28 border-t border-line pt-8">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="label tabular-nums text-spark">{String(index + 1).padStart(2, "0")}</p>
          <p className="display mt-4 text-7xl md:text-8xl">{award.year}</p>
          <p className="label mt-4">{award.place}</p>
        </div>

        <div className="md:col-span-9">
          <p className="label">{award.organization}</p>
          <h2 className="display mt-4 text-4xl text-balance md:text-6xl">{award.title}</h2>
          <p className="mt-4 text-xl text-fg md:text-2xl">{award.recognition}</p>

          <div className="mt-10 grid gap-10 lg:grid-cols-9">
            <div className="prose-body text-base leading-relaxed text-fg-2 lg:col-span-5">
              {award.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="self-start rounded-none border border-line lg:col-span-4">
              {award.prize && (
                <div className="border-b border-line p-5">
                  <dt className="label">Premio</dt>
                  <dd className="display mt-3 text-3xl md:text-4xl">{award.prize}</dd>
                  {award.prizeNote && <dd className="mt-2 text-sm text-fg-2">{award.prizeNote}</dd>}
                </div>
              )}
              {project && (
                <div className="p-5">
                  <dt className="label">Proyecto</dt>
                  <dd className="mt-2">
                    <Link href={`/proyectos/${project.slug}`} className="group inline-flex items-center gap-2 font-medium">
                      <span className="h-2 w-2 rounded-full" style={{ background: project.accent }} aria-hidden />
                      <span className="link-underline">{project.title}</span>
                      <ArrowRight className="h-4 w-4 text-accent-text transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {images.length > 0 && (
            <div className="mt-12">
              <Gallery images={images} layout="editorial" />
            </div>
          )}

          {award.links && award.links.length > 0 && (
            <div className="mt-12">
              <p className="label mb-3">Publicaciones</p>
              <ExternalLinks links={award.links} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/** Versión compacta, para la página de un proyecto. */
export function AwardCompact({ award }: { award: Award }) {
  return (
    <Link
      href={`/reconocimientos#${award.id}`}
      className="group flex h-full flex-col justify-between gap-10 rounded-none border border-line bg-bg-2 p-6 transition-colors hover:border-line-strong"
    >
      <div className="flex items-start justify-between gap-4">
        <p className="label">
          {award.year} · {award.place}
        </p>
        <ArrowRight className="h-4 w-4 text-fg-3 transition-all group-hover:translate-x-0.5 group-hover:text-accent-text" aria-hidden />
      </div>
      <div>
        <p className="text-2xl font-medium tracking-[-0.02em]">{award.title}</p>
        <p className="mt-1 text-fg-2">{award.recognition}</p>
        {award.prize && (
          <p className="mt-5 inline-flex rounded-full bg-[var(--p,var(--accent))] px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.06em] text-[#16180a]">
            {award.prize}
          </p>
        )}
        {award.prizeNote && <p className="mt-2 text-sm text-fg-3">{award.prizeNote}</p>}
      </div>
    </Link>
  );
}
