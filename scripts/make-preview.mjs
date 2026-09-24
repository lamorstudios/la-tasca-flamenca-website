/**
 * Baut die statische Website (next build → out/, da output:'export' gesetzt ist)
 * und packt out/ als la-tasca-munich-preview.zip (Inhalt an der Wurzel) für
 * Netlify Drop.
 *
 * Aufruf:  node scripts/make-preview.mjs
 */

import { execSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

console.log('› Baue statische Website (out/) …');
execSync('npx next build', { cwd: ROOT, stdio: 'inherit' });

console.log('› Packe la-tasca-munich-preview.zip …');
execSync('rm -f la-tasca-munich-preview.zip && cd out && zip -qr ../la-tasca-munich-preview.zip . -x ".DS_Store"', {
  cwd: ROOT,
  stdio: 'inherit',
});
console.log('✓ Fertig: la-tasca-munich-preview.zip (Inhalt = out/) — auf netlify.com/drop ziehen.');
