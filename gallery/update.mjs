import { beside } from './side.mjs';
import { keyboardMeasurements } from './keyboards.mjs';
import { withoutMouse, mice, mouseNames, mouseSizes, mouseDetail, mouseFile, refreshMouse } from './mouse.mjs';
// Eseguire dalla radice con Node. L'opzione --thumbs richiede ImageMagick.
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { monitorViews, monitorPaths, compose } from './monitors.mjs';
import { powerIndex, powerFiles } from './power.mjs';
const root = new URL('../', import.meta.url);
const assets = [];
const keyboardProfiles = keyboardMeasurements(await readFile(new URL('TASTIERE.md',root),'utf8'));
if (process.argv.includes('--mice')) {
  for (const id of mice) {
    const file = new URL('SVG/'+id+'.svg', root);
    const original = await readFile(file, 'utf8');
    const refreshed = refreshMouse(original,id);
    if (original !== refreshed) await writeFile(file,refreshed);
    await writeFile(new URL(mouseFile(id),root),mouseDetail(id));
  }
}
function preview(path,thumb) {
  execFileSync('magick',['-background','none','-density','144',path,
    '-resize','960x780>','-quality','91','-strip',thumb],{cwd:root});
}
const rebuild = process.argv.includes('--monitors');
if (rebuild) {
  for (const dir of ['SVG/Monitor','gallery/thumbs/Monitor'])
    await mkdir(new URL(dir+'/',root),{recursive:true});
  for (const [id,view] of Object.entries(monitorViews)) {
    await writeFile(new URL(view.path,root),compose(id));
  }
}
if (rebuild || process.argv.includes('--thumbs')) {
  for (const {path,thumb} of Object.values(monitorViews))
    preview(path,thumb);
}
const powerViews = powerIndex();
for (const dir of ['SVG', 'SVG/More']) {
  for (const f of (await readdir(new URL(dir + '/', root))).sort()) {
    if (!f.startsWith('.') && f.endsWith('.svg')) assets.push(dir + '/' + f);
  }
}
// Il registro sopravvive alla rigenerazione dell'inventario. Solo i nuovi
// disegni completi entrano in testa, anche quando si tratta di varianti.
const journal = new URL('gallery/additions.json', root);
const batches = JSON.parse(await readFile(journal, 'utf8'));
const recorded = new Set(batches.flat());
const additions = assets.filter(path => !path.startsWith('SVG/More/'))
  .map(path => path.slice(4,-4)).filter(id => !recorded.has(id));
if (additions.length) {
  batches.unshift(additions);
  await writeFile(journal, '[\n' + batches.map(batch => '  ' + JSON.stringify(batch)).join(',\n') + '\n]\n');
}
const thumbDir = new URL('gallery/thumbs/',root);
await mkdir(thumbDir,{recursive:true});
if (process.argv.includes('--thumbs')) {
  for (const path of assets.filter(path => !path.startsWith('SVG/More/')))
    preview(path,'gallery/thumbs/'+path.slice(4,-4)+'.webp');
  for (const {path,thumb} of Object.values(powerViews))
    if (thumb) preview(path,thumb);
}
const thumbs = (await readdir(thumbDir)).filter(f=>f.endsWith('.webp'))
  .map(f=>f.slice(0,-5)).filter(id=>assets.includes('SVG/'+id+'.svg')).sort();
// Aggiorna l'URL solo quando cambia il contenuto, anche a parità di nome.
async function version(path) {
  const bytes = await readFile(new URL(path, root));
  return createHash('sha256').update(bytes).digest('hex').slice(0, 12);
}
// Carica la risorsa compressa solo per il fianco o la vista senza mouse.
// Anche da file:// il browser può leggere lo script locale senza richieste fetch.
const bareVersions = {};
const {gzipSync} = await import('node:zlib');
await mkdir(new URL('gallery/bare/',root),{recursive:true});
const sideIds = assets.filter(f=>f.endsWith('_fianco.svg')).map(f=>f.slice(9,-11));
for (const id of new Set([...mice,...sideIds])) {
  const side = sideIds.includes(id) && await readFile(new URL('SVG/More/'+id+'_fianco.svg',root),'utf8');
  const unitPath = 'SVG/More/'+id+'_unita.svg';
  const unit = side && assets.includes(unitPath) && await readFile(new URL(unitPath,root),'utf8');
  const bundle = {};
  for (const source of ['SVG/'+id+'.svg',monitorViews[id]?.path].filter(Boolean)) {
    for (const path of [source,powerViews[source]?.path].filter(Boolean)) {
      const original = await readFile(new URL(path,root),'utf8');
      const drawing = mice.includes(id) ? withoutMouse(original) : original;
      if (side) {
        bundle['side:'+path] = gzipSync(beside(original,side,unit),{level:9}).toString('base64');
        if (mice.includes(id)) bundle['bare-side:'+path] = gzipSync(beside(drawing,side,unit),{level:9}).toString('base64');
      }
      bundle[path] = gzipSync(drawing,{level:9}).toString('base64');
    }
  }
  const file = 'gallery/bare/'+id+'.js';
  const payload = 'registerDrawings('+JSON.stringify(bundle,null,1)+');\n';
  await writeFile(new URL(file,root),payload);
  bareVersions[id] = await version(file);
}
const versions = {};
for (const path of [...assets, ...monitorPaths, ...powerFiles(powerViews), ...thumbs.map(id => 'gallery/thumbs/' + id + '.webp')]) {
  versions[path] = await version(path);
}
await writeFile(new URL('gallery/inventory.js', root),
  '// File generato con node gallery/update.mjs\nconst inventory = ' + JSON.stringify(assets,null,2) +
  ';\nconst additionOrder = ' + JSON.stringify(batches.flat()) +
  ';\nconst previewIds = ' + JSON.stringify(thumbs,null,2) +
  ';\nconst bareVersions = ' + JSON.stringify(bareVersions) +
  ';\nconst mouseNames = ' + JSON.stringify(mouseNames,null,2) +
  ';\nconst keyboardProfiles = ' + JSON.stringify(keyboardProfiles) +
  ';\nconst mouseSizes = ' + JSON.stringify(mouseSizes) +
  ';\nconst monitorViews = ' + JSON.stringify(monitorViews,null,2) +
  ';\nconst powerViews = ' + JSON.stringify(powerViews,null,2) +
  ';\nconst assetVersions = ' + JSON.stringify(versions,null,2) + ';\n');

const index = new URL('index.html', root);
const original = await readFile(index, 'utf8');
let html = original;
for (const path of ['gallery/inventory.js', 'gallery/models.js', 'gallery/app.js', 'gallery/style.css']) {
  const attr = path.endsWith('.css') ? 'href' : 'src';
  const pattern = new RegExp(attr + '="' + path.replace('.', '\\.') + '(?:\\?v=[^"]*)?"');
  if (!pattern.test(html)) throw new Error('Risorsa mancante in index.html: ' + path);
  html = html.replace(pattern, attr + '="' + path + '?v=' + await version(path) + '"');
}
if (html !== original) await writeFile(index, html);
