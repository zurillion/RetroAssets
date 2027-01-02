import { beside } from './side.mjs';
// Verifica offline, in sola lettura. Eseguire su un checkout completo.
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { runInNewContext } from 'node:vm';

import { monitorViews as expectedViews, monitorPaths, compose } from './monitors.mjs';
import { keyboardMeasurements } from './keyboards.mjs';
import { gunzipSync } from 'node:zlib';
import { withoutMouse, mice, mouseSizes as expectedSizes, mouseNames as expectedNames, mouseFile, mouseDetail, refreshMouse } from './mouse.mjs';
import { gameSystems } from './console-systems.mjs';
import { home } from './home-systems.mjs';
import { sceneInfo as homeScene } from './home-desktop.mjs';
import { poweredAssets, powerFiles } from './power.mjs';
import { systems, profile } from './systems.mjs';
import { stations } from './retro-systems.mjs';
import { sceneInfo } from './retro-desktop.mjs';
const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root));
const errors = new Set();
const warnings = [];
function check(ok, message) {
  if (!ok) errors.add(message);
}

function files(dir, ext) {
  return readdirSync(new URL(dir + '/', root), {withFileTypes:true})
    .filter(f => f.isFile() && !f.name.startsWith('.') && f.name.endsWith(ext))
    .map(f => dir + '/' + f.name).sort();
}

function compare(actual, expected, label) {
  const found = new Set(actual);
  const wanted = new Set(expected);
  for (const key of actual) check(wanted.has(key), label + ' inatteso · ' + key);
  for (const key of expected) check(found.has(key), label + ' mancante · ' + key);
  check(found.size === actual.length, label + ' con duplicati');
  if (actual.length === expected.length && actual.every(key => wanted.has(key))) {
    check(actual.every((key,i) => key === expected[i]), label + ' fuori ordine');
  }
}

function version(path) {
  const bytes = read(path);
  check(bytes.length, 'File vuoto · ' + path);
  if (path.endsWith('.svg')) {
    const svg = bytes.toString();
    const ids = new Set();
    for (const [,id] of svg.matchAll(/\sid\s*=\s*["']([^"']+)["']/g)) {
      check(!ids.has(id), path + ' · ID duplicato #' + id);
      ids.add(id);
    }
    for (const [,id] of svg.matchAll(/(?:\bhref\s*=\s*["']|url\(\s*["']?)#([^"'\s)]+)/g)) {
      check(ids.has(id), path + ' · riferimento assente #' + id);
    }
  }
  return createHash('sha256').update(bytes).digest('hex').slice(0,12);
}

// Gli studi delle preserie restano separati dalla cronologia commerciale.
for (const model of ['B500','P500']) {
  const base='Studi/CBM-II/'+model;
  for (const suffix of ['','_acceso','_monitor','_monitor_acceso','_tastiera'])
    version(base+suffix+'.svg');
  const width=model==='P500'?320:640;
  check(read(base+'_monitor_acceso.svg').toString().includes('viewBox="0 0 '+width+' 200"'),
    'Modalità video dello studio · '+model);
}
const svg = files('SVG', '.svg');
check(!readdirSync(root).includes('PNG'), 'I PNG si esportano nella galleria. Conserva gli archivi fuori dal progetto.');
const parts = files('SVG/More', '.svg');
const thumbs = files('gallery/thumbs', '.webp');
const assets = [...svg, ...parts];
const paths = new Set(assets);
const { inventory, additionOrder, numberByAddition, compareModels, previewIds, bareVersions, peripheralItems, keyboardProfiles, mouseSizes, mouseNames, monitorViews, powerViews, assetVersions, models, groups, consoleFamilies, sharedFamilies, partLabels, list } =
  runInNewContext([read('gallery/inventory.js'), read('gallery/models.js'),
    '({inventory, additionOrder, numberByAddition, compareModels, previewIds, bareVersions, peripheralItems, keyboardProfiles, mouseSizes, mouseNames, monitorViews, powerViews, assetVersions, models, groups, consoleFamilies, sharedFamilies, partLabels, list:catalogue(inventory)})'
  ].join('\n'));

check(JSON.stringify(keyboardProfiles) === JSON.stringify(keyboardMeasurements(read('TASTIERE.md').toString())),
  'Misure tastiere da aggiornare');
check(JSON.stringify(mouseSizes) === JSON.stringify(expectedSizes), 'Misure mouse da aggiornare');
const computers = list.flatMap(item=>item.variants || [item]);
// Controlla l'ordine indipendentemente dalla disposizione delle righe di models.js.
const history = JSON.parse(read('gallery/additions.json')).flat();
compare(additionOrder,history,'Registro delle aggiunte');
const knownIds = new Set(computers.map(c=>c.id));
const recent = history.filter(id=>knownIds.has(id));
for (const id of ['SNK_Neo_Geo_Pocket','SNK_Neo_Geo_Pocket_Color','SNK_Neo_Geo_Pocket_Color_Slim'])
  compare(computers.find(c=>c.id===id).views.map(v=>v.key).sort(),['','comandi','schermo'],'Dettagli della singola Neo Geo Pocket · '+id);
const parents = new Map(list.flatMap(card=>(card.variants || [card]).map(v=>[v.id,card.id])));
const sortedIds = cards => cards.slice().reverse().sort((a,b)=>compareModels(a,b,'original')).map(card=>card.id);
compare(sortedIds(numberByAddition(computers)), recent, 'Ordine di aggiunta a varianti separate');
compare(sortedIds(list), [...new Set(recent.map(id=>parents.get(id)))], 'Ordine di aggiunta delle famiglie');
const consoles = list.filter(card=>consoleFamilies.has(card.id));
compare(consoles.flatMap(card=>(card.variants || [card]).map(v=>v.id)).sort(),
  [...Object.keys(gameSystems),'Amiga_CD32','Atari_XEGS','Commodore_CDTV','Amstrad_MegaPC'].sort(), 'Catalogo Console');
compare([...sharedFamilies].sort(), ['Amiga_CD32','Mattel_Aquarius','Atari_XEGS','Commodore_CDTV','Amstrad_MegaPC','Amiga_CD32SX1','Sega_TeraDrive'].sort(), 'Sistemi in entrambi i cataloghi');
for (const id of sharedFamilies)
  check(consoles.some(card=>card.id===id), 'Scheda condivisa assente dalle console · '+id);
const isServerPanel = id => home[id]==='server';
const panelOnly = new Set(['MITS_Altair_8800','IMSAI_8080','Kenbak_1']);
const penComputers = new Set([
  'Apple_Newton_OMP',
  'Apple_Newton_100',
  'Apple_Newton_110',
  'Apple_Newton_Clear',
  'Apple_Newton_120',
  'Apple_Newton_130',
  'Apple_Newton_2000',
  'Apple_Newton_2100',
  'Palm_Pilot_1000',
  'Palm_Pilot_5000',
  'Palm_PalmPilot_Personal',
  'Palm_PalmPilot_Professional',
  'Palm_III_III',
  'Palm_III_IIIx',
  'Palm_III_IIIc',
  'Palm_V_V',
  'Palm_V_Vx',
  'Palm_m100',
  'Palm_m505',
  'Handspring_Visor_Original',
  'Handspring_Visor_DeluxeGraphite',
  'Handspring_Visor_DeluxeBlue',
  'Handspring_Visor_DeluxeIce',
  'Handspring_Visor_DeluxeOrange',
  'Handspring_Visor_DeluxeGreen',
  'Handspring_VisorEdge_Silver',
  'Handspring_VisorEdge_Red',
  'Handspring_VisorEdge_Blue',
  'GRiD_GRiDPad1900',
  'EO_Communicator_440',
  'EO_Communicator_880',
  'Sharp_ExpertPad_7000',
  'Sharp_ExpertPad_7100',
  'Motorola_Marco',
  'Sony_MagicLink_PIC1000',
  'Motorola_Envoy',
  'Compaq_iPAQ_H3650',
  'IBM_ThinkPad_700T',
  // palmari senza tastiera
]);
const hasKeyboard = id => !penComputers.has(id) && id!=='Amstrad_PDA600' && id!=='R2E_Micral_N' && id!=='Amiga_CD32' && !panelOnly.has(id) && !isServerPanel(id) &&
  (!gameSystems[id] || ["Philips_G7000","Mattel_Aquarius","Magnavox_Odyssey2","Philips_G7200","Philips_G7400","Casio_PV2000","VTech_CreatiVision","Sega_TeraDrive_1","Sega_TeraDrive_2","Sega_TeraDrive_3","APF_MP1000_IM"].includes(id));
const keyboards = peripheralItems(computers,'tastiere');
const controllers = peripheralItems(computers,'controller');
// I sei VFD e l'edizione Nintendo a cristalli liquidi hanno comandi diversi.
for (const [game,mode,sticks,buttons] of [
  ['Galaxian','colGal',2,2], ['PacMan','colPac',2,0], ['DonkeyKong','colDk',1,1],
  ['Frogger','colFrog',1,1], ['MsPacMan','colMs',2,0], ['Zaxxon','colZax',1,2],
  ['DonkeyKongJr','colJunior',1,1]
]) {
  const id='Coleco_MiniArcade_'+game;
  for (const source of ['SVG/'+id+'.svg','SVG/More/'+id+'_schermo.svg']) {
    const svg=read(source).toString();
    check(svg.split('data-lcd="'+mode+'"').length===2 && powerViews[source]?.path &&
      svg.includes('data-panel="vfd"')===(mode!=='colJunior'),'Display Coleco · '+source);
  }
  for(const source of ['SVG/'+id+'.svg','SVG/More/'+id+'_comandi.svg']){
    const svg=read(source).toString();
    check(svg.split('data-arcade="stick"').length===sticks+1 && svg.split('data-arcade="key"').length===buttons+1,
      'Plancia Coleco · '+source);
  }
}
// Una sola plancia per i mini cabinati e due postazioni complete per Capcom.
for (const [id,scene,sticks,buttons] of [
  ['SNK_NeoGeoMini','ngMini',1,4],
  ['SegaToys_AstroCityMini_Standard','astroH',1,8],
  ['SegaToys_AstroCityMini_V','astroV',1,8],
  ['Taito_EgretIIMini','egMini',1,9],
  ['KochMedia_CapcomHomeArcade','cha',2,16]
]) {
  const full = read('SVG/'+id+'.svg').toString();
  check(full.split('data-arcade="stick"').length===sticks+1 &&
    full.split('data-arcade="key"').length===buttons+1,'Comandi arcade · '+id);
  check(gameSystems[id][0]===scene && !!monitorViews[id]===(scene==='cha'),'Video arcade · '+id);
  if (scene==='cha') continue;
  for (const source of ['SVG/'+id+'.svg','SVG/More/'+id+'_schermo.svg'])
    check(read(source).toString().split('data-lcd="'+scene+'"').length===2 && powerViews[source]?.path,
      'Display del cabinato · '+source);
}
check(read('SVG/More/Taito_EgretIIMini_verticale.svg').toString().includes('data-lcd="egVert"') &&
  powerViews['SVG/More/Taito_EgretIIMini_verticale.svg']?.path, 'Rotazione dello schermo EGRET II');
for (const [family, members] of [
  ['Sharp_SF1',['Sharp_SF1_14G','Sharp_SF1_21G']],
  ['APF_MP1000',['APF_MP1000_MP','APF_MP1000_IM']]
]) {
  const variants=consoles.find(card=>card.id===family)?.variants || [];
  compare(variants.map(v=>v.id),members,'Configurazioni · '+family);
  for (const {id,views} of variants)
    check(views.slice(1).every(v=>v.path==='SVG/More/'+id+'_'+v.key+'.svg'),'Dettagli della variante · '+id);
}
check(!keyboards.some(c=>c.id==='APF_MP1000_MP') &&
  read('SVG/More/APF_MP1000_IM_tastiera.svg').toString().match(/id="tasto-\d+"/g)?.length===53,
  'APF · tastiera a 53 tasti solo sulla Imagination Machine');
for (const [id,mode] of Object.entries({
  Hitachi_HiSaturnNavi:'sat', Sharp_C1:'fc', NEC_PCKD863G:'pce', Sharp_SF1_14G:'snes', Sharp_SF1_21G:'snes',
  Epoch_GamePocket:'epPocket', Palmtex_SuperMicro:'plm', Bandai_DesignMaster:'manga', Tommo_NeoGeoX:'ngx'
})) {
  for (const source of ['SVG/'+id+'.svg','SVG/More/'+id+'_schermo.svg'])
    check(read(source).toString().split('data-lcd="'+mode+'"').length===2 && powerViews[source]?.path,
      'Schermo integrato e relativa accensione · '+source);
}
compare(keyboards.map(item=>item.id).sort(),computers.filter(c=>hasKeyboard(c.id)).map(c=>c.id).sort(),
  'Catalogo Tastiere');
compare(controllers.filter(c=>c.focusPart.key==='mouse').map(c=>c.id).sort(),mice.slice().sort(),
  'Mouse nel catalogo Controller');
for (const item of keyboards)
  if (!keyboardProfiles[item.id]) warnings.push('Misure da aggiungere a TASTIERE.md · '+item.id);
for (const item of [...keyboards,...controllers])
  check(paths.has(item.focusPart.path) && item.summary, 'Periferica incompleta · '+item.id);
check(controllers.some(c=>c.id==='Amiga_CD32' && c.deviceType==='Gamepad'), 'Gamepad CD32 assente');
check(JSON.stringify(mouseNames) === JSON.stringify(expectedNames), 'Nomi mouse da aggiornare');
// Verifica gli abbinamenti storici anche quando disegno e inventario sono stati rigenerati insieme.
for (const [model,ids] of [
  ['Silicon Graphics Personal IRIS',['SGI_Personal_IRIS_4D35']],
  ['Silicon Graphics Indigo',['SGI_Indigo']],
  ['Silicon Graphics Granite',['SGI_Indigo2','SGI_Indigo2Impact','SGI_Indy','SGI_O2']],
  ['Sun · ottico rettangolare',['Sun_3_60','Sun_SPARCstation_1','Sun_SPARCstation_IPC']],
  ['Sun Type 5 · ottico',['Sun_SPARCstation_10','Sun_SPARCstation_20','Sun_Ultra_1']],
]) {
  for (const id of ids) check(mouseNames[id]===model,'Mouse della workstation · '+id);
}
check(JSON.stringify(monitorViews) === JSON.stringify(expectedViews), 'Abbinamenti monitor da aggiornare');
compare([...files('SVG/Monitor','.svg'),...files('gallery/thumbs/Monitor','.webp')].sort(),
  monitorPaths.slice().sort(), 'Vista con monitor');
