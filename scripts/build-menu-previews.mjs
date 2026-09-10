/**
 * Rendert die erste Seite der Speisekarten-PDFs als scharfe Vorschaubilder
 * (WebP + AVIF) für die Dokument-Cards auf /speisekarte.
 *
 * Aufruf:  node scripts/build-menu-previews.mjs   (bzw. npm run menu-previews)
 * Quelle:  public/speisekarte/*.pdf   →   public/speisekarte/preview-*.{webp,avif}
 */

import { writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pdf } from 'pdf-to-img';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(ROOT, 'public', 'speisekarte');

const JOBS = [
  ['speisekarte.pdf', 'preview-speisekarte'],
  ['empfehlungen.pdf', 'preview-empfehlungen'],
];

async function firstPage(pdfPath) {
  const doc = await pdf(pdfPath, { scale: 3 }); // hohe Auflösung → scharf
  for await (const page of doc) return page; // erste Seite (PNG-Buffer)
  throw new Error(`keine Seite in ${pdfPath}`);
}

async function main() {
  for (const [file, out] of JOBS) {
    const png = await firstPage(join(DIR, file));
    const pipe = sharp(png).flatten({ background: '#ffffff' }).resize({ width: 1400, withoutEnlargement: true });
    await pipe.clone().webp({ quality: 84 }).toFile(join(DIR, `${out}.webp`));
    await pipe.clone().avif({ quality: 58 }).toFile(join(DIR, `${out}.avif`));
    const m = await sharp(png).metadata();
    process.stdout.write(`  ✓ ${out} (aus ${file}, Quelle ${m.width}×${m.height})\n`);
  }
  process.stdout.write('Fertig: Vorschaubilder erzeugt.\n');
}

main().catch((e) => { console.error(e); process.exit(1); });
