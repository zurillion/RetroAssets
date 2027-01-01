// Sagome in millimetri, viste dall’alto. Le quote stimate sono indicate in MOUSE.md.
import { systems } from './systems.mjs';
import { stations } from './retro-systems.mjs';

import {home} from './home-systems.mjs';

import {nextLogo} from './next-logo.mjs';

const models = {
  sun5: ['Sun Type 5 · ottico',68,100,'platinum'],
  sun4: ['Sun · ottico rettangolare',70,101,'ivory'],
  granite: ['Silicon Graphics Granite',64,111,'grey'],
  indigo: ['Silicon Graphics Indigo',65,103,'ivory'],
  iris: ['Silicon Graphics Personal IRIS',66,104,'platinum'],
  xvi: ['Sharp Compact XVI',63,97,'black'],
  x68: ['Sharp X68000 · mouse e trackball',73,105,'ivory'],
  decvs: ['Digital VSXXX-AA',88,88,'ivory'],
  hph: ['HP HIL · tre pulsanti',68,104,'ivory'],
  ps2: ['IBM PS/2 Mouse',62,103,'ivory'],
  next: ['NeXT Mouse · due pulsanti',60,86,'black'],
  nextADB: ['NeXT ADB Mouse',68,84,'black'],
  to9: ['Thomson · due pulsanti gialli',60,98,'ivory'],
  to9p: ['Thomson · seconda serie',62,100,'ivory'],
  arc: ['Acorn Archimedes · tre pulsanti',64,101,'sand'],
  rpc: ['Acorn Risc PC · tre pulsanti',65,108,'grey'],
  ball: ['Acorn Trackerball · Domesday',104,178,'sand'],
  lisa: ['Apple Lisa Mouse A9M0050',68,88,'platinum'],
  mighty: ['Apple Mighty Mouse A1152',59,114,'grey'],
  puck: ['Apple USB Mouse M4848 · Blueberry',75,75,'grey'],
  graphite: ['Apple USB Mouse M4848 · Graphite',75,75,'grey'],
  pro: ['Apple Pro Mouse M5769 · nero',59,114,'black'],
  snow: ['Apple Pro Mouse M5769 · bianco',59,114,'grey'],
  beige: ['Apple Macintosh Mouse M0100',62,97,'platinum'],
  platinum: ['Apple Macintosh Mouse M0100 platino',62,97,'platinum'],
  adb: ['Apple Desktop Bus Mouse',53,97,'platinum'],
  adb2: ['Apple Desktop Bus Mouse II M2706',62,106,'platinum'],
  tv: ['Apple Desktop Bus Mouse II nero',62,106,'black'],
  st: ['Atari STM1',62,99,'grey'],
  tt: ['Atari PCM1',62,99,'ivory'],
  tank: ['Commodore Amiga · Tank Mouse',67,108,'ivory'],
  a3000: ['Commodore Amiga 3000 · 313254-01',65,103,'ivory'],
  unix: ['Commodore Amiga 3000UX · 313255-02',65,103,'ivory'],
  amiga: ['Commodore Amiga · 327 124',60,105,'ivory'],
  cdtv: ['Commodore CDTV · CD-1253',60,105,'black']
};
const colors = {
  sand: ['#f5edd6','#ded3b5','#c6b99b','#998868','#655847','#ad9e7e'],
  platinum: ['#faf9f2','#e1dfd5','#d0cec4','#aaa89e','#696960','#c4c1b6'],
  ivory: ['#fffef7','#efede3','#dedbcf','#b8b4a8','#79756b','#bcb7aa'],
  grey: ['#f2f2ef','#d6d6d0','#bebeb9','#94948e','#62635f','#b5b5af'],
  black: ['#68696b','#39393e','#2a2a2f','#161619','#070708','#333337']
};

