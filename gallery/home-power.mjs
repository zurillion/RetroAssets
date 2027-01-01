import {readFileSync,readdirSync} from 'node:fs';
import {monitorViews} from './monitors.mjs';
import {home} from './home-systems.mjs';
import {consoleMode,consoleScreen} from './console-screen.mjs';
import {raster,sceneInfo} from './home-desktop.mjs';

const root=new URL('../',import.meta.url);
const details=readdirSync(new URL('SVG/More/',root)).sort();
const ids=Object.keys(home).sort((a,b)=>b.length-a.length);
const red='#ff3421',green='#62ff5a';

function lamps(svg,id) {
  // Coppie di posizioni meccaniche e spie anche nei particolari e sotto il TV.
  svg=svg.replaceAll('data-power="off"','data-power="off" opacity="0"')
    .replaceAll('data-power="on" opacity="0"','data-power="on"');
  // Conserva i riflessi e lascia a riposo registratori, floppy e Microdrive.
  const light=(fill,color=red,all=false)=>{
    for(const prefix of ['', 'pc-','kb-']){
      const old='fill="'+(fill.startsWith('#')?fill:'url(#'+prefix+fill+')')+'"';
      const lit='fill="'+color+'"';
      svg=all?svg.replaceAll(old,lit):svg.replace(old,lit);
    }
  };
  if (/^Olivetti_(M20|M21|M24|M15|M15Plus|Prodest_PC1)$/.test(id)) {
    light('#611021'); light('#183f32',green);
  }
  if (id==='Olivetti_M28') {
    light('#183f32','#41e9b5');
    svg=svg.replace(/translate\(0 0\) " id="((?:pc-)?bilanciere)"/,'translate(0 26.4) scale(1 -1)" id="$1"');
  }
  if (id==='Olivetti_M240') light('#183f32',green);
  if (home[id]?.startsWith('mx')) { light('#611021'); light('#183f32',green); }
  if (id.startsWith('IBM_')) light('#183f32',green);
  if (id.startsWith('IBM_PS2_')) {
    // Interruttore in alto su I. Sul Model 30 la spia del disco resta a riposo.
    svg=svg.replace(/translate\(0 0\) " id="((?:pc-)?leva-ps2)"/,'translate(0 -10) " id="$1"');
  }
  if (id.startsWith('Sharp_')) { light('#611021');light('#183f32',green); }
  if (id.startsWith('SGI_')) light('#183f32',green);
  if (id.startsWith('Sun_')) light('#183f32',green);
  if (id.startsWith('Enterprise_')) light('#5a1016');
  if (home[id]==='panel') {
    svg=svg
      .replace('<g transform="translate(935 232) " id="leva-22"', '<g transform="translate(935 290) scale(1 -1)" id="leva-22"')
      .replaceAll('fill="url(#latent)"','fill="url(#lit)"')
      .replace('id="alimentazione" transform="scale(1 1)"','id="alimentazione" transform="scale(1 -1)"');
  }
  if(/^Commodore_|^Atari_/.test(id)) light('led',id==='Commodore_64_G'?green:red);
  if(id.startsWith('Commodore_64_C')) light('#963931');
  if(id.startsWith('Commodore_128_D')) light('#8c3530');
  if(id==='Commodore_B128'||id==='Commodore_CBM_610') light('redLens');
  if(id==='Commodore_CBM_8296D') light('#284429','#e4f563');
  if(id==='Commodore_116') light('power');
  if(id==='Commodore_Educator_64_PET') light('#9b2518');
  if(id.startsWith('Amstrad_CPC_')) light('redLens');
  if(id==='Amstrad_CPC_464') light('gemma');
  if(id==='Osborne_Executive') light('#284956','#2fd6ff');
  if(id==='Osborne_Vixen') light('#752523',red);
  if(id==='Apple_II'||id.startsWith('Apple_IIPlus')) light('#f3eddb','#fff995');
  if(id.startsWith('Apple_III')) light('#e4d8b8','#fff998');
  if(id.startsWith('Apple_IIGS')) light('#394e32',green);
  if(id==='Apple_IIe_Platinum') light('#394e32',green);
  else if(id.startsWith('Apple_IIe')) light('spia','#fff995');
  if(id.startsWith('Apple_IIc')) svg=svg.replace('M450 297h5l-6.7 22h-5z" fill="#46423e','M450 297h5l-6.7 22h-5z" fill="'+green);
  if(id==='Atari_800') light('vetro','#fb412e',true);
  if(/^Atari_(65|130|800)XE$/.test(id)) light('#56545a');
  if(id==='Sinclair_QL') svg=svg.replace(/(id="(?:pc-)?alimentazione"[\s\S]*?)fill="url\(#(?:pc-)?guide\)"/,'$1fill="#ffdc39"');
  if(id==='Atari_XEGS') light('#33252a');
  if (/^Acorn_(Archimedes|A[3457]|Risc)/.test(id)) light('#26462d',green,true);
  if (id.startsWith('Thomson_')) { light('#622124'); light('#254835',green); }
  if (id==='Olivetti_Prodest_PC_128') light('#254835',green);
  if (/^(BBC_Master_|Olivetti_Prodest_PC_128S$)/.test(id)) { light('#772223',red,true); light('#772224',red,true); }
  if(id.startsWith('BBC_')) svg=svg.replace(/(id="(?:pc-)?spia-caps"[\s\S]*?)fill="url\(#(?:pc-)?redGlass\)"/,'$1fill="'+red+'"');
  if(id==='Philips_VG-8020') light('led-rosso');
  if(id==='TI-99_4A') light('#c7392b');
  if(id.startsWith('TRS-80_Model_I')||id==='TRS-80_Expanded') light('rubis');
  if(id==='TRS-80_Expanded') svg=svg.replace('fill="#651a1a"','fill="#ff3421"');
  if(id==='TRS-80_4P') light('#bf1b26','#ff3834');
  if(id.startsWith('ZX_Spectrum_Plus')) light('#7a2526');
  return svg.replace(/(id="crt-lamp"[^>]+fill=")(#[a-f0-9]+)/,(_,pre,c)=>pre+(c==='#274928'?green:red));
}

export function* homePowered(){
  for(const id of Object.keys(home)){
    const sources=['SVG/'+id+'.svg'];
    if(monitorViews[id]) sources.push(monitorViews[id].path);
    for(const part of details){
      if(part.endsWith('.svg') && part.startsWith(id+'_') && ids.find(name=>part.startsWith(name+'_'))===id)
        sources.push('SVG/More/'+part);
    }
    for(const source of sources){
      const original=readFileSync(new URL(source,root),'utf8');
      let svg=lamps(original,id);
      const internal=!monitorViews[id];
      const marker=svg.match(/<g id="(?:home|trs)-raster"\/>/)?.[0] ??
        (id==='Acorn_A4'?'<g id="lcd-raster"/>':internal?'<path d="M4 23 Q5 8 15 7':'<g id="crt-raster"/>');
      const visible=svg.includes(marker);
      // Una vista ruotata può avere una matrice diversa, come la WonderSwan in verticale.
      const mode=visible && consoleMode(svg.match(/data-console-mode="([^"]+)"/)?.[1]);
      if(visible) svg=svg.replace(marker,()=>(mode ? consoleScreen(mode.key,internal) : raster(id,internal))+marker);
      if (id==='NeXTcube_Dimension' && visible) {
        const second='<svg x="-306" y="-227.32" width="612" height="454.64" viewBox="0 0 1120 832" aria-label="NeXTdimension · gradazioni RGB">'+
          '<rect width="1120" height="832" fill="#575674"/><rect x="73" y="47" width="975" height="730" fill="#1e1e21"/>'+
          '<rect x="76" y="50" width="969" height="27" fill="#aaa"/><rect x="84" y="86" width="952" height="678" fill="#111"/>'+
          Array.from({length:24},(_,j)=>'<rect x="'+(91+j*39)+'" y="102" width="39" height="500" fill="hsl('+j*15+',70%,54%)"/>'+
          '<rect x="'+(91+j*39)+'" y="619" width="39" height="128" fill="hsl(0,0%,'+Math.round(j*100/23)+'%)"/>').join('')+'</svg>';
        svg=svg.replace('<g id="dimension-raster"/>',second);
      }
      // Il secondo LCD è indipendente dal TV e dall'eventuale schermo principale.
      // Il GamePad contiene già il menu in prospettiva sul piano della cornice.
      let lcd=consoleMode(svg.match(/data-projected-lcd="(\w+)"/)?.[1]);
      svg=svg.replace(/<g data-lcd="(\w+)"\/>/g,(_,key)=>{
        lcd=consoleMode(key);
        if (!lcd) throw new Error('Modalità LCD sconosciuta · '+key);
        return consoleScreen(key,true).replaceAll('id="','id="lcd-')
          .replaceAll('href="#','href="#lcd-').replaceAll('url(#','url(#lcd-');
      });

      if(original===svg) continue;
      const base='Accesi/'+source.split('/').pop().slice(0,-4)+'_acceso';
      const view={path:'SVG/'+base+'.svg'};
      if(visible) view.label=(mode || sceneInfo(id)).label;
      else if(lcd) view.label=lcd.label;
      if(!source.startsWith('SVG/More/')){
        view.thumb='gallery/thumbs/'+base+'.webp';
      }
      yield {source,view,svg:svg.replace(/[ \t]+$/gm,'')};
    }
  }
}
