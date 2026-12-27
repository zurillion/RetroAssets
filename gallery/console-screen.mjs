import {titles} from './console-titles.mjs';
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
  md:[320,224,'Mega Drive · gara costiera'],
  snes:[256,224,'Super Nintendo · mongolfiere'],
  aes:[320,224,'Neo Geo · avvio'],
  dmg:[160,144,'Game Boy · immersione'],
  gg:[160,144,'Game Gear · slalom'],
  vector:[300,400,'Vectrex · tubo vettoriale'],
  ps:[640,480,'PlayStation · Sony Computer Entertainment'],
  ps2:[640,448,'PlayStation 2 · Browser'],
  sat:[640,448,'Saturn · avvio giapponese'],
  n64:[320,240,'Nintendo 64 · la regata'],
  dc:[640,480,'Dreamcast · avvio giapponese'],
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
    case 'md': {
      bg='#2291e0';
      for(let y=0;y<10;y++)box(0,40+y*7,320,7,'hsl(200 80% '+(54+y*4)+'%)');
      for(const [x,y] of [[35,48],[210,31],[135,65]]) {
        box(x,y,60,4);box(x+14,y-5,24,5);box(x+22,y-9,11,4);
      }
      box(0,108,w,116,'#2064ba');
      for(let x=0;x<w;x+=4){
        const m=Math.round(17+14*Math.cos(x/27)+6*Math.sin(x/6));
        box(x,110-m,4,m,'#34568c'); box(x,112-m+Math.round(m*.5),4,Math.round(m*.5),'#13827b');
      }
      for(let i=0;i<111;i++){
        const x=160+Math.round(53*Math.sin(i/34)),r=9+Math.round(i*1.6);
        box(x-r,113+i,r*2,1,'#595579');
        for(const v of [-1,1])box(x+v*r,113+i,2+(i>>3),1,((i*i>>8)%2)?white:'#f14b43');
        if((i*i>>9)%2)box(x,113+i,2+(i>>4),1);
      }
      box(126,185,12,17,'#272344');box(181,185,12,17,'#272344');
      box(138,162,43,12,'#dc2134');box(141,164,37,8,'#281637');box(125,174,69,18,'#ff4534');
      box(129,179,61,9,'#301e4e');box(131,180,13,6,'#ff7b12');box(175,180,13,6,'#ff7b12');
      box(152,185,15,7);text('LAP 1   0:23:15   186 KM',9,white);break;
    }
    case 'snes':
      bg='#57bcfa';
      for(let i=0;i<7;i++)box(0,45+i*16,w,16,'hsl(196 87% '+(69+i*4)+'%)');
      for(const [x,y] of [[22,50],[174,66],[132,117],[70,92]]){
        box(x,y,53,4);box(x+8,y-6,32,6);box(x+18,y-10,15,4);
      }
      for(let j=0;j<4;j++)for(let x=0;x<256;x+=2){
        const y=Math.round(150+j*21+Math.sin(x/19+j*2)*16+Math.sin(x/8)*4);
        box(x,y,2,245-y,['#6d90ca','#278f97','#51b456','#357841'][j]);
        box(x,y,2,4,['#b1ceff','#4bbba2','#b9e942','#85d834'][j]);
      }
      for(const [x,y,z] of [[91,83,2],[182,58,1],[42,124,1]]){
        for(let i=-14;i<=16;i++){
          const r=Math.round(12*Math.sqrt(1-(i/17)**2));
          box(x-r*z,y+i*z,r*2*z,z,'#982249');box(x-(r-2)*z,y+i*z,(r*2-4)*z,z,'#fc4940');
          box(x-Math.round(.38*r)*z,y+i*z,Math.round(.7*r)*z,z,'#ffdc62');
        }
        box(x-4*z,y+17*z,z,6*z,'#73354f');box(x+3*z,y+17*z,z,6*z,'#73354f');
        box(x-5*z,y+22*z,10*z,5*z,'#7e302c');box(x-4*z,y+22*z,6*z,4*z,'#e78229');
      }
      text('002340           04',10,'#204b82');text('002340           04',9);break;
    case 'aes':
      bg=white;
      text('NEO-GEO',66,'#101116',5);
      text('MAX 330 MEGA',120,'#202024',2);
      text('PRO-GEAR SPEC',140,'#202024',2);
      text('SNK',178,'#1358a9',3);break;
    case 'dmg': {
      const dark='#243821',mid='#506733',pale='#8d9f47';
      bg='#b8c860';
      box(0,16,w,1,dark);
      for(let x=0;x<160;x+=2){
        const y=115+Math.round(8*Math.cos(x/10)+5*Math.sin(x/4));
        box(x,y,2,144-y,mid);box(x,y+3,2,141-y,dark);box(x,25+(x%4),2,2,pale);
      }
      for(let i=0;i<27;i++)box((17+i*41)%156,36+i*7%64,2,1,pale);
      for(const [x,y] of [[12,105],[121,88],[136,98]]){
        for(let j=0;j<34;j++)box(x+Math.round(2*Math.cos(j/4)),y+j,4,1,mid);
        for(let j=0;j<3;j++)box(x-3,y+6+j*8,9,3,mid);
      }
      box(40,57,4,10,dark);box(40,55,9,3,dark);
      box(34,62,18,8,dark);box(25,65,35,17,dark);box(22,69,41,9,dark);box(19,67,4,13,dark);
      box(27,67,31,11,pale);box(31,67,23,2,bg);box(27,78,32,3,mid);
      for(const x of [33,42,51]){box(x,70,6,6,dark);box(x+1,71,3,3,bg)}
      for(const [x,y] of [[66,65],[71,57],[68,47],[96,74],[98,64]]){
        box(x,y,4,4,mid);box(x+1,y+1,2,2,bg);
      }
      box(89,101,21,14,dark);box(91,103,17,5,pale);box(98,107,3,5,bg);
      text('1P 003200   O2 077',5,dark);break;
    }
    case 'gg':
      bg='#0088ed'; box(0,45,w,53,'#44ccff');
      for(let x=0;x<w;x++){
        const y=59+Math.round(11*Math.cos(x/10)+6*Math.sin(x/5));
        box(x,y,1,144-y,'#4565ca');box(x,y,1,9,white);
      }
      box(0,79,w,65,'#abeaff');
      for(let i=0;i<65;i++)box(72-i,79+i,12+2*i,1,white);
      for(const [x,y] of [[32,114],[116,102],[59,88],[94,87]]){
        box(x,y-16,2,16,'#34254a');box(x+2,y-17,9,6,'#ff3124');
      }
      for(let i=0;i<2;i++)box(72+i*10,120,4,15,'#35246b');
      box(72,114,14,13,'#232692');box(70,107,18,11,'#ff572a');
      box(74,101,10,8,'#362070');box(74,99,10,4,'#ffba15');
      text('TIME 00:28:52',6);break;
    case 'vector': {
      bg='#10141a';
      const beam=d=>{path(d,'none','#6484a1',3);path(d,'none','#e1faff',1.3)};
      for(let i=0;i<39;i++)beam('M'+(17+i*43%265)+' '+(60+i*61%313)+'h1');
      for(const s of [.19,.33,.52,.79,1]){
        const points=[[24,79],[148,38],[276,79],[276,240],[148,294],[24,240]].map(
          ([x,y])=>[150+(x-150)*s,168+(y-168)*s]);
        beam('M'+points.join('L')+'Z');
        if(s===1)for(const [x,y] of points)beam('M150 168L'+x+' '+y);
      }
      beam('M150 260L202 346L150 319L98 346ZM150 260V319M140 336L150 364L160 336M145 227V203M155 227V203');
      break;
    }
    case 'ps':
      bg='#eeeded';
      art+='<defs><linearGradient id="sce"><stop stop-color="#f04915"/><stop offset=".5" stop-color="#ffd32a"/><stop offset="1" stop-color="#ed3616"/></linearGradient></defs>';
      path('M320 107L434 221L320 335L206 221Z','url(#sce)');
      path('M320 221L279 180L320 139ZM320 221L361 262L320 303Z','url(#sce)');
      art+=titles.ps; break;
    case 'ps2':
      bg='#020307';
      art+='<defs><radialGradient id="blueLamp"><stop stop-color="#fff"/><stop offset=".19" stop-color="#c5e9ff"/><stop offset=".37" stop-color="#67bcf6" stop-opacity=".7"/><stop offset="1" stop-color="#368eed" stop-opacity="0"/></radialGradient></defs>';
      art+='<circle cx="276" cy="205" r="68" stroke="#132034" fill="none" stroke-width="2"/>';
      for(const deg of [44,66,89,112,224,247,270,293]){
        const a=deg*Math.PI/180;
        art+='<circle cx="'+Math.round(276+68*Math.cos(a))+'" cy="'+Math.round(205+68*Math.sin(a))+'" r="23" fill="url(#blueLamp)"/>';
      }
      path('M209 406L223 419M223 406L209 419M454 420H470L462 405Z','none','#9ad2f2',3);
      art+=titles.ps2;break;
    case 'sat':
      bg='#cbd1d9';
      for(let y=0;y<h;y++)box(0,y,w,2,'hsl(215 14% '+Math.round(83+Math.sin(y*.049)*5+Math.cos(y*2.7)*3)+'%)');
      art+='<defs><linearGradient id="satSign" x2="0" y2="1"><stop stop-color="#d20a2c"/><stop offset=".74" stop-color="#140515"/></linearGradient><radialGradient id="satPlanet" cx=".35" cy=".2" r=".7"><stop stop-color="white"/><stop offset="1" stop-color="#123269"/></radialGradient></defs>';
      path('M289 141Q236 163 257 217Q278 266 250 288Q311 269 281 205Q263 164 289 141Z','url(#satSign)');
      art+='<circle cx="76" cy="412" r="22" fill="url(#satPlanet)"/>';
      path('M54 411C-23 453 195 383 99 405C49 413 25 447 102 416','none','#21243d',5);
      art+=titles.sat;break;
    case 'dc':
      bg='#fcfcfc';
      path('M320 186C303 186 297 166 318 161C349 152 357 197 335 210C300 233 263 202 273 164C285 119 346 111 370 155C405 224 317 278 264 235C208 190 248 97 322 97C372 97 401 130 409 171','none','#dd3d19',14);
      art+='<circle cx="320" cy="186" r="7" fill="#dd3d19"/><circle cx="409" cy="171" r="7" fill="#dd3d19"/>'+titles.dc;break;
    case 'n64':
      bg='#3ba4fa';
      for(let i=0;i<34;i++)box(0,23+3*i,w,4,'hsl(198 88% '+(62+i)+'%)');
      path('M0 94L30 83L52 50L99 100L127 87L172 120L235 70L312 96L320 79V144H0Z','#507f9e');
      path('M52 50L99 100L48 86L19 111ZM235 70L249 120L192 112Z','#80b9bb');
      path('M0 76L74 96L133 122H0ZM320 72L233 91L208 130H320Z','#37955c');
      path('M0 94L86 112L74 120H0ZM320 79L254 107L240 118H320Z','#b9ce65');
      box(0,118,w,122,'#148bc0');
      for(let i=0;i<120;i++){
        const x=(i*67)%320,y=120+i*17%120;
        path('M'+x+' '+y+'l'+(3+(y-119)*.14)+' 1l-6 '+(1+i%3)+'Z',['#70d6f1','#2071b4','#079cd0'][i%3]);
      }
      for(const [x,y,z] of [[229,134,.42],[65,148,.59],[158,198,1]]){
        art+='<g transform="translate('+x+' '+y+') scale('+z+')">';
        path('M-29 1L-86 41L-12 15L65 38L17 2Z','#a5eaff');
        path('M-34 -21L31 -20L19 6L-19 6Z','#ff5933');
        path('M-34 -21L31 -20L0 -14Z','#752448');
        path('M-2 -25V-106L-41 -33Z',white);path('M-2 -74L-4 -25L-41 -33Z','#c6d6ee');
        path('M2 -25V-94L43 -29Z','#ffca26');path('M2 -25L16 -70L43 -29Z','#ff9121');
        art+='</g>';
      }
      text('01/03           00:47:21',10);break;
    // scene
    default: throw Error(key);
  }
  if(['md','snes','dmg','gg'].includes(key))art='<g shape-rendering="crispEdges">'+art+'</g>';
  const area=internal?'x="0" y="0" width="100" height="100"':
    'x="-235" y="-174" width="470" height="348"';
  return (internal?'':'<rect x="-264" y="-202" width="528" height="404" fill="'+bg+'"/>')+
    '<svg '+area+' viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-label="'+label+'">'+
    '<defs>'+type.defs()+'</defs><rect width="'+w+'" height="'+h+'" fill="'+bg+'"/>'+art+'</svg>';
}
