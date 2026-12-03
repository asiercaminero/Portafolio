import Image from "next/image";
import Link from "next/link";
import type { ImageAsset, Project } from "@/content/types";
import { categories } from "@/content/projects";
import { Constellation } from "@/components/fx/Constellation";
import { FloatingPiece, SplitReveal } from "@/components/fx/Interactive";
import { Reveal } from "@/components/ui/Reveal";
import { Frame, Label } from "@/components/ui/primitives";

/**
 * Proyecto en dos columnas, alternando lados (zigzag).
 * - Foto recortada: la pieza flota bajo una luz de estudio neutra, con su sombra en el suelo.
 * - Foto o lámina completa: recorte de 24 px de radio, sin marco.
 * - Sin material: solo la nube de partículas. Nunca se inventa una imagen.
 */
export function ProjectFeature({
  project,
  visual,
  number,
  index,
  priority = false,
  headingLevel = 3,
}: {
  project: Project;
  visual?: ImageAsset;
  number: string;
  index: number;
  priority?: boolean;
  headingLevel?: 2 | 3;
}) {
  const flip = index % 2 === 1;
  const facts = (project.facts ?? []).filter((f) => !/fecha|año|estudios/i.test(f.label)).slice(0, 3);
  const awards = project.awards?.length ?? 0;
  const href = `/proyectos/${project.slug}`;
  const H = `h${headingLevel}` as const;

  return (
    <article aria-labelledby={`p-${project.slug}`} className="relative py-16 md:py-28">
      <Frame className="grid items-center gap-12 md:grid-cols-12 md:gap-10">
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden
          className={`relative block aspect-[5/4] md:col-span-7 ${flip ? "md:order-2" : ""}`}
        >
          <Visual visual={visual} seed={index * 13 + 5} priority={priority} />
        </Link>

        <div className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
          <Reveal y={16}>
            <Label>
              {number} · {categories[project.category]} · {project.dateLabel}
            </Label>
          </Reveal>
          <H id={`p-${project.slug}`} className={`t-display mt-6 whitespace-nowrap ${project.title.length > 7 ? "text-[clamp(48px,5.4vw,84px)]" : "text-[clamp(56px,7.5vw,112px)]"}`}>
            <Link href={href} className="transition-colors hover:text-mist">
              <SplitReveal text={project.title} stagger={0.05} />
            </Link>
          </H>
          {project.subtitle && (
            <Reveal delay={0.1} y={16}>
              <p className="t-title mt-6 text-mist text-balance">{project.subtitle}</p>
            </Reveal>
          )}
          <Reveal delay={0.18} y={16}>
            <p className="t-body mt-6 max-w-[30rem] text-ash text-pretty">{project.summary}</p>
          </Reveal>
          {facts.length > 0 && (
            <Reveal delay={0.24} y={16}>
              <dl className="mt-10 grid grid-cols-3 gap-6">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="t-label text-ash">{f.label}</dt>
                    <dd className="t-small mt-2 text-bone">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
          <Reveal delay={0.3} y={16}>
            <p className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href={href} className="t-nav group inline-flex items-center gap-3 text-bone">
                <span className="link-ghost">Ver proyecto</span>
                <span aria-hidden className="text-spark transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
              {awards > 0 && <span className="t-label text-spark">{awards} reconocimientos · en equipo</span>}
            </p>
          </Reveal>
        </div>
      </Frame>
    </article>
  );
}

function Visual({ visual, seed, priority }: { visual?: ImageAsset; seed: number; priority: boolean }) {
  if (visual?.cutout)
    return (
      <>
        <div aria-hidden className="halo absolute inset-[-8%]" />
        <div aria-hidden className="absolute inset-0 opacity-40">
          <Constellation seed={seed} count={260} motes={24} spread={1.15} />
        </div>
        <FloatingPiece className="absolute inset-[6%]">
          <Image
            src={visual.src}
            alt={visual.alt}
            fill
            priority={priority}
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-contain drop-shadow-[0_0_24px_rgba(255,255,255,0.07)]"
          />
        </FloatingPiece>
      </>
    );

  if (visual)
    return (
      <FloatingPiece className="absolute inset-0" range={40}>
        <div className="relative h-full w-full overflow-hidden rounded-[24px]">
          <Image src={visual.src} alt={visual.alt} fill priority={priority} sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
        </div>
      </FloatingPiece>
    );

  return (
    <div aria-hidden className="absolute inset-0">
      <Constellation seed={seed} count={900} motes={40} />
    </div>
  );
}
