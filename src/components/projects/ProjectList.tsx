import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/types";
import { categories, projectNumber } from "@/content/projects";
import { projectVisual } from "@/lib/media";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Lista de proyectos a lo ancho, con líneas finas entre filas.
 * - variant "plain": número, nombre grande, una frase y dos datos clave.
 * - variant "thumb": lo mismo con una miniatura de la pieza a la izquierda.
 */
export function ProjectList({
  projects,
  variant = "plain",
  headingLevel = 3,
}: {
  projects: Project[];
  variant?: "plain" | "thumb";
  headingLevel?: 2 | 3;
}) {
  const H = `h${headingLevel}` as const;
  return (
    <ol className="border-t border-white/12">
      {projects.map((p, i) => {
        const visual = variant === "thumb" ? projectVisual(p) : undefined;
        const facts = (p.facts ?? []).filter((f) => !/fecha|año|estudios|tipo|centro|etapa/i.test(f.label)).slice(0, 2);
        const awards = p.awards?.length ?? 0;
        return (
          <Reveal as="li" key={p.slug} delay={i * 0.05} y={16} className="border-b border-white/12">
            <Link
              href={`/proyectos/${p.slug}`}
              className={`group grid items-center gap-x-8 gap-y-4 py-7 md:py-9 ${
                variant === "thumb" ? "grid-cols-[96px_1fr] md:grid-cols-[148px_1fr_auto]" : "md:grid-cols-[3.5rem_1fr_auto]"
              }`}
            >
              {variant === "thumb" ? (
                <span className={`relative block aspect-[4/3] overflow-hidden rounded-[14px] ${visual?.cutout ? "plate !rounded-[14px]" : "bg-white/[0.06]"}`}>
                  {visual && (
                    <Image
                      src={visual.src}
                      alt=""
                      fill
                      quality={90}
                      sizes="148px"
                      className={`transition-transform duration-500 group-hover:scale-[1.06] ${visual.cutout ? "object-contain p-2" : "object-cover"}`}
                    />
                  )}
                </span>
              ) : (
                <span className="t-label hidden tabular-nums text-spark md:block">{projectNumber(p.slug)}</span>
              )}

              <span className="min-w-0">
                <span className="t-label block text-ash">
                  {variant === "thumb" && <span className="text-spark">{projectNumber(p.slug)} · </span>}
                  {categories[p.category]} · {p.dateLabel}
                </span>
                <H className="t-heading-lg mt-2 transition-[color,transform] duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-2 group-hover:text-mist">
                  {p.title}
                </H>
                <span className="t-body mt-2 block max-w-[38rem] text-ash text-pretty">{p.tagline}</span>
              </span>

              <span
                className={`flex flex-wrap items-center gap-x-6 gap-y-2 md:justify-end md:text-right ${variant === "thumb" ? "col-span-2 md:col-span-1" : ""}`}
              >
                <span className="grid gap-1.5">
                  {facts.map((f) => (
                    <span key={f.label} className="font-mono text-[13px] text-mist">
                      <span className="text-ash">{f.label}</span> {f.value}
                    </span>
                  ))}
                  {awards > 0 && <span className="t-label text-spark">{awards} premios · en equipo</span>}
                </span>
                <span aria-hidden className="inline-flex items-center gap-3 text-spark">
                  <span className="t-nav whitespace-nowrap">Ver proyecto</span>
                  <span className="t-heading transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </span>
              </span>
            </Link>
          </Reveal>
        );
      })}
    </ol>
  );
}