const fruit = {
  "iMac_G3_Bondi_Blue": [
    "#0086a4",
    "Bondi Blue"
  ],
  "iMac_G3_Tray_Blueberry": [
    "#008fab",
    "Blueberry"
  ],
  "iMac_G3_Tray_Lime": [
    "#69ba38",
    "Lime"
  ],
  "iMac_G3_Tray_Tangerine": [
    "#f2791e",
    "Tangerine"
  ],
  "iMac_G3_Tray_Strawberry": [
    "#df4370",
    "Strawberry"
  ],
  "iMac_G3_Tray_Grape": [
    "#7652a4",
    "Grape"
  ],
  "iMac_G3_Slot_Blueberry": [
    "#008fab",
    "Blueberry"
  ],
  "iMac_G3_Slot_Lime": [
    "#69ba38",
    "Lime"
  ],
  "iMac_G3_Slot_Tangerine": [
    "#f2791e",
    "Tangerine"
  ],
  "iMac_G3_Slot_Strawberry": [
    "#df4370",
    "Strawberry"
  ],
  "iMac_G3_Slot_Grape": [
    "#7652a4",
    "Grape"
  ],
  "iMac_G3_Graphite": [
    "#526472",
    "Graphite"
  ]
};
function mouseName(id) {
  if (/^(iMac_G4_20|iMac_G5_(17|20)|eMac_1420|Mac_mini_)/.test(id)) return 'Apple Mouse · bianco';
  return fruit[id] ? "Apple USB Mouse M4848 · "+fruit[id][1] : models[type(id)][0];
}
// Il connettore ADB delle Apple Keyboard II JIS è arretrato come sulle M0487.
const compactPerforma = new Set([
  "Macintosh_Performa_200",
  "Macintosh_Performa_250",
  "Macintosh_Performa_275",
  "Macintosh_Performa_400",
  "Macintosh_Performa_405",
  "Macintosh_Performa_410",
  "Macintosh_Performa_430",
  "Macintosh_Performa_450",
  "Macintosh_Performa_460",
  "Macintosh_Performa_466",
  "Macintosh_Performa_467",
  "Macintosh_Performa_475",
  "Macintosh_Performa_476",
  "Macintosh_Performa_520",
  "Macintosh_Performa_550",
  "Macintosh_Performa_560",
  "Macintosh_Performa_575",
  "Macintosh_Performa_576",
  "Macintosh_Performa_577",
  "Macintosh_Performa_578",
  "Macintosh_Performa_580CD",
  "Macintosh_Performa_588CD",
  "Macintosh_Performa_600_base",
  "Macintosh_Performa_600",
  "Macintosh_Performa_5210CD",
  "Macintosh_Performa_5220CD",
  "Macintosh_Performa_5270CD",
  "Macintosh_Performa_5280_120",
  "Macintosh_Performa_5320CD",
  "Macintosh_Performa_5410CD",
  "Macintosh_Performa_5430CD",
  "Macintosh_Performa_5440CD",
  "Macintosh_Performa_6210CD",
  "Macintosh_Performa_6260CD",
  "Macintosh_Performa_6310CD",
  "Macintosh_Performa_6410",
]);

function type(id) {
  if (["DEC_VAXstation_2000", "DEC_VAXstation_3100", "DEC_VAXstation_4000_VLC", "DEC_DECstation_3100", "DEC_DECstation_5000_200", "DEC_DECstation_Personal_25", "DEC_AlphaStation_200", "DEC_AlphaStation_255"].includes(id)) return "decvs";
  if (["HP_9000_700_712_60", "HP_9000_700_735", "HP_9000_700_715", "HP_9000_425t", "HP_Visualize_B180L", "HP_Visualize_C360"].includes(id)) return "hph";
  if (["Compaq_Deskpro_386_XL_566", "Compaq_Presario_425", "Compaq_Presario_433", "Compaq_Presario_460", "Compaq_Presario_520CDTV", "Compaq_Presario_850"].includes(id)) return "ps2";
  if (["Sharp_X68000_ACE", "Sharp_X68000_EXPERT", "Sharp_X68000_SUPER", "Sharp_X68000_XVI", "Sharp_X68000_X68030"].includes(id)) return "xvi";
  if (['Sun_3_60','Sun_SPARCstation_1','Sun_SPARCstation_IPC'].includes(id)) return 'sun4';
  if (['Sun_3_50','Sun_3_80','Sun_SPARCstation_1_Plus','Sun_SPARCstation_2','Sun_SPARCstation_IPX'].includes(id)) return 'sun4';
  if (id.startsWith('Sun_')) return 'sun5';
  if (id==='SGI_Indigo'||id==='SGI_Indigo_R4000') return 'indigo';
  if (id==='SGI_Crimson'||id==='SGI_Onyx') return 'iris';
  if (id==='SGI_Personal_IRIS_4D35') return 'iris';
  if (id.startsWith('SGI_')) return 'granite';
  if (id==='Sharp_CompactXVI') return 'xvi';
  if (id==='Sharp_X68000') return 'x68';
  if (id==='Be_BeBox') return 'ps2';
  if (/^IBM_PS2_(Portable_|L40|CL57|N33|N51)/.test(id)) return;
  if (id.startsWith('IBM_PS2_')) return 'ps2';
  if (id.startsWith('Apple_IIGS')) return 'adb';
  if (id.startsWith('NeXT')) return id.startsWith('NeXTstationTurbo')?'nextADB':'next';
  if (id==='Thomson_TO9') return 'to9';
  if (id==='Thomson_TO9plus') return 'to9p';
  if (/^Acorn_(Archimedes|A[3457]|Risc)/.test(id)) return /^Acorn_(Risc|A7)/.test(id)?'rpc':'arc';
  if (id==='BBC_Master_AIV') return 'ball';
  if (systems[id]) {
    if (/^(Lisa_|Macintosh_XL)/.test(id)) return 'lisa';
    if (id.startsWith('iBook_')) return;
    if (fruit[id]) return 'puck';
    if (id.startsWith('iMac_G3_')) return 'pro';
    if (id.startsWith('iMac_G5_iSight_')) return 'mighty';
    if (/^(iMac_G[45]|Mac_mini|eMac)/.test(id)) return 'snow';
    if (/^Macintosh_Performa_(200|400|405|410|430|600(?:_base)?)$/.test(id)) return 'adb';
    if (id.endsWith('G3_Blue_and_White')) return 'puck';
    if (id.endsWith('G4_Graphite')) return 'graphite';
    if (/G4_(Cube|Quicksilver)/.test(id)) return 'pro';
    if (/G4_Mirrored|_G5$/.test(id)) return 'snow';
    if (id.startsWith('PowerBook_DuoDock')) return id.includes('II_') ? 'adb2' : 'adb';
    if (/^(Twentieth|Macintosh_Portable_|PowerBook_)/.test(id)) return;
    if (/_(128K|512K|512Ke_Beige|Plus_Beige)$/.test(id)) return 'beige';
    if (['Macintosh_ED','Macintosh_Plus_ED','Macintosh_512Ke'].includes(id) || id.endsWith('Plus_Platino')) return 'platinum';
    if (['Macintosh_TV','Macintosh_Performa_5400_180','Macintosh_Performa_5420CD','Macintosh_Performa_5440CD','Power_Macintosh_5500_275'].includes(id)) return 'tv';
    if (/^Power_|_Centris|_Performa|_Quadra_630|_LC_(III|475|5|630)|^Apple_Workgroup_Server_(60|80|6150|8150|7250|7350|8550|9650)|_Color_Classic|_Quadra_(800|605|610|650|660AV|840AV)/.test(id)) return 'adb2';
    return 'adb';
  }
  if (!stations[id] || !stations[id][0] || id==='Amiga_CD32') return;
  if (id.startsWith('Atari')) return id==='Atari_TT030' ? 'tt' : 'st';
  if (id==='Commodore_CDTV') return 'cdtv';
  if (id==='Amiga_3000_UX') return 'unix';
  if (id.startsWith('Amiga_3000')) return 'a3000';
  if (/^Amiga_(1200|4000)/.test(id)) return 'amiga';
  return 'tank';
}

