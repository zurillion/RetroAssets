import {consoleMode,consoleScreen} from './console-screen.mjs';
import {z88Mode,z88Screen} from './z88-desktop.mjs';
import {unixMode,unixScreen} from './unix-desktop.mjs';
import {armScreen, armMode} from './acorn-desktop.mjs';
import {bitmap,fixed} from './screen-type.mjs';
import {home} from './home-systems.mjs';

const black='#000000',white='#ffffff',phosphor='#81fa84',paper='#cdcdcd';
const profiles={
  cbpc1:['PC-I · MS-DOS',80,25,'#d7d9de',black,black],
  cbpc10:['PC 10-II · MS-DOS',80,25,'#dedede',black,black],
  cbpc20:['PC 20-III · MS-DOS',80,25,'#dedede',black,black],
  c386lt:['C386SX-LT · MS-DOS',80,25,'#d9e8ff','#183d95','#183d95',8,16],
  p6040:['P 6040 · LED',16,1,'#ff5538','#2b0d13','#2b0d13',6],
  gpt:['Modello T · Avvio',64,16,'#abffcd','#26362b','#26362b',6,12],
  nekit:['LX.384 · Monitor',8,1,'#ff4226','#42141f','#42141f'],
  nevideo:['LX.388 · BASIC',32,16,'#85f1b3','#203936','#203936'],
  olm22:['M22 · Dimostrazione',80,25,'#304b40','#748958','#748958'],
  ti79:['TI-99/4',32,24,'#15141c','#42ebf5','#42ebf5'],
  cc40:['CC-40 · BASIC',31,1,'#243636','#8d9d89','#8d9d89',6],
  ti74:['TI-74 · BASIC',31,1,'#47505b','#b7bfbd','#b7bfbd',6],
  exidy:['Exidy Standard Monitor',64,30,'#e6e9eb','#16191b','#16191b'],
  lynx48:['Lynx BASIC',32,31,white,black,black],
  einstein:['Tatung MOS',40,24,white,'#382ea1','#382ea1',6],
  sord:['Sord BASIC-I',32,24,white,'#254397','#254397'],
  alto:['Xerox Alto · Executive',76,101,black,'#eceee3','#eceee3',8,8],
  ibm5100:['IBM 5100 · BASIC',64,16,'#c8e9ff','#111818','#111818',8,12],
  hp85:['HP-85 · BASIC',32,16,'#d7f0ff','#10151b','#10151b',8,12],
  pc88:['N88-BASIC',80,25,white,black,black,8,8],
  pc98:['N88-BASIC(86)',80,25,white,black,black,8,16],
  fmt:['FM TOWNS · CD-ROM',80,30,white,'#112978','#112978',8,16],
  cpPort:['Compaq Portable · MS-DOS',80,25,phosphor,'#101810','#101810',8,14],
  cp386:['Compaq Deskpro · MS-DOS',80,25,'#cccccc',black,black,8,14],
  ta1000:['Tandy 1000 · MS-DOS',80,25,'#cccccc',black,black,8,8],
  am1512:['Amstrad PC1512 · MS-DOS',80,25,'#cccccc',black,black,8,8],
  model100:['TRS-80 Model 100 · ROM',40,8,'#28352a','#899675','#899675',6,8],
  hx20:['HX-20 · Menu',20,4,'#293332','#8d9476','#8d9476',6,8],
  t1100:['T1100 · MS-DOS',80,25,'#253932','#88a998','#88a998',8,8],
  tp700:['ThinkPad 700C · VGA',80,60,black,'#047c82','#047c82',8,8],
  kay:['Kaypro II · CP/M',80,24,phosphor,'#0e2017','#0e2017',8,10],
  bk10:['BK-0010 · FOCAL',64,16,'#ebeeee','#111519','#111519',8,16],
  pc85:['PC85 · BASIC',64,16,phosphor,'#101810','#101810',8,16],
  am20:['PC20 / PC200 · MS-DOS',80,25,'#cccccc',black,black,8,8],
  amVga:['Amstrad · MS-DOS',80,25,'#cccccc',black,black,8,16],
  ppc:['PPC · MS-DOS',80,25,'#25391e','#86a357','#86a357',8,8],
  amHD:['Amstrad PC1512 · MS-DOS',80,25,'#cccccc',black,black,8,8],
  amEga:['Amstrad PC1640 · EGA',80,25,'#cccccc',black,black,8,14],
  amHD640:['Amstrad PC1640 · EGA',80,25,'#cccccc',black,black,8,14],
  pcw8512:['CP/M Plus · 90 × 32 · due unità',90,32,'#7bfab0','none','none'],
  pcw9256:['CP/M Plus · 90 × 32 · bianco',90,32,'#f3f5ef','none','none'],
  anne:['PcW 16 · Rosanne',80,60,black,'#eceee9','#eceee9',8,8],
  megaPC:['Mega PC · MS-DOS',80,25,'#cccccc',black,black,8,16],
  integra:['Integra · Windows 95',80,60,black,'#087f80','#087f80',8,8],
  dot83:['DOT · MS-DOS',132,25,'#9ccdf7','#111d25','#111d25',8,12],
  nc100:['NC100 · Notepad',80,8,'#24302e','#9ba480','#9ba480',6,8],
  nc150:['NC150 · Notepad',80,8,'#28312f','#a1a781','#a1a781',6,8],
  nc200:['NC200 · Notebook',80,16,'#202d2a','#a5b789','#a5b789',6,8],
  alt:['ALT · MS-DOS',80,25,'#b3ddfc','#2b5178','#2b5178',8,16],
  acl:['ACL · MS-DOS',80,25,'#efefed','#19191f','#19191f',8,16],
  anb:['ANB · MS-DOS',80,25,'#ced4dd','#394553','#394553',8,16],
  pda600:['PenPad · Diary',30,40,'#263023','#979c79','#979c79',8,8],
  amDisk:['Amstrad · MS-DOS da floppy',80,25,'#cccccc',black,black,8,16],
  amFive:['Amstrad · MS-DOS 5.0',80,25,'#cccccc',black,black,8,16],
  amDesktop:['Amstrad Desktop',80,60,white,'#332c74','#332c74',8,8],
  amWin31:['Windows · Program Manager',80,60,black,'#027c80','#027c80',8,8],
  vg5:['VG 5000 µ · BASIC',40,25,white,black,black,8,10],
  p2t:['Philips Cassette BASIC 1.1 NL',40,24,'#eeeeee',black,black,8,16],
  p2m:['CP/M · 80 colonne',80,24,phosphor,'#061b12','#061b12',8,12],
  p2c:['P2000C · CP/M',80,24,'#72ffce','#03241f','#03241f',8,12],
  pYes:['DOS Plus · Philips :YES',80,25,'#ededed','#121720','#121720',8,10],
  nmsXT:['MS-DOS 3.21 · Philips XT',80,25,'#cccccc',black,black,8,8],
  nmsAT:['MS-DOS 3.30 · Philips AT',80,25,'#cccccc',black,black,8,8],
  mz80b:['Sharp SB-1510 · BASIC SB-5510',40,25,'#79f8bd','#0d1915','#0d1915'],
  mz2500:['Super MZ · IPL',80,25,white,'#050519','#050519',8,16],
  mz80:['Sharp SP-1002',40,25,'#b7f4ff','#090f15','#090f15'],
  mz721:['Sharp 1Z-013A',40,25,white,'#0000bb','#0000bb'],
  mz821:['Sharp 9Z-504M',40,25,white,'#0000cc','#0000cc'],
  sx1:['Hu-BASIC · X1',40,25,white,black,black],
  sx68:['Human68k · 1.0',96,32,white,black,black,8,16],
  sxvi:['Human68k · 2.03',96,32,white,black,black,8,16],
  psmc:['PC DOS 3.30 · MCGA',80,25,'#ddd',black,black,8,16],
  psvga:['PC DOS 3.30 · VGA',80,25,'#ddd',black,black,9,16],
  ps70:['PC DOS 3.30 · VGA',80,25,'#ddd',black,black,9,16],
  ps386:['PC DOS 3.30 · VGA',80,25,'#ddd',black,black,9,16],
  iPC:['PC DOS 1.10 · MDA',80,25,'#58ff77','#031608','#031608',9,14],
  iXT:['PC DOS 2.00 · CGA',80,25,'#aaaaaa',black,black,8,8],
  iJR:['Cartridge BASIC · 40 colonne',40,25,white,black,black,8,8],
  iPT:['PC DOS 2.10 · CGA ambra',80,25,'#ffb748','#120901','#120901',8,8],
  iAT:['PC DOS 3.00 · EGA',80,25,'#aaaaaa',black,black,8,14],
  mxsony:['MSX BASIC 1.0',40,24,white,'#2525d4','#2525d4',6],
  mxyam:['MSX BASIC 1.0',40,24,white,'#2525d4','#2525d4',6],
  mxplain:['MSX BASIC 2.0',40,24,white,'#2525d4','#2525d4',6],
  mx16:['MSX BASIC 1.0',40,24,white,'#2525d4','#2525d4',6],
  mxnl:['MSX BASIC 2.1',40,24,white,'#2525d4','#2525d4',6],
  mxjp:['MSX BASIC 2.0',40,24,white,'#2525d4','#2525d4',6],
  mxwx:['MSX BASIC 3.0',40,24,white,'#2525d4','#2525d4',6],
  mxgt:['MSX BASIC 4.1',40,24,white,'#2525d4','#2525d4',6],
  om10:['M10 · menu ROM',40,8,'#283121','#929976','#929976',6,8],
  om20:['PCOS · 64 colonne',64,16,'#e9f4ff','#111615','#111615',8,16],
  om28:['MS-DOS 3.10 · Olivetti',80,25,'#e6e9e2','#171d1d','#171d1d',8,16],
  om240:['MS-DOS 3.30 · Olivetti',80,25,phosphor,'#062315','#062315',8,16],
  quaderno:['MS-ROM DOS 5.0 · LCD DCGA',80,25,'#292c46','#939675','#939675',8,16],
  om24:['MS-DOS · 80 colonne',80,25,phosphor,'#062315','#062315',8,16],
  om21:['MS-DOS · ambra',80,25,'#ffc34f','#16110a','#16110a',8,16],
  om15:['MS-DOS 3.20 · LCD',80,25,'#242911','#97a939','#97a939',8,8],
  om15plus:['MS-DOS 3.30 · LCD retroilluminato',80,25,'#1c2a22','#bbca8d','#bbca8d',8,8],
  opc1:['MS-DOS · CGA',80,25,phosphor,'#062315','#062315',8,8],
  ep64:['IS-BASIC · Sixty Four',40,25,'#00ffd7',black,black,8,9],
  ep128:['IS-BASIC · One Two Eight',40,25,'#00ffd7',black,black,8,9],
  trs3:['Model III BASIC · 64 × 16 caratteri',64,16,'#e1faff','none','none',8,12],
  trs4:['TRSDOS 6.2.1 · 80 × 24 caratteri',80,24,'#edf4ff','#111618','#111618',8,10],
  trs4p:['TRSDOS 6.2.1 · 80 × 24 caratteri',80,24,'#73fca5','#091715','#091715',8,10],
  trs4d:['DeskMate · 80 × 24 caratteri',80,24,'#83ff75','#0c170f','#0c170f',8,10],
  to9:['TO9 · menu principale',40,25,'#14223a','#cdfbe8','#cdfbe8'],
  to9p:['TO9+ · BASIC 512',40,25,'#14223a','#a7ebf8','#a7ebf8'],
  mo6:['MO6 · BASIC 128',40,25,'#14223a','#90e0ed','#90e0ed'],
  to8:['TO8 · BASIC 512',40,25,'#14223a','#a7ebf8','#a7ebf8'],
  to8d:['TO8D · BASIC 512',40,25,'#14223a','#a7ebf8','#a7ebf8'],
  mo5nr:['MO5NR · Nanoréseau',40,25,'#14223a','#accaef','#accaef'],
  mo5:['MO5 · BASIC 1.0',40,25,'#18258d','#37d6e7','#37d6e7'],
  to7:['TO7 · BASIC 1.0',40,25,'#192697','#48d4ec','#48d4ec'],
  to70:['TO7/70 · MEMO7 BASIC 1.0',40,25,'#16202a','#72cacc','#72cacc'],
  pc128:['PC 128 · menu iniziale SIMIV',40,25,'#232184','#c5c6ff','#c5c6ff',8,8],
  prodest:['Prodest · scena pubblicitaria ricostruita',40,32,'#214570','#93bbd7','#93bbd7',8,8],
  usbasic:['BBC BASIC III · MODE 1 USA',40,25,white,black,black,8,8],
  dosplus:['DOS Plus · testo',80,25,white,black,black,8,10],
  domesday:['BBC Domesday · grafica su videodisco',320,256,white,black,black,1,1],
  atom:['Acorn Atom · testo 32 × 16',32,16,white,black,black,8,12],
  cbm:['Commodore 64 BASIC V2',40,25,'#887ecb','#50459b','#887ecb'],
  green:['Commodore BASIC V2 · fosfori verdi',40,25,phosphor,'#0e271a','#40804a'],
  pet:['Commodore BASIC V2 · verde su nero',40,25,phosphor,black,black],
  sx:['SX-64 BASIC V2.0',40,25,'#3839ab',white,'#67ddea'],
  max:['MAX BASIC · cartuccia',40,25,'#887ecb','#50459b','#887ecb'],
  vic:['CBM BASIC V2',22,23,'#2118ae',white,'#65dbd7'],
  ted:['Commodore BASIC V3.5',40,25,'#333496',white,'#8281ce'],
  c128:['Commodore BASIC V7.0',40,25,'#9ad284','#4a4a4a','#9ad284'],
  vdc:['BASIC V7.0 · VDC RGBI',80,25,'#55ffff',black,black],
  woz:['Apple-1 · Woz Monitor',40,24,white,black,black,7],
  integer:['Integer BASIC',40,24,white,black,black,7],
  a2plus:['Applesoft BASIC · Disk II',40,24,white,black,black,7],
  sos:['SOS · Business BASIC',80,24,phosphor,black,black,7],
  sosPlus:['SOS · System Utilities',80,24,phosphor,black,black,7],
  gs:['IIGS · Avvio senza disco',40,24,white,'#181ab0','#181ab0',7],
  apple:['Applesoft BASIC · fosfori verdi',40,24,phosphor,black,black,7],
  color:['Applesoft BASIC',40,24,white,black,black,7],
  memo:['Atari Memo Pad',40,24,'#ace8ff','#123fa8',black],
  test:['Atari Self Test',40,24,'#ffcb36','#084603',black],
  atari:['Atari BASIC',40,24,'#ace8ff','#123fa8',black],
  b128:['Commodore BASIC 128 · 80 colonne',80,25,'#f1f3ed','#19191c','#19191c'],
  b610:['Commodore BASIC 128 · 80 colonne',80,25,'#7effa1','none','none'],
  b710:['Commodore BASIC 128 · 80 colonne',80,25,'#7efd92','none','none',8,16],
  b720:['Commodore BASIC 256 · 80 colonne',80,25,'#7efd92','none','none',8,16],
  petN8:['Commodore BASIC 2 · 8 KB',40,25,'#91f7b3','none','none'],
  petN16:['Commodore BASIC 2 · 16 KB',40,25,'#91f7b3','none','none'],
  petN32:['Commodore BASIC 2 · 32 KB',40,25,'#91f7b3','none','none'],
  petNBusiness:['Commodore BASIC 2 · Business',40,25,'#91f7b3','none','none'],
  petOrig:['Commodore BASIC 1 · 8 KB',40,25,'#e6f4ff','none','none'],
  petJapan:['Commodore BASIC · Giappone',40,25,'#8efab1','none','none'],
  petFour8:['Commodore BASIC 4.0 · 8 KB',40,25,'#78faa4','none','none'],
  petFour16:['Commodore BASIC 4.0 · 16 KB',40,25,'#78faa4','none','none'],
  petFour32:['Commodore BASIC 4.0 · 32 KB',40,25,'#78faa4','none','none'],
  petFourB:['Commodore BASIC 4.0 · Business',40,25,'#78faa4','none','none'],
  pet40:['Commodore BASIC 4.0 · 40 colonne',40,25,'#78faa4','none','none'],
  petPascal:['Waterloo microPascal 1.1 · 6809',80,25,'#78faa4','none','none',8,10],
  pet80:['Commodore BASIC 4.0 · 80 colonne',80,25,'#78faa4','none','none',8,10],
  pcw8256:['CP/M Plus · 90 × 32 · verde',90,32,'#7bfab0','none','none'],
  pcw9512:['CP/M Plus · 90 × 32 · bianco',90,32,'#f3f5ef','none','none'],
  cpcplus:['Cartuccia di sistema · v4',40,25,'#ffff80','#000080','#000080'],
  cpc664:['Locomotive BASIC 1.1 · v2',40,25,'#ffff80','#000080','#000080'],
  cpc6128:['Locomotive BASIC 1.1 · v3',40,25,'#ffff80','#000080','#000080'],
  cpc:['Locomotive BASIC 1.0',40,25,'#ffff80','#000080','#000080'],
  bbc:['BBC BASIC · MODE 7',40,25,white,black,black,12,20],
  electron:['BBC BASIC · MODE 6',40,25,white,black,black,8,10],
  oric:['Oric BASIC 1.0',40,28,black,white,black,6],
  atmos:['Oric BASIC 1.1',40,28,black,white,black,6],
  ace:['Jupiter ACE · FORTH',32,24,white,black,black],
  strat:['Hyper-Basic · esempio',40,28,white,black,black,6],
  occ1:['CP/M 2.2 · 52 × 24',52,24,'#e1f4ff','#161e23','none',8,10],
  occ2:['CP/M Plus · 80 × 24',80,24,'#ffb75a','#241a12','none',8,10],
  occ4:['Osborne 4 · 80 × 24',80,24,'#ffad50','#251811','none',8,10],
  dragon:['Dragon BASIC',32,16,'#032d09','#00ff00',black,8,12],
  mc10:['Microcolor BASIC 1.0',32,16,'#063210','#00ff00',black,8,12],
  coco3:['Extended Color BASIC 2.0',32,16,'#063210','#00ff00',black,8,12],
  coco:['Color BASIC',32,16,'#063210','#00ff00',black,8,12],
  extended:['Extended Color BASIC',32,16,'#063210','#00ff00',black,8,12],
  level1:['Level I BASIC',64,16,white,black,black,6,12],
  level2:['Level II BASIC',64,16,white,black,black,6,12],
  ti:['TI Home Computer',32,24,'#15141c','#42ebf5','#42ebf5'],
  msx:['MSX BASIC 1.0',40,24,white,'#2525d4','#2525d4',6],
  zx80:['Sinclair BASIC 4K · B/N',32,24,black,white,white],
  zx81:['Sinclair BASIC 8K · B/N',32,24,black,white,white],
  uk:['Sinclair BASIC 48K',32,24,black,paper,paper],
  timex:['Timex BASIC',32,24,black,paper,paper],
  menu:['Menu Spectrum 128K',32,24,black,paper,paper],
  tape:['Menu Spectrum +2',32,24,black,paper,paper],
  ab:['Menu Spectrum +2A/B',32,24,black,paper,paper],
  disk:['Menu Spectrum +3',32,24,black,paper,paper],
  ql:['Sinclair QDOS',64,32,white,black,black]
};
profiles.plus=profiles.ted;
profiles.cart=['Atari BASIC · cartuccia',...profiles.atari.slice(1)];
profiles.compact=profiles.apple;

