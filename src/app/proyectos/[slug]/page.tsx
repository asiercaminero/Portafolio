import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { categories, chronological, getProject, projectNumber, projects } from "@/content/projects";
import { getAward } from "@/content/achievements";
import { projectMedia } from "@/lib/media";
import { ExternalLinks, Facts, Frame, GhostLink, Label, SparkList } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Constellation } from "@/components/fx/Constellation";
import { FloatingPiece, SplitReveal } from "@/components/fx/Interactive";
import { Gallery } from "@/components/projects/Gallery";
import { VideoGallery } from "@/components/projects/VideoGallery";
import { AwardList } from "@/components/projects/AwardList";
import { EnergySteps, FpvEquipment, RobotModes, Steps } from "@/components/projects/ProjectModules";
import { DroneSpecSheet, RobotSpecSheet } from "@/components/projects/TechSheets";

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
            <div className="flow t-body max-w-[40rem] text-mist text-pretty">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          )}
          {s.list && <SparkList items={s.list} className={s.body ? "mt-8" : ""} />}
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
        <div className="flow t-body max-w-[40rem] text-mist text-pretty">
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
      content: <Steps items={project.process} />,
    });

  if (project.challenges?.length)
    blocks.push({
      id: "dificultades",
      title: "Dificultades",
      content: (
        <div className="flow t-body max-w-[40rem] text-mist text-pretty">
          {project.challenges.map((c) => (
            <p key={c}>{c}</p>
          ))}
        </div>
      ),
    });

  if (project.learnings?.length)
    blocks.push({ id: "aprendizajes", title: "Aprendizajes", content: <SparkList items={project.learnings} /> });

  if (modules.includes("fpv-equipment")) blocks.push({ id: "equipo", title: "Equipo de vuelo", content: <FpvEquipment /> });

  if (awards.length)
    blocks.push({ id: "reconocimientos", title: "Reconocimientos, en equipo", content: <AwardList awards={awards} /> });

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
          <Label tone="ash">Aplicadas</Label>
          <SparkList items={project.skills} className="mt-6" />
        </div>
        {project.technologies?.length ? (
          <div>
            <Label tone="ash">Tecnologías y herramientas</Label>
            <SparkList items={project.technologies} className="mt-6" />
          </div>
        ) : null}
      </div>
    ),
  });

  if (project.links?.length) blocks.push({ id: "enlaces", title: "Enlaces", content: <ExternalLinks links={project.links} /> });

  return (
    <article>
      {/* Apertura: texto a la izquierda, pieza flotando a la derecha */}
      <header className="relative overflow-hidden">
        <Frame className="grid min-h-[100svh] items-center gap-10 pb-16 pt-32 md:grid-cols-12 md:pb-20">
          <div className="relative z-10 md:col-span-6">
            <Reveal immediate y={12}>
              <GhostLink href="/proyectos">← Proyectos</GhostLink>
              <Label className="mt-10">
                {number} / {total} · {categories[project.category]} · {project.dateLabel}
              </Label>
            </Reveal>
            <h1
              className={`t-display mt-6 whitespace-nowrap ${project.title.length > 7 ? "text-[clamp(48px,5.6vw,88px)]" : "text-[clamp(56px,7vw,120px)]"}`}
            >
              <SplitReveal text={project.title} immediate delay={0.1} stagger={0.05} />
            </h1>
            <Reveal immediate delay={0.35}>
              {project.subtitle && <p className="t-title mt-6 max-w-[28rem] text-mist text-balance">{project.subtitle}</p>}
              <p className="t-body mt-6 max-w-[30rem] text-ash text-pretty">{project.tagline}</p>
              <p className="t-label mt-8 text-ash">
                {project.type} · {project.status}
              </p>
            </Reveal>
          </div>

          <Reveal immediate delay={0.2} y={40} className="relative aspect-[5/4] md:col-span-6">
            {lead?.cutout ? (
              <>
                <div aria-hidden className="absolute inset-0 opacity-40">
                  <Constellation seed={Number(number) * 7} count={300} motes={24} spread={1.15} />
                </div>
                <FloatingPiece className="absolute inset-[4%]" range={40}>
                  <Image src={lead.src} alt={lead.alt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
                </FloatingPiece>
              </>
            ) : lead ? (
              <figure className="absolute inset-0">
                <div className="relative h-full w-full overflow-hidden rounded-[24px]">
                  <Image src={lead.src} alt={lead.alt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                {lead.caption && <figcaption className="t-small mt-4 text-ash">{lead.caption}</figcaption>}
              </figure>
            ) : (
              <div aria-hidden className="absolute inset-0">
                <Constellation seed={Number(number) * 7} count={1000} motes={50} />
              </div>
            )}
          </Reveal>
        </Frame>
      </header>

      {/* Resumen y ficha */}
      <section aria-label="Resumen" className="py-20 md:py-28">
        <Frame className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8">
            <Label>Resumen</Label>
            <Reveal className="mt-8">
              <p className="t-subheading text-pretty">{project.description[0]}</p>
              {project.description.length > 1 && (
                <div className="flow t-body mt-8 max-w-[40rem] text-mist text-pretty">
                  {project.description.slice(1).map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              )}
            </Reveal>
          </div>
          {project.facts && (
            <Reveal className="md:col-span-12" delay={0.1}>
              <Facts facts={project.facts} columns={3} className="mt-6" />
            </Reveal>
          )}
        </Frame>
      </section>

      {/* Fichas técnicas */}
      {modules.includes("drone-specs") && <DroneSpecSheet current={project.slug} />}
      {modules.includes("robot-specs") && <RobotSpecSheet />}

      {/* Documentación por bloques */}
      {blocks.map((b, i) => (
        <section key={b.id} id={b.id} aria-labelledby={`${b.id}-t`} className="scroll-mt-24 py-16 md:py-24">
          <Frame className="grid gap-10 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <p className="t-label tabular-nums text-spark">{String(i + 1).padStart(2, "0")}</p>
              <h2 id={`${b.id}-t`} className="t-heading mt-4 text-balance">
                <SplitReveal text={b.title} />
              </h2>
            </div>
            <Reveal className="min-w-0 md:col-span-8 md:pt-2" delay={0.1}>
              {b.content}
            </Reveal>
          </Frame>
        </section>
      ))}

      {/* Anterior / siguiente */}
      <nav aria-label="Navegación entre proyectos" className="py-20 md:py-28">
        <Frame className="grid gap-12 md:grid-cols-2">
          {prev ? (
            <Link href={`/proyectos/${prev.slug}`} className="group block">
              <span className="t-label text-ash">← Anterior · {projectNumber(prev.slug)}</span>
              <span className="t-heading-lg mt-4 block transition-[color,transform] duration-500 group-hover:-translate-x-2 group-hover:text-mist">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span className="hidden md:block" />
          )}
          {next && (
            <Link href={`/proyectos/${next.slug}`} className="group block md:text-right">
              <span className="t-label text-ash">Siguiente · {projectNumber(next.slug)} →</span>
              <span className="t-heading-lg mt-4 block transition-[color,transform] duration-500 group-hover:translate-x-2 group-hover:text-mist">
                {next.title}
              </span>
            </Link>
          )}
        </Frame>
      </nav>
    </article>
  );
}