export const mice = Object.keys({...systems,...stations,...home}).filter(type);
export function mouseFile(id) {
  const root = ['Amiga_3000_UX','Power_Macintosh_5500_275'].includes(id) ? id : id.replace(/^(Atari_Mega_ST|Atari_ST|Macintosh_SE|Power_Macintosh_5[45]00|Amiga_\d+)_.+$/, '$1');
  return 'SVG/More/'+root+'_mouse.svg';
}

function design(id) {
  const kind=type(id);
  const name=mouseName(id);
  const [,w,h,tone]=models[kind];
  const [light,face,mid,edge,dark,button]=colors[tone];
  const gradient=(key,values,axis='x2="0" y2="1"') =>
    '<linearGradient id="ms-'+key+'" '+axis+'>'+values.map(([at,c])=>'<stop offset="'+at+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
  const defs=gradient('top',[[0,light],[.05,face],[.5,mid],[.76,face],[1,edge]])+
    gradient('side',[[0,edge],[.048,face],[.21,light],[.55,face],[.92,mid],[1,edge]],'x2="1" y2="0"')+
    gradient('key',[[0,light],[.08,face],[.8,mid],[.95,edge],[1,dark]])+
    gradient('cap',[[0,light],[.12,mid],[.85,button],[1,edge]])+
    '<radialGradient id="ms-dome" cx=".35" cy=".35" r=".7"><stop stop-color="'+light+'"/><stop offset=".64" stop-color="'+face+'"/><stop offset=".92" stop-color="'+mid+'"/><stop offset="1" stop-color="'+edge+'"/></radialGradient>';
  const path=(d,fill='none',stroke='none',width=.45)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
  const rect=(x,y,a,b,r,c,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" rx="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width=".45"/>';
  const side='url(#ms-side)',top='url(#ms-top)',key='url(#ms-key)',dome='url(#ms-dome)',cap='url(#ms-cap)';
  function relief(d,x,y,s=1) {
    return '<g transform="translate('+x+' '+y+') scale('+s+')" opacity=".77">'+
      path(d,mid,light,1.3)+path(d,mid,edge,.85)+'</g>';
  }
  const apple='M13 8C12 4 16 1 19 1Q19 7 13 8ZM13 10C8 8 4 8 2 13C-1 19 5 30 9 29Q13 27 17 29C20 30 23 25 24 22C19 20 18 15 23 12Q20 6 13 10Z';
  let shape='';
  if (kind==='decvs') {
    shape=rect(1,1,86,86,43,side,dark)+rect(2,2,84,82,41,dome,edge)+
      path('M11 27Q44 9 77 27L72 43Q44 33 16 43Z',dark,edge)+
      path('M12 27L32 20L34 37L16 42Z',key,dark)+
      path('M33 20Q44 17 55 20L53 37H35Z',key,dark)+
      path('M56 20L76 27L72 42L54 37Z',key,dark);
  } else if (kind==='hph') {
    shape=rect(1,1,66,102,6,side,dark)+rect(2,2,64,98,5,top,edge)+
      rect(5,42,58,56,28,dome,edge)+[4,24,44].map(x=>rect(x,3,19,32,1.8,key,dark)).join('');
  } else if (kind==='ps2') {
    shape=path('M1 3Q31 -2 61 3L57 77Q55 103 31 102Q7 103 5 77Z',side,dark)+
      path('M10 2L27 1V29Q26 37 19 37Q11 36 11 29Z',cap,dark)+
      path('M35 1L52 2L51 29Q51 36 43 37Q36 37 35 29Z',cap,dark)+'<g transform="translate(23 86) scale(0.16666666666666666 0.16666666666666666)" ><path d="M0 0H18v2.8H0ZM21 0H47v2.8H21ZM54 0H69v2.8H54ZM81 0H96v2.8H81ZM0 4H18v2.8H0ZM21 4H51v2.8H21ZM54 4H70.7v2.8H54ZM79.3 4H96v2.8H79.3ZM4 8H14v2.8H4ZM25 8H34v2.8H25ZM42 8H52v2.8H42ZM58 8H72.4v2.8H58ZM77.6 8H92v2.8H77.6ZM4 12H14v2.8H4ZM25 12H49v2.8H25ZM58 12H74.1v2.8H58ZM75.9 12H92v2.8H75.9ZM4 16H14v2.8H4ZM25 16H49v2.8H25ZM58 16H67v2.8H58ZM71 16H79v2.8H71ZM83 16H92v2.8H83ZM4 20H14v2.8H4ZM25 20H34v2.8H25ZM42 20H52v2.8H42ZM58 20H67v2.8H58ZM72 20H78v2.8H72ZM83 20H92v2.8H83ZM0 24H18v2.8H0ZM21 24H51v2.8H21ZM54 24H70v2.8H54ZM73 24H77v2.8H73ZM80 24H96v2.8H80ZM0 28H18v2.8H0ZM21 28H47v2.8H21ZM54 28H70v2.8H54ZM74 28H76v2.8H74ZM80 28H96v2.8H80Z" fill="#a8a298" stroke="none" stroke-width="1"/></g>';
  } else if (kind==='x68') {
    shape=path('M4 3Q36 -1 69 3L72 66A35.5 37 0 0 1 1 66Z',side,dark)+
      rect(4,2,32,26,2,key,dark)+rect(37,2,32,26,2,key,dark)+rect(1,30,71,74,35,dome,edge);
  } else if (kind==='xvi') {
    shape=rect(1,0,61,96,19,side,dark)+rect(2,2,29,30,6,key,dark)+rect(32,2,29,30,6,key,dark)+rect(2,34,59,61,23,dome,edge);
  } else if (kind==='iris') {
    shape=rect(1,1,64,102,4,side,dark)+rect(3,3,60,98,3,top,edge);
    for(let i=0;i<3;i++) shape+=rect(4+i*20,3,18,33,1.7,key,dark);
  } else if (kind==='indigo') {
    shape=rect(1,1,63,101,17,side,edge)+rect(3,3,59,96,16,top,edge);
    for(let i=0;i<3;i++) shape+=rect(4+i*19,3,18.5,35,5,key,dark);
  } else if (kind==='granite') {
    shape=path('M1 22Q1 1 32 1Q63 1 63 22L61 83Q58 110 32 110Q6 110 3 83Z',side,dark)+
      path('M4 45Q32 37 60 45L59 86Q51 108 32 108Q13 108 5 86Z',top,edge)+
      path('M2 42L2 17Q6 5 21 3V40Z',key,dark)+rect(22,2,20,38,3,key,dark)+
      path('M43 40V3Q58 5 62 17V42Z',key,dark);
  } else if (kind==='sun4' || kind==='sun5') {
    if (kind==='sun4') {
      shape=rect(.8,.8,68.4,99.4,6,side,edge)+rect(2,2,66,95,5,top,edge);
      for(let i=0;i<3;i++) shape+=rect(10+i*18,6,14,40,5,key,dark);
    } else {
      shape=path('M1 7Q34 -2 67 7L65 86Q65 100 34 100Q3 100 3 86Z',side,edge);
      for(let i=0;i<3;i++) shape+=rect(8+i*18,9,15,38,5,key,dark);
    }
    const pair='M-1 -17H-14a2.25 2.25 0 0 0 0 4.5H-1M-19 -3.5H-6a2.25 2.25 0 0 0 0-4.5H-19';
    shape+='<g transform="translate('+w/2+' 81) rotate(45) scale(.23)" fill="none" stroke="#494879" stroke-width="3.85">'+
      [0,90,180,270].map(a=>'<path transform="rotate('+a+')" d="'+pair+'"/>').join('')+'</g>';
  } else if (kind==='next') {
    shape=rect(.4,.4,59.2,85.2,5,side,dark)+rect(1.3,1,57.4,83.5,4,top,edge)+
      rect(1,1,28.6,27,2,key,dark)+rect(30.4,1,28.6,27,2,key,dark)+nextLogo(30,64,16);
  } else if (kind==='nextADB') {
    shape=path('M4 35L5 7Q34 -6 63 7L64 35Z',edge,dark)+
      rect(.5,16.5,67,67,33.5,dome,dark)+
      path('M33.5 .8Q18 1 5 7L18 28Q24 23 33.5 23Z',top,dark,.8)+
      path('M34.5 .8Q50 1 63 7L50 28Q44 23 34.5 23Z',top,dark,.8)+nextLogo(34,63,12,'relief');
  } else if (kind==='to9'||kind==='to9p') {
    shape=rect(1,1,w-2,h-2,7,side,edge)+rect(3,3,w-6,h-8,6,top,light);
    if(kind==='to9'){
      shape+=rect(10,9,16,29,2,'#ffb500','#93611b')+rect(32,9,16,29,2,'#ffb500','#93611b')+
        rect(14,68,32,7,1,'#ddb054')+relief('M0 0H19V4H12V13H7V4H0ZM20 0H25V5H34V0H39V13H34V8H25V13H20ZM41 4Q41 0 46 0H56Q61 0 61 4V9Q61 13 56 13H46Q41 13 41 9ZM46 5V8Q46 10 48 10H54Q56 10 56 8V5Q56 3 54 3H48Q46 3 46 5ZM63 0H70L75 8L80 0H87V13H82V4L77 13H73L68 4V13H63ZM108 4H103Q103 3 101 3H95Q93 3 94 5H104Q109 5 109 9Q109 13 104 13H94Q89 13 89 9H94Q94 10 96 10H102Q104 10 104 8H94Q89 8 89 4Q89 0 94 0H103Q108 0 108 4ZM110 4Q110 0 115 0H125Q130 0 130 4V9Q130 13 125 13H115Q110 13 110 9ZM115 5V8Q115 10 117 10H123Q125 10 125 8V5Q125 3 123 3H117Q115 3 115 5ZM132 0H139L147 9V0H152V13H145L137 4V13H132ZM164 2L173 -1L183 2V6L179 5V10L183 9V12L173 15V12L176 11V4L169 2V10L173 12L163 9V5L166 6V3Z',15,70,.16);
    } else {
      shape+=rect(5,1,25,6,1,'#faca31',edge)+rect(31,1,25,6,1,'#faca31',edge)+
        rect(5,7,52,87,26,dome,light)+relief('M0 0H19V4H12V13H7V4H0ZM20 0H25V5H34V0H39V13H34V8H25V13H20ZM41 4Q41 0 46 0H56Q61 0 61 4V9Q61 13 56 13H46Q41 13 41 9ZM46 5V8Q46 10 48 10H54Q56 10 56 8V5Q56 3 54 3H48Q46 3 46 5ZM63 0H70L75 8L80 0H87V13H82V4L77 13H73L68 4V13H63ZM108 4H103Q103 3 101 3H95Q93 3 94 5H104Q109 5 109 9Q109 13 104 13H94Q89 13 89 9H94Q94 10 96 10H102Q104 10 104 8H94Q89 8 89 4Q89 0 94 0H103Q108 0 108 4ZM110 4Q110 0 115 0H125Q130 0 130 4V9Q130 13 125 13H115Q110 13 110 9ZM115 5V8Q115 10 117 10H123Q125 10 125 8V5Q125 3 123 3H117Q115 3 115 5ZM132 0H139L147 9V0H152V13H145L137 4V13H132ZM164 2L173 -1L183 2V6L179 5V10L183 9V12L173 15V12L176 11V4L169 2V10L173 12L163 9V5L166 6V3Z',20,96,.12);
    }
  } else if (kind==='arc'||kind==='rpc') {
    const late=kind==='rpc';
    shape=rect(1,1,w-2,h-2,late?16:5,side,edge)+rect(3,3,w-6,h-9,late?14:3,dome,light)+
      rect(5,5,w-10,late?40:31,3,edge,dark);
    for(let i=0;i<3;i++) shape+=rect(6+i*(w-12)/3,6,(w-12)/3-1,late?38:29,late?4:2,late?key:cap,dark);
    if(late) shape+=path('M6 48Q32 53 59 48','none',edge);
  } else if (kind==='ball') {
    shape=rect(1,1,102,176,8,side,edge)+rect(4,2,96,164,6,top,light)+
      rect(14,12,16,14,7,button,dark)+rect(36,12,32,14,7,button,dark)+rect(74,12,16,14,7,button,dark)+
      rect(24,36,56,56,28,edge,dark)+rect(27,39,50,50,25,'#463e36',dark)+
      rect(36,45,17,13,6,'#665a4d')+rect(40,47,5,4,2,'#aea393')+
      rect(32,101,40,17,1,'#433c35')+rect(35,104,34,2,0,face)+rect(37,111,30,1,0,face);
  } else if (kind==='puck'||kind==='graphite') {
    const color=kind==='puck'?(fruit[id]?.[0] || '#2097a9'):'#495967';
    shape=rect(.4,.4,74.2,74.2,37.1,dome,'#677f82')+
      rect(3,3,69,69,34.5,color,'#fff')+rect(6,6,63,63,31.5,side,'#7b9599')+
      rect(9,9,57,57,28.5,dome,light)+rect(13,13,49,49,24.5,'none','#a9b8bc')+
      path('M7 23Q38 -17 68 23L61 29Q37 20 14 29Z',color,'#f9ffff',.8)+
      path('M17 15Q37 2 58 15','none','#b8dee2',1.3)+rect(27,29,21,21,10.5,cap,light)+
      '<g transform="translate(30 30) scale(.6)">'+path(apple,color)+'</g>'+
      path('M11 49Q32 82 64 54','none','#fff',1.3);
  } else if (kind==='pro'||kind==='snow'||kind==='mighty') {
    const body='M1 43C1 -13 58 -13 58 43V73C58 127 1 127 1 73Z';
    shape=path(body,'#c7cfd4','#757d87',.9)+
      '<g transform="translate(2 2) scale(.93 .957)">'+path(body,dome,'#fff',1.2)+'</g>'+
      path('M5 70C3 23 10 5 31 5Q15 7 11 28Z','#ffffff85')+
      path('M53 69Q51 101 29 109Q54 106 53 69','#fff')+
      '<g transform="translate(22 61) scale(.62)">'+path(apple,kind==='pro'?'#eee':'#9aa3ae')+'</g>';
    if (kind==='mighty') shape+=rect(24,16,11,11,5.5,'#adb5bc','#fff',.8)+
      rect(25,17,9,9,4.5,'#dee1e2','#797f83',.5)+rect(.5,44,2,25,1,'#adb2b8')+rect(56.5,44,2,25,1,'#adb2b8');
  } else if (kind==='lisa') {
    shape=rect(1,1,66,86,6,side,edge)+rect(8,2,57,84,5,dome,light)+
      rect(15,9,43,14,2,dark)+rect(16,10,41,12,1,cap,light)+
      rect(16,68,12,12,1,face,edge)+relief(apple,17,68,.4);
  } else if (kind==='beige'||kind==='platinum') {
    shape=rect(.3,.3,61.4,96.4,4,side,dark)+rect(1,1,60,94,4,top)+
      path('M2 91L10 75H52L60 91Q60 95 56 95H6Q2 95 2 91',edge)+
      path('M60 91L51 75V8L58 2Q61 2 61 6Z',button)+
      rect(9,7,44,69,2.4,face)+rect(11.6,8,38.8,24,2,dark)+rect(12.4,8.5,37.2,22,1.6,cap,edge)+
      rect(12,61,11,12,1.3,mid,edge)+relief(apple,13.3,61.7,.35);
  } else if (kind==='adb') {
    shape=rect(.25,.25,52.5,96.5,3.8,top,dark)+rect(1,1,51,93,3,side)+
      rect(2.7,2,47.6,88,2,top)+rect(6,7,41,26,1.5,dark)+rect(6.6,7.5,39.8,24.6,1,key)+relief(apple,7,74,.38);
  } else if (kind==='st'||kind==='tt') {
    shape=rect(.3,.3,61.4,98.4,4,side,dark)+rect(1.7,1,58.6,96,3,top)+
      path('M2 31H60V91L54 96H8L2 91Z',face)+path('M2 91H60L56 98H6Z',edge)+
      rect(2,1,58,31,2,dark)+rect(2.3,1,28.2,30,2,key)+rect(31.5,1,28.2,30,2,key)+
      relief('M-1 0H1V14H-1ZM-2 0H-4Q-4 9 -9 12V14Q-2 12 -2 0ZM2 0H4Q4 9 9 12V14Q2 12 2 0',31,75,.8);
  } else if (kind==='tank') {
    shape=rect(.3,.3,66.4,107.4,5,side,dark)+rect(1,1,65,105,4,top)+
      path('M2 102L13 79H54L65 102Q65 106 60 106H7Q2 106 2 102',mid)+
      path('M65 102L54 79V8L64 3Q66 3 66 8Z',button)+path('M2 102L13 79V8L3 3Q1 3 1 8Z',light)+
      rect(12,5,43,75,2,face);
    for(const x of [13,37]) shape+=rect(x,8,17,28,2.1,dark)+rect(x+.3,7,16.5,27.5,2,cap,edge);
  } else if (kind==='a3000'||kind==='unix') {
    const n=kind==='unix'?3:2;
    shape=path('M1 7Q1 1 7 1H58Q64 1 64 7V84Q64 102 48 102H17Q1 102 1 84Z',dome,dark)+
      rect(1,2,63,29,3,dark);
    for(let i=0;i<n;i++) shape+=rect(1.3+i*63/n,1,63/n-.7,29,2,cap);
    shape+=relief('M10 1C-3 -1 -3 17 10 15V11C3 13 3 3 10 5ZM11 5H18L14 8H11ZM11 9H14L18 12H11Z',8,78,.7);
  } else if (kind==='adb2'||kind==='tv') {
    shape=path('M1 22Q2 1 31 .5Q60 1 61 22Q63 70 57 86C48 112 14 112 5 86Q-1 70 1 22Z',dome,dark)+
      path('M1 29Q-1 1 31 .5Q63 1 61 29Q31 21 1 29Z',side,dark,.6)+relief(apple,26.5,73,.39);
  } else {
    shape=path('M1 10Q1 .5 30 .5Q59 .5 59 10L59.5 68C60 116 .1 116 .5 68Z',dome,dark)+
      path('M1 29V10Q1 .5 30 .5Q59 .5 59 10V29Q30 26 1 29Z',side,dark,.6)+path('M30 .5V27.5','none',dark,.8);
  }
  const grip=rect(w/2-3,-8,6,9,1,side,edge)+[2,4,6].map(y=>rect(w/2-3.4,-y,6.8,.9,.35,edge)).join('');
  if (kind==='to9'||kind==='to9p') {
    const sleeve=grip.replaceAll(side,'#242327').replaceAll(edge,'#101013');
    return {name,w,h,defs,shape:sleeve+shape,dark:'#18181c',mid:'#393940',edge:'#1e1e25'};
  }
  return {name,w,h,defs,shape:grip+shape,dark,mid,edge};
}

function kindLabel(id) { return type(id)==='ball' ? 'Trackerball' : 'Mouse'; }

export function mouseDetail(id) {
  const {name,w,h,defs,shape,mid,edge}=design(id);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${(w+6)*10}" height="${(h+24)*10}" viewBox="-3 -21 ${w+6} ${h+24}" role="img" aria-labelledby="titolo descrizione">
<title id="titolo">${name}</title><desc id="descrizione">${kindLabel(id)} visto dall’alto con il primo tratto del cavo.</desc>
<defs>${defs}</defs>
<path d="M${w/2} -21v15" stroke="${edge}" stroke-width="3.6"/><path d="M${w/2} -21v15" stroke="${mid}" stroke-width="2.4"/>
${shape}
</svg>
`;
}

// Scala della tavola di partenza, in unità SVG per mm. Le viste Atari con CRT
// riducono insieme la macchina, la tastiera e la periferica.
function scaleOf(id) {
  if (type(id)==='sun5') return 1;
  if (type(id)==='sun4') return 1;
  if (type(id)==='granite') return 1;
  if (type(id)==='indigo') return 1;
  if (type(id)==='iris') return 1;
  if (type(id)==='xvi') return 1;
  if (type(id)==='x68') return 1;
  if (['ps2','hph','decvs'].includes(type(id))) return 1;
  if (systems[id]) return /_(128K|512K|ED|Plus_|SE)/.test(id) ? 500/246 : 2;
  if (id.startsWith('Atari')) {
    if (/Mega_STE|TT030/.test(id)) return 2600/495;
    if (/Mega|ATW/.test(id)) return 2500/470;
    return 2480/470;
  }
  if (/Amiga_1000/.test(id)) return 728/405;
  if (/Amiga_500/.test(id)) return 980/470;
  if (/Amiga_600/.test(id)) return 750/350;
  if (/Amiga_1200/.test(id)) return 980/470;
  return 2;
}

// Mantieni la cornice originale per poter ricomporre le viste senza accumulare margini.
export function withoutMouse(svg) {
  const size=svg.match(/<g id="mouse" data-frame="([^"]+)"/);
  if (!size) return svg;
  const [width,box]=size[1].split('/');
  return svg.replace(/width="[^"]+"/,'width="'+width+'"').replace(/viewBox="[^"]+"/,'viewBox="'+box+'"')
    .replace(/\n<g id="mouse" [\s\S]*?<!-- fine mouse -->\n/,'');
}

export function withMouse(svg,id,right,bottom,monitor=false) {
  const {w,h,defs,shape,mid,edge,dark,name}=design(id);
  const old=svg.match(/viewBox="([^"]+)"/)[1];
  const [x,y,width,height]=old.split(' ').map(Number);
  const nominal=Number(svg.match(/width="([^"]+)"/)[1]);
  const s=scaleOf(id)*(monitor && id.startsWith('Atari') ? .4 : 1);
  const mx=Math.max(right+22*s,x+width+4*s);
  const my=bottom-(h+13)*s;
  const total=Math.ceil(mx+w*s-x+Math.max(8,3*s));
  const n=a=>Math.round(a*100)/100;
  const p=(a,b)=>n((a-mx)/s)+' '+n((b-my)/s);
  const mac=!!systems[id], kind=type(id);
  const integrated=/^NeXT|^Atari_(ST_|Falcon)|^Amiga_(500|600|1200)/.test(id);
  // Il cavo passa dietro l’unità. Le Keyboard II hanno un alloggiamento ADB arretrato.
  let target=right-35*s, ty=my-39*s;
  if (id.startsWith('NeXT')) {
    target=right-12*s; ty=bottom-119*s;
  } else if (id.startsWith('Apple_IIGS')) {
    target=right-62*s; ty=bottom-117*s;
  } else if (kind==='arc'||kind==='rpc') {
    target=right-31*s; ty=bottom-(id==='Acorn_A4'?182:146)*s;
  } else if (kind==='ball') {
    target=right-44*s; ty=bottom-221*s;
  } else if (mac) {
    if (/^(puck|graphite|pro|snow|mighty)$/.test(kind)) {
      target=right-10*s;
      ty=bottom-125*s;
    } else if (compactPerforma.has(id) || /_LC_|_Classic|_II(vx|vi|si)|_TV/.test(id)) {
      target=right-56*s;
      ty=bottom-137*s;
    } else if (/Quadra|Centris|^Apple_Workgroup_Server_(60|80|6150|8150|9150|95)|^Power_Macintosh_(?:[678]100|8115|8200)/.test(id)) {
      target=right-2*s;
      ty=bottom-150*s;
    } else {
      target=right-157*s;
      ty=bottom-(kind==='adb2'||kind==='tv'?159:189)*s;
    }
  } else if (kind==='to9'||kind==='to9p') {
    target=right-110*s; ty=bottom-221*s;
  } else if (kind==='ps2') {
    // All’arrivo il cavo deve scomparire dietro il case, anche con il tower centrato.
    target=monitor && (id==='IBM_PS2_80' || id==='IBM_PS2_60') ? right-10 : right-204;
    ty=bottom-243;
  } else if (id.startsWith('Sun_')) {
    target=right-28; ty=bottom-129;
  } else if (id.startsWith('SGI_')) {
    target=right-20; ty=bottom-126;
  } else if (kind==='x68'||kind==='xvi') {
    // La presa sul frontale segue la torre nelle due composizioni.
    const port=svg.match(/data-mouse-port="([.0-9-]+) ([.0-9-]+)"/);
    if (!port) throw new Error('Presa del mouse mancante · '+id);
    [target,ty]=port.slice(1).map(Number);
  } else if (!integrated) {
    if (id.startsWith('Atari')) {
      target=right-12*s;
      ty=bottom-148*s;
    } else {
      target=right-(monitor?155:110)*s;
      if (id.endsWith('_T')) target=monitor?width-145:291;
      ty=bottom-(id==='Amiga_1000'?(monitor?257:211):233)*s;
    }
  }
  const d=kind==='x68'||kind==='xvi'
    ? 'M'+w/2+' -5 C'+w/2+' -48 '+p(target,ty+48)+' '+p(target,ty)
    : 'M'+w/2+' -5 C'+w/2+' -62 '+p(mx-9*s,ty)+' '+p(target,ty);
  const cable=[ [dark,3.8],[edge,3.3],[mid,2.1] ].map(([color,size])=>
    '<path d="'+d+'" stroke="'+color+'" stroke-width="'+size+'"/>').join('');
  const layer=`<g id="mouse" data-frame="${nominal}/${old}" data-keyboard="${right} ${bottom}" transform="translate(${n(mx)} ${n(my)}) scale(${s.toFixed(5)})" aria-label="${name}"><defs>${defs}</defs><g fill="none">${cable}</g>${shape}</g><!-- fine mouse -->\n`;
  const framed=svg.replace(/width="[^"]+"/,'width="'+Math.round(nominal*total/width)+'"')
    .replace(/viewBox="[^"]+"/,`viewBox="${x} ${y} ${total} ${height}"`);
  // Sulle torri Sharp il cavo entra davanti al computer.
  if (kind==='x68'||kind==='xvi')
    return framed.replace(/<\/svg>\s*$/,end=>'\n'+layer+end);
  return framed.replace(/<\/title>(?:\s*<desc[^>]*>[\s\S]*?<\/desc>)?/,match=>match+'\n'+layer);
}

// L’angolo inferiore destro della tastiera è registrato nella tavola completa.
// Le composizioni con monitor calcolano invece la posizione durante il montaggio.
export function refreshMouse(svg,id) {
  const corner=svg.match(/<g id="mouse" [^>]*data-keyboard="([^"]+)"/);
  if (!corner) throw new Error('Posizione della tastiera mancante · '+id);
  const [right,bottom]=corner[1].split(' ').map(Number);
  return withMouse(withoutMouse(svg),id,right,bottom);
}

export const mouseNames=Object.fromEntries(mice.map(id=>[id,mouseName(id)]));

export const mouseSizes=Object.fromEntries(mice.map(id=>{
  const [name,w,h]=models[type(id)];
  return [id,{w,h,estimated:['decvs','hph'].includes(type(id)) || type(id)==='sun5' || type(id)==='sun4' || type(id)==='granite' || type(id)==='indigo' || type(id)==='iris' || type(id)==='xvi' || type(id)==='x68' || type(id)==='ps2' || type(id)==='nextADB' || name.startsWith('Thomson') || name.startsWith('Acorn') || name.startsWith('Commodore') || name.includes('M5769') || name.includes('A9M0050') || name.includes('A1152') || name==='Apple Mouse · bianco'}];
}));