import {nextMode,nextScreen} from './next-desktop.mjs';

import {percorsoMode,percorsoScreen} from './percorsi-desktop.mjs';
import {pocketMode,pocketScreen} from './pocket-desktop.mjs';

export function sceneInfo(id) {
  if (home[id]==='percorso') return percorsoMode(id);
  if (home[id]==='pocket') return pocketMode(id);
  const key=home[id];
  if (consoleMode(key)) return consoleMode(key);
  if (key==='z88') return z88Mode;
  if (unixMode(key)) return unixMode(key);
  if (id.startsWith('NeXT')) return nextMode(id,key);
  if (armMode(id,key)) return armMode(id,key);
  const [name,cols,rows,fg,bg,border,cw=8,ch=8]=profiles[key];
  // Sull'Alto sono visibili 606 dei 608 bit allocati per ogni riga.
  const w=key==='alto'?606:cw*cols,h=ch*rows;
  const mode=key==='bbc'?'40 × 25 caratteri':key==='electron'?'320 × 200 · 25 righe':w+' × '+h;
  return {key,cols,rows,fg,bg,border,cw,ch,w,h,label:name+' · '+mode};
}

// Il passo dei caratteri e il rapporto dei pixel sono indipendenti.
export function raster(id,internal) {
  if (home[id]==='percorso') return percorsoScreen(id);
  if (home[id]==='pocket') return pocketScreen(id);
  if (consoleMode(home[id])) return consoleScreen(home[id],internal);
  if (home[id]==='z88') return z88Screen();
  if (unixMode(home[id])) return unixScreen(home[id]);
  if (id.startsWith('NeXT')) return nextScreen(id,home[id]);
  const {key,cols,rows,fg,bg,border,cw,ch,w,h,label}=sceneInfo(id);
  if (armMode(id,key)) return armScreen(id,key);
  const is=(...keys)=>keys.includes(key);
  const style=key==='mz80b'?'mz80b':is('woz','integer','a2plus')?'appleEarly':is('b710','b720')?'cbmHigh':(key.startsWith('pet') && key!=='pet' || is('b128','b610'))?'petBusiness':is('cbm','green','pet','sx','ted','plus','max','c128','vdc')?'commodore':
    is('memo','cart','test','atari')?'atari':is('ace','uk','menu','tape','ab','disk','timex','zx80','zx81')?'spectrum':
    id.startsWith('Thomson_')?'thomson':is('pc128','pcw8256','pcw9512','pcw8512','pcw9256')?'terminal':key.startsWith('cpc')?'cpc':is('vic')?key:is('electron','prodest')?'acorn':'narrow';
  const teletext=key==='bbc',type=fixed(style,key==='domesday'?8:teletext?6:cw);
  let art='';
  function rect(x,y,a,b,color) {
    art+=`<rect x="${x}" y="${y}" width="${a}" height="${b}" fill="${color}"/>`;
  }
  function line(col,row,s,color=fg) {
    if(col<0 || row<0 || row>=rows || col+s.length>cols) throw Error(id+' '+s);
    const offset=teletext?3:ch===12?3:ch===10?1:style==='atari'?1:0;
    if (key==='om20') {
      // Sul CRT dell’M20 le righe del testo sono separate da un ampio spazio.
      art+=type.text(s,col*cw,row*ch+4,1,color);
    } else if ((ch===16 || ch===14) && style==='narrow') {
      art+='<g transform="scale(1 2)">'+type.text(s,col*cw,row*ch/2,1,color)+'</g>';
    } else art+=type.text(s,col*cw,row*ch+offset,teletext?2:1,color);
  }
  const center=(row,s,color)=>line(Math.floor((cols-s.length)/2),row,s,color);
  const block=(x,y,c=fg)=>rect(x*cw,y*ch,cw,ch,c);
  const lines=(x,y,...list)=>list.forEach((s,i)=>line(x,y+i,s));
  switch(key){
    case 'cbpc1':case 'cbpc10':case 'cbpc20':case 'c386lt':{
      const drive=is('cbpc1','cbpc10')?'A':'C';
      const prompt=drive+':\\>';
      lines(0,0,prompt+'VER','','MS-DOS Version '+(key==='c386lt'?'4.01':key==='cbpc10'?'3.20':'3.30'),'',prompt);
      block(4,4);break;
    }
    case 'p6040':line(6,0,'3.14159265');break;
    case 'nekit':{
      // Otto moduli fisici a sette segmenti. Esempio n0100-Cd dal fascicolo 71.
      const bars=['M2.1 .76h3.8','M6.24 1.14v2.48','M6.24 4.38v2.48','M2.1 7.24h3.8','M1.76 4.38v2.48','M1.76 1.14v2.48','M2.1 4h3.8'];
      const masks=[84,63,6,63,63,64,57,94];
      const digits=masks.map((mask,i)=>{
        const stroke=(d,color,width,opacity)=>'<path d="'+d+'" stroke="'+color+'" stroke-width="'+width+'" opacity="'+opacity+'" stroke-linecap="round"/>';
        return '<g transform="translate('+(i*8+.32)+' 0) skewX(-4.5)">'+bars.map((d,k)=>
          (mask>>k)&1 ? stroke(d,fg,.99,.14)+stroke(d,fg,.56,1)+stroke(d,'#ffc075',.22,.7) : stroke(d,'#320b16',.54,.56)
        ).join('')+'</g>';
      }).join('');
      return '<svg width="100" height="100" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-label="'+label+'" fill="none">'+digits+'</svg>';
    }
    case 'gpt': {
      // Sul Modello T il colore di fondo è già nel vetro del tubo.
      center(2,'G E N E R A L   P R O C E S S O R');
      line(1,4,'Your highest ram loc. (hex) is:BF88:');
      block(1,5);
      return '<svg x="9" y="12" width="82" height="76" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-label="'+label+'"><defs>'+type.defs()+'</defs>'+art+'</svg>';
    }
    case 'nevideo':
      lines(0,0,'10 PRINT "NUOVA ELETTRONICA"','20 FOR I=1 TO 5','30 PRINT I;I*I','40 NEXT I','RUN','NUOVA ELETTRONICA',' 1  1',' 2  4',' 3  9',' 4  16',' 5  25','','READY');block(0,13);break;
    case 'olm22':{
      art+='<g transform="translate(139 4) scale(16 11)">'+type.text('M22',0,0,1,fg)+'</g>';
      rect(0,83,640,117,fg);rect(5,86,630,111,bg);
      ['INSIDE M22','KEYBOARD','SCREEN','DISKETTE','SILICON DISK','HARD DISK','PRINTERS','SOFTWARE','EXPANSIONS','FULL TOUR'].forEach((item,i)=>{
        const x=i%5*126+9,y=i<5?90:143;
        rect(x,y,118,49,fg);rect(x+2,y+2,114,45,bg);
        line(i%5*16+2,i<5?13:20,item);line(i%5*16+2,i<5?15:22,'F'+(i+1));
      });break;
    }
    case 'cc40':
      line(0,0,'TEXAS INSTRUMENTS CC-40');
      block(23,0); break;
    case 'ti74': {
      // Celle LCD di 5 × 7 punti, con una riga separata per il cursore.
      const sample='3.141592654';
      const digits={'3':[248,8,16,48,8,136,112],'.':[0,0,0,0,0,96,96]};
      let active='',matrix='';
      for (let col=0;col<cols;col++) {
        const char=sample[col];
        const bits=char ? digits[char] ?? bitmap(char,style,cw) : [];
        for (let j=0;j<ch;j++) for (let i=0;i<5;i++) {
          const dot='M'+(col*cw+i)+' '+j+'h.8v.8h-.8Z';
          if (j===7 ? col===sample.length : bits[j] & (128>>i)) active+=dot;
          else if (col===sample.length) matrix+=dot;
        }
      }
      return `<svg width="100" height="100" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-label="${label}">
<g fill="${fg}" aria-label="${sample}"><path d="${matrix}" opacity=".28"/><path d="${active}" opacity=".85"/></g></svg>`;
    }
    case 'exidy':
      lines(0,0,'EXIDY STANDARD MONITOR','','VERSION 1.0','COPYRIGHT (C) 1978 BY EXIDY INC.','','THE TOP OF RAM IS 7FFF HEX.','STACK BEGINS FROM 7F90 HEX.','','>');
      block(1,8); break;
    case 'einstein':
      center(8,'*** EINSTEIN ***');
      center(11,'Insert disc in drive 0'); center(12,'and press Ctrl-BREAK to load');
      center(16,'TATUNG/XTAL MOS'); break;
    case 'sord':case 'lynx48':
      line(0,0,'LIST'); line(0,2,'10 PRINT "'+(key==='sord'?'SORD M5':'LYNX 48K')+'"');
      line(0,4,'RUN'); line(0,5,key==='sord'?'SORD M5':'LYNX 48K');
      block(0,7); break;
    case 'mz80b':
      line(0,0,'** MONITOR SB-1510 **');
      rect(0,2*ch+3,33*cw,2,fg);
      line(2,4,'BASIC interpreter  SB-5510');
      line(2,6,'Copyright 1981 by SHARP Corp.');
      rect(0,8*ch+3,33*cw,2,fg);
      lines(0,10,' 11820 Bytes','Ready');block(0,12);break;
    case 'mz2500': {
      // Marchio Super MZ ricostruito dal fotogramma di avvio in modalità 2500.
      const word='M31 11Q14 1 7 11Q1 23 15 30Q28 37 19 39L7 33L3 44Q14 54 28 48Q40 41 32 29L18 19Q15 14 28 21Z '+
        'M35 19H47V36Q50 42 54 36V19H66V49H55V46Q39 55 35 42Z '+
        'M69 19H81V21Q94 11 102 26Q107 44 95 49Q88 52 81 47V59H69ZM81 34Q82 44 88 39Q92 34 88 29Q82 25 81 34Z '+
        'M137 35H117Q117 44 125 38L136 37Q134 50 120 50Q105 50 105 34Q106 16 121 16Q138 16 137 35ZM117 29H125Q122 20 117 29Z '+
        'M140 18H152V21Q155 16 164 16V28Q153 27 153 34V49H140Z';
      art+='<g transform="translate(192 174) scale(1 .82)"><defs><linearGradient id="super-mz" x2="0" y2="1">'+
        '<stop offset="0" stop-color="#ff74e7"/><stop offset=".29" stop-color="#ffc0ff"/>'+
        '<stop offset=".3" stop-color="#fff"/><stop offset="1" stop-color="#a8f4ff"/></linearGradient></defs>'+
        '<path d="'+word+'" fill="none" stroke="url(#super-mz)" stroke-linejoin="round" stroke-width="8"/>'+
        '<path d="'+word+'" fill="url(#super-mz)" fill-rule="evenodd" stroke="#151762" stroke-width="3"/>'+
        '<path fill="url(#super-mz)" d="M170 10H183V50H170ZM186 10H196L199 13V50H186ZM202 10H212L215 13V50H202Z'+
        'M220 10H236L229 20H220ZM240 10H250V17L228 50H217V44ZM239 40H250V50H232Z"/></g>';
      break;
    }
    case 'mz80':case 'mz721':case 'mz821': {
      const rom=key==='mz80'?'SP-1002':key==='mz721'?'1Z-013A':'9Z-504M';
      line(0,0,'**  MONITOR '+rom+'  **');line(0,1,'*');block(1,1);break;
    }
    case 'sx1':
      lines(0,0,'SHARP-HuBASIC CZ-8FB01 Ver1.0','Copyright (C) 1982 by SHARP/Hudson','','Ok');
      block(0,4);break;
    case 'sx68':case 'sxvi':
      lines(0,0,'Human68k version '+(key==='sx68'?'1.00':'2.03'),'Copyright (C) Hudson Soft / SHARP','','A>');rect(16,62,8,2,fg);
      ['dir','type','copy','del','ren','mkdir','rmdir','cd','path','help'].forEach((s,i)=>{rect(24+72*i,496,68,16,white);line(4+i*9,31,s,black);});break;
    case 'ps70':
      lines(0,0,'C:\\>VER','','IBM Personal Computer DOS Version 3.30','','C:\\>');
      rect(4*cw,5*ch-3,cw,2,fg);break;
    case 'psmc':case 'psvga':case 'ps386': {
      lines(0,0,'The IBM Personal Computer DOS','Version 3.30','','C:>VER','','IBM Personal Computer DOS Version 3.30','','C:>');
      rect(3*cw,126,cw,2,fg);break;
    }
    case 'alto':
      lines(1,1,'Alto Executive','','>Directory','','   Alto.Run','   Bravo.Run','   Draw.Run','   Executive.Run','','>');
      block(2,10);
      art+='<path d="M253 227v17l5-5 5 10 3-2-5-10h8Z" fill="#141619"/>';
      break;
    case 'ibm5100':
      lines(0,0,'10 PRINT 5100','RUN','5100','READY');block(0,4);break;
    case 'hp85':
      lines(0,0,'10 FOR I=1 TO 5','20 PRINT I,I*I','30 NEXT I','RUN',' 1         1',' 2         4',' 3         9',' 4         16',' 5         25');block(0,9);break;
    case 'pc88':case 'pc98':
      lines(0,0,key==='pc88'?'N88-BASIC':'N88-BASIC(86)','','Ok','10 PRINT "NEC"','RUN','NEC','Ok');
      block(0,7);
      ['LIST','RUN','AUTO','DELETE','LOAD'].forEach((cmd,i)=>{
        rect(i*128,24*ch,60,ch,white);
        line(i*16,24,cmd,black);
      });
      break;
    case 'fmt':
      for(let j=0;j<90;j++) rect(0,60+4*j,640,4,'rgb(15,48,'+(140+Math.round(42*Math.sin(j/29)))+')');
      art+='<g transform="translate(331 183) rotate(-23) scale(1 .48)">'+
        '<circle r="149" fill="#bad4ef"/><circle r="139" fill="#8caede"/>'+
        '<path fill="#ffffff" d="M0 0L-140 -48A149 149 0 0 0 -140 48L140 -48A149 149 0 0 0 140 48Z"/>'+
        '<circle r="53" fill="#2851a2"/><circle r="16" stroke="#92cadd" stroke-width="4" fill="none"/></g>';
      art+='<g transform="translate(118 286) scale(6.5 4)">'+type.text('FM TOWNS',0,0,1,'#80e2df')+'</g>';
      break;
    case 'cpPort':case 'cp386':case 'ta1000':case 'am1512': {
      const version={cpPort:'1.10',cp386:'3.20',ta1000:'2.11',am1512:'3.20'}[key];
      const prompt=key==='cp386'?'C>':'A>';
      lines(0,0,prompt+'VER','','MS-DOS Version '+version,'',prompt);
      rect(16,5*ch-2,8,2,fg); break;
    }
    case 'model100':
      lines(0,0,'Apr 21,1983 Thu 12:00:00   (C)Microsoft',' BASIC     TEXT      TELCOM    ADDRSS',' SCHED     NOTE.DO');
      rect(6,8,30,8,fg);line(1,1,'BASIC',bg);
      line(0,7,'Select: _              21401 Bytes free'); break;
    case 'hx20':
      lines(0,0,'CTRL/@ Initialize','1 MONITOR','2 BASIC');block(0,3);break;
    case 't1100':
      lines(0,0,'A>VER','','MS-DOS Version 2.11','','A>');rect(16,38,8,2,fg);break;
    case 'tp700': {
      // Una sessione VGA con due finestre sovrapposte.
      const windowFrame=(x,y,w,h,title)=>{
        rect(x+4,y+4,w,h,'#034042');rect(x,y,w,h,black);
        rect(x+1,y+1,w-2,h-2,'#bdbdbd');rect(x+5,y+5,w-10,15,'#000080');
        line((x+16)/8,(y+8)/8,title,white);
        rect(x+5,y+21,w-10,17,white);rect(x+5,y+39,w-10,h-44,white);
      };
      windowFrame(32,40,576,368,'Program Manager');
      line(6,8,'File    Options    Window    Help');
      windowFrame(64,96,424,184,'Main');
      line(10,15,'File    Options    Window    Help');
      ['File Manager','Control Panel','Print Manager','Clipboard'].forEach((caption,i)=>{
        const x=108+100*i;
        rect(x,166,32,31,black);rect(x+2,168,28,26,'#d7d7d7');
        rect(x+4,171,24,6,['#165baa','#9e2015','#176f31','#a99514'][i]);
        for(let j=0;j<3;j++) rect(x+5,181+j*4,21,1,black);
        line(10+13*i,26,caption);
      });
      art+='<path d="M407 305v20l5-5 5 10 4-2-6-10h8Z" stroke="black" fill="white"/>';
      break;
    }
    case 'kay':
      lines(0,0,'KAYPRO II','64K CP/M Version 2.2','','A>DIR','A: STAT     COM : PIP      COM : ED       COM : DDT      COM','A>');block(2,5);break;
    case 'bk10':
      lines(0,0,'*01.10 SET X=10','*01.20 TYPE X*X','*GO','= 100.0000','*');
      block(1,4);break;
    case 'pc85':
      lines(0,0,'10 PRINT "MICROBEE PC85"','RUN','MICROBEE PC85','','Ready');
      block(0,5);break;
    case 'amVga':case 'am20': {
      const floppy=key==='am20', prompt=floppy?'A>':'C:\\>';
      lines(0,0,prompt+'VER','','MS-DOS Version '+(floppy?'3.30':'4.01'),'',prompt);
      rect(8*prompt.length,5*ch-2,8,2,fg); break;
    }
    case 'ppc':case 'amHD':case 'amHD640':case 'amEga': {
      const boot=key.startsWith('amHD')?'C>':'A>';
      lines(0,0,boot+'VER','','MS-DOS Version '+(key==='ppc'?'3.30':'3.20'),'',boot);
      rect(16,5*ch-2,8,2,fg); break;
    }
    case 'pcw8512':case 'pcw9256':
      lines(0,0,'CP/M Plus   Amstrad plc','',key==='pcw8512'?'61K TPA, 2 disc drives, 368K drive M:':'61K TPA, 1 disc drive, 112K drive M:','','A>');
      block(2,4);break;
    case 'anne': {
      line(1,1,'Tasks  Setup');
      rect(0,19,w,2,fg);
      line(8,6,'A M S T R A D'); line(60,6,'P c W  1 6');
      for (const [j,app] of ['Write','Paint','Spreadsheet','Address book','Diary','Calculator'].entries()) {
        const a=6+j%2*35, b=12+Math.floor(j/2)*14;
        rect(a*8,b*8,250,86,fg); rect(a*8+3,b*8+3,244,80,bg);
        rect(a*8+12,b*8+12,49,60,fg); rect(a*8+14,b*8+14,45,56,bg);
        for (let i=0;i<5;i++) rect(a*8+21,b*8+22+8*i,29-(i+j)%3*4,2,fg);
        line(a+11,b+5,app);
      }
      rect(0,447,w,2,fg); line(4,58,'Ready'); break;
    }
    case 'megaPC':
      lines(0,0,'C:\\>VER','','MS-DOS Version 5.0','','C:\\>'); block(4,4); break;
    case 'dot83':
      lines(1,1,'A>DIR','',' Directory of A:\\','','COMMAND  COM    17664   6-14-83  12:00p',
        'FORMAT   COM     5632   6-14-83  12:00p','DISKCOPY COM     1920   6-14-83  12:00p',
        'BASIC    EXE    33792   6-14-83  12:00p','AUTOEXEC BAT       25   6-14-83  12:00p',
        '        5 File(s)','','A>');block(3,12);break;
    case 'integra': {
      const grey='#c4c4c4',navy='#000080';
      for(const [i,title] of ['My Computer','Inbox','Recycle Bin'].entries()){
        const y=28+84*i;
        rect(26,y,29,30,'#efefed'); rect(28,y+3,25,17,navy);
        rect(34,y+23,14,4,grey);line(1,9+i*10,title,white);
      }
      rect(94,57,457,303,grey);rect(98,61,449,19,navy);line(13,8,'My Computer',white);
      line(13,11,'File    Edit    View    Help'); rect(101,108,443,218,white);
      for(const [i,title] of ['3.5 Floppy','Drive C','CD-ROM','Printers'].entries()){
        rect(135+105*i,129,34,25,grey);rect(138+i*105,141,25,3,navy);
        line(14+i*13,21,title);
      }
      rect(0,453,640,27,grey);rect(4,456,63,21,'#eee');line(2,58,'Start'); break;
    }
    case 'alt':case 'acl':case 'anb':
      lines(0,0,'C:\\>VER','','MS-DOS Version '+(key==='alt'?'4.01':'5.00'),'','C:\\>');block(4,4);break;
    case 'nc100':case 'nc150':case 'nc200': {
      const italian=key==='nc150',fold=key==='nc200';
      rect(0,0,480,9,fg);
      line(1,0,italian?'Amstrad NC150       OGGI   Ven   2 Apr 1993                   12:00:00':
        fold?'Amstrad NC200     DIARY   Fri   1 Oct 1993                      12:00:00':
        'Amstrad NC100     DIARY   Tue   1 Sep 1992                      12:00:00',bg);
      const panels=italian?[['VIDEOSCRITTURA','GIALLO+ROSSO'],['CALCOLATRICE','GIALLO+VERDE'],
        ['AGENDA/RUBRICA','GIALLO+BLU'],['TABELLA ELETTR.','GIALLO+BIANCO']]:
        [['WORD PROCESSOR','YELLOW & RED'],['CALCULATOR','YELLOW & GREEN'],['DIARY + ADDRESS','YELLOW & BLUE']];
      const dx=italian?20:26;
      panels.forEach(([app,combo],i)=>{
        const x=i*dx,y=fold?3:2;
        rect(x*6+2,y*8-4,dx*6-4,45,fg); rect(x*6+3,y*8-3,dx*6-6,43,bg);
        const center=(s,v)=>line(x+Math.floor((dx-s.length)/2),y+v,s);
        center(italian?'Per usare':'To use the',0);center(app,1);
        center(italian?'Premi':'Press',3);center(combo,4);
      });
      if(fold){line(3,10,'DOCUMENTS      SPREADSHEET     DISK      SETUP      UTILITIES      GAMES');
        line(3,13,'Hold FUNCTION and press a coloured key to begin.');}
      break;
    }
    case 'pda600': {
      rect(0,0,240,23,fg);line(10,1,'DIARY',bg);line(8,5,'< JUNE 1993 >');
      line(2,8,'Mo  Tu  We  Th  Fr  Sa  Su');
      for(let d=0;d<30;d++) {
        const x=2+(d+1)%7*4,y=11+4*Math.floor((d+1)/7);
        if(d===3)rect(x*8-3,y*8-3,21,15,fg);
        line(x,y,String(d+1).padStart(2),d===3?bg:fg);
      }
      for(let i=0;i<6;i++)rect(1,76+32*i,238,1,fg);
      line(4,32,'Friday   4 June');line(4,36,'Appointments');break;
    }
    case 'amDisk':case 'amFive': {
      const boot=key==='amDisk'||id.endsWith('_5086')?'A:\\>':'C:\\>';
      lines(0,0,boot+'VER','','MS-DOS Version '+(key==='amDisk'?'4.01':'5.00'),'',boot);
      rect(8*boot.length,5*ch-2,8,2,fg); break;
    }
    case 'amDesktop': {
      const sky='#25b8ee',navy='#142560';
      rect(1,1,638,40,sky);line(3,2,'Amstrad',navy);
      rect(544,6,78,27,navy);line(70,2,'Exit');
      rect(41,58,555,155,sky);rect(63,54,164,151,white);
      line(9,8,'Monday',navy);line(16,18,'June',navy);line(16,22,'1992',navy);
      for(const x of [79,118,157,196])rect(x,49,7,18,navy);
      rect(304,69,279,125,'#132019');line(39,10,'AM','#afdc89');
      const digits=(s,x,y,unit,col)=>[...s].forEach((a,i)=>{
        const ox=x+i*unit*6;
        if(a===':'){rect(ox+2*unit,y+2*unit,unit,unit,col);rect(ox+2*unit,y+6*unit,unit,unit,col);return;}
        [[0,0,5,1],[4,0,1,5],[4,4,1,5],[0,8,5,1],[0,4,1,5],[0,0,1,5],[0,4,5,1]].forEach(([xx,yy,dx,dy],j)=>{
          if(['012345','12','01643','01623','5612','05623','056234','012','0123456','012356'][+a].includes(String(j)))
            rect(ox+xx*unit,y+yy*unit,dx*unit,dy*unit,col);
        });
      });
      digits('15',111,83,6,navy);digits('9:30',359,87,9,'#a9da7a');
      ['TUTORIAL','APPLICATIONS','YOUR DISKS'].forEach((title,i)=>{
        const x=18+205*i;
        rect(x,238,183,220,sky);rect(x+3,404,177,49,navy);line(5+25*i,52,title);
        if(i===0){rect(46,275,111,75,white);rect(54,281,96,60,navy);rect(28,357,146,17,white);}
        if(i===1){const red='#e94533';rect(x+54,260,83,75,red);rect(x+68,273,54,46,sky);
          rect(x+48,288,37,48,sky);rect(x+86,319,17,46,red);rect(x+86,374,17,17,red);}
        if(i===2){rect(x+30,252,116,132,navy);rect(x+59,252,61,44,white);
          rect(x+97,256,13,35,navy);rect(x+44,315,90,58,white);}
      });
      break;
    }
    case 'amWin31': {
      const gray='#c2c2c2',navy='#000080';
      function window31(x,y,width,height,title,body) {
        rect(x-1,y-1,width+2,height+2,black);
        rect(x,y,width,height,gray);rect(x+4,y+4,width-8,height-8,body);
        rect(x+4,y+4,width-8,19,navy);
        line(Math.round((x+width/2)/8-title.length/2),y/8+1,title,white);
        rect(x+5,y+5,16,16,gray);rect(x+9,y+12,8,2,black);
        for(let i=0;i<2;i++)rect(x+width-21-17*i,y+5,15,16,gray);
      }
      window31(16,24,608,430,'Program Manager','#ababab');
      rect(20,47,600,18,white);line(4,6,'File   Options   Window   Help');
      window31(40,80,560,223,'Main',white);
      const apps=['File Manager','Control Panel','Print Manager','Clipboard','MS-DOS Prompt','Windows Setup','Read Me','PIF Editor'];
      apps.forEach((v,i)=>{
        const x=79+(i%4)*142,y=i<4?125:211;
        rect(x+3,y+3,41,33,gray);rect(x+4,y+4,39,29,black);
        rect(x+6,y+6,35,23,['#eeee38',navy,white,gray,black,navy,white,'#49b6a9'][i]);
        if(i===4)line(11,27,'C:>',white);
        else {rect(x+12,y+11,21,3,gray);rect(x+12,y+17,15,3,gray);}
        line(Math.round(x/8-v.length/2+3),i<4?21:32,v);
      });
      ['Accessories','Games','Startup','Applications'].forEach((v,i)=>{
        const x=76+i*145;rect(x,350,48,36,white);rect(x+2,352,44,6,navy);
        rect(x+6,364,11,13,gray);rect(x+27,363,12,16,gray);
        line(Math.round(x/8-v.length/2+3),50,v);
      });break;
    }
    case 'vg5':
      lines(0,0,'OK','10 PRINT "VG 5000"','RUN','VG 5000','OK');block(0,5);break;
    case 'p2t':
      line(2,0,'PHILIPS CASSETTE BASIC','#00ffff');
      line(2,2,'Versie 1.1 NL','#ffff00');
      line(2,5,'14966','#00ffff');line(8,5,'bytes vrij','#ffff00');
      line(1,8,'Ok','#00ffff');rect(cw,9*ch,cw,ch,fg);break;
    case 'p2m':case 'p2c':
      lines(0,0,'CP/M 2.2','','A>');rect(2*cw,3*ch-2,cw,2,fg);break;
    case 'pYes':
      lines(0,0,'DOS Plus','','A>');rect(2*cw,3*ch-2,cw,2,fg);break;
    case 'nmsXT':case 'nmsAT':
      lines(0,0,'A>VER','','MS-DOS Version '+(key==='nmsXT'?'3.21':'3.30'),'','A>');
      rect(2*cw,5*ch-2,cw,2,fg);break;
    case 'iPC':case 'iXT':case 'iPT':case 'iAT': {
      const drv=is('iXT','iAT')?'C':'A',ver={iPC:'1.10',iXT:'2.00',iPT:'2.10',iAT:'3.00'}[key];
      lines(0,0,'The IBM Personal Computer DOS','Version '+ver,'',drv+'>');
      rect(2*cw,4*ch-2,cw,2,fg);break;
    }
    case 'iJR':
      lines(0,0,'10 PRINT "IBM PCjr"','RUN','IBM PCjr','Ok');
      block(0,4);
      ['LIST','RUN','LOAD','SAVE','CONT'].forEach((s,i)=>{rect(i*64+8,192,55,8,fg);line(i*8,24,String(i+1));line(i*8+1,24,s,bg);});break;
    case 'mxplain':
    case 'mxsony':case 'mxyam':case 'mxnl':case 'mxjp':case 'mxwx':case 'mxgt': {
      const [version,year,disk]={
        mxplain:['2.0',1985],
        mxsony:['1.0',1983],mxyam:['1.0',1983],mxnl:['2.1',1986,'1.0'],
        mxjp:['2.0',1985,'1.0'],mxwx:['3.0',1988,'1.0'],mxgt:['4.1',1990,'2.01']
      }[key];
      lines(0,0,'MSX BASIC version '+version,'Copyright '+year+' by Microsoft');
      if(disk){
        const gt=key==='mxgt';
        if(gt)line(0,2,'28815 Bytes free');
        lines(0,3,'Disk BASIC version '+disk,'Ok');
        block(0,5);
      }else{
        lines(0,2,'28815 Bytes free','Ok');block(0,4);
      }
      ['color','auto','goto','list','run'].forEach((s,i)=>line(i*8,23,s));break;
    }
    case 'om10':
      // Versione europea con 32 KiB. Ogni colonna del menu occupa dieci celle.
      line(0,0,'13 Jun,1983 Mon 11:46:07   (C)Microsoft');
      rect(0,8,60,8,fg);
      line(1,1,'BASIC',bg);
      line(11,1,'TEXT      TELCOM    ADDRSS');
      line(1,2,'SCHEDL    -.-       -.-       -.-');
      for (let row=3;row<=6;row++) line(1,row,'-.-       -.-       -.-       -.-');
      line(0,7,'Select: _');
      line(23,7,'29638 Bytes free');
      break;
    case 'om20':
      lines(0,1,'L1.M20 System Configuration:',
        '   Total memory size:     128 KBytes.',
        '   Free memory size:    75628 Bytes.',
        '   Basic memory size:   36140 Bytes.',
        '   Display Type:        Black and White.',
        '   Disk drive(s):       1 Ready.','',
        'L1.M20 PCOS-8000 3.0e','COPYRIGHT (C) by Olivetti, 1983, all rights reserved','1>');rect(3*cw,10*ch+3,cw,10,fg);break;
    case 'om28':case 'om240':case 'quaderno': {
      const rom=key==='quaderno';
      const version=rom?'MS-ROM DOS Version 5.00':'MS-DOS Version '+(key==='om28'?'3.10':'3.30');
      lines(0,1,'C:\\>VER','',version,'','C:\\>');
      rect(4*cw,6*ch-3,cw,2,fg);break;
    }
    case 'om15plus':case 'om15':case 'om24':case 'om21':case 'opc1': {
      const ver=is('opc1','om15plus')?'3.30':key==='om15'?'3.20':'2.11';
      lines(0,1,'A>VER','','MS-DOS Version '+ver,'','A>');block(2,5);break;
    }
    case 'ep64':case 'ep128': {
      line(9,0,'IS-BASIC','#ff3939');
      line(22,0,'program   0','#00b9ff');
      const model=key==='ep64'?'64':'128';
      lines(0,2,'10 PRINT "ENTERPRISE '+model+'"','RUN','ENTERPRISE '+model,'','ok');
      block(0,7);break;
    }
    case 'cbm':case 'green':case 'pet':case 'sx':
      center(1,key==='sx'?'*****  SX-64 BASIC V2.0  *****':'**** COMMODORE 64 BASIC V2 ****');
      lines(1,3,'64K RAM SYSTEM  38911 BASIC BYTES FREE');
      line(0,5,'READY.'); block(0,6); break;
    case 'vic':
      lines(0,0,'**** CBM BASIC V2 ****','',' 3583 BYTES FREE','','READY.'); block(0,5); break;
    case 'max':
      lines(0,0,'READY.','10 PRINT "COMMODORE MAX"','20 GOTO 10','LIST','','10 PRINT "COMMODORE MAX"','20 GOTO 10','READY.');block(0,8); break;
    case 'ted':case 'plus':
      line(1,1,'COMMODORE BASIC V3.5 '+(key==='ted'?12277:60671)+' BYTES FREE');
      line(0,3,'READY.');block(0,4);break;
    case 'c128':case 'vdc':
      ['COMMODORE BASIC V7.0 122365 BYTES FREE','(C)1985 COMMODORE ELECTRONICS, LTD.','(C)1977 MICROSOFT CORP.','ALL RIGHTS RESERVED'].forEach((s,i)=>center(i+1,s));
      line(0,6,'READY.');block(0,7);break;
    case 'sos':
      lines(0,0,'APPLE /// BUSINESS BASIC','',']PRINT 1024*8',' 8192',']');
      block(1,4);break;
    case 'sosPlus':
      line(1,0,'Apple /// Utilities');line(34,0,'Main Menu');line(67,0,'Version 1.1');
      line(1,2,'(C) 1980, 1981 Apple Computer');line(60,2,'All Rights Reserved');
      rect(154,64,203,8,fg);line(22,8,'D - Device handling commands',bg);
      lines(22,10,'F - File handling commands','','S - System Configuration Program (SCP)','','Q - Quit');
      line(2,20,'Press: ? for Help');line(2,22,'Please select a command: Device handling commands');break;
    case 'gs':
      center(8,'Check startup device!');
      rect(8,117,202,1,white);rect(217,113,55,1,white);
      ['0000100','0001000','0110110','1111100','1111100','1111110','0110110'].forEach((row,y)=>{
        for(let x=0;x<7;x++) if(row[x]==='1') rect(210+x,111+y,1,1,white);
      });break;
    case 'woz':
      lines(0,0,'\\','FF00.FF0F','', 'FF00: D8 58 A0 7F 8C 12 D0 A9','FF08: A7 8D 11 D0 8D 13 D0 C9');
      line(0,5,'@');break;
    case 'integer':
      lines(0,0,'>10 FOR I=1 TO 5','>20 PRINT I*I','>30 NEXT I','>RUN','1','4','9','16','25','>');
      block(1,9);break;
    case 'a2plus':
      center(0,'APPLE ][');lines(0,2,']PRINT 2^8',' 256',']');block(1,4);break;
    case 'apple':case 'compact':case 'color':
      lines(0,0,']10 FOR I = 1 TO 5',']20 PRINT "APPLE II"',']30 NEXT I',']RUN','APPLE II','APPLE II','APPLE II','APPLE II','APPLE II','',']');
      block(1,10);break;
    case 'memo':line(2,0,'ATARI COMPUTER - MEMO PAD');block(2,1);break;
    case 'cart':case 'atari':line(2,1,'READY');block(2,2);break;
    case 'test':
      art+=type.text('SELF TEST',88,24,2,fg);rect(32,54,256,1,white);rect(32,142,256,1,white);
      ['MEMORY','AUDIO-VISUAL','KEYBOARD','ALL TESTS'].forEach((s,i)=>line(10,9+i*2,s,i?'#c978ef':fg));
      center(20,'SELECT START OR RESET','#bffa45');break;
    case 'dosplus':
      lines(0,0,'DOS Plus','','A>DIR','','A: COMMAND  COM : DISKCOPY COM : FORMAT   COM : HELP     CMD','','A>');block(2,6);break;
    case 'domesday': {
      // Ricostruzione della sala, sovrapposizione video e barra dei comandi.
      rect(0,0,320,256,'#b19e88');rect(56,24,208,186,'#c7b9aa');
      for (let i=0;i<55;i++) rect(i,24+i*3.4,1,185-i*3.4,'#948679');
      rect(94,57,132,90,'#836454');
      for (const x of [6,257]) {
        rect(x,100,55,52,'#dcd3b9');rect(x+3,103,49,46,'#41607c');
        for(let i=0;i<49;i++) rect(x+3+i,128-Math.round(10*Math.sin(i/9)),1,12,'#668865');
      }
      const label=(s,x,y,color=white)=>art+=type.text(s,x,y,1,color);
      label('The',148,70);label('Domesday',128,90);label('Gallery',132,110);
      rect(0,4,320,15,'#99deea');label('Turn left   Forward   Turn right',25,8,'#243455');
      rect(0,236,320,15,'#86d2ec');label('Help  Play  View  Move  Contents',25,240,'#143848');break;
    }
    case 'usbasic':
      lines(0,0,'>COLOR 2');line(0,1,'>PRINT "ACORN"','#ffff00');line(0,2,'ACORN','#ffff00');line(0,3,'>','#ffff00');rect(8,31,8,1,'#ffff00');break;
    case 'mo6': case 'to8': case 'to8d': case 'to9': case 'to9p': {
      const mo=key==='mo6',nine=key==='to9',plus=key==='to9p',blue='#116393';
      rect(0,4,320,55,blue);
      const glyphs={
        M:'M0 44V0H12L26 30L40 0H52V44H40V18L31 44H21L12 18V44Z',
        T:'M0 0H52V11H32V44H20V11H0Z',
        O:'M0 9L9 0H43L52 9V35L43 44H9L0 35ZM12 14L16 10H36L40 14V30L36 34H16L12 30Z',
        6:'M52 11H15L12 17H44L52 25V36L44 44H9L0 35V9L9 0H44ZM12 27V34H40V27Z',
        9:'M0 8L8 0H43L52 9V35L43 44H8L0 33H39L40 27H8L0 20ZM12 10V17H40V10Z',
        P:'M9 17H21V5H31V17H43V27H31V39H21V27H9Z',
        8:'M9 0H43L52 8V16L46 22L52 28V36L43 44H9L0 36V28L6 22L0 16V8ZM12 10V17H40V10ZM12 27V34H40V27Z',
        D:'M0 0H38L48 7L52 17V27L48 37L38 44H0ZM12 10V34H34L40 28V16L34 10Z'};
      for(const [i,c] of [...key.toUpperCase()].entries())
        art+='<path stroke="'+bg+'" fill="'+(nine?'#fff':'none')+'" fill-rule="evenodd" transform="translate('+(nine?168+i*49:10+i*60)+' 10) scale('+(nine?0.8:1)+')" d="'+glyphs[c]+'"/>';
      line(31,key==='to8d'||plus||nine?8:5,'THOMSON');
      if(!mo && !nine)line(0,plus?13:14,'DATE: jj-mm-aa',blue);
      line(31,plus?13:14,mo||nine?'RAM: 128K':plus?'RAM: 512K':'RAM: 256K',blue);
      const bar=(x,y)=>{rect(x,y,32,8,blue);rect(x+1,y+1,30,7,'#ffec70')};
      const items=nine?['1 FICHES & DOSSIERS','2 PARAGRAPHE 1.0','','3 BASIC 128 MICROSOFT 1.0','4 BASIC MICROSOFT 1.0','5 Réglage et préférences','6 Exploitation de fichiers']:mo?['1 BASIC 128 MICROSOFT 1.0','2 BASIC MICROSOFT 1.0','3 Réglages et préférences']:
        ['1 BASIC 512 MICROSOFT 1.0','2 BASIC MICROSOFT 1.0','','3 Réglage et préférences','4 Appel de programme','5 Exploitation de fichiers'];
      rect(0,plus?119:122,320,1,blue);rect(0,mo?154:nine?187:180,320,1,blue);
      if(plus){bar(0,120);line(5,15,'0 PORTEFEUILLE BOURSIER')}
      if(!mo)rect(0,147,320,1,blue);
      items.forEach((s,j)=>{
        if(!s)return;
        bar(0,128+j*8);line(5,16+j,s);
        if(nine && [3,4].includes(j)){bar(272,128+j*8);line(39,16+j,j===3?"D":"E")}
        if(!mo && !nine && [0,1,4].includes(j)){bar(272,128+j*8);line(39,16+j,'BC  E'[j])}
      });
      break;
    }
    case 'mo5nr': {
      const blue='#154679';
      rect(0,4,320,58,blue);
      art+='<path stroke="#bce9ff" stroke-width="2" fill="none" d="M8 53V12H22L45 40L68 12H82V53H68V29L49 53H41L22 29V53ZM90 22Q90 12 100 12H138Q148 12 148 22V43Q148 53 138 53H100Q90 53 90 43ZM103 23H135V42H103ZM154 12H190V21H166V28H180Q202 28 192 48L182 53H155V44H181V37H154ZM200 53V12H212L246 40V12H257V53H245L211 26V53ZM265 53V12H299Q318 12 310 33L306 35L313 53H301L295 39H277V53ZM277 21H300V29H277Z"/>';
      line(1,9,'LEANORD');line(31,9,'THOMSON');line(30,15,'RAM: 128K',blue);
      rect(0,132,320,1,blue);rect(0,167,320,1,blue);
      for(let j=0;j<3;j++){rect(2,138+j*8,32,8,blue);rect(3,139+j*8,30,7,'#ffdb64')}
      lines(6,17,'1 BASIC 128 MICROSOFT 1.0','2 Réseau','3 Réglage et préférences');
      break;
    }
    case 'mo5':
      lines(0,0,'MO5 BASIC 1.0','(C) Microsoft 1984','OK');block(0,3);break;
    case 'to7':
      lines(0,0,'BASIC MICROSOFT 1.0','(C) MICROSOFT 1982','','OK');block(0,4);break;
    case 'to70': {
      const blue='#293ea4',lime='#b0ef38';
      for(const y of [16,168]){
        rect(112,y,112,21,lime);rect(224,y,68,21,blue);
        art+='<path fill="none" stroke="'+blue+'" stroke-width="3" d="M118 '+(y+5)+'h21m-11 0v13m19 -7a7 7 0 1 0 14 0a7 7 0 1 0 -14 0m3 0h8m33 -6h22l-14 13m-8 -8h10"/>';
        art+=type.text('70',234,y+1,3,lime);
      }
      for(let j=0;j<3;j++){
        rect(22,76+32*j,6,7,'#b3c9ff');line(5,9+4*j,String(j+1));
      }
      line(7,9,'BASIC MICROSOFT 1.0');
      art+='<path stroke="'+fg+'" stroke-width="2" fill="none" d="M63 101h28v13H63ZM67 107h5m8 0h5m-13 6l3 -4h4l3 4M60 138l8 -3h48v6H68ZM117 138h31m-24 0q-6 10 2 6t2 -6m10 0q-6 10 2 6t2 -6"/>';
      break;
    }
    case 'pc128': {
      // Pagina di testa senza cartuccia. Marchio ridisegnato sul reticolo video.
      const violet='#6941d6',yellow='#ffff71';
      rect(0,14,320,76,violet);
      art+='<g shape-rendering="crispEdges"><path transform="translate(0 11)" fill="'+yellow+'" d="M30 11h7v1H30ZM40 11h7v1H40ZM123 11h8v1H123ZM30 12h7v1H30ZM40 12h7v1H40ZM96 12h7v1H96ZM110 12h7v1H110ZM123 12h8v1H123ZM30 13h7v1H30ZM40 13h7v1H40ZM96 13h7v1H96ZM110 13h7v1H110ZM123 13h8v1H123ZM30 14h7v1H30ZM40 14h7v1H40ZM96 14h7v1H96ZM110 14h7v1H110ZM123 14h8v1H123ZM30 15h7v1H30ZM40 15h7v1H40ZM96 15h7v1H96ZM110 15h7v1H110ZM123 15h8v1H123ZM14 16h7v1H14ZM30 16h7v1H30ZM78 16h7v1H78ZM96 16h7v1H96ZM110 16h7v1H110ZM12 17h11v1H12ZM30 17h7v1H30ZM48 17h9v1H48ZM63 17h8v1H63ZM75 17h12v1H75ZM93 17h28v1H93ZM10 18h15v1H10ZM30 18h7v1H30ZM40 18h7v1H40ZM49 18h8v1H49ZM62 18h8v1H62ZM73 18h16v1H73ZM92 18h29v1H92ZM123 18h8v1H123ZM9 19h17v1H9ZM30 19h7v1H30ZM40 19h7v1H40ZM49 19h8v1H49ZM62 19h8v1H62ZM72 19h18v1H72ZM92 19h29v1H92ZM123 19h8v1H123ZM8 20h18v1H8ZM30 20h7v1H30ZM40 20h7v1H40ZM49 20h8v1H49ZM62 20h8v1H62ZM71 20h19v1H71ZM92 20h29v1H92ZM123 20h8v1H123ZM8 21h9v1H8ZM18 21h9v1H18ZM30 21h7v1H30ZM40 21h7v1H40ZM50 21h8v1H50ZM61 21h8v1H61ZM71 21h9v1H71ZM82 21h9v1H82ZM92 21h29v1H92ZM123 21h8v1H123ZM7 22h9v1H7ZM19 22h8v1H19ZM30 22h7v1H30ZM40 22h7v1H40ZM50 22h8v1H50ZM61 22h8v1H61ZM70 22h9v1H70ZM83 22h8v1H83ZM95 22h8v1H95ZM110 22h8v1H110ZM123 22h8v1H123ZM7 23h8v1H7ZM19 23h9v1H19ZM30 23h7v1H30ZM40 23h7v1H40ZM50 23h8v1H50ZM61 23h8v1H61ZM70 23h9v1H70ZM84 23h7v1H84ZM96 23h7v1H96ZM110 23h7v1H110ZM123 23h8v1H123ZM242 23h6v1H242ZM260 23h3v1H260ZM7 24h8v1H7ZM19 24h9v1H19ZM30 24h7v1H30ZM40 24h7v1H40ZM51 24h8v1H51ZM61 24h7v1H61ZM70 24h21v1H70ZM96 24h7v1H96ZM110 24h7v1H110ZM123 24h8v1H123ZM238 24h11v1H238ZM257 24h8v1H257ZM276 24h3v1H276ZM289 24h5v1H289ZM302 24h9v1H302ZM7 25h8v1H7ZM20 25h8v1H20ZM30 25h7v1H30ZM40 25h7v1H40ZM51 25h8v1H51ZM60 25h8v1H60ZM70 25h22v1H70ZM96 25h7v1H96ZM110 25h7v1H110ZM123 25h8v1H123ZM236 25h13v1H236ZM255 25h10v1H255ZM275 25h4v1H275ZM287 25h8v1H287ZM300 25h13v1H300ZM6 26h9v1H6ZM20 26h8v1H20ZM30 26h7v1H30ZM40 26h7v1H40ZM52 26h7v1H52ZM60 26h8v1H60ZM70 26h22v1H70ZM96 26h7v1H96ZM110 26h7v1H110ZM123 26h8v1H123ZM233 26h8v1H233ZM246 26h3v1H246ZM254 26h5v1H254ZM273 26h5v1H273ZM286 26h10v1H286ZM298 26h7v1H298ZM308 26h6v1H308ZM7 27h8v1H7ZM19 27h9v1H19ZM30 27h7v1H30ZM40 27h7v1H40ZM52 27h15v1H52ZM70 27h22v1H70ZM96 27h7v1H96ZM110 27h7v1H110ZM123 27h8v1H123ZM231 27h9v1H231ZM246 27h3v1H246ZM253 27h4v1H253ZM272 27h6v1H272ZM285 27h4v1H285ZM294 27h2v1H294ZM297 27h5v1H297ZM311 27h3v1H311ZM7 28h8v1H7ZM19 28h9v1H19ZM30 28h7v1H30ZM40 28h7v1H40ZM52 28h15v1H52ZM70 28h21v1H70ZM96 28h7v1H96ZM110 28h7v1H110ZM123 28h8v1H123ZM229 28h10v1H229ZM245 28h3v1H245ZM252 28h4v1H252ZM271 28h6v1H271ZM283 28h5v1H283ZM294 28h6v1H294ZM311 28h3v1H311ZM7 29h9v1H7ZM19 29h9v1H19ZM30 29h7v1H30ZM40 29h7v1H40ZM53 29h13v1H53ZM70 29h8v1H70ZM96 29h7v1H96ZM110 29h7v1H110ZM123 29h8v1H123ZM229 29h4v1H229ZM236 29h3v1H236ZM244 29h3v1H244ZM251 29h4v1H251ZM269 29h8v1H269ZM282 29h4v1H282ZM293 29h6v1H293ZM310 29h4v1H310ZM7 30h9v1H7ZM19 30h8v1H19ZM30 30h7v1H30ZM40 30h7v1H40ZM53 30h13v1H53ZM70 30h9v1H70ZM96 30h7v1H96ZM110 30h8v1H110ZM123 30h8v1H123ZM229 30h2v1H229ZM235 30h3v1H235ZM244 30h3v1H244ZM250 30h4v1H250ZM269 30h3v1H269ZM273 30h3v1H273ZM282 30h3v1H282ZM292 30h7v1H292ZM309 30h4v1H309ZM8 31h19v1H8ZM30 31h7v1H30ZM40 31h7v1H40ZM53 31h13v1H53ZM71 31h8v1H71ZM81 31h10v1H81ZM96 31h11v1H96ZM110 31h11v1H110ZM123 31h8v1H123ZM234 31h4v1H234ZM243 31h3v1H243ZM250 31h3v1H250ZM269 31h2v1H269ZM273 31h3v1H273ZM282 31h2v1H282ZM291 31h4v1H291ZM296 31h3v1H296ZM306 31h6v1H306ZM8 32h18v1H8ZM30 32h7v1H30ZM40 32h7v1H40ZM54 32h11v1H54ZM72 32h19v1H72ZM96 32h11v1H96ZM110 32h11v1H110ZM123 32h8v1H123ZM234 32h3v1H234ZM241 32h4v1H241ZM249 32h3v1H249ZM272 32h3v1H272ZM290 32h4v1H290ZM297 32h14v1H297ZM9 33h16v1H9ZM30 33h7v1H30ZM40 33h7v1H40ZM54 33h11v1H54ZM72 33h18v1H72ZM96 33h11v1H96ZM110 33h11v1H110ZM123 33h8v1H123ZM233 33h11v1H233ZM248 33h3v1H248ZM271 33h4v1H271ZM289 33h4v1H289ZM297 33h12v1H297ZM10 34h14v1H10ZM30 34h7v1H30ZM40 34h7v1H40ZM55 34h10v1H55ZM74 34h15v1H74ZM96 34h11v1H96ZM111 34h10v1H111ZM123 34h8v1H123ZM232 34h11v1H232ZM248 34h3v1H248ZM271 34h3v1H271ZM287 34h5v1H287ZM296 34h13v1H296ZM12 35h11v1H12ZM30 35h7v1H30ZM40 35h7v1H40ZM55 35h9v1H55ZM75 35h12v1H75ZM97 35h10v1H97ZM111 35h10v1H111ZM123 35h8v1H123ZM232 35h8v1H232ZM247 35h3v1H247ZM270 35h3v1H270ZM286 35h4v1H286ZM295 35h5v1H295ZM306 35h4v1H306ZM15 36h5v1H15ZM30 36h7v1H30ZM40 36h7v1H40ZM55 36h9v1H55ZM78 36h7v1H78ZM99 36h8v1H99ZM113 36h8v1H113ZM124 36h7v1H124ZM231 36h4v1H231ZM247 36h3v1H247ZM270 36h3v1H270ZM284 36h5v1H284ZM294 36h4v1H294ZM308 36h3v1H308ZM231 37h3v1H231ZM247 37h2v1H247ZM269 37h3v1H269ZM282 37h5v1H282ZM293 37h4v1H293ZM308 37h3v1H308ZM230 38h3v1H230ZM246 38h3v1H246ZM269 38h3v1H269ZM281 38h5v1H281ZM292 38h4v1H292ZM308 38h3v1H308ZM229 39h4v1H229ZM246 39h3v1H246ZM257 39h2v1H257ZM268 39h3v1H268ZM279 39h5v1H279ZM292 39h3v1H292ZM307 39h3v1H307ZM229 40h3v1H229ZM246 40h3v1H246ZM255 40h5v1H255ZM268 40h3v1H268ZM277 40h6v1H277ZM291 40h3v1H291ZM306 40h4v1H306ZM228 41h3v1H228ZM246 41h3v1H246ZM253 41h6v1H253ZM267 41h3v1H267ZM275 41h6v1H275ZM291 41h3v1H291ZM305 41h4v1H305ZM228 42h3v1H228ZM246 42h11v1H246ZM266 42h4v1H266ZM274 42h21v1H274ZM303 42h5v1H303ZM227 43h3v1H227ZM246 43h9v1H246ZM266 43h3v1H266ZM273 43h34v1H273ZM227 44h3v1H227ZM247 44h6v1H247ZM266 44h2v1H266ZM274 44h18v1H274ZM293 44h12v1H293ZM227 45h2v1H227ZM266 45h2v1H266ZM296 45h7v1H296ZM7 46h8v1H7ZM21 46h10v1H21ZM44 46h6v1H44ZM57 46h8v1H57ZM74 46h12v1H74ZM93 46h4v1H93ZM103 46h14v1H103ZM8 47h10v1H8ZM23 47h4v1H23ZM29 47h5v1H29ZM42 47h3v1H42ZM49 47h3v1H49ZM58 47h10v1H58ZM75 47h5v1H75ZM82 47h5v1H82ZM92 47h2v1H92ZM97 47h3v1H97ZM103 47h4v1H103ZM108 47h4v1H108ZM114 47h3v1H114ZM9 48h3v1H9ZM15 48h4v1H15ZM23 48h4v1H23ZM31 48h4v1H31ZM41 48h3v1H41ZM50 48h3v1H50ZM58 48h4v1H58ZM66 48h4v1H66ZM76 48h4v1H76ZM85 48h2v1H85ZM91 48h2v1H91ZM98 48h2v1H98ZM103 48h2v1H103ZM108 48h4v1H108ZM116 48h1v1H116ZM9 49h3v1H9ZM16 49h4v1H16ZM23 49h4v1H23ZM31 49h4v1H31ZM40 49h4v1H40ZM50 49h4v1H50ZM59 49h3v1H59ZM67 49h4v1H67ZM76 49h4v1H76ZM86 49h1v1H86ZM90 49h3v1H90ZM99 49h1v1H99ZM103 49h1v1H103ZM108 49h4v1H108ZM116 49h1v1H116ZM9 50h3v1H9ZM16 50h4v1H16ZM23 50h4v1H23ZM31 50h4v1H31ZM39 50h4v1H39ZM50 50h4v1H50ZM59 50h3v1H59ZM67 50h4v1H67ZM76 50h4v1H76ZM86 50h1v1H86ZM90 50h3v1H90ZM99 50h1v1H99ZM103 50h1v1H103ZM108 50h4v1H108ZM9 51h3v1H9ZM16 51h4v1H16ZM23 51h4v1H23ZM31 51h4v1H31ZM39 51h4v1H39ZM51 51h4v1H51ZM59 51h3v1H59ZM68 51h4v1H68ZM76 51h4v1H76ZM90 51h5v1H90ZM108 51h4v1H108ZM9 52h3v1H9ZM16 52h3v1H16ZM23 52h4v1H23ZM31 52h4v1H31ZM39 52h4v1H39ZM51 52h4v1H51ZM59 52h3v1H59ZM68 52h4v1H68ZM76 52h4v1H76ZM82 52h1v1H82ZM91 52h5v1H91ZM108 52h4v1H108ZM9 53h3v1H9ZM15 53h4v1H15ZM23 53h4v1H23ZM31 53h4v1H31ZM39 53h4v1H39ZM51 53h4v1H51ZM59 53h3v1H59ZM68 53h4v1H68ZM76 53h4v1H76ZM82 53h1v1H82ZM91 53h7v1H91ZM108 53h4v1H108ZM9 54h9v1H9ZM23 54h4v1H23ZM28 54h6v1H28ZM38 54h5v1H38ZM51 54h4v1H51ZM59 54h3v1H59ZM68 54h4v1H68ZM76 54h7v1H76ZM92 54h7v1H92ZM108 54h4v1H108ZM9 55h5v1H9ZM23 55h9v1H23ZM39 55h4v1H39ZM51 55h4v1H51ZM59 55h3v1H59ZM68 55h4v1H68ZM76 55h4v1H76ZM81 55h2v1H81ZM93 55h7v1H93ZM108 55h4v1H108ZM9 56h3v1H9ZM23 56h4v1H23ZM28 56h5v1H28ZM39 56h4v1H39ZM51 56h4v1H51ZM59 56h3v1H59ZM68 56h4v1H68ZM76 56h4v1H76ZM82 56h1v1H82ZM95 56h6v1H95ZM108 56h4v1H108ZM9 57h3v1H9ZM23 57h4v1H23ZM29 57h5v1H29ZM39 57h4v1H39ZM51 57h4v1H51ZM59 57h3v1H59ZM68 57h4v1H68ZM76 57h4v1H76ZM90 57h1v1H90ZM97 57h4v1H97ZM108 57h4v1H108ZM9 58h3v1H9ZM23 58h4v1H23ZM30 58h4v1H30ZM39 58h4v1H39ZM51 58h3v1H51ZM59 58h3v1H59ZM68 58h3v1H68ZM76 58h4v1H76ZM87 58h1v1H87ZM90 58h1v1H90ZM98 58h3v1H98ZM108 58h4v1H108ZM9 59h3v1H9ZM23 59h4v1H23ZM30 59h5v1H30ZM40 59h3v1H40ZM50 59h4v1H50ZM59 59h3v1H59ZM67 59h4v1H67ZM76 59h4v1H76ZM87 59h1v1H87ZM90 59h2v1H90ZM98 59h3v1H98ZM108 59h4v1H108ZM9 60h4v1H9ZM23 60h4v1H23ZM31 60h5v1H31ZM40 60h4v1H40ZM50 60h3v1H50ZM58 60h4v1H58ZM67 60h3v1H67ZM76 60h4v1H76ZM86 60h2v1H86ZM90 60h2v1H90ZM98 60h3v1H98ZM108 60h4v1H108ZM9 61h4v1H9ZM23 61h4v1H23ZM32 61h4v1H32ZM41 61h4v1H41ZM49 61h3v1H49ZM58 61h5v1H58ZM66 61h3v1H66ZM76 61h4v1H76ZM85 61h2v1H85ZM90 61h3v1H90ZM98 61h2v1H98ZM108 61h4v1H108ZM7 62h7v1H7ZM21 62h8v1H21ZM32 62h6v1H32ZM43 62h8v1H43ZM57 62h10v1H57ZM74 62h13v1H74ZM90 62h9v1H90ZM106 62h8v1H106Z"/>';
      let stripes='';
      for(let y=0;y<108;y++){
        const span=Math.round(y<=76?y*55/76:(107-y)*55/31);
        rect(178-span,y,2*span+1,1,yellow);
        if(y<5 || y>102) continue;
        for(let x=-span+3;x<=span-3;x++){
          const stripe=(y-Math.abs(x)*0.56+120)%5;
          if(stripe<(x<0?2.1:3.6)) stripes+='M'+(178+x)+' '+y+'h1v1h-1Z';
        }
      }
      art+='<path fill="'+violet+'" d="'+stripes+'"/></g>';
      line(30,15,'RAM: 128K',violet);
      rect(0,130,320,1,violet);rect(0,165,320,1,violet);
      for(let i=0;i<3;i++){
        rect(0,135+i*8,34,9,violet);
        rect(1,136+i*8,32,7,yellow);
      }
      lines(5,17,'1 SIMIV BASIC 128 MICROSOFT 1.0','2 SIMIV BASIC MICROSOFT 1.0','3 Selezione parametri');
      break;
    }
    case 'prodest': {
      // Ricostruzione della pubblicità italiana. Il testo minuto è indicativo.
      const ink=fg,mid='#608ab2',light='#b1d6e5';
      const text=(s,x,y,color=ink)=>{art+=type.text(s,x,y,1,color)};
      const box=(x,y,w,h,fill=bg)=>{
        rect(x,y,w,h,ink);rect(x+1,y+1,w-2,h-2,fill);
      };
      const window=(x,y,w,h,title)=>{
        rect(x+3,y+3,w,h,mid);box(x,y,w,h);
        box(x,y,w,13,light);rect(x+3,y+3,7,7,ink);
        text(title,x+14,y+3);
      };
      rect(0,0,w,14,ink);
      ['Disco','Archivio','Testo','Extra','Fine'].forEach((s,i)=>text(s,[5,58,136,195,280][i],3,light));
      box(191,0,49,14,light);text('Extra',195,3);
      box(191,13,106,44,light);
      text('Calendario',196,17);text('Calcolatrice',196,31);
      rect(192,42,104,13,ink);text('Orologio',196,45,light);
      window(51,99,102,124,'Calc');
      box(59,118,86,17,light);text('0',132,123);
      ['789/','456*','123-','0.=+'].forEach((s,j)=>[...s].forEach((v,i)=>{
        box(59+i*22,140+j*19,20,17,light);text(v,65+i*22,145+j*19);
      }));
      window(103,79,143,136,'Agenda');
      for(let j=0;j<7;j++)rect(110,102+15*j,126,1,mid);
      window(131,91,126,116,'Orologio');
      rect(138,109,112,72,ink);
      // Reticolo 320 × 256 compensato per il tubo 4:3.
      for(let i=0;i<360;i++){
        const a=i*Math.PI/180;
        for(let r=31;r<33;r++)rect(194+Math.round(.96*r*Math.sin(a)),145-Math.round(r*Math.cos(a)),1,1,light);
        if(i%30===0)rect(193+Math.round(26*Math.sin(a)),144-Math.round(27*Math.cos(a)),2,2,light);
      }
      for(let i=0;i<=22;i++){
        rect(194+i,145-i,2,1,light);
        if(i<15)rect(194-i,145+Math.round(i*.75),2,2,light);
      }
      text('08:07',173,189);
      break;
    }
    case 'atom':
      lines(0,0,'ACORN ATOM','','>');block(1,2);break;
    case 'bbc':case 'electron':{
      const boot=id==='BBC_Export_DE'?['Acorn OS 32K','','Econet Station 001','','BASIC','','>']:
        id==='Acorn_Elk_Plus3'?['Acorn Electron','','Acorn ADFS','','BASIC','','>']:
        id==='BBC_Master_Turbo'?['Acorn TUBE 65C102 Co-Processor','','Acorn ADFS','','BASIC','','>']:
        id==='BBC_Master_ET'?['Acorn MOS','','Econet Station 001','','BASIC','','>']:
        /^(BBC_Master_|Olivetti_)/.test(id)?['Acorn MOS','','Acorn ADFS','','BASIC','','>']:
        id==='BBC_Model_A'?['BBC Computer 16K','','BASIC','','>']:
        id.startsWith('BBC_Bplus_')?['Acorn OS '+id.split('_').at(-1)+'K','','Acorn 1770 DFS','','BASIC','','>']:
        key==='bbc'?['BBC Computer 32K','','Acorn DFS','','BASIC','','>']:['Acorn Electron','','BASIC','','>'];
      lines(0,0,...boot);rect(cw,boot.length*ch-2,cw,teletext?2:1,fg);break;
    }
    case 'b128':case 'b610':case 'b710':case 'b720':
      line(0,0,'*** commodore basic '+(key==='b720'?'256':'128')+', v4.0 ***');
      line(0,3,'ready.');block(0,4);break;
    case 'petN8':case 'petN16':case 'petN32':case 'petNBusiness': {
      const business=key==='petNBusiness';
      const msg=s=>business?s.toLowerCase():s;
      const kb=business?32:Number(key.slice(4));
      line(0,0,msg('### COMMODORE BASIC ###'));
      line(1,2,msg((kb*1024-1025)+' BYTES FREE'));
      line(0,4,msg('READY.'));block(0,5);break;
    }
    case 'petPascal':
      lines(0,0,"Loading 'disk/1.PASCAL'",'Waterloo microPascal Version 1.1','',
        'Copyright 1982 by Waterloo Computing Systems Limited','','Press <RETURN>');
      block(0,6);break;
    case 'petOrig':case 'petJapan':
      line(0,0,'*** COMMODORE BASIC ***');
      line(1,2,'7167 BYTES FREE');
      line(0,4,'READY.');block(0,5);break;
    case 'petFour8':case 'petFour16':case 'petFour32':case 'petFourB':
    case 'pet40':case 'pet80': {
      const business=is('pet80','petFourB');
      const available=key==='petFour8'?7167:key==='petFour16'?15359:31743;
      const msg=s=>business?s.toLowerCase():s;
      line(0,0,msg('*** COMMODORE BASIC 4.0 ***'));
      line(1,2,msg(available+' BYTES FREE'));
      line(0,4,msg('READY.'));block(0,5);break;
    }
    case 'pcw8256':case 'pcw9512': {
      const first=key==='pcw8256';
      lines(0,0,'CP/M Plus   Amstrad plc','',
        (first?'v 1.15':'v 1.4')+', 61K TPA, 1 disc drive, '+(first?'112':'368')+'K drive M:','','A>');
      block(2,4);break;
    }
    case 'cpcplus':
      lines(1,1,'Amstrad Microcomputer  (v4)','','©1985 Amstrad plc','      and Locomotive Software Ltd.');
      rect(65,85,150,24,fg);rect(67,87,146,20,bg);
      lines(9,11,'f1 Amstrad BASIC',"f2 Burnin' Rubber");break;
    case 'cpcplus':
      lines(1,1,'Amstrad Microcomputer  (v4)','','©1985 Amstrad plc','      and Locomotive Software Ltd.');
      rect(65,85,142,24,fg);rect(67,87,138,20,bg);
      lines(9,11,'f1 Amstrad BASIC',"f2 Burnin' Rubber");break;
    case 'cpc664':case 'cpc6128': {
      const small=key==='cpc664';
      lines(1,1,small?'Amstrad 64K Microcomputer  (v2)':'Amstrad 128K Microcomputer  (v3)','',
        '©'+(small?'1984':'1985')+' Amstrad Consumer Electronics plc',
        '          and Locomotive Software Ltd.','','BASIC 1.1');
      line(0,8,'Ready');block(0,9);break;
    }
    case 'cpc':
      lines(1,1,'Amstrad 64K Microcomputer  (v1)','','©1984 Amstrad Consumer Electronics plc','          and Locomotive Software Ltd.','','BASIC 1.0');line(0,8,'Ready');block(0,9);break;
    case 'oric':case 'atmos':
      lines(2,0,'ORIC EXTENDED BASIC V1.'+(key==='oric'?0:1),'© 1983 TANGERINE','',''+(key==='oric'?47870:37631)+' BYTES FREE','','Ready');block(2,6);break;
    case 'mc10':
      lines(0,0,'MICROCOLOR BASIC 1.0','COPYRIGHT 1982 MICROSOFT','OK');block(0,3);break;
    case 'coco3':
      lines(0,0,'EXTENDED COLOR BASIC 2.0','COPR. 1982, 1986 BY TANDY','UNDER LICENSE FROM MICROSOFT','AND MICROWARE SYSTEMS CORP.');
      line(0,5,'OK');block(0,6);break;
    case 'ace':
      line(0,0,'42 OK');line(0,23,'6 7 * .');block(7,23);break;
    case 'strat':
      // Pagina di esempio a caratteri, dopo il caricamento da disco.
      rect(0,8,240,8,'#0000ff');center(1,'O R I C   T E L E S T R A T');
      line(3,4,'HYPER-BASIC','#00ffff');line(3,6,'10 REM CARRES');
      line(3,7,'20 FOR I=1 TO 8');line(3,8,'30 PRINT I;I*I');
      line(3,9,'40 NEXT I');line(3,12,'RUN','#ffff00');
      for(let i=1;i<=8;i++) line(4,13+i,i+'  '+i*i);
      block(3,23);break;
    case 'occ1':
      if (id.endsWith('_Beige')) {
        lines(0,0,'A>DIR','A: WS       COM : WSMSGS   OVR : WSOVLY1  OVR','','A>');
        block(2,3);break;
      }
      rect(104,48,208,3,fg);rect(104,101,208,3,fg);
      rect(104,48,4,56,fg);rect(308,48,4,56,fg);
      center(6,'OSBORNE 1');center(8,'Rev 1.44 (c) 1983 OCC');
      center(12,'Insert disk in Drive A and press RETURN');rect(368,128,7,2,fg);break;
    case 'occ2':
      lines(0,0,'A>DIR','A: PIP      COM : SHOW     COM : HELP     COM : TYPE     COM',
        'A: WS       COM : WSMSGS   OVR : WSOVLY1  OVR','','A>WS');
      block(4,4);break;
    case 'occ4':
      for(let i=0;i<8;i++){
        const d=[32,12,4,0,0,4,12,32][i],w=d===32?0:72-d*2;
        rect(46,27+19*i,527-d*2,8,fg);
        if(w)rect(320+d*2,35+19*i,w,11,fg);
        if(w)rect(501,35+19*i,w,11,fg);
        if(i===0||i===7)rect(360,27+19*i+(i?-3:8),136,3,fg);
      }
      center(19,'O4 Operating System');center(20,'Osborne Computer Corp.');block(5,21);break;
    case 'dragon':case 'coco':case 'extended':
      if(key==='dragon') lines(0,0,'(C) 1982 DRAGON DATA LTD','16K BASIC INTERPRETER 1.0','(C) 1982 BY MICROSOFT');
      else lines(0,0,key==='coco'?'COLOR BASIC 1.0':'EXTENDED COLOR BASIC 1.1','COPYRIGHT (C) '+(key==='coco'?1980:1982)+' BY TANDY','UNDER LICENSE FROM MICROSOFT');
      line(0,4,'OK');block(0,5);break;
    case 'trs3':
      lines(0,0,'Cass?','Memory Size?','Radio Shack Model III Basic',"(c) '80 Tandy",'READY','>');
      rect(8,68,8,4,fg);break;
    case 'trs4': case 'trs4p': {
      // Schermata di avvio 6.2.1, logo TC a blocchi di semigrafica.
      center(0,'TRSDOS 06.02.01 - Copyright 1984 Logical Systems Inc.');
      center(1,'All Rights Reserved. Licensed to Tandy Corporation.');
      center(2,'TRSDOS62  Level-AR');
      for(let j=0;j<48;j++) {
        const half=4+Math.floor(Math.abs(23.5-j)*.49);
        const y=40+Math.floor(j*10/3), height=40+Math.floor((j+1)*10/3)-y;
        rect(308-half*8,y,half*16,height+.5,fg);
        for(let i=1;i<=4;i++) rect(308+half*8+12*i,y,4,height,fg);
      }
      rect(262,58,92,6,bg);rect(302,64,12,35,bg);rect(279,118,58,6,bg);
      for(let j=0;j<12;j++){
        const d=Math.max(0,3-Math.min(j,11-j))*4;
        const y=144+3*j;
        if(j<2||j>=10) rect(264+d,y,88-2*d,3.5,bg);
        else {rect(264+d,y,12,3.5,bg);if(j<4||j>=8)rect(340-d,y,12,3.5,bg);}
      }
      line(0,22,'TRSDOS Ready');rect(0,238,8,2,fg);break;
    }
    case 'trs4d': {
      rect(0,0,640,240,fg);
      rect(8,10,176,80,bg);rect(192,10,440,80,bg);
      line(1,0,'Tandy DeskMate  Version 01.00.00',bg);
      line(61,0,'01/01/86  12:05am',bg);
      line(8,2,'JAN  1986');line(25,1,'Events for Today :');
      for(let i=0;i<31;i++){
        const x=2+3*((i+3)%7),y=3+Math.floor((i+3)/7);
        if(!i)rect(x*8,y*10,16,10,fg);
        line(x,y,String(i+1).padStart(2),i?fg:bg);
      }
      ['Text','Worksheet','Filer','Telecom','Calendar','Mail'].forEach((s,i)=>{
        rect(8+i*105,100,98,10,bg);line(7+i*13-Math.floor(s.length/2),10,s);
      });
      rect(8,120,624,100,bg);line(54,12,'CAL');
      ['DATE','NAME','FREE','ALARM','HOST','PASSWD','SELECT','COPY','DELETE','SWAP'].forEach((s,i)=>{
        line(i*8+2,22,'('+i+')',bg);line(i*8+1,23,s,bg);
      });break;
    }
    case 'level1':case 'level2':{
      const y=key==='level1'?0:2;
      if(y) lines(0,0,'MEMORY SIZE?','RADIO SHACK LEVEL II BASIC');
      lines(0,y,'READY','>');rect(6,(y+2)*12-2,6,2,fg);break;
    }
    case 'ti79':case 'ti':
      ['#f54238','#26ae52',black,'#ddd943','#25ba5c','#fafafa','#3648de','#38cddb','#a939ad','#fa5195','#a5d752','#ccc','#585add','#e17975','#ddbd45','#d7393c'].forEach((c,i)=>{
        rect(i*16,6,16,21,c);rect(i*16,153,16,21,c);
      });
      art+='<path d="M121 40h9v5h8l4 7-6 4-5 8-7-5-3-6-4 3-6-8h10Z" fill="'+fg+'"/>';
      line(15,6,'ti',bg);center(9,'TEXAS INSTRUMENTS');center(11,'HOME COMPUTER');
      center(17,'READY-PRESS ANY KEY TO BEGIN');center(23,key==='ti79'?'©1979 TEXAS INSTRUMENTS':'©1981 TEXAS INSTRUMENTS');break;
    case 'mx16':
      lines(0,0,'Ok','10 PRINT "MSX"','RUN','MSX','Ok');block(0,5);
      ['color','auto','goto','list','run'].forEach((s,i)=>line(i*8,23,s));break;
    case 'msx':
      lines(0,0,'MSX BASIC version 1.0','Copyright 1983 by Microsoft','28815 Bytes free','Ok');block(0,4);
      ['color','auto','goto','list','run'].forEach((s,i)=>line(i*8,23,s));break;
    case 'zx80':case 'zx81':block(0,22);line(0,22,'K',bg);break;
    case 'uk':center(23,'© 1982 Sinclair Research Ltd');break;
    case 'timex':
      lines(0,0,'  10 BORDER 7','  20 PRINT "TIMEX 2068"','  30 GO TO 20');block(0,22);line(0,22,'K',bg);break;
    case 'menu':case 'tape':case 'ab':case 'disk':{
      const late=is('ab','disk');
      const items=[late?'Loader':'Tape Loader',late?'+3 BASIC':'128 BASIC','Calculator','48 BASIC'];
      if(key==='menu') items.push('Tape Tester');
      rect(71,56,114,17+items.length*8,black);
      rect(72,64,112,8+items.length*8,paper);
      rect(72,64,112,8,'#00cccc');
      line(9,7,key==='disk'?'128 +3':key==='ab'?'128 +2A':'128',paper);
      ['#d80000','#dddd00','#00d300','#00dada'].forEach((c,i)=>{
        art+='<path fill="'+c+'" d="M'+(144+8*i)+' 56h8l-8 8h-8Z"/>';
      });
      items.forEach((s,i)=>line(10,8+i,s));
      if(key==='disk') {
        center(22,'©1982, 1986, 1987 Amstrad Plc.');
        line(0,23,'Drives A: and M: available.');
        break;
      }
      if(key==='tape') {line(0,22,'©1986, ©1982 Amstrad Consumer');line(14,23,'Electronics plc')}
      else center(23,late?'©1982, 1986, 1987 Amstrad Plc.':'© 1986 Sinclair Research Ltd');
      break;
    }
    case 'ql':
      rect(172,205,168,28,'#00ff00');rect(180,209,152,20,white);
      line(23,26,'F1...monitor','#ff0000');line(23,27,'F2...TV','#ff0000');
      rect(72,236,368,16,white);rect(75,238,362,12,'#ff0000');center(30,'© 1983 Sinclair Research Ltd');break;
    default:throw Error(id);
  }
  const lcdPanel=is("c386lt","p6040","nekit","olm22","cc40",'nc100','nc150','nc200','alt','acl','anb','pda600','ppc','om10','om15','om15plus','quaderno','model100','hx20','t1100','tp700');
  const [x,y,a,b]=internal?(key==='mz80b'?[0,0,100,100]:key.startsWith('trs')?[10,8,80,84]:lcdPanel?[0,0,100,100]:[6,7,88,86]):[-261,-193,522,386];
  const pad=key==='om28'?0.846:key==='mz80b'?0.835:is('sx1','sx68','sxvi')?0.875:key==='om10'?0.962:lcdPanel?0.925:key.startsWith('occ')?0.98:key==='pc128'?0.81:border===bg?0.93:0.83;

  // Sugli Educator il bordo del segnale segue la curvatura del vetro del PET.
  const background=is('green','pet')
    ? `<path d="M12 4Q50 -2 88 4Q97 5 98 18Q102 50 98 82Q97 95 88 96Q50 102 12 96Q3 95 2 82Q-2 50 2 18Q3 5 12 4Z" fill="${border}"/>`
    : `<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${lcdPanel?0:a/29}" fill="${border}"/>`;
  return `${background}
<svg x="${x+a*(1-pad)/2}" y="${y+b*(1-pad)/2}" width="${a*pad}" height="${b*pad}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-label="${label}">
<defs>${type.defs()}</defs><rect width="${w}" height="${h}" fill="${bg}"/>${art}</svg>`;
}
