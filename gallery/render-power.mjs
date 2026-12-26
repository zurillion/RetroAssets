// Eseguire con Node e Sharp disponibile. Scrive solo gli asset che cambiano.
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { macPowered } from './power.mjs';

const sharp = createRequire(import.meta.url)('sharp');
const file = path => fileURLToPath(new URL('../'+path,import.meta.url));
for (const dir of ['SVG/Accesi','gallery/thumbs/Accesi'])
  mkdirSync(file(dir),{recursive:true});

for (const {source,view,svg} of macPowered()) {
  const target = file(view.path);
  const changed = !existsSync(target) || readFileSync(target,'utf8')!==svg;
  if (view.thumb && (changed || !existsSync(file(view.thumb)) || process.argv.includes('--all'))) {
    const density = source.startsWith('SVG/Monitor/') ? 108 : 144;
    await sharp(Buffer.from(svg),{density}).resize(960,780,{fit:'inside'}).webp({quality:91}).toFile(file(view.thumb));
  }
  if (changed) writeFileSync(target,svg);
}
