// Scene ridisegnate. Le cartelle e i comandi sono esempi, indipendenti dal CRT.
import {glyphs} from './next-type.mjs';
import {fixed} from './screen-type.mjs';

const modes={
  sun3:['SunOS 3.4 · SunView',1152,900],
  ss1:['SunOS 4.0.3 · OpenWindows',1152,900],
  ipc:['SunOS 4.1.1 · OpenWindows',1152,900],
  ss10:['SunOS 4.1.3 · OpenWindows',1152,900],
  ss20:['Solaris 2.3 · OpenWindows',1152,900],
  sun26:['Solaris 2.6 · CDE',1152,900],
  irix64:['IRIX 6.4 · Indigo Magic',1280,1024],
  irix65:['IRIX 6.5 · Indigo Magic',1280,1024],
  ultra:['Solaris 2.5 · CDE',1152,900],
  pi35:['IRIX 4.0 · Personal IRIS',1280,1024],
  iris:['IRIX 4.0 · Indigo',1280,1024],
  indy:['IRIX 5.1 · Indigo Magic',1024,768],
  teal:['IRIX 4.0.5 · Indigo2',1280,1024],
  o2:['IRIX 6.3 · Indigo Magic',1280,1024],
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
    const magic=key==='indy'||key==='impact'||key==='o2'||key==='irix64'||key==='irix65',compact=w===1024;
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
  function sun(){
    const mono=key==='sun3',cde=(key==='ultra'||key==='sun26');
    const bg=mono?'#fff':cde?'#b4b6c8':'#3e9fbb';
    const titlebar=cde?'#9695af':mono?white:'#c5c5c5';
    const panel=(x,y,a,b,title,body,hot=false)=>{
      let head=mono?box(2,2,a-4,b-4,white):bevel(0,0,a,b,hot&&cde?'#bb7b8f':titlebar);
      const inset=mono?2:cde?6:3;
      head+=text(title,a/2,21,black,1.3,true);
      if(!mono) head+=cde?bevel(6,5,21,20)+bevel(a-47,5,20,20)+bevel(a-27,5,20,20):path('M12 9H31L21 19Z',white,low);
      return move(x,y,box(0,0,a,b,black)+head+box(inset,28,a-2*inset,b-29-inset,black)+
        box(inset+1,29,a-2*inset-2,b-31-inset,hot&&cde?'#fff8df':white)+move(12,34,body));
    };
    const tools=(a,buttons)=>box(-8,-5,a-8,43,titlebar)+buttons.map((s,i)=>move(9+104*i,2,
      box(0,0,95,28,low,13)+box(1,1,92,25,white,13)+box(3,3,88,22,mono?white:titlebar,11)+text(s,42,18,black,1.1,true))).join('');
    const clock=move(0,0,box(0,0,82,82,low,41)+box(2,2,78,78,white,39)+
      many(12,i=>box(39+35*Math.cos(i*Math.PI/6),39+35*Math.sin(i*Math.PI/6),3,3,black))+
      path('M17 29L41 41L67 22','none',black,3));
    const version={sun3:'3.4',ss1:'4.0.3',ipc:'4.1.1',ss10:'4.1.3',ss20:'5.3',ultra:'5.5',sun26:'5.6'}[key];
    const session=['SunOS Release '+version,'','% hostname',key,'% pwd','/home/guest','% ls','bin      demos      docs      src','%'];
    if(mono){
      art='<defs><pattern id="sun-weave" width="4" height="4" patternUnits="userSpaceOnUse">'+box(0,0,4,4,white)+box(0,0,2,2,black)+box(2,2,2,2,black)+'</pattern></defs>'+box(0,0,w,h,'#aaa')+box(0,0,w,h,'url(#sun-weave)');
      art+=panel(13,9,741,94,'Console',terminal(['Sun Workstation   SunOS '+version+'   /dev/console'],black))+move(788,11,clock);
      art+=panel(15,130,608,452,'Shell Tool',terminal(session,black));
      art+=panel(310,411,736,401,'Text Editor - /home/guest/README',tools(735,['File','View','Edit','Find','Extras'])+move(0,65,terminal(['SunView','Window system for Sun Workstations','','Tools','  shelltool   textedit   clock'],black)));
      art+=move(71,352,box(4,4,171,234,black)+box(0,0,171,234,black)+box(2,2,167,230,white)+many(8,i=>text(['SunView','Shell Tool','Command Tool','Text Editor','Clock','Tools','Utilities','Exit'][i],14,24+i*28,black,1.4)));
    }else{
      art=box(0,0,w,h,bg);
      const labels=['bin','demos','docs','lib','mail','src'];
      const folders=labels.map((s,i)=>move(34+95*i,77,box(0,0,16,7,low)+box(0,4,45,33,low)+box(1,5,43,30,i%3===2?'#eeccce':'#ece5ae')+text(s,22,55,black,1.15,true))).join('');
      art+=panel(7,8,701,186,cde?'Console':'Command Tool',terminal(session.slice(0,5),black));
      art+=panel(8,216,686,327,'File Manager - /home/guest',tools(686,['File','View','Edit','Goto','Workspace'])+folders+path('M2 189H662','none',low)+move(30,197,text('6 folders',0,20)));
      art+=panel(331,407,772,341,cde?'Terminal':'Shell Tool',terminal(session,black),true);
      art+=move(1008,37,clock);
      if(cde)art+=move(115,775,bevel(0,0,925,108,titlebar)+many(12,i=>move(10+i*76,15,bevel(0,0,70,78,'#a6a6b6')+(i===0?move(5,9,clock,.7):bevel(10,17,50,45,['#ebe8d8','#637e8f','#989597','#5c78b4'][i%4])+box(17,24,34,17,white)+box(17,44,34,4,low)))));
      else{
        const list=['Workspace','Programs','Utilities','Properties','Help','Exit'];
        art+=move(761,116,box(5,5,194,214,low)+bevel(0,0,194,214,titlebar)+many(list.length,i=>text(list[i],22,28+i*33,black,1.32))+box(9,37,176,2,low)+path('M161 52l9 5 -9 5ZM161 85l9 5 -9 5Z',black));
        art+=move(11,791,files(['Mail Tool','Text Editor','Calendar','Wastebasket'],4,133,77,white));
      }
    }
    art+=pointer(mono?133:877,mono?455:181);
  }
  if(key==='sun3'||key==='ss1'||key==='ss10'||key==='ss20'||key==='ipc'||(key==='ultra'||key==='sun26')) sun();
  else iris();
  const defs=[...used].map(c=>'<path id="uni'+c.charCodeAt(0)+'" d="'+glyphs[c][1]+'"/>').join('')+fixedType.defs();
  return '<svg x="-240" y="-174" width="480" height="348" preserveAspectRatio="none" viewBox="0 0 '+w+' '+h+'" aria-label="'+label+'"><defs>'+defs+'</defs>'+art+'</svg>';
}
