import { lisaDesktop } from './lisa.mjs';
import { finder } from './finder.mjs';
import { jaguar } from './aqua.mjs';
import { macType } from './mac-type.mjs';

const ink = '#000', paper = '#fff';
const box = (x,y,w,h,fill,stroke='none',r=0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const path = (d,fill=ink,stroke='none') => `<path d="${d}" fill="${fill}" stroke="${stroke}"/>`;
const group = (x,y,body) => `<g transform="translate(${x} ${y})">${body}</g>`;
const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');

export function desktop({w,h,mono,scene,version,system,document: title}) {
  if (scene.startsWith('lisa')) return lisaDesktop(scene);
  if (version.startsWith('10.')) {
    const scene = finder[version.slice(0,4)+'-'+w+'x'+h] || jaguar[w+'x'+h];
    if (!scene) throw new Error('Scena Aqua mancante per '+w+' × '+h);
    return scene;
  }
  const {text,measure,defs} = macType();
  const modern = parseFloat(version)>=7, platinum = parseFloat(version)>=8;
  const early = parseFloat(version)<4;
  const seed = [...title].reduce((a,c)=>a+c.charCodeAt(0),0);
  const gray = 'url(#os-gray)', dark = mono ? ink : '#596078';
  const face = mono ? paper : '#dcdde4', folder = mono || !modern ? paper : '#93cced';
  const accent = mono ? ink : '#3449a2';
  const palette = ['#52aa33','#ffe13b','#ff912e','#dc2941','#9847a5','#3499e5'];
  const volume = early || title==='Work Disk' ? 'System Disk' : 'Macintosh HD';
  const background = mono || early ? gray : platinum ? '#9999cc' : modern ? '#aaaaaa' : 'url(#os-blue)';

  function icon(type,x,y,label) {
    let a;
    if (type==='folder') {
      a = path('M0 5H11L14 8H31V28H0Z',folder,ink)+box(1,9,29,2,paper)+box(2,27,28,1,dark);
    } else if (type==='trash') {
      a = box(6,7,20,23,face,ink)+box(4,4,24,3,paper,ink)+box(12,1,8,3,face,ink)
        +repeat(4,i=>box(10+i*4,10,1,17,ink));
    } else if (type==='disk' && !early && title!=='Work Disk') {
      a = path('M0 19L5 6H26L31 19V26H0Z',face,ink)+box(0,19,31,7,paper,ink)
        +box(4,21,15,2,ink)+box(25,21,3,2,mono?ink:'#00a239');
    } else if (type==='disk') {
      a = box(1,1,29,29,paper,ink)+box(7,1,17,10,gray,ink)+box(17,2,4,8,ink)+box(5,15,21,15,face,ink)+box(8,19,15,1,ink);
    } else {
      a = path('M5 0H20L27 7V31H5Z',paper,ink)+path('M20 0V7H27','none',ink)
        +repeat(4,i=>box(9,11+4*i,i===3?9:14,1,dark));
    }
    if(platinum && type==='folder') a=path('M1 3L12 5L15 9L30 12V31L1 26Z','#7475a3',ink)
      +path('M3 8L28 12L25 22L2 17Z',paper,ink)+path('M1 10L27 14L30 31L3 26Z','#a7acdc',ink)
      +path('M3 12L26 15L28 28','none',paper);
    const tw=measure(label,1.23);
    return group(x-16,y,a+box(13-tw/2,34,tw+6,13,paper)+text(label,16,37,1.23,ink,true));
  }

  function frame(x,y,width,height,name,body,scroll=false,active=true) {
    const tw=measure(name);
    let a=box(2,2,width,height,ink)+box(0,0,width,height,paper,ink);
    a+=box(0,0,width,19,platinum?'#c9cad0':paper,ink);
    a+=repeat(6,i=>box(2,4+i*2,width-4,1,platinum?'#828282':ink));
    if(platinum) a+=repeat(6,i=>box(2,5+i*2,width-4,1,paper))+box(2,20,width-4,2,'#777');
    a+=box(width/2-tw/2-5,2,tw+10,15,platinum?'#c9cad0':paper)+text(name,width/2,5,1.44,ink,true);
    if(!active) a=box(0,0,width,height,paper,ink)+box(0,0,width,19,platinum?face:paper,ink)
      +text(name,width/2,5,1.44,mono?ink:'#666',true);
    for(const pos of !active?[]:modern?[8,width-19]:[8]) {
      a+=box(pos-2,2,15,15,paper)+box(pos,4,11,11,platinum?face:paper,ink);
      if(pos!==8) a+=box(pos,4,6,6,paper,ink);
    }
    if(scroll) {
      a+=box(width-15,19,15,height-19,modern?face:gray,ink)+box(0,height-15,width,15,modern?face:gray,ink);
      for(const [u,v,d] of [[width-15,19,'M3 10L7 4L12 10Z'],[width-15,height-30,'M3 5L7 11L12 5Z'],
        [0,height-15,'M10 3L4 7L10 12Z'],[width-30,height-15,'M5 3L11 7L5 12Z']])
        a+=group(u,v,box(0,0,15,15,paper,ink)+path(d));
      a+=box(width-15,35,15,16,paper,ink)+box(16,height-15,16,15,paper,ink)+box(width-15,height-15,15,15,paper,ink)+box(width-12,height-12,7,7,paper,ink);
    }
    return group(x,y,a+body);
  }

  function files(x,y,width,height,name,active=true) {
    const names = name==='Applications' ? [platinum?'SimpleText':'TeachText','QuickTime','Utilities',platinum?'Graphing':'Drawing','Read Me','Apple Extras'] :
      name==='Utilities' ? ['Disk First Aid','Key Caps','Fonts','Clock','Disk Copy','Scrapbook'] :
      name==='School' || name==='Library' || name==='Projects' ? ['Drawings','Stories','Lessons','Science','Journal','Reports'] :
      name==='Control Panels' ? ['Mouse','Sound','Monitors','Keyboard','General','Startup Disk'] :
      name==='System Folder' ? ['System','Finder','Fonts','Extensions','Preferences','Control Panels'] :
      early ? ['System Folder','MacWrite','MacPaint','Documents','Read Me','Utilities'] :
      ['System Folder','Applications','Documents','Work','Read Me','Utilities'];
    const cols = width>360 ? 3 : 2;
    const rows = Math.min(3,Math.floor((height-58)/62));
    const free = volume==='System Disk' ? '83K available' : platinum ? '1.8 GB available' : modern ? '32 MB available' : '12 MB available';
    names.push('Pictures','Samples','Help');
    let a = text(cols*rows+' items',12,25,1.2)+text(free,width-28-measure(free,1.2),25,1.2)
      +box(0,40,width-15,1,ink)+box(0,42,width-15,1,ink);
    a+=repeat(cols*rows,i=>icon(i===4 || name==='Control Panels' || (name==='Applications' && i<2)?'file':'folder',
      Math.round((i%cols+.5)*(width-16)/cols),53+Math.floor(i/cols)*Math.min(83,Math.floor((height-62)/rows)),names[i]));
    return frame(x,y,width,height,name,a,true,active);
  }

  // Paesaggio originale a tinte piatte con retino per gli schermi a un bit.
  function landscape(x,y,width,height) {
    const sky=mono?paper:['#67bafa','#f49e86','#9edafa','#6087d1'][seed%4];
    const sun=75+seed%235;
    let a=box(0,0,400,200,sky)+`<circle cx="${sun}" cy="60" r="31" fill="${mono?paper:'#ffda58'}" stroke="${mono?ink:'none'}"/>`;
    a+=path('M0 144L60 79L94 111L177 26L231 96L288 46L358 117L400 77V200H0Z',mono?gray:'#586098',ink)
      +path('M119 86L177 26L213 73L184 58L172 78L164 63Z M253 77L288 46L323 82L286 65L281 73Z',paper,mono?ink:'none')
      +path('M0 103Q70 108 163 145Q246 134 400 101V200H0Z',mono?ink:'#227567')
      +path('M81 200L210 173L158 150L275 134L209 151L272 175L213 200Z',mono?paper:'#7de2ed');
    for(const i of [26,47,62,317,350,375]) {
      const t=42+(seed+i)%63;
      a+=group(i,179-t,path(`M0 0L-18 ${t*.55}H-10L-24 ${t}H24L10 ${t*.55}H18Z`,mono?ink:'#133d50')+box(-3,t,6,14,mono?ink:'#633833'));
    }
    if (['Pacific','Home Movies','Television','Movie Capture','First Light'].includes(title)) {
      a=box(0,0,400,200,sky)+`<circle cx="${sun}" cy="65" r="36" fill="#ffdb6c"/>`
        +path('M0 110L40 72L101 110L142 84L197 108L272 62L331 95L400 46V130H0Z','#72538d')
        +box(0,110,400,90,'#167da1')
        +repeat(38,i=>box((i*69+seed)%359,114+(i*17)%84,12+i%26,2,i%3?'#49adca':'#f9d692'));
      for (const [u,v,k] of [[115,156,1],[289,138,.65]]) {
        a+=`<g transform="translate(${u} ${v}) scale(${k})">`
          +path('M-54 0H44L27 15H-40Z','#322957')+box(-2,-95,3,95,ink)
          +path('M-5 -92V-6H-52Z',paper)+path('M4 -75L43 -6H4Z','#f24435')+'</g>';
      }
    }
    return `<g transform="translate(${x} ${y}) scale(${width/400} ${height/200})">${a}</g>`;
  }

  let patterns='';
  const paint=scene==='paint', writer=['write','spread'].includes(scene);
  let ui=box(0,0,w,h,background)+box(0,0,w,20,platinum?face:paper,ink);
  if(platinum) ui+=box(0,1,w,1,paper)+box(0,18,w,2,'#777');
  const apple='M7 4Q10 0 12 0Q12 4 7 4M7 5Q-1 1 0 9Q1 15 5 15L7 14L10 15Q13 15 14 11Q10 8 14 6Q12 3 7 5Z';
  ui+=group(13,2,mono || early ? path(apple) : `<g clip-path="url(#os-apple)">${palette.map((c,i)=>box(0,i?3+i*2:0,15,i?2:5,c)).join('')}</g>`);
  let mx=42;
  for(const name of platinum ? ['File','Edit','View','Special','Help'] : paint ? ['File','Edit','Goodies','Font','FontSize','Style'] : writer ?
    ['File','Edit','Search','Format','Font','Style'] : ['File','Edit','View',modern?'Label':'Special',...(modern?['Special']:[])]) {
    ui+=text(name,mx,5,1.56); mx+=Math.round(measure(name))+17;
  }
  if(parseFloat(version)>=7.5) ui+=text('10:42 AM',w-105,5,1.32);
  if(modern) ui+=box(w-24,3,15,14,folder,ink)+path(`M${w-21} 12q4 5 9 0`,'none',ink)+box(w-21,6,1,3,ink)+box(w-13,6,1,3,ink);
  if(modern && !platinum) ui+=group(w-39,4,box(0,0,12,11,paper,ink,3)+text('?',4,2,1.2));
  if(!paint && !writer) ui+=icon('disk',w-49,31,volume)+icon('trash',w-49,h-57,'Trash');
  const ww=Math.round(w*.62), wh=Math.min(300,Math.round(h*.58));
  const fx=Math.round(w*.07), fy=Math.round(h*.14);
  let cx=fx+ww-36,cy=fy+wh-36;
  if(scene==='finder') {
    ui+=files(fx-10,fy-12,ww,wh,volume,false)+files(fx+Math.round(w*.14),fy+Math.round(h*.19),ww,wh,title);
  } else if(paint || scene==='movie') {
    const pw=Math.round(w*(paint?.77:.63)), ph=Math.round(h*(paint?.72:.64));
    if(paint) {
      const icons=[
        'M9 17C0 21 5 4 14 4C24 4 20 17 10 14L6 21',
        'M4 4H20V20H4Z',
        'M4 18L17 5L20 8L7 21H4Z M14 8L17 11',
        'M5 18Q10 19 10 12L19 3L21 6L12 15Q12 21 4 20Z',
        'M7 12L13 6L20 13L13 20ZM7 12V5L12 9M6 17L4 20H8Z',
        'M4 19L10 4H13L19 19M7 13H16M3 19H9M14 19H21',
        'M4 14L13 5L20 11L11 20H9ZM9 10L16 16',
        'M5 13V9L8 13V5H10V10H11V3H13V10H14V5H16V11H17V7H19V15L15 20H9Z',
        'M4 20L20 4','M5 18Q14 2 17 7T4 13Q18 19 19 12',
        'M4 6H20V18H4Z','M4 6H20V18H4Z',
        'M7 6H17Q20 6 20 9V15Q20 18 17 18H7Q4 18 4 15V9Q4 6 7 6Z',
        'M7 6H17Q20 6 20 9V15Q20 18 17 18H7Q4 18 4 15V9Q4 6 7 6Z',
        'M4 12A8 7 0 1 0 20 12A8 7 0 1 0 4 12Z','M4 12A8 7 0 1 0 20 12A8 7 0 1 0 4 12Z',
        'M4 11L14 4L20 14L13 19L6 18Z','M4 11L14 4L20 14L13 19L6 18Z'
      ];
      let tools=repeat(icons.length,i=>{
        const active=i===2;
        return group(i%2*24,Math.floor(i/2)*24,box(0,0,24,24,active?ink:paper,ink)
          +path(icons[i],active?paper:i>10&&i%2?ink:'none',active?paper:ink));
      });
      tools+=box(0,216,48,66,paper,ink)+repeat(5,i=>box(8,223+i*11,32,i+1,ink));
      const swatches=Array.from({length:36},(_,i)=>{
        if(!mono) return palette[i%6];
        if(!i) return paper;
        if(i===1) return ink;
        let dots='';
        for(let v=0;v<8;v++) for(let u=0;u<8;u++){
          const set=[u,v,u+v,u-v,u^v,u*v,u|v,u&v,u*u+v*v][i%9];
          if((set&7)<1+2*Math.floor(i/9)) dots+='M'+u+' '+v+'h1v1h-1Z';
        }
        patterns+='<pattern id="swatch-'+i+'" width="8" height="8" patternUnits="userSpaceOnUse">'+box(0,0,8,8,paper)+path(dots)+'</pattern>';
        return 'url(#swatch-'+i+')';
      });
      const stride=Math.floor((w-93)/18);
      ui+=group(9,34,tools)+box(73,h-46,stride*18+2,35,paper,ink)
        +repeat(36,i=>box(74+(i%18)*stride,h-45+Math.floor(i/18)*16,stride,16,swatches[i],ink));
    } else ui+=files(fx,fy,ww,wh,volume);
    const x=paint?Math.round(w*.145):Math.round(w*.19),y=paint?35:Math.round(h*.23);
    let a=landscape(3,22,pw-6,ph-(paint?25:47));
    if(!paint) a+=box(3,ph-25,pw-6,22,face,ink)+path(`M11 ${ph-21}l12 7-12 7Z`)+box(33,ph-17,pw-44,6,dark)+box(65,ph-22,9,16,paper,ink);
    ui+=frame(x,y,pw,ph,title,a);
    cx=x+pw-54;cy=y+48;
  } else if(writer) {
    const spread=scene==='spread',portrait=h>w;
    const pw=Math.round(w*(spread?.42:.76)),ph=Math.round(h*.8);
    const page=(name,i)=>{
      let a=box(0,20,pw-16,18,face,ink)+repeat(Math.floor((pw-26)/8),j=>box(8+j*8,22,1,j%5?4:9,ink));
      a+=text(name,22,53,portrait||spread?3:2)+box(22,portrait||spread?83:74,pw-66,2,ink);
      const picture=portrait||spread;
      if(picture)a+=landscape(24,102,pw-68,192);
      const lines=['Dear Macintosh,','The first proofs are ready.','Meet me at the studio on Friday.','Bring the sketches and the new disk.','','See you soon!'];
      if(!picture) a+=lines.map((l,j)=>text(l,24,92+j*19,1.44)).join('')+box(124,185,1,16,ink);
      else for(let j=0;j<2;j++) {
        const col=Math.floor((pw-82)/2);
        a+=repeat(23,k=>box(24+j*(col+14),316+k*14,k%6===5?col*.6:col-(k+i)%4*6,5,k%6===0?ink:gray));
      }
      return frame(Math.round(w*(spread?(i?.52:.05):.12)),Math.round(h*.12),pw,ph,name,a,true);
    };
    ui+=page(title,0)+(spread?page('Index',1):'');
  } else {
    ui+=files(fx,fy,ww,wh,scene==='notes'?title:volume);
    const x=Math.round(w*.28),y=Math.round(h*.29),width=Math.round(w*.53),height=Math.round(h*.55);
    if(scene==='calc') {
      let a=box(1,20,148,182,face)+box(10,30,130,26,paper,ink)+text(String(1000+seed),82,36,1.8);
      [...'789/456*123-0.=+'].forEach((key,i)=>{a+=group(9+34*(i%4),65+33*Math.floor(i/4),box(1,1,28,27,ink)+box(0,0,28,27,paper,ink,3)+text(key,14,7,1.55,ink,true))});
      cx=w-170;cy=y+127;
      ui+=frame(w-258,y,150,203,'Calculator',a);
    } else if(scene==='notes') {
      ['#f9eb83','#a5e1fb','#ffb9cf'].forEach((c,i)=>{
        const note=box(1,1,201,113,ink)+box(0,0,201,113,c,ink)+box(0,0,201,13,c,ink)+box(3,3,7,7,c,ink)
          +text([title,'Call the studio','To do'][i],12,26,1.8)+text(['New ideas','Thursday 10:00','1. Print photos'][i],12,55,1.5)+text(i===2?'2. Back up files':'',12,76,1.5);
        ui+=group(x+i*51,y+i*60,note);
      });
    } else if(scene==='chart') {
      let a=text(title,22,35,1.8)+box(23,64,2,height-95,ink)+box(23,height-32,width-46,2,ink);
      a+=repeat(6,i=>{
        const bar=Math.floor((width-63)/6),size=Math.round((height-110)*(.45+.45*Math.sin(seed+2*i)));
        return box(34+bar*i,height-33-size,bar-10,size,palette[i],ink)+text(['Jan','Feb','Mar','Apr','May','Jun'][i],29+bar*(i+.5),height-24,1.25,ink,true);
      });
      ui+=frame(x,y,width,height,'Chart',a);
    } else {
      const mid=Math.round(height/2);
      let a=box(10,32,width-20,height-88,'#182042',ink);
      a+=repeat(width-30,i=>{
        const size=Math.round((height-105)*.42*Math.abs(Math.sin(seed+i*.09)*Math.cos(i*.47)));
        return box(i+15,mid-12-size,1,2*size+1,'#58e2ab');
      });
      a+=box(12,height-44,40,31,face,ink,3)+path(`M26 ${height-37}l14 8-14 8Z`)+box(60,height-44,40,31,face,ink,3)
        +`<circle cx="80" cy="${height-29}" r="8" fill="#ca3636"/>`+text('00:12:04',116,height-35,1.65);
      ui+=frame(x,y,width,height,title,a);
    }
  }
  ui+=group(cx,cy,path('M0 0V17L4 13L7 20L10 18L7 12H13Z',ink,paper));
  const blue=background==='url(#os-blue)'?'<pattern id="os-blue" width="2" height="2" patternUnits="userSpaceOnUse"><path fill="#3399cc" d="M0 0H2V2H0Z"/><path fill="#006699" d="M0 0H1V1H0ZM1 1H2V2H1Z"/></pattern>':'';
  return `<defs>${defs()}${blue}${patterns}<pattern id="os-gray" width="2" height="2" patternUnits="userSpaceOnUse"><path fill="${paper}" d="M0 0H2V2H0Z"/><path fill="${ink}" d="M0 0H1V1H0ZM1 1H2V2H1Z"/></pattern><clipPath id="os-apple">${path(apple)}</clipPath></defs>
<g id="scrivania" shape-rendering="crispEdges">${ui}</g>`;
}
