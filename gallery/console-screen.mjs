import {titles} from './console-titles.mjs';
import {fixed} from './screen-type.mjs';

// Le dimensioni degli schermi analogici, a segmenti e dei giochi a coordinate indicative definiscono coordinate di disegno.
// Le altre sono le matrici della singola scena prima della correzione sul CRT.
const modes={
  colGal:[120,180,'Galaxian · VFD'],
  colPac:[120,180,'Pac-Man · VFD'],
  colDk:[120,180,'Donkey Kong · VFD'],
  colFrog:[120,180,'Frogger · VFD'],
  colMs:[120,180,'Ms. Pac-Man · VFD'],
  colZax:[300,122,'Zaxxon · due VFD'],
  colJunior:[240,132,'Donkey Kong Junior · orologio LCD'],
  ngMini:[320,240,'NEOGEO mini · selezione'],
  astroH:[320,240,'Astro City Mini · strada costiera'],
  astroV:[240,320,'Astro City Mini V · attacco in quota'],
  egMini:[320,240,'EGRET II mini · barriera corallina'],
  egVert:[240,320,'EGRET II mini · orbita'],
  cha:[480,270,'Capcom Home Arcade · sfida a due'],
  beena:[640,480,'Advanced PICO Beena · il libro illustrato'],
  zplay:[400,300,'Play-O-Tronic · tennis'],
  epTennis:[400,300,'TV Tennis · punteggio manuale'],
  apf:[128,96,'APF MP-1000 · decollo'],
  rad1292:[128,104,'Radofin 1292 · slalom'],
  epPocket:[75,64,'Game Pocket Computer · mosaico'],
  plm:[32,16,'Super Micro · mascherina a colori'],
  manga:[160,150,'Design Master · foglio da disegno'],
  ngx:[480,272,'NEOGEO X · selezione'],
  mdcd:[320,224,'Mega-CD · notte sulla costa'],
  mdx:[320,224,'32X · corsa al crepuscolo'],
  dceu:[640,480,'Dreamcast · avvio PAL'],
  satwest:[640,448,'Saturn · orbite'],
  mdmini:[1280,720,'Mega Drive Mini · raccolta'],
  divers:[640,480,'Divers 2000 Series · avvio del televisore'],
  pecd:[256,224,'PC Engine CD-ROM² · eclisse'],
  pcfx:[320,240,'PC-FX · satellite'],
  pcemini:[1280,720,'PC Engine mini · raccolta'],
  gs64:[320,200,'C64GS · cartuccia'],
  g72:[160,200,'G7200 · monocromatico'],
  ody100:[400,300,'Odyssey 100 · tennis'],
  ody200:[400,300,'Odyssey 200 · hockey'],
  combat:[256,192,'Combat · carri'],
  scv:[256,256,'Super Cassette Vision · spazio'],
  crea:[256,192,'CreatiVision · tiro'],
  sv8:[256,192,'Super Vision 8000 · bersagli'],
  pv2:[256,192,'PV-2000 · pista'],
  ngMono:[160,152,'Neo Geo Pocket · strada monocromatica'],
  wsc:[224,144,'WonderSwan Color · valle'],
  wscPortrait:[144,224,'WonderSwan Color · valle in verticale'],
  ngage:[176,208,'N-Gage · applicazioni'],
  gp32:[320,240,'GP32 · avvio'],
  gph:[320,240,'GPH · libreria'],
  giz:[320,240,'Gizmondo · menu'],
  rzn:[240,156,'R-Zone · proiezione LCD'],
  palmz:[480,320,'Zodiac · applicazioni'],
  gamate:[160,150,'Gamate · labirinto'],
  duck:[160,144,'Mega Duck · laguna'],
  gmast:[64,64,'Game Master · blocchi'],
  cdsx:[320,256,'CD32 · disco audio'],
  nuon:[720,480,'NUON · luci sul lettore DVD'],
  deck:[1280,800,'Steam Deck · libreria'],
  rogpc:[1920,1080,'PC portatile · raccolta'],
  lego:[2560,1600,'Legion Go · raccolta'],
  legos:[1920,1200,'Legion Go S · raccolta'],
  apock:[1600,1440,'Analogue Pocket · cartuccia'],
  ntclassic:[256,240,'Analogue Nt · isole'],
  ntsuper:[256,224,'Super Nt · volo'],
  sgclassic:[320,224,'Mega Sg · pista'],
  duoclass:[256,224,'Analogue Duo · orbita'],
  playd:[400,240,'Playdate · orologio'],
  ever:[480,272,'Evercade · raccolta'],
  everexp:[800,480,'Evercade EXP · raccolta'],
  evervs:[1920,1080,'Evercade VS · raccolta'],
  alpha:[1024,768,'Evercade Alpha · arrampicata'],
  vcsnew:[1920,1080,'Atari VCS · raccolta'],
  a26plus:[160,192,'2600+ · pista'],
  a78plus:[320,192,'7800+ · traversata'],
  ouy:[1280,720,'OUYA · menu'],
  shieldp:[1280,720,'SHIELD Portable · giochi'],
  shieldtv:[1920,1080,'SHIELD TV · raccolta'],
  steam15:[1920,1080,'Steam Machine · libreria'],

  ctg:[320,240,'Color TV-Game 6 · campo'],
  ctg15:[320,240,'Color TV-Game 15 · doppio'],
  block:[320,240,'Block Kuzushi · mattoni'],
  board:[320,240,'Computer TV-Game · scacchiera'],
  // Nei Game & Watch storici i segmenti e i fondali risiedono negli SVG.
  glcd:[240,160,'Game and Watch · ora a segmenti'],
  gwupper:[240,160,'Multi Screen · LCD superiore'],
  gwlower:[240,160,'Multi Screen · LCD inferiore'],
  gwleft:[224,138,'Multi Screen · LCD sinistro'],
  gwright:[224,138,'Multi Screen · LCD destro'],
  boxing:[320,100,'Micro Vs. System · orologio'],
  clockM:[320,240,'Game and Watch · giorno'],
  clockZ:[320,240,'Game and Watch · tramonto'],
  pokemini:[96,72,'Pokémon mini · orologio a punti'],
  gblight:[160,144,'Game Boy Light · immersione'],
  nds:[256,192,'Nintendo DS · calendario'],
  ndstouch:[256,192,'Nintendo DS · avvio'],
  dsi:[256,192,'Nintendo DSi · album'],
  dsitouch:[256,192,'Nintendo DSi · applicazioni'],
  ctr:[400,240,'Nintendo 3DS · fotocamera'],
  ctrtouch:[320,240,'Nintendo 3DS · menu HOME'],
  wii:[640,480,'Wii · canali'],
  wiiu:[1280,720,'Wii U · piazza'],
  wpad:[854,480,'Wii U GamePad · software'],
  classic:[1280,720,'Classic Mini · selezione'],
  nx:[1280,720,'Nintendo Switch · menu HOME'],
  nx2:[1920,1080,'Nintendo Switch 2 · menu HOME'],

  blades:[1280,720,'Xbox 360 · Dashboard a schede'],
  nxe:[1280,720,'Xbox 360 · New Xbox Experience'],
  metro:[1280,720,'Xbox 360 · Dashboard a riquadri'],
  xbone:[1920,1080,'Xbox One · Home'],
  xbtiles:[1920,1080,'Xbox One · Raccolta'],
  xbhome:[1920,1080,'Xbox Series · Home'],
  rogally:[1920,1080,'ROG Xbox Ally · Modalità Xbox'],
  psclassic:[1280,720,'PlayStation Classic · selezione'],
  psx:[640,480,'PSX · videoregistratore'],
  bravia:[1366,768,'BRAVIA · ingresso PlayStation 2'],
  ps3:[1280,720,'PS3 · menu a croce'],
  ps4:[1920,1080,'PS4 · schermata principale'],
  ps5:[1920,1080,'PS5 · raccolta'],
  psp:[480,272,'PSP · menu a croce'],
  pspgo:[480,272,'PSP go · menu a croce'],
  vita:[960,544,'PS Vita · applicazioni'],
  vitatv:[1280,720,'PlayStation TV · applicazioni'],
  portal:[1920,1080,'PS Portal · riproduzione remota'],
  pocketps:[32,32,'PocketStation · orologio'],
  xplay:[854,480,'Xperia PLAY · applicazioni'],
  rca:[64,32,'Studio II · calcetto'],
  bally:[160,102,'Bally Arcade · fortezza'],
  ivc:[128,104,'VC 4000 · duello'],
  racing:[400,300,'Racing 112 · curva a destra'],
  microv:[16,16,'Microvision · mattoncini'],
  epoch:[128,96,'Cassette Vision · traversata'],
  arc:[128,208,'Arcadia · bersagli'],
  adventure:[150,40,'Adventure Vision · galleria a LED'],
  pv:[256,192,'PV-1000 · labirinto'],
  twin:[256,240,'Twin Famicom · volo sui tetti'],
  sgfx:[256,224,'SuperGrafx · pianeta di ghiaccio'],
  pcegt:[256,224,'PC Engine GT · rotta nel deserto'],
  sv:[160,160,'Supervision · le torri'],
  marty:[640,480,'FM Towns Marty · planetario'],
  pico:[320,224,'Pico · in mongolfiera'],
  pacs:[320,224,'LaserActive Sega · passaggio orbitale'],
  pacn:[256,224,'LaserActive NEC · cielo di cobalto'],
  playdia:[320,240,'Playdia · le quattro forme'],
  mmcd:[320,224,'Multi-Mega · corsa al tramonto'],
  loopy:[256,224,'Loopy · crea un adesivo'],
  gamecom:[200,160,'game.com · taccuino'],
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
  return {key,w,h,label:['ctg','ctg15','block','board','gwupper','gwlower','gwleft','gwright','boxing','odyssey','vector','zpt','hpong','telarc','racing','ivc','epoch','arc','ody100','ody200','glcd','combat','rzn','divers','colGal','colPac','colDk','colFrog','colMs','colZax','colJunior','ngMini','astroH','astroV','egMini','egVert','cha','beena','zplay','epTennis','rad1292','apf','ngx'].includes(key)?title:title+' · '+w+' × '+h};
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
    // Nei tabletop Coleco le coordinate rappresentano i segmenti, non la risoluzione di un monitor.
    case 'colGal':
    case 'colPac':
    case 'colMs':
    case 'colDk':
    case 'colFrog':
    case 'colZax':
    case 'colJunior': {
      const jr=key==='colJunior', zax=key==='colZax', ms=key==='colMs';
      const aqua='#7dffef', flame='#ff5039', lemon='#ffdb63', pink='#ff6a90', mint='#b1ff61';
      bg=jr?'#0c1116':zax?'#0c0914':'#110c11';
      const line=(d,c,t=1.6)=>path(d,'none',c,t);
      const dot=(x,y,r,c)=>{ art+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'; };
      const digits=(s,x,y,scale,c)=>{
        // Tre tratti orizzontali e quattro verticali per ciascuna cifra.
        const bars=[[2,0,6,1.8],[8,2,1.8,5],[8,8,1.8,5],[2,13,6,1.8],[0,8,1.8,5],[0,2,1.8,5],[2,6.6,6,1.8]];
        art+='<g transform="translate('+x+' '+y+') scale('+scale+') skewX(-5)">';
        for (const [j,d] of [...s].entries()) {
          const lit=['012345','12','01643','01623','5612','05623','054632','012','0123456','015623'][Number(d)];
          if (d===':') {dot(13*j+4,4,1.3,c);dot(13*j+4,11,1.3,c);continue;}
          bars.forEach(([u,v,a,b],i)=>box(13*j+u,v,a,b,lit.includes(i+'')?c:'#2a2123'));
        }
        art+='</g>';
      };
      if (jr) {
        // Le finestre del gioco Nintendo illuminano le sagome colorate con la luce ambiente.
        box(0,0,w,8,'#45845b');box(0,126,w,6,'#233c59');
        for (let j=0;j<10;j++){
          const x=j*25+5;
          path('M'+x+' 1l-9 12 10 -4 5 10 5 -10 8 4 -8 -12Z',j%3?'#469562':'#b0c14b');
          if (j%3===0) line('M'+(x+2)+' 10q8 20 0 42t2 43','#648c54',2);
        }
        for(const [x,y,a] of [[6,35,65],[174,34,59],[36,100,88],[165,91,67],[103,116,79]]){
          box(x,y,a,4,'#af643e');
          for(let t=0;t<a-6;t+=8)box(x+t,y,6,2,'#fec780');
        }
        text('TIME',30,'#f1c357',1.2);
        digits('10:28',69,51,1.65,'#efd693');
        for(const x of [31,193])path('M'+x+' 112l-6 -14 10 5 2 -12 7 11 8 -5 -6 15Z','#82b441');
        break;
      }
      if(zax){
        digits('0230',221,4,.72,mint);
        // Il piano del percorso resta distinto da quello degli oggetti in volo.
        art+='<g id="zax-terreno">';
        for(let i=0;i<7;i++){
          const x=22+36*i,y=56+i%2*20;
          line('M'+x+' '+y+'l23 13 14 -8m-14 8v17l-23 -13Z','#1fa9e0');
          line('M'+(x+3)+' '+(y+6)+'l16 9m-16 -5l16 9','#196fb6',2);
        }
        for(let j=0;j<9;j++)box(9,98-j*8,5,5,j<5?aqua:'#2a3346');
        art+='</g><g id="zax-volo">';
        for(const [x,y,t] of [[72,74,1],[158,21,-1],[214,37,-1]]){
          path('M'+x+' '+y+'l'+(25*t)+' '+(-13*t)+' -9 14 5 8 -16 -3Z',t>0?lemon:flame);
          box(x+6*t,y-3*t,5,2,white);
        }
        for(let j=0;j<6;j++)box(103+j*7,57-j*4,4,1.8,aqua);
        art+='</g>';
      }else if(key==='colGal'){
        digits('0450',40,8,.92,aqua);
        for(let i=0;i<31;i++){
          const col=i%7,row=Math.floor(i/7),x=11+col*16,y=37+row*14;
          if(i===9||i===15||i===20)continue;
          path('M'+x+' '+y+'l-5 -3 1 5 -2 3 5 -2 1 4 1 -4 5 2 -2 -3 1 -5Z',row<2?pink:aqua);
        }
        for(const [x,y] of [[31,110],[85,122]])path('M'+x+' '+y+'l-6 -4 1 9 10 2 3 -8 -6 3Z',flame);
        for(const x of [16,41,98])box(x,130-x%9,1.8,6,flame);
        for(const y of [146,137,115])box(67,y,1.6,5,aqua);
        path('M58 163h18l-7 -4 -2 -9 -2 9Z',mint);
      }else if(key==='colFrog'){
        digits('0280',38,12,.98,aqua);
        for(let j=0;j<6;j++)line('M'+(7+j*18)+' 30v9h17v-9',aqua);
        for(let j=0;j<4;j++)for(let k=0;k<2;k++){
          const x=8+(19*j)%34+k*44,y=49+j*12;
          box(x,y,24,3,j%2?flame:aqua);
          box(x+4,y-2,14,2,j%2?flame:aqua);
        }
        for(const [x,y,c] of [[9,101,flame],[67,101,flame],[81,101,flame],[30,117,aqua],[44,117,aqua],[64,134,flame],[97,134,flame]]){
          line('M'+x+' '+y+'h10v9h-10Z',c);
          box(x+2,y+2,6,2,c);box(x+1,y+9,2,2,c);box(x+7,y+9,2,2,c);
        }
        path('M48 154l-5 -4 2 7 -3 4 9 -3 8 3 -3 -5 1 -6 -5 4Z',lemon);
        box(7,166,107,1.5,aqua);
      }else if(key==='colDk'){
        digits('0170',49,6,.83,aqua);
        for(let j=0;j<4;j++){
          const y=49+j*33,dir=j%2?1:-1;
          for(let i=0;i<10;i++)box(6+i*11,y+(i-5)*dir,10,2.4,flame);
          if(j===3)continue;
          const x=j%2?22:92;
          line('M'+x+' '+(y+3)+'v25m8 0v-25',aqua);
          for(let k=0;k<5;k++)box(x,y+5+k*5,9,1.2,aqua);
        }
        for(const [x,y] of [[45,44],[64,75],[25,111],[74,144]]) {
          dot(x,y,4.2,lemon);dot(x,y,2.5,bg);line('M'+(x-2)+' '+(y-2)+'l4 4',lemon,1);
        }
        box(11,26,21,3,mint);line('M9 49l5 -15 5 7 8 -9 5 15',pink,3);
        dot(44,131,3,aqua);line('M40 143l4 -8 6 -4m-6 4l5 8',aqua,2.4);
      }else{
        const wire=ms?'#ffcd53':'#f9643f',light=ms?'#fff39a':'#ffb979';
        digits(ms?'0270':'0450',39,9,.85,ms?mint:aqua);
        for (const d of ['M10 73V36H110V73M10 105V156H110V105','M19 48H43V61H19ZM77 48H101V61H77Z',
          'M19 121H43V142H19ZM77 121H101V142H77Z','M52 32V65M68 32V65M47 135H73M60 135V156',
          'M2 81H30V71H45M118 81H90V71H75M2 97H30V110H45M118 97H90V110H75',
          'M40 87V102H80V87H67M40 87H53'])line(d,wire,1.45);
        for(const y of [42,67,115,148])for(let x=14;x<111;x+=9)if(x<50||x>71)dot(x,y,1.35,light);
        for(const x of [14,106])for(let j=0;j<9;j++)dot(x,52+j*11,j%4?1.2:2.4,light);
        for(const x of [48,61,73])path('M'+x+' 92l-4 3v4l4 -2 4 2v-4Z',x===61?flame:lemon);
        path('M62 78a5 5 0 1 1 0 -6l-4 3Z',lemon);
      }
      // Leggera diffusione del fosforo attorno ai segmenti accesi.
      art='<defs><filter id="alone-vfd"><feGaussianBlur stdDeviation="1.8"/></filter></defs>'+
        '<g filter="url(#alone-vfd)" opacity=".67">'+art.replace(/ id="zax-[^"]+"/g,'')+'</g>'+art;
      break;
    }
    // Scene originali per i cabinati da tavolo. Le due posizioni dell’EGRET usano l’intero LCD.
    case 'ngMini': {
      bg='#08112f';
      for(let y=0;y<240;y+=8)box(0,y,320,1,'#112444');
      for(const x of [0,1,2])path('M'+(x*13)+' 0h8l-24 240h-8Z','#2556a4');
      text('NEOGEO',29,'#ffe355',3.3);
      text('40TH ANNIVERSARY',61,'#82eaff',1.25);
      for(let i=0;i<5;i++){
        const x=17+i*58, y=i===2?85:98;
        const c=['#1ca2c8','#704095','#e34436','#268574','#c97333'][i];
        box(x-2,y-2,56,181-y,i===2?'#ffcd24':'#48729e');
        box(x,y,52,177-y,c);
        for(let j=0;j<12;j++)box(x+j*4,137+(j*13+i*29)%27,5,39-(j*13+i*29)%27,'#131d33');
        path('M'+(x+26)+' '+(y+12)+'l19 32 -19 -7 -19 7Z','#f3d37e');
        text('0'+(i+1),159,white,1.3,x+26);
      }
      box(0,193,320,2,'#4966a3');
      text('A   START     B   BACK',206,white,1.4);
      break;
    }
    case 'astroH': {
      bg='#219deb';
      for(let y=0;y<116;y+=4) box(0,y,w,4,'rgb('+(28+y)+','+(123+y)+',248)');
      for(const x of [17,143,225])path('M'+x+' 61h16l10 -8h25l9 6h21v6h-81Z',white);
      path('M0 114L47 76L74 96L102 79L164 117L254 88L295 101L320 76V147H0Z','#286ea7');
      box(0,116,w,110,'#02b7bc');
      for(let j=0;j<120;j++)box((j*97)%320,117+(37*j)%89,2+j%11,1,'#79e5dd');
      path('M0 135L142 119L177 122L320 175V240H0Z','#eeca80');
      path('M0 190L154 120H170L320 180V240H0Z','#40405b');
      for(let i=0;i<10;i++){
        const y=120+i*i*1.6,t=(y-120)*1.48;
        box(160,y,2+i/2,1+i*.7,white);
        box(150-t,y,3+i,2+i*2,i%2?white:'#ef4943');
        box(170+t,y,3+i,2+i*2,i%2?white:'#ef4943');
      }
      for(const [x,y,r] of [[37,155,54],[90,137,28],[262,148,45],[214,132,22]]){
        box(x,y-r,4,r,'#693549');
        for(const t of [-1,1])path('M'+x+' '+(y-r)+'l'+(-t*12)+' -7h'+(-t*13)+'l'+(t*9)+' 9h'+(t*9)+'l'+(-t*8)+' 13Z','#048f60');
      }
      box(110,209,94,8,'#172336');
      path('M112 206V186L123 182L131 166H183L191 182L202 186V206Z','#fc282a');
      path('M128 182L135 169H179L186 182Z','#0a2854');
      box(140,173,27,3,'#478ac9');box(114,188,86,8,'#730d21');
      box(119,190,17,4,'#ffb945');box(178,190,17,4,'#ffb945');box(147,196,20,7,white);
      text('TIME 62',9,'#feee35',1.5,50);text('187 KM/H',9,white,1.5,267);
      break;
    }
    case 'astroV':
    case 'egVert': {
      const orbit=key==='egVert';
      bg=orbit?'#070821':'#194269';
      if(orbit) {
        art+='<circle cx="207" cy="145" r="95" fill="#243376"/><circle cx="226" cy="158" r="85" fill="#101535"/>';
        path('M0 211L240 100V111L0 216Z','#445498');
      }else for(let j=0;j<14;j++){
        const x=j*149%245-27,y=j*89%340;
        path('M'+x+' '+y+'l19 -17 29 9 28 -12 11 19 -32 17 -31 2Z','#467da5');
        box(x+19,y-5,33,7,'#add5db');
      }
      for(let j=0;j<140;j++)box(j*107%240,j*j*3%317,1+j%2,1,orbit?'#a1a1f2':'#70accc');
      for(let i=0;i<13;i++){
        const x=30+i%5*44,y=53+Math.floor(i/5)*37+(i%3)*7;
        path('M'+x+' '+y+'l-10 -6 -3 13 10 -3 3 8 3 -8 10 3 -3 -13Z',i%2?'#ed5a44':'#e9b757');
        box(x-3,y-2,6,6,'#501c41');
        if(i%3===0)box(x,y+21,3,7,'#ff7933');
      }
      for(let y=141;y<265;y+=18)for(const x of [111,127])box(x,y,3,11,'#57f7fb');
      path('M120 239L129 258L146 274L125 270L120 278L115 270L94 274L111 258Z',white);
      path('M120 249L126 264H114Z','#2362c8');box(117,273,6,16,'#fc9142');
      text('1P 025400',9,'#ffe240',1.45,62);text('HI 082000',9,white,1.45,179);
      text('STAGE 02',300,'#b7dff8',1.3);
      break;
    }
    case 'egMini': {
      for(let i=0;i<60;i++)box(0,i*4,w,4,'rgb(6,'+(175-2*i)+','+(215-2*i)+')');
      for(let i=0;i<55;i++){
        const x=(i*67)%320, y=(i*53)%213;
        art+='<circle cx="'+x+'" cy="'+y+'" r="'+(1+i%4)+'" fill="none" stroke="#73b9e8"/>';
        const a=20+i*11%41;
        box(x,h-a,8,a,'#145082');box(x,h-a,5,4,'#28bca2');
      }
      for(let j=0;j<9;j++){
        const x=153+63*(j%3),y=50+38*Math.floor(j/3)+13*(j%2);
        path('M'+x+' '+y+'l14 -9 12 4 9 -6v20l-9 -5 -12 5Z',j%3?'#ed6e7c':'#f6b942');
        box(x+7,y-2,3,3,'#19244c');
      }
      path('M29 112L39 119H77L91 131L77 142H39L29 149Z','#f5bd38');
      box(48,110,12,10,'#d66128');box(63,125,13,10,'#335b72');
      for(const x of [108,122,136])box(x,130,7,2,'#fff380');
      text('SCORE 015920',8,white,1.5,81);text('DEPTH 35',8,'#fbed77',1.5,258);
      break;
    }
    case 'cha': {
      bg='#12265e';
      for(let i=0;i<18;i++)path('M'+(i*38)+' 0h15l-200 270h-15Z','#193571');
      for(let i=0;i<2;i++){
        const x=33+i*254,col=i?'#ef5d37':'#1f9aea';
        box(x,60,158,151,'#0b1936');box(x+4,64,150,143,col);
        path('M'+(x+7)+' 167l54 -36 38 14 53 -61v116H7'.replace('H7','H'+(x+7))+'Z',i?'#943438':'#195490');
        text(i?'2P':'1P',95,white,6,x+79);
        text('READY',170,'#fedb48',2,x+79);
      }
      text('HOME ARCADE',18,'#ffdb25',2.4);
      text('VS',116,'#ffdb25',3.6);text('PRESS START',230,white,1.9);
      break;
    }
    case 'beena': {
      // Lo stesso soggetto appare sulla pagina aperta e nella scena televisiva.
      bg='#90dff2';
      for(let j=0;j<20;j++)box(0,20*j,640,20,'rgb('+(80+j*8)+','+(177+j*4)+',235)');
      art+='<circle cx="501" cy="96" r="52" fill="#ffda59"/>';
      for(const [x,y] of [[48,76],[238,45],[520,139]])
        art+='<path transform="translate('+x+' '+y+')" d="M0 0Q-5-17 20-16C24-48 69-49 77-21Q117-24 110 0Z" fill="#fcfffa"/>';
      path('M0 242L98 137L243 294H0ZM379 260L550 142L640 243V380H450Z','#e3543a');
      path('M0 208Q132 132 333 304Q522 143 640 205V480H0Z','#72ba45');
      path('M0 275Q120 235 270 272L20 480H0ZM374 278Q530 227 640 286V480H610Z','#479f49');
      path('M263 268H378L577 480H65Z','#f4ac52');
      for(const [x,y] of [[88,292],[552,328],[41,404],[599,391]]){
        box(x-6,y-54,12,65,'#94461b');
        art+='<circle cx="'+x+'" cy="'+(y-64)+'" r="37" fill="#4a8d27"/><circle cx="'+(x-8)+'" cy="'+(y-76)+'" r="31" fill="#92ce3d"/>';
      }
      art+='<ellipse cx="320" cy="390" rx="98" ry="13" fill="#d98437"/>'+
        '<rect x="251" y="249" width="138" height="128" rx="45" fill="#e47120"/>'+
        '<circle cx="320" cy="317" r="23" fill="#ffec86"/>'+
        '<rect x="234" y="139" width="172" height="138" rx="42" fill="#ffb632" stroke="#f59127" stroke-width="6"/>'+
        '<rect x="253" y="167" width="134" height="69" rx="29" fill="#24496a"/>';
      for(let x of [287,353])
        art+='<circle cx="'+x+'" cy="195" r="10" fill="white"/><ellipse cx="'+(x+(x<320?-10:10))+'" cy="375" rx="34" ry="17" fill="#454f83"/>';
      break;
    }
    case 'epTennis': case 'zplay': {
      const manual=key==='epTennis';
      bg=manual?'#192742':'#0d0f0f';
      if(manual)box(198,4,4,292);
      else {
        for(let y=6;y<295;y+=16)box(199,y,3,9);
        for(let y of [6,289])box(4,y,392,4);
        text('3',27,white,4,154);
        text('2',27,white,4,246);
      }
      box(36,94,6,43);
      box(358,176,6,43);
      box(259,121,7,7);
      break;
    }
    case 'apf': {
      bg='#153099';
      for(let i=0;i<42;i++)box((13+37*i)%128,(i*i*11)%79,1,1,'#fbf8bc');
      for(let i=0;i<16;i++){
        const top=81+Math.round(Math.sin(i*1.6)*6);
        box(i*8,top,8,h-top,'#47ba70');
        box(i*8,top,8,2,'#efe195');
      }
      for(let i=0;i<6;i++)box(62-i,27+i*3,2+i*2,22-i*3,'#f8eee3');
      box(58,46,12,9);
      box(62,38,4,5,'#183384');
      for(let x of [55,70])box(x,49,3,8,'#da413e');
      box(61,56,6,8,'#fc5340');
      box(63,57,2,12,'#ffc549');
      text('APF',8,'#ffec70');
      break;
    }
    case 'rad1292': {
      bg='#c3f5ff';
      for(let i=0;i<13;i++)box(i*10,8+(i*19%14),10,20,'#3656ac');
      box(0,28,128,76,white);
      for(let [x,y] of [[3,34],[100,39],[62,29],[16,77],[83,86]]){
        box(x,y,1,10,'#161334');box(x,y,6,3,'#c92a35');
        box(x+21,y,1,10,'#161334');box(x+16,y,6,3,'#c92a35');
      }
      for(let [x,y] of [[15,51],[105,76],[92,57],[63,88],[36,36]]){
        box(x,y+3,2,8,'#12123e');box(x-2,y+2,6,4,'#16824d');box(x,y,2,3,'#16824d');
      }
      box(50,53,5,4,'#151651');box(50,57,9,7,'#c42734');
      box(45,58,18,2,'#c42734');box(49,64,3,6,'#161334');box(57,64,3,6,'#161334');
      for(let y of [69,72])box(44,y,18,1,'#3656ac');
      break;
    }
    case 'epPocket': {
      bg='#99a187';
      const ink='#293337';
      for(let y=0;y<8;y++)for(let x=0;x<8;x++){
        const value=[0x3c,0x42,0xa5,0x81,0xa5,0x99,0x42,0x3c][y] & (128>>x);
        const a=3+7*x,b=4+7*y;
        if(value){box(a,b,6,6,ink);box(a+1,b+1,2,1,bg)}
        else box(a+3,b+3,1,1,ink);
      }
      box(59,4,1,56,ink);
      text('01',6,ink,1,68);text('24',50,ink,1,68);
      for(let j=0;j<3;j++)box(66,22+j*6,4,4,ink);
      break;
    }
    case 'plm': {
      bg='#ddd08d';
      // Il colore è nella mascherina, i punti del display sono monocromatici.
      box(0,0,32,5,'#ee9050');box(0,11,32,5,'#83ba9c');
      const ink='#2b2e2b';
      for(let x of [3,11,20,27]){
        box(x-2,2,5,1,ink);box(x-1,1,3,1,ink);box(x,3,1,1,ink);
      }
      box(16,12,3,2,ink);box(15,13,5,2,ink);box(17,11,1,2,ink);
      box(17,8,1,1,ink);box(11,6,1,1,ink);box(27,9,1,1,ink);
      break;
    }
    case 'manga': {
      bg='#84a47f';
      const ink='#1c452e';
      for(let x=12;x<155;x+=8)for(let y=23;y<141;y+=8)box(x,y,1,1,'#567855');
      box(0,0,160,17,ink);
      for(let j=0;j<5;j++)box(9+j*31,7,18,1+j,bg);
      path('M31 68L29 32L59 49Q77 42 98 49L130 32L127 70Q143 126 80 128Q15 126 31 68Z',bg,ink,3);
      path('M37 59L36 42L50 51ZM108 51L122 42L121 60ZM73 89H87L80 96Z',ink);
      for(let x of [57,103]){
        box(x-5,70,10,16,ink);box(x-3,72,4,5,bg);
      }
      path('M80 96Q79 110 66 103M80 96Q81 110 94 103M48 94L10 88M48 99L12 105M112 94L150 88M112 99L148 105','none',ink,3);
      break;
    }
    case 'ngx': {
      bg='#101420';
      text('NEOGEO X',27,'#edc66e',3);
      for(let i=0;i<3;i++){
        const x=41+138*i;
        box(x-4,75,130,122,i===1?'#eabb4e':'#586273');
        box(x,79,122,114,['#9d362c','#294590','#257968'][i]);
        for(let j=0;j<11;j++){
          box(x+j*11,160-(j*5+i*11)%27,11,33+(j*5+i*11)%27,'#192135');
          box(x+j*11+4,167-(j*5+i*11)%27,3,4,'#f29a3d');
        }
        art+='<circle cx="'+(x+61)+'" cy="109" r="18" fill="#ffe194"/>';
        text('0'+(i+1),173,white,2,x+61);
      }
      text('SELECT',225,'#dcdeda',2);
      break;
    }
    case 'mdcd': case 'mdx': case 'dceu': case 'mdmini': {
      const parent = key==='dceu'?'dc':key==='mdmini'?'classic':'md';
      let scene=consoleScreen(parent,internal).replace(consoleMode(parent).label,label);
      if (key==='dceu') return scene.replaceAll('#dd3d19','#1554c0');
      if (key==='mdmini') return scene.replaceAll('#f75143','#83bcff');
      return scene.replace(/#[0-9a-f]{6}\b/gi,hex=>{
        const color=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
        return 'rgb('+(key==='mdcd' ? [color[0]*.37,color[1]*.43,color[2]*.74+34] :
          [color[0]*.74+54,color[1]*.65,color[2]*.76+35]).map(Math.round).join(',')+')';
      });
    }
    case 'satwest':
      bg='#080e27';
      for(let i=0;i<122;i++)box((i*417)%w,(i*i*73)%h,i%3+1,i%3+1,'#b1ccfc');
      art+='<defs><radialGradient id="orb" cx=".28" cy=".2" r=".75"><stop stop-color="#aceafa"/><stop offset="1" stop-color="#2532a4"/></radialGradient></defs><circle cx="320" cy="170" r="95" fill="url(#orb)"/><ellipse cx="320" cy="170" rx="157" ry="15" fill="none" stroke="#dacaa0" stroke-width="8" transform="rotate(-32 320 170)"/>';
      text('SEGA  SATURN',310,white,5);
      break;
    case 'divers':
      bg='#0b1431';
      text('DIVERS',161,'#e1f8fe',7);
      text('2000 SERIES',238,'#93b7d9',3);
      text('CX-1',296,white,4);
      box(139,396,362,14,'#5e839c');
      box(141,398,358,10,'#121d37');
      box(143,400,242,6,'#a9eeef');
      break;
    case 'pcemini': return consoleScreen('classic',internal).replace(consoleMode('classic').label,label).replaceAll('#192643','#273541');
    case 'pecd': case 'pcfx': {
      const fx=key==='pcfx';
      bg=fx?'#100930':'#0a1b40';
      for(let j=0;j<93;j++)box((13+j*147)%w,(j*j*17)%h,j%3===0?2:1,1,j%2?'#aabde5':white);
      for(let i=0;i<41;i++){
        const color=fx?'hsl('+(274+i)+' 74% '+(29+i)+'%)':'hsl('+(187+i)+' 84% '+(25+i)+'%)';
        art+='<circle cx="'+(w*.61-i*.6)+'" cy="'+(h*.42-i*.4)+'" r="'+(65-i*1.47)+'" fill="'+color+'"/>';
      }
      if(!fx)art+='<circle cx="158" cy="106" r="63" fill="#060828"/>';
      for(let j=0;j<38;j++)box(0,h-38+j,w,1,'hsl(220 52% '+(49-j)+'%)');
      path('M17 150L50 124L49 136L84 141L51 146L48 157Z','#faf6db');
      box(14,147,19,3,'#ec904a');box(7,151,15,1,'#e32e51');
      break;
    }
    case 'gs64':
      bg='#685dab';box(14,12,292,176,'#393889');
      text('COMMODORE',55,'#acb8ea',2);text('INSERT CARTRIDGE',102,white,2);
      for(const [j,c] of ['#bf4545','#e8864a','#eedd60','#6eb55f','#7284ee'].entries())box(69+j*36,76,37,5,c);
      break;
    case 'g72':
      bg='#242525';text('SELECT GAME',96,'#ecece5',1);break;
    case 'ody100': case 'ody200':
      bg=key==='ody100'?'#312526':'#293847';
      box(198,4,4,292);box(48,85,11,45);box(327,167,11,45);box(238,115,10,9);
      if(key==='ody200'){box(47,7,90,8);box(311,7,46,8);box(4,4,4,94);box(392,4,4,94);box(4,200,4,94);box(392,200,4,94)}
      break;
    case 'combat':
      bg='#456431';
      for(let x=28;x<w;x+=62)for(let y=22;y<170;y+=68){box(x,y,18,40,'#233c24');box(x,y,34,8,'#233c24')}
      for(const [x,y,t,c] of [[74,75,1,'#fedb67'],[172,139,-1,'#f18958']]){
        box(x,y,18,16,c);box(x-3,y-2,24,4);box(x-3,y+14,24,4);box(x+9+9*t,y+6,10,4,c);
      }
      break;
    case 'pv2': case 'crea': case 'sv8': case 'scv': {
      bg=key==='scv'?'#0c1244':'#191827';
      const tint={pv2:'#67afce',crea:'#4fa585',sv8:'#cba35d',scv:'#d03a72'}[key];
      for(let j=0;j<90;j++)box((j*79)%w,(j*j*17)%h,j%2+1,1,'#739ab8');
      for(let x=0;x<w;x+=8){let y=h-28-Math.floor(Math.sin(x*.06)*13);box(x,y,8,h-y,tint);box(x,y,8,2,white)}
      for(let j=0;j<7;j++){box(19+32*j,42+(j%3)*16,22,6,tint);box(26+32*j,38+(j%3)*16,8,4)}
      box(122,h-67,14,15);box(114,h-60,30,9);box(127,h-104,3,14,'#ffe66e');break;
    }
    case 'gmast': case 'gamate': case 'ngMono': case 'duck': case 'rzn': {
      const r=key==='rzn', ink=r?'#ed373b':'#313e30', mid=r?'#a00d12':'#718068';
      bg=r?'#1a080b':'#adb28a';
      if(key==='gmast'||key==='gamate'){
        const s=w===64?4:8;
        for(let i=0;i<Math.floor(w/s);i++){
          let height=(i*17)%7+2;
          for(let j=0;j<height;j++)if(j!==2||i%4)box(i*s,h-s*(j+1),s-1,s-1,ink);
        }
        for(const [x,y] of [[4,3],[5,3],[6,3],[6,4]])box(s*x,s*y,s-1,s-1,ink);
      }else{
        for(let x=0;x<w;x+=5){const y=Math.round(36+Math.sin(x*.08)*10);box(x,y,5,60-y,mid)}
        for(let i=0;i<92;i++){
          const x=w/2+Math.round(Math.sin(i/26)*14);
          box(0,60+i,w,1,i%10<5?mid:ink);
          box(x-12-i,60+i,24+2*i,1,bg);
          if(i%20<12)box(x,60+i,3,1,ink);
        }
        box(w/2-19,109,38,21,ink);box(w/2-14,101,28,12,ink);box(w/2-10,104,20,7,bg);
        box(w/2-15,121,8,4,mid);box(w/2+7,121,8,4,mid);
      }
      break;
    }
    case 'wsc': case 'wscPortrait':
      bg='#4d9bea';
      for(let x=0;x<w;x+=4){
        const y=Math.round(h*.43+Math.sin(x*.049)*14+Math.cos(x*.17)*5);
        box(x,y,4,h-y,'#447a80');box(x,y,4,3,'#87cc7c');
      }
      for(let j=0;j<7;j++){box(j*34-2,h-34-j%2*4,32,34+j%2*4,'#88512c');box(j*34-2,h-37-j%2*4,32,6,'#a4db3c')}
      text('012480',8,white,1,9,false);
      box(31,h-76,22,14,'#dc3a30');box(33,h-71,10,6,'#ffec8a');break;
    case 'ngage': case 'palmz': case 'gp32': case 'gph': case 'giz': {
      const small=key==='ngage',palm=key==='palmz',n=small?1:2;
      bg=palm?'#ededdb':small?'#d8e6e9':key==='giz'?'#272526':'#214167';
      const tint=key==='giz'?'#eb5219':key==='gp32'?'#4487b5':'#3077a5';
      box(0,0,w,Math.round(h*.14),tint);
      text(({ngage:'Menu',palmz:'Applications',gp32:'GP32',gph:'Games',giz:'gizmondo'})[key],10,white,n,12,false);
      for(let j=0;j<6;j++){
        const x=Math.round(w*(1+2*(j%3))/6),y=Math.round(h*(j<3?.32:.65));
        const c=['#e09036','#5aac91','#3d9bce','#ad6989','#ae904f','#8e85dc'][j];
        const r=small?14:palm?25:19;
        art+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
        const s=small?1:palm?2.5:2;
        const icon=(u,v,a,b,ink=white)=>box(x+(u-7)*s,y+(v-7)*s,a*s,b*s,ink);
        switch(j){
          case 0:
            icon(0,4,14,7);icon(1,6,5,1,c);icon(3,4.7,1,4,c);icon(8,7,2,2,c);icon(11,5,2,2,c);
            break;
          case 1:
            icon(3,2,9,2);icon(3,2,1.5,9);icon(10.5,2,1.5,8);icon(0,9,4.5,3);icon(7.5,8,4.5,3);
            break;
          case 2:
            icon(1,4,12,8);icon(4,2,6,3);icon(5,3,4,1,c);icon(1,7,12,1,c);icon(6,7,2,2);
            break;
          case 3:
            for(let u=0;u<8;u++)icon(4+u,2+u*.64,1,10-u*1.28);
            break;
          case 4:
            icon(0,3,14,9);icon(4,1,5,3);icon(4,5,6,5,c);icon(5,6,4,3);
            break;
          case 5:
            for(const [i,u] of [3,9,5].entries()){icon(1,2+4*i,12,1);icon(u,1+4*i,2,3)}
        }
        text(['Games','Music','Tools','Video','Photo','Setup'][j],y+r+6,small||palm?'#20283c':white,n,x)
      }
      if(small){box(0,189,w,19,tint);text('Options',194,white,1,9,false);text('Exit',194,white,1,137,false)}
      break;
    }
    case 'cdsx': case 'nuon': {
      const cd=key==='cdsx';bg=cd?'#10152c':'#080828';
      for(let j=0;j<90;j++){
        const a=j*.07,r=cd?74:112+35*Math.sin(a*7);
        const x=(cd?104:360)+r*Math.sin(a),y=h/2+r*Math.cos(a);
        const color='hsl('+Math.floor(a*57)+' 69% 65%)';
        if(cd)path('M104 128L'+x+' '+y+'L'+(x+6*Math.cos(a))+' '+(y-6*Math.sin(a))+'Z',color);
        else art+='<circle cx="'+x+'" cy="'+y+'" r="'+(20+14*Math.cos(a*4))+'" fill="none" stroke="'+color+'" stroke-width="3"/>';
      }
      if(cd){
        art+='<circle cx="104" cy="128" r="20" fill="#192441"/><circle cx="104" cy="128" r="8" fill="#070919"/>';
        text('TRACK',80,white,2,239);text('01',110,'#82e2d9',4,239);text('00:00',156,white,2,239);
      }else text('NUON',215,white,5);
      break;
    }
    case 'ntclassic': case 'ntsuper': case 'sgclassic': case 'duoclass': case 'a26plus': case 'a78plus': {
      const mode={ntclassic:'nes',ntsuper:'snes',sgclassic:'md',duoclass:'pce',a26plus:'vcs',a78plus:'a78'}[key];
      return consoleScreen(mode,internal).replace(consoleMode(mode).label,label);
    }
    case 'apock':
      bg='#0c0d0e';
      text('analogue',123,white,16,112,false);
      box(105,405,1380,125,white);text('Play Cartridge',426,bg,11,139,false);
      for(const [j,t] of ['Library','openFPGA','Memories','Tools','Settings'].entries())text(t,580+122*j,white,11,139,false);
      break;
    case 'playd':
      bg='#c6cbbb';box(4,4,392,232,'#1c201c');box(7,7,386,226,bg);
      text('MON   18    APR',31,'#151b18',3);text('12:45',88,'#151b18',8);
      for(let x=28;x<=374;x+=8)box(x,181,3,x%40===28?20:9,'#141714');
      break;
    case 'alpha':
      bg='#10102c';
      for(let i=0;i<5;i++){
        const y=701-i*127;
        for(let x=0;x<w;x+=54){
          if(x<(i%2?175:15)||x>w-(i%2?65:165))continue;
          box(x,y,52,29,'#5f62a2');box(x,y,52,5,'#aab8f3');
        }
        let x=i%2?774:243;box(x,y-118,9,119,'#d58c40');box(x+49,y-118,9,119,'#d58c40');
        for(let j=1;j<6;j++)box(x,y-22*j,57,6,'#e1ac55');
      }
      box(468,508,44,55,'#09abcc');box(463,482,54,30,'#47ebff');box(486,488,27,15,'#2c2046');
      box(479,551,9,21,'#1fcbb6');box(498,551,9,21,'#1fcbb6');
      text('1UP  014250',28,white,4,50,false);text('HIGH  052600',28,'#ffb13c',4,590,false);
      break;
    case 'deck': case 'steam15': case 'rogpc': case 'lego': case 'legos':
    case 'ouy': case 'shieldp': case 'shieldtv': case 'vcsnew':
    case 'ever': case 'everexp': case 'evervs': {
      const eve=key.startsWith('ever'), shield=key.startsWith('shield');
      const accent=eve?'#e42742':shield?'#8fba3b':key==='vcsnew'?'#d64538':key==='ouy'?'#f7944c':'#3e94d8';
      const rows=key==='ouy'?['PLAY','DISCOVER','MAKE','MANAGE']:eve?['GAMES','FAVOURITES','SYSTEM']:['HOME','LIBRARY','SETTINGS'];
      const scale=Math.max(1,Math.floor(w/318)), H=Math.round(.12*h);
      bg=eve?'#171424':shield?'#141c1a':'#122130';
      box(0,0,w,H,'#0c101b');box(0,H,w,Math.max(3,scale),accent);
      const ty=Math.floor((H-8*scale)/2), edge=Math.round(.05*w);
      let tx=edge;
      for(const [i,t] of rows.entries()){
        text(t,ty,i?'#dddde7':accent,scale,tx,false);
        tx+=(t.length+2)*8*scale;
      }
      const battery=['deck','rogpc','lego','legos','shieldp','ever','everexp'].includes(key);
      if(battery){
        const x=w-edge-14*scale;
        box(x,ty,13*scale,8*scale,white);box(x+scale,ty+scale,11*scale,6*scale,bg);
        box(x+2*scale,ty+2*scale,8*scale,4*scale,'#83deae');
        box(x+13*scale,ty+2*scale,scale,4*scale);
      }
      text('12:45',ty,white,scale,w-edge-(battery?64:40)*scale,false);
      const covers=['#235cb0','#b03c50','#3d9579','#5a439c','#8d5741'];
      for(let i=0;i<5;i++){
        const x=Math.round(w*(.05+.184*i)),y=Math.round(h*.252),W=Math.round(w*.16),H=Math.round(h*.5);
        if(!i)box(x-4*scale,y-4*scale,W+8*scale,H+8*scale,white);
        box(x,y,W,H,covers[i]);
        art+='<circle cx="'+(x+W*.46)+'" cy="'+(y+H*.41)+'" r="'+(W*.28)+'" fill="'+['#e78253','#ffc276','#9bd7d1','#f5e68b','#eeab63'][i]+'"/>';
        for(let j=0;j<20;j++){
          const step=W/20,ht=Math.ceil((.24+.19*Math.sin(i+j/4)+.09*Math.cos(j/2))*H);
          box(x+j*step,y+H-ht,step+.1,ht,'#0c1421');
        }
        text(['ORBIT','DRIFT','SURF','NIGHT','DUNE'][i],y+H*.8,white,scale,x+W/2);
      }
      box(w*.046,h*.867,w*.17,h*.015,accent);box(w*.22,h*.867,w*.732,h*.015,'#455064');
      break;
    }

    case 'nx': case 'nx2': case 'classic':
    case 'wii': case 'wiiu': case 'wpad':
    case 'nds': case 'ndstouch': case 'dsi': case 'dsitouch': case 'ctr': case 'ctrtouch': {
      // Schermate indicative, con illustrazioni originali nelle tessere.
      const ink='#475263', aqua='#05bacf', pale='#e6ecef';
      const colors=['#f36550','#ffbd42','#52c1a8','#40b2ee','#454997','#a458cd','#f994b3'];
      const rect=(x,y,width,height,r,fill,stroke='none',sw=1)=>{
        art+='<rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
      };
      const disk=(x,y,r,c)=>rect(x-r,y-r,2*r,2*r,r,c);
      const landscape=(x,y,s,k)=>{
        art+='<g transform="translate('+x+' '+y+') scale('+s/100+')">';
        box(0,0,100,100,colors[k%7]);
        disk(20+k%3*26,25,14,'#ffec9e');
        path('M0 68L23 43L37 53L64 22L100 61V100H0Z',colors[(k+5)%7]);
        path('M0 76Q21 39 55 69L100 48V100H0Z','#194568');
        path('M0 88Q34 75 54 89T100 77V100H0Z','#1e2b51');
        art+='</g>';
      };
      const camera=(x,y,r)=>{
        rect(x-r,y-.61*r,2*r,r*1.35,r*.18,'#df524c');
        rect(x-r/2,y-.8*r,.58*r,r*.3,1,'#da5651');
        disk(x,y,.58*r,white);
        disk(x,y,.45*r,ink);
        disk(x-r*.16,y-r*.15,r*.13,'#9bdbef');
      };
      bg='#f5f7f7';
      if(key==='nx'||key==='nx2'||key==='classic'){
        const classic=key==='classic',two=key==='nx2';
        if(classic) bg='#192643';
        if(two) bg='#222426';
        const fg=two||classic?white:ink;
        art+='<g transform="scale('+w/1280+')">';
        if(classic) text('CLASSIC  MINI',70,'#f75143',6,640);
        else {
          disk(83,68,31,colors[0]);
          disk(83,58,11,white);
          rect(65,72,36,17,8,white);
          text('10:28',57,fg,3.8,1001);
          for(let i=0;i<4;i++) box(1100+i*10,74-i*7,7,9+i*7,fg);
          rect(1166,55,50,24,4,'none',fg,3);
          box(1171,60,31,14,fg);
          box(1217,61,6,12,fg);
        }
        const start=classic?70:84;
        rect(start-11,186,238,238,7,'none',aqua,6);
        for(let i=0;i<5;i++){
          const x=start+i*229;
          landscape(x,197,216,i*2);
          if(classic)text('0'+(i+1),446,white,3,x+108);
        }
        if(!classic){
          const n=two?8:6;
          for(let i=0;i<n;i++){
            const x=640+(i-(n-1)/2)*112;
            disk(x,526,45,two?'#414345':white);
            disk(x,526,24,colors[(i+2)%7]);
            if(i%2) disk(x,526,12,bg);
            else rect(x-13,518,26,16,3,white);
          }
        }
        box(43,616,1194,2,fg);
        text('A  OK',652,fg,3,1145);
        art+='</g>';
      } else if(key==='nds'){
        box(0,0,w,18,'#7ba3d0');
        text('DS',6,white,1,18);
        text('10:28',6,white,1,207);
        rect(7,33,117,127,7,white,'#8e98ac');
        disk(65,95,52,pale);
        for(let i=0;i<12;i++)
          disk(65+45*Math.cos(i*Math.PI/6),95+45*Math.sin(i*Math.PI/6),2,ink);
        path('M44 76L65 95L73 130','none',ink,3);
        rect(130,33,118,127,6,white,'#8e98ac');
        text('NOV 2004',43,ink,1,189);
        for(let i=0;i<30;i++){
          const x=141+16*(i%7),y=66+17*Math.floor(i/7);
          if(i===20)disk(x,y+3,8,'#ffc446');
          text(String(i+1),y,i%7===6?'#e37473':ink,.85,x);
        }
      } else if(key==='ndstouch'){
        for(const [x,y,a,b,s,c] of [[12,8,232,61,'DS','#7e94be'],[12,76,112,48,'CHAT','#ecaa42'],[132,76,112,48,'PLAY','#4aaa98'],[12,131,232,43,'GBA','#7e94be']]){
          rect(x,y,a,b,6,white,c,2);
          text(s,y+b/2-5,ink,1.6,x+a/2);
        }
      } else if(key==='dsi'){
        box(0,0,256,22,'#60a8ce');
        text('10:28',8,white,1,206);
        rect(32,26,192,158,8,white,'#aaaeb7');
        landscape(56,32,144,3);
      } else if(key==='ctr'){
        for(let i=0;i<240;i+=6) box(0,i,400,3,pale);
        box(0,0,w,22,white);
        text('10:28',6,ink,1.4,319);
        camera(200,114,64);
        text('CAMERA',198,ink,2);
      } else if(key==='wiiu'){
        for(let i=0;i<11;i++){
          const angle=2*Math.PI*i/11,x=640+467*Math.sin(angle),y=355+243*Math.cos(angle);
          rect(x-51,y-51,102,102,21,colors[i%7]);
          disk(x,y,28,white);
          for(let j=0;j<7;j++){
            const a=x*.72+180+Math.cos(j*2.7)*52,b=y*.72+96+Math.sin(j*2.7)*36;
            rect(a-7,b,14,25,6,colors[(i+j)%7]);
            disk(a,b,11,'#ebc4aa');
          }
        }
        text('Wii U'.toUpperCase(),336,aqua,5);
      } else {
        const wii=key==='wii',small=key==='dsitouch',pad=key==='wpad';
        const cols=wii?4:small?5:6,rows=small?1:3;
        const step=w/(cols+.46),dy=wii?107:step*.84,r=dy*.38;
        for(let i=0;i<cols*rows;i++){
          const x=w/2+((i%cols)-(cols-1)/2)*step,y=h*.44+(Math.floor(i/cols)-(rows-1)/2)*dy;
          const sel=i===(small?2:0);
          rect(x-step*.46,y-r*1.2,step*.92,r*2.4,r*.26,white,sel?aqua:'#cfd5dc',sel?3:1);
          if(i>cols+1&&!pad)continue;
          if(sel&&!wii)camera(x,y,r*.79);
          else if(wii&&i===0)text('DISC',y-8,ink,2.2,x);
          else if(i%3===0)landscape(x-r*.86,y-r*.86,r*1.72,i);
          else disk(x,y,r*.83,colors[i%7]);
        }
        box(0,h*.84,w,h*.16,'#d7e4ea');
        text(wii?'10:28':small?'START':'OPEN',h*.88,ink,wii?3:pad?4:1.6);
      }
      break;
    }
    case 'ctg': case 'ctg15': case 'block': case 'board': {
      bg='#172140';
      if(key==='board'){
        for(let i=0;i<64;i++){
          const x=48+28*(i%8),y=8+28*Math.floor(i/8);
          box(x,y,26,26,'#2ba364');
          if([19,26,27,28,35,36,37,44].includes(i))
            for(let j=-10;j<=10;j++){
              const d=Math.round(Math.sqrt(100-j*j));
              box(x+13-d,y+13+j,d*2,1,i%3===1?white:'#141420');
            }
        }
      } else if(key==='block'){
        for(let i=0;i<60;i++)
          if(![43,44,55,56].includes(i))box(18+24*(i%12),27+13*Math.floor(i/12),21,10,['#e55151','#fe8f32','#f6d525','#55b765','#3685ce'][Math.floor(i/12)]);
        box(87,215,48,5,white);
        box(144,144,6,6,white);
      } else {
        bg='#318456';
        box(15,27,291,4,white);
        box(15,213,291,4,white);
        for(let y=33;y<213;y+=10)box(159,y,3,6,white);
        box(33,62,7,57,'#ffdc45');
        box(280,119,7,57,'#99ecff');
        if(key==='ctg15'){
          box(83,145,7,38,'#ffdc45');
          box(231,78,7,38,'#99ecff');
        }
        box(111,94,7,7,white);
        text('2   4',41,white,3);
      }
      break;
    }
    case 'clockM': case 'clockZ': {
      // Due quadranti illustrativi. Le cifre condividono un reticolo di 5 × 7 celle.
      const dusk=key==='clockZ';
      bg=dusk?'#774273':'#4b98e8';
      const colors=dusk ? ['#a75479','#d67270','#ff9869','#ffb76a','#ffdc7f']
        : ['#5ca9ef','#69b6fa','#7ec5ff','#92d5fd','#afe1ff'];
      colors.forEach((c,i)=>box(0,20+i*25,320,26,c));
      if (dusk) {
        for (let y=-19;y<20;y++) {
          const r=Math.floor(Math.sqrt(400-y*y));
          box(259-r,129+y,2*r,1,'#ffec93');
        }
        for(const [x,y] of [[26,29],[233,16],[290,54],[114,9],[56,98]]) {
          box(x-3,y,7,2,'#ffdcac');
          box(x,y-3,2,7,'#ffefdf');
        }
        path('M0 124H12V113H28V128H37V138H85V122H101V115H128V104H136V119H154V129H168V137H187V156H236V145H267V137H293V127H302V105H320V240H0Z','#ad5962');
        path('M0 125H24V142H54V151H73V170H108V160H134V148H155V154H175V169H196V174H244V165H282V149H320V240H0Z','#613e64');
        box(0,175,320,65,'#424e86');
        for(let i=0;i<30;i++)box(171+(31*i)%129,179+(17*i)%59,5+i%14,2,i%3?'#fb9972':'#ffce87');
        path('M0 166H40V180H82V190H134V206H152V222H161V240H0Z','#20233e');
        for(const x of [3,20,47,83,104]) {
          const y=184+Math.floor(x/5);
          box(x,y-33,5,39,'#20233e');
          for(let k=0;k<6;k++)box(x-2*k,y-49+k*6,k*4+5,7,'#20233e');
        }
      } else {
        for (const [x,y] of [[3,21],[14,100],[237,8],[212,117]]) {
          box(x,y+14,60,8,'#c7e6ff');box(x+6,y+8,49,10,white);
          box(x+17,y+2,22,10,white);box(x+22,y,11,4,white);
        }
        for(const [x,y] of [[-13,133],[81,170],[180,138],[267,107]]) {
          for(let j=0;j<14;j++)box(x+39-j*4,y+j*8,24+j*8,9,'#2e805f');
          for(let j=0;j<10;j++)box(x+42-j*4,y+4+j*8,14+j*6,9,'#65b65b');
        }
        for(let i=0;i<13;i++) {
          box(i*25,203,25,37,'#65371e');box(i*25+1,204,22,35,'#c97237');
          box(i*25+1,205,22,5,'#ffb04d');box(i*25+2,232,18,6,'#924428');
        }
        box(0,198,320,8,'#358245');box(0,195,320,6,'#aadc53');
      }
      const figures=['00100 01100 00100 00100 00100 00100 11111',
        '01110 11011 10001 10001 10001 11011 01110',
        '000 000 010 000 010 000 000',
        '01110 11011 00001 00011 01110 11000 11111',
        '01110 11011 10001 01110 10001 11011 01110'];
      const dark=dusk?'#3e213a':'#5f3019';
      for(const shade of [true,false]){
        let x=40;
        for(const figure of figures){
          const rows=figure.split(' ');
          rows.forEach((row,j)=>[...row].forEach((value,i)=>{
            if (value==='0') return;
            const a=x+9*i,b=33+j*9;
            if (shade) box(a-2,b-2,14,16,dark);
            else {
              box(a,b,9,9,dusk?'#ffeb99':'#ffd765');
              box(a,b,9,2,'#fffada');
              box(a,b+7,9,2,dusk?'#f09b6d':'#de7628');
              box(a+7,b+2,2,5,'#e9983d');
            }
          }));
          x+=9*(rows[0].length+1);
        }
      }
      break;
    }
    case 'pokemini': {
      const ink='#2e342a';
      bg='#a1b58b';
      for(let i=0;i<38;i++)box((13*i)%96,(23*i)%70,2,2,ink);
      box(18,21,60,30,ink);
      text('10:28',33,bg);
      break;
    }


    case 'blades': case 'nxe': case 'metro': case 'xbone':
    case 'xbtiles': case 'xbhome': case 'rogally': {
      // Interfacce illustrative. Le tessere usano solo paesaggi e simboli vettoriali.
      const modern=key==='xbhome', handheld=key==='rogally';
      const themes={
        blades:['#ca6631','#fae999'], nxe:['#154b2c','#a0d867'],
        metro:['#565760','#dedbe0'], xbone:['#0a0c12','#1c252a'],
        xbtiles:['#1b2435','#213852'], xbhome:['#131d30','#0d4856'],
        rogally:['#0a1219','#202530']
      };
      const [dark,light]=themes[key];
      const green='#149440';
      const disk=(x,y,r,c)=>{art+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';};
      const panel=(x,y,a,b,r,c,edge='none',sw=1)=>{
        art+='<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" rx="'+r+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+sw+'"/>';
      };
      const scene=(x,y,width,height,i)=>{
        const palette=[
          ['#186679','#6cded1','#dae6ac','#11827e','#0f3a4b'],
          ['#972546','#ff8361','#fbd66c','#ca3b45','#541931'],
          ['#151c51','#5369ae','#8de7df','#4c3b93','#0f1545'],
          ['#ce4c17','#ffb22b','#ffec96','#ec6932','#722934'],
          ['#043b3a','#65bb69','#e2f5af','#118354','#104447']
        ][i%5];
        const [sky,haze,sun,ridge,ground]=palette;
        art+='<g transform="translate('+x+' '+y+') scale('+width/300+' '+height/180+')">';
        box(0,0,300,180,sky);
        for(let j=1;j<=6;j++)
          path('M0 '+(37+j*18)+'Q110 '+(85-j*8)+' 300 '+(5+j*18)+'V180H0Z',haze+['20','30','50','80','bf','ee'][j-1]);
        disk(210-i%3*47,67,34,sun);
        if(i%2){
          for(let j=0;j<20;j++)box(j*15,120-(j*29)%65,16,60+(j*29)%65,ridge);
          path('M0 117L70 106L171 142L300 93V180H0Z',ground);
          path('M47 180L160 128L92 180ZM277 180L182 126L298 180Z',haze);
        }else{
          path('M0 102L86 39L192 120L250 61L300 87V180H0Z',ridge);
          path('M0 123L35 115L88 128L190 81L210 105L245 98L300 124V180H0Z',ground);
          path('M0 154L98 139L184 150L300 135V180H0Z',sky);
        }
        art+='</g>';
      };
      const menu=(s,y,x=54,size=1.6,c=white)=>text(s,y,c,size,x,false);
      bg=dark;
      art+='<defs><linearGradient id="xb-sky" x2="0" y2="1"><stop stop-color="'+dark+'"/><stop offset="1" stop-color="'+light+'"/></linearGradient>'+
        '<linearGradient id="xb-metal"><stop stop-color="#aba9a4"/><stop offset=".52" stop-color="#f8f6f1"/><stop offset="1" stop-color="#a8a7a5"/></linearGradient></defs>'+
        '<g transform="scale('+w/960+' '+h/540+')">';
      box(0,0,960,540,'url(#xb-sky)');
      if(key==='blades'){
        const ink='#563724';
        for(const [x,name] of [[85,'MARKETPLACE'],[758,'GAMES'],[820,'MEDIA'],[882,'SYSTEM']]){
          art+='<g transform="translate('+x+' 0)">';
          path('M-16 0H43Q14 270 43 540H-16Q-54 270 -16 0Z','url(#xb-metal)','#8c7c75',2);
          art+='<g transform="translate(6 260) rotate(90)">';
          text(name,0,ink,2.4,0);
          art+='</g></g>';
        }
        menu('XBOX LIVE',47,151,3.8,white);
        panel(149,116,319,111,12,'#f5cb91',ink);
        disk(209,171,36,green);
        menu('Player 1',140,259,2,ink);
        menu('Gamerscore  0',180,259,1.7,ink);
        menu('XBOX',138,505,4,'#506c23');
        menu('LIVE',178,571,3.6,'#a13e12');
        for(const [i,name] of ['Messages','Friends','Xbox Live Marketplace','Open Tray'].entries()){
          panel(149,244+i*51,538,44,21,i?'#f4cb83':'#654939','#ae7033',1.8);
          menu(name,257+i*51,181,2.1,i?ink:white);
        }
      } else if(key==='nxe'){
        box(0,340,960,200,'#e1e2de');
        menu('Xbox LIVE',55,58);menu('My Xbox',86,58,2.8);
        menu('Player 1',51,781);
        for(let i=3;i>=0;i--){
          const x=52+i*231,y=143+i*12;
          panel(x,y,248,255-i*22,2,green,white,2);
          scene(x+2,y+2,244,198-i*22,i+1);
          menu(['Game Library','Kinect','Music Library','Videos'][i],y+217-i*22,x+15);
        }
      } else if(key==='metro'||key==='xbone'||key==='xbtiles'){
        const m=key==='metro',one=key==='xbone';
        menu(m?'bing   home   social   games   tv    music   apps':one?'Pins    Home    Store':'Home   Community   Mixer   Store',57,57,2);
        menu('Player 1',22,793);
        const tile=(x,y,width,height,name,c=green)=>{
          panel(x,y,width,height,1,c);
          menu(name,y+height-29,x+12,1.55);
        };
        tile(56,118,153,95,'Friends','#146eb7');
        tile(56,218,153,95,'My pins');
        tile(56,318,153,95,'Recent');
        scene(216,118,392,195,one?1:0);
        panel(214,116,396,199,1,'none',white,3);
        tile(216,318,128,95,'Music','#ba2230');
        tile(348,318,128,95,'Browser','#107daa');
        tile(480,318,128,95,'Video','#7d4193');
        tile(615,118,121,195,'My games');
        tile(615,318,121,95,'Store','#206338');
        for(let i=0;i<3;i++)scene(743,118+i*100,163,95,i+2);
      } else {
        if(modern){
          for(let i=0;i<57;i++)
            path('M0 '+(411-i*3)+'Q446 '+(426-i*9)+' 960 '+(58+i*4),'none',i%3?'#3cb77342':'#6af8965e',4);
        }
        disk(57,42,18,green);
        menu('Player 1',36,87,1.45);
        menu('19:30',36,844,1.65);
        for(let i=0;i<5;i++){
          disk(377+i*51,42,18,i===2?white:'#00000070');
          if(i===2)path('M470 41L479 33L488 41V49H470Z',dark);
          else panel(370+i*51,36,14,12,2,'none',white,2);
        }
        const top=handheld?166:273;
        menu(handheld?'Jump back in':'Home',top-44,42,handheld?3:2);
        for(let i=0;i<8;i++){
          const x=42+i*110;
          if(!i)panel(x-4,top-4,111,111,7,'none','#64ef69',3);
          scene(x,top,103,103,i);
        }
        if(handheld)menu('My library',321,42,2.25);
        for(let i=0;i<4;i++){
          const x=42+i*220,y=handheld?363:394;
          if(i===0||i===2)scene(x,y,213,101,i+3);
          else {panel(x,y,213,101,4,i===1?'#115c37':'#20232c');menu(i===1?'Game Pass':'Store',y+62,x+17,1.85);}
        }
      }
      if(['metro','blades','nxe'].includes(key)){
        disk(124,487,14,'#5c981b');text('A',480,white,1.7,124);
        menu('Select',480,150,1.6,'#3f4138');
      }
      art+='</g>';
      break;
    }
    case 'pocketps': {
      bg='#b6bea1';
      const ink='#28332c';
      for(let i=0;i<60;i++){
        const a=i*Math.PI/30;
        box(15+Math.round(14*Math.sin(a)),15+Math.round(14*Math.cos(a)),i%5?1:2,i%5?1:2,ink);
      }
      for(let i=0;i<=10;i++) {
        box(15+i,15-Math.round(i*.6),2,2,ink);
        if(i<8) box(14-i,15-Math.round(i*.6),3,2,ink);
      }
      box(14,14,4,4,ink);
      break;
    }
    case 'psx': case 'psp': case 'pspgo': case 'ps3':
    case 'psclassic': case 'bravia': case 'ps4': case 'ps5':
    case 'vita': case 'vitatv': case 'portal': case 'xplay': {
      // Scena originale in uno spazio di lavoro comune. La PSX è l’unica in 4:3.
      const legacy=key==='psx';
      const height=legacy?720:540;
      const panel=['vita','vitatv','xplay'].includes(key);
      const tiles=['ps4','ps5','portal','psclassic','bravia'].includes(key);
      const newUI=key==='ps5'||key==='portal';
      const palette={
        psx:['#473254','#938ca7'],ps3:['#131727','#665d76'],psp:['#572188','#ab67b8'],
        pspgo:['#08538e','#1bb1c4'],ps4:['#01218b','#0a7af9'],ps5:['#101724','#203e57'],
        portal:['#081831','#134470'],psclassic:['#c9cbde','#ebebf3'],bravia:['#182341','#070a11'],
        xplay:['#080c28','#1177c3'],vita:['#0851ce','#70caff'],vitatv:['#122a73','#0f91cd']
      };
      const [dark,light]=palette[key];
      const circle=(x,y,r,c)=>{art+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';};
      const round=(x,y,a,b,r,c,edge='none',sw=1)=>{
        art+='<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" rx="'+r+'" fill="'+c+'" stroke="'+edge+'" stroke-width="'+sw+'"/>';
      };
      const icons=[
        'M-23 -4L0 -22L23 -4H17V18H5V2H-5V18H-17V-4Z',
        'M-22 -13H-10L-7 -19H8L12 -13H22V15H-22ZM-8 0A8 8 0 1 0 8 0A8 8 0 1 0 -8 0',
        'M-9 -14L18 -20V11C18 22 1 23 1 14Q1 7 12 7V-11L-4 -7V14C-4 23 -21 26 -21 17Q-21 9 -9 10Z',
        'M-22 -17H22V18H-22ZM-7 -10V11L10 0Z',
        'M-29 13L-24 -9Q-19 -22 -8 -15H8Q19 -22 24 -9L29 13Q26 22 18 15L10 6H-10L-18 15Q-26 22 -29 13ZM-16 -10V-6H-20V-2H-16V2H-12V-2H-8V-6H-12V-10ZM11 -4H15V0H11ZM16 -10H20V-6H16Z',
        'M-20 1A20 20 0 1 0 20 1A20 20 0 1 0 -20 1M-15 -1H-7V-12Q-14 -9 -15 -1M15 -1H7V-12Q14 -9 15 -1M-15 3H-7V13Q-14 10 -15 3M15 3H7V13Q14 10 15 3M-3 -13H3V-1H-3ZM-3 3H3V14H-3Z',
        'M-19 -20H19Q26 -7 18 1L4 10V14H14V19H-14V14H-4V10L-18 1Q-26 -7 -19 -20Z',
        'M-19 -14H19V12H-19ZM-14 -9V7H14V-9ZM-5 12H5V17H14V20H-14V17H-5Z'
      ];
      const icon=(i,x,y,s=1,c=white)=>{
        art+='<path d="'+icons[i%icons.length]+'" fill-rule="evenodd" transform="translate('+x+' '+y+') scale('+s+')" fill="'+c+'"/>';
      };
      bg=dark;
      art+='<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+dark+'"/><stop offset="1" stop-color="'+light+'"/></linearGradient>'+
        '<radialGradient id="aura"><stop stop-color="#88ccfa" stop-opacity=".85"/><stop offset="1" stop-color="#358aff" stop-opacity="0"/></radialGradient>'+
        '<linearGradient id="shine" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".65"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'+
        '<g transform="scale('+w/960+' '+h/height+')">';
      box(0,0,960,height,'url(#sky)');
      if(newUI) {
        circle(714,326,436,'url(#aura)');
        circle(757,330,162,'#163452');
        circle(737,317,169,'#0d2338');
        path('M347 484Q757 325 975 173Q838 300 347 484Z','#b9efff');
        for(let i=1;i<72;i++)circle((i*437)%957,(i*67)%537,i%3*.65,'#dfeefd');
        path('M0 512L212 473L500 510L665 452L708 465L830 416L960 431V540H0Z','#08111e');
      }else if(key!=='psclassic'){
        art+='<g opacity=".11">';
        for(let i=0;i<20;i++)path('M-10 '+(height*.58+i*4)+'C270 '+(75+i*11)+' 585 '+(614-i*8)+' 978 '+(126+i*7),'none',white,1.8);
        art+='</g>';
      }
      const classic=key==='psclassic',fg=classic?'#262640':white;
      text('10:10',30,fg,2,897);
      if(panel) {
        box(0,0,960,49,'#072c5d');
        text('10:10',31,white,2,880);
        text(key==='xplay'?'XPERIA':key==='vita'?'PS VITA':'PLAYSTATION TV',31,white,2,53,false);
        round(920,18,24,12,2,'none',white,2);
        box(923,21,17,6);
        for(let i=0;i<10;i++){
          const cx=i<3?249+231*i:i<7?136+(i-3)*230:249+(i-7)*231;
          const cy=i<3?137:i<7?286:432;
          const color=['#49ba6b','#278af2','#e13e73','#e3b03c','#613dc0','#e64e28','#2e569d'][i%7];
          if(key==='xplay')round(cx-47,cy-47,94,94,18,color,white);
          else {
            circle(cx,cy+4,62,'#1c5390');
            circle(cx,cy,62,white);
            circle(cx,cy,60,color);
            circle(cx,cy-4,56,'url(#shine)');
          }
          icon(i+1,cx,cy,1.5);
        }
        for(let i=0;i<3;i++)circle(31,233+i*32,7,i?'#829efa':white);
      }else if(tiles) {
        text(classic?'PlayStation Classic':key==='bravia'?'BRAVIA    /    PlayStation 2':key==='portal'?'Remote Play':newUI?'Games     Media':'Home',32,fg,2,57,false);
        const size=classic?166:newUI?56:101;
        for(let i=0;i<(classic?5:8);i++){
          const x=58+(size+12)*i,y=classic?171:newUI?70:141;
          if(i===1)round(x-6,y-6,size+12,size+12,6,'none',fg,3);
          round(x,y,size,size,newUI?7:2,['#1278e3','#263754','#df6044','#1aa898','#5934ac','#2786ab','#ea9a3e','#113a86'][i],'#b8ccf8',1);
          if(i===1) {
            circle(x+size*.7,y+size*.32,size*.16,'#f1bc72');
            path('M'+x+' '+(y+size)+'l'+size*.45+' -'+size*.6+'l'+size*.32+' '+size*.36+'l'+size*.23+' -'+size*.28+'V'+(y+size)+'Z','#3f9acc');
          }else icon(i+3,x+size/2,y+size/2,size/87);
        }
        text('H O R I Z O N S',newUI?280:390,fg,newUI?4:3,classic?480:77,classic);
        if(!classic){
          const buttonY=newUI?331:435;
          round(76,buttonY,170,41,20,white);
          text('Start',buttonY+(41-7*2)/2,dark,2,161);
        }
      }else{
        const y=height*.36;
        for(let i=0;i<8;i++)icon(legacy&&i===4?3:legacy&&i===3?4:i,53+114*i,y,i===4?1.74:1.04);
        text(key==='psx'?'VIDEO':'GAME',y+60,white,2,509);
        icon(7,507,y+128,.92);
        text(legacy?'HDD':key==='ps3'?'Game Data':key==='pspgo'?'System Storage':'Memory Stick',y+136,white,2,563,false);
        icon(3,507,y+198,.8,'#bbc7db');
        icon(6,507,y-94,.75,'#bdc9db');
      }
      art+='</g>';
      break;
    }
    case 'rca':
      bg='#18191c';
      box(2,2,60,1); box(2,29,60,1);
      for(let y=3;y<29;y+=3) box(31,y,1,1);
      for(const x of [3,60]) { box(x,3,1,8); box(x,21,1,8); }
      box(9,8,2,8); box(53,15,2,8); box(24,18,2,2);
      break;
    case 'bally':
      bg='#20205d';
      for(let x=6;x<153;x+=19) {
        box(x,45,13,39,'#de5859'); box(x+3,50,5,9,bg);
      }
      box(6,61,146,24,'#de5859'); box(68,67,22,18,bg);
      box(0,85,160,17,'#41c398');
      for(const x of [20,120]) {
        box(x,22,18,62,'#41c398'); box(x+5,31,7,10,bg);
        box(x+7,9,2,15); box(x+9,9,12,6);
      }
      text('0300',7,white,1);
      break;
    case 'ivc':
      bg='#242665';
      for(let i=0;i<5;i++) box(61,14+i*17,4,9,'#feae32');
      for(const [x,y,c] of [[22,29,'#39e4dc'],[94,61,'#e86560']]){
        box(x,y,9,12,c); box(x-3,y-2,2,16,c); box(x+10,y-2,2,16,c);
        box(x<50?x+5:x-6,y+5,10,2,c);
      }
      box(47,34,4,2); box(81,66,4,2); text('1        2',4,white,1);
      break;
    case 'racing':
      bg='#4d8842';
      path('M17 300L195 99L305 99L253 129L360 300Z','#343437');
      path('M17 300L195 99H206L39 300ZM340 300L245 129L294 99H305L253 129L360 300Z',white);
      for (let i=0;i<4;i++) box(206-i*4,136+i*41,6,21,'#e9cc5d');
      box(0,0,400,99,'#4cbbdb'); box(0,70,400,29,'#d9b036');
      for(let i=0;i<7;i++) box(17+i*56,48,20,45,'#4c8841');
      box(120,214,44,63,'#e04e35'); box(125,227,34,18,'#222225');
      for(const x of [114,161]) for(const y of [219,259]) box(x,y,9,13,'#111');
      text('042     03',15,white,3);
      break;
    case 'microv':
      bg='#92936e';
      for(let x=0;x<16;x++) for(let y=0;y<16;y++){
        const active=y===1 || (y===2 && x!==5) || (y===3 && (x<4||x>9)) ||
          (y===14 && x>=6 && x<10) || (y===9 && x===10);
        box(x+.05,y+.05,.9,.9,active?'#272f24':'#9a9d77');
      }
      break;
    case 'epoch':
      bg='#3457ad';
      for(const y of [12,78]) box(0,y,128,9,'#3cc065');
      for(let i=0;i<9;i++){
        const x=i*43%119,y=26+i%3*17;
        box(x,y,15,5,'#ffb054'); box(x+4,y-4,9,4,white);
      }
      box(60,55,7,7,'#fc4942'); box(58,57,11,2,'#fc4942');
      text('000840',2); break;
    case 'arc':
      bg='#111038';
      for(let y=0;y<4;y++) for(let x=0;x<6;x++){
        if(y===3 && (x===1||x===2)) continue;
        const col=['#f4653a','#f7db40','#43cfb3',white][y], u=x*18+13,v=y*27+29;
        box(u,v,12,16,col); box(u+3,v+4,6,8,bg);
      }
      box(44,158,2,9); box(63,147,2,9);
      box(54,181,20,7,'#f4653a'); box(62,175,4,7,'#f4653a');
      text('01240',7,white,2); break;
    case 'adventure': {
      bg='#1a0709';
      for(let x=0;x<150;x++){
        const mid=Math.round(20+5*Math.sin(x/17)),gap=Math.round(12+4*Math.cos(x/10));
        for(let y=0;y<40;y++){
          const wall=Math.abs(y-mid)>=gap;
          const ship=x>=33 && x<45 && Math.abs(y-21)<(46-x)/3;
          if((wall && ((x+y)%3===0 || Math.abs(y-mid)===gap)) || ship ||
            (y===21 && (x===54||x===61)) || (x%37===12 && y%9===2))
            box(x+.08,y+.12,.84,.76,'#ff3925');
        }
      }
      break;
    }
    case 'pv':
    case 'sv': {
      const mono=key==='sv',brick=mono?'#454e35':'#487ce9',coin=mono?'#253423':'#ffe142';
      bg=mono?'#aab66c':'#100f25';
      text('01    00540',6,coin,1);
      for(let i=0;i<5;i++) {
        const y=25+(h-26)*i/5,x=i%2?7:29;
        box(x,y,w-36,6,brick);
        for(let j=0;j<7;j++) box(x+8+j*(w-48)/7,y-7,3,3,coin);
        box(i%2?w-34:23,y+6,3,19,brick);
      }
      box(62,h-26,10,12,mono?'#253423':'#fb5e5e'); box(65,h-24,4,4,bg);
      break;
    }
    case 'twin':
    case 'pcegt':
    case 'mmcd': {
      const city=key==='twin',race=key==='mmcd';
      const palette=city?['#203469','#566bb0','#fc9a72','#1a2054']:
        race?['#3e2d71','#d3557a','#ffbb77','#642763']:['#006994','#20c1c6','#ffe8a3','#9d4146'];
      for(let i=0;i<3;i++) box(0,46*i,w,54,palette[i]);
      path('M160 89a24 24 0 1 1 48 0a24 24 0 1 1-48 0','#fff69c');
      for(let i=0;i<18;i++){
        let x=i*19,y=70+i*43%57;
        if(city){
          box(x,y,19,150,palette[3]);
          for(let r=y+8;r<200;r+=14) box(x+5,r,5,6,'#ffe179');
        }else path('M'+(x-60)+' 154L'+x+' '+y+'l59 '+(154-y)+'Z',palette[3]);
      }
      box(0,139,w,h-139,city?'#101931':race?'#db765a':'#efad52');
      if(race){
        path('M30 224L182 139H203L307 224Z','#312f52',white,3);
        for(let i=0;i<3;i++) box(188-i*6,148+i*i*12,4+i,6+i*3);
        box(116,173,63,29,'#f94f2e'); box(124,167,47,10,'#192942');
        box(118,186,14,6,'#ffdb68'); box(163,186,14,6,'#ffdb68');
      }else{
        path('M45 73H65L77 63H86L83 73H98L111 82H81L72 92H65L67 82H51Z',white);
        box(42,77,49,3,'#ea473b');
        for(let i=0;i<13;i++) box(i*61%w,152+i*7%54,16,3,palette[3]);
      }
      text('001250',10,white,2,53); break;
    }
    case 'sgfx':
    case 'marty':
    case 'pacs':
    case 'pacn': {
      const chart=key==='marty',violet=key==='pacs',ice=key==='sgfx';
      bg=chart?'#08122c':violet?'#240d3a':ice?'#182a5a':'#073887';
      for(let i=0;i<112;i++) box(i*163%w,i*i*43%h,1+i%3,1+i%2,i%5?'#abbef4':white);
      const u=w*.62,v=h*.38,r=h*.195;
      path('M'+(u-r)+' '+v+'a'+r+' '+r+' 0 1 1 '+(r*2)+' 0a'+r+' '+r+' 0 1 1 '+(-2*r)+' 0',violet?'#fd7961':ice?'#c5f6fd':'#359bc9');
      path('M'+(u-r*.67)+' '+(v+r*.75)+'q'+(r*1.52)+' '+(-r*.36)+' '+(r*1.24)+' '+(-r*1.56)+'q'+r+' '+(r*1.68)+' '+(-r*1.24)+' '+(r*1.56),violet?'#b9325c':'#1c549f');
      if(chart){
        path('M105 295Q180 367 453 208T564 116Q618 204 316 283T105 295','none','#be9c71',3);
        text('PLANETARIUM',41,white,4); text('INCLINATION     23.4',418,'#76dbf3',2);
        for(let i=0;i<5;i++) box(42,128+29*i,74-i*11,5,'#8399c8');
      }else if(ice){
        path('M0 204L48 132L81 186L111 111L177 202L212 161L256 195V224H0Z','#7eace1');
        path('M73 184L111 111L153 169L112 148L95 167L99 148Z',white);
      }else{
        path('M19 140L83 154L41 158L23 168L27 156Z',white);
        box(14,150,20,5,'#ff984c'); text('P1    002750',12,white,2,86);
      }
      break;
    }
    case 'pico':
      bg='#64c7f6';
      path('M0 141Q67 96 165 149T320 123V224H0Z','#80c351');
      path('M0 198Q208 136 320 177V224H0Z','#229652');
      path('M153 125C53 13 267 13 167 125Z','#ed4741',white,2);
      path('M158 125C122 17 200 17 162 125Z','#ffd435');
      box(151,125,2,15); box(167,125,2,15); box(147,139,27,18,'#cc753c');
      text('UP IN THE SKY',10,white,2); break;
    case 'playdia':
      bg='#244392';
      text('1   2   3   4',31,'#fadc41',3);
      path('M27 143L55 87L83 143Z','#13d097'); box(98,93,51,51,'#f57165');
      path('M163 117a30 30 0 1 1 60 0a30 30 0 1 1-60 0','#ffde3d');
      path('M262 86L291 117L262 148L233 117Z','#52bff4');
      path('M112 192L123 169L134 192Z',white); break;
    case 'loopy':
      bg='#fdb1d1';
      box(44,19,168,181); box(51,26,154,166,'#81dbd5');
      for(let i=0;i<8;i++){
        const x=128+38*Math.cos(i*Math.PI/4),y=108+38*Math.sin(i*Math.PI/4);
        path('M'+(x-21)+' '+y+'a21 21 0 1 1 42 0a21 21 0 1 1-42 0',white);
      }
      path('M94 108a34 34 0 1 1 68 0a34 34 0 1 1-68 0','#ffcb28');
      box(113,98,6,9,'#5c3269'); box(137,98,6,9,'#5c3269');
      path('M115 116Q128 134 141 116','none','#5c3269',4);
      text('PRINT',205,'#572a70',1); break;
    case 'gamecom':
      bg='#acb777';
      box(0,0,200,20,'#333b28'); text('NOTEBOOK',6,bg,1);
      for(let i=1;i<=6;i++) box(14,16+i*19,172,1,'#858d5e');
      text('SATURDAY   08:15',42,'#2c361f',1,21,false);
      text('CAMERA',62,'#2c361f',1,21,false);
      text('TICKETS',81,'#2c361f',1,21,false);
      text('TRAIN   09:30',100,'#2c361f',1,21,false);
      box(21,119,5,9,'#252d21'); break;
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
      // Un fotogramma del messaggio multicolore del Videopac.
      [...'SELECT GAME'].forEach((letter,i)=>{
        if(letter!==' ') text(letter,96,['#74faff',white,'#ffa6de','#ddff94'][i%4],1,36+i*8,false);
      });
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
    case 'gblight': case 'dmg': {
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
  if(key==='gblight'){
    bg='#67ceca';
    art=art.replaceAll('#243821','#182c37').replaceAll('#506733','#29535c').replaceAll('#8d9f47','#3da5a2');
  }
  if(['md','snes','dmg','gblight','gg'].includes(key))art='<g shape-rendering="crispEdges">'+art+'</g>';
  const area=internal?'x="0" y="0" width="100" height="100"':
    'x="-235" y="-174" width="470" height="348"';
  return (internal?'':'<rect x="-264" y="-202" width="528" height="404" fill="'+bg+'"/>')+
    '<svg '+area+' viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-label="'+label+'">'+
    '<defs>'+type.defs()+'</defs><rect width="'+w+'" height="'+h+'" fill="'+bg+'"/>'+art+'</svg>';
}
