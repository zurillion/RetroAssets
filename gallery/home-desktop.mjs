import {alphabet} from './pixel.mjs';
import {home} from './home-systems.mjs';

const font={...alphabet,'©':'3e415d5555413e',']':'417f','(':'1c2241',')':'41221c','"':'070007','?':'0201510906'};
const black='#090a0d',white='#efefeb',phosphor='#81fa84',paper='#ced0d5';
const profiles={
  cbm:['Commodore 64 BASIC V2',40,25,'#958bff','#403399','#958bff'],
  green:['Commodore BASIC V2 · fosfori verdi',40,25,phosphor,'#0e271a','#40804a'],
  sx:['SX-64 BASIC V2',40,25,'#3839ab',white,'#67ddea'],
  max:['MAX BASIC · cartuccia',40,25,'#958bff','#403399','#958bff'],
  vic:['CBM BASIC V2',22,23,'#3024b6',white,'#70d6d1'],
  ted:['Commodore BASIC V3.5',40,25,'#333496',white,'#8281ce'],
  c128:['Commodore BASIC V7.0',40,25,'#a3f398','#36393a','#a3f398'],
  vdc:['BASIC V7.0 · VDC RGBI',80,25,'#99ff99',black,black],
  apple:['Applesoft BASIC · fosfori verdi',40,24,phosphor,black,black,7],
  color:['Applesoft BASIC',40,24,white,black,black,7],
  memo:['Atari Memo Pad',40,24,'#99e3fe','#1746bc',black],
  test:['Atari Self Test',40,24,'#ffcb36','#084603',black],
  atari:['Atari BASIC',40,24,'#99e3fe','#1746bc',black],
  cpc:['Locomotive BASIC 1.0',40,25,'#f9f56f','#122795','#122795'],
  bbc:['BBC BASIC · MODE 7',40,25,white,black,black],
  electron:['BBC BASIC · MODE 6',40,25,white,black,black,8,10],
  oric:['Oric BASIC 1.0',40,28,black,white,black,6],
  atmos:['Oric BASIC 1.1',40,28,black,white,black,6],
  dragon:['Dragon BASIC',32,16,'#032d09','#27ee24',black,8,12],
  coco:['Color BASIC',32,16,'#063210','#41e444',black,8,12],
  extended:['Extended Color BASIC',32,16,'#063210','#41e444',black,8,12],
  level1:['Level I BASIC',64,16,white,black,black,6,12],
  level2:['Level II BASIC',64,16,white,black,black,6,12],
  ti:['TI Home Computer',32,24,'#15141c','#44dce8','#44dce8'],
  msx:['MSX BASIC 1.0',40,24,white,'#454aba','#454aba',6],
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
  const [name,cols,rows,fg,bg,border,cw=8,ch=8]=profiles[key];
  const w=cw*cols,h=ch*rows;
  const mode=key==='bbc'?'40 × 25':key==='electron'?'320 × 200':w+' × '+h;
  return {key,cols,rows,fg,bg,border,cw,ch,w,h,label:name+' · '+mode};
}