const masters = files('gallery/monitors','.svg');
const referenced = new Set(Object.values(expectedViews).map(v=>'gallery/monitors/'+v.display+'.svg'));
compare(masters,[...referenced].sort(),'Master monitor');
for (const path of masters) {
  version(path);
  const design = read(path).toString();
  check(!/\bid=["']os-\d+["']/.test(design),'Glifi dello schermo sulla scocca · '+path);
  check(!/<(?:text|image)\b/.test(design),'Marchio da convertire in tracciati · '+path);
}
for (const [id,view] of Object.entries(expectedViews)) {
  check(read(view.path).toString() === compose(id), 'Composizione da aggiornare · ' + id);
}
const powered = {};
for (const {source,view,svg} of poweredAssets()) {
  powered[source] = view;
  check(read(view.path).toString() === svg,'Vista accesa da aggiornare · '+source);
}
check(JSON.stringify(powerViews) === JSON.stringify(powered),'Viste accese da aggiornare');

// Apple USB. Misuriamo il piede di ogni tasto, più largo della faccia stampata.
// Il piano e la matrice condividono la vista in pianta, anche nelle composizioni.
for (const {id,focusPart} of keyboards) {
  if (!/^(iMac_G[345]_|eMac_|Power_Macintosh_G[345]_|Mac_mini_G4)/.test(id)) continue;
  const detail=read(focusPart.path).toString();
  const model=detail.match(/M2452|M7803|A1048/)?.[0];
  if (!model && !/^iMac_G[45]_/.test(id)) continue;
  const body=detail.split('</defs>').at(-1).split('</svg>')[0].trim();
  const plate=body.match(/<rect id="piano-usb" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/);
  const matrix=body.match(/<g id="matrice-usb" transform="translate\(([\d.]+) ([\d.]+)\) scale\(([\d.]+)\)">/);
  check(model && plate && matrix,'Piano tastiera USB · '+id);
  if (!plate || !matrix) continue;
  const [x,y,w,h]=plate.slice(1).map(Number);
  const [dx,dy,k]=matrix.slice(1).map(Number);
  const keys=body.matchAll(/<g transform="translate\(([\d.]+) ([\d.]+)\) " id="tasto-(\d+)"><rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)"/g);
  const boxes=[];
  for (const match of keys) {
    const [tx,ty,index,a,b,width,height]=match.slice(1).map(Number);
    const l=dx+(tx+a)*k,t=dy+(ty+b)*k,r=l+width*k,bottom=t+height*k;
    check(l>=x+4 && t>=y+4 && r<=x+w-4 && bottom<=y+h-4,'Tasto oltre il bordo · '+id+' · '+index);
    check(!boxes.some(box=>box.l<r && box.r>l && box.t<bottom && box.bottom>t),'Tasti sovrapposti · '+id+' · '+index);
    boxes.push({l,t,r,bottom});
  }
  check(boxes.length===(model==='M2452'?98:108),'Matrice incompleta · '+id);
  for (const file of ['SVG/'+id+'.svg', powered['SVG/'+id+'.svg']?.path])
    check(file && read(file).toString().includes(body),'Tastiera diversa dal dettaglio · '+file);
}
// I quattro collegamenti preesistenti aprono ancora il disegno originale.
for (const family of ['Nintendo_64','Nintendo_GameCube','Nintendo_Game_Boy','Nintendo_GBA']) {
  const card=consoles.find(c=>c.id===family+'_varianti');
  check(card?.cover?.id===family,'Indirizzo storico · '+family);
  for (const variant of card.variants)
    for (const v of variant.views.slice(1))
      check(v.path==='SVG/More/'+variant.id+'_'+v.key+'.svg','Dettaglio Nintendo · '+v.path);
}
for (const [id,[scene,tv]] of Object.entries(gameSystems)) {
  if (!id.startsWith('Nintendo_')) continue;
  const full='SVG/'+id+'.svg',part='SVG/More/'+id+'_';
  const display=expectedViews[id]?.path;
  if (['nx','nx2'].includes(scene)) {
    const lite=id.startsWith('Nintendo_SwitchLite_');
    check(Boolean(display)===!lite && Boolean(tv)===!lite,'Modalità TV · '+id);
    check(powered[full]?.label && powered[part+'schermo.svg']?.label===powered[full].label,'LCD portatile · '+id);
    const portable=read(full).toString();
    check((portable.match(/data-lcd=/g)||[]).length===1 && !portable.includes('id="base-tv"'),'Modalità portatile · '+id);
    check(!computers.find(item=>item.id===id)?.comparison,'Anteprima singola · '+id);
    if (lite) {
      check(!paths.has(part+'dock.svg') && !paths.has(part+'base.svg'),'Lite senza base · '+id);
    } else {
      const dock=read(part+'dock.svg').toString(), empty=read(part+'base.svg').toString();
      const station=read(display).toString();
      const tablet=dock.indexOf('id="tablet-inserito"');
      check(tablet>=0 && tablet<dock.indexOf('id="fronte-base"') && !dock.includes('data-lcd='),'Tablet dietro la base · '+id);
      check(empty.includes('id="base-vuota"') && !empty.includes('tablet-inserito'),'Base vuota · '+id);
      const [inDock,handheld]=station.split('<g id="modalita-portatile"');
      check(powered[part+'dock.svg'] && !inDock.includes('data-lcd=') &&
        inDock.includes('id="pc-base-tv"') && inDock.includes('id="grip-'),'Base e impugnatura · '+id);
      check(handheld?.includes('<g data-lcd="'+scene+'"/>') && station.split('data-lcd=').length===2,
        'Vista portatile sotto la base · '+id);
      const lit=read(powered[display].path).toString().split('<g id="modalita-portatile"');
      check(lit[0].includes('aria-label="'+powered[display].label+'"') &&
        lit[1]?.includes('aria-label="'+powered[full].label+'"'),'TV e portatile accesi · '+id);
    }
  }
  if (scene==='wiiu') {
    // Il menu del GamePad condivide i quattro vertici del vetro anche nella vista col TV.
    const panel=read(part+'schermo.svg').toString().split('</defs>').at(-1).split('</svg>')[0].trim();
    check(panel.includes('data-projected-lcd="wpad"') &&
      [full,display,part+'wiipad.svg'].every(file=>read(file).toString().replaceAll('url(#pc-','url(#').includes(panel)),
      'Piano dello schermo Wii U · '+id);
  }
  if (['nds','dsi','ctr','wiiu','gwleft','gwupper'].includes(scene)) {
    const dual=scene==='wiiu'?display:full;
    const second=part+({wiiu:'wiipad',gwleft:'destro',gwupper:'inferiore'}[scene] || 'touch')+'.svg';
    const screens=read(powered[dual].path).toString();
    check(powered[second]?.label && [dual,second].every(k=>screens.includes('aria-label="'+powered[k].label+'"')) &&
      powered[dual].label!==powered[second].label,'Due schermi indipendenti · '+id);
  }
}

// I Game & Watch hanno le serigrafie tracciate. Il vetro di ogni dettaglio
// deve coincidere con quello della vista completa, anche a console accesa.
const watches = computers.filter(item=>item.id.startsWith('Nintendo_GW'));
const doubleScreens = {gwupper:['superiore','inferiore'], gwleft:['sinistro','destro']};
const historical = watches.filter(item=>item.year<'2000');
check(historical.length===60 && historical.filter(item=>doubleScreens[gameSystems[item.id]?.[0]]).length===15,
  'Game & Watch · 45 modelli classici a un LCD e 15 a due LCD');
for (const {id,name,views} of watches) {
  const full='SVG/'+id+'.svg', part='SVG/More/'+id+'_';
  const scene=gameSystems[id]?.[0], pair=doubleScreens[scene];
  check(/\b[A-Z]{2,3}-\d{2,3}(-S)?$/.test(name),'Sigla Game & Watch · '+id);
  check(views.some(view=>view.key==='comandi') && views.some(view=>view.key==='schermo'),
    'Dettagli della plancia e dello schermo · '+id);
  const original=read(full).toString();
  check(!/<text\b/.test(original),'Serigrafie indipendenti dai font · '+id);
  const together=part+'schermo.svg';
  check(powered[full]?.label && powered[together]?.label===powered[full].label,'Orologio Game & Watch · '+id);
  if (!pair) continue;
  const panels=pair.map(key=>part+key+'.svg');
  check(panels.every(path=>views.some(view=>view.path===path) && powered[path]?.label),
    'Dettagli Multi Screen · '+id);
  for (const file of panels) {
    if (!paths.has(file)) continue;
    const panel=read(file).toString().split('</defs>').at(-1).split('</svg>').slice(0,-1).join('</svg>').trim();
    check([full,together].every(path=>read(path).toString().includes(panel)),
      'Stesso LCD nella coppia e nel dettaglio · '+file);
    if (powered[file]) {
      const label=powered[file].label;
      const lcd=read(powered[file].path).toString();
      check(lcd.includes('aria-label="'+label+'"') && lcd.split('data-projected-lcd=').length===2 &&
        [full,together].every(path=>powered[path] && read(powered[path].path).toString().includes('aria-label="'+label+'"')),
        'LCD separato anche da acceso · '+file);
    }
  }
}


// I loghi Wii sono contorni pieni. Verifica il margine su tutti e quattro
// i lati, sia sul disegno in prospettiva che sul particolare ortogonale.
function checkWiiLogo(file) {
  const svg=read(file).toString();
  function bounds(id) {
    const group=svg.split('<g id="'+id+'">')[1]?.split('</g>')[0] || '';
    const x=[], y=[];
    for (const [,d] of group.matchAll(/<path d="([^"]+)"/g)) {
      for (const [,u,v] of d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)) {
        x.push(Number(u));
        y.push(Number(v));
      }
    }
    check(x.length>0,'Tracciato Wii mancante · '+id+' · '+file);
    return [Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)];
  }
  const [l,t,r,b]=bounds('profilo-rvl'), [x,y,X,Y]=bounds('marchio-wii');
  check(x>l && y>t && X<r && Y<b,'Marchio Wii fuori dalla scocca · '+file);
  if (file.endsWith('_frontale.svg') && b-t>r-l) {
    check(Math.abs((x+X-l-r)/(r-l))<.035 && y>t+.91*(b-t),'Marchio RVL-001 non centrato alla base · '+file);
  }
}
for (const id of Object.keys(gameSystems).filter(id=>id.startsWith('Nintendo_Wii_'))) {
  const part='SVG/More/'+id+'_';
  for (const file of ['SVG/'+id+'.svg',part+'console.svg',part+(id.endsWith('_Mini')?'pannello':'frontale')+'.svg']) {
    checkWiiLogo(file);
    if (powered[file]) checkWiiLogo(powered[file].path);
  }
}

// Le varianti Xbox mantengono il link al modello originale e i suoi dettagli.
const xbox = consoles.find(card=>card.id==='Microsoft_Xbox_varianti');
check(xbox?.cover?.id==='Microsoft_Xbox','Indirizzo storico · Xbox');
for (const game of computers.filter(g=>g.id.startsWith('Microsoft_Xbox'))) {
  const {id,views}=game;
  for (const v of views.slice(1))
    check(v.path==='SVG/More/'+id+'_'+v.key+'.svg','Dettaglio Xbox · '+v.path);
  const [scene,tv]=gameSystems[id];
  check(tv===(scene==='xbox'?'KX14':scene==='rogally'?null:'Wide'),'Display Xbox · '+id);
  const pad=scene==='rogally'?'comandi':'gamepad';
  for (const file of ['SVG/'+id+'.svg','SVG/More/'+id+'_'+pad+'.svg']) {
    const drawing=read(file).toString();
    for (const key of ['analogico-sinistro','analogico-destro','croce-direzione','tasto-a','tasto-b','tasto-x','tasto-y'])
      check(drawing.split('id="'+key+'"').length===2,'Comando Xbox assente o duplicato · '+key+' · '+file);
    if (pad==='comandi' && file.startsWith('SVG/More/'))
      check(drawing.includes('id="impugnature-ally"'),'Scocca dei comandi Ally · '+file);
  }
  if (scene!=='rogally') {
    check(read('SVG/'+id+'.svg').toString().includes('data-projection="pinhole"'),'Prospettiva · '+id);
    check(views.some(v=>v.key==='frontale') && views.some(v=>v.key==='gamepad'),'Frontale e gamepad · '+id);
    check(Boolean(powered['SVG/More/'+id+'_frontale.svg']),'Accensione frontale · '+id);
    if (/Xbox(One|Series)/.test(id))
      check(views.some(v=>v.key==='cdrom')===!/(Digital|SeriesS)/.test(id),'Lettore Xbox · '+id);
  }
}
// I tracciati del pad usano coppie di coordinate assolute, anche nella vista
// inclinata. Includiamo i punti di controllo per verificare lo spazio libero.
function checkTouchpad(file) {
  const svg=read(file).toString();
  function extent(id) {
    const group=svg.split('<g id="'+id+'">')[1]?.split('</g>')[0] || '';
    const x=[];
    for (const [,d] of group.matchAll(/<path d="([^"]+)"/g)) {
      for (const [,v] of d.matchAll(/(-?[\d.]+) -?[\d.]+/g)) x.push(Number(v));
    }
    check(x.length>0,'Tracciato mancante · '+id+' · '+file);
    return [Math.min(...x),Math.max(...x)];
  }
  const [left,right]=extent('superficie-touch');
  const [,share]=extent('menu-sinistro'), [options]=extent('menu-destro');
  check(share<left && right<options,'Comandi sovrapposti al touchpad · '+file);
  check(svg.includes('id="pulsante-ps"'),'Pulsante PS · '+file);
}

// I controller Sega hanno due proiezioni. Versione, comandi e legende restano gli stessi.
for (const {id,views} of computers) {
  if (!/^(Sega_|Victor_Wondermega_|Amstrad_MegaPC$|Fuji_Divers$|Pioneer_LaserActive_Sega$|Analogue_MegaSg$)/.test(id)) continue;
  const detail=views.find(v=>v.key==='gamepad' || v.key==='joystick');
  if (!detail) continue;
  const scene=id==='Amstrad_MegaPC' ? views.find(v=>v.key==='megadrive') : views[0];
  const dreamcast=id.startsWith('Sega_Dreamcast') || id==='Fuji_Divers';
  const joystick=detail.key==='joystick';
  const buttons=joystick ? 0 : dreamcast ? 4 : id.startsWith('Sega_Saturn') ? 6 :
    /^Sega_(SG1000_II|MarkIII|Master_System)/.test(id) ? 2 : id==='Victor_Wondermega_M2' ? 7 : null;
  let previous;
  for (const {path} of [scene,detail]) {
    const svg=read(path).toString();
    const version=svg.match(/id="sg-comando" data-versione="([^"]+)"/)?.[1];
    const count=(svg.match(/class="sg-tasto"/g)||[]).length;
    const legends=(svg.match(/class="sg-segno"/g)||[]).length;
    check(version && svg.includes('id="sg-guscio"') && svg.includes('class="sg-bordo"') &&
      svg.includes(joystick?'id="sg-leva"':'id="sg-croce"'),'Scocca e direzionale Sega · '+path);
    check((buttons===null ? count===3 || count===6 : count===buttons) &&
      (svg.match(/class="sg-calotta"/g)||[]).length===count &&
      legends===(count<=2 ? 0 : Math.min(count,6)),'Pulsanti e lettere del controller · '+path);
    if (previous) check(version===previous.version && count===previous.count,'Variante del controller · '+id);
    previous={version,count};
    if (dreamcast) check(svg.includes('id="sg-analogico"') && svg.includes('id="sg-modulo"') &&
      powered[path]?.path,'Analogico e Visual Memory · '+path);
  }
}

