// Aggiorna il catalogo locale anche per la consultazione fuori rete.
import { readdir, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const assets = [];
for (const dir of ['SVG', 'SVG/More', 'PNG']) {
  for (const f of (await readdir(new URL(dir + '/', root))).sort()) {
    if (!f.startsWith('.') && f.endsWith(dir === 'PNG' ? '.png' : '.svg')) assets.push(dir + '/' + f);
  }
}
await writeFile(new URL('gallery/inventory.js', root),
  '// File generato con node gallery/update.mjs\nconst inventory = ' + JSON.stringify(assets,null,2) + ';\n');
