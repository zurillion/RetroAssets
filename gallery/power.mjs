import { readFileSync, readdirSync } from 'node:fs';
import { monitorViews } from './monitors.mjs';
import { systems, profile } from './systems.mjs';
import { homePowered } from './home-power.mjs';
import { retroPowered } from './retro-power.mjs';
import { desktop } from './desktop.mjs';

const root = new URL('../',import.meta.url);
const details = readdirSync(new URL('SVG/More/',root)).sort();

// Area visibile nel sistema di coordinate locale del vetro, escluso l'overscan.
const tubes = {
  AppleColor_13:[253,192,476], RGB_12:[243,181.5,448], Color_14:[258,195.5,484],
  Color_16:[323,247,610], Two_Page:[418,312.5,780], Portrait:[220,281,390],
  Scan17:[405,302.5,618], StudioBlue:[418,322,680], StudioGrey:[418,322,680],
  StudioLCD:[395,300,610], Cinema22:[564,374.5,948], Cinema20:[525,343,870],
  Scan15:[360,266.5,524], AudioVision_14:[257,194.5,482]
};
function aperture(id) {
  if (monitorViews[id]) return tubes[monitorViews[id].display];
  if (id==='Macintosh_Performa_200') return [246.5,216,342];
  if (/^Macintosh_Performa_5\d\d(CD)?$/.test(id)) return [343,294,490];
  if (/^Macintosh_Performa_2/.test(id) || id.includes('Color_Classic')) return [251.5,236,346];
  if (id.includes('_Classic')) return [246.5,216,342];
  if (id.includes('_SE')) return [250,221,350];
  if (/128K|512K|Macintosh_ED|Plus/.test(id)) return [250,219,358];
  if (id.includes('Anniversary')) return [419,240,512];
  if (id.includes('_G3')) return [408,373,586];
  if (/Power_|Performa/.test(id)) return [383.5,318,540];
  return [343,294,490];
}

// L'area LCD è locale al gruppo del vetro, anche nel dettaglio isolato.
function laptopScreen(p) {
  const {width,levels,tone} = p.lcd;
  const height = p.lcd.height || width*p.h/p.w;
  let content = desktop(p);
  if (levels) {
    const [dark,light] = tone;
    content = content.replace(/(fill|stroke)="(#[0-9a-f]{3}|#[0-9a-f]{6})"/gi,(_,attr,hex)=>{
      const rgb = hex.length===4 ? [...hex.slice(1)].map(c=>parseInt(c+c,16)) :
        hex.slice(1).match(/../g).map(c=>parseInt(c,16));
      const luma = (rgb[0]*.299+rgb[1]*.587+rgb[2]*.114)/255;
      const t = Math.round(luma*(levels-1))/(levels-1);
      const color = light.map((v,i)=>Math.round(dark[i]+(v-dark[i])*t));
      return attr+'="rgb('+color.join(',')+')"';
    });
  }
  return `<svg x="0" y="0"${p.lcd.height ? ' preserveAspectRatio="none"' : ''} width="${width}" height="${height}" viewBox="0 0 ${p.w} ${p.h}" aria-label="${p.label}">${content}</svg>`;
}

function screen(p) {
  if (p.lcd) return laptopScreen(p);
  const [x,y,width] = aperture(p.id);
  const height = width*p.h/p.w;
  const r = p.id.includes('Anniversary') ? 0 : 7;
  return `<svg x="${x-width/2}" y="${y-height/2}" width="${width}" height="${height}" viewBox="0 0 ${p.w} ${p.h}" aria-label="${p.label}">
<defs><clipPath id="os-bounds"><rect width="${p.w}" height="${p.h}" rx="${r}"/></clipPath>
<radialGradient id="os-vignette" r=".7"><stop offset=".52" stop-opacity="0"/><stop offset="1" stop-opacity=".19"/></radialGradient></defs>
<g clip-path="url(#os-bounds)">${desktop(p)}
<rect width="${p.w}" height="${p.h}" fill="url(#os-vignette)"/></g></svg>`;
}

