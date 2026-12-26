// Le due tavole usano la stessa scala. Allinea i piedi del fianco alla base
// del CRT e lascia la tastiera sotto il frontale, con il mouse alla sua destra.
export function beside(svg, side, unit) {
  const box = s => s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  const [x,y,w,h] = box(svg);
  const [sx,sy,sw,sh] = box(side);
  const frame = svg.match(/data-frame="[^/]+\/([^"]+)"/)?.[1].split(' ').map(Number) || box(svg);
  const start = frame[0]+frame[2]+20;
  // Il dettaglio dell’unità ha un margine simmetrico, esterno alla scocca.
  const unitBox = unit && box(unit);
  const height = unitBox ? unitBox[3]+2*unitBox[1] : sh;
  // Il mini è visto dall’alto nella tavola singola. Nel montaggio compare il frontale.
  const profile = Number(side.match(/data-height="([\d.]+)"/)?.[1]) || height;
  const ratio = profile/sh;
  const station = svg.match(/<g id="computer" transform="translate\([^ ]+ ([^)]+)\)"/);
  const top = station ? Number(station[1]) : height-profile;
  const width = Math.max(w,Math.ceil(start + sw*ratio - x + 10));
  const scale = Number(svg.match(/width="([^"]+)"/)[1])/w;
  const body = side.slice(side.indexOf('<defs>'),side.lastIndexOf('</svg>'))
    .replaceAll('id="','id="lato-').replaceAll('url(#','url(#lato-').replaceAll('href="#','href="#lato-');
  return svg.replace(/width="[^"]+"/,'width="'+Math.round(width*scale)+'"')
    .replace(/viewBox="[^"]+"/,'viewBox="'+[x,y,width,h].join(' ')+'"')
    .replace('</title>',' e vista laterale</title>')
    .replace(/<\/svg>\s*$/, '<g id="fianco" transform="translate('+start+' '+top+') scale('+ratio+') translate('+(-sx)+' '+(-sy)+')">'+body+'</g></svg>\n');
}
