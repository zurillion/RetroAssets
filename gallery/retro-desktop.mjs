import { fixed } from './screen-type.mjs';
import { stations } from './retro-systems.mjs';

const rect=(x,y,w,h,c,s='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
const path=(d,c,s='none')=>`<path d="${d}" fill="${c}" stroke="${s}"/>`;
const group=(x,y,a)=>`<g transform="translate(${x} ${y})">${a}</g>`;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const white='#fff', black='#000';
const pointer=(x,y,c=black,s=white)=>group(x,y,path('M0 0V15L4 11L7 17L10 15L7 10H13Z',c,s));

export function sceneInfo(id) {
  const [monitor,os,w,h,doc]=stations[id];
  const mono=!monitor || monitor==='SM124';
  return {monitor,os,w,h,doc,mono,label:os+' · '+w+' × '+h+' · '+(!monitor?'LCD monocromatico':mono?'B/N':'Colore')};
}

function gem({w,h,monitor,mono,os,doc},text,caption) {
  const low=w===320;
  const modern=!os.startsWith('TOS 1');
  const paper=monitor?white:doc==='NOTES'?'#9daa8b':'#b4cbe0';
  const ink=monitor?black:doc==='NOTES'?'#252f23':'#1c2a52';
  const desk=mono?'url(#gem-dots)':modern?'#008080':'#00ff00';
  const t=(s,x,y,center=false)=>group(Math.round(x),Math.round(y),
    `<g transform="scale(1 ${h===200?1:2})">${text(s,0,0,1,ink,center)}</g>`);
  const bar=h===200?11:19;
  const unit=low?1:2, vy=h===200?1:2;
  const icon=(x,y,label,type)=>{
    let a='';
    if(type==='disk') {
      a=path('M0 5L7 0H25V15L20 20H0Z',paper,ink)+path('M0 5H20L25 0M20 5V20','none',ink)
        +rect(3,8,14,2,ink)+rect(14,13,3,3,ink)+caption(label==='HARD DISK'?'C':y===19*vy?'A':'B',7,12,1,ink);
    } else if(type==='bin') {
      a=rect(5,3,14,16,paper,ink)+rect(3,2,18,2,paper,ink)+rect(9,0,6,2,paper,ink)+repeat(4,i=>rect(7+i*3,6,1,11,ink));
    } else if(type==='dir') {
      a=path('M0 3H9L12 6H24V19H0Z',paper,ink)+rect(1,7,22,1,ink);
    } else {
      a=path('M5 0H16L21 5V19H5Z',paper,ink)+path('M16 0V5H21','none',ink)+repeat(4,i=>rect(8,7+2*i,10,1,ink));
    }
    const tw=label.length*6;
    return group(x,y,`<g transform="scale(${unit} ${vy})">${a}</g>`+rect(12*unit-tw/2-2,21*vy,tw+4,9,paper)+caption(label,12*unit,21*vy+1,1,ink,true));
  };
  let a=`<defs><pattern id="gem-dots" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="${paper}"/><path d="M0 0h1v1H0ZM1 1h1v1H1Z" fill="${ink}"/></pattern></defs>`;
  a+=rect(0,0,w,h,desk)+rect(0,0,w,bar,paper,ink)+t('Desk  File  View  Options',low?16:24,vy);
  a+=icon(23*unit,19*vy,'FLOPPY DISK','disk')+icon(23*unit,61*vy,'FLOPPY DISK','disk')+icon(23*unit,h-37*vy,'TRASH','bin');
  if(modern || doc==='STUDIO' || doc==='SEQUENCE') a+=icon(23*unit,103*vy,'HARD DISK','disk');
  const ww=224*unit,wh=124*vy;
  let frame=rect(1,1,ww,wh,ink)+rect(0,0,ww,wh,paper,ink)+rect(0,0,ww,bar,paper,ink);
  frame+=repeat(5,i=>rect(bar+2,(i*2+1)*vy,ww-2*bar-4,1,ink));
  const folder=(modern?'C':'A')+':'+String.fromCharCode(92)+doc+String.fromCharCode(92)+'*.*';
  frame+=rect(ww/2-folder.length*4-3,1,folder.length*8+6,bar-2,paper)+t(folder,ww/2,vy,true);
  frame+=rect(0,0,bar,bar,paper,ink)+rect(3,3,bar-6,bar-6,ink)+rect(ww-bar,0,bar,bar,paper,ink)+rect(ww-bar+2,2,bar-5,bar-5,paper,ink);
  frame+=t(low?' 42496 bytes in 6 items.':'  42,496 bytes used in 6 items.',3,bar+vy)+rect(0,bar*2,ww,1,ink);
  frame+=rect(ww-10*unit,bar*2,10*unit,wh-2*bar,paper,ink)+rect(0,wh-bar,ww,bar,paper,ink);
  frame+=rect(ww-9*unit,bar*2+bar,8*unit,wh-5*bar,'url(#gem-dots)',ink)+rect(bar,wh-bar+2,ww-3*bar,bar-4,'url(#gem-dots)',ink);
  frame+=group(ww-5*unit,bar*2+3,path('M-3 5L0 0L3 5Z',ink))+group(ww-5*unit,wh-bar-8,path('M-3 0L0 5L3 0Z',ink));
  const files=['AUTO','DATA','TOOLS',doc.slice(0,6)+'.PRG','README.TXT',modern?'NEWDESK.INF':'DESKTOP.INF'];
  files.forEach((s,i)=>{frame+=icon((21+69*(i%3))*unit,(29+42*Math.floor(i/3))*vy,s,i<3?'dir':'file')});
  a+=group(73*unit,34*vy,frame);
  // Applicazioni grafiche, sequencer e testi nelle rispettive modalità video.
  const music=['MIDI','SCORES','SEQUENCE','STUDIO','SOUND','MUSIC','AUDIO'].includes(doc);
  const paint=['PAINT','PICTURES'].includes(doc);
  const write=['DOCUMENT','LAYOUT','PUBLISH','TEXT','NOTES'].includes(doc);
  if (music || paint || write) {
    const wide=(write?203:177)*unit,high=87*vy;
    let app=rect(2,2,wide,high,ink)+rect(0,0,wide,high,paper,ink)
      +rect(0,0,wide,bar,paper,ink)+rect(3,3,bar-6,bar-6,ink)
      +t(music?'Track editor':paint?'Picture editor':'Document',wide/2,vy,true);
    if(music) {
      app+=repeat(8,i=>rect(0,bar+9*i*vy,wide,1,ink)+rect(0,bar+9*i*vy,19*unit,9*vy,paper,ink)
        +rect(0,bar+9*i*vy,11*unit,4*vy,ink));
      app+=repeat(8,i=>rect((20+19*i)*unit,bar,1,high-bar,ink));
      app+=repeat(13,i=>rect((23+11*i)*unit,bar+((i*3+doc.length)%7*9+2)*vy,(i%3?9:15)*unit,5*vy,mono?ink:i%2?desk:'#e53532',ink));
    } else if(paint) {
      app+=rect(3,15,171,69,'#3399ee')+'<circle cx="128" cy="38" r="15" fill="#ffff33"/>'
        +path('M3 73L50 21L83 62L109 45L165 81H3Z','#6655aa')
        +path('M33 40L50 21L66 41L53 34L49 39L44 33Z',white)
        +path('M3 60Q66 85 174 60V84H3Z','#00882b');
    } else {
      app+=t(doc,14*unit,18*vy)+rect(14*unit,30*vy,wide-28*unit,2,ink);
      app+=repeat(5,i=>t(['The quick brown fox','jumps over the lazy dog.','','Atari ST','Desktop publishing'][i],14*unit,(36+i*9)*vy));
    }
    a+=group(101*unit,82*vy,app);
  }
  return a+pointer(205*unit,96*vy,ink,paper);
}

function workbench({h,os,doc},text) {
  const old=os.startsWith('Workbench 1');
  const bg=old?'#0055aa':'#aaa',fg=old?white:black,blue=old?white:'#6688bb';
  const accent=old?'#ff8800':blue,tall=h>=400;
  const height=tall?h/2:h;
  const label=(s,x,y,c=fg,center=false)=>text(s,x,y,1,c,center);
  const icon=(x,y,name,type)=>{
    let shape;
    if(type==='disk') shape=rect(0,0,42,21,blue,black)+rect(6,0,30,9,old?bg:white,black)+rect(9,12,23,9,black)+rect(15,13,9,7,accent);
    if(type==='drawer') shape=path('M2 4H46V16H2Z',old?white:'#888',black)+path('M3 4L11 0H53L46 4Z',white,black)
      +path('M46 4L53 0V12L46 16Z',black)+rect(4,6,40,8,blue,black)+rect(19,8,12,2,accent,black)
      +rect(1,17,45,5,old?accent:'#777',black)+rect(20,18,9,2,white);
    if(type==='tool') shape=rect(0,3,46,19,blue,black)+rect(2,7,42,13,white,black)+path('M5 18L15 10L21 15L27 8L40 18Z',accent,black);
    if(type==='bin') shape=rect(10,4,25,18,blue,black)+rect(6,2,33,3,white,black)+rect(18,0,10,2,black)+repeat(4,i=>rect(14+i*5,7,2,13,black));
    if(name==='Clock') shape=rect(2,0,42,23,blue,black,10)+rect(6,2,34,19,white,black,9)
      +path('M12 14L21 10L32 5M21 10L25 16','none',black)+rect(20,2,3,2,black);
    if(name==='Printer') shape=rect(9,0,26,15,white,black)+repeat(4,i=>rect(12,2+2*i,18,1,black))+rect(2,10,40,12,blue,black)+rect(7,14,30,4,black);
    if(name==='ScreenMode') shape=rect(6,0,33,19,bg,black)+rect(10,2,25,14,blue,black)+rect(12,20,20,2,white,black);
    if(name==='Shell'||name==='Say') shape=rect(0,1,44,21,blue,black)+rect(3,5,38,15,black)+label('1>',6,8,white)+rect(23,14,9,1,white);
    if(['Pointer','SetMap','IconEdit','Notepad'].includes(name)) shape=rect(5,1,36,21,white,black)
      +repeat(4,i=>rect(10,6+i*3,23,1,black))+path('M20 20L39 0H44L25 20Z',accent,black);
    if(name==='Palette'||name==='Boxes'||name==='Calculator') shape=rect(4,0,36,23,blue,black)
      +repeat(9,i=>rect(8+i%3*10,3+6*Math.floor(i/3),8,5,[black,white,accent][i%3]));
    return group(x,y,shape+label(name,22,25,fg,true));
  };
  function win(x,y,w,wh,title,body,active) {
    const edge=active?blue:old?white:bg;
    let a=rect(0,0,w,wh,bg,black)+rect(0,0,w,10,edge,black)+rect(0,10,4,wh-10,edge,black)
      +rect(w-17,10,17,wh-10,edge,black)+rect(0,wh-7,w,7,edge,black)
      +rect(1,0,19,10,edge,black)+rect(7,3,7,4,black)+label(title,27,2,black);
    if(old && !active) a+=repeat(4,i=>rect(32+title.length*8,1+i*2,w-80-title.length*8,1,bg));
    a+=rect(w-43,0,21,10,edge,black)+rect(w-21,0,21,10,edge,black)+rect(w-39,2,13,6,bg,black)
      +rect(w-18,2,10,5,white,black)+rect(w-13,4,9,4,blue,black)+rect(w-14,13,11,wh-40,bg,black)
      +rect(8,wh-6,w-63,4,bg,black)+path(`M${w-16} ${wh-2}h14v-7Z`,black);
    return group(x,y,a+body);
  }
  let a=rect(0,0,640,height,bg)+rect(0,0,640,11,old?white:bg,black)
    +label(old?'Workbench release.       362112 free memory':'Amiga Workbench   744,312 graphics mem   0 other mem',7,2,old?bg:black)
    +rect(617,1,19,9,blue,black)+rect(620,3,10,5,white,black);
  a+=icon(554,22,old?'RAM DISK':'Ram Disk','disk')+icon(554,67,old?'Workbench':'Workbench'+os.split(' ')[1],'disk')+icon(554,112,'Extras','disk');
  const first=os==='Workbench 1.0';
  const names=old?['System','Prefs','Demos','Utilities','Clock','Trashcan']:['System','Tools','Utilities','Prefs','Expansion','Trashcan'];
  a+=win(19,23,424,118,'Workbench',names.map((s,i)=>icon(29+i%4*101,19+Math.floor(i/4)*46,s,s==='Trashcan'?'bin':s==='Clock'?'tool':'drawer')).join(''),false);
  const items=first?['Preferences','Clock','Notepad','Calculator']:doc==='Prefs'||doc==='Preferences'?['Palette','Pointer','Printer','ScreenMode']:
    doc==='Demos'?['Lines','Boxes','Dots','Speech']:doc==='Tools'?['Calculator','Clock','IconEdit','ShowConfig']:
    doc==='System'?['Format','DiskCopy','Shell','SetMap']:doc==='Storage'?['DOSDrivers','Keymaps','Monitors','Printers']:['Clock','Notepad','More','Say'];
  const yy=height-99;
  a+=win(114,yy,398,81,doc,items.map((s,i)=>icon(26+i*91,27,s,doc==='Storage'?'drawer':'tool')).join(''),true);
  if (doc==='Demos') {
    const ball=repeat(6,j=>repeat(6,i=>{
      const dx=i-2.5,dy=j-2.5;
      if(dx*dx+dy*dy>9) return '';
      return rect(i*13,j*7,13,7,(i+j)%2?white:accent);
    }));
    a+=win(260,70,201,87,'Bouncing Ball',rect(5,11,177,67,bg)+group(51,21,ball));
  }
  if (doc==='Prefs' || doc==='Preferences') {
    let aClock='<ellipse cx="70" cy="42" rx="49" ry="25" fill="white" stroke="black"/>';
    aClock+=repeat(12,i=>rect(68+42*Math.sin(i*Math.PI/6),41+21*Math.cos(i*Math.PI/6),4,2,black));
    a+=win(370,46,153,79,'Clock',aClock+path('M44 32L72 41L90 26L74 44Z',black));
  }
  a+=pointer(364,yy+44,old?accent:'#df5252',black);
  // Quattro penne per le finestre. Il puntatore hardware ha colori propri.
  a=a.replaceAll('#888',bg).replaceAll('#777',black);
  if(old) a=a.replaceAll('"#000"','"#000022"');
  return `<g transform="scale(1 ${tall?2:1})">${a}</g>`;
}

function unix({h,doc},text) {
  const hel=doc==='helios';
  const terminal=(s,y)=>group(12,y,'<g transform="scale(1 2)">'+text(s,0,0)+'</g>');
  const bg=hel?'#435c83':'#787d81';
  const shell=(x,y,w,height,title,lines)=>{
    let a=rect(4,4,w,height,black)+rect(0,0,w,height,'#efede4',black)+rect(0,0,w,20,'#b7b9b6',black)
      +rect(2,2,16,16,'#ccc',black)+rect(w-19,2,16,16,'#ccc',black)+text(title,w/2,5,1,black,true);
    lines.forEach((s,i)=>{a+=terminal(s,32+i*21)});
    return group(x,y,a+rect(38,30+lines.length*21,9,15,black));
  };
  let a=rect(0,0,640,h,bg)+shell(20,23,418,238,'xterm',['login: guest','Welcome to '+(hel?'Helios':'Amiga UNIX'),'','% ls','bin  dev  etc  lib  tmp  usr']);
  a+=shell(152,h-234,451,202,hel?'Helios Shell':'Console',['% uname',hel?'Helios':'UNIX System V','% pwd',hel?'/helios/users':'/home/guest','%']);
  a+=group(548,75,`<circle r="55" fill="white" stroke="black" stroke-width="4"/>`
    +repeat(12,i=>`<g transform="rotate(${i*30})">${rect(-2,-49,4,8,black)}</g>`)+path('M-29 -19L3 -4L30 26L-4 3Z',black));
  return a+pointer(422,165);
}

function player({doc},text) {
  const cdtv=doc==='CDTV',gold='#ffd352',cyan='#46e4fa';
  const digit=(s,x,y,size,c)=>group(x,y,[...s].map((n,i)=>{
    const bits=[63,6,91,79,102,109,125,7,127,111][+n];
    const segs=['M1 0h6v1H1Z','M7 1h1v5H7Z','M7 7h1v5H7Z','M1 12h6v1H1Z','M0 7h1v5H0Z','M0 1h1v5H0Z','M1 6h6v1H1Z'];
    return `<g transform="scale(${size}) translate(${i*10} 0)">${n===':'?path('M3 3h2v2H3ZM3 8h2v2H3Z',c):segs.map((d,k)=>path(d,bits&(1<<k)?c:'#302f32')).join('')}</g>`;
  }).join(''));
  let a=`<defs><linearGradient id="cd-sky" x2="0" y2="1"><stop stop-color="${cdtv?'#80aaff':'#4475cf'}"/><stop offset="1" stop-color="${cdtv?'#ebaf96':'#15083d'}"/></linearGradient><linearGradient id="cd-chrome"><stop stop-color="#77778b"/><stop offset=".35" stop-color="#eeeeef"/><stop offset=".6" stop-color="#848496"/><stop offset=".95" stop-color="#e0e0df"/></linearGradient></defs>`;
  a+=rect(0,0,320,256,'url(#cd-sky)')+rect(45,53,64,35,'#141521','#dedddc',7)+digit('01',63,60,1.6,gold)
    +path('M45 86L74 113L104 86Z','none','#dedddc')+'<ellipse cx="106" cy="116" rx="83" ry="8" fill="url(#cd-chrome)" stroke="#252437"/><ellipse cx="76" cy="116" rx="10" ry="2" fill="#222"/>';
  a+=repeat(20,i=>group(137+30*(i%5),37+22*Math.floor(i/5),rect(0,0,29,21,black,'#aaa',4)+digit(String(i+1).padStart(2,'0'),6,4,1,i<17?gold:'#544a42')));
  const play='M12 5L29 14L12 23Z',stop='M11 7H26V22H11Z',back='M19 5L5 14L19 23ZM32 5L19 14L32 23Z';
  const button=(x,y,w,d)=>group(x,y,rect(1,2,w,30,'#171622',black,4)+rect(0,0,w,29,'#37343a','#aaa',4)+path(d,gold));
  if(!cdtv) a+=rect(34,143,251,79,'url(#cd-chrome)',black,6);
  a+=rect(43,151,87,31,'#121527',white,5)+digit('01:45',52,157,1.4,cyan);
  const controls=[back,play,'M6 5L20 14L6 23ZM20 5L34 14L20 23Z',stop];
  controls.forEach((d,i)=>{a+=button((cdtv?12:133)+i*36,cdtv?188:151,36,d)});
  ['TIME','REPEAT','RANDOM','INTRO'].forEach((s,i)=>{
    const x=cdtv?165+i%2*65:42+i*59,y=cdtv?151+37*Math.floor(i/2):186;
    a+=button(x,y,56,'M5 5h4v4H5Z')+text(s,x+29,y+12,1,white,true);
  });
  return a;
}

export function desktop16(id) {
  const p=sceneInfo(id);
  const type=p.doc==='DOS'?fixed('dos',6):p.os.startsWith('TOS')?fixed('gem'):
    p.os.includes('CD Player')?fixed('panel',6):p.os.includes('X11')?fixed('console'):fixed('terminal');
  const {text,defs}=type,small=fixed('caption',6);
  let ui;
  if (p.doc==='DOS') {
    const lines=['DIP Operating System 2.11','','C:'+String.fromCharCode(92)+'>DIR',' Volume in drive C is PORTFOLIO',' NOTES    TXT       512',' ADDRESS  ADR      1024','','C:'+String.fromCharCode(92)+'>'];
    ui=rect(0,0,240,64,'#98b5a6')+lines.map((s,i)=>text(s,0,i*8,1,'#213d35')).join('')+rect(24,62,5,2,'#213d35');
  } else if(p.os.includes('X11')) ui=unix(p,text);
  else if(p.os.startsWith('TOS')) ui=gem(p,text,small.text);
  else if(p.os.includes('CD Player')) ui=player(p,text);
  else ui=workbench(p,text);
  return `<defs>${defs()}${small.defs()}</defs><g shape-rendering="crispEdges">${ui}</g>`;
}