// Conserva i link ai primi due disegni anche nelle schede con varianti.
for (const id of ['Sony_PlayStation','Sony_PlayStation2']) {
  const family=consoles.find(card=>card.id===id+'_varianti');
  check(family?.cover?.id===id && family.variants.some(v=>v.id===id),'Indirizzo storico · '+id);
}
for (const [id,[scene,tv]] of Object.entries(gameSystems)) {
  if (!id.startsWith('Sony_')) continue;
  const game=computers.find(item=>item.id===id);
  for (const view of game?.views.slice(1) || [])
    check(view.path==='SVG/More/'+id+'_'+view.key+'.svg','Dettaglio PlayStation · '+view.path);
  const pad=game?.views.find(v=>v.key==='gamepad');
  if (pad) {
    for (const file of ['SVG/'+id+'.svg',pad.path]) {
      const drawing=read(file).toString();
      check(drawing.includes('id="pad-scocca"') &&
        drawing.includes('<g id="sedi-tasti"><g clip-path="url(#pad-scocca)">'),'Sedi del pad Sony · '+file);
      if (scene==='ps4' || scene==='ps5') checkTouchpad(file);
    }
    if (game.views.some(v=>v.key==='edge')) checkTouchpad('SVG/More/'+id+'_edge.svg');
  }
  if (['ps3','ps4','ps5','vitatv','psclassic'].includes(scene)) {
    check(tv==='Wide','Formato panoramico · '+id);
    const source=expectedViews[id]?.path;
    check(source && read(source).toString().includes('id="crt-raster"'),'Schermo panoramico · '+id);
  }
  if (['xplay','pspgo'].includes(scene)) {
    const path='SVG/More/'+id+'_chiusa.svg';
    check(powered[path]?.label && powered[path].label===powered['SVG/'+id+'.svg']?.label,'Schermo a scorrimento · '+id);
  }
}
for (const id of mice) {
  const file = 'gallery/bare/'+id+'.js';
  check(version(file) === bareVersions[id],'Versione senza mouse · '+id);
  const data = JSON.parse(read(file).toString().slice('registerDrawings('.length,-3));
  for (const source of ['SVG/'+id+'.svg',expectedViews[id]?.path].filter(Boolean)) {
    for (const path of [source,powered[source]?.path].filter(Boolean)) {
      const drawing = gunzipSync(Buffer.from(data[path],'base64')).toString();
      check(!drawing.includes('id="mouse"') && drawing === withoutMouse(read(path).toString()),
        'Disegno senza mouse · '+path);
    }
  }
}
// Il campione delle plastiche è il 512Ke platino, anche per Lisa e XL.
// Confrontiamo i gradienti applicati alle superfici, non i colori dei marchi.
function plastic(svg, key) {
  const pattern = new RegExp('<linearGradient id="'+key+'"[^>]*>(.*?)</linearGradient>');
  return svg.includes('fill="url(#'+key+')"') && svg.match(pattern)?.[1];
}
const sampleMac = read('SVG/Macintosh_512Ke.svg').toString();
const sampleSide = read('SVG/More/Macintosh_512Ke_fianco.svg').toString();
for (const id of ['Macintosh_128K','Macintosh_512Ke','Macintosh_Plus_Beige','Macintosh_Plus_Platino',
                  'Lisa_1','Lisa_2','Lisa_2_5','Lisa_2_10','Macintosh_XL']) {
  const lisa = id.startsWith('Lisa_') || id==='Macintosh_XL';
  const full = read('SVG/'+id+'.svg').toString();
  const part = key => read('SVG/More/'+id+'_'+key+'.svg').toString();
  for (const [component, drawing, key, sample, ref] of [
    ['frontale',part('unita'),lisa?'ivory':'face',sampleMac,'face'],
    ['tastiera',part('tastiera'),lisa?'kcap':'cap',sampleMac,'cap'],
    ['fianco',part('fianco'),'pc',sampleSide,'pc'],
    ['bordo del fianco',part('fianco'),'trim',sampleSide,'trim'],
    ['mouse',part('mouse'),'ms-cap',sampleMac,'ms-cap']
  ]) {
    const stops = plastic(drawing,key);
    check(stops && stops===plastic(sample,ref),'Tinta '+component+' · '+id);
    if (sample===sampleMac) check(stops && stops===plastic(full,key),'Tinta nella vista completa · '+id+' · '+component);
  }
}
for (const path of assets.filter(p=>p.endsWith('_fianco.svg'))) {
  const id = path.slice(9,-11);
  const data = JSON.parse(read('gallery/bare/'+id+'.js').toString().slice('registerDrawings('.length,-3));
  const main = 'SVG/'+id+'.svg';
  const unitPath = 'SVG/More/'+id+'_unita.svg';
  const unit = paths.has(unitPath) && read(unitPath).toString();
  const station = expectedViews[id]?.path;
  for (const source of [main,powered[main]?.path,station,powered[station]?.path].filter(Boolean)) {
    for (const bare of mice.includes(id) ? [true,false] : [false]) {
      const expected = read(source).toString();
      const svg = gunzipSync(Buffer.from(data[(bare?'bare-side:':'side:')+source],'base64')).toString();
      check(svg===beside(bare ? withoutMouse(expected) : expected,read(path).toString(),unit),'Fianco non aggiornato · '+source);
      const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
      check(new Set(ids).size===ids.length && ids.includes('fianco'),'Gruppi del fianco · '+source);
    }
  }
}
const onPaths = powerFiles(powered);
compare([...files('SVG/Accesi','.svg'),...files('gallery/thumbs/Accesi','.webp')].sort(),
  onPaths.slice().sort(), 'Vista accesa');
compare(inventory, assets, 'Percorso in inventory');
compare(previewIds, thumbs.map(p => p.slice('gallery/thumbs/'.length,-5)), 'ID in previewIds');
compare(Object.keys(assetVersions).sort(), [...assets,...monitorPaths,...onPaths,...thumbs].sort(), 'Percorso in assetVersions');
for (const path of [...assets,...monitorPaths,...onPaths,...thumbs]) {
  check(assetVersions[path] === version(path), 'Versione da aggiornare · ' + path);
}
const html = read('index.html').toString();
for (const file of ['inventory.js','models.js','app.js','style.css']) {
  const path = 'gallery/' + file;
  const attr = file.endsWith('.css') ? 'href' : 'src';
  check(html.includes(attr + '="' + path + '?v=' + version(path) + '"'), 'index.html · ' + path);
}

