// Scene ridisegnate. Le cartelle e i comandi sono esempi, indipendenti dal CRT.
import {glyphs} from './next-type.mjs';
import {fixed} from './screen-type.mjs';

const modes={
  pi35:['IRIX 4.0 · Personal IRIS',1280,1024],
  iris:['IRIX 4.0 · Indigo',1280,1024],
  indy:['IRIX 5.1 · Indigo Magic',1024,768],
  teal:['IRIX 4.0.5 · Indigo2',1280,1024],
  impact:['IRIX 5.3 · Indigo Magic',1280,1024]
};
export function unixMode(key) {
  if(!Object.hasOwn(modes,key)) return;
  const [name,w,h]=modes[key];
  return {key,w,h,label:name+' · '+w+' × '+h};
}

export function unixScreen(key){
  const {w,h,label}=unixMode(key);
  const white='#fff',black='#17161a',gray='#b3b0ae',low='#5b5855',hi='#f6f2e9';
  const used=new Set(),fixedType=fixed('narrow');
  const box=(x,y,a,b,c=gray,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" rx="'+r+'" fill="'+c+'"/>';
  const move=(x,y,s,k=1)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+s+'</g>';
  const path=(d,c='none',s='none',z=1)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+z+'"/>';
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  function text(s,x,y,col=black,size=1,center=false) {
    let a=0,body='';
    for(const c of s){
      if(!glyphs[c])throw Error('Glifo Unix '+c);
      if(c!==' '){
        used.add(c);body+='<use href="#uni'+c.charCodeAt(0)+'" x="'+a+'"/>';
      }
      a+=glyphs[c][0];
    }
    return move(center?x-a*size/2:x,y,body,size).replace('<g ','<g fill="'+col+'" ');
  }
  const bevel=(x,y,a,b,f=gray,down=false)=>box(x,y,a,b,black)+box(x+1,y+1,a-2,b-2,down?hi:low)+box(x+1,y+1,a-4,b-4,down?low:hi)+box(x+3,y+3,a-6,b-6,f);
  const files=(list,n,dx=93,dy=78,ink=black)=>list.map((name,i)=>move(35+i%n*dx,17+Math.floor(i/n)*dy,
    path('M0 13L7 9V4L13 1L16 4L32 0V30L0 41Z','#e7e5df',black)+path('M1 15L36 5L31 31L1 41Z','#f4f3f2',low)+path('M2 41L32 31H39L18 41Z',low)+text(name,16,58,ink,1.08,true))).join('');
  const terminal=(list,col=white)=>list.map((s,i)=>fixedType.text(s,16,17+i*20,1.5,col)).join('');
  const pointer=(x,y)=>move(x,y,path('M0 0L2 25L8 19L14 30L19 27L13 17L22 17Z',black,white,1.5));
  let art='';
  function iris(){
    const magic=key==='indy'||key==='impact',compact=w===1024;
    const frame=(x,y,a,b,title,body,bg,active=true)=>move(x,y,bevel(0,0,a,b,active?'#ccc7bf':'#8d8a85')+
      bevel(5,5,a-10,23,active?'#b9b5b3':'#898683')+text(title,a/2,21,black,1.15,true)+
      [5,a-46,a-25].map((p,i)=>bevel(p,5,20,23)+box(p+5,i===2?10:15,10,i===2?11:3,low)).join('')+
      bevel(5,28,a-10,b-33,bg,true)+move(9,32,body));
    const sw=compact?483:605;
    art=box(0,0,w,h,magic?'#477778':key==='teal'?'#3b6b85':'#3e7294');
    const menus=magic?['Toolchest','Desktop','Selected','Find','System','Help']:['Toolchest','System','Tools','Demos','Help'];
    art+=move(8,8,bevel(0,0,131,menus.length*25+8)+menus.map((s,i)=>text(s,12,21+25*i,black,1.13)+(i?path('M111 '+(11+25*i)+'l9 5 -9 5Z',low):box(5,26,121,2,low))).join(''));
    if(magic){
      art+=move(6,h-162,bevel(0,0,259,155)+text('Desk 1      Desk 2     Desk 3',11,23)+many(4,i=>bevel(10+(i%2)*120,28+Math.floor(i/2)*58,116,54,['#6b8f91','#9da3bd','#beb7ac','#84958a'][i],true))+box(25,34,52,36,'#c7c4c0')+box(43,41,57,27,'#6187a8'));
    }
    const dirs=['CDROM','bin','dev','etc','home','lib','root','tmp','usr','var','unix','stand'];
    art+=frame(164,52,sw+8,358,magic?'File Manager - /':'Directory View - /',
      box(0,0,sw-10,26,gray)+text('Selected      Arrange     View                                     Help',10,18)+bevel(5,27,sw-22,27,'#b58684',true)+text('/',16,46)+move(3,62,files(dirs,5,compact?89:109,81)),magic?'#799f9e':'#7497bc',false);
    art+=frame(w-531,84,387,205,'Console',terminal(['IRIX '+modes[key][0].split(' ')[1],'','% uname -s','IRIX','% pwd','/usr/people/guest','%']), '#292748');
    const x0=compact?340:437,y0=compact?322:426,sz=compact?.84:1;
    let gl='';
    // Superficie toroidale in proiezione obliqua, ombreggiata per faccia.
    const pt=(a,b)=>{
      const r=146+64*Math.cos(b),z=64*Math.sin(b),x=r*Math.cos(a),y=r*Math.sin(a);
      return [Math.round(293+x*.96+y*.19),Math.round(202+.52*y-.21*x+z*.84),y*.84-z*.56];
    };
    const mesh=[];
    for(let i=0;i<36;i++) for(let j=0;j<18;j++){
      const a=i*Math.PI/18,b=j*Math.PI/9;
      const q=[pt(a,b),pt(a+Math.PI/18,b),pt(a+Math.PI/18,b+Math.PI/9),pt(a,b+Math.PI/9)];
      const fill='hsl('+Math.round(i*10)+' 80% '+Math.round(47+25*Math.cos(b+1.6))+'%)';
      mesh.push([q.reduce((n,p)=>n+p[2],0),path('M'+q.map(p=>p.slice(0,2).join(' ')).join('L')+'Z',fill,'#211934',.95)]);
    }
    gl+=mesh.sort((a,b)=>a[0]-b[0]).map(e=>e[1]).join('');
    art+=move(x0,y0,frame(0,0,600,446,'IRIS GL',gl,'#141225'),sz);
    art+=frame(55,magic?h-365:h-298,307,187,'System Manager',text('Silicon Graphics',24,42,'#424260',2)+text(modes[key][0].split(' · ')[0],26,74,black,1.4)+bevel(181,107,86,28)+text('OK',216,126),gray);
    ['Home','System','CDROM','Icon Catalog','Console','Dumpster'].forEach((s,i)=>{
      art+=move(w-111,24+i*90,bevel(19,3,44,37,'#cbc7c0')+box(24,7,33,23,i===2?'#9fa0a4':'#405994')+box(17,41,49,6,'#a8a39c')+text(s,42,65,white,1.1,true));
    });
    art+=pointer(x0-17,y0+61);
  }
  iris();
  const defs=[...used].map(c=>'<path id="uni'+c.charCodeAt(0)+'" d="'+glyphs[c][1]+'"/>').join('')+fixedType.defs();
  return '<svg x="-261" y="-193" width="522" height="386" preserveAspectRatio="none" viewBox="0 0 '+w+' '+h+'" aria-label="'+label+'"><defs>'+defs+'</defs>'+art+'</svg>';
}
