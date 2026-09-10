/**
 * Erzeugt hochwertige, markenkonforme Bild-Platzhalter für alle Slots.
 *
 * Für jeden Slot aus scripts/slots.mjs wird ein duotone-Verlauf mit sanfter
 * Vignette und feinem Korn gerendert und als .webp (+ .avif, + .jpg wo nötig)
 * unter public/<file>.<ext> abgelegt. Gleiche Dateinamen wie die echten Fotos,
 * sodass `npm run images` sie 1:1 ersetzen kann.
 *
 * Aufruf:  npm run placeholders   (oder: node scripts/gen-placeholders.mjs)
 *
 * Schreibt zusätzlich IMAGE-SOURCES.md (Herkunft = Eigenerzeugung/Platzhalter).
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { slots, TONES } from './slots.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const PUBLIC = join(ROOT, 'public');

/** Erzeugt einen duotone-Verlauf als roher RGB-Buffer inkl. Vignette + Korn. */
function renderDuotone(width, height, tone) {
  const [c0, c1] = TONES[tone] ?? TONES.ink;
  const data = Buffer.alloc(width * height * 3);
  const cx = width / 2;
  const cy = height * 0.42;
  const maxD = Math.hypot(cx, cy);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Diagonaler Verlauf 0..1
      const g = (x / width) * 0.5 + (y / height) * 0.5;

      // Radiale Vignette (Rand abdunkeln)
      const d = Math.hypot(x - cx, y - cy) / maxD;
      const vig = 1 - Math.min(1, d) * 0.45;

      // Feines Korn
      const grain = (Math.random() - 0.5) * 10;

      const i = (y * width + x) * 3;
      for (let ch = 0; ch < 3; ch++) {
        const base = c0[ch] + (c1[ch] - c0[ch]) * g;
        let v = base * vig + grain;
        if (v < 0) v = 0;
        if (v > 255) v = 255;
        data[i + ch] = v;
      }
    }
  }
  return data;
}

async function build() {
  let count = 0;
  const rows = [];

  for (const slot of slots) {
    const [w, h] = slot.size;
    const raw = renderDuotone(w, h, slot.tone);
    const img = sharp(raw, { raw: { width: w, height: h, channels: 3 } });

    const outBase = join(PUBLIC, slot.file);
    await mkdir(dirname(outBase), { recursive: true });

    await img.clone().webp({ quality: 82 }).toFile(`${outBase}.webp`);
    await img.clone().avif({ quality: 55 }).toFile(`${outBase}.avif`);
    if (slot.jpg) {
      await img.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(`${outBase}.jpg`);
    }

    count++;
    rows.push(
      `| \`public/${slot.file}.webp\` | ${w}×${h} | ${slot.tone} | Eigenerzeugung (Platzhalter) | — |`
    );
    process.stdout.write(`  ✓ ${slot.file}\n`);
  }

  const md = `# Bildquellen — La Tasca Munich

Dieses Projekt nutzt ein lokales Bildsystem (\`<picture>\` mit AVIF + WebP).
Aktuell sind **alle Bilder markenkonforme Platzhalter** (Eigenerzeugung via
\`scripts/gen-placeholders.mjs\`). Sie enthalten keine urheberrechtlich
geschützten Motive und können bedenkenlos veröffentlicht werden.

## Echte Fotos einsetzen

Die echten Restaurantfotos werden vom Betreiber bereitgestellt und ersetzen
die Platzhalter unter identischen Dateinamen. Zwei Wege:

1. **Manuell:** Fotos passend zuschneiden und als \`.webp\` **und** \`.avif\`
   (Hero/OG zusätzlich \`.jpg\`) unter \`public/images/...\` mit exakt den unten
   gelisteten Namen ablegen.
2. **Automatisch (lizenzfrei, Pexels):** \`PEXELS_API_KEY\` setzen und
   \`npm run images\` ausführen — lädt passende, lizenzfreie Fotos, schneidet
   sie zu und schreibt die richtigen Formate/Namen. Danach diese Datei prüfen.

## Aktueller Stand (${new Date().toISOString().slice(0, 10)})

| Datei | Größe | Ton | Herkunft | Lizenz |
|---|---|---|---|---|
${rows.join('\n')}
`;

  await writeFile(join(ROOT, 'IMAGE-SOURCES.md'), md, 'utf8');
  process.stdout.write(`\nFertig: ${count} Platzhalter (webp+avif) erzeugt. IMAGE-SOURCES.md aktualisiert.\n`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
