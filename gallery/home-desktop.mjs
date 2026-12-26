import {armScreen, armMode} from './acorn-desktop.mjs';
import {fixed} from './screen-type.mjs';
import {home} from './home-systems.mjs';

const black='#000000',white='#ffffff',phosphor='#81fa84',paper='#cdcdcd';
const profiles={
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
  apple:['Applesoft BASIC · fosfori verdi',40,24,phosphor,black,black,7],
  color:['Applesoft BASIC',40,24,white,black,black,7],
  memo:['Atari Memo Pad',40,24,'#ace8ff','#123fa8',black],
  test:['Atari Self Test',40,24,'#ffcb36','#084603',black],
  atari:['Atari BASIC',40,24,'#ace8ff','#123fa8',black],
  cpc:['Locomotive BASIC 1.0',40,25,'#ffff80','#000080','#000080'],
  bbc:['BBC BASIC · MODE 7',40,25,white,black,black,12,20],
  electron:['BBC BASIC · MODE 6',40,25,white,black,black,8,10],
  oric:['Oric BASIC 1.0',40,28,black,white,black,6],
  atmos:['Oric BASIC 1.1',40,28,black,white,black,6],
  dragon:['Dragon BASIC',32,16,'#032d09','#00ff00',black,8,12],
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

export function sceneInfo(id) {
  const key=home[id];
  if (armMode(id,key)) return armMode(id,key);
  const [name,cols,rows,fg,bg,border,cw=8,ch=8]=profiles[key];
  const w=cw*cols,h=ch*rows;
  const mode=key==='bbc'?'40 × 25 caratteri':key==='electron'?'320 × 200 · 25 righe':w+' × '+h;
  return {key,cols,rows,fg,bg,border,cw,ch,w,h,label:name+' · '+mode};
}

// Il passo dei caratteri e il rapporto dei pixel sono indipendenti.
export function raster(id,internal) {
  const {key,cols,rows,fg,bg,border,cw,ch,w,h,label}=sceneInfo(id);
  if (armMode(id,key)) return armScreen(id,key);
  const is=(...keys)=>keys.includes(key);
  const style=is('cbm','green','pet','sx','ted','plus','max','c128','vdc')?'commodore':
    is('memo','cart','test','atari')?'atari':is('uk','menu','tape','ab','disk','timex','zx80','zx81')?'spectrum':
    is('cpc','vic')?key:is('electron','prodest')?'acorn':'narrow';
  const teletext=key==='bbc',type=fixed(style,key==='domesday'?8:teletext?6:cw);
  let art='';
  function rect(x,y,a,b,color) {
    art+=`<rect x="${x}" y="${y}" width="${a}" height="${b}" fill="${color}"/>`;
  }
  function line(col,row,s,color=fg) {
    if(col<0 || row<0 || row>=rows || col+s.length>cols) throw Error(id+' '+s);
    const offset=teletext?3:ch===12?3:ch===10?1:style==='atari'?1:0;
    art+=type.text(s,col*cw,row*ch+offset,teletext?2:1,color);
  }
  const center=(row,s,color)=>line(Math.floor((cols-s.length)/2),row,s,color);
  const block=(x,y,c=fg)=>rect(x*cw,y*ch,cw,ch,c);
  const lines=(x,y,...list)=>list.forEach((s,i)=>line(x,y+i,s));
  switch(key){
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
    case 'cpc':
      lines(1,1,'Amstrad 64K Microcomputer  (v1)','','©1984 Amstrad Consumer Electronics plc','          and Locomotive Software Ltd.','','BASIC 1.0');line(0,8,'Ready');block(0,9);break;
    case 'oric':case 'atmos':
      lines(2,0,'ORIC EXTENDED BASIC V1.'+(key==='oric'?0:1),'© 1983 TANGERINE','',''+(key==='oric'?47870:37631)+' BYTES FREE','','Ready');block(2,6);break;
    case 'dragon':case 'coco':case 'extended':
      if(key==='dragon') lines(0,0,'(C) 1982 DRAGON DATA LTD','16K BASIC INTERPRETER 1.0','(C) 1982 BY MICROSOFT');
      else lines(0,0,key==='coco'?'COLOR BASIC 1.0':'EXTENDED COLOR BASIC 1.1','COPYRIGHT (C) '+(key==='coco'?1980:1982)+' BY TANDY','UNDER LICENSE FROM MICROSOFT');
      line(0,4,'OK');block(0,5);break;
    case 'level1':case 'level2':{
      const y=key==='level1'?0:4;
      if(y) lines(0,0,'MEMORY SIZE?','','RADIO SHACK LEVEL II BASIC');
      lines(0,y,'READY','>');rect(6,(y+2)*12-2,6,2,fg);break;
    }
    case 'ti':
      ['#f54238','#26ae52',black,'#ddd943','#25ba5c','#fafafa','#3648de','#38cddb','#a939ad','#fa5195','#a5d752','#ccc','#585add','#e17975','#ddbd45','#d7393c'].forEach((c,i)=>{
        rect(i*16,6,16,21,c);rect(i*16,153,16,21,c);
      });
      art+='<path d="M121 40h9v5h8l4 7-6 4-5 8-7-5-3-6-4 3-6-8h10Z" fill="'+fg+'"/>';
      line(15,6,'ti',bg);center(9,'TEXAS INSTRUMENTS');center(11,'HOME COMPUTER');
      center(17,'READY-PRESS ANY KEY TO BEGIN');center(23,'©1981 TEXAS INSTRUMENTS');break;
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
  const [x,y,a,b]=internal?[6,7,88,86]:[-261,-193,522,386];
  const pad=border===bg?0.93:0.83;

  return `<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${a/29}" fill="${border}"/>
<svg x="${x+a*(1-pad)/2}" y="${y+b*(1-pad)/2}" width="${a*pad}" height="${b*pad}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-label="${label}">
<defs>${type.defs()}</defs><rect width="${w}" height="${h}" fill="${bg}"/>${art}</svg>`;
}
