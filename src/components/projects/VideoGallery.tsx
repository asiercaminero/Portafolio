import { ArrowUpRight } from "lucide-react";
import type { VideoAsset } from "@/content/types";

/** Vídeos de un proyecto. Solo se renderiza si hay vídeos reales. */
export function VideoGallery({ videos }: { videos: VideoAsset[] }) {
  if (!videos.length) return null;
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {videos.map((v, i) => (
        <li key={i}>
          <figure>
            {v.kind === "file" && (
              <video
                controls
                preload="metadata"
                playsInline
                poster={v.poster}
                className="aspect-video w-full rounded-none bg-black"
              >
                <source src={v.src} type={v.src.endsWith(".webm") ? "video/webm" : "video/mp4"} />
                Tu navegador no puede reproducir este vídeo.
              </video>
            )}
            {v.kind === "youtube" && (
              <iframe
                className="aspect-video w-full rounded-none bg-black"
                src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                title={v.title}
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              />
            )}
            {v.kind === "vimeo" && (
              <iframe
                className="aspect-video w-full rounded-none bg-black"
                src={`https://player.vimeo.com/video/${v.id}?dnt=1`}
                title={v.title}
                loading="lazy"
                allow="fullscreen; picture-in-picture"
                allowFullScreen
              />
            )}
            {v.kind === "link" ? (
              <a
                href={v.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-none border border-line p-5 hover:border-line-strong"
              >
                <span>
                  <span className="block font-medium">{v.title}</span>
                  <span className="label mt-1 block">{v.platform}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-accent-text" aria-hidden />
              </a>
            ) : (
              <figcaption className="mt-3 flex justify-between gap-4 text-sm text-fg-2">
                <span>{v.title}</span>
                {v.date && <span className="label">{v.date}</span>}
              </figcaption>
            )}
          </figure>
        </li>
      ))}
    </ul>
  );
}
