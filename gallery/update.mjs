// Eseguire dalla radice con Node. L'opzione --thumbs richiede ImageMagick.
import { readdir, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const root = new URL('../', import.meta.url);
const assets = [];
for (const dir of ['SVG', 'SVG/More', 'PNG']) {
  for (const f of (await readdir(new URL(dir + '/', root))).sort()) {
    if (!f.startsWith('.') && f.endsWith(dir === 'PNG' ? '.png' : '.svg')) assets.push(dir + '/' + f);
  }
}
const thumbDir = new URL('gallery/thumbs/',root);
await mkdir(thumbDir,{recursive:true});
if (process.argv.includes('--thumbs')) {
  for (const path of assets.filter(path => path.startsWith('PNG/'))) {
    const id = path.slice(4, -4);
    if (!assets.includes('SVG/' + id + '.svg')) continue;
    execFileSync('magick',[path, '-resize', '960x780>', '-quality', '91', '-strip',
      'gallery/thumbs/' + id + '.webp'], { cwd: root });
  }
}
const thumbs = (await readdir(thumbDir)).filter(f=>f.endsWith('.webp'))
  .map(f=>f.slice(0,-5)).filter(id=>assets.includes('SVG/'+id+'.svg')).sort();
await writeFile(new URL('gallery/inventory.js', root),
  '// File generato con node gallery/update.mjs\nconst inventory = ' + JSON.stringify(assets,null,2) +
  ';\nconst previewIds = ' + JSON.stringify(thumbs,null,2) + ';\n');
