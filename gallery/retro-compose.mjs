import { withMouse, withoutMouse } from './mouse.mjs';
import { readFileSync } from 'node:fs';

function piece(path, prefix, scale=1, axis) {
  const svg=withoutMouse(readFileSync(new URL('../'+path+'.svg',import.meta.url),'utf8'));
  const [x,y,w,h]=svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  const title=svg.match(/<title[^>]*>([^<]+)/)[1];
  const body=svg.slice(svg.indexOf('<defs>'),svg.lastIndexOf('</svg>')).trim()
    .replace(/\bid="/g,'id="'+prefix+'-').replaceAll('url(#','url(#'+prefix+'-')
    .replaceAll('href="#','href="#'+prefix+'-');
  // Le piante hanno margini simmetrici. Nei disegni proiettati l'origine
  // è interna alla scena e il cavo può sporgere da un solo lato.
  const width=axis==null ? w+2*x : 2*Math.max(axis-x,x+w-axis);
  const height=axis==null ? h+2*y : h;
  if (!(width>0 && height>0)) throw new Error('Ingombro non valido · '+path);
  const dx=axis==null ? 0 : (width/2-axis)*scale;
  const dy=axis==null ? 0 : -y*scale;
  return {title,w:width*scale,h:height*scale,
    at:(left,top)=>`<g id="${prefix}" transform="translate(${left+dx} ${top+dy}) scale(${scale})">${body}</g>`};
}

function lead(x,y,gap,rise) {
  const path=`M${x+48} ${y-15-rise}v${24+rise}q0 10 -12 10h-24q-12 0 -12 12v${gap-24}`;
  return `<g fill="none" stroke-linecap="round"><path d="${path}" stroke="#716e63" stroke-width="8"/><path d="${path}" stroke="#c6c3b9" stroke-width="5"/><path d="${path}" stroke="#e0ded7" stroke-width="2"/></g>`;
}

// Spirale sul lato sinistro del Mega STE. Stessa tastiera della pianta,
// con il tratto verticale accorciato per raggiungere il fianco della base.
function megaLead(y) {
  const panel=readFileSync(new URL('../SVG/Atari_Mega_STE.svg',import.meta.url),'utf8');
  const wire=panel.match(/<linearGradient id="wire"[\s\S]*?<\/linearGradient>/)[0];
  const coil=panel.match(/id="cavo">([\s\S]*?)<\/g><!-- fine cavo -->/)[1]
    .replaceAll('url(#rail)','url(#tastiera-rail)');
  return '<g id="cavo" transform="translate(0 '+(y+92)+') matrix(.4 0 -.098 .344 0 0) translate(-357 -2080)">'+
    '<defs>'+wire+'</defs>'+coil+'</g>';
}

export function workstation(id,view) {
  const crt=piece('gallery/monitors/'+view.display,'monitor');
  const tower=/_T$|ATW800/.test(id);
  const integrated=/^Amiga_(500|600|1200|CD32)|^Atari_(ST_|Falcon)/.test(id);
  const atari=id.startsWith('Atari');
  const scale=atari ? .4 : id==='Amiga_CD32' ? .69 : 1;
  // La CD32 è proiettata sull'asse della scocca da 1000 unità, senza il cavo.
  const axis=id==='Amiga_CD32' ? 500 : undefined;
  const unit=piece(integrated?'SVG/'+id:'SVG/More/'+id+(tower?'_unita':'_frontale'),'computer',scale,axis);
  const keys=integrated?null:piece('SVG/More/'+id.replace(/^Atari_Mega_ST_.+$/,'Atari_Mega_ST')+'_tastiera','tastiera',scale);
  const width=Math.max(tower?crt.w+42+unit.w:Math.max(crt.w,unit.w),keys?.w||0);
  // Sul Mega STE il CRT poggia fra i solchi, dietro il bordo dei coperchi.
  const mega=id==='Atari_Mega_STE';
  const extraLeft=mega?108:0;
  const base=tower?Math.max(crt.h,unit.h):crt.h+unit.h+(integrated?52:mega?-21:-1);
  const gap=56, bottom=base+(keys?keys.h+gap:0);
  const left=tower?width-unit.w:(width-unit.w)/2;
  const kx=keys?(width-keys.w)/2:0;
  const title=unit.title.split(' · ')[0]+' con '+view.name;
  const cable=mega?megaLead(base+gap):keys?lead(tower?left+30:width/2-48,base,gap,id==='Amiga_1000'?74:0):'';
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${Math.round(2*(width+40+extraLeft))}" height="${Math.round(2*(bottom+40))}" viewBox="${-20-extraLeft} -20 ${width+40+extraLeft} ${bottom+40}" role="img" aria-labelledby="titolo descrizione">
<title id="titolo">${title}</title><desc id="descrizione">Monitor frontale ${tower?'accanto alla torre':integrated?'dietro il computer':'sopra il computer'}, ${id==='Amiga_CD32'?'console e controller':'tastiera'} in primo piano.</desc>
${cable}
${unit.at(left,base-unit.h)}
${crt.at(tower?0:(width-crt.w)/2,tower?base-crt.h:0)}
${keys?keys.at(kx,base+gap):''}
</svg>
`;
  if (id==='Amiga_CD32') return svg;
  return withMouse(svg,id,keys?kx+keys.w:left+unit.w,bottom,true);
}
