import {fixed} from './screen-type.mjs';

// Le dimensioni dei due schermi analogici definiscono coordinate di disegno.
// Le altre sono le matrici della singola scena prima della correzione sul CRT.
const modes={
  odyssey:[400,300,'Odyssey · segnale analogico'],
  vcs:[160,192,'VCS · pista a due corsie'],
  g7:[160,200,'Videopac · selezione'],
  intv:[160,96,'Intellivision · campo da gioco'],
  coleco:[256,192,'ColecoVision · avviso senza cartuccia'],
  aqua:[320,200,'Aquarius · Microsoft BASIC'],
  fc:[256,240,'Famicom · volo al tramonto'],
  nes:[256,240,'NES · le isole'],
  sms:[256,192,'Master System · la valle'],
  pce:[256,224,'PC Engine · orbita'],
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
    case 'aqua':
      bg='#bfc9bf';
      ['10 PRINT "AQUARIUS"','20 GOTO 10','RUN','AQUARIUS','AQUARIUS','AQUARIUS','AQUARIUS','AQUARIUS'].forEach((s,i)=>text(s,i*8+9,'#17171b',1,9,false));
      break;
    case 'fc':
      bg='#50296f';
      for (let i=0;i<5;i++) box(0,51+i*29,w,29,['#98417f','#dd5178','#ff8657','#ffbd6c','#ef6750'][i]);
      for(let y=-26;y<26;y++){
        const dx=Math.round(Math.sqrt(676-y*y));
        box(166-dx,136+y,2*dx,1,'#ffee92');
      }
      for(let i=0;i<32;i++) {
        const y=147+(i*37)%28;
        box(i*8,y,8,240-y,'#39275a');
        box(i*8+2,y+7,2,4,'#ffc86a');
        box(i*8,192+i%4*6,8,48,'#150f2e');
      }
      for(let i=0;i<5;i++)box(68+i*4,107+i*2,4,22-i*4,white);
      box(61,115,31,5,white); box(58,116,7,3,'#f77a26');
      text('01    005100     HI  012000',14);
      break;
    case 'nes':
      bg='#608aee';
      for(const [x,y] of [[11,98],[77,65],[145,117],[205,55]]) {
        box(x,y,38,7); box(x+6,y-5,24,7); box(x+14,y-10,9,7);
      }
      for(const [x,y,len] of [[0,182,64],[91,151,64],[192,125,64]]) {
        box(x,y,len,240-y,'#a74b29');
        for(let i=x;i<x+len;i+=16) for(let j=y;j<240;j+=16) {
          box(i,j,7,7,'#e78743'); box(i+8,j+8,7,7,'#e78743');
        }
        box(x,y,len,9,'#285123'); box(x,y,len,4,'#b1da32');
        box(x+22,y-24,5,24,'#71391e'); box(x+12,y-42,24,22,'#1b752f'); box(x+16,y-46,16,30,'#49ae36');
      }
      box(0,217,w,23,'#0c41a7');box(0,216,w,3,'#7cdeff');
      box(76,120,14,13,'#ea473f'); box(78,122,10,5); box(85,123,2,3,'#121315');
      text('SCORE 003450       TIME 124',13);
      break;
    case 'sms':
      bg='#398cff';
      for(let i=0;i<5;i++)box(0,38+i*15,w,15,['#55aaff','#54bbee','#55ccee','#77ddee','#aaddff'][i]);
      for(let x=0;x<w;x+=4) {
        const y=Math.round(115+24*Math.sin(x/17)+9*Math.cos(x/6));
        box(x,y,4,180-y,'#30538e');box(x,y,4,4,'#88bfda');
        box(x,143+Math.round(Math.cos(x/12)*7),4,30,'#18964f');
      }
      box(0,159,w,33,'#2858ab');box(0,159,w,3,'#99eeff');
      for(let x=0;x<w;x+=36)box(x,174+(x%11),20,2,'#90ccff');
      for(let x=35;x<228;x+=80){
        box(x,136,36,13,'#a9532d');box(x,134,36,4,'#fcb556');
        box(x+5,119,6,15,'#855537');box(x+27,119,6,15,'#855537');
      }
      text('1P 000800           010500',10); break;
    case 'pce':
      bg='#090728';
      for(let i=0;i<97;i++)box(i*43%256,i*i*7%217,1+i%2,1,'#9b95e5');
      for(let i=-43;i<43;i++) {
        const dx=Math.round(Math.sqrt(1849-i*i));
        box(180-dx,108+i,dx*2,1,['#ae3635','#ee6647','#ff8a43','#ffca78'][Math.floor((i+43)/8)%4]);
      }
      path('M17 128L61 111 42 109 26 90 18 90 26 110 7 110 7 117 26 117Z','#8cb2ef');
      box(22,111,21,4);box(4,111,16,3,'#ff7600');
      text('1P 001760   HI 011020',10,'#ffc56b'); break;
    // scene
    default: throw Error(key);
  }
  const area=internal?'x="0" y="0" width="100" height="100"':
    'x="-235" y="-174" width="470" height="348"';
  return (internal?'':'<rect x="-264" y="-202" width="528" height="404" fill="'+bg+'"/>')+
    '<svg '+area+' viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-label="'+label+'">'+
    '<defs>'+type.defs()+'</defs><rect width="'+w+'" height="'+h+'" fill="'+bg+'"/>'+art+'</svg>';
}
