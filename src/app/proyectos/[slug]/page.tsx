import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type CSSProperties, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { categories, chronological, getProject, projectNumber, projects } from "@/content/projects";
import { getAward } from "@/content/achievements";
import { projectMedia } from "@/lib/media";
import { Container, ExternalLinks, FactList, Tag } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCover, ProjectCard } from "@/components/projects/ProjectCard";
import { Gallery } from "@/components/projects/Gallery";
import { VideoGallery } from "@/components/projects/VideoGallery";
import { EnergyFlow } from "@/components/projects/EnergyFlow";
import { RobotDiagram } from "@/components/projects/RobotDiagram";
import { DroneEvolution, FpvEquipment } from "@/components/projects/DroneModules";
import { AwardCompact } from "@/components/projects/AwardFeature";
import { ProjectToc } from "@/components/projects/ProjectToc";
import { Parallax, SplitReveal } from "@/components/fx/Interactive";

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
  // La lectura de params va dentro de Suspense: así el «App Shell» se comparte entre proyectos
  // y la navegación es instantánea. Todas las páginas se siguen prerenderizando de forma estática.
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
  const media = projectMedia(project);
  const awards = (project.awards ?? []).map(getAward).filter((a) => a !== undefined);
  const modules = project.modules ?? [];
  const idx = chronological.findIndex((p) => p.slug === project.slug);
  const prev = chronological[idx - 1];
  const next = chronological[idx + 1];
  const related = (project.related ?? []).map(getProject).filter((p) => p !== undefined);
  // La galería no repite la portada si es una fotografía.
  const gallery = media.gallery.filter((g) => g.src !== media.cover?.src);

  // Bloques de la página: solo se incluyen los que tienen contenido. Se numeran automáticamente.
  const blocks: { id: string; title: string; content: ReactNode; wide?: boolean }[] = [];

  project.sections?.forEach((s, i) =>
    blocks.push({
      id: `seccion-${i}`,
      title: s.title,
      content: (
        <div className="prose-body lede text-fg-2">
          {s.body?.map((p) => <p key={p}>{p}</p>)}
          {s.list && (
            <ul className="mt-4 divide-y divide-line border-y border-line text-base">
              {s.list.map((l) => (
                <li key={l} className="flex gap-4 py-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--p)]" aria-hidden />
                  <span className="text-fg">{l}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    }),
  );

  if (modules.includes("energy-flow"))
    blocks.push({ id: "funcionamiento", title: "Funcionamiento conceptual", content: <EnergyFlow />, wide: true });
  if (modules.includes("robot-diagram"))
    blocks.push({ id: "esquema", title: "Cómo funciona", content: <RobotDiagram />, wide: true });

  if (project.contribution?.length)
    blocks.push({
      id: "aportacion",
      title: "Mi aportación",
      content: (
        <div className="prose-body lede text-fg-2">
          {project.contribution.map((p) => <p key={p}>{p}</p>)}
        </div>
      ),
    });

  if (project.process?.length)
    blocks.push({
      id: "proceso",
      title: "Proceso",
      wide: true,
      content: (
        <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {project.process.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06}>
              <span className="label tabular-nums text-[var(--p)]">Paso {String(i + 1).padStart(2, "0")}</span>
              <p className="heading mt-4 text-[1.4rem]">{s.title}</p>
              {s.text && <p className="mt-2 text-[0.98rem] leading-relaxed text-fg-2">{s.text}</p>}
            </Reveal>
          ))}
        </ol>
      ),
    });

  if (project.challenges?.length || project.learnings?.length)
    blocks.push({
      id: "aprendizajes",
      title: project.challenges?.length && project.learnings?.length ? "Dificultades y aprendizajes" : project.challenges?.length ? "Dificultades" : "Aprendizajes",
      content: (
        <div className="grid gap-8 sm:grid-cols-2">
          {project.challenges?.length ? (
            <div>
              <p className="label mb-3">Dificultades</p>
              {project.challenges.map((c) => (
                <p key={c} className="text-lg leading-relaxed text-fg-2">{c}</p>
              ))}
            </div>
          ) : null}
          {project.learnings?.length ? (
            <div className={project.challenges?.length ? "" : "sm:col-span-2"}>
              {project.challenges?.length ? <p className="label mb-3">Aprendizajes</p> : null}
              <ul className="space-y-4 text-lg leading-relaxed text-fg-2">
                {project.learnings.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </div>
          ) : null}
        </div>
      ),
    });

  if (modules.includes("drone-evolution"))
    blocks.push({ id: "evolucion", title: "De un dron al siguiente", content: <DroneEvolution current={project.slug} />, wide: true });
  if (modules.includes("fpv-equipment"))
    blocks.push({ id: "equipo", title: "Equipamiento FPV", content: <FpvEquipment />, wide: true });

  if (awards.length)
    blocks.push({
      id: "reconocimientos",
      title: "Reconocimientos",
      wide: true,
      content: (
        <ul className="grid gap-4 md:grid-cols-2">
          {awards.map((a) => (
            <li key={a.id}>
              <AwardCompact award={a} />
            </li>
          ))}
        </ul>
      ),
    });

  if (gallery.length)
    blocks.push({
      id: "galeria",
      title: project.category === "innovacion" ? "Material del proyecto" : "Galería",
      wide: true,
      content: <Gallery images={gallery} layout="editorial" />,
    });

  if (media.videos.length)
    blocks.push({ id: "videos", title: "Vídeos", wide: true, content: <VideoGallery videos={media.videos} /> });

  blocks.push({
    id: "competencias",
    title: "Competencias",
    content: (
      <div className="space-y-6">
        <ul className="flex flex-wrap gap-2">
          {project.skills.map((s) => (
            <li key={s}>
              <Tag>{s}</Tag>
            </li>
          ))}
        </ul>
        {project.technologies?.length ? (
          <div>
            <p className="label mb-3">Tecnologías y herramientas</p>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <li key={t}>
                  <Tag tone="accent">{t}</Tag>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    ),
  });

  if (project.links?.length)
    blocks.push({ id: "enlaces", title: "Enlaces", content: <ExternalLinks links={project.links} /> });

  return (
    <article style={{ "--p": project.accent } as CSSProperties} className="relative">
      <ProjectToc items={blocks.map((b) => ({ id: b.id, title: b.title }))} />
      {/* Portada: titular a la izquierda, ficha a la derecha */}
      <Container className="pt-32 md:pt-44">
        <Link href="/proyectos" className="group inline-flex items-center gap-2 font-display text-[0.8125rem] uppercase tracking-[0.02em] text-fg-3 transition-colors hover:text-fg">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
          Proyectos
        </Link>

        <p className="label mt-12 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="h-2 w-2 rounded-full bg-[var(--p)]" aria-hidden />
          <span className="tabular-nums text-spark">Proyecto {number}</span>
          <span>{categories[project.category]}</span>
          <span>{project.type}</span>
          <span>{project.dateLabel}</span>
        </p>

        <div className="grid gap-12 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="display text-[clamp(3.2rem,9vw,7.1rem)] text-balance">
              <SplitReveal text={project.title} immediate />
            </h1>
            <p className="heading mt-8 max-w-2xl text-[1.5rem] text-fg-2 text-pretty md:text-[2rem]">{project.tagline}</p>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-4">
            <div>
              <p className="label">Estado</p>
              <p className="mt-2 text-[1.05rem] font-normal">{project.status}</p>
            </div>
            {awards.length > 0 && (
              <Link href="#reconocimientos" className="group">
                <p className="label text-spark">Reconocimientos</p>
                <p className="mt-2 flex items-start gap-2 text-[1.05rem] font-normal">
                  <span className="link-underline">{awards.map((a) => a.title).join(" · ")}</span>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </p>
              </Link>
            )}
          </div>
        </div>
      </Container>

      <Container className="mt-16 md:mt-24">
        <Reveal className="group">
          <Parallax offset={40} className="rounded-none">
            <ProjectCover
              project={project}
              cover={media.cover}
              number={number}
              priority
              sizes="100vw"
              className="aspect-[4/3] rounded-none md:aspect-[21/9]"
            />
          </Parallax>
        </Reveal>
      </Container>

      {/* Resumen + ficha */}
      <Container className="mt-16 md:mt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <p className="label text-spark md:col-span-3">Resumen</p>
          <div className="prose-body heading text-[1.35rem] text-pretty md:col-span-5 md:text-[1.6rem]">
            {project.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {project.facts && (
            <div className="md:col-span-4">
              <FactList facts={project.facts} />
            </div>
          )}
        </div>
      </Container>

      {/* Bloques numerados */}
      <Container className="mt-20 space-y-20 md:mt-28 md:space-y-28">
        {blocks.map((b, i) => (
          <Reveal as="section" key={b.id} className="scroll-mt-28">
            <div id={b.id} className="relative grid grid-cols-1 gap-8 md:grid-cols-12">
              <h2 className="md:col-span-3">
                <span className="label block tabular-nums text-[var(--p)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display mt-5 block text-[1.9rem] leading-[1.05] text-balance [overflow-wrap:anywhere] md:text-[clamp(1.4rem,1.9vw,1.9rem)]">{b.title}</span>
              </h2>
              <div className={`min-w-0 ${b.wide ? "md:col-span-9" : "md:col-span-7"}`}>{b.content}</div>
            </div>
          </Reveal>
        ))}
      </Container>

      {/* Relacionados */}
      {related.length > 0 && (
        <Container className="mt-28">
          <div>
            <p className="display text-[2.4rem] md:text-[3rem]">Proyectos relacionados</p>
            <ul className="mt-12 grid gap-12 md:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <ProjectCard project={r} cover={projectMedia(r).cover} number={projectNumber(r.slug)} size="md" />
                </li>
              ))}
            </ul>
          </div>
        </Container>
      )}

      {/* Anterior / siguiente */}
      <Container className="mt-24">
        <nav aria-label="Navegación entre proyectos" className="grid border-y border-line md:grid-cols-2">
          {prev ? (
            <Link href={`/proyectos/${prev.slug}`} className="group flex flex-col gap-2 py-8 md:border-r md:border-line md:pr-8">
              <span className="label flex items-center gap-2">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Anterior · {projectNumber(prev.slug)}
              </span>
              <span className="text-2xl font-medium tracking-[-0.02em] group-hover:text-accent-text md:text-3xl">{prev.title}</span>
            </Link>
          ) : (
            <span className="hidden md:block md:border-r md:border-line" />
          )}
          {next && (
            <Link href={`/proyectos/${next.slug}`} className="group flex flex-col items-end gap-2 border-t border-line py-8 text-right md:border-t-0 md:pl-8">
              <span className="label flex items-center gap-2">
                Siguiente · {projectNumber(next.slug)} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </span>
              <span className="text-2xl font-medium tracking-[-0.02em] group-hover:text-accent-text md:text-3xl">{next.title}</span>
            </Link>
          )}
        </nav>
      </Container>
    </article>
  );
}
