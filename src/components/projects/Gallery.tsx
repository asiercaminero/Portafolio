"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ImageAsset } from "@/content/types";

/**
 * Galería: recortes de 24 px de radio; las piezas recortadas, sobre la placa
 * de estudio gris claro. Visor a pantalla completa. Teclado: ← → y Esc.
 */
export function Gallery({ images }: { images: ImageAsset[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);

  if (!images.length) return null;

  return (
    <>
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {images.map((img, i) => (
          <li key={img.src}>
            <figure>
              <button
                ref={(el) => {
                  triggers.current[i] = el;
                }}
                type="button"
                onClick={() => setIndex(i)}
                className={`group relative block w-full overflow-hidden rounded-[24px] ${img.cutout ? "plate" : "bg-bone/5"}`}
                style={{ aspectRatio: img.cutout ? "4 / 3" : img.ratio ? String(img.ratio) : "4 / 3" }}
                aria-label={`Ampliar imagen: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 640px) 45vw, 100vw"
                  quality={img.cutout ? 90 : undefined}
                  className={`transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04] ${img.cutout ? "object-contain p-6" : "object-cover"}`}
                  loading="lazy"
                />
              </button>
              {(img.caption || img.credit) && (
                <figcaption className="mt-4 grid gap-1">
                  {img.caption && <span className="t-small text-mist">{img.caption}</span>}
                  {img.credit && <span className="t-label text-ash">{img.credit}</span>}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
      <Viewer
        images={images}
        index={index}
        onChange={setIndex}
        onClose={() => {
          const i = index;
          setIndex(null);
          if (i !== null) triggers.current[i]?.focus();
        }}
      />
    </>
  );
}

function Viewer({
  images,
  index,
  onChange,
  onClose,
}: {
  images: ImageAsset[];
  index: number | null;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const count = images.length;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onChange((index + dir + count) % count);
    },
    [index, count, onChange],
  );

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go, onClose]);

  const img = index !== null ? images[index] : null;
  const control = "t-nav link-ghost text-mist hover:text-bone";

  return (
    <AnimatePresence>
      {img && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Visor de imágenes"
          className="fixed inset-0 z-[95] flex flex-col bg-void text-bone"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex h-[76px] items-center justify-between px-6 md:h-[88px] md:px-10">
            <p className="t-label tabular-nums text-spark" aria-live="polite">
              {String(index! + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-8">
              {count > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} className={control}>
                    Anterior
                  </button>
                  <button type="button" onClick={() => go(1)} className={control}>
                    Siguiente
                  </button>
                </>
              )}
              <button ref={closeRef} type="button" onClick={onClose} className={control}>
                Cerrar
              </button>
            </div>
          </div>
          <div className="relative flex-1" onClick={onClose}>
            <div className="absolute inset-6 md:inset-x-10 md:inset-y-0">
              {img.cutout ? (
                <div className="plate relative mx-auto h-full max-w-[1400px]" onClick={(e) => e.stopPropagation()}>
                  <Image src={img.src} alt={img.alt} fill sizes="100vw" quality={90} className="object-contain p-8 md:p-16" />
                </div>
              ) : (
                <Image src={img.src} alt={img.alt} fill sizes="100vw" className="object-contain" onClick={(e) => e.stopPropagation()} />
              )}
            </div>
          </div>
          <div className="min-h-20 px-6 py-6 md:px-10">
            {img.caption && <p className="t-body text-mist">{img.caption}</p>}
            {img.credit && <p className="t-label mt-2 text-ash">{img.credit}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
