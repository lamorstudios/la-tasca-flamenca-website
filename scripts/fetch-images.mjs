/**
 * Holt echte, lizenzfreie Fotos (Pexels) für alle Bild-Slots und schreibt sie
 * unter denselben Dateinamen wie die Platzhalter (webp + avif, Hero/OG + jpg).
 *
 * Voraussetzung:  Umgebungsvariable PEXELS_API_KEY (kostenlos: pexels.com/api).
 * Aufruf:         PEXELS_API_KEY=... npm run images
 *
 * Pexels-Fotos sind kostenlos nutzbar (auch kommerziell), ohne Attributionspflicht.
 * Das Skript schreibt danach IMAGE-SOURCES.md mit Fotograf + Quelle je Bild.
 *
 * Hinweis: Ändert kein Design und keine Dateinamen — nur Bildinhalte.
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { slots } from './slots.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const PUBLIC = join(ROOT, 'public');

const KEY = process.env.PEXELS_API_KEY;
if (!KEY) {
  console.error('Fehlt: PEXELS_API_KEY.  Aufruf:  PEXELS_API_KEY=... npm run images');
  process.exit(1);
}

async function searchPhoto(query, wantLandscape) {
  const url =
    `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}` +
    `&per_page=15&orientation=${wantLandscape ? 'landscape' : 'portrait'}`;
  const res = await fetch(url, { headers: { Authorization: KEY } });
  if (!res.ok) throw new Error(`Pexels ${res.status} für "${query}"`);
  const json = await res.json();
  const photo = json.photos?.[0];
  if (!photo) return null;
  return {
    src: photo.src?.original || photo.src?.large2x,
    photographer: photo.photographer,
    link: photo.url,
  };
}

async function build() {
  const rows = [];
  let ok = 0;
  let miss = 0;

  for (const slot of slots) {
    const [w, h] = slot.size;
    const landscape = w >= h;
    let info = null;
    try {
      info = await searchPhoto(slot.query, landscape);
    } catch (err) {
      console.error(`  ! ${slot.file}: ${err.message}`);
    }

    if (!info?.src) {
      miss++;
      rows.push(`| \`public/${slot.file}.webp\` | ${slot.query} | — | Platzhalter beibehalten |`);
      process.stdout.write(`  – ${slot.file} (kein Treffer, Platzhalter bleibt)\n`);
      continue;
    }

    const buf = Buffer.from(await (await fetch(info.src)).arrayBuffer());
    const pipe = sharp(buf).resize(w, h, { fit: 'cover', position: 'attention' });

    const outBase = join(PUBLIC, slot.file);
    await mkdir(dirname(outBase), { recursive: true });
    await pipe.clone().webp({ quality: 80 }).toFile(`${outBase}.webp`);
    await pipe.clone().avif({ quality: 52 }).toFile(`${outBase}.avif`);
    if (slot.jpg) {
      await pipe.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(`${outBase}.jpg`);
    }

    ok++;
    rows.push(
      `| \`public/${slot.file}.webp\` | ${slot.query} | ${info.photographer} (Pexels) | [Quelle](${info.link}) |`
    );
    process.stdout.write(`  ✓ ${slot.file} — ${info.photographer}\n`);
  }

  const md = `# Bildquellen — La Tasca Munich

Bilder geladen über die Pexels-API (\`scripts/fetch-images.mjs\`).
Pexels-Fotos sind kostenlos und kommerziell nutzbar, ohne Attributionspflicht;
die Fotografen sind der Fairness halber genannt.

## Aktueller Stand (${new Date().toISOString().slice(0, 10)})

| Datei | Suchbegriff | Fotograf | Quelle |
|---|---|---|---|
${rows.join('\n')}

_${ok} Fotos geladen, ${miss} Slots ohne Treffer (Platzhalter bleiben)._
`;
  await writeFile(join(ROOT, 'IMAGE-SOURCES.md'), md, 'utf8');
  process.stdout.write(`\nFertig: ${ok} Fotos, ${miss} Platzhalter. IMAGE-SOURCES.md aktualisiert.\n`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
