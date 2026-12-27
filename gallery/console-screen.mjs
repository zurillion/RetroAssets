import {titles} from './console-titles.mjs';
import {fixed} from './screen-type.mjs';

// Le dimensioni degli schermi analogici e a segmenti definiscono coordinate di disegno.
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
  zpt:[400,300,'Ping-O-Tronic · tennis'],
  hpong:[400,300,'Home Pong · tennis con punteggio'],
  chf:[128,64,'Channel F · campo da hockey'],
  telarc:[400,300,'Telstar Arcade · circuito'],
  a52:[160,192,'5200 · caccia alle comete'],
  sg1:[256,192,'SG-1000 · isole vulcaniche'],
  a78:[320,192,'7800 · traversata del deserto'],
  gx:[160,200,'GX4000 · rally di montagna'],
  jag:[320,240,'Jaguar · corridoio orbitale'],
  real3:[320,240,'3DO · rotte planetarie'],
  cdi:[384,280,'CD-i · selezione multimediale'],
  ngcd:[320,224,'Neo Geo CD · dojo al tramonto'],
  pip:[640,480,'Pippin · lettore multimediale'],
  vboy:[384,224,'Virtual Boy · vista monoculare'],
  gw:[200,428,'Multi Screen · due LCD a segmenti'],
  lynx:[160,102,'Lynx · canyon'],
  nomad:[320,224,'Nomad · volo notturno'],
  gbc:[160,144,'Game Boy Color · il faro'],
  ws:[224,144,'WonderSwan · strada costiera'],
  wsVertical:[144,224,'WonderSwan · strada costiera in verticale'],
  ngp:[160,152,'Neo Geo Pocket Color · la pista'],
  cube:[640,480,'GameCube · prisma'],
  xbox:[640,480,'Xbox · orbite verdi'],
  gba:[240,160,'Game Boy Advance · l’arcipelago'],
};

