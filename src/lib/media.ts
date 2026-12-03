import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Award, ImageAsset, Project, VideoAsset } from "@/content/types";

/**
 * Resolución de recursos multimedia en tiempo de compilación.
 * - Las imágenes listadas en el contenido solo se muestran si el archivo existe.
 * - Las imágenes que estén en la carpeta del proyecto/premio/interés y no estén listadas
 *   se añaden automáticamente (el texto alternativo se genera a partir del nombre del archivo).
 * Así, para añadir fotos basta con copiarlas en su carpeta.
 */

const PUBLIC = path.join(process.cwd(), "public");
const IMAGE_EXT = /\.(webp|avif|jpe?g|png)$/i;
const VIDEO_EXT = /\.(mp4|webm)$/i;

function publicPath(src: string) {
  return path.join(PUBLIC, decodeURI(src).replace(/^\//, ""));
}

export function exists(src: string) {
  try {
    return fs.statSync(publicPath(src)).isFile();
  } catch {
    return false;
  }
}

function listFiles(folder: string, pattern: RegExp) {
  try {
    return fs
      .readdirSync(publicPath(folder))
      .filter((f) => pattern.test(f) && !f.startsWith("."))
      .sort((a, b) => a.localeCompare(b, "es", { numeric: true }));
  } catch {
    return [];
  }
}

function prettify(file: string) {
  const base = file
    .replace(/\.[^.]+$/, "")
    .replace(/^\d+[-_ ]*/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  return base ? base.charAt(0).toUpperCase() + base.slice(1) : "";
}

/** Imágenes de una carpeta pública, combinadas con las declaradas en el contenido. */
export function collectImages(declared: ImageAsset[] | undefined, folders: string[], context: string): ImageAsset[] {
  const listed = (declared ?? []).filter((img) => exists(img.src));
  const known = new Set(listed.map((i) => i.src));
  const discovered: ImageAsset[] = folders.flatMap((folder) =>
    listFiles(folder, IMAGE_EXT)
      .map((file) => `${folder}/${file}`)
      .filter((src) => !known.has(src))
      .map((src) => {
        const label = prettify(path.basename(src));
        return { src, alt: label ? `${context}: ${label.toLowerCase()}` : context };
      }),
  );
  return [...listed, ...discovered];
}

export type ResolvedProjectMedia = {
  cover?: ImageAsset;
  gallery: ImageAsset[];
  videos: VideoAsset[];
};

export function projectMedia(project: Project): ResolvedProjectMedia {
  const folder = `/images/projects/${project.slug}`;
  const gallery = collectImages(project.gallery, [folder], project.title);
  const declaredCover = project.cover && exists(project.cover.src) ? project.cover : undefined;
  const autoCover =
    gallery.find((g) => /\/(portada|cover)[^/]*$/i.test(g.src)) ??
    // Los bocetos y esquemas no sirven como portada fotográfica.
    gallery.find((g) => !/(boceto|esquema|medida|plano)/i.test(g.src));
  const cover = declaredCover ?? autoCover;

  const declaredVideos = (project.videos ?? []).filter((v) => (v.kind === "file" ? exists(v.src) : true));
  const knownFiles = new Set(declaredVideos.filter((v) => v.kind === "file").map((v) => (v as { src: string }).src));
  const videoFolder = project.category === "drones" ? `/videos/fpv/${project.slug}` : `/videos/${project.slug}`;
  const autoVideos: VideoAsset[] = listFiles(videoFolder, VIDEO_EXT)
    .map((f) => `${videoFolder}/${f}`)
    .filter((src) => !knownFiles.has(src))
    .map((src) => ({ kind: "file", src, title: prettify(path.basename(src)) || project.title }));

  return {
    cover,
    gallery: cover ? [cover, ...gallery.filter((g) => g.src !== cover.src)] : gallery,
    videos: [...declaredVideos, ...autoVideos],
  };
}

export function awardImages(award: Award) {
  return collectImages(award.images, [`/images/awards/${award.id}`], award.title);
}


/**
 * Imagen principal de un proyecto en los listados: la portada o, si no hay,
 * el material más visual de la galería (los bocetos quedan como último recurso).
 */
export function projectVisual(project: Project): ImageAsset | undefined {
  const { cover, gallery } = projectMedia(project);
  return cover ?? gallery.find((g) => !/boceto/i.test(g.src)) ?? gallery[0];
}