// Il catalogo può ripiegare sulla prima variante o scoprire SVG senza anagrafica.
// Prima di pubblicare, controlliamo invece tutte le voci dichiarate.
for (const card of list) {
  for (const entry of [card, ...(card.variants || [])]) {
    // Queste revisioni sono documentate solo per anno o periodo.
    const yearOnly = [
      "Coleco_MiniArcade_Galaxian", "Coleco_MiniArcade_PacMan", "Coleco_MiniArcade_DonkeyKong", "Coleco_MiniArcade_Frogger", "Coleco_MiniArcade_MsPacMan", "Coleco_MiniArcade_Zaxxon", "Coleco_MiniArcade_DonkeyKongJr",
      "TecToy_Super_Compact", "Zanussi_PlayOTronic", "APF_MP1000_MP", "APF_MP1000_IM", "Radofin_1292", "Palmtex_SuperMicro", "APF_MP1000",
      "Canon_V20",
      "Commodore_PC_I", "Commodore_PC_10_II",
      "Olivetti_P6040", "General_Processor_Modello_T", "Olivetti_M22",
      "TI-99_4A_Beige", "TI_74",
      "Exidy_Sorcerer", "Tatung_Einstein_TC01", "Sord_M5_CGL",
      "Sega_Master_System_II", "Sega_Mega_Drive_II", "Sega_Mega_Drive_GenesisII", "Sega_Mega_Drive_Genesis3",
      "Sega_MegaCD_II", "Sega_Saturn_us2", "Atari_2600_Light", "Atari_5200_Two",
      "Mattel_Intellivision_II", "INTV_SystemIII", "Magnavox_Odyssey2", "Magnavox_Odyssey100",
      "Magnavox_Odyssey200", "Philips_G7200", "Philips_G7400", "Fairchild_Channel_F_II",
      "VTech_CreatiVision", "Coleco_Telstar6040", "Coleco_TelstarCombat", "Bandai_SuperVision8000",
      "Tiger_RZone_Visore", "Tiger_RZone_XPG", "Bit_Gamate", "Welback_MegaDuck",
      "Hartung_GameMaster", "Philips_CDi_210", "Philips_CDi_220", "Philips_CDi_470",
      "Philips_CDi_450_550", "Philips_CDiPortable_360", "Philips_CDiPortable_350", "Philips_CDiPortable_370",
      "GoldStar_3DO", "Fujitsu_FM_Towns_Marty_II", "Amiga_CD32SX1", "Samsung_Nuon",
      "Bandai_Pippin_Black", "Bandai_Pippin_Gold", "Sega_Master_System_varianti", "Mattel_Intellivision_varianti",
      "Fairchild_Channel_F_varianti", "Tiger_RZone", "Philips_CDi_450_varianti", "Philips_CDiPortable",
      "Fujitsu_FM_Towns_Marty_varianti", "Bandai_Pippin",
      "Apple_IIPlus_Europlus", "Apple_IIPlus_Bell_Howell", "Apple_IIPlus_varianti", "Macintosh_ED", "Macintosh_Plus_ED", "Macintosh_SE_SuperDrive", "Macintosh_Performa_576", "Macintosh_Performa_5300CD_DE", "Macintosh_Performa_serie_5300", "Atari_2600_Woody", "Atari_2600_Vader", "Atari_2600_Jr", "Mattel_Intellivision", "Sega_Master_System", "SNK_Neo_Geo_AES", "GCE_Vectrex"].includes(entry.id) || entry.id.startsWith('Thomson_') || [
      'Sony_PlayStation_Yaroze', 'Sony_PlayStation_DualShock', 'Sony_OneLCD', 'Sony_PlayStation3_Garnet', 'Sony_PlayStation5_Matte', 'Sony_PSP_Street',
      'Bally_Arcade', 'Bally_Arcade_Professional', 'Bally_Arcade_Astrocade', 'Interton_VC4000',
      'MB_Microvision', 'Arcadia', 'Arcadia_Leonardo', 'Arcadia_Emerson',
      'Entex_Adventure_Vision', 'NEC_Handheld', 'NEC_Handheld_Express', 'Watara_Supervision',
      'Watara_Supervision_Original', 'Watara_Supervision_QuickShot', 'Fujitsu_FM_Towns_Marty', 'Sega_MultiMega',
      'Sega_MultiMega_PAL', 'Sega_MultiMega_CDX', 'Tiger_GameCom', 'Tiger_GameCom_Original',
      'Tiger_GameCom_PocketPro',
      'Zanussi_Ping_O_Tronic', 'Atari_Home_Pong', 'Fairchild_Channel_F', 'Coleco_Telstar_Arcade',
      'Atari_7800', 'Amstrad_GX4000', 'Panasonic_3DO_FZ10', 'Philips_CDi_450',
      'SNK_Neo_Geo_CD', 'SNK_Neo_Geo_CD_Front', 'SNK_Neo_Geo_CD_Top', 'Atari_Lynx',
      'Atari_Lynx_I', 'Atari_Lynx_II',
      'Enterprise_64', 'Enterprise_128', 'Olivetti_M10', 'Olivetti_M24',
      'Olivetti_M240', 'Olivetti_Quaderno', 'Olivetti_M21', 'Olivetti_M15', 'Olivetti_M15Plus', 'Olivetti_Prodest_PC1', 'Sony_HB75P',
      'Philips_P2000T',
      'Philips_VG-8000', 'Philips_VG-8000_Philips', 'Philips_VG-8000_Phonola', 'Philips_VG-8010',
      'Philips_VG-8010_Philips', 'Philips_VG-8010_Phonola', 'Philips_VG-8010_FR',
      'Philips_VG-8020_Phonola', 'Philips_NMS8220', 'Philips_VG-8235', 'Philips_VG-8235_Philips',
      'Philips_VG-8235_Phonola', 'Philips_NMS8245_Phonola', 'Philips_NMS8250_8255',
      'Philips_NMS8280_Phonola',
      'Philips_NMS8250_varianti', 'Philips_NMS8245', 'Philips_NMS8280',
      'Xerox_Alto', 'R2E_Micral_N', 'IBM_5100', 'HP_85',
      'Compaq_Portable', 'Compaq_Deskpro_386', 'Tandy_1000', 'Amstrad_PC1512DD',
      'TRS-80_Model_100', 'IBM_ThinkPad_700C', 'Kaypro_II',
      'Elektronika_BK0010', 'Gradiente_Expert_XP800', 'Microbee_PC85',
      'Sinclair_PC200', 'Sinclair_PC500', 'Sinclair_APC386SX', 'Amstrad_PC20',
      'Amstrad_PC1512',
      'Amstrad_PC1640',
      'Amstrad_PPC512',
      'Amstrad_PPC640',
      'Amstrad_PC1512DD_SD', 'Amstrad_PC1512DD_HD10', 'Amstrad_PC1512DD_HD20', 'Amstrad_PC1640_SD', 'Amstrad_PC1640_DD', 'Amstrad_PC1640_HD20', 'Amstrad_PC1640_HD30', 'Amstrad_PPC512_S', 'Amstrad_PPC512_D', 'Amstrad_PPC640_S', 'Amstrad_PPC640_D',
      'Amstrad_CPC_472',
      'Amstrad_CPC_472_UK', 'Amstrad_CPC_472_ES', 'Amstrad_PCW_8512', 'Amstrad_PCW_9256', 'Amstrad_PCW_9512Plus', 'Amstrad_PCW_16',
      'Amstrad_MegaPC', 'Amstrad_Integra', 'Computer_Devices_DOT',
      'Amstrad_ALT286', 'Amstrad_ALT386SX', 'Amstrad_ACL386SX', 'Amstrad_PDA600',
      'Amstrad_PC2000_2286', 'Amstrad_PC2000_2386', 'Amstrad_PC6486SX', 'Amstrad_PC7000_7486SLC',
      'Apple_Newton_Clear',
      'Psion_OrganiserII',
      'Acorn_PocketBook',
      'Psion_Series5',
      'Psion_OrganiserI', 'Psion_OrganiserII_CM', 'Psion_OrganiserII_XP', 'Psion_OrganiserII_LZ', 'Acorn_PocketBook_I', 'Psion_Series5_5Green', 'Psion_netBook',
      'EO_Communicator',
      'EO_Communicator_880',
      'Epson_PX8',
      'Olivetti_Envision_P75', 'HP_Integral',
      'Sega_SC3000',
      'Sega_SC3000_HNero', 'Sega_SC3000_HBianco', 'Memotech_MTX512',
      'Olivetti_P6060',
      "IBM_PS2_56_486", "IBM_PS2_N33SX", "IBM_PS2_N51SX", "IBM_ThinkPad_500", "IBM_ThinkPad_220", "IBM_ThinkPad_850", "IBM_ThinkPad_360", "IBM_ThinkPad_700C_varianti",
      "Olivetti_P6066", "Olivetti_P602", "Olivetti_P652", "Olivetti_P203", "Olivetti_ETV300", "Olivetti_M20_BC", "Olivetti_M24_SP", "Olivetti_M19", "Olivetti_M280", "Olivetti_M250", "Olivetti_M290_base", "Olivetti_M290_S", "Olivetti_M380_C", "Olivetti_M380_XP", "Olivetti_M300_02", "Olivetti_M300_05", "Olivetti_PCS_286", "Olivetti_PCS_386SX", "Olivetti_PCS_86", "Olivetti_PCS_11", "Olivetti_M4_464S", "Olivetti_M111", "Olivetti_M316", "Olivetti_Quaderno_33", "Olivetti_Philos_33_Color", "Olivetti_Echos_44_Color", "Olivetti_M20_varianti", "Olivetti_M24_varianti", "Olivetti_M290", "Olivetti_M380", "Olivetti_M300", "Olivetti_PCS", "Olivetti_Quaderno_varianti",
      "TRS-80_Model_12", "Tandy_6000HD", "TRS-80_Model_100_102", "TRS-80_Model_100_200", "Tandy_1000_A", "Tandy_1000_HD", "Tandy_1000_EX", "Tandy_1000_SX", "Tandy_1000_AX", "Tandy_1000_HX", "Tandy_1000_TX", "Tandy_1000_SL", "Tandy_1000_TL", "Tandy_1000_PC_1000", "Tandy_1000_SL_2", "Tandy_1000_SL_E", "Tandy_1000_TL_2", "Tandy_1000_TL_3", "Tandy_1000_RSX", "Tandy_1000_RSX_HD", "Tandy_1400_LT", "Tandy_3000", "Tandy_Sensation", "TRS-80_Model_100_varianti", "Tandy_1000_varianti",
      "NEC_PC6601SR", "NEC_PC9801_PC9801RA", "NEC_PC9821", "Sharp_X1_X1turbo", "Fujitsu_FM77_FM77", "Fujitsu_FM77_FM77AV", "Fujitsu_FMTowns_1989_FMTOWNSIIMX", "Fujitsu_FMR50", "Sharp_MZ80A", "Fujitsu_FMTowns_1989_UX", "NEC_PC8201A", "NEC_PC8401A", "Toshiba_T1000", "Toshiba_T1200", "Toshiba_T3100", "Toshiba_T3200", "Toshiba_T5200", "Toshiba_T4400C", "Toshiba_J3100SS001", "Toshiba_Libretto_110CT", "Sharp_X1_varianti", "Fujitsu_FM77", "Fujitsu_FMTowns_1989_varianti",
      "Compaq_Deskpro_386_386s", "Compaq_Deskpro_386_386_25", "Compaq_Deskpro_386_XL_566", "Compaq_LTE_Lite_4_25C", "Compaq_LTE_Elite_4_50CX", "Compaq_Contura_Aero_4_25", "Compaq_Presario_850", "Compaq_Portable_varianti", "Compaq_Deskpro_386_varianti", "Compaq_Presario",
      "Sun_3_50", "Sun_3_80", "Sun_SPARCstation_1_Plus", "Sun_SPARCstation_2", "Sun_SPARCstation_IPX", "Sun_Ultra_2", "SGI_Indigo_R4000", "SGI_Crimson", "SGI_Octane_Due", "SGI_O2_Plus", "SGI_Fuel", "SGI_Onyx", "HP_9000_700_712_60", "HP_9000_700_735", "HP_9000_700_715", "HP_9000_425t", "HP_Visualize_B180L", "HP_Visualize_C360", "DEC_VAXstation_2000", "DEC_DECstation_5000_200", "DEC_DECstation_Personal_25", "DEC_AlphaStation_255", "NeXTcube_Dimension", "Sun_SPARCstation_1_varianti", "SGI_Indigo_varianti", "SGI_O2_varianti", "HP_9000_700", "HP_Visualize", "DEC_VAXstation", "NeXTcube_varianti",
      'Yamaha_CX5M', 'Philips_NMS8250', 'Sony_HBF1XD', 'Sharp_X1',
      'SGI_Personal_IRIS_4D35', 'SGI_Indigo', 'SGI_Indigo2', 'SGI_Indigo2Impact',
      'Osborne_1_A', 'Commodore_PET_2001_varianti', 'Commodore_PET_2001_Sanyo', 'Commodore_PET_2001_Blue',
      'Commodore_PET_2001_Black', 'Commodore_PET_2001_JP', 'Commodore_PET_2001B',
      'Commodore_PET_2001N_varianti', 'Commodore_PET_2001N_8N', 'Commodore_PET_2001N_16N',
      'Commodore_PET_2001N_32N', 'Commodore_CBM_3008', 'Commodore_CBM_3016', 'Commodore_CBM_3032',
      'Commodore_CBM_4008', 'Commodore_CBM_4016', 'Commodore_CBM_4032', 'Commodore_CBM_4032B',
      'Commodore_PET_4016', 'Commodore_CBM_8096SK_varianti', 'Commodore_CBM_8096SK_Filetti',
      'Commodore_CBM_8096SK_CBM', 'Commodore_SuperPET', 'Commodore_MMF_9000',
      'Amstrad_CPC_464Plus', 'Amstrad_CPC_6128Plus', 'Amstrad_PCW_9512',
      'Commodore_PET_4032', 'Commodore_CBM_8032', 'Commodore_CBM_8096',
      'Commodore_CBM_8032SK', 'Commodore_CBM_8296', 'Commodore_CBM_8296D',
      'Commodore_CBM_128_80', 'Commodore_CBM_256_80',
      'Commodore_B128', 'Commodore_CBM_610', 'Commodore_CBM_710', 'Commodore_CBM_720',
      'TRS-80_TDP100', 'TRS-80_White', 'TRS-80_MC10', 'NeXTcubeTurbo', 'TRS-80_Expanded', 'TRS-80_4D',
      'Acorn_Archimedes_A440',
      'BBC_Export_US',
      'BBC_Export_DE', 'Nintendo_CTG6', 'Nintendo_CTG6_V',
      'Acorn_Elk_Plus3',
      'Olivetti_Prodest_PC_128', 'Olivetti_Prodest_PC_128S',
      'BBC_Master_512',
      'BBC_Master_ET',
      'BBC_Master_Turbo',
      'BBC_Bplus_128',
      'BBC_Bplus_64',
      'PowerBook_JLPGA_170',
      'Macintosh_512Ke', 'Macintosh_Plus_Platino',
      'Timex_Computer_2048', 'Timex_Computer_2068', 'Timex_Computer_2068_Silver', 'Timex_Computer_2068_Black',
      'ZX_Spectrum_Portogallo', 'ZX_Spectrum_Plus2_AB',
      'Commodore_Educator_64_varianti', 'Commodore_Educator_64',
      'Commodore_Educator_64_PET', 'Commodore_Educator_64_4064',
      'Commodore_64_C','Commodore_64_C_seconda_serie','Commodore_64_Aldi','Commodore_64_G','Amiga_2000_2500','Amiga_2000_1500','Amiga_4000_T','Commodore_128_DCR'].includes(entry.id);
    const validDate = /^\d{4}-(0[1-9]|1[0-2])$/.test(entry.release) ||
      (yearOnly && /^\d{4}$/.test(entry.release) && entry.dateLabel?.endsWith(entry.release));
    check(validDate && entry.dateLabel &&
      entry.year === entry.release.slice(0,4), 'Data di uscita mancante o errata · ' + entry.id);
  }
  if (card.variants) {
    check(card.release === card.variants.map(v => v.release).sort()[0],
      'La data della famiglia non coincide con il primo modello · ' + card.id);
  }
}
// Sagome in prospettiva. Ogni profilo parte in alto a sinistra e segue il
// contorno fino al lato opposto. Confronta anche i punti di controllo Bézier.
function checkSymmetry(path, profiles, axis) {
  const svg=read(path).toString();
  const [x,,width]=svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  const mid=axis ?? x+width/2;
  for (const profile of profiles) {
    const d=svg.match(new RegExp('<path id="'+profile+'" d="([^"]+)"'))?.[1];
    const label=path+' · '+profile;
    if (!d || !/^M[MLQC .0-9-]+Z$/.test(d)) {
      check(false,'Profilo assente o non verificabile · '+label);
      continue;
    }
    const parts=[...d.matchAll(/([MLQC])([ .0-9-]+)/g)].map(([,op,coords])=>{
      const v=coords.trim().split(/ +/).map(Number);
      check(v.length===({M:2,L:2,Q:4,C:6})[op],'Coordinate non valide · '+label);
      return Array.from({length:v.length/2},(_,i)=>v.slice(i*2,i*2+2));
    });
    const first=parts[0][0], last=parts.at(-1).at(-1);
    // Il raccordo superiore può essere una curva centrata o la chiusura Z.
    if (last[0]===first[0] && last[1]===first[1]) {
      const top=parts.pop();
      check(top.length===2 && top[0][0]===mid,'Arco fuori asse · '+label);
    }
    const points=parts.flat();
    check(parts.length%2===0 && parts.slice(1).every((p,i)=>p.length===parts.at(-1-i).length)
      && points.every(([px,py],i)=>{
        const [qx,qy]=points.at(-1-i);
        return Math.abs(px+qx-2*mid)<1e-5 && py===qy;
      }), 'Profilo asimmetrico · '+label);
  }
}

// Nell’MZ-80K il piano dei tasti prosegue lo chassis. La fuga è centrata
// rispetto alla macchina, anche se la tastiera è spostata a sinistra.
function checkMZ80K(drawing, path) {
  const bed=drawing.match(/id="profilo-scocca" d="M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)L([\d.]+)/);
  if (!bed) return check(false,'Piano MZ-80K mancante · '+path);
  const [,back,top,left,bottom,right]=bed.map(Number);
  const axis=(left+right)/2;
  const horizon=top-(axis-back)*(bottom-top)/(back-left);
  const keys=[...drawing.matchAll(/<g transform="matrix\(([^)]+)\)"><g [^>]+id="tasto-(\d+)">/g)];
  check(keys.length===78,'Proiezione dei 78 tasti MZ-80K · '+path);
  for (const [,matrix,key] of keys) {
    const [sx,b,dx,sy,x,y]=matrix.split(' ').map(Number);
    const halfWidth=key==='68' || key==='72' ? 19 : 9.5; // SPACE e CR sono doppi
    const slope=(x+sx*halfWidth-axis)/(y-horizon);
    check(sx>0 && sy>0 && b===0 && Math.abs(dx/sy-slope)<0.00003,
      'Fuga della tastiera MZ-80K · tasto '+key+' · '+path);
  }
}

// Anche le varianti con una tastiera condivisa devono mostrare gli stessi tasti.
function checkKeyboard(name, path) {
  check(Boolean(path) === hasKeyboard(name), 'Presenza tastiera · ' + name);
  if (!path) return;
  // Il cavo può passare davanti al telaio. Escludi il livello del mouse
  // con le sue definizioni prima di confrontare i singoli tasti.
  const body = file => withoutMouse(read(file).toString()).split('</defs>').at(-1).split('</svg>')[0].trim();
  // Apple-1 era una scheda. La tastiera ASCII esterna fa parte della postazione.
  const full = name === 'Apple_1'
    ? body(expectedViews[name].path).replaceAll('id="kb-', 'id="').replaceAll('url(#kb-', 'url(#')
    : body('SVG/' + name + '.svg');
  const detail = body(path);
  check(detail.length > 0, 'Tastiera vuota · ' + name);
  if (full.includes(detail)) return;
  // Alcune viste isolano i tasti in un gruppo con trasformazioni diverse.
  function keys(svg) {
    const groups = new Map();
    const stack = [];
    for (const tag of svg.replaceAll(' />', '/>').matchAll(/<\/?g\b[^>]*>/g)) {
      if (tag[0] === '</g>') {
        const start = stack.pop();
        if (start?.id) groups.set(start.id, start.svg.slice(start.index, tag.index + 4));
      } else if (!tag[0].endsWith('/>')) {
        const id = tag[0].match(/\bid="((?:tasto|key)-[^"]+)"/)?.[1];
        stack.push({id, index:tag.index, svg:tag.input});
      }
    }
    return groups;
  }
  const expected = keys(full);
  const actual = keys(detail);
  check(actual.size > 0, 'Tastiera diversa dal disegno completo · ' + name);
  compare([...actual.keys()], [...expected.keys()], 'Tasti di ' + name);
  for (const [id, key] of actual)
    check(key === expected.get(id), 'Tasto diverso nel dettaglio · ' + name + '/' + id);
}

