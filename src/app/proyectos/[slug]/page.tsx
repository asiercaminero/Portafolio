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
import { FloatingPiece, Spark, SplitReveal } from "@/components/fx/Interactive";
import { Gallery } from "@/components/projects/Gallery";
import { VideoGallery } from "@/components/projects/VideoGallery";
import { AwardShowcase } from "@/components/projects/AwardShowcase";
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

  // Lo esencial, a la vista: datos clave, qué es, qué hice y qué aprendí.
  const keyFacts = (project.facts ?? []).filter((f) => !/fecha|año|estudios/i.test(f.label)).slice(0, 4);
  const did = project.process?.length
    ? { title: "Qué hice", items: project.process.map((s) => s.title) }
    : project.sections?.some((s) => s.list)
      ? { title: "Qué hace", items: project.sections.filter((s) => s.list).map((s) => s.title) }
      : undefined;
  const learned = project.learnings?.length
    ? { title: "Qué aprendí", items: project.learnings.slice(0, 3) }
    : project.challenges?.length
      ? { title: "La dificultad", items: project.challenges.slice(0, 3) }
      : undefined;

  // El detalle completo, plegado: solo los bloques con contenido.
  const details: { id: string; title: string; content: ReactNode }[] = [];
  const paragraphs = (list: string[]) => (
    <div className="flow t-body max-w-[40rem] text-mist text-pretty">
      {list.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );

  if (project.description.length > 1) details.push({ id: "contexto", title: "Contexto", content: paragraphs(project.description.slice(1)) });
  project.sections?.forEach((s, i) =>
    details.push({
      id: `seccion-${i}`,
      title: s.title,
      content: (
        <>
          {s.body && paragraphs(s.body)}
          {s.list && <SparkList items={s.list} className={s.body ? "mt-6" : ""} />}
        </>
      ),
    }),
  );
  if (modules.includes("energy-flow")) details.push({ id: "funcionamiento", title: "Funcionamiento conceptual", content: <EnergySteps /> });
  if (modules.includes("robot-diagram")) details.push({ id: "esquema", title: "Cómo funciona", content: <RobotModes /> });
  if (project.process?.some((s) => s.text)) details.push({ id: "proceso", title: "Proceso, paso a paso", content: <Steps items={project.process} /> });
  if ((project.learnings?.length ?? 0) > 3) details.push({ id: "aprendizajes", title: "Aprendizajes", content: <SparkList items={project.learnings!} /> });
  if (project.learnings?.length && project.challenges?.length)
    details.push({ id: "dificultades", title: "Dificultades", content: paragraphs(project.challenges) });
  if (modules.includes("fpv-equipment")) details.push({ id: "equipo", title: "Equipo de vuelo", content: <FpvEquipment /> });
  if (project.facts && project.facts.length > keyFacts.length)
    details.push({ id: "datos", title: "Todos los datos", content: <Facts facts={project.facts} columns={3} /> });
  details.push({
    id: "competencias",
    title: "Competencias",
    content: (
      <div className="relative overflow-hidden rounded-[24px] bg-white/[0.05] p-7 md:p-10">
        {/* Halo de color de marca, muy suave, en la esquina */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(128,82,255,0.28),transparent_65%)]"
        />
        <ul className="relative grid gap-x-10 gap-y-4 sm:grid-cols-2">
          {project.skills.map((s, i) => (
            <li key={s} className="t-body flex items-center gap-3.5 text-bone">
              <Spark index={i} className="h-4 w-4" />
              {s}
            </li>
          ))}
        </ul>
        {/* Con ficha técnica, las tecnologías ya salen allí: no se repiten. */}
        {project.technologies?.length && !modules.some((m) => m === "robot-specs" || m === "drone-specs") ? (
          <p className="t-small relative mt-8 border-t border-white/12 pt-6 text-ash">
            <span className="text-spark">Tecnologías</span> · {project.technologies.join(" · ")}
          </p>
        ) : null}
      </div>
    ),
  });
  if (media.videos.length) details.push({ id: "videos", title: "Vídeos", content: <VideoGallery videos={media.videos} /> });
  if (project.links?.length) details.push({ id: "enlaces", title: "Enlaces", content: <ExternalLinks links={project.links} /> });

  return (
    <article>
      {/* Apertura: texto a la izquierda, pieza flotando a la derecha */}
      <header className="relative overflow-hidden">
        <Frame className="grid min-h-[88svh] items-center gap-10 pb-12 pt-32 md:grid-cols-12 md:pb-16">
          <div className="relative z-10 md:col-span-6">
            <Reveal immediate y={12}>
              <GhostLink href="/#proyectos">← Proyectos</GhostLink>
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
              <p className="t-body mt-5 max-w-[30rem] text-ash text-pretty">{project.tagline}</p>
              {keyFacts.length > 0 && (
                <dl className="mt-10 grid max-w-[34rem] grid-cols-2 gap-x-8 gap-y-6">
                  {keyFacts.map((f) => (
                    <div key={f.label}>
                      <dt className="t-label text-ash">{f.label}</dt>
                      <dd className="t-small mt-2 text-bone">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="t-label mt-8 text-ash">
                {project.type} · {project.status}
              </p>
            </Reveal>
          </div>

          <Reveal immediate delay={0.2} y={40} className="relative aspect-[5/4] md:col-span-6">
            {lead?.cutout ? (
              <div className="plate absolute inset-0">
                <FloatingPiece className="absolute inset-[7%]" range={30}>
                  <Image src={lead.src} alt={lead.alt} fill priority quality={90} sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
                </FloatingPiece>
              </div>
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

      {/* En breve: qué es, qué hice y qué aprendí */}
      <section aria-labelledby="breve-t" className="py-16 md:py-20">
        <Frame className="grid gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-7">
            <h2 id="breve-t" className="t-label text-spark">
              En breve
            </h2>
            <p className="t-subheading mt-6 text-pretty">{project.description[0]}</p>
            {project.contribution?.length ? (
              <div className="mt-10">
                <Label tone="ash">Mi aportación</Label>
                <div className="mt-4">{paragraphs(project.contribution)}</div>
              </div>
            ) : null}
          </Reveal>
          {(did || learned) && (
            <Reveal delay={0.1} className="grid content-start gap-10 md:col-span-4 md:col-start-9 md:pt-12">
              {did && (
                <div>
                  <Label tone="ash">{did.title}</Label>
                  <ol className="mt-5 grid gap-3">
                    {did.items.map((t, i) => (
                      <li key={t} className="t-body grid grid-cols-[2.2rem_1fr]">
                        <span className="t-label pt-[0.45em] tabular-nums text-spark">{String(i + 1).padStart(2, "0")}</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {learned && (
                <div>
                  <Label tone="ash">{learned.title}</Label>
                  <SparkList items={learned.items} className="mt-5 text-mist" />
                </div>
              )}
            </Reveal>
          )}
        </Frame>
      </section>

      {/* Galería */}
      {gallery.length > 0 && (
        <section aria-labelledby="galeria-t" className="py-10 md:py-14">
          <Frame>
            <h2 id="galeria-t" className="t-label text-spark">
              {project.category === "innovacion" ? "Material del proyecto" : "Galería"}
            </h2>
            <div className="mt-8">
              <Gallery images={gallery} />
            </div>
          </Frame>
        </section>
      )}

      {/* Fichas técnicas */}
      {modules.includes("drone-specs") && <DroneSpecSheet current={project.slug} />}
      {modules.includes("robot-specs") && <RobotSpecSheet />}

      {/* Reconocimientos */}
      {awards.length > 0 && (
        <section aria-labelledby="premios-t" className="py-16 md:py-20">
          <Frame>
            <h2 id="premios-t" className="t-label text-spark">
              Reconocimientos · en equipo
            </h2>
            <div className="mt-10">
              <AwardShowcase awards={awards} />
            </div>
          </Frame>
        </section>
      )}

      {/* El detalle completo, plegado */}
      {details.length > 0 && (
        <section aria-label="Más detalles" className="py-10 md:py-14">
          <Frame>
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 border-y border-white/12 py-7 [&::-webkit-details-marker]:hidden">
                <span className="t-subheading">Más detalles del proyecto</span>
                <span className="t-label hidden text-ash sm:block">{details.map((d) => d.title).slice(0, 4).join(" · ")}{details.length > 4 ? " …" : ""}</span>
                <span aria-hidden className="t-heading text-spark transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="pb-6">
                {details.map((d) => (
                  <div
                    key={d.id}
                    id={d.id}
                    className="grid scroll-mt-24 gap-6 border-b border-white/12 py-10 last:border-b-0 md:grid-cols-12 md:gap-10 md:py-12"
                  >
                    <h3 className="t-title text-balance md:col-span-4">{d.title}</h3>
                    <div className="min-w-0 md:col-span-8">{d.content}</div>
                  </div>
                ))}
              </div>
            </details>
          </Frame>
        </section>
      )}

      {/* Anterior / siguiente */}
      <nav aria-label="Navegación entre proyectos" className="py-16 md:py-20">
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
