import {nextLogo} from './next-logo.mjs';
import {glyphs} from './next-type.mjs';

// La versione dipende dalla configurazione, la scala dal tubo.
export function nextMode(id,key) {
  const version=key.slice(2).split('').join('.');
  const color=id.endsWith('Color');
  return {version,color,w:1120,h:832,label:'NeXTSTEP '+version+' · Workspace · 1120 × 832 · '+(color?'4096 colori':'4 grigi')};
}

export function nextScreen(id,key) {
  const {version,color,label}=nextMode(id,key);
  const early=version==='1.0', late=version==='3.0';
  const black='#000',white='#fff',gray='#aaa',dim='#555';
  const sky=color?'#69a':dim, folder=color?'#b87':white;
  const rect=(x,y,w,h,c=gray)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const path=(d,c=black,s='none')=>`<path d="${d}" fill="${c}" stroke="${s}"/>`;
  const group=(x,y,b,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${b}</g>`;
  const used=new Set();
  function text(str,x,y,fill=black,scale=1,center=false,bold=false) {
    let a='',w=0;
    for(const c of str) {
      if(c!==' ') {
        const name='nx'+c.charCodeAt(0);
        used.add(c);
        a+=`<use href="#${name}" x="${w}"/>`;
      }
      w+=glyphs[c][0]+Number(bold);
    }
    return `<g transform="translate(${center?x-w*scale/2:x} ${y}) scale(${scale})" fill="${fill}"${bold?' stroke="'+fill+'" stroke-width=".65"':''}>${a}</g>`;
  }
  const bevel=(x,y,w,h,f=gray)=>rect(x,y,w,h,black)+rect(x,y,w-1,h-1,dim)+rect(x,y,w-3,h-3,white)+rect(x+2,y+2,w-5,h-5,f);
  const logo=(x,y,z)=>nextLogo(x,y,z,color?'color':'mono').replaceAll('#070708',black).replaceAll('#101014',black).replaceAll('#48484c',dim);
  const book=(x,y,c)=>group(x,y,path('M0 38V4L5 0H11V35L6 38Z',c,black)+rect(2,8,7,3,white)+rect(2,29,7,2,black));
  const mail=path('M6 22L30 5L54 22V47H6Z',white,black)+path('M6 22H54L30 36Z',gray,black)+rect(13,36,17,2,dim)+rect(39,26,10,7,sky);
  const clock=rect(5,5,50,48,dim)+rect(12,21,36,34,white)+text('10.30',30,17,white,1,true)+text(early?'19':'22',30,47,black,2,true);
  const books=book(5,13,sky)+book(17,11,white)+book(29,14,color?'#c43':dim)+group(39,2,book(0,9,folder),-9)+rect(3,53,53,3,black);
  const pen=rect(5,6,50,45,dim)+path('M6 51L19 29L46 6L53 11L31 39Z',white,black)+path('M6 51L19 29L25 39Z')+path('M9 29L25 18L40 42L24 48Z',sky,black);
  const printer=path('M10 19L37 5L55 17V33L28 46L7 35Z',dim,black)+path('M10 19L37 5L55 17L28 31Z',white,black)+path('M11 45L33 32L43 49L20 55Z',white,black);
  const recycle=[0,120,240].map(a=>group(31,32,path('M-25 -5L-14 -24H3L10 -13L15 -16L13 -1L-2 -4L3 -8L-6 -22L-16 0Z',color?'#5b5':white,black),a)).join('');
  const wreath=[-1,1].map(side=>Array.from({length:11},(_,i)=>
    group(31,30,path('M0 26Q-7 22 -6 17Q0 17 0 26Z',i%2?white:dim,black),side*(10+14*i))).join('')).join('');
  const webster=wreath+text('W',31,37,black,1.8,true,true);
  const papers=path('M6 4L51 11L43 54L1 47Z',white,black)+path('M15 10L58 5L54 50L13 57Z',white,black)+
    path('M17 33L33 28L35 13L39 27L53 30L39 34L34 50L31 35Z',sky,black);
  const tools=group(31,31,rect(-3,-25,7,50,dim)+rect(-13,-23,27,9,white)+rect(-2,-24,2,47,white),-45)+
    group(31,31,rect(-2,-26,4,50,black)+bevel(-5,0,12,26),45);
  const prefs=bevel(4,4,54,54)+group(31,31,rect(-23,-2,46,5,black)+rect(-10,-5,24,10,white),-45)+
    [15,45].map(n=>group(n,n,'<circle r="6" fill="#555"/>'+path('M-3 3L3 -3','none',white))).join('');
  const apps=late?[logo(31,30,57),clock,mail,books,pen]:early?[logo(31,30,57),printer,clock,mail,pen,webster,books,papers,prefs,tools]:[logo(31,30,57),clock,mail,webster,books,pen];
  const tile=(y,b)=>group(1056,y,bevel(0,0,64,64)+b);
  let body=rect(0,0,1120,832,color?'#556':dim)+apps.map((b,i)=>tile(i*64,b)).join('')+
    tile(768,early?'<circle cx="31" cy="31" r="26" fill="#555"/><circle cx="31" cy="31" r="21"/>':recycle);
  const menu=early?['Info...','Window','Edit','Files','View','Optical','Utilities','Hide','Log Out']:['Info','File','Edit','Disk','View','Tools','Windows','Services','Hide','Log Out'];
  body+=rect(0,0,94,22,black)+text('Workspace',4,15,white,1,false,true)+menu.map((s,i)=>bevel(0,22+i*22,94,22)+text(s,5,37+i*22)+(i<menu.length-2?group(80,29+i*22,path('M0 0L6 4L0 8Z',white,dim)):'')).join('');
  const frame=(title,w,h,active)=>rect(-1,-1,w+2,h+2,black)+bevel(0,0,w,h)+rect(1,1,w-2,21,active?black:gray)+text(title,w/2,16,active?white:black,1,true,true)+bevel(w-19,4,16,16)+group(w-16,6,path('M0 0L10 10M0 10L10 0','none',black));
  function icon(x,y,i,name) {
    const art=[rect(0,1,39,30,black)+rect(5,5,29,21,dim)+rect(14,31,11,7,black)+rect(1,37,37,5,black),
      path('M1 18L21 0L40 18V41H2Z',white,black)+path('M-2 18L21 -4L44 18L40 21L21 3L1 21Z')+rect(14,23,12,18,dim)+rect(31,1,5,10,black),
      path('M0 12L17 2L22 5L37 0V27L1 43Z',folder,black)+path('M1 43L5 18L41 4L37 28Z',folder,black)+rect(10,18,8,13,dim)];
    return group(x,y,art[i]+text(name,20,57,black,1,true));
  }
  const w=early?534:604, h=early?294:440;
  let viewer=frame(early?'Directory Browser':'File Viewer',w,h,!late)+bevel(4,4,16,16)+rect(8,8,6,6,dim);
  const cols=[['me','Net','NextAdmin','NextApps','NextDeveloper','NextLibrary'],['Apps','Library','Mailboxes'],['README.wn'],[]];
  if(early) {
    viewer+=bevel(426,106,94,96)+icon(452,132,2,'')+rect(426,206,94,31,white)+text('Apps',473,220,black,1,true);
    cols[1].splice(1,1);
  } else {
    viewer+=icon(36,33,1,'me')+icon(134,33,2,'NextApps')+icon(230,33,2,'Demos')+
      rect(9,108,586,2,dim)+rect(9,110,586,2,white)+icon(56,120,0,'')+path('M133 132L140 137L133 142Z',white,dim)+rect(198,115,66,67,white)+icon(211,120,1,'me')+bevel(6,186,592,16);
  }
  if(late) viewer+=icon(80,230,2,'Apps')+icon(216,230,2,'Library')+icon(350,230,2,'Mailboxes');
  else cols.slice(0,early?3:4).forEach((list,i)=>{
    const x=early?24+i*134:10+i*147,y=early?48:216;
    viewer+=bevel(x-2,y-2,135,212,dim)+rect(x+1,y+1,129,206);
    if(early) viewer+=rect(x,26,131,19,dim)+text(['/','me','Apps'][i],x+65,40,white,1,true,true)+bevel(x,260,65,21)+bevel(x+65,260,66,21)+group(x,265,path('M25 0H36L31 10ZM90 10H101L95 0Z',dim));
    list.forEach((s,j)=>{
      const row=y+2+15*j;
      if(j===0 && (i===0||early&&i===1)) viewer+=rect(x+2,row,127,15,white);
      viewer+=text(s,x+5,row+12)+(i<2?group(x+119,row+4,path('M0 0L6 4L0 8Z',white,dim)):'');
    });
  });
  body+=group(early?292:late?160:296,early?324:late?18:255,viewer);
  if(!early) {
    const info=frame('Info',444,205,false)+bevel(12,34,66,66,white)+logo(44,66,53)+text('Workspace Manager',104,68,black,2)+text('NeXT Computer Inc.',106,91)+
      bevel(10,113,424,75)+text('System Release '+version,19,135)+text('Processor  68040',316,135)+text('Display PostScript',19,160);
    body+=late?group(440,318,frame('Info',380,258,true)+logo(69,83,70)+
      text('Workspace',225,78,black,3.8,true)+text('Manager',225,117,black,3.8,true)+
      text('NeXT Computer Inc.',190,146,black,1,true)+bevel(10,166,360,68)+
      text('System Release '+version,19,188)+text('Processor  68040',253,188)+
      text('Display PostScript',19,208)):group(218,30,info);
  }
  body+=group(early?654:598,early?529:426,path('M0 0V18L5 13L9 21L12 19L8 12H15Z',black,white));
  const defs=[...used].map(c=>`<path id="nx${c.charCodeAt(0)}" d="${glyphs[c][1]}"/>`).join('');
  const width=color?612:644,height=width*832/1120;
  return `<svg x="${-width/2}" y="${-height/2}" width="${width}" height="${height}" viewBox="0 0 1120 832" aria-label="${label}"><defs>${defs}</defs>${body}</svg>`;
}
