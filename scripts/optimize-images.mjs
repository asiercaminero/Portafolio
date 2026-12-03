/**
 * Convierte las fotografías originales a WebP optimizado.
 *
 *   originales/<ruta>/foto.jpg  →  public/images/<ruta>/foto.webp
 *
 * - Los originales nunca se modifican.
 * - Se respeta la proporción (solo se reduce si supera MAX_WIDTH).
 * - Se corrige la orientación EXIF.
 * - Enfoque suave (máscara de enfoque): realza el detalle sin tocar la pieza.
 *
 * Con --force se regeneran todas aunque ya existan.
 *
 * Uso: npm run images
 */
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "originales");
const OUT = path.join(ROOT, "public", "images");
const MAX_WIDTH = 2400;
const FORCE = process.argv.includes("--force");
const EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff", ".heic"]);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

let count = 0;
for await (const file of walk(SRC)) {
  const ext = path.extname(file).toLowerCase();
  if (!EXT.has(ext)) continue;
  const rel = path.relative(SRC, file);
  const target = path.join(OUT, rel).replace(/\.[^.]+$/, ".webp");

  try {
    const [src, dst] = await Promise.all([stat(file), stat(target).catch(() => null)]);
    if (!FORCE && dst && dst.mtimeMs > src.mtimeMs) continue; // ya optimizada
  } catch {}

  await mkdir(path.dirname(target), { recursive: true });
  const info = await sharp(file)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .sharpen({ sigma: 0.7, m1: 0.6, m2: 1.4 })
    .webp({ quality: 92, smartSubsample: true })
    .toFile(target);
  count++;
  console.log(`✓ ${rel} → ${path.relative(ROOT, target)} (${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB)`);
}
console.log(count ? `\n${count} imagen(es) optimizada(s).` : "Nada que optimizar.");