// Seleziona le lenti già presenti. Esclude fori di espulsione, prese e tasti.
const lenses = ['#41493a','#50573b','#60694c','#41483a','#282d23','#35392c','#334032',
  '#b5cb51','#515743','#272b23','#5d6052','#424d3c'];
function illuminate(rect,id) {
  const fill = rect.match(/ fill="([^"]+)"/)?.[1];
  const slot = /^(Macintosh_(IIvi|IIvx|Performa_600(?:_base)?)|Power_Macintosh_7100(?:_80)?|(Macintosh_(Centris|Quadra)_650))$/.test(id)
    ? 'x="569" y="271" width="6" height="12"' : 'x="31" y="119" width="5" height="5"';
  const powerSlot = /IIvi|IIvx|Performa_600|Performa_611|Power_Macintosh_[67]100|Apple_Workgroup_Server_(60|6150)|Centris_|Quadra_(650|610|660AV)/.test(id) && rect.includes(slot);
  if (!powerSlot && !lenses.includes(fill) && !(fill==='#272b24' && id!=='Macintosh_TV')) return rect;
  const white = /^(iMac_G[45]|eMac|Mac_mini)/.test(id) || /^Power_Macintosh_(G3_Blue|G4|G5)/.test(id);
  const amber = fill==='#272b23';
  const lisa = /^(Lisa_|Macintosh_XL)/.test(id);
  const ready = lisa && fill==='#50573b';
  const glow = ready ? '#ff5042' : lisa ? '#ffd78c' : white ? "#d9efff" : amber ? '#ffa822' : '#89ff35';
  const core = ready ? '#ff352d' : lisa ? '#fff1cb' : white ? "#ffffff" : amber ? '#ffe27c' : '#c1ff68';
  const halo = (size,opacity) => rect.replace(/ stroke=.*/, ` stroke="${glow}" stroke-width="${size}" opacity="${opacity}"/>`);
  return `<g class="spia-accesa">${halo(10,.12)}${halo(5,.25)}${rect.replace(/ fill=.*/, ` fill="${core}" stroke="${glow}" stroke-width="1"/>`)}</g>`;
}

function light(id,source) {
  const p = profile(id);
  const original = readFileSync(new URL(source,root),'utf8');
  let visible = false;
  const svg = original.replace(/<rect [^>]+\/>/g,rect=>illuminate(rect,id))
    .replace(/<(?:path|rect) [^>]*fill="url\(#(?:monitor-)?(?:glass|phosphor|lcd)\)"[^>]*\/>/,glass=>{
      visible = true;
      return glass + screen(p);
    });
  if (svg===original) return null;
  const key = 'Accesi/'+source.split('/').pop().slice(0,-4)+'_acceso';
  const view = {path:'SVG/'+key+'.svg'};
  if (visible) view.label = p.label;
  if (!source.startsWith('SVG/More/')) {
    view.thumb = 'gallery/thumbs/'+key+'.webp';
  }
  const description = visible ? 'Schermo acceso con '+p.label+', '+p.document+'.' : 'Spia di funzionamento accesa.';
  return {source,view,svg:svg.replace('</title>',' · Acceso</title>').replace(/<desc id="descrizione">.*?<\/desc>/,
    '<desc id="descrizione">'+description+'</desc>')};
}

export function* poweredAssets() {
  yield* macPowered();
  yield* retroPowered();
  yield* homePowered();
}

export function* macPowered() {
  for (const id of Object.keys(systems)) {
    const monitor = monitorViews[id];
    const sources = ['SVG/'+id+'.svg'];
    if (monitor) sources.push(monitor.path);
    for (const file of details) {
      if ((file===id+'_schermo.svg' && profile(id).lcd) || file.startsWith(id+'_') && /^(unita|frontale|comandi|lettore|cdrom|zip|profile)\.svg$/.test(file.slice(id.length+1)))
        sources.push('SVG/More/'+file);
    }
    for (const source of sources) {
      const result = light(id,source);
      if (result) yield result;
    }
  }
}

export function powerIndex() {
  return Object.fromEntries([...poweredAssets()].map(({source,view})=>[source,view]));
}
export function powerFiles(views) {
  return Object.values(views).flatMap(v=>v.thumb?[v.path,v.thumb]:[v.path]);
}
