import {readFileSync} from 'node:fs';

import { gameSystems } from './console-systems.mjs';
import { withMouse } from './mouse.mjs';

function device(file,prefix,w,unitScale,part) {
  let svg=readFileSync(new URL('../'+file+'.svg',import.meta.url),'utf8');
  // Gli Sharp incorporano nel disegno intero la tastiera già in prospettiva.
  // Il dettaglio separato resta in pianta per leggere le legende.
  if (part) {
    const start=svg.indexOf('<svg id="'+part+'"');
    if (start<0) throw new Error('Elemento mancante · '+file+' / '+part);
    svg=svg.slice(start,svg.indexOf('</svg>',start)+6);
  }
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

// Misure in millimetri. Postazione con tastiera staccata e monitor sopra
// il computer o a lato. I due disegni di dettaglio mantengono la stessa scala.
const desks={
  "Sony_HBF900":[340],
  "Commodore_PC_20_III":[360],
  "Commodore_PC_10_II":[360],
  "Commodore_PC_I":[327],
  'Sun_3_50':[478, false, true],
  'Sun_3_80':[410, false, true],
  'Sun_SPARCstation_1_Plus':[410, false, true],
  'Sun_SPARCstation_2':[410, false, true],
  'Sun_SPARCstation_IPX':[410, false, true],
  'Sun_SPARCclassic':[487, false, true],
  'Sun_SPARCstation_LX':[487, false, true],
  'Sun_SPARCstation_5':[487, false, true],
  'Sun_Ultra_2':[487, false, true],
  'Sun_Ultra_5':[487, false, true],
  'Sun_Ultra_10':[487, true, true],
  'SGI_Indigo_R4000':[480, true, true],
  'SGI_Crimson':[480, true, true],
  'SGI_Octane_Prima':[485, true, true],
  'SGI_Octane_Due':[485, true, true],
  'SGI_O2_Plus':[485, true, true],
  'SGI_Fuel':[485, true, true],
  'SGI_Onyx':[485, true, true],
  'HP_9000_700_712_60':[486, false, true],
  'HP_9000_700_735':[486, false, true],
  'HP_9000_700_715':[486, false, true],
  'HP_9000_425t':[486, false, true],
  'HP_Visualize_B180L':[486, false, true],
  'HP_Visualize_C360':[486, false, true],
  'DEC_VAXstation_2000':[482, false, true],
  'DEC_VAXstation_3100':[482, false, true],
  'DEC_VAXstation_4000_VLC':[482, false, true],
  'DEC_DECstation_3100':[482, false, true],
  'DEC_DECstation_5000_200':[482, false, true],
  'DEC_DECstation_Personal_25':[482, false, true],
  'DEC_AlphaStation_200':[482, false, true],
  'DEC_AlphaStation_255':[482, false, true],
  'Compaq_Deskpro_386_8086':[386],
  'Compaq_Deskpro_386_286':[386],
  'Compaq_Deskpro_386_386s':[420],
  'Compaq_Deskpro_386_386_25':[420],
  'Compaq_Deskpro_386_486_25':[420],
  'Compaq_Deskpro_386_XL_566':[420, false, true],
  'Compaq_Presario_850':[420, true, true],
  'NEC_PC6601SR':[375],
  'NEC_PC8801_PC8801':[375],
  'NEC_PC8801_PC8801FH':[375],
  'NEC_PC9801_PC9801VM':[375],
  'NEC_PC9801_PC9801RA':[375],
  'NEC_PC98DO':[375],
  'NEC_PC9821':[375],
  'Sharp_X1_X1turbo':[390],
  'Fujitsu_FM77_FM77':[375],
  'Fujitsu_FM77_FM77AV':[375],
  'Fujitsu_FM77_FM77AV40':[375],
  'Fujitsu_FMTowns_1989_FMTOWNSIIMX':[367],
  'Fujitsu_FMR50':[375],
  'Sharp_X68000_ACE':[358, true, true],
  'Sharp_X68000_EXPERT':[358, true, true],
  'Sharp_X68000_SUPER':[358, true, true],
  'Sharp_X68000_XVI':[358, true, true],
  'Sharp_X68000_X68030':[358, true, true],
  'Sharp_X1_twin':[390, true],
  'Tandy_1000_A':[365],
  'Tandy_1000_HD':[365],
  'Tandy_1000_SX':[365],
  'Tandy_1000_AX':[365],
  'Tandy_1000_TX':[365],
  'Tandy_1000_SL':[365],
  'Tandy_1000_TL':[365],
  'Tandy_1000_PC_1000':[365],
  'Tandy_1000_SL_2':[365],
  'Tandy_1000_SL_E':[365],
  'Tandy_1000_TL_2':[365],
  'Tandy_1000_TL_3':[365],
  'Tandy_1000_RL':[365],
  'Tandy_1000_RL_HD':[365],
  'Tandy_1000_RLX':[420],
  'Tandy_1000_RLX_HD':[420],
  'Tandy_1000_RSX':[420],
  'Tandy_1000_RSX_HD':[420],
  'Tandy_2000':[365],
  'Tandy_3000':[365],
  'Tandy_Sensation':[420],
  'Olivetti_M24_SP':[335],
  'Olivetti_M19':[335],
  'Olivetti_M280':[340],
  'Olivetti_M250':[340],
  'Olivetti_M290_base':[340],
  'Olivetti_M290_S':[420],
  'Olivetti_M380_C':[420],
  'Olivetti_M380_XP':[420],
  'Olivetti_M300_02':[420],
  'Olivetti_M300_05':[420],
  'Olivetti_PCS_286':[420],
  'Olivetti_PCS_386SX':[420],
  'Olivetti_PCS_86':[420],
  'Olivetti_PCS_11':[420],
  'Olivetti_M4_464S':[420],
  'IBM_5162':[405],
  'IBM_PS2_30_286':[329, false, true],
  'IBM_PS2_35_SX':[329, false, true],
  'IBM_PS2_40SX':[329, false, true],
  'IBM_PS2_50_Z':[329, false, true],
  'IBM_PS2_53':[329, false, true],
  'IBM_PS2_55SX':[329, false, true],
  'IBM_PS2_56_SLC':[329, false, true],
  'IBM_PS2_57_SX':[329, false, true],
  'IBM_PS2_65SX':[329, true, true],
  'IBM_PS2_70_486':[329, false, true],
  'IBM_PS2_76':[425, false, true],
  'IBM_PS2_77':[425, false, true],
  'IBM_PS2_85':[425, true, true],
  'IBM_PS2_90XP':[425, false, true],
  'IBM_PS2_95XP':[425, true, true],
  'IBM_PS2_E':[329, false, true],
  'IBM_PS2_57_Ultimedia':[329, false, true],
  'IBM_PS2_56_486':[329, false, true],
  'IBM_PS2_35_SLC':[329, false, true],
  SGI_O2:[485,true,true], Be_BeBox:[420,true,true], Olivetti_Envision_P75:[562],
  Sun_3_60:[478,false,true], Sun_SPARCstation_1:[410,false,true], Sun_SPARCstation_IPC:[410,false,true],
  Sun_SPARCstation_10:[487,false,true], Sun_SPARCstation_20:[487,false,true], Sun_Ultra_1:[487,false,true],
  SGI_Personal_IRIS_4D35:[480,true,true], SGI_Indigo:[480,true,true],
  SGI_Indy:[414,false,true], SGI_Indigo2:[485,false,true], SGI_Indigo2Impact:[485,false,true],
  Sharp_MZ2500:[350], Sharp_X1:[390], Sharp_X68000:[358,true,true], Sharp_CompactXVI:[358,true,true],
  IBM_PS2_30:[329,false,true], IBM_PS2_50:[329,false,true], IBM_PS2_80:[425,true,true],
  IBM_PS2_60:[329,true,true], IBM_PS2_70:[329,false,true],
  IBM_5150:[380], IBM_5160:[386], IBM_5170:[405], IBM_PCjr_4860:[340],
  NEC_PC8801mkIISR:[345], NEC_PC9801:[345], Fujitsu_FMTowns_1989:[367,true],
  Compaq_Deskpro_386:[376], Tandy_1000:[365], Amstrad_PC1512DD:[368],
  Gradiente_Expert_XP800:[350],
  Sinclair_PC500:[358], Sinclair_APC386SX:[364],
  Amstrad_PC1512DD_SD:[368],
  Amstrad_PC1512DD_HD10:[368],
  Amstrad_PC1512DD_HD20:[368],
  Amstrad_PC1640_SD:[368],
  Amstrad_PC1640_DD:[368],
  Amstrad_PC1640_HD20:[368],
  Amstrad_PC1640_HD30:[368],
  Amstrad_MegaPC:[332], Amstrad_PC4386SX:[240],
  Amstrad_PC1000_1286:[337],
  Amstrad_PC1000_1386:[337],
  Amstrad_PC2000_2086S:[337],
  Amstrad_PC2000_2086HD:[337],
  Amstrad_PC2000_2286:[337],
  Amstrad_PC2000_2386:[337],
  Amstrad_PC3000_3086:[337],
  Amstrad_PC3000_3286:[337],
  Amstrad_PC3000_3386SX:[337],
  Amstrad_PC5000_5086:[329],
  Amstrad_PC5000_5286:[329],
  Amstrad_PC6486SX:[339],
  Amstrad_PC7000_7286:[324],
  Amstrad_PC7000_7386SX:[324],
  Amstrad_PC7000_7486SLC:[324],
  Amstrad_PC8486:[329],
  Amstrad_PC9000_9486:[339],
  Amstrad_PC9000_9486i:[620],
  Amstrad_PC9000_9555i:[339],
  Philips_YES:[354],
  Philips_NMS8250:[372], Philips_NMS8250_8255:[372],
  Philips_NMS8280_Philips:[372], Philips_NMS8280_Phonola:[372], Philips_NMS8280_Singolo:[372],
  Philips_NMS9100_XT_9105:[372], Philips_NMS9100_XT_9110:[372], Philips_NMS9100_XT_9111:[372],
  Philips_NMS9100_AT_9120:[372], Philips_NMS9100_AT_9126:[372],
  Olivetti_M24:[335], Olivetti_M240:[340],
};
// Tratto di cavo visibile tra la scocca e il bordo posteriore della tastiera.
// Per il PCjr scegliamo il collegamento a infrarossi.
function keyboardCable(id,h,kw,cw,offset) {
  if (id==='Olivetti_M240') {
    const coils=Array.from({length:13},(_,i)=>
      '<ellipse cx="'+(9+i*3.4)+'" cy="-12" rx="4" ry="7" stroke="#78756c" stroke-width="2.8" fill="none"/>'+
      '<path d="M'+(6+i*3.4)+' -9q0 -13 6 -8" fill="none" stroke="#d8d6ca" stroke-width="1.9"/>').join('');
    return '<g transform="translate('+kw*.24+' '+(h+17)+')"><path d="M0 4V-10L10 -14H55V-32" fill="none" stroke="#655f56" stroke-width="4"/>'+coils+'</g>';
  }
  if(id==='Olivetti_Envision_P75') return '';
  if(id==='IBM_PCjr_4860') return '';
  if(id==='IBM_5150' || id==='IBM_5160') {
    // Solo il tratto di spirale visibile dietro il lato sinistro della Model F.
    const turns=Array.from({length:10},(_,i)=>
      '<ellipse cx="'+(i*1.1)+'" cy="'+(i*2.7)+'" rx="8.2" ry="3.6" fill="none" stroke="#181716" stroke-width="2.9"/>'+
      '<path d="M'+(i*1.1-7)+' '+(i*2.7-1.6)+'q3 -2 9 -1.5" fill="none" stroke="#8f8e89" stroke-width=".66"/>').join('');
    return '<g id="spirale-'+id.slice(4)+'" transform="translate(-173 '+(h-5)+')">'+turns+'</g>';
  }
  if (id==='NEC_PC9801' || id==='NEC_PC8801mkIISR' || id==='Fujitsu_FMTowns_1989') {
    const [x,y,end,base,glint] = id==='NEC_PC9801'
      ? [177,h-24,126,'#19191e','#48474c']
      : id==='NEC_PC8801mkIISR'
        ? [87.75,h-23,159,'#6e6a62','#dcdad1']
        : [offset+17,h-29,109,'#171720','#55565e'];
    const d='M'+x+' '+y+' C'+x+' '+(h+29)+' '+end+' '+(h-10)+' '+end+' '+(h+16);
    return '<g fill="none" id="cavo-tastiera"><path d="'+d+'" stroke="'+base+'" stroke-width="4"/>'+
      '<path d="'+d+'" stroke="'+glint+'" stroke-width="2.2"/>'+
      '<circle cx="'+x+'" cy="'+y+'" r="3" fill="'+base+'"/></g>';
  }
  if (id==='Sharp_MZ2500') {
    // Connettore accanto alla presa mouse, sul frontale del Model 30.
    const d='M119 '+(h-4)+'c0 11 51 3 51 23';
    return '<g fill="none" id="cavo-tastiera"><path d="'+d+'" stroke="#80786e" stroke-width="4"/>'+
      '<path d="'+d+'" stroke="#dcd5c7" stroke-width="2.52"/></g>';
  }
  if (id==='Sharp_X1_twin') {
    // Connettore KEYBOARD del CZ-830C, sotto le due prese joystick.
    const x=offset+50.5,y=h-42.5;
    const d='M'+x+' '+y+'v15q0 34 -35 34H-82q-18 0 -18 13';
    const spiral=Array.from({length:65},(_,i)=>
      '<ellipse cx="'+(172-i*3.86)+'" cy="'+(h+6.5)+'" rx="2.64" ry="5.05" fill="#26262d" stroke="#101016" stroke-width=".34"/>'+
      '<path d="M'+(170.5-i*3.86)+' '+(h+7)+'q.15 -4 1.8 -4" fill="none" stroke="#59595f" stroke-width=".84"/>').join('');
    return '<g id="cavo-tastiera"><path d="'+d+'" fill="none" stroke="#15151a" stroke-width="4"/>'+
      '<path d="'+d+'" fill="none" stroke="#48484e" stroke-width="1.6"/>'+spiral+
      '<rect x="'+(x-4.6)+'" y="'+(y-3.8)+'" width="9.2" height="11.4" rx="2.4" fill="#28282e" stroke="#111116"/>'+
      '<rect x="-102.6" y="'+(h+12.3)+'" width="5.2" height="5" rx=".8" fill="#28282e"/></g>';
  }
  if (id.startsWith('Sharp_')) {
    const light=id==='Sharp_X68000';
    const x=id==='Sharp_X1'?-171.5:offset+(light?18.5:id.startsWith('Sharp_X68000_')?19.5:-1);
    const y=h-(id==='Sharp_X1'?12:light?21:20);
    const d='M'+x+' '+y+' C'+x+' '+(h+24)+' -99 '+(h-10)+' -99 '+(h+20);
    return '<g fill="none" id="cavo-tastiera"><path d="'+d+'" stroke="'+(light?'#908f86':'#242429')+'" stroke-width="3.3"/>'+
      '<path d="'+d+'" stroke="'+(light?'#eeeae1':'#73727a')+'" stroke-width="1.25"/></g>';
  }
  if (id==='Sony_HBF900') {
    // Dalla presa circolare anteriore alla KBD-13, nelle coordinate del frontale e della tastiera.
    const y=h-19.5, d='M157 '+y+'c0 20 -11.5 16 -11.5 39';
    return '<g fill="none" id="cavo-tastiera"><path d="'+d+'" stroke="#19191e" stroke-width="3.8"/>'+
      '<path d="'+d+'" stroke="#4e4e53" stroke-width="1.4"/>'+
      '<circle cx="157" cy="'+y+'" r="6.7" fill="#23232a" stroke="#44444a"/></g>';
  }
  const dark=/^(SGI_|Philips_|Gradiente_)/.test(id);
  const x=offset ? Math.min(kw*.3,offset-18) : -kw*.26;
  const end=offset || -cw*.17;
  const d='M'+x+' '+(h+25)+' C'+x+' '+(h-5)+' '+end+' '+(h+24)+' '+end+' '+(h-7);
  return '<g fill="none" id="cavo-tastiera"><path d="'+d+'" stroke="'+(dark?'#25262c':'#716e64')+'" stroke-width="4"/>'+
    '<path d="'+d+'" stroke="'+(dark?'#55565a':'#d7d2c4')+'" stroke-width="2.5"/></g>';
}
function desktopStation(id,view) {
  const [width,side=false,mouse=false]=desks[id];
  const pc=device('SVG/More/'+id+'_frontale','pc',null,1);
  const kb=['Sharp_X68000','Sharp_X1','Sharp_X1_twin','Sharp_CompactXVI','Sharp_MZ2500'].includes(id)
    ? device('SVG/'+id,'kb',null,1,'tastiera-inclinata')
    : device('SVG/More/'+id+'_tastiera','kb',null,1);
  const tv=device('gallery/monitors/'+view.display,'crt',width);
  if(id==='Olivetti_Envision_P75'){
    const remote=device('SVG/More/'+id+'_telecomando','ir',null,1);
    const y=tv.h+pc.h, bottom=y+remote.h+31;
    const body=tv.at(0)+pc.at(tv.h-2)+kb.at(y+24)+
      '<g transform="translate(222 0)">'+remote.at(y+14)+'</g>';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="1148" height="'+2*bottom+'" viewBox="-287 0 574 '+bottom+'"><title>Envision P75 con televisore e telecomando TV</title>'+body+'</svg>\n';
  }
  const span=side?width+18+pc.width:Math.max(width,pc.width);
  // Nella vista multimediale la base dei due diffusori coincide con il piano del PC.
  const h=side?Math.max(tv.h,pc.h):view.display==='Multimedia9'?tv.h:tv.h+pc.h-3;
  const bottom=h+kb.h+20;
  const half=Math.ceil(Math.max(span,kb.width)/2)+6;
  const offset=side?(pc.width+18)/2:0;
  const wire=id==='NEC_PC6601SR'?'':keyboardCable(id,h,kb.width-4,pc.width-4,side?(width+18)/2:0);
  const twinTower=id.startsWith('Sharp_X68000_');
  const frontPort=id==='Sony_HBF900' || twinTower || ['Sharp_X68000','Sharp_X1','Sharp_X1_twin','Sharp_CompactXVI','Sharp_MZ2500'].includes(id) || ['NEC_PC9801','NEC_PC8801mkIISR','Fujitsu_FMTowns_1989'].includes(id);
  let body=frontPort?'':wire;
  body+='<g transform="translate('+(-offset)+' 0)">'+tv.at(side?h-tv.h:0)+'</g>';
  body+='<g transform="translate('+(side?(width+18)/2:0)+' 0)">'+pc.at(h-pc.h)+'</g>'+(frontPort?wire:'')+kb.at(h+15);
  if (frontPort && mouse) {
    const compact=id==='Sharp_CompactXVI';
    const port=(width+18)/2+(twinTower?56.5:compact?28:51.5);
    body+='<g data-mouse-port="'+port+' '+(h-(twinTower?19:compact?24.6:21.6))+'"/>';
  }
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+4*half+'" height="'+2*bottom+'" viewBox="'+(-half)+' 0 '+2*half+' '+bottom+'" role="img"><title>'+pc.title+' con '+tv.title+'</title>'+body+'</svg>\n';
  return mouse?withMouse(svg,id,kb.width/2,bottom-5,true):svg;
}

export function homeStation(id,view) {
  if (id==='Olivetti_M28') {
    // Composizione centrata sulla base. Il piedistallo poggia sul coperchio
    // visibile dietro al frontale. La spirale passa a destra della macchina.
    const crt=device('gallery/monitors/'+view.display,'crt',null,1);
    const pc=device('SVG/More/'+id+'_frontale','pc',null,1);
    const cord=device('SVG/'+id,'cavo',null,1,'spirale');
    // La ANK 2886 in pianta porta una seconda proiezione sui soli profili
    // e gruppi di tasti. Le serigrafie restano solidali con i copritasti.
    const keyboard=device('SVG/More/'+id+'_tastiera','kb',null,1).at(560)
      .replace(/ (d|transform)="[^"]+" data-projection="([^"]+)"/g,' $1="$2"');
    const lid='<g id="coperchio"><defs><linearGradient id="lacca" x2="0" y2="1">'+
      '<stop stop-color="#aca491"/><stop offset=".68" stop-color="#dfd8c8"/><stop offset="1" stop-color="#eae4d7"/></linearGradient></defs>'+
      '<path id="piano" d="M-148 270L-195 402L195 402L148 270Z" fill="url(#lacca)" stroke="#908773" stroke-width=".48"/>'+
      '<path d="M-190 388H190L195 402H-195Z" fill="#e1d8bd" stroke="#95896c" stroke-width=".4"/>'+
      '<path d="M-190 389H190" stroke="#fffbea" stroke-width=".58"/></g>';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="1824" height="2280" viewBox="-304 -1 608 760" role="img">'+
      '<title>Olivetti M28 con DSM 2812 e tastiera ANK 2886</title>'+lid+crt.at(0)+
      '<g transform="translate(0 402) scale(1 .8)">'+pc.at(-2)+'</g>'+
      '<clipPath id="passaggio"><path d="M192 420H245V580H80V529H192Z"/></clipPath>'+
      '<g clip-path="url(#passaggio)"><g transform="translate(165 0)">'+cord.at(444)+'</g></g>'+keyboard+'</svg>\n';
  }
  if (id==='Olivetti_M20' || id==='Olivetti_M20_BC') {
    // La base e il CRT dell’M20 condividono la proiezione e l’origine verticale.
    const tv=device('gallery/monitors/'+view.display,'crt',null,1);
    const pc=device('SVG/'+id,'pc',null,1);
    return '<svg xmlns="http://www.w3.org/2000/svg" width="1824" height="2348" viewBox="-228 -344 456 587" role="img"><title>Olivetti M20 con monitor</title>'+pc.at(-118)+tv.at(-344)+'</svg>\n';
  }
  if (id==='Coleco_ADAM') {
    // Solo il frontale della console sotto il CRT. La stampante è di fianco.
    const tv=device('gallery/monitors/'+view.display,'crt',391);
    const part=(name,key)=>device('SVG/More/Coleco_ADAM_'+name,key,null,1);
    const pc=part('frontale','pc'), kb=part('tastiera','kb'), pad=part('joystick','pad'), print=part('stampante','paper');
    const y=tv.h+pc.h+48;
    const cable='<path d="M225 '+(y-81)+'Q276 '+(y-81)+' 293 '+(y-133)+'M-170 '+(y-53)+'q-62 0 -62 35v38q0 26 15 26M208 '+(y-70)+'q33 0 33 46v42q0 32 -20 32" stroke="#afa89a" fill="none" stroke-width="4"/>';
    const body=cable+pc.at(tv.h-2)+tv.at(0)+'<g transform="translate(-37 0)">'+kb.at(y)+'</g>'+
      '<g transform="translate(184 0)">'+pad.at(y-15)+'</g><g transform="translate(492 0)">'+print.at(y-338)+'</g>';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="'+2*(y+189)+'" viewBox="-249 -5 960 '+(y+189)+'"><title>Coleco ADAM con televisore e SmartWriter</title>'+body+'</svg>\n';
  }
  if(desks[id]) return desktopStation(id,view);
  if (id.startsWith('Apple_IIGS')) {
    // Corpo da 284 mm, tastiera e unità esterna in scala 2 unità/mm.
    const tv=device('gallery/monitors/'+view.display,'crt',564);
    const pc=device('SVG/More/'+id+'_frontale','pc',null,1);
    const fd=device('SVG/More/'+id+'_lettore','fd',null,1);
    const kb=device('SVG/More/'+id+'_tastiera','kb',null,1);
    const wire='<path d="M-277 702Q-415 704 -415 816Q-415 888 -366 888" fill="none" stroke="#afa899" stroke-width="7"/>';
    const body=wire+pc.at(522)+tv.at(0)+'<g transform="translate(422 0)">'+fd.at(668)+'</g>'+kb.at(796);
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1980" height="2172" viewBox="-434 -8 990 1086" role="img"><title>'+pc.title.split(' · ')[0]+', AppleColor RGB Monitor e Apple 3.5 Drive</title>'+body+'</svg>\n';
    return withMouse(svg,id,380,1062,true);
  }
  if (id.startsWith('Apple_III')) {
    const tv=device('gallery/monitors/'+view.display,'crt',770);
    const pc=device('SVG/'+id,'pc',904);
    const height=tv.h+pc.h-84;
    return '<svg xmlns="http://www.w3.org/2000/svg" width="1808" height="'+2*height+'" viewBox="-452 -6 904 '+height+'" role="img"><title>'+pc.title+' con Monitor III</title>'+pc.at(tv.h-96)+tv.at(0)+'</svg>\n';
  }
  if (id==='Apple_1' || id.startsWith('Apple_IIPlus')) {
    const kit=id==='Apple_1';
    const crt=device('gallery/monitors/'+view.display,'crt',kit?462:508);
    const pc=device('SVG/'+id,'pc',kit?804:810);
    const extra=device('SVG/More/'+id+(kit?'_tastiera':'_lettore'),kit?'kb':'fd',kit?630:320);
    const y=crt.h+18, h=y+pc.h+(kit?extra.h+16:0)+22;
    const body=kit?crt.at(0)+pc.at(y)+extra.at(y+pc.h+16)
      :'<g transform="translate(-166 0)">'+crt.at(0)+'</g><g transform="translate(266 0)">'+extra.at(crt.h-extra.h)+'</g>'+pc.at(y);
    return '<svg xmlns="http://www.w3.org/2000/svg" width="1760" height="'+2*h+'" viewBox="-440 -10 880 '+h+'" role="img"><title>'+pc.title+' con monitor Sanyo e '+(kit?'tastiera ASCII esterna':'Disk II')+'</title>'+body+'</svg>\n';
  }
  if (id==='TRS-80_Expanded') {
    const crt=device('gallery/monitors/RadioShack','crt',null,1);
    const base=device('SVG/More/'+id+'_frontale','ei',null,1);
    const pc=device('SVG/More/'+id+'_unita','pc',null,.388);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="2380" height="2420" viewBox="-595 -10 1190 1210" role="img" aria-labelledby="titolo">
<title id="titolo">TRS-80 Model I con Expansion Interface, due Mini Disk e Video Display</title>
<path d="M-112 665V810" stroke="#96999d" stroke-width="59"/>
${base.at(crt.h-146)}<g transform="translate(175 0)">${crt.at(0)}</g><g transform="translate(146 0)">${pc.at(766)}</g>
</svg>
`;
  }
  if (id.startsWith('NeXT')) return nextStation(id,view);
  if (id.startsWith("Thomson_TO9")) return armStation(id,view);
  if (/^Acorn_(Archimedes|A[3457]|Risc)/.test(id)) return armStation(id,view);
  if (/^(BBC_Master_|Olivetti_Prodest_PC_128S$)/.test(id)) return acornStation(id,view);
  const separate=id.startsWith('Commodore_128_D');
  const widths={
  "National_FS4500":760,
  "Toshiba_HX10":740,
  "Canon_V20":804,
  "TI-99_4A_Beige":760,
  "TI-99_4":760,
  "Sord_M5_CGL":556,
  "Sord_M5_JP":556,
  "Tatung_Einstein_TC01":852,
  "Camputers_Lynx_48K":790,
  "Exidy_Sorcerer":966,
    "Fujitsu_FM8":980,
    "NEC_PC6001_mkII":730,
    "NEC_PC6001_Originale":686,
    "Tandy_1000_HX":816,
    "Tandy_1000_EX":816,
    "Olivetti_M20_BC":860,
    'Philips_VG-8000_Philips':800, 'Philips_VG-8000_Phonola':800,
    'Philips_VG-8010_Philips':800, 'Philips_VG-8010_Phonola':800, 'Philips_VG-8010_FR':800,
    'Philips_VG-8020_Phonola':800, Philips_NMS8220:800,
    'Philips_VG-8235_Philips':850, 'Philips_VG-8235_Phonola':850,
    Philips_NMS8245_Philips:780, Philips_NMS8245_Phonola:780,
    Sinclair_PC200:942, Amstrad_PC20:942,
    Philips_VG5000_Philips:560, Philips_VG5000_Radiola:560, Philips_VG5000_Schneider:560,
    Elektronika_BK0010:840, Microbee_PC85:734,
    Philips_P2000T:860, Philips_P2000M:860,
    Enterprise_64:786, Enterprise_128:786,
    Olivetti_Prodest_PC1:780,
    Sony_HB75P:810, Yamaha_CX5M:830, Sony_HBF1XD:800, Panasonic_FSA1WX:760, Panasonic_FSA1GT:780,
    Sharp_MZ721:880, Sharp_MZ821:880,
    Sega_SC3000_Nero:706, Sega_SC3000_Bianco:706, Sega_SC3000_Rosso:706,
    Sega_SC3000_HNero:706, Sega_SC3000_HBianco:706, Memotech_MTX512:946, NEC_PC8001:844, Fujitsu_FM7:862,
    Processor_Technology_Sol20:966,
    Apple_II:890,
    Jupiter_Ace:454, Dragon_64:784, Oric_Telestrat:960,
    Commodore_CBM_610:870, Commodore_B128:870,
    Amstrad_CPC_464Plus:824, Amstrad_CPC_6128Plus:824,
    Amstrad_CPC_664:1112, Amstrad_CPC_6128:1020
  };
  const width=gameSystems[id] ? 2*gameSystems[id][2] : widths[id] ?? (id==='TRS-80_MC10'?432:id.startsWith('TRS-80_CoCo')?748:id==="Thomson_MO6"?756:id.startsWith("Thomson_TO8")?910:id.startsWith("Thomson_MO5_")?642:id.startsWith("Thomson_TO7")?1030:id==="Acorn_Elk_Plus3"?1067:id==="Acorn_Atom"?788:/ZX8|Timex_Sinclair_1/.test(id)?420:/ZX_Spectrum_(48|Issue|Port)|Oric|Timex_Computer_2048/.test(id)?500:
    /CPC|XEGS|128|Apple_IIe|BBC|Atari_1200|QL/.test(id)?944:784);
  const tv=device('gallery/monitors/'+view.display,'crt',view.display==='Wide'?1100:view.display==='Soundcolor'?940:/Ferguson|Trinitron|RadioShack/.test(view.display)?800:/Portable|AppleIIc|TIColor/.test(view.display)?560:700);
  const docked=/^Nintendo_Switch(?:OLED|2)?_/.test(id);
  const pc=device(docked?'SVG/More/'+id+'_dock':separate?'SVG/More/'+id+'_frontale':'SVG/'+id,'pc',docked ? width*.72 : width);
  const y=tv.h+(separate?-4:24);
  let body=pc.at(y)+tv.at(0), h=y+pc.h;
  let span=width;
  if (docked) {
    // Il tablet è nella base, i due Joy-Con sono sull’impugnatura.
    const grip=device('SVG/More/'+id+'_gamepad','grip',width*.72);
    const offset=width*.40;
    h=y+Math.max(pc.h,grip.h);
    const beside=(part,x)=>`<g transform="translate(${x} 0)">${part.at(h-part.h)}</g>`;
    // Seconda configurazione dello stesso apparecchio, con i Joy-Con sui binari
    // o sugli attacchi magnetici. Il display nel dock rimane coperto.
    const handheld=device('SVG/'+id,'portatile',width);
    body=tv.at(0)+'<g id="modalita-tv">'+beside(pc,-offset)+beside(grip,offset)+'</g>'+
      '<g id="modalita-portatile" aria-label="Vista separata in modalità portatile">'+
      handheld.at(h+30)+'</g>';
    h+=30+handheld.h;
    span=width*1.52;
  }
  if(separate) {
    // I due dettagli hanno lo stesso margine e usano le stesse unità di disegno.
    const file='SVG/More/'+id+'_tastiera';
    const kb=device(file,'kb',null,width/pc.width);
    span=Math.max(width,kb.width*width/pc.width);
    body=`<path d="M-422 ${h-16} v22 q0 14 14 14 h80 q12 0 12 12 v32" fill="none" stroke="#847f72" stroke-width="8"/>`+body+kb.at(h+40);
    h+=40+kb.h;
  }
  const w=Math.ceil(Math.max(span,view.display==='Wide'?1100:800))+24;
  h+=24;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${2*w}" height="${2*h}" viewBox="${-w/2} -12 ${w} ${h}" role="img" aria-labelledby="titolo">
<title id="titolo">${pc.title || id} con ${view.name}${docked?' e in modalità portatile':''}</title>
${body.trimEnd()}
</svg>
`.replace(/[ \t]+$/gm,'');
}

// Tavole Acorn in unità comuni. L’unità disco del Compact è sotto il monitor.
function acornStation(id,view) {
  const aiv=id==='BBC_Master_AIV';
  const compact=/Compact|Olivetti/.test(id);
  const base='SVG/More/'+id+'_';
  const pc=device(aiv?base+'unita':'SVG/'+id,'pc',null,1);
  const tv=device('gallery/monitors/'+view.display,'crt',id==='Olivetti_Prodest_PC_128S'?900:706);
  const drive=(compact||aiv)&&device(base+'frontale','drive',null,1);
  const laser=aiv&&device(base+'laserdisc','laser',null,1);
  const y=tv.h+(drive?drive.h-9:0);
  const half=pc.width/2+8;
  const left=aiv?half+laser.width+22:half;
  const bottom=y+26+pc.h;
  const body=(laser?'<g transform="translate('+(-half-laser.width/2-14)+' 0)">'+laser.at(y-laser.h)+'</g>':'')+
    (drive?drive.at(tv.h-5):'')+tv.at(0)+pc.at(y+26);
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+(left+half)*2+'" height="'+(bottom+24)*2+'" viewBox="'+[-left,-12,left+half,bottom+24].join(' ')+'" role="img" aria-labelledby="titolo"><title id="titolo">'+pc.title+' con '+view.name+'</title>'+body+'</svg>\n';
  return aiv?withMouse(svg,id,half-8,bottom,true):svg;
}

// Tavole ARM a due unità per millimetro. La tastiera separata conserva l’intero involucro.
function armStation(id,view) {
  const integrated=/^Acorn_A30/.test(id);
  const base='SVG/More/'+id+'_';
  const display=device('gallery/monitors/'+view.display,'crt',view.display==='AKF60'?770:706);
  const unit=device(base+(integrated?'unita':'frontale'),'pc',null,1);
  const kb=integrated?null:device(base+'tastiera','kb',null,1);
  const width=Math.max(unit.width,kb?.width||0)+20;
  const y=display.h+(integrated?23:-5);
  const bottom=y+unit.h;
  const height=bottom+(kb?kb.h+48:0);
  const wire=id.startsWith('Thomson_TO9')?'<path d="M140 '+(bottom-22)+'v42H-438v90h48" fill="none" stroke="#26252a" stroke-width="8"/>':kb?'<path d="M-360 '+(bottom-11)+'q0 26 70 26h140q25 0 25 43" fill="none" stroke="#958e81" stroke-width="7"/>':'';
  const body=wire+unit.at(y)+display.at(0)+(kb?kb.at(bottom+48):'');
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+(width*2)+'" height="'+2*(height+20)+'" viewBox="'+[-width/2,-10,width,height+20].join(' ')+'" role="img" aria-labelledby="titolo"><title id="titolo">'+unit.title+' con '+view.name+'</title>'+body+'</svg>\n';
  return withMouse(svg,id,(kb||unit).width/2,height,true);
}

// Tutti i componenti NeXT hanno la stessa scala di due unità per millimetro.
function nextStation(id,view) {
  const part=(name,prefix)=>device('SVG/More/'+id+'_'+name,prefix,null,1);
  const crt=device('gallery/monitors/'+view.display,'crt',null,1);
  const unit=part('frontale','pc'), kb=part('tastiera','kb');
  if (id==='NeXTcube_Dimension') {
    const color=device('gallery/monitors/NeXTColor','dimension',null,1);
    const y=crt.h;
    const left=-crt.width-unit.width-50;
    const unitAt=left+unit.width/2+12;
    const body='<path d="M-128 811q0 70 56 70T0 956" fill="none" stroke="#19191d" stroke-width="8"/>'+
      '<g id="computer" transform="translate('+unitAt+' '+(y-unit.h)+')">'+unit.at(0)+'</g>'+
      '<g transform="translate('+(-crt.width/2-8)+' 0)">'+crt.at(0)+'</g>'+
      '<g transform="translate('+(color.width/2+8)+' 0)">'+color.at(y-color.h)+'</g>'+kb.at(y+66);
    const w=color.width+36-left, h=y+kb.h+84;
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+(w*2)+'" height="'+(h*2)+'" viewBox="'+left+' -10 '+w+' '+h+'"><title>NeXTcube con NeXTdimension e due monitor MegaPixel</title>'+body+'</svg>';
    return withMouse(svg,id,kb.width/2,h-18,true);
  }
  const slab=id.startsWith('NeXTstation');
  const audio=id.endsWith('Color')?part('soundbox','audio'):null;
  const offset=(x,body)=>`<g transform="translate(${x} 0)">${body}</g>`;
  const bottom=crt.h+(slab?unit.h:0);
  const left=slab?(audio?-crt.width/2-32-audio.width:-kb.width/2):-crt.width/2-38-unit.width;
  const body=`<path d="M-112 ${bottom-42}q0 70 56 70T0 ${bottom+76}" fill="none" stroke="#19191d" stroke-width="8"/>`+
    (audio?offset(left+audio.width/2,audio.at(bottom-audio.h)):'')+
    `<g id="computer" transform="translate(0 ${bottom-unit.h})">`+
    offset(slab?0:left+unit.width/2,unit.at(0))+'</g>'+crt.at(0)+kb.at(bottom+66);
  const width=kb.width/2-left+20, height=bottom+66+kb.h;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width*2}" height="${(height+20)*2}" viewBox="${left-10} -10 ${width} ${height+20}" role="img" aria-labelledby="titolo"><title id="titolo">${unit.title} con ${view.name}</title>${body}</svg>\n`;
  return withMouse(svg,id,kb.width/2,height,true);
}
