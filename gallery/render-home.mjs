// Genera i disegni da sorgenti SVG locali. Richiede Sharp solo per le esportazioni.
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { home } from './home-systems.mjs';
import { monitorViews, compose } from './monitors.mjs';

const sharp = createRequire(import.meta.url)('sharp');
sharp.concurrency(3);
sharp.cache(false);
const file = path => fileURLToPath(new URL('../'+path,import.meta.url));
const jobs=[];
function save(view,svg) {
  const target=file(view.path);
  const changed=!existsSync(target) || readFileSync(target,'utf8')!==svg;
  if (changed) writeFileSync(target,svg);
  if (!view.png || (!changed && existsSync(file(view.png)) && existsSync(file(view.thumb)) && !process.argv.includes('--all'))) return;
  jobs.push(async()=>{
    const [,,width,height]=svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
    const nominal=Number(svg.match(/<svg [^>]*width="([0-9.]+)"/)[1]);
    const density=Math.round(72*1920/Math.max(width,height)*width/nominal);
    const png=await sharp(Buffer.from(svg),{density}).png({compressionLevel:8}).toBuffer();
    if(png.length>780000) await sharp(png).png({palette:true,dither:0.22,effort:3}).toFile(file(view.png));
    else writeFileSync(file(view.png),png);
    await sharp(file(view.png)).resize(960,780,{fit:'inside'}).webp({quality:91}).toFile(file(view.thumb));
    console.log(view.path);
  });
}
for(const dir of ['SVG','PNG','gallery/thumbs'])
  for(const kind of ['Monitor','Accesi']) mkdirSync(file(dir+'/'+kind),{recursive:true});
for(const id of Object.keys(home)) {
  if(monitorViews[id]) save(monitorViews[id],compose(id));
}
if (!process.argv.includes('--monitors-only')) {
  const {homePowered}=await import('./home-power.mjs');
  for(const {view,svg} of homePowered()) save(view,svg);
}
await Promise.all([0,1].map(async()=>{while(jobs.length)await jobs.shift()()}));
