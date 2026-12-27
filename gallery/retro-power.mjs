import { readFileSync, readdirSync } from 'node:fs';
import { stations } from './retro-systems.mjs';
import { desktop16, sceneInfo } from './retro-desktop.mjs';
import { monitorViews } from './monitors.mjs';
import { lettering } from './pixel.mjs';

const root=new URL('../',import.meta.url);
const read=path=>readFileSync(new URL(path,root),'utf8');
const parts=readdirSync(new URL('SVG/More/',root)).sort();

function light(shape,color='green',size=2) {
  const [core,rim]={
    green:['#c9ff80','#68f035'],red:['#ff7660','#ff241e'],amber:['#fff397','#ffa716']
  }[color];
  const base=shape.split(' fill=')[0];
  return `<g class="spia-accesa">${base} fill="${rim}" stroke="${rim}" stroke-width="${size*3}" opacity=".18"/>${base} fill="${core}" stroke="${rim}" stroke-width="${size}"/></g>`;
}

function lamps(svg,id) {
  let slot=0;
  const red=['#c1292f','#733731'];
  const green=['#50884c','#32824c','#426738','#304331','#3e5a36','#3b5f38','#21392a'];
  return svg.replace(/<(?:rect|path|circle) [^>]+\/>/g,shape=>{
    const fill=shape.match(/ fill="([^"]+)"/)?.[1];
    if (fill==='#eb973a') return light(shape,'amber');
    if (red.includes(fill)) return light(shape,'red');
    if (green.includes(fill)) return light(shape);
    if (fill==='#343831') return light(shape,id==='Amiga_1000'?'red':'green');
    // Le spie sono tracciati in prospettiva sulla console e rettangoli nel dettaglio isolato.
    const indicator=shape.match(/data-lamp="(green|amber)"/)?.[1];
    if (id==='Amiga_CD32' && indicator) return light(shape,indicator);
    if (shape.includes('x="150" y="15" width="51"') && id==='Amiga_CD32') return light(shape);
    if (shape.includes('x="150" y="45" width="51"') && id==='Amiga_CD32') return light(shape,'amber');
    if (id==='Commodore_CDTV' && fill==='#bc9944') return light(shape,'amber',1);
    if (id==='Amiga_3000_T' && shape.includes('width="352" height="78"')) {
      return shape+light('<rect x="131" y="57" width="31" height="5" rx="1" fill="none"/>');
    }
    if (id==='Amiga_4000_T' && shape.includes('width="187" height="721"')) {
      return shape+light('<rect x="75" y="32" width="12" height="7" rx="2" fill="none"/>');
    }
    if (id==='Atari_ST_Book' && fill==='#929da0' && slot++===0) return light(shape);
    if (fill?.endsWith('lamp)')) {
      if (/M52 902|M81 115/.test(shape)) return light(shape,'green',3);
      if (/M0 10L10|M0 26L26/.test(shape) && slot++===0) return light(shape,id==='Atari_ST_520ST'?'red':'green',4);
      if (id.startsWith('Atari_STacy') && slot++===0) return light(shape,'green',3);
    }
    return shape;
  });
}

// Nella vista accesa senza monitor i frontali separati sono inclusi anche nel download.
function withFront(svg,id) {
  const front=read('SVG/More/'+id+'_frontale.svg');
  const box=s=>s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  const [x,y,w,h]=box(svg),[fx,fy,fw,fh]=box(front);
  const total=h+Math.round(.07*w)+fh;
  const body=front.slice(front.indexOf('<defs>'),front.lastIndexOf('</svg>'))
    .replaceAll('id="','id="panel-').replaceAll('url(#','url(#panel-').replaceAll('href="#','href="#panel-');
  return svg.replace(/height="[^"]+"/,'height="'+total+'"')
    .replace(/viewBox="[^"]+"/,`viewBox="${x} ${y} ${w} ${total}"`)
    .replace('</svg>',`<g id="frontale" transform="translate(${x+(fw===1820?350:370)-fx} ${y+total-fh-fy})">${body}</g></svg>`);
}

function insert(svg,id) {
  const p=sceneInfo(id);
  const original=svg;
  let visible=false;
  svg=svg.replace(/<rect [^>]*(?:id="monitor-raster"|fill="url\(#(?:blueLCD|greenLCD|lcd)\)")[^>]*\/>/,glass=>{
    const [x,y,width,height]=['x','y','width','height'].map(key=>Number(glass.match(new RegExp(' '+key+'="([^"]+)"'))[1]));
    const inset=p.monitor?0:10;
    visible=true;
    return glass+`<svg x="${x+inset}" y="${y+inset}" width="${width-2*inset}" height="${height-2*inset}" viewBox="0 0 ${p.w} ${p.h}" preserveAspectRatio="none" aria-label="${p.label}">
${desktop16(id)}
<defs><radialGradient id="os-shade" r=".72"><stop offset=".48" stop-opacity="0"/><stop offset="1" stop-opacity=".22"/></radialGradient></defs>
<rect width="${p.w}" height="${p.h}" fill="url(#os-shade)"/></svg>`;
  });
  svg=lamps(svg,id);
  if(id==='Commodore_CDTV') {
    const {text,defs}=lettering();
    svg=svg.replace(/<g transform="translate\(592 91\)"[^>]*>.*?<\/g>/,()=>{
      const lcd=text('01  01:45',558,70,2.7,'#77f1ff');
      return '<g><defs>'+defs().replaceAll('os-','vfd-')+'</defs>'+lcd.replaceAll('os-','vfd-')+'</g>';
    });
  }
  if(svg===original) return null;
  const description=visible?'Schermo acceso con '+p.label+'.':'Spia di funzionamento accesa.';
  svg=svg.replace('</title>',' · Acceso</title>').replace(/(<\/title>)(?:\s*<desc[^>]*>.*?<\/desc>)?/, '$1<desc id="descrizione">'+description+'</desc>');
  return {svg,visible};
}

export function* retroPowered() {
  const shared=new Set();
  for (const id of Object.keys(stations)) {
    const monitor=monitorViews[id];
    const sources=['SVG/'+id+'.svg'];
    if(monitor) sources.push(monitor.path);
    for(const part of parts) {
      if (part.startsWith(id+'_') && /_(unita|frontale|comandi|console|schermo|spie|lettore|tastiera)\.svg$/.test(part))
        sources.push('SVG/More/'+part);
    }
    if(id.startsWith('Atari_STacy_')) sources.push('SVG/More/Atari_STacy_schermo.svg','SVG/More/Atari_STacy_comandi.svg');
    if(id.startsWith('Atari_Mega_ST_')) sources.push('SVG/More/Atari_Mega_ST_tastiera.svg');
    for(const path of sources) {
      const source=path.replace('Atari_STacy_schermo',id+'_schermo');
      if(shared.has(source)) continue;
      shared.add(source);
      let svg=read(path);
      if(path===sources[0] && /^Atari_(Mega_ST|TT030)/.test(id)) svg=withFront(svg,id);
      const result=insert(svg,id);
      if(!result) continue;
      const base='Accesi/'+source.split('/').pop().slice(0,-4)+'_acceso';
      const view={path:'SVG/'+base+'.svg'};
      if(result.visible) view.label=sceneInfo(id).label;
      if(!path.startsWith('SVG/More/')) {
        view.thumb='gallery/thumbs/'+base+'.webp';
      }
      yield {source,view,svg:result.svg};
    }
  }
}
