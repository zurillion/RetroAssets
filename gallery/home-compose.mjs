import {readFileSync} from 'node:fs';

function device(file,prefix,w,unitScale) {
  const svg=readFileSync(new URL('../'+file+'.svg',import.meta.url),'utf8');
  const box=svg.match(/viewBox="([^"]+)"/)[1];
  const [x,y,width,height]=box.split(/[ ,]+/).map(Number);
  const scale=unitScale ?? w/width;
  if (unitScale) w=width*scale;
  const body=svg.slice(svg.indexOf('<defs'),svg.lastIndexOf('</svg>'))
    .replaceAll('id="','id="'+prefix+'-').replaceAll('url(#','url(#'+prefix+'-')
    .replaceAll('href="#','href="#'+prefix+'-');
  return {width, h:Math.round(height*scale), title:svg.match(/<title[^>]*>([^<]+)/)?.[1],
    at:top=>`<g transform="translate(${-w/2} ${top}) scale(${scale}) translate(${-x} ${-y})">${body}</g>`};
}

export function homeStation(id,view) {
  const separate=id.startsWith('Commodore_128_D');
  const width=id==="Acorn_Atom"?788:/ZX8|Timex_Sinclair_1/.test(id)?420:/ZX_Spectrum_(48|Issue|Port)|Oric|Timex_Computer_2048/.test(id)?500:
    /CPC|XEGS|128|Apple_IIe|BBC|Atari_1200|QL/.test(id)?944:784;
  const tv=device('gallery/monitors/'+view.display,'crt',/Ferguson|Trinitron|RadioShack/.test(view.display)?800:/Portable|AppleIIc|TIColor/.test(view.display)?560:700);
  const pc=device(separate?'SVG/More/'+id+'_frontale':'SVG/'+id,'pc',width);
  const y=tv.h+(separate?-4:24);
  let body=pc.at(y)+tv.at(0), h=y+pc.h;
  let span=width;
  if(separate) {
    // I due dettagli hanno lo stesso margine e usano le stesse unità di disegno.
    const file='SVG/More/'+id+'_tastiera';
    const kb=device(file,'kb',null,width/pc.width);
    span=Math.max(width,kb.width*width/pc.width);
    body=`<path d="M-422 ${h-16} v22 q0 14 14 14 h80 q12 0 12 12 v32" fill="none" stroke="#847f72" stroke-width="8"/>`+body+kb.at(h+40);
    h+=40+kb.h;
  }
  const w=Math.ceil(Math.max(span,800))+24;
  h+=24;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${2*w}" height="${2*h}" viewBox="${-w/2} -12 ${w} ${h}" role="img" aria-labelledby="titolo">
<title id="titolo">${pc.title || id} con ${view.name}</title>
${body.trimEnd()}
</svg>
`.replace(/[ \t]+$/gm,'');
}
