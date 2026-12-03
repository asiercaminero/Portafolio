"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { ImageAsset } from "@/content/types";

/**
 * Galería con lightbox accesible.
 * Teclado: ← → para navegar, Esc para cerrar.
 */
export function Gallery({ images, layout = "grid" }: { images: ImageAsset[]; layout?: "grid" | "editorial" }) {
  const [index, setIndex] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);

  if (!images.length) return null;

  return (
    <>
      <ul className={layout === "editorial" ? "grid gap-4 md:grid-cols-12" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
        {images.map((img, i) => {
          const wide = layout === "editorial" && (i % 3 === 0 || images.length === 1);
          return (
            <li
              key={img.src}
              className={layout === "editorial" ? (wide ? "md:col-span-12" : "md:col-span-6") : undefined}
            >
              <figure>
                <button
                  ref={(el) => {
                    triggers.current[i] = el;
                  }}
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group relative block w-full overflow-hidden rounded-none bg-bg-3"
                  style={{ aspectRatio: wide && img.ratio ? String(img.ratio) : "4 / 3" }}
                  aria-label={`Ampliar imagen: ${img.alt}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes={wide ? "100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                    className={`${img.ratio && img.ratio > 1.45 ? "object-contain" : "object-cover"} transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.02]`}
                    loading="lazy"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-bg text-fg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </button>
                {(img.caption || img.credit) && (
                  <figcaption className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1">
                    {img.caption && <span className="text-sm text-fg-2">{img.caption}</span>}
                    {img.credit && <span className="label normal-case tracking-normal">{img.credit}</span>}
                  </figcaption>
                )}
              </figure>
            </li>
          );
        })}
      </ul>
      <Lightbox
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

function Lightbox({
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

  return (
    <AnimatePresence>
      {img && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Visor de imágenes"
          className="fixed inset-0 z-[70] flex flex-col bg-[#0b0c0d]/[0.97] text-[#ecebe6]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <p className="font-mono text-xs tabular-nums tracking-[0.1em] text-[#a6a59f]" aria-live="polite">
              {String(index! + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 hover:border-white/40"
              aria-label="Cerrar visor"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <div className="relative flex-1" onClick={onClose}>
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-4 md:inset-x-24 md:inset-y-2"
            >
              <Image src={img.src} alt={img.alt} fill sizes="100vw" className="object-contain" onClick={(e) => e.stopPropagation()} />
            </motion.div>
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/40 hover:border-white/40 md:left-6"
                  aria-label="Imagen anterior"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/40 hover:border-white/40 md:right-6"
                  aria-label="Imagen siguiente"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </button>
              </>
            )}
          </div>
          <div className="min-h-16 px-5 py-4 text-center md:px-8">
            {img.caption && <p className="text-sm text-[#ecebe6]">{img.caption}</p>}
            {img.credit && <p className="mt-1 font-mono text-[0.7rem] text-[#a6a59f]">{img.credit}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
