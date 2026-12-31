import { withMouse } from './mouse.mjs';
import { home, homeDisplays } from './home-systems.mjs';
import { homeStation } from './home-compose.mjs';
import { stations, retroDisplays } from './retro-systems.mjs';
import { workstation } from './retro-compose.mjs';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const displays = {...JSON.parse(read('gallery/monitors.json')), ...retroDisplays, ...homeDisplays};
export const monitorViews = {};
for (const [display, { name, models }] of Object.entries(displays)) {
  for (const id of models) {
    if (monitorViews[id]) throw new Error('Doppio monitor per ' + id);
    const base = 'Monitor/' + id + '_monitor';
    monitorViews[id] = { display, name, path:'SVG/' + base + '.svg',
      thumb:'gallery/thumbs/' + base + '.webp' };
  }
}
export const monitorPaths = Object.values(monitorViews).flatMap(v => [v.path,v.thumb]);

// I dettagli hanno un margine di sei unità. Isoliamo i riferimenti di ciascun SVG.
function component(path, prefix) {
  const svg = read(path);
  const [x,y,width,height] = svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  const title = svg.match(/<title[^>]*>([^<]+)/)[1];
  const body = svg.split('</desc>')[1].split('</svg>')[0].trim()
    .replaceAll('id="','id="' + prefix + '-')
    .replaceAll('url(#','url(#' + prefix + '-')
    .replaceAll('href="#','href="#' + prefix + '-');
  return { w:width+2*x, h:height+2*y, title,
    at:(left,top) => `<g id="${prefix}" transform="translate(${left} ${top})">${body}</g>` };
}

function cable(tower, unitX, unitWidth, base, left, keyboard) {
  if (/M2452|M7803|A1048/.test(keyboard.title)) {
    const x = left + keyboard.w / 2;
    const d = unitWidth===330 ? 'M'+x+' '+(base-32)+'v88' : 'M'+(unitX+unitWidth/2)+' '+(base-40)+' v42 q0 20 -20 20 H'+(x+20)+' q-20 0 -20 22 v12';
    return '<g id="usb" fill="none"><path d="'+d+'" stroke="#919ca1" stroke-width="8"/><path d="'+d+'" stroke="#e0e6ea" stroke-width="5"/></g>';
  }
  if (/Performa .*M2980/.test(keyboard.title)) {
    const x = left + 384.75;
    const start = tower ? unitX+100 : unitX+unitWidth-18;
    const d = 'M'+start+' '+(base-25)+' v27 q0 20 -20 20 H'+(x+20)+' q-20 0 -20 20 v10';
    return '<g id="adb" fill="none"><path d="'+d+'" stroke="#72726d" stroke-width="8"/><path d="'+d+'" stroke="#d2d1cc" stroke-width="5.6"/><path d="M'+x+' '+(base+37)+'v14" stroke="#aeada6" stroke-width="13"/></g>';
  }
  const right = keyboard.title.includes('M0116');
  const inset = /M0487|JIS/.test(keyboard.title);
  const end = right ? left + keyboard.w : left + (inset ? 95 : 0);
  const y = base + 48 + (right ? 117 : inset ? 29 : 90);
  const sign = right ? 1 : -1;
  const edge = right ? 2*left + keyboard.w + 42 : -42;
  const start = tower ? `M${unitX+100} ${base-20} v20 q0 20 -20 20`
    : `M${unitX+(right ? unitWidth-18 : 18)} ${base-50}`;
  const d = `${start} H${edge-sign*28} q${sign*28} 0 ${sign*28} 28 V${y-28} q0 28 ${-sign*28} 28 H${end}`;
  return `<g id="adb" fill="none" stroke-linecap="round">
<path d="${d}" stroke="#827f73" stroke-width="9"/>
<path d="${d}" stroke="#bdbbb0" stroke-width="7"/>
<path d="${d}" stroke="#deddd6" stroke-width="3" transform="translate(0 -1)"/>
<g transform="translate(${end} ${y}) scale(${sign} 1)" stroke="#908d82">
<rect x="-2" y="-8" width="26" height="16" rx="3" fill="#cccac0"/>
<path d="M5 -5h14" stroke="#efeee9"/>
<path d="M24 0h8" stroke-width="11" stroke-dasharray="1 2"/></g></g>`;
}

export function compose(id) {
  const view = monitorViews[id];
  if (home[id]) return homeStation(id,view);
  if (stations[id]) return workstation(id,view);
  const tower = /^Apple_Workgroup_Server_(80|95|8150|9150|8550|9650)|^Power_Macintosh_(6400|6500|8100|8115|8200|8500|8515|9500|9515|8600|9600|G3_(Minitower|Blue)|G4|G5)|^Macintosh_Performa_64\d\d|^Macintosh_Quadra_(700|800|840AV|900|950)$/.test(id);
  const monitor = component('gallery/monitors/' + view.display + '.svg','monitor');
  const unit = component('SVG/More/' + id + (tower ? '_unita.svg' : '_frontale.svg'),'computer');
  const keyboard = component('SVG/More/' + id + '_tastiera.svg','tastiera');
  const width = tower ? monitor.w + 44 + unit.w : Math.max(monitor.w, unit.w, keyboard.w);
  const base = tower ? Math.max(monitor.h,unit.h) : monitor.h + unit.h - 1;
  const ux = tower ? width - unit.w : (width - unit.w)/2;
  const kx = (width - keyboard.w)/2;
  const w = width+116, h = base+48+keyboard.h+32;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${2*w}" height="${2*h}" viewBox="-58 -16 ${w} ${h}" role="img" aria-labelledby="titolo descrizione">
<title id="titolo">${unit.title.split(' · ')[0]} con ${view.name}</title>
<desc id="descrizione">Vista frontale con monitor ${tower ? 'a sinistra della torre' : 'sopra il computer'} e tastiera ${/M2452|M7803|A1048/.test(keyboard.title) ? "USB" : "ADB"} in primo piano.</desc>
${cable(tower,ux,unit.w,base,kx,keyboard)}
${unit.at(ux,base-unit.h)}
${monitor.at(tower ? 0 : (width-monitor.w)/2,tower ? base-monitor.h : 0)}
${keyboard.at(kx,base+48)}
</svg>
`;
  return withMouse(svg,id,kx+keyboard.w,base+48+keyboard.h,true);
}