export function consoleMode(key) {
  if (!Object.hasOwn(modes,key)) return null;
  const [w,h,title]=modes[key];
  return {key,w,h,label:['odyssey','vector','zpt','hpong','telarc','gw'].includes(key)?title:title+' · '+w+' × '+h};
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
    case 'zpt':
    case 'hpong':
      bg='#121317';
      if (key==='hpong') {
        for(let i=0;i<300;i+=15) box(198,i,4,9);
        text('05',18,white,4,135);
        text('03',18,white,4,265);
      } else {
        box(198,4,4,292);
        box(0,0,w,5);
        box(0,295,w,5);
      }
      box(31,67,7,48);
      box(364,189,7,48);
      box(262,141,8,8);
      break;
    case 'chf':
      bg='#a8c692';
      box(4,4,120,56,'#243828');
      box(6,6,116,52,bg);
      for(const x of [3,118]) box(x,22,6,20,bg);
      box(63,6,2,52,'#d7e590');
      box(16,26,3,14,'#932e21');
      box(105,10,3,16,'#16497b');
      box(48,39,3,3,'#151616');
      break;
    case 'telarc':
    case 'gx':
    case 'lynx':
    case 'ws':
    case 'wsVertical': {
      const mono=key==='ws' || key==='wsVertical', early=key==='telarc';
      const tone=(color,idx)=>mono?['#30362c','#5a604c','#949779','#bdc09b'][idx]:early?['#141414','#252525','#bcbcbc','#fff'][idx]:color;
      const horizon=Math.round(h*.44);
      bg=tone('#4698e0',3);
      if(!early) {
        for(let i=0;i<2;i++){
          for(let x=0;x<w;x+=3) {
            const height=Math.round(h*(.16+.1*Math.sin(x/11+i*3)+.04*Math.sin(x/5)-i*.09));
            if(height>0) box(x,horizon-height,3,height,tone(i?'#326275':'#88799e',i?1:2));
          }
        }
        box(0,horizon,w,h-horizon,tone(key==='lynx'?'#d18a4a':'#5aae46',2));
      }
      for(let y=horizon;y<h;y++) {
        const f=(y-horizon)/(h-horizon);
        const mid=Math.round(w*(.48+.23*Math.sin(f*4+.26)*(1-f)));
        const span=Math.round(w*(.03+.49*f));
        const band=Math.floor(14*Math.sqrt(f))%2;
        const edge=Math.round(2+6*f);
        box(mid-span-edge,y,2*span+edge*2,1,tone(band?'#ed522b':white,band?0:3));
        box(mid-span,y,2*span,1,tone(band?'#474053':'#3e364b',0));
        if(band)box(mid-1,y,2+Math.floor(f*4),1,tone(white,3));
      }
      const x=Math.floor(w*.4),y=Math.floor(h*.8);
      for(const u of [x,x+23])box(u,y,7,16,tone('#201b2b',0));
      box(x+3,y,24,12,tone('#fc3e45',3));
      box(x+7,y-6,16,6,tone('#f78c50',3));
      box(x+9,y-4,12,4,tone('#262538',0));
      box(x+5,y+4,20,3,tone('#fdc148',0));
      if(!early)text('TIME 01:36',7,tone(white,0));
      break;
    }
    case 'a52':
    case 'real3':
    case 'nomad': {
      bg='#110e2a';
      for(let i=0;i<98;i++)box((i*73+19)%w,(i*i*31+57)%h,1+i%2,1,i%3?'#898eeb':white);
      const r=key==='a52'?18:42;
      const x=Math.floor(w*.7),y=Math.floor(h*.35);
      for(let j=-r;j<=r;j++){
        const span=Math.round(Math.sqrt(r*r-j*j));
        box(x-span,y+j,2*span,1,['#ea4d37','#e69251','#742e58'][Math.floor((j+r)/5)%3]);
      }
      if(key==='real3'){
        art+='<ellipse cx="225" cy="87" rx="88" ry="14" transform="rotate(-16 225 87)" stroke="#ffeba8" stroke-width="4" fill="none"/>';
        for(let i=0;i<5;i++) box(22,45+22*i,86-i*9,8,i===2?'#eeaa53':'#524696');
      }else if(key==='nomad'){
        for(let i=0;i<40;i++){
          const v=131+i*17%63;
          box(i*8,v,8,h-v,'#393881');
          box(i*8+1,v+6,3,2,'#ffb25a');
          box(i*8,v+27,8,h-v-27,'#0e1630');
        }
        path('M76 90L105 102L61 110L73 100L51 84L83 97Z','#9ae2f0');
        box(53,99,13,3,'#f97555');
      }else{
        path('M80 143L93 169L80 164L67 169Z','#f4e992');
        for(let i=0;i<4;i++)box(79,48+i*23,2,7,'#8beeff');
      }
      text('01    01250',9);
      break;
    }
    case 'sg1':
    case 'a78':
    case 'ngcd':
    case 'gbc':
    case 'gba': {
      const night=key==='ngcd',land=key==='a78';
      const q=Math.floor(h*.67);
      const palette=night?['#402454','#903957','#df5553','#eb8953','#ffbb6c']:['#366ecb','#4489e0','#64bff8','#74dcec','#ffdf94'];
      bg=palette[0];
      for(let i=1;i<5;i++)box(0,Math.floor(q*i/5),w,q,palette[i]);
      const radius=Math.floor(h*.16);
      for(let j=-radius;j<=radius;j++){
        const extent=Math.round(Math.sqrt(radius*radius-j*j));
        box(Math.floor(w*.67)-extent,q-radius+j-5,extent*2,1,'#ffed9d');
      }
      for(let i=0;i<w;i+=4){
        const peak=Math.round(h*(.12+.05*Math.sin(i/15)+.04*Math.sin(i/7)));
        box(i,q-peak,4,peak,land?'#9c5343':night?'#542344':'#377c89');
      }
      box(0,q,w,h-q,land?'#edab53':night?'#ad475c':'#1869b4');
      for(let i=0;i<61;i++)box(i*89%w,q+2+i*i%(h-q-2),i%13+2,1,land?'#bc7146':night?'#ff8b67':'#67cdda');
      if(night) {
        for(const x of [40,102,214,276])box(x,78,9,106,'#23162e');
        box(25,70,270,11,'#23162e');
        box(0,181,w,43,'#422542');
        for(let i=0;i<5;i++)box(0,182+9*i,w,2,'#c66445');
        for(const x of [94,206]){
          box(x,136,18,31,x===94?'#f6efe0':'#443d82');
          box(x+4,126,11,11,'#ecb67e');
          box(x-5,167,10,14,'#1c1c38');box(x+14,167,10,14,'#1c1c38');
          box(x-15,142,40,5,'#ffbf90');
        }
      } else if(land){
        for(let i=0;i<5;i++){
          const x=i*67;
          box(x,156,6,24,'#186946');box(x-5,164,18,5,'#186946');
        }
        box(146,143,41,12,'#fc633b');
        for(const x of [151,174]) box(x,154,9,9,'#292032');
      } else if(key==='gbc'){
        box(28,66,21,49,white);
        box(28,83,21,11,'#e14236');
        box(24,62,29,6,'#293966');box(31,48,15,14,'#ffd85b');
        path('M25 49L39 37L52 49Z','#d83446');
        box(0,111,70,13,'#264e51');box(0,108,66,6,'#51bf72');
      } else {
        for(const x of [9,104,w-51]){
          box(x,q+13,45,9,'#be6c36'); box(x,q+9,45,5,'#7fda40');
          box(x+18,q-16,4,25,'#703b32');box(x+2,q-18,38,5,'#278960');box(x+10,q-22,21,7,'#56c747');
        }
        path('M47 48L85 54L50 58L31 52L61 52Z',white);
        box(51,52,15,4,'#de5740');
      }
      text('SCORE  002560',8);
      break;
    }
    case 'gw': {
      bg='#ada77d';
      const ink='#302c23';
      for(const [x,y] of [[50,28],[147,61],[77,314],[123,386]]){
        path('M'+x+' '+y+'m-6 -13h11l3 3v7l-3 3h-11l-3 -3v-7Z',ink);
        box(x-6,y-9,11,5,bg);
        box(x-3,y-9,5,5,ink);
        box(x-12,y+1,23,2,ink);
        box(x-8,y+3,3,2,ink);
        box(x+4,y+3,3,2,ink);
      }
      path('M7 419V376H12V414H41V419ZM12 380L48 364V368L12 385ZM43 367H45V379H43ZM18 12H125V15H18ZM87 13V34H90V13Z',ink);
      for(const [x,y] of [[88,44],[70,333],[144,81]]){
        box(x-4,y,8,7,ink);
        box(x-6,y+9,12,10,ink);
        path('M'+x+' '+y+'m-6 10l-6 -5v-6h-3v9l9 8M'+x+' '+y+'m6 0v9l6 2v3h-9v-14Z',ink);
        box(x-5,y+18,3,5,ink);
        box(x+2,y+18,3,5,ink);
      }
      text('0148',6,'#352f21',1,166);
      break;
    }
    case 'vboy':
    case 'jag': {
      bg='#090308';
      const red=key==='vboy';
      for(let i=0;i<12;i++){
        const m=Math.pow(.78,i);
        art+='<rect x="'+(1-m)*w/2+'" y="'+(1-m)*h/2+'" width="'+w*m+'" height="'+h*m+'" fill="none" stroke="'+(red?'#f31d18':i%2?'#5954dd':'#12c5cb')+'" stroke-width="2"/>';
      }
      for(let i=0;i<=6;i++){
        for(const y of [0,h])path('M'+w/2+' '+h/2+'L'+i*w/6+' '+y,'none',red?'#8f0000':'#383178',1);
      }
      path('M122 180L160 144L198 180L160 166Z',red?'#ff2500':'#f9d354');
      break;
    }
    case 'cdi':
    case 'pip': {
      const pip=key==='pip';
      bg=pip?'#afafbc':'#203650';
      box(0,0,w,28,pip?white:'#294974');
      text(pip?'PIPPIN    MEDIA PLAYER':'CD-i    PLAYER',7,pip?'#23232a':white,2);
      for(let i=0;i<3;i++){
        const x=w*(1+2*i)/6,y=h/2;
        box(x-45,y-50,90,90,pip?'#ededee':'#101827');
        art+='<circle cx="'+x+'" cy="'+(y-5)+'" r="32" fill="#8c9dad" stroke="#efeeee" stroke-width="4"/>';
        art+='<circle cx="'+x+'" cy="'+(y-5)+'" r="8" fill="#36314a"/>';
        text(['DISC','AUDIO','VIDEO'][i],y+53,pip?'#141418':white);
      }
      text('INSERT DISC',h-41,pip?'#383844':'#87d6ff',2);
      break;
    }
    case 'ngp':
      bg='#c56832';
      for(let i=0;i<7;i++)box(0,20+i*20,w,1,'#f4cf90');
      for(let i=0;i<6;i++){
        const x=21+(i*53)%114,y=24+i*20;
        box(x,y,6,5,'#ffdbab');box(x-3,y+5,9,6,i===2?'#49dcbb':'#394987');
        box(x-4,y+11,4,3,'#252441');box(x+5,y+11,5,3,'#252441');
      }
      text('100 M     09.86',6);
      break;
    case 'cube':
    case 'xbox': {
      const cube=key==='cube';
      bg=cube?'#120f26':'#06110a';
      const colors=cube?['#8975e1','#d1c5ff','#5542a5']:['#80c205','#b8fb23','#417725'];
      for(let i=0;i<8;i++){
        art+='<ellipse cx="320" cy="220" rx="'+(120+20*i)+'" ry="'+(50+11*i)+'" transform="rotate('+(i*21)+' 320 220)" fill="none" stroke="'+colors[i%3]+'" stroke-opacity=".55" stroke-width="2"/>';
      }
      if(cube) {
        path('M240 171L320 124L400 171L320 219Z',colors[1]);
        path('M240 171L320 219V315L240 267Z',colors[0]);
        path('M320 219L400 171V267L320 315Z',colors[2]);
      } else {
        for(let i=0;i<48;i++){
          const r=94-i*1.95;
          art+='<circle cx="'+(320-i*.43)+'" cy="'+(220-i*.50)+'" r="'+r+'" fill="rgb('+(28+4*i)+','+(88+3*i)+','+(10+2*i)+')"/>';
        }
        path('M89 238Q320 335 551 174Q320 348 89 238Z',colors[1]);
      }
      text(cube?'PRISM':'ORBIT',390,white,4);
      break;
    }
    default: throw Error(key);
  }
  if(['md','snes','dmg','gg'].includes(key))art='<g shape-rendering="crispEdges">'+art+'</g>';
  const area=internal?'x="0" y="0" width="100" height="100"':
    'x="-235" y="-174" width="470" height="348"';
  return (internal?'':'<rect x="-264" y="-202" width="528" height="404" fill="'+bg+'"/>')+
    '<svg '+area+' viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-label="'+label+'">'+
    '<defs>'+type.defs()+'</defs><rect width="'+w+'" height="'+h+'" fill="'+bg+'"/>'+art+'</svg>';
}
