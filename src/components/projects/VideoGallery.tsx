import type { VideoAsset } from "@/content/types";

/** Vídeos de un proyecto, a ancho completo y con 24 px de radio. Solo si hay vídeos reales. */
export function VideoGallery({ videos }: { videos: VideoAsset[] }) {
  if (!videos.length) return null;
  const frame = "aspect-video w-full overflow-hidden rounded-[24px] bg-bone/5";
  return (
    <ul className="grid gap-10">
      {videos.map((v, i) => (
        <li key={i}>
          {v.kind === "link" ? (
            <div>
              <a href={v.href} target="_blank" rel="noopener noreferrer" className="t-title link-ghost text-bone">
                {v.title}
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
              <p className="t-label mt-2 text-ash">{v.platform}</p>
            </div>
          ) : (
            <figure>
              {v.kind === "file" && (
                <video controls preload="metadata" playsInline poster={v.poster} className={frame}>
                  <source src={v.src} type={v.src.endsWith(".webm") ? "video/webm" : "video/mp4"} />
                  Tu navegador no puede reproducir este vídeo.
                </video>
              )}
              {v.kind === "youtube" && (
                <iframe
                  className={frame}
                  src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                  title={v.title}
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              )}
              {v.kind === "vimeo" && (
                <iframe
                  className={frame}
                  src={`https://player.vimeo.com/video/${v.id}?dnt=1`}
                  title={v.title}
                  loading="lazy"
                  allow="fullscreen; picture-in-picture"
                  allowFullScreen
                />
              )}
              <figcaption className="mt-4 flex justify-between gap-6">
                <span className="t-small text-mist">{v.title}</span>
                {v.date && <span className="t-label text-ash">{v.date}</span>}
              </figcaption>
            </figure>
          )}
        </li>
      ))}
    </ul>
  );
}
