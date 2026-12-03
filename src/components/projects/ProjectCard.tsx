import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight, Award as AwardIcon } from "lucide-react";
import type { ImageAsset, Project } from "@/content/types";
import { categories } from "@/content/projects";
import { ProjectPlate } from "./ProjectPlate";

export type CardSize = "xl" | "lg" | "md";

const aspect: Record<CardSize, string> = {
  xl: "aspect-[4/3] md:aspect-[16/10]",
  lg: "aspect-[4/3]",
  md: "aspect-[4/3] md:aspect-[5/4]",
};

export function ProjectCover({
  project,
  cover,
  number,
  sizes,
  priority,
  className = "",
}: {
  project: Project;
  cover?: ImageAsset;
  number: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-none bg-bg-3 ${className}`}>
      {cover ? (
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.06]"
        />
      ) : (
        <ProjectPlate category={project.category} accent={project.accent} number={number} label={project.title} />
      )}
    </div>
  );
}

export function ProjectCard({
  project,
  cover,
  number,
  size = "lg",
  priority,
}: {
  project: Project;
  cover?: ImageAsset;
  number: string;
  size?: CardSize;
  priority?: boolean;
}) {
  const awards = project.awards?.length ?? 0;
  return (
    <Link
      href={`/proyectos/${project.slug}`}
      className="group block h-full"
      style={{ "--p": project.accent } as CSSProperties}
    >
      <article className="flex h-full flex-col">
        <ProjectCover
          project={project}
          cover={cover}
          number={number}
          priority={priority}
          sizes={size === "xl" ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className={`rounded-none ${aspect[size]}`}
        />
        <div className="flex flex-1 flex-col pt-7">
          <p className="label flex flex-wrap items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[var(--p)]" aria-hidden />
            <span className="tabular-nums text-fg">{number}</span>
            <span>{categories[project.category]}</span>
            <span>· {project.dateLabel}</span>
            {awards > 0 && (
              <span className="inline-flex items-center gap-1.5 text-spark">
                <AwardIcon className="h-3 w-3" aria-hidden />
                {awards} reconocimientos
              </span>
            )}
          </p>
          <h3 className={`display mt-5 flex items-start justify-between gap-4 ${size === "xl" ? "text-5xl md:text-6xl" : "text-4xl md:text-5xl"}`}>
            <span>{project.title}</span>
            <ArrowUpRight className="mt-1 h-6 w-6 shrink-0 text-fg-3 transition-[transform,color] duration-300 group-hover:rotate-45 group-hover:text-fg" aria-hidden />
          </h3>
          <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-fg-2 text-pretty">{project.summary}</p>
        </div>
      </article>
    </Link>
  );
}
