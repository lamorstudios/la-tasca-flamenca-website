/**
 * Verarbeitet die 20 Originalfotos aus ./incoming-photos zu den finalen
 * Website-Assets unter public/images (WebP + AVIF, OG zusätzlich JPG).
 *
 * Aufruf:  node scripts/build-images.mjs   (bzw. npm run images)
 *
 * Zuordnung siehe MAP unten (Original → Ziel-Asset). Die meisten Assets werden
 * im vollen 3:2-Format gespeichert; der finale Bildausschnitt entsteht über die
 * bestehenden Slot-Seitenverhältnisse + CSS object-cover/object-position im
 * Layout (kein hartes Vorschneiden, damit das Hauptmotiv erhalten bleibt).
 * Nur das OG-Vorschaubild wird fix auf 1200×630 zugeschnitten.
 */

import { mkdir, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SRC = join(ROOT, 'incoming-photos');
const OUT = join(ROOT, 'public', 'images');

// Original-Dateiname (Motiv)  →  Ziel-Asset(s) unter public/images
const MAP = [
  ['NEU - 00000027.jpg', 'hero/hero-lokal'],          // Innenraum + Spanien-Wimpel (Hero + Franchise)
  ['NEU - 00000009.jpg', 'ambiente/terrasse'],         // Terrasse, Stuhlreihen (ExperienceSection)
  ['NEU - 00000037.jpg', 'drinks/sangria'],            // Sangría-Glas
  ['NEU - 00000061.jpg', 'drinks/espresso-martini'],   // Espresso Martini
  ['NEU - 00000060.jpg', 'drinks/mojito'],             // Mojito
  ['NEU - 00000054.jpg', 'details/tageskarte'],        // Kreidetafel „Verduras"
  ['NEU - 00000011.jpg', 'events/gedeckter-tisch'],    // Fenstertisch mit Karte
  ['NEU - 00000002.jpg', 'events/terrassentisch'],     // Olivenbaum-Terrassentisch
  ['NEU - 00000047.jpg', 'events/cava'],               // Cava-Kisten „Juvé & Camps"
  ['NEU - 00000058.jpg', 'galerie/service'],           // Service am Fenster
  ['NEU - 00000028.jpg', 'galerie/ambiente-bar'],      // Spanien-Wimpel + Korblampen
  ['NEU - 00000048.jpg', 'galerie/gitarre'],           // Spanische Gitarre
  ['NEU - 00000040.jpg', 'about/gastgeber'],           // Gastgeber-Porträt
  ['NEU - 00000056.jpg', 'standort/aussen'],           // Außen/Terrasse „LA TASCA" (Standort-Hero + Karte)
  ['NEU - 00000008.jpg', 'standort/impression-01'],    // Fassade „LA TASCA"
  ['NEU - 00000033.jpg', 'standort/impression-02'],    // Espressomaschine „Ducale"
  ['NEU - 00000059.jpg', 'standort/impression-03'],    // Holzschild „L'ESTORNELL"
  ['NEU - 00000042.jpg', 'standort/impression-04'],    // Rioja-Weinkühlschrank
  ['NEU - 00000043.jpg', 'foodtruck/spanisch'],        // TEMP: Stier-/Serviettendetail (bis echtes Foodtruck-Foto)
];

// OG-Vorschaubild (Social) aus dem Außenmotiv, fix 1200×630 (Schriftzug oben halten).
const OG_SRC = 'NEU - 00000056.jpg';

const MAXW = 2000; // Langseite

async function emit(srcFile, base) {
  const inPath = join(SRC, srcFile);
  const outBase = join(OUT, base);
  await mkdir(dirname(outBase), { recursive: true });
  const pipe = sharp(inPath).rotate().resize({ width: MAXW, withoutEnlargement: true });
  await pipe.clone().webp({ quality: 80 }).toFile(`${outBase}.webp`);
  await pipe.clone().avif({ quality: 50 }).toFile(`${outBase}.avif`);
  return base;
}

async function emitOg() {
  const inPath = join(SRC, OG_SRC);
  const outBase = join(OUT, 'og/og-default');
  await mkdir(dirname(outBase), { recursive: true });
  const pipe = sharp(inPath).rotate().resize(1200, 630, { fit: 'cover', position: sharp.gravity.north });
  await pipe.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(`${outBase}.jpg`);
  await pipe.clone().webp({ quality: 82 }).toFile(`${outBase}.webp`);
  await pipe.clone().avif({ quality: 55 }).toFile(`${outBase}.avif`);
  return 'og/og-default (1200×630)';
}

async function main() {
  const present = new Set(await readdir(SRC));
  let n = 0;
  for (const [srcFile, base] of MAP) {
    if (!present.has(srcFile)) {
      console.error(`  ! fehlt: ${srcFile} (überspringe ${base})`);
      continue;
    }
    await emit(srcFile, base);
    n++;
    process.stdout.write(`  ✓ ${base}\n`);
  }
  await emitOg();
  process.stdout.write(`  ✓ og/og-default\n\nFertig: ${n} Assets + OG erzeugt (webp+avif).\n`);
}

main().catch((e) => { console.error(e); process.exit(1); });
