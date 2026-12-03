"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ImageAsset } from "@/content/types";

/**
 * Galería: marcos rectos, sin tarjeta, pie de foto en texto pequeño.
 * Visor a pantalla completa sobre negro absoluto. Teclado: ← → y Esc.
 */
export function Gallery({ images }: { images: ImageAsset[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);

  if (!images.length) return null;

  return (
    <>
      <ul className="grid gap-10">
        {images.map((img, i) => (
          <li key={img.src}>
            <figure>
              <button
                ref={(el) => {
                  triggers.current[i] = el;
                }}
                type="button"
                onClick={() => setIndex(i)}
                className="relative block w-full overflow-hidden border border-calibration-gray bg-lab-white"
                style={{ aspectRatio: img.ratio ? String(img.ratio) : "4 / 3" }}
                aria-label={`Ampliar imagen: ${img.alt}`}
              >
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 75vw, 100vw" className={img.cutout ? "object-contain p-6 md:p-10" : "object-contain"} loading="lazy" />
              </button>
              {(img.caption || img.credit) && (
                <figcaption className="mt-4 flex flex-wrap justify-between gap-x-6 gap-y-2">
                  {img.caption && <span className="t-body">{img.caption}</span>}
                  {img.credit && <span className="t-nav text-machine-gray">{img.credit}</span>}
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
  const control = "t-nav text-lab-white underline-control";

  return (
    <AnimatePresence>
      {img && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Visor de imágenes"
          className="media fixed inset-0 z-[70] flex flex-col bg-absolute-black text-lab-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex h-[72px] items-center justify-between px-5 md:h-[98px] md:px-10">
            <p className="t-nav tabular-nums text-calibration-gray" aria-live="polite">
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
            <div className={`absolute inset-5 md:inset-x-10 md:inset-y-0 ${img.cutout ? "bg-lab-white" : ""}`}>
              <Image src={img.src} alt={img.alt} fill sizes="100vw" className={img.cutout ? "object-contain p-6 md:p-12" : "object-contain"} onClick={(e) => e.stopPropagation()} />
            </div>
          </div>
          <div className="min-h-20 px-5 py-6 md:px-10">
            {img.caption && <p className="t-body-lg">{img.caption}</p>}
            {img.credit && <p className="t-nav mt-2 text-calibration-gray">{img.credit}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
