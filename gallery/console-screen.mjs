import {fixed} from './screen-type.mjs';

// Le dimensioni dei due schermi analogici definiscono coordinate di disegno.
// Le altre sono le matrici della singola scena prima della correzione sul CRT.
const modes={
  odyssey:[400,300,'Odyssey · segnale analogico'],
  vcs:[160,192,'VCS · pista a due corsie'],
  g7:[160,200,'Videopac · selezione'],
  intv:[160,96,'Intellivision · campo da gioco'],
  coleco:[256,192,'ColecoVision · avviso senza cartuccia'],
  // modalità
};

export function consoleMode(key) {
  if (!Object.hasOwn(modes,key)) return null;
  const [w,h,title]=modes[key];
  return {key,w,h,label:['odyssey','vector'].includes(key)?title:title+' · '+w+' × '+h};
}

export function consoleScreen(key,internal) {
  const {w,h,label}=consoleMode(key);
  const type=fixed('narrow');
  let art='',bg='#10111a';
  const white='#fbfaf3';
  const box=(x,y,a,b,c=white)=>{
    art+='<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" fill="'+c+'"/>';
  };
  const path=(d,c,stroke='none',sw=1)=>{
    art+='<path d="'+d+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
  };
  const text=(s,y,c=white,size=1,x=w/2,center=true)=>{art+=type.text(s,x,y,size,c,center)};
  switch(key) {
    case 'odyssey':
      bg='#121215';
      box(198,0,4,h); box(58,103,13,16); box(334,179,13,16); box(146,120,7,8);
      break;
    case 'vcs':
      bg='#609344';
      box(24,0,112,192,'#d7c286'); box(28,0,104,192,'#555763');
      for (let y=0;y<192;y+=24) {
        box(79,y,2,12); box(24,y,4,12,'#dc6644'); box(132,y,4,12,'#dc6644');
      }
      for(const [x,y,c] of [[48,72,'#e76a46'],[100,116,'#f9d83c']]){
        box(x,y,9,20,c); box(x+1,y+5,7,4,bg); box(x+1,y+14,7,3,bg);
        for(const t of [x-2,x+9])for(const u of [y+2,y+14]) box(t,u,2,5,'#12151c');
      }
      box(0,0,w,20,'#131216'); text('03      02',6,'#ffe899');
      break;
    case 'g7':
      bg='#101218';
      text('SELECT GAME',96,white);
      break;
    case 'intv':
      bg='#46883a';
      for(const x of [3,65,80,95,156]) box(x,7,1,82);
      for(const y of [6,88])box(3,y,154,1);
      for(const x of [3,136])for(const y of [28,67])box(x,y,21,1);
      for(const x of [23,136])box(x,28,1,39);
      for(const x of [12,47,63,102,128,145]) {
        const y=16+(x*13)%57,c=x<80?'#fece32':'#4635ad';
        box(x,y,3,3,'#f7be84'); box(x-1,y+3,5,4,c); box(x-1,y+7,2,3); box(x+2,y+7,2,3);
      }
      box(86,49,3,3);
      break;
    case 'coleco':
      [...'COLECOVISION'].forEach((a,i)=>text(a,35,[white,white,'#fee6ab','#7edbce'][i%4],2,40+i*16));
      text('TURN GAME OFF',93);
      text('BEFORE INSERTING CARTRIDGE',106);
      text('OR EXPANSION MODULE.',119);
      text('(C) 1982 COLECO',146);
      break;
    // scene
    default: throw Error(key);
  }
  const area=internal?'x="0" y="0" width="100" height="100"':
    'x="-235" y="-174" width="470" height="348"';
  return (internal?'':'<rect x="-264" y="-202" width="528" height="404" fill="'+bg+'"/>')+
    '<svg '+area+' viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-label="'+label+'">'+
    '<defs>'+type.defs()+'</defs><rect width="'+w+'" height="'+h+'" fill="'+bg+'"/>'+art+'</svg>';
}