const routes = new Set();
const drawings = new Set();
const usedParts = new Set();
function route(id) {
  check(!routes.has(id), 'ID duplicato · ' + id);
  routes.add(id);
}
for (const [id,,,,,base] of models) {
  const group = groups[id];
  const page = group?.pageId ?? id;
  const card = list.find(m => m.id === page);
  check(card, 'Scheda assente · ' + page);
  const key = suffix => suffix ? (base || id) + '_' + suffix : id;
  if (group) {
    route(page);
    check(card?.cover?.id === key(group.cover), 'Copertina errata · ' + page);
  }
  for (const [suffix] of group?.variants ?? [['']]) {
    const name = key(suffix);
    route(name);
    drawings.add(name);
    const item = group ? card?.variants?.find(v => v.id === name) : card;
    check(paths.has('SVG/' + name + '.svg'), 'SVG mancante · ' + name);
    if (!previewIds.includes(name)) warnings.push('Anteprima SVG al posto del WebP · ' + name);
    if (!item) {
      errors.add('Modello assente · ' + name);
      continue;
    }
    check(item.views[0]?.path === 'SVG/' + name + '.svg' && item.views[0].key === '',
      'Vista completa errata · ' + name);
    const details = new Map();
    for (const view of item.views.slice(1)) {
      check(view.key && !details.has(view.key), 'Dettaglio duplicato · ' + name + '/' + view.key);
      const expectedLabel = view.key==='monitor' && /^Olivetti_M1[05]$/.test(name) ? 'Schermo LCD'
        : view.key==='guida' && name==='Amstrad_PDA600' ? 'Guida dei comandi'
        : view.key==='diffusori' && name==='Amstrad_PC9000_9486i' ? 'Diffusori multimediali'
        : view.key==='diffusori' && ['Aiwa_CSDGM1','NEC_PCKD863G'].includes(name) ? 'Diffusori stereo'
        : name==='Sharp_Famicom_Titler' && view.key==='touch' ? 'Tavoletta grafica'
        : name==='Sharp_Famicom_Titler' && view.key==='lightpen' ? 'Stilo'
        : name==='SegaToys_Beena' && view.key==='lightpen' ? 'Penna Beena'
        : name==='Epoch_TVTennis' && view.key==='indicatori' ? 'Segnapunti'
        : name==='NEC_PCKD863G' && view.key==='cartuccia' ? 'Vano HuCard'
        : view.key==='schermo' && doubleScreens[gameSystems[name]?.[0]] ? 'Entrambi gli schermi'
        : partLabels[view.key];
      check(view.label === expectedLabel, 'Etichetta errata · ' + view.path);
      details.set(view.key, view.path);
      usedParts.add(view.path);
    }
    if (name.startsWith('Macintosh_Performa_')) {
      const blank = ['Macintosh_Performa_600_base','Macintosh_Performa_630_base','Macintosh_Performa_636'].includes(name);
      const front = read(details.get('frontale') || details.get('unita')).toString();
      check(front.includes('id="vano"') === blank, 'Copertura del vano CD · '+name);
      check(front.includes('id="cdrom"') === details.has('cdrom'), 'Lettore CD e dettaglio · '+name);
      check(front.includes('id="compatibilita-dos"') === name.endsWith('_DOS'), 'Marchio DOS · '+name);
      if (item.keyboardLabel.includes('JIS')) {
        const keys = read(details.get('tastiera')).toString().match(/id="tasto-\d+"/g);
        check(new Set(keys).size===85, 'Tastiera JIS · '+name);
      }
    }
    if (name==='Apple_IIe' || name==='Apple_IIe_Enhanced') {
      check(read(details.get('tastiera')).toString().includes('id="spia-enhanced"') === name.endsWith('Enhanced'),
        'Spia Apple IIe · '+name);
    }
    if (name==='Apple_IIGS_Woz') {
      check(read(details.get('frontale')).toString().includes('id="woz"') && !read(item.views[0].path).toString().includes('id="woz"'), 'Firma IIGS sul frontale');
    }
    checkKeyboard(name, details.get('tastiera'));
    const mouse = details.get('mouse');
    const full = read('SVG/'+name+'.svg').toString();
    check((full.match(/<g id="mouse"/g) || []).length === Number(mice.includes(name)),
      'Presenza mouse nella tavola · '+name);
    check(mouse === (mice.includes(name) ? mouseFile(name) : undefined), 'Abbinamento mouse · '+name);
    if (mouse) {
      check(read(mouse).toString() === mouseDetail(name), 'Dettaglio mouse · '+name);
      check(refreshMouse(full,name) === full, 'Scala o disegno del mouse · '+name);
    }
    for (const part of Object.keys(partLabels)) {
      const common = 'SVG/More/' + (base || id) + '_' + part + '.svg';
      const specific = 'SVG/More/' + name + '_' + part + '.svg';
      let expected = paths.has(specific) ? specific : group?.sharedParts !== false && paths.has(common) ? common : undefined;
      if ((base || id) === 'TRS-80_Model_I' &&
          (base ? part === 'targhetta' : ['tastierino','targhetta_orizzontale'].includes(part))) expected = undefined;
      if ((base || id) === 'TRS-80_Color_Computer_2' &&
          part === (base ? 'targhetta' : 'targhetta_64K')) expected = undefined;
      check(details.get(part) === expected, 'Dettaglio errato · ' + name + '/' + part);
    }
    if (item.comparison) check(details.has(item.comparison), 'Confronto assente · ' + name);
  }
}
for (const id of Object.keys(groups)) check(models.some(row => row[0] === id), 'Gruppo senza scheda · ' + id);
// I collegamenti dei Performa precedono la suddivisione in serie commerciali.
for (const [key,label] of Object.entries({600:'600CD',630:'630CD',6200:'6200CD',6300:'6300CD',6400:'6400/180'})) {
  const item = computers.find(v => v.id==='Macintosh_Performa_'+key);
  check(item?.name==='Macintosh Performa '+label, 'Modello Performa storico · '+key);
}
function checkScreen(source, p) {
  const view = powered[source];
  if (!view) return;
  const svg = read(view.path).toString();
  const screen = svg.match(/<svg [^>]*aria-label="[^"]+"[^>]*>/g) || [];
  check(screen.some(tag => tag.includes('viewBox="0 0 '+p.w+' '+p.h+'"') &&
    tag.includes('aria-label="'+p.label+'"')), 'Modalità video errata · '+source);
}

