import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { categories, chronological, getProject, projectNumber, projects } from "@/content/projects";
import { getAward } from "@/content/achievements";
import { projectMedia } from "@/lib/media";
import { ExternalLinks, FactRows, Frame, Label, RuledList } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Gallery } from "@/components/projects/Gallery";
import { VideoGallery } from "@/components/projects/VideoGallery";
import { AwardRows } from "@/components/projects/AwardRows";
import { DroneComparison, EnergySteps, FpvEquipment, RobotModes } from "@/components/projects/ProjectModules";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  const { cover } = projectMedia(project);
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/proyectos/${project.slug}` },
    openGraph: {
      title: `${project.title} · Asier Caminero`,
      description: project.summary,
      url: `/proyectos/${project.slug}`,
      type: "article",
      ...(cover ? { images: [{ url: cover.src, alt: cover.alt }] } : {}),
    },
  };
}

export default function ProjectPage(props: PageProps<"/proyectos/[slug]">) {
  // La lectura de params va dentro de Suspense para compartir el «App Shell» entre proyectos.
  return (
    <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
      <ProjectContent params={props.params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/proyectos/[slug]">["params"] }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const number = projectNumber(project.slug);
  const total = String(projects.length).padStart(2, "0");
  const media = projectMedia(project);
  const awards = (project.awards ?? []).map(getAward).filter((a) => a !== undefined);
  const modules = project.modules ?? [];
  const idx = chronological.findIndex((p) => p.slug === project.slug);
  const prev = chronological[idx - 1];
  const next = chronological[idx + 1];

  // Imagen de apertura: la portada fotográfica o, si no hay, el primer material real del proyecto.
  const lead = media.cover ?? media.gallery[0];
  const gallery = media.gallery.filter((g) => g.src !== lead?.src);

  // Bloques de la página: solo se incluyen los que tienen contenido.
  const blocks: { id: string; title: string; content: ReactNode }[] = [];

  project.sections?.forEach((s, i) =>
    blocks.push({
      id: `seccion-${i}`,
      title: s.title,
      content: (
        <>
          {s.body && (
            <div className="flow t-body-lg max-w-[40rem] text-pretty">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          )}
          {s.list && <RuledList items={s.list} className={s.body ? "mt-6" : ""} />}
        </>
      ),
    }),
  );

  if (modules.includes("energy-flow")) blocks.push({ id: "funcionamiento", title: "Funcionamiento conceptual", content: <EnergySteps /> });
  if (modules.includes("robot-diagram")) blocks.push({ id: "esquema", title: "Cómo funciona", content: <RobotModes /> });

  if (project.contribution?.length)
    blocks.push({
      id: "aportacion",
      title: "Mi aportación",
      content: (
        <div className="flow t-body-lg max-w-[40rem] text-pretty">
          {project.contribution.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      ),
    });

  if (project.process?.length)
    blocks.push({
      id: "proceso",
      title: "Proceso",
      content: (
        <ol className="border-b border-calibration-gray">
          {project.process.map((s, i) => (
            <li key={s.title} className="grid gap-2 border-t border-calibration-gray py-5 sm:grid-cols-[64px_1fr] sm:gap-6">
              <span className="t-nav tabular-nums text-machine-gray">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="t-heading">{s.title}</p>
                {s.text && <p className="t-body mt-2 text-machine-gray">{s.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      ),
    });

  if (project.challenges?.length)
    blocks.push({
      id: "dificultades",
      title: "Dificultades",
      content: (
        <div className="flow t-body-lg max-w-[40rem] text-pretty">
          {project.challenges.map((c) => (
            <p key={c}>{c}</p>
          ))}
        </div>
      ),
    });

  if (project.learnings?.length)
    blocks.push({ id: "aprendizajes", title: "Aprendizajes", content: <RuledList items={project.learnings} /> });

  if (modules.includes("drone-evolution"))
    blocks.push({ id: "evolucion", title: "De un dron al siguiente", content: <DroneComparison current={project.slug} /> });
  if (modules.includes("fpv-equipment")) blocks.push({ id: "equipo", title: "Equipo de vuelo", content: <FpvEquipment /> });

  if (awards.length)
    blocks.push({ id: "reconocimientos", title: "Reconocimientos, en equipo", content: <AwardRows awards={awards} /> });

  if (gallery.length)
    blocks.push({
      id: "material",
      title: project.category === "innovacion" ? "Material del proyecto" : "Galería",
      content: <Gallery images={gallery} />,
    });

  if (media.videos.length) blocks.push({ id: "videos", title: "Vídeos", content: <VideoGallery videos={media.videos} /> });

  blocks.push({
    id: "competencias",
    title: "Competencias",
    content: (
      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <Label>Aplicadas</Label>
          <RuledList items={project.skills} className="mt-4" />
        </div>
        {project.technologies?.length ? (
          <div>
            <Label>Tecnologías y herramientas</Label>
            <RuledList items={project.technologies} className="mt-4" />
          </div>
        ) : null}
      </div>
    ),
  });

  if (project.links?.length) blocks.push({ id: "enlaces", title: "Enlaces", content: <ExternalLinks links={project.links} /> });

  return (
    <article>
      {/* Apertura: material a la izquierda, título a la derecha */}
      <header className="grid md:min-h-[100svh] md:grid-cols-2">
        {lead ? (
          <figure className="relative h-[52svh] min-h-[340px] overflow-hidden bg-lab-white md:h-auto">
            <Image src={lead.src} alt={lead.alt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className={lead.cutout ? "object-contain px-5 pb-16 pt-24 md:px-10 md:pb-24 md:pt-[140px]" : "object-cover"} />
            {lead.caption && (
              <figcaption className="t-nav absolute bottom-5 left-5 right-5 text-machine-gray md:bottom-10 md:left-10">
                {lead.caption}
              </figcaption>
            )}
          </figure>
        ) : (
          <div className="media relative h-[52svh] min-h-[340px] bg-surface text-ink md:h-auto">
            <p aria-hidden className="t-display absolute bottom-5 left-5 tabular-nums md:bottom-10 md:left-10">
              {number}
            </p>
          </div>
        )}

        <div className="flex flex-col justify-end px-5 pb-14 pt-10 md:px-10 md:pb-20 md:pt-[140px]">
          <Reveal immediate>
            <Link href="/proyectos" className="t-nav text-machine-gray hover:text-figure-black">
              ← Proyectos
            </Link>
            <p className="t-nav mt-10 flex flex-wrap gap-x-5 gap-y-2 text-machine-gray">
              <span className="tabular-nums text-figure-black">
                {number} / {total}
              </span>
              <span>{categories[project.category]}</span>
              <span>{project.dateLabel}</span>
            </p>
            <h1 className="t-display mt-8 text-[clamp(48px,6.4vw,104px)] text-balance">{project.title}</h1>
            {project.subtitle && <p className="t-nav mt-5 text-machine-gray">{project.subtitle}</p>}
            <p className="t-body mt-8 max-w-[30rem] text-pretty">{project.tagline}</p>
            <p className="t-nav mt-8 text-machine-gray">
              {project.type} · {project.status}
            </p>
          </Reveal>
        </div>
      </header>

      {/* Resumen y ficha */}
      <section aria-label="Resumen" className="border-t border-calibration-gray">
        <Frame className="grid gap-12 py-20 md:grid-cols-12 md:gap-10 md:py-28">
          <Label className="md:col-span-3">Resumen</Label>
          <div className="flow t-body-lg max-w-[40rem] text-pretty md:col-span-5">
            {project.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {project.facts && <FactRows facts={project.facts} className="md:col-span-4" />}
        </Frame>
      </section>

      {/* Documentación por bloques */}
      {blocks.map((b, i) => (
        <section key={b.id} id={b.id} aria-labelledby={`${b.id}-t`} className="border-t border-calibration-gray">
          <Frame className="grid gap-8 py-16 md:grid-cols-12 md:gap-10 md:py-20">
            <div className="md:col-span-3">
              <p className="t-nav tabular-nums text-machine-gray">{String(i + 1).padStart(2, "0")}</p>
              <h2 id={`${b.id}-t`} className="t-heading mt-4 text-balance">
                {b.title}
              </h2>
            </div>
            <div className="min-w-0 md:col-span-9">{b.content}</div>
          </Frame>
        </section>
      ))}

      {/* Anterior / siguiente */}
      <nav aria-label="Navegación entre proyectos" className="grid border-t border-calibration-gray md:grid-cols-2">
        {prev ? (
          <Link href={`/proyectos/${prev.slug}`} className="group px-5 py-12 md:border-r md:border-calibration-gray md:px-10 md:py-16">
            <span className="t-nav text-machine-gray">← Anterior · {projectNumber(prev.slug)}</span>
            <span className="t-media mt-4 block group-hover:text-machine-gray">{prev.title}</span>
          </Link>
        ) : (
          <span className="hidden md:block md:border-r md:border-calibration-gray" />
        )}
        {next && (
          <Link
            href={`/proyectos/${next.slug}`}
            className="group border-t border-calibration-gray px-5 py-12 text-right md:border-t-0 md:px-10 md:py-16"
          >
            <span className="t-nav text-machine-gray">Siguiente · {projectNumber(next.slug)} →</span>
            <span className="t-media mt-4 block group-hover:text-machine-gray">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
