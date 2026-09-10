/**
 * Erzeugt eine statische Vorschau zum Verschicken (z. B. per Netlify Drop):
 *   1. temporär output:'export' aktivieren
 *   2. `next build` → statischer Export nach ./out
 *   3. ./out als la-tasca-munich-preview.zip packen
 *
 * Aufruf:  node scripts/make-preview.mjs
 *
 * Hinweis: Im statischen Export greifen die 301-Redirects aus next.config.mjs
 * nicht (Next-Limitierung). Für die reine Design-/Inhalts-Vorschau ist das ok;
 * das produktive Deployment (Netlify + @netlify/plugin-nextjs) nutzt sie normal.
 */

import { execSync } from 'node:child_process';
import { writeFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CONFIG = join(ROOT, 'next.config.mjs');

const original = readFileSync(CONFIG, 'utf8');
const exportConfig = original.replace(
  'const nextConfig = {',
  "const nextConfig = {\n  output: 'export',\n  images: { unoptimized: true, formats: ['image/avif', 'image/webp'] },"
);

try {
  writeFileSync(CONFIG, exportConfig, 'utf8');
  console.log('› Baue statischen Export …');
  execSync('npx next build', { cwd: ROOT, stdio: 'inherit' });

  console.log('› Packe la-tasca-munich-preview.zip …');
  execSync('zip -qr la-tasca-munich-preview.zip out', { cwd: ROOT, stdio: 'inherit' });
  console.log('✓ Fertig: la-tasca-munich-preview.zip (Inhalt: ./out) — z. B. auf netlify.com/drop ziehen.');
} finally {
  writeFileSync(CONFIG, original, 'utf8');
  console.log('› next.config.mjs wiederhergestellt.');
}