// Il passo dei caratteri e il rapporto dei pixel sono indipendenti.
export function raster(id,internal) {
  const {key,cols,fg,bg,border,cw,ch,w,h}=sceneInfo(id);
  const is=(...keys)=>keys.includes(key);
  const bold=is('cbm','green','sx','vic','ted','plus','max','c128','vdc','atari','cart','memo','test','bbc','electron','cpc');
  let art='';
  function rect(x,y,a,b,color) {
    art+=`<rect x="${x}" y="${y}" width="${a}" height="${b}" fill="${color}"/>`;
  }
  function line(col,row,s,color=fg) {
    if(col+s.length>cols) throw Error(id+' '+s);
    let path='';
    for(const c of s){
      const glyph=font[c].match(/../g).map(a=>parseInt(a,16));
      const size=glyph.length+(bold?1:0);
      const left=col*cw+Math.floor((cw-size)/2);
      for(let j=0;j<7;j++){
        const y=row*ch+j+Math.floor((ch-7)/2);
        for(let i=0;i<size;i++){
          const bit=k=>(glyph[k]|(bold?glyph[k-1]:0))&(1<<j);
          if(!bit(i)) continue;
          const start=i;
          while(bit(i+1))i++;
          path+='M'+(left+start)+' '+y+'h'+(i-start+1)+'v1H'+(left+start)+'Z';
        }
      }
      col++;
    }
    if(path) art+='<path fill="'+color+'" d="'+path+'"/>';
  }
  const center=(row,s,color)=>line(Math.floor((cols-s.length)/2),row,s,color);
  const block=(x,y,c=fg)=>rect(x*cw,y*ch,cw,ch,c);
  const lines=(x,y,...list)=>list.forEach((s,i)=>line(x,y+i,s));
  switch(key){
    case 'cbm':case 'green':case 'sx':
      center(1,key==='sx'?'**** SX-64 BASIC V2 ****':'**** COMMODORE 64 BASIC V2 ****');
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
      lines(0,0,']HOME',']10 FOR I = 1 TO 5',']20 PRINT "APPLE II"',']30 NEXT I',']RUN','APPLE II','APPLE II','APPLE II','APPLE II','APPLE II','',']');
      block(1,11);break;
    case 'memo':line(2,0,'ATARI COMPUTER - MEMO PAD');block(2,1);break;
    case 'cart':case 'atari':line(2,0,'READY');block(2,1);break;
    case 'test':
      center(3,'SELF TEST');rect(32,54,256,1,white);rect(32,142,256,1,white);
      ['MEMORY','AUDIO-VISUAL','KEYBOARD','ALL TESTS'].forEach((s,i)=>line(10,9+i*2,s,i?'#c978ef':fg));
      center(20,'SELECT START OR RESET','#bffa45');break;
    case 'bbc':case 'electron':{
      const boot=key==='bbc'?['BBC Computer 32K','','Acorn DFS','','BASIC','','>']:['Acorn Electron','','BASIC','','>'];
      lines(0,0,...boot);rect(8,boot.length*ch-2,8,1,fg);break;
    }
    case 'cpc':
      lines(1,1,'Amstrad 64K Microcomputer  (v1)','','©1984 Amstrad Consumer Electronics plc','and Locomotive Software Ltd.','','BASIC 1.0','Ready');block(1,8);break;
    case 'oric':case 'atmos':
      lines(2,1,'ORIC EXTENDED BASIC V1.'+(key==='oric'?0:1),'© 1983 TANGERINE','',''+(key==='oric'?47870:37631)+' BYTES FREE','','Ready');block(2,7);break;
    case 'dragon':case 'coco':case 'extended':
      if(key==='dragon') lines(0,0,'(C) 1982 DRAGON DATA LTD','16K BASIC INTERPRETER 1.0','(C) 1982 BY MICROSOFT');
      else lines(0,0,key==='coco'?'COLOR BASIC 1.0':'EXTENDED COLOR BASIC 1.1','COPYRIGHT (C) '+(key==='coco'?1980:1982)+' BY TANDY','UNDER LICENSE FROM MICROSOFT');
      line(0,4,'OK');block(0,5,'#ffee38');break;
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
      ['color','auto','goto','list','run'].forEach((s,i)=>{rect(48*i,184,30,8,fg);line(8*i,23,s,bg)});break;
    case 'zx80':case 'zx81':block(0,22);line(0,22,'K',bg);break;
    case 'uk':center(23,'© 1982 Sinclair Research Ltd');break;
    case 'timex':
      lines(0,0,'  10 BORDER 7','  20 PRINT "TIMEX 2068"','  30 GO TO 20');block(0,22);line(0,22,'K',bg);break;
    case 'menu':case 'tape':case 'ab':case 'disk':{
      const late=is('ab','disk');
      const items=[late?'Loader':'Tape Loader',late?'+3 BASIC':'128 BASIC','Calculator','48 BASIC'];
      if(key==='menu') items.push('Tape Tester');
      rect(71,56,114,9+items.length*8,black);
      rect(72,64,112,items.length*8,paper);
      rect(72,64,112,8,'#00cccc');
      line(9,7,key==='disk'?'+3':key==='menu'?'128':'+2',paper);
      ['#d80000','#dddd00','#00d300','#00dada'].forEach((c,i)=>{
        art+='<path fill="'+c+'" d="M'+(144+8*i)+' 56h8l-8 8h-8Z"/>';
      });
      items.forEach((s,i)=>line(10,8+i,s));
      if(key==='tape') {center(22,'©1986, ©1982 Amstrad Consumer');center(23,'Electronics plc')}
      else center(23,late?'©1982, 1986, 1987 Amstrad Plc.':'© 1986 Sinclair Research Ltd');
      break;
    }
    case 'ql':
      rect(193,184,126,35,'#0cff38');line(25,24,'F1...Monitor',black);line(25,26,'F2...TV',black);
      rect(68,221,376,13,'#ea1b20');center(28,'© 1983 Sinclair Research Ltd');break;
    default:throw Error(id);
  }
  const [x,y,a,b]=internal?[6,7,88,86]:[-261,-193,522,386];
  const pad=border===bg?0.93:0.83;
  const frame=(u,v)=>`translate(${x+a*(1-u)/2} ${y+b*(1-v)/2}) scale(${a*u/w} ${b*v/h})`;
  return `<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${a/29}" fill="${border}"/>
<g transform="${frame(pad,pad)}"><rect width="${w}" height="${h}" fill="${bg}"/>${art}</g>`;
}