const macs = [...drawings].filter(id => id.includes('Macintosh') || id.startsWith('Apple_Workgroup_Server_') || /^(Lisa_|PowerBook_|iMac_|iBook_|eMac|Mac_mini)/.test(id));
compare(Object.keys(systems).sort(),macs.sort(),'Profilo Macintosh');
for (const id of macs) {
  const part = 'SVG/More/'+id+'_';
  const laptop = /^(PowerBook_(?!DuoDock)|iBook_|Macintosh_Portable_)/.test(id);
  const extraView = part+(laptop ? 'pannello' : 'fianco')+'.svg';
  check(paths.has(extraView),'Vista complementare Apple mancante · '+extraView);
  if (!laptop && paths.has(extraView)) {
    const side = read(extraView).toString();
    const box = svg => svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
    const desktop = paths.has(part+'frontale.svg');
    const [,y,,h] = box(read(part+(desktop?'frontale':'unita')+'.svg').toString());
    if (desktop) {
      check(Number(side.match(/data-height="([\d.]+)"/)?.[1])===h+2*y,'Altezza del frontale e del fianco · '+id);
    }
    // Per le tre scocche Classic e gli iMac G3 il profilo storico ha una scala propria.
    if (!/^(iMac_G3_|Macintosh_(Classic(II)?|Performa_200)$)/.test(id)) {
      check(box(side)[3]===h+2*y,'Scala del profilo Apple · '+id);
    }
  }
  const source = expectedViews[id]?.path || 'SVG/'+id+'.svg';
  const p = profile(id);
  checkScreen(source, p);
  check(powered[source]?.label === p.label && !!powered[source]?.thumb,'Schermo mancante · '+id);
  if (p.lcd) {
    const screen = 'SVG/More/'+id+'_schermo.svg';
    checkScreen(screen,p);
    for (const path of [source,screen]) {
      const file = powered[path]?.path;
      check(file && read(file).toString().includes('id="scrivania"'), 'Scrivania LCD mancante · '+path);
    }
    check(powered[screen]?.label===p.label,'Display LCD spento · '+id);
    if (p.lcd.control) check(paths.has('SVG/More/'+id+'_'+p.lcd.control+'.svg'),'Puntatore integrato assente · '+id);
  } else if (!expectedViews[id]) check(powered['SVG/More/'+id+'_unita.svg']?.label === p.label,'Unità spenta · '+id);
}
check(computers.find(c=>c.id==='Amiga_CD32SX1').views.some(v=>v.key==='espansione'), 'Modulo SX-1 mancante');
const modular = [...drawings].filter(id => /^(Apple_Workgroup_Server_|PowerBook_DuoDock|Mac_mini_|Macintosh_(II|Centris_|Quadra_|LC_(originale|II|475|630)|Performa_[46])|Power_Macintosh_(?!5[2345]00|5260|G3_AIO))/.test(id));
const retro = [...drawings].filter(id => !gameSystems[id] && /^(Amiga_|Commodore_CDTV|Atari_(ATW|Falcon|Mega|Portfolio|ST|TT))/.test(id));
compare(Object.keys(stations).sort(),retro.sort(),'Profilo Amiga o Atari');
for (const id of retro) {
  const laptop = /^Atari_(Portfolio|STacy|ST_Book)/.test(id);
  const p = sceneInfo(id);
  if (!laptop) modular.push(id);
  const base='SVG/'+id+'.svg';
  const display=laptop?base:expectedViews[id]?.path;
  checkScreen(display, p);
  check(!!powered[base]?.thumb,'Vista accesa senza monitor · '+id);
  check(powered[display]?.label===p.label && !!powered[display]?.thumb,'Schermo mancante · '+id);
  if (id==='Amiga_CD32') {
    // Verifica l'intero riquadro di origine, inclusi il cavo e il gamepad.
    const box = svg => svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
    const [x,y,w,h]=box(read(base).toString());
    const [,,mw,mh]=box(read('gallery/monitors/'+expectedViews[id].display+'.svg').toString());
    for (const path of [display,powered[display].path]) {
      const svg=read(path).toString();
      const [left,top,width,height]=box(svg);
      const placement = name => svg.match(new RegExp('<g id="'+name+'" transform="translate[(]([^ ]+) ([^)]+)[)] scale[(]([^)]+)[)]"'))?.slice(1).map(Number) || [];
      const [cx,cy,s]=placement('computer'), [mx,my,ms]=placement('monitor');
      check(s>0 && ms>0 && cx+x*s>=left && cx+(x+w)*s<=left+width &&
        cy+y*s>=my+mh*ms && cy+(y+h)*s<=top+height,
        'CD32 tagliata o sovrapposta al monitor · '+path);
      check(Math.abs(cx+500*s-(mx+mw*ms/2))<.01,'CD32 fuori asse · '+path);
    }
  }
  if (id==='Atari_Mega_STE') {
    const front='SVG/More/'+id+'_frontale.svg';
    checkSymmetry('SVG/More/'+id+'_unita.svg',['sagoma']);
    // Il frontale è costruito su 1552 unità locali, poi portato alla scala della pianta.
    for (const path of [front,powered[front].path])
      checkSymmetry(path,['piede','bordo-basso','bordo-alto','piano','traversa','vaschetta','scasso'],776);
    for (const path of [powered[front].path,powered[base].path,powered[display].path]) {
      const cabinet=read(path).toString().split('id="monitor"')[0];
      check(cabinet.match(/class="spia-accesa"/g)?.length===1 &&
        /id="(?:computer-|panel-)?alimentazione"[^>]*>(?:<path [^>]+\/>)*<g class="spia-accesa"/.test(cabinet),
        'Alimentazione Mega STE · '+path);
    }
  }
  if (laptop) check(powered['SVG/More/'+id+'_schermo.svg']?.label===p.label,'Dettaglio LCD · '+id);
}
const others=[...drawings].filter(id=>!macs.includes(id) && !retro.includes(id));
compare(Object.keys(home).sort(),others.sort(),'Profili degli altri home computer');
for(const id of others){
  if (isServerPanel(id)) {
    const source = 'SVG/'+id+'.svg';
    const panel = 'SVG/More/'+id+'_pannello.svg';
    const slots = id.startsWith('Apple_Network_') ? 7 : id.endsWith('Cluster') ? 1 : id.includes('G5') ? 3 : 4;
    for (const file of [source,panel]) {
      const drawing = read(file).toString();
      check((drawing.match(/id="vano-[0-9]+"/g)||[]).length===slots, 'Vani del server · '+file);
      check(powered[file]?.path && !read(powered[file].path).toString().includes('data-power="on" opacity="0"'), 'Spie del server · '+file);
    }
    check(!!powered[source]?.thumb && !expectedViews[id] && !mice.includes(id), 'Configurazione server · '+id);
    continue;
  }
  if (gameSystems[id]) {
    const main='SVG/'+id+'.svg';
    const drawing=read(main).toString();
    if (drawing.includes('data-power="on"')) check(powered[main]?.thumb,'Accensione · '+id);
    const game=computers.find(item=>item.id===id);
    if (gameSystems[id][1] === null && !['GCE_Vectrex','Nintendo_Virtual_Boy'].includes(id))
      check(game.views.some(v=>v.key==='comandi'),'Comandi integrati da aggiungere · '+id);
    else
      check(controllers.some(c=>c.id===id),'Controller da aggiungere · '+id);
    if (id==='Watara_Supervision_QuickShot') {
      const tilted=game.views.find(view=>view.key==='inclinata')?.path;
      check(tilted && powered[tilted]?.label===powered[main]?.label,'Supervision · schermo inclinato');
      if (powered[tilted]) checkScreen(tilted,{w:160,h:160,label:powered[tilted].label});
    }
    if (['Bandai_WonderSwan','Bandai_WonderSwan_Crystal','Bandai_WonderSwan_Color'].includes(id)) {
      const portrait=game.views.find(view=>view.key==='verticale')?.path;
      check(powered[portrait]?.label?.endsWith('144 × 224'),'WonderSwan · modalità verticale');
      if (powered[portrait]) checkScreen(portrait,{w:144,h:224,label:powered[portrait].label});
    }
    for(const {path} of game.views) {
      if (!read(path).toString().includes('data-power="on"')) continue;
      check(powered[path] && !read(powered[path].path).toString().includes('data-power="on" opacity="0"'),
        'Comando o spia senza stato acceso · '+path);
    }
  }
  if (id==='Cambridge_Z88') {
    const path='SVG/Cambridge_Z88.svg';
    const part='SVG/More/Cambridge_Z88_';
    for (const file of [path,powered[path].path,part+'tastiera.svg']) {
      const keys=read(file).toString();
      check(keys.match(/id="tasto-\d+"/g)?.length===64 && keys.includes('href="#barra"'),
        'Tastiera britannica Z88 · '+file);
      if (file!==part+'tastiera.svg') checkSymmetry(file,['profilo-scocca','profilo-lcd']);
    }
    for (const file of [path,part+'schermo.svg',part+'promemoria.svg'])
      check(read(file).toString().match(/id="comando-\d-\d"/g)?.length===34,'Promemoria Z88 · '+file);
    checkScreen(part+'schermo.svg',homeScene(id));
  }
  if (id.startsWith('Osborne_')) {
    checkSymmetry('SVG/'+id+'.svg',['valigia','faccia','coperchio','piano']);
  }
  if (id.startsWith('Apple_III')) {
    const path='SVG/'+id+'.svg';
    checkSymmetry(path,['ponte']);
    check(read(path).toString().match(/id="tasto-\d+"/g)?.length===(id==='Apple_III'?74:75),'Tastiera Apple III · '+id);
  }
  if (['Olivetti_P101','Olivetti_P203','Olivetti_P602','Olivetti_P652','R2E_Micral_N'].includes(id)) {
    const source='SVG/'+id+'.svg';
    check(!!powered[source]?.thumb, 'Accensione assente · '+id);
    if (id==='R2E_Micral_N') {
      for (const file of [source,'SVG/More/'+id+'_frontale.svg']) {
        const panel=read(file).toString();
        check((panel.match(/id="led-\d+"/g)||[]).length===37, '37 spie · '+file);
        check((panel.match(/id="leva-\d+"/g)||[]).length===32, '32 leve · '+file);
        check(!!powered[file], 'Accensione del pannello · '+file);
      }
    }
    continue;
  }
  if (id==='Kenbak_1') {
    for (const path of ['SVG/Kenbak_1.svg','SVG/More/Kenbak_1_pannello.svg']) {
      const drawing=read(path).toString();
      check((drawing.match(/id="led-[0-9]+"/g)||[]).length===12, 'Spie dati e controllo · '+path);
      check((drawing.match(/id="pulsante-[0-9]+"/g)||[]).length===15, 'Otto ingressi e sette comandi · '+path);
      check(powered[path]?.path && read(powered[path].path).toString().includes('data-power="on">'), 'Spie non accese · '+path);
    }
    continue;
  }
  if (id==='Xerox_Alto') {
    check(homeScene(id).w===606 && homeScene(id).h===808, 'Area visibile dello Xerox Alto');
    checkScreen('SVG/More/Xerox_Alto_postazione.svg',homeScene(id));
  }
  if (panelOnly.has(id)) {
    const source='SVG/'+id+'.svg';
    const panel='SVG/More/'+id+'_pannello.svg';
    const altair=id==='MITS_Altair_8800';
    for (const path of [source,panel]) {
      const match=pattern=>(read(path).toString().match(pattern)||[]).length;
      check(match(/id="led-[0-9]+"/g)===(altair?36:44),'Numero spie · '+path);
      check(match(/id="leva-[0-9]+"/g)===(altair?25:22),'Numero leve · '+path);
      check(powered[path]?.path && read(powered[path].path).toString().includes('url(#lit)'), 'Spie non accese · '+path);
    }
    continue;
  }
  if (id==='Olivetti_M20') {
    const front='SVG/More/'+id+'_frontale.svg';
    for (const source of ['SVG/'+id+'.svg',expectedViews[id].path,front]) {
      const prefix=source===expectedViews[id].path?'pc-':'';
      const profiles=['profilo-tastiera','profilo-labbro','profilo-lettori','profilo-zoccolo'];
      if (source!==front) profiles.push('profilo-coperchio');
      for (const path of [source,powered[source].path]) {
        checkSymmetry(path,profiles.map(name=>prefix+name));
        const drawing=read(path).toString();
        check(drawing.match(/id="(?:pc-)?tasto-\d+"/g)?.length===72,'Tastiera M20 · '+path);
        check(drawing.includes('id="'+prefix+'griglia-10x12"'),'Griglia M20 · '+path);
      }
    }
  }
  if (id==='Olivetti_M15' || id==='Olivetti_M15Plus') {
    const plus=id==='Olivetti_M15Plus';
    const drawing=read('SVG/'+id+'.svg').toString();
    checkSymmetry('SVG/'+id+'.svg',['profilo-schermo','profilo-base','profilo-pannello','profilo-fondo']);
    check(drawing.includes(plus?'id="qwertz-ch"':'id="qwerty-it"') &&
      drawing.match(/id="tasto-\d+"/g)?.length===78,'Tastiera a 78 tasti · '+id);
    check(drawing.includes(plus?'id="retroilluminazione"':'id="speaker-on-off"'),'Comando sotto VOLUME · '+id);
    for (const part of [id,'More/'+id+'_pannello']) {
      const area=read('SVG/'+part+'.svg').toString();
      check(area.includes('id="attivita-a"') && area.includes('id="attivita-b"') &&
        area.match(/id="dischetto-/g)?.length===(plus?2:1) &&
        area.includes('id="scheda-f1-f10"')===plus,'Spie e scheda funzioni · '+part);
    }
    for (const part of [id,'More/'+id+'_monitor','More/'+id+'_targhetta']) {
      const mark=read('SVG/'+part+'.svg').toString();
      check(mark.includes('id="marchio-olivetti"') && mark.includes(plus?'id="sigla-m15-plus"':'id="sigla-m15"'),
        'Marchio Olivetti · '+part);
    }
  }
  if (id==='Olivetti_M10') {
    const keyboard=read('SVG/More/'+id+'_tastiera.svg').toString();
    check(keyboard.includes('id="qzerty"') && keyboard.match(/id="tasto-\d+"/g)?.length===73,'Tastiera italiana M10');
    for (const part of [id,'More/'+id+'_monitor','More/'+id+'_targhetta']) {
      const drawing=read('SVG/'+part+'.svg').toString();
      check(drawing.includes('id="marchio-olivetti"') && drawing.includes('id="sigla-m10"'),'Marchio M10 · '+part);
    }
  }
  const olivettiKeys={Olivetti_M28:86, Olivetti_M240:102, Olivetti_Quaderno:94};
  if (olivettiKeys[id]) {
    const base='SVG/'+id+'.svg';
    const paths=[base,'SVG/More/'+id+'_tastiera.svg'];
    if (expectedViews[id]) paths.push(expectedViews[id].path);
    for (const path of paths) {
      const keys=read(path).toString().match(/id="(?:kb-)?tasto-\d+"/g);
      check(keys?.length===olivettiKeys[id],'Numero tasti Olivetti · '+path);
    }
    if (id==='Olivetti_M28') {
      checkSymmetry('gallery/monitors/Olivetti28.svg',['cornice','fascia-forata']);
      checkSymmetry('SVG/More/Olivetti_M28_frontale.svg',['scudo']);
      const view=expectedViews[id].path;
      for (const path of [view,powered[view].path]) {
        const drawing=read(path).toString();
        check(drawing.match(/id="crt-intaglio-\d+"/g)?.length===6,'Piedistallo DSM 2812 · '+path);
        for (const [prefix,name] of [['pc','m28'],['kb','ank']]) {
          const bars=drawing.split('id="'+prefix+'-nove-barre">')[1]?.split('</g>')[0];
          check(drawing.includes('id="'+prefix+'-marchio-'+name+'"') && bars?.match(/<rect /g)?.length===9,
            'Marchio Olivetti · '+prefix+' · '+path);
        }
        // Tutti i centri dei tasti convergono sull'asse della ANK 2886.
        const keys=[...drawing.matchAll(/<g transform="matrix\(([^)]+)\)"><g id="kb-tasto-(\d+)" data-width="([^"]+)">/g)];
        check(keys.length===olivettiKeys[id],'Proiezione ANK 2886 · '+path);
        for (const [,matrix,num,width] of keys) {
          const [sx,b,dx,sy,x,y]=matrix.split(' ').map(Number);
          const slope=(x+sx*Number(width)/2-465/2)/(y+0.82*193/0.18);
          check(sx>0 && sy>0 && b===0 && Math.abs(dx/sy-slope)<0.00003,
            'Punto di fuga ANK 2886 · tasto '+num+' · '+path);
        }
      }
      for (const path of [base,'SVG/More/Olivetti_M28_frontale.svg',view]) {
        const on=read(powered[path].path).toString();
        check(on.includes('#41e9b5') && /scale\(1 -1\)" id="(?:pc-)?bilanciere"/.test(on),'Accensione M28 · '+path);
      }
    }
    if (id==='Olivetti_Quaderno') {
      const lid=read('SVG/More/'+id+'_pannello.svg').toString();
      check(lid.match(/id="audio-\d+"/g)?.length===6,'Tasti del registratore · Quaderno');
    }
  }
  if (id==='IBM_PS2_60' || id==='IBM_PS2_70') {
    const front='SVG/More/'+id+'_frontale.svg';
    const panel=read(front).toString();
    check(panel.includes(id==='IBM_PS2_60'?'viewBox="-2 -2 322 601"':'viewBox="-2 -2 364 144"'),'Ingombro PS/2 · '+id);
    for (const path of [front,'SVG/'+id+'.svg',expectedViews[id].path]) {
      const on=read(powered[path].path).toString();
      check(/translate\(0 -10\) " id="(?:pc-)?leva-ps2"/.test(on) && on.includes('#62ff5a'),'Interruttore e spia PS/2 · '+path);
    }
  }
  const seriesKeys = {
    'Olivetti_P101': 36,
    'Xerox_Alto': 57,
    'IBM_5100': 71,
    'HP_85': 92,
    'NEC_PC8801mkIISR': 92,
    'NEC_PC9801': 100,
    'Fujitsu_FMTowns_1989': 91,
    'Compaq_Portable': 83,
    'Compaq_Deskpro_386': 101,
    'Tandy_1000': 90,
    'Amstrad_PC1512DD': 85,
    'TRS-80_Model_100': 72,
    'Epson_HX20': 68,
    'Toshiba_T1100': 83,
    'IBM_ThinkPad_700C': 84,
    'Kaypro_II': 78,
    'Elektronika_BK0010': 93,
    'Gradiente_Expert_XP800': 88,
    'Microbee_PC85': 64,
    'Sinclair_PC200': 102,
    'Sinclair_PC500': 85,
    'Sinclair_APC386SX': 102,
    'Amstrad_PC20': 102,
    'Amstrad_PC1512DD_SD': 85,
    'Amstrad_PC1512DD_HD10': 85,
    'Amstrad_PC1512DD_HD20': 85,
    'Amstrad_PC1640_SD': 85,
    'Amstrad_PC1640_DD': 85,
    'Amstrad_PC1640_HD20': 85,
    'Amstrad_PC1640_HD30': 85,
    'Amstrad_PPC512_S': 102,
    'Amstrad_PPC512_D': 102,
    'Amstrad_PPC640_S': 102,
    'Amstrad_PPC640_D': 102,
    'Amstrad_CPC_472_UK': 74,
    'Amstrad_CPC_472_ES': 74,
    'Amstrad_PCW_8512': 82,
    'Amstrad_PCW_9256': 82,
    'Amstrad_PCW_9512Plus': 82,
    'Amstrad_PCW_10': 82,
    'Amstrad_PCW_16': 102,
    'Amstrad_MegaPC': 102,
    'Amstrad_PC4386SX': 102,
    'Amstrad_Integra': 102,
    'Computer_Devices_DOT': 92,
    'Amstrad_NC100': 64,
    'Amstrad_NC150': 64,
    'Amstrad_NC200': 64,
    'Amstrad_ALT286': 85,
    'Amstrad_ALT386SX': 85,
    'Amstrad_ACL386SX': 85,
    'Amstrad_ANB386SX': 84,
    'Amstrad_PC1000_1286': 102,
    'Amstrad_PC1000_1386': 102,
    'Amstrad_PC2000_2086S': 102,
    'Amstrad_PC2000_2086HD': 102,
    'Amstrad_PC2000_2286': 102,
    'Amstrad_PC2000_2386': 102,
    'Amstrad_PC3000_3086': 102,
    'Amstrad_PC3000_3286': 102,
    'Amstrad_PC3000_3386SX': 102,
    'Amstrad_PC5000_5086': 102,
    'Amstrad_PC5000_5286': 102,
    'Amstrad_PC6486SX': 102,
    'Amstrad_PC7000_7286': 102,
    'Amstrad_PC7000_7386SX': 102,
    'Amstrad_PC7000_7486SLC': 102,
    'Amstrad_PC8486': 102,
    'Amstrad_PC9000_9486': 102,
    'Amstrad_PC9000_9486i': 102,
    'Amstrad_PC9000_9555i': 102,
    'Apple_eMate300': 77,
    'Psion_OrganiserI': 36,
    'Psion_OrganiserII_CM': 36,
    'Psion_OrganiserII_XP': 36,
    'Psion_OrganiserII_LZ': 36,
    'Psion_Series3_3': 58,
    'Psion_Series3_3a': 58,
    'Psion_Series3_3c': 58,
    'Psion_Series3_3mx': 58,
    'Acorn_PocketBook_I': 58,
    'Acorn_PocketBook_II': 58,
    'Psion_Siena': 68,
    'Psion_Series5_5': 53,
    'Psion_Series5_5Green': 53,
    'Psion_Series5_5mx': 53,
    'Psion_Revo_8MB': 53,
    'Psion_Revo_Plus': 53,
    'Psion_Series7': 58,
    'Psion_netBook': 58,
    'Psion_MC400': 61,
    'Psion_WorkaboutMX': 57,
    'HP_Palmtop_95LX': 80,
    'HP_Palmtop_100LX': 80,
    'HP_Palmtop_200LX': 80,
    'HP_OmniGo_100': 68,
    'HP_OmniGo_120': 68,
    'HP_620LX': 75,
    'HP_Jornada_680': 73,
    'HP_Jornada_720': 73,
    'Sharp_PC1500': 65,
    'Tandy_TRS80_PC1': 57,
    'HP_75C': 64,
    'HP_71B': 55,
    'GRiD_Compass1101': 57,
    'Poqet_PC': 77,
    'Epson_PX8': 72,
    'Toshiba_Libretto_20': 88,
    'Toshiba_Libretto_50CT': 80,
    'Toshiba_Libretto_100CT': 80,
    'IBM_ThinkPad701C': 85,
    'Olivetti_Envision_P75': 86,
    'Be_BeBox': 101,
    'SGI_O2': 101,
    'Canon_Cat': 59,
    'HP_Integral': 93,
    'Nokia_9000': 66,
    'Sony_PCG_C1': 87,
    'Sharp_Zaurus_SLC700': 50,
    'Sony_CLIE_UX50': 50,
    'Sega_SC3000_Nero': 64,
    'Sega_SC3000_Bianco': 64,
    'Sega_SC3000_Rosso': 64,
    'Sega_SC3000_HNero': 64,
    'Sega_SC3000_HBianco': 64,
    'Memotech_MTX512': 79,
    'NEC_PC8001': 82,
    'Fujitsu_FM7': 98,
    'Coleco_ADAM': 75,
    'Science_of_Cambridge_MK14': 20,
    'MOS_KIM1': 23,
    'Processor_Technology_Sol20': 85,
    'Olivetti_P6060': 98,
    'Xerox_Star': 78,
    'IBM_5110_1': 71,
    'IBM_5110_2': 71,
    'IBM_5120': 71,
    'IBM_PS2_25_8086': 84,
    'IBM_PS2_25_286': 84,
    'IBM_PS2_25_SX': 84,
    'IBM_5162': 101,
    'IBM_PS2_30_286': 101,
    'IBM_PS2_35_SX': 101,
    'IBM_PS2_40SX': 101,
    'IBM_PS2_50_Z': 101,
    'IBM_PS2_53': 101,
    'IBM_PS2_55SX': 101,
    'IBM_PS2_56_SLC': 101,
    'IBM_PS2_57_SX': 101,
    'IBM_PS2_65SX': 101,
    'IBM_PS2_70_486': 101,
    'IBM_PS2_76': 101,
    'IBM_PS2_77': 101,
    'IBM_PS2_85': 101,
    'IBM_PS2_90XP': 101,
    'IBM_PS2_95XP': 101,
    'IBM_PS2_E': 84,
    'IBM_PS2_57_Ultimedia': 101,
    'IBM_PS2_56_486': 101,
    'IBM_PS2_35_SLC': 101,
    'IBM_PS2_Portable_P70': 101,
    'IBM_PS2_Portable_P75': 101,
    'IBM_5140': 77,
    'IBM_PS2_L40SX': 78,
    'IBM_PS2_CL57SX': 78,
    'IBM_PS2_N33SX': 78,
    'IBM_PS2_N51SX': 78,
    'IBM_ThinkPad_300': 78,
    'IBM_ThinkPad_700C_Mono': 84,
    'IBM_ThinkPad_720C': 84,
    'IBM_ThinkPad_750C': 84,
    'IBM_ThinkPad_755CD': 84,
    'IBM_ThinkPad_760CD': 84,
    'IBM_ThinkPad_500': 78,
    'IBM_ThinkPad_220': 81,
    'IBM_ThinkPad_850': 84,
    'IBM_ThinkPad_360': 84,
    'IBM_ThinkPad_365XD': 84,
    'IBM_ThinkPad701C_S': 85,
    'Olivetti_P6066': 98,
    'Olivetti_P602': 44,
    'Olivetti_P652': 50,
    'Olivetti_P203': 52,
    'Olivetti_ETV300': 52,
    'Olivetti_M20_BC': 72,
    'Olivetti_M24_SP': 102,
    'Olivetti_M19': 102,
    'Olivetti_M280': 102,
    'Olivetti_M250': 102,
    'Olivetti_M290_base': 102,
    'Olivetti_M290_S': 102,
    'Olivetti_M380_C': 102,
    'Olivetti_M380_XP': 102,
    'Olivetti_M300_02': 102,
    'Olivetti_M300_05': 102,
    'Olivetti_PCS_286': 102,
    'Olivetti_PCS_386SX': 102,
    'Olivetti_PCS_86': 102,
    'Olivetti_PCS_11': 102,
    'Olivetti_M4_464S': 102,
    'Olivetti_M111': 79,
    'Olivetti_M316': 96,
    'Olivetti_Quaderno_33': 64,
    'Olivetti_Philos_33_Color': 96,
    'Olivetti_Echos_44_Color': 83,
    'TRS-80_Model_II': 75,
    'TRS-80_Model_16': 75,
    'TRS-80_Model_12': 75,
    'TRS-80_Model_16B': 75,
    'Tandy_6000HD': 75,
    'TRS-80_Model_100_102': 72,
    'TRS-80_Model_100_200': 72,
    'Tandy_600': 74,
    'Tandy_1000_A': 90,
    'Tandy_1000_HD': 90,
    'Tandy_1000_EX': 90,
    'Tandy_1000_SX': 90,
    'Tandy_1000_AX': 90,
    'Tandy_1000_HX': 90,
    'Tandy_1000_TX': 90,
    'Tandy_1000_SL': 101,
    'Tandy_1000_TL': 101,
    'Tandy_1000_PC_1000': 101,
    'Tandy_1000_SL_2': 101,
    'Tandy_1000_SL_E': 101,
    'Tandy_1000_TL_2': 101,
    'Tandy_1000_TL_3': 101,
    'Tandy_1000_RL': 101,
    'Tandy_1000_RL_HD': 101,
    'Tandy_1000_RLX': 101,
    'Tandy_1000_RLX_HD': 101,
    'Tandy_1000_RSX': 101,
    'Tandy_1000_RSX_HD': 101,
    'Tandy_1400_LT': 78,
    'Tandy_2000': 90,
    'Tandy_3000': 101,
    'Tandy_Sensation': 101,
    'NEC_PC6001_Originale': 71,
    'NEC_PC6001_mkII': 71,
    'Fujitsu_FM8': 93,
    'NEC_PC6601SR': 71,
    'NEC_PC8801_PC8801': 93,
    'NEC_PC8801_PC8801FH': 93,
    'NEC_PC9801_PC9801VM': 93,
    'NEC_PC9801_PC9801RA': 93,
    'NEC_PC98DO': 93,
    'NEC_PC9821': 93,
    'Sharp_X1_X1turbo': 96,
    'Fujitsu_FM77_FM77': 93,
    'Fujitsu_FM77_FM77AV': 93,
    'Fujitsu_FM77_FM77AV40': 93,
    'Fujitsu_FMTowns_1989_FMTOWNSIIMX': 91,
    'Fujitsu_FMR50': 93,
    'Sharp_X68000_ACE': 96,
    'Sharp_X68000_EXPERT': 96,
    'Sharp_X68000_SUPER': 96,
    'Sharp_X68000_XVI': 96,
    'Sharp_X68000_X68030': 96,
    'Sharp_X1_twin': 88,
    'Sharp_MZ80A': 92,
    'Sharp_MZ2000': 93,
    'Fujitsu_FMTowns_1989_UX': 91,
    'NEC_PC8201A': 78,
    'NEC_PC8401A': 78,
    'Toshiba_T1000': 78,
    'Toshiba_T1200': 78,
    'Toshiba_T3100': 78,
    'Toshiba_T3200': 101,
    'Toshiba_T5100': 78,
    'Toshiba_T5200': 101,
    'Toshiba_T4400C': 78,
    'Toshiba_J3100SS001': 76,
    'Toshiba_Libretto_30': 88,
    'Toshiba_Libretto_70CT': 80,
    'Toshiba_Libretto_110CT': 80,
    'Compaq_Portable_Plus': 83,
    'Compaq_Portable_II': 83,
    'Compaq_Portable_III': 100,
    'Compaq_Portable_386': 100,
    'Compaq_Portable_486': 100,
    'Compaq_Portable_486c': 100,
    'Compaq_Deskpro_386_8086': 83,
    'Compaq_Deskpro_386_286': 83,
    'Compaq_Deskpro_386_386s': 101,
    'Compaq_Deskpro_386_386_25': 101,
    'Compaq_Deskpro_386_486_25': 101,
    'Compaq_Deskpro_386_XL_566': 101,
    'Compaq_LTE_Original': 78,
    'Compaq_LTE_286': 78,
    'Compaq_LTE_386s_20': 78,
    'Compaq_LTE_Lite_4_25C': 78,
    'Compaq_LTE_Elite_4_50CX': 78,
    'Compaq_LTE_5000': 78,
    'Compaq_Contura_3_25': 78,
    'Compaq_Contura_Aero_4_25': 76,
    'Compaq_Presario_425': 101,
    'Compaq_Presario_433': 101,
    'Compaq_Presario_460': 101,
    'Compaq_Presario_520CDTV': 101,
    'Compaq_Presario_850': 101,
    'Sun_3_50': 102,
    'Sun_3_80': 108,
    'Sun_SPARCstation_1_Plus': 108,
    'Sun_SPARCstation_2': 108,
    'Sun_SPARCstation_IPX': 108,
    'Sun_SPARCclassic': 118,
    'Sun_SPARCstation_LX': 118,
    'Sun_SPARCstation_5': 118,
    'Sun_Ultra_2': 118,
    'Sun_Ultra_5': 118,
    'Sun_Ultra_10': 118,
    'SGI_Indigo_R4000': 101,
    'SGI_Crimson': 101,
    'SGI_Octane_Prima': 101,
    'SGI_Octane_Due': 101,
    'SGI_O2_Plus': 101,
    'SGI_Fuel': 101,
    'SGI_Onyx': 101,
    'HP_9000_700_712_60': 102,
    'HP_9000_700_735': 102,
    'HP_9000_700_715': 102,
    'HP_9000_425t': 102,
    'HP_Visualize_B180L': 101,
    'HP_Visualize_C360': 101,
    'DEC_VAXstation_2000': 105,
    'DEC_VAXstation_3100': 105,
    'DEC_VAXstation_4000_VLC': 108,
    'DEC_DECstation_3100': 105,
    'DEC_DECstation_5000_200': 108,
    'DEC_DECstation_Personal_25': 108,
    'DEC_AlphaStation_200': 101,
    'DEC_AlphaStation_255': 101,
    'NE_Z80_Kit': 18,
    'TI_74': 62, // Inclusi Reset, Off e On. Enter è un solo tasto a L.
    'General_Processor_Modello_T': 77, // Posizioni visibili, inclusi i copritasti senza legenda.
    // fine percorsi
  };
  if (id==='General_Processor_Modello_T' || id==='TI_74') {
    const parts=id==='TI_74'?['logo','tastiera']:['logo'];
    for (const part of parts) {
      const detail=read('SVG/More/'+id+'_'+part+'.svg').toString().split('</defs>').at(-1).split('</svg>')[0].trim();
      for (const path of ['SVG/'+id+'.svg','SVG/Accesi/'+id+'_acceso.svg']) {
        const svg=read(path).toString();
        if (id==='TI_74') {
          check(detail && svg.includes(detail),path+' · differenza dal dettaglio '+part);
          continue;
        }
        // La piastrina e le verticali dei tre pannelli convergono sull'asse della calotta.
        const badge=svg.split('<g id="marchio-gp"')[1]?.split('<g id="schermo">')[0] || '';
        const corners=badge.match(/id="piastrina-gp" d="M([\d. L]+)Z"/)?.[1].split(/[ L]/).map(Number) || [];
        const [left,top,right,,r,bottom,l]=corners;
        const slope=(x,y)=>(512-x)/(5200-y);
        const aligned=(x,X)=>Math.abs(x+(bottom-top)*slope(x,top)-X)<.001;
        check(corners.length===8 && right>left && bottom>top && aligned(left,l) && aligned(right,r),
          path+' · prospettiva della piastrina GP');
        const ink=s=>s.split('<g id="sigla-gp"').at(-1).split('</g></g>').at(0).replace(/ transform="[^"]+"/g,'');
        check(ink(badge)===ink(detail),path+' · tracciati del marchio GP');
        const matrices=[...badge.matchAll(/transform="matrix\(([^)]+)\)"/g)];
        check(matrices.length===17 && matrices.every(([,m],i)=>{
          const [sx,b,dx,sy,x,y]=m.split(' ').map(Number);
          // La sigla è centrata in (95,65), i glifi del nome hanno origine sulla lettera.
          return sx>0 && sy>0 && b===0 && x>l && x<right && y>top && y<bottom &&
            Math.abs(dx/sy-slope(i?x:x+95*sx,y))<.00001;
        }),path+' · proiezione della sigla e delle lettere GP');
      }
    }
  }
  if (id==='TI_74') {
    const keyboard=read('SVG/More/TI_74_tastiera.svg').toString();
    // Le legende usano coordinate assolute locali. Anche i punti di controllo
    // delle Bézier devono stare sulla faccia piana, all'interno dello smusso.
    const keys=[...keyboard.matchAll(/<g id="tasto-\d+" aria-label="([^"]+)"[^>]*>([\s\S]*?)\n<\/g>/g)];
    check(keys.length===62 && keyboard.split('data-legenda=').length-1===115,'TI-74 · tasti e legende');
    for (const [,name,key] of keys) {
      const legends=[...key.matchAll(/<path data-legenda="[^"]+" aria-label="([^"]+)" d="([^"]+)"/g)];
      const controls=['ON','OFF','RESET'].includes(name);
      check(controls ? !legends.length : legends[0]?.[1]===name && legends.length<=2,'TI-74 · legende su '+name);
      if (controls) continue;
      const face=key.match(/<rect class="faccia" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/);
      // Entrambe le scritte di Enter sono sul braccio orizzontale.
      const area=name==='ENTER'?[3.1,58.07,82.85,27.93]:face?.slice(1).map(Number);
      check(area,'TI-74 · faccia mancante su '+name);
      if (!area) continue;
      const [x,y,w,h]=area;
      const boxes=legends.map(([,text,d])=>{
        const coords=[...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)];
        const xs=coords.map(p=>+p[1]),ys=coords.map(p=>+p[2]);
        const l=Math.min(...xs),t=Math.min(...ys),r=Math.max(...xs),b=Math.max(...ys);
        check(coords.length && /^[MLQCZ\d .-]+$/.test(d) && l>=x+2 && t>=y+2 && r<=x+w-2 && b<=y+h-2+1e-6,
          'TI-74 · legenda sul bordo del tasto '+name+' · '+text);
        return {l,t,r,b};
      });
      if (boxes.length===2) {
        const [a,b]=boxes;
        check(a.r+1<=b.l || a.b+1<=b.t,'TI-74 · legende sovrapposte su '+name);
      }
    }
  }
  if (id==='Sharp_X1_twin') {
    const panel=machine=>read('SVG/More/'+machine+'_frontale.svg').toString().split('</defs>').at(-1).trim();
    check(panel(id)===panel('Sharp_X1Twin_PCE'),'Frontale CZ-830C diverso tra Computer e Console');
    for (const source of ['SVG/'+id+'.svg',expectedViews[id].path]) {
      const drawing=read(source).toString();
      const keys=[...drawing.matchAll(/<g transform="matrix\(([^)]+)\)"><g id="(?:kb-)?tasto-(\d+)">/g)];
      check(keys.length===seriesKeys[id],'Tasti X1 twin in prospettiva · '+source);
      // Le ascisse dei tasti sono assolute sul piano di 390 mm. La fuga
      // orizzontale è centrata e le righe conservano la stessa inclinazione.
      for (const [,matrix,key] of keys) {
        const [sx,b,dx,sy,tx,ty]=matrix.split(' ').map(Number);
        check(sx>0 && sy>0 && b===0 && Math.abs(tx-195*(1-sx)-dx*ty/(sy-.706*sx))<.001,
          'Proiezione X1 twin · '+source+' / '+key);
      }
    }
  }
  if (id==='MOS_KIM1' || id==='Science_of_Cambridge_MK14') {
    const kim=id==='MOS_KIM1';
    const svg=read('SVG/'+id+'.svg').toString();
    const powered=read('SVG/Accesi/'+id+'_acceso.svg').toString();
    const detail=key=>read('SVG/More/'+id+'_'+key+'.svg').toString().split('</defs>').at(-1).split('</svg>')[0].trim();
    const pcb=detail('circuito');
    const expected=kim?[1,8,10,0,3]:[0,5,7,4,2];
    for (const [i,n] of [8,14,16,18,40].entries()) {
      check(pcb.split('data-package="DIP-'+n+'"').length-1===expected[i],id+' · integrati DIP-'+n);
    }
    const contacts=kim?{P1:22,P2:22,J1:15}:{'bordo-1B':32,'bordo-1A':16};
    for (const [name,n] of Object.entries(contacts)) {
      check(pcb.includes('id="'+name+'" data-contatti="'+n+'"'),id+' · contatti del connettore '+name);
    }
    const chips=[...pcb.matchAll(/data-package="DIP-40"[^>]*aria-label="([^"]+)"><g transform="translate\(([\d.]+) ([\d.]+)\) rotate\((\d+)\)/g)]
      .sort((a,b)=>a[3]-b[3]).map(m=>m[1]+' '+m[4]);
    const positions=kim?['U1 · MCS 6502 180','U3 · MCS 6530 0','U2 · MCS 6530 0']:['IC8 · INS8154N 0','IC1 · INS8060N 0'];
    check(chips.join()===positions.join(),id+' · ordine dall’alto e orientamento dei DIP a 40 pin');
    const display=detail('schermo');
    check(kim?display.split('aria-label="MAN 72"').length===7:display.split('id="lente-').length===9,id+' · cifre del display');
    check(svg.includes(display),id+' · display diverso dal dettaglio');
    for (const drawing of [svg,powered]) {
      check(drawing.includes(pcb) && drawing.includes(detail('tastiera')),id+' · circuito o tastiera diversi dai dettagli');
    }
  }
  if (id==='NE_Z80_Kit') {
    const base='SVG/More/NE_Z80_Kit_';
    const cpu=read(base+'circuito.svg').toString();
    const panel=read(base+'tastiera.svg').toString();
    // Conteggio degli integrati per numero di piedini, lato componenti.
    for (const [svg, expected, board] of [[cpu,[6,1,2,4,1,1],'LX.382'],[panel,[3,1,0,0,0,0],'LX.384']]) {
      const packages=[14,16,18,20,24,40].map(n=>svg.split('data-package="DIP-'+n+'"').length-1);
      check(packages.every((count,i)=>count===expected[i]),'Numero o piedinatura degli integrati · '+board);
    }
    check(panel.split('aria-label="TIL 321"').length===9,'LX.384 · otto display');
    const svg=read('SVG/'+id+'.svg').toString();
    for (const detail of [cpu,panel]) {
      const body=detail.split('</defs>').at(-1).split('</svg>')[0].trim();
      check(svg.includes(body),'Kit Z80 · difformità tra le schede e la vista completa');
    }
  }
  // L'intera matrice deve restare in primo piano, anche a schermo acceso.
  if (id==='Olivetti_Echos_44_Color' || id==='Compaq_Contura_Aero_4_25') {
    const keyboard=read('SVG/More/'+id+'_tastiera.svg').toString().split('</defs>').at(-1).split('</svg>')[0].trim();
    for (const file of ['SVG/'+id+'.svg', 'SVG/Accesi/'+id+'_acceso.svg']) {
      const drawing=read(file).toString();
      const last=drawing.indexOf(keyboard);
      check(last>=0 && /^(?:\s*<\/g>)*\s*<\/svg>\s*$/.test(drawing.slice(last+keyboard.length)),
        'Elemento sovrapposto alla tastiera · '+file);
    }
  }
  if (seriesKeys[id]) {
    const keys=read('SVG/More/'+id+'_tastiera.svg').toString().match(/id="tasto-\d+"/g);
    check(keys?.length===seriesKeys[id],'Numero tasti · '+id);
  }
  const philipsKeys = {
    'Philips_P2000T': 74,
    'Philips_P2000M': 74,
    'Philips_P2000C': 93,
    'Philips_VG5000_Philips': 63,
    'Philips_VG5000_Radiola': 63,
    'Philips_VG5000_Schneider': 63,
    'Philips_VG-8000_Philips': 72,
    'Philips_VG-8000_Phonola': 72,
    'Philips_VG-8010_Philips': 72,
    'Philips_VG-8010_Phonola': 72,
    'Philips_VG-8010_FR': 72,
    'Philips_VG-8020_Phonola': 73,
    'Philips_NMS8220': 73,
    'Philips_VG-8235_Philips': 73,
    'Philips_VG-8235_Phonola': 73,
    'Philips_NMS8245_Philips': 73,
    'Philips_NMS8245_Phonola': 73,
    'Philips_NMS8250_8255': 89,
    'Philips_NMS8280_Philips': 89,
    'Philips_NMS8280_Phonola': 89,
    'Philips_NMS8280_Singolo': 89,
    'Philips_NMS8250': 89,
    'Philips_YES': 93,
  };
  if (id.startsWith('Philips_NMS9100_') || philipsKeys[id]) {
    const expected = philipsKeys[id] || (id.includes('_XT_') ? 83 : 101);
    const keys = read('SVG/More/'+id+'_tastiera.svg').toString().match(/id="tasto-\d+"/g);
    check(keys?.length === expected, 'Numero tasti Philips · '+id);
  }
  const ibmKeys={IBM_PS2_30:101,IBM_PS2_50:101,IBM_PS2_60:101,IBM_PS2_70:101,IBM_PS2_80:101,IBM_5150:83,IBM_5160:83,IBM_5155:83,IBM_PCjr_4860:62,IBM_5170:84};
  if (ibmKeys[id]) check((read('SVG/More/'+id+'_tastiera.svg').toString().match(/id="tasto-\d+"/g)||[]).length===ibmKeys[id],'Numero tasti IBM · '+id);
  if (/^Sun_(SPARCstation_(10|20)|Ultra_1)$/.test(id))
    check((read('SVG/More/'+id+'_tastiera.svg').toString().match(/id="tasto-\d+"/g)||[]).length===118,'Tastiera Type 5 · '+id);
  const sharpKeys={Sharp_MZ80K:78,Sharp_MZ80B:92,Sharp_MZ2500:98,Sharp_MZ721:69,Sharp_MZ821:69,Sharp_X68000:113,Sharp_X1:96,Sharp_CompactXVI:96};
  if (sharpKeys[id]) check((read('SVG/More/'+id+'_tastiera.svg').toString().match(/id="tasto-\d+"/g)||[]).length===sharpKeys[id],'Numero tasti Sharp · '+id);
  if (id==='Sharp_MZ80B' || id==='Sharp_MZ2500') {
    const builtIn=id==='Sharp_MZ80B';
    // Asse e orizzonte nel piano locale della tastiera. Il secondo asse
    // della matrice di ciascun tasto deve puntare verso la stessa fuga.
    const axis=builtIn ? 225 : 205;
    const horizon=builtIn ? -217*.645/.12 : -196*.61*.965/.09;
    const sources=['SVG/'+id+'.svg'];
    if (!builtIn) {
      check(expectedViews[id].display==='Sharp1D22','CRT dedicato all’MZ-2500');
      sources.push(expectedViews[id].path);
      const screen=read(powered[expectedViews[id].path].path).toString();
      check(/id="crt-lamp"[^>]+fill="#62ff5a"/.test(screen),'Spia del monitor MZ-1D22');
      check((screen.match(/fill="#62ff5a"/g)||[]).length===2,'Spie di alimentazione MZ-2500 e CRT');
    }
    for (const file of sources.flatMap(source=>[source,powered[source].path])) {
      if (builtIn) checkSymmetry(file,['profilo-scocca','profilo-labbro','profilo-zoccolo','tetto']);
      const drawing=read(file).toString();
      const keys=[...drawing.matchAll(/<g transform="matrix\(([^)]+)\)"><g id="(?:kb-)?tasto-(\d+)" data-width="([^"]+)">/g)];
      check(keys.length===sharpKeys[id],'Numero di tasti in prospettiva · '+file);
      for (const [,matrix,key,width] of keys) {
        const [sx,b,dx,sy,x,y]=matrix.split(' ').map(Number);
        const slope=(x+sx*Number(width)/2-axis)/(y-horizon);
        check(sx>0 && sy>0 && b===0 && Math.abs(dx/sy-slope)<.00003,
          'Fuga della tastiera · tasto '+key+' · '+file);
      }
    }
  }
  if (/^Sharp_MZ(80K|721|821)$/.test(id)) {
    const profiles=['profilo-scocca','profilo-labbro','profilo-zoccolo'];
    if (id!=='Sharp_MZ80K') profiles.push('profilo-superiore','profilo-fascia','profilo-prese');
    const base='SVG/'+id+'.svg';
    for (const file of [base,powered[base]?.path].filter(Boolean)) {
      checkSymmetry(file,profiles);
      const drawing=read(file).toString();
      if (id==='Sharp_MZ80K') checkMZ80K(drawing,file);
      if (id==='Sharp_MZ821') {
        for (const name of ['griglia-46x16','feritoie-66','feritoie-18','copritasto-neutro'])
          check(drawing.includes('id="'+name+'"'),'MZ-821 · '+name+' · '+file);
      }
    }
  }
  if (['Sharp_MZ2500','Sharp_X1','Sharp_X68000','Sharp_CompactXVI'].includes(id)) {
    const view=read(expectedViews[id].path).toString();
    check(view.match(/id="kb-tasto-\d+"/g)?.length===sharpKeys[id],'Tastiera Sharp con monitor · '+id);
    if (id==='Sharp_CompactXVI') check(expectedViews[id].display==='Sharp608','CRT del Compact XVI');
  }
  const smallPet=/^Commodore_(PET_2001|CBM_30|CBM_40)/.test(id);
  const solid=smallPet || /^Commodore_(PET_40(16|32)|CBM_80(32|96)|SuperPET|MMF_9000)$/.test(id);
  const swivel=id.startsWith('Commodore_CBM_8096SK_') || /^Commodore_CBM_(128_80|256_80|7[12]0|8032SK|8296D?)$/.test(id);
  const portablePPC=id.startsWith('Amstrad_PPC');
  const portableLCD=portablePPC || (home[id]==='percorso' && !expectedViews[id]) || home[id]==='pocket' || [
      "Commodore_C386SX_LT",
      "Olivetti_M22",
      "NE_Z80_Video",
      "NE_Z80_Kit",
      "General_Processor_Modello_T",
      "Olivetti_P6040",
      "TI_74",
      "TI_CC40",
    'Amstrad_NC100', 'Amstrad_NC150', 'Amstrad_NC200', 'Amstrad_ALT286', 'Amstrad_ALT386SX', 'Amstrad_ACL386SX', 'Amstrad_ANB386SX', 'Amstrad_PDA600',
    'TRS-80_Model_100','Epson_HX20','Toshiba_T1100','IBM_ThinkPad_700C'].includes(id);
  const fmUX=id==='Fujitsu_FMTowns_1989_UX';
  const integrated=portableLCD || fmUX || gameSystems[id]?.[1]===null || ['Cambridge_Z88','Sharp_MZ80K','Sharp_MZ80B'].includes(id) || ['Amstrad_Integra','Computer_Devices_DOT','Kaypro_II','Compaq_Portable','IBM_5155','Philips_P2000C','Xerox_Alto','IBM_5100','HP_85'].includes(id) || ['Olivetti_Quaderno','Olivetti_M10','Olivetti_M15','Olivetti_M15Plus','Olivetti_M21'].includes(id) || id.startsWith('Osborne_') || solid || swivel || id.startsWith('Amstrad_PCW_') || id==='Acorn_A4' ||
    /^TRS-80_(M[34]_|4[PD]$)/.test(id) || /^Commodore_(Educator_64|SX-64)/.test(id);
  if (/^Commodore_(B128|CBM_(128_80|256_80|610|7[12]0))$/.test(id)) {
    const keys=read('SVG/'+id+'.svg').toString().match(/id="tasto-b[0-9]+"/g);
    check(keys?.length===94,'CBM-II · Tastiera incompleta · '+id);
  }
  if(!integrated) modular.push(id);
  const source=integrated?'SVG/'+id+'.svg':expectedViews[id]?.path;
  if (/^TRS-80_(M[34]_|4D$)/.test(id)) {
    for (const path of [source,powered[source]?.path].filter(Boolean))
      checkSymmetry(path,['scocca','vano-tasti','bordo-frontale']);
  }
  if (id.startsWith('Commodore_PET_2001_')) {
    check((read(source).toString().match(/id="tasto-ch-/g) || []).length === 73, 'PET 2001 · 73 tasti · '+id);
  }
  if (smallPet) {
    for (const path of [source,powered[source]?.path,'SVG/More/'+id+'_targhetta.svg'].filter(Boolean))
      checkSymmetry(path,['cartiglio']);
  }
  if (solid) {
    for (const path of [source,powered[source]?.path].filter(Boolean))
      checkSymmetry(path,['scocca','cornice','fascia','piano-tasti','bordo-frontale','zoccolo']);
  }
  if (swivel) {
    const disk=id==='Commodore_CBM_8296D';
    const panels=['fascia'];
    if (disk) panels.push('testata');
    else if (!/^Commodore_CBM_80(32|96)SK/.test(id)) panels.push('inserto');
    const part='SVG/More/'+id+'_';
    const views=[source,part+'monitor.svg',part+'targhetta.svg'];
    if (disk) views.push(part+'lettore.svg');
    for (const view of views) {
      const profiles=view===source || view===part+'monitor.svg' ? ['scocca','cornice',...panels] : panels;
      checkSymmetry(view,profiles);
      if (powered[view]) checkSymmetry(powered[view].path,profiles);
    }
  }
  if (id.startsWith('Commodore_Educator_64')) {
    for (const path of [source,powered[source]?.path].filter(Boolean))
      checkSymmetry(path,['scocca','cornice','fascia','piano-tasti','promemoria','bordo-frontale','zoccolo']);
  }
  if (id==='NeXTcube_Dimension') {
    check(read(powered[source].path).toString().includes('NeXTdimension · gradazioni RGB'), 'Secondo monitor NeXTdimension spento');
  }
  const p=homeScene(id);
  checkScreen(source, p);
  const {label}=p;
  check(powered[source]?.label===label && !!powered[source]?.thumb,'Schermo mancante · '+id);
  if(integrated) check(powered['SVG/More/'+id+(portableLCD || fmUX || gameSystems[id] || ['Acorn_A4','Olivetti_Quaderno','Cambridge_Z88'].includes(id)?'_schermo.svg':'_monitor.svg')]?.label===label,'Dettaglio monitor · '+id);
}
compare(Object.keys(expectedViews).sort(), modular.sort(), 'Computer con monitor esterno');
for (const path of [...svg,...thumbs]) {
  const id = path.slice(path.lastIndexOf('/') + 1, path.lastIndexOf('.'));
  check(drawings.has(id), 'File senza modello · ' + path);
}
for (const path of parts) check(usedParts.has(path), 'Dettaglio irraggiungibile · ' + path);

for (const warning of warnings) console.warn('Avviso · ' + warning);
for (const error of errors) console.error('Errore · ' + error);
if (errors.size) process.exitCode = 1;
else console.log('OK ·', list.length, 'schede,', svg.length, 'disegni,', parts.length,
  'dettagli,', Object.keys(assetVersions).filter(path=>path.endsWith('.webp')).length, 'anteprime WebP,', monitorPaths.length/2, 'viste con monitor,', drawings.size, 'sistemi accendibili');
