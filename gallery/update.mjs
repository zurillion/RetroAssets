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
const rebuild = process.argv.includes('--monitors');
if (rebuild) {
  for (const dir of ['SVG/Monitor','PNG/Monitor','gallery/thumbs/Monitor'])
    await mkdir(new URL(dir+'/',root),{recursive:true});
  for (const [id,view] of Object.entries(monitorViews)) {
    await writeFile(new URL(view.path,root),compose(id));
    execFileSync('magick',['-background','none','-density','144',view.path,view.png],{cwd:root});
  }
}
if (rebuild || process.argv.includes('--thumbs')) {
  for (const {png,thumb} of Object.values(monitorViews))
    execFileSync('magick',[png,'-resize','960x780>','-quality','91','-strip',thumb],{cwd:root});
}
const powerViews = powerIndex();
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
// Aggiorna l'URL solo quando cambia il contenuto, anche a parità di nome.
async function version(path) {
  const bytes = await readFile(new URL(path, root));
  return createHash('sha256').update(bytes).digest('hex').slice(0, 12);
}
// Una risorsa compressa per macchina, caricata solo se si nasconde il mouse.
// Anche da file:// il browser può leggere lo script locale senza richieste fetch.
const bareVersions = {};
const {gzipSync} = await import('node:zlib');
await mkdir(new URL('gallery/bare/',root),{recursive:true});
for (const id of mice) {
  const bundle = {};
  for (const source of ['SVG/'+id+'.svg',monitorViews[id]?.path].filter(Boolean)) {
    for (const path of [source,powerViews[source]?.path].filter(Boolean)) {
      const drawing = withoutMouse(await readFile(new URL(path,root),'utf8'));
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
