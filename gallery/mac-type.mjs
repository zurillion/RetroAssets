// Sagome proporzionali ispirate al carattere di sistema Chicago a 12 punti.
// Le didascalie hanno un corpo più piccolo, come le etichette del Finder.
import {bitmapPath,bitmap} from './screen-type.mjs';
import {alphabet} from './pixel.mjs';

const caps=[
 '386cc6c6fec6c6c6c6','fcc6c6c6fcc6c6c6fc','7ec0c0c0c0c0c0c07e','f8ccc6c6c6c6c6ccf8',
 'fcc0c0c0f8c0c0c0fc','fcc0c0c0f8c0c0c0c0','7ec0c0c0cec6c6c67e','c6c6c6c6fec6c6c6c6',
 'c0c0c0c0c0c0c0c0c0','0c0c0c0c0c0c0ccc78','c6c6ccd8f0d8ccc6c6','c0c0c0c0c0c0c0c0fc',
 'c3e7ffdbc3c3c3c3c3','c6e6f6f6dedec6c6c6','7cc6c6c6c6c6c6c67c','fcc6c6c6fcc0c0c0c0',
 '7cc6c6c6c6c6d6cc76','fcc6c6c6fcd8ccc6c6','7ec0c0c07c060606fc','fe3030303030303030',
 'c6c6c6c6c6c6c6c67c','c6c6c6c6c66c6c3838','c3c3c3c3c3dbdbff66','c6c66c38386cc6c6c6',
 'c6c6c66c3830303030','fe060c183060c0c0fe'
];
const small=[
 '78 0c 7c cc cc 7c','c0 c0 c0 f8 cc cc cc cc f8','78 c0 c0 c0 c0 78','0c 0c 0c 7c cc cc cc cc 7c',
 '78 cc fc c0 c0 78','38 60 60 f0 60 60 60 60 60','7c cc cc cc cc 7c 0c f8','c0 c0 c0 f8 cc cc cc cc cc',
 'c0 00 00 c0 c0 c0 c0 c0 c0','30 00 00 30 30 30 30 30 30 30 e0','c0 c0 c0 cc d8 f0 f0 d8 cc','c0 c0 c0 c0 c0 c0 c0 c0 c0',
 'fe db db db db db','f8 cc cc cc cc cc','78 cc cc cc cc 78','f8 cc cc cc cc f8 c0 c0',
 '7c cc cc cc cc 7c 0c 0c','d8 e0 c0 c0 c0 c0','7c c0 78 0c 0c f8','60 60 f0 60 60 60 60 38',
 'cc cc cc cc cc 7c','cc cc cc cc 78 30','db db db db db 76','cc cc 78 78 cc cc',
 'cc cc cc cc cc 7c 0c f8','fc 0c 18 30 60 fc'
];
const display={};
for(const [i,code] of caps.entries()) display[String.fromCharCode(65+i)]=code.match(/../g);
for(const [i,code] of small.entries()){
  const a=code.split(' ');
  if(a.length===6 || 'gpqy'.includes(String.fromCharCode(i+97))) a.unshift('00','00','00');
  if(i===19) a.unshift('00');
  display[String.fromCharCode(97+i)]=a;
}

export function macType(){
  const defs=new Map();
  const cell=(c,small)=>{
    const code=(small?'label':'menu')+c.codePointAt(0);
    if(!defs.has(code)){
      let rows,width;
      if(c===' '){rows=[];width=4}
      else if(!small && display[c]){
        rows=display[c].map(r=>parseInt(r,16));
        const mask=rows.reduce((a,b)=>a|b,0);
        width=9-Math.log2(mask&-mask);
      }else{
        width=(c==='?'?5:alphabet[c].length/2)+1;
        rows=bitmap(c,'narrow',width-1);
        if(!small){
          rows=[rows[0],rows[1],rows[1],rows[2],rows[3],rows[4],rows[5],rows[5],rows[6]].map(v=>v|(v>>1));
          width++;
        }
      }
      defs.set(code,{width,path:c===' '?'':'<path id="mac-'+code+'" d="'+bitmapPath(rows)+'"/>'});
    }
    return {code,width:defs.get(code).width};
  };
  const measure=(s,size=1.5)=>[...s].reduce((w,c)=>w+cell(c,size<1.3).width,0);
  function text(s,x,y,size=1.5,color='#000',center=false){
    const scale=size>=3?2:size>=1.8?1.5:1;
    if(center) x-=measure(s,size)*scale/2;
    let pos=0,body='';
    for(const c of s){
      const {code,width}=cell(c,size<1.3);
      if(c!==' ')body+='<use href="#mac-'+code+'" x="'+pos+'"/>';
      pos+=width;
    }
    return '<g transform="translate('+Math.round(x)+' '+Math.round(y)+') scale('+scale+')" fill="'+color+'">'+body+'</g>';
  }
  return {text,measure,defs:()=>[...defs.values()].map(g=>g.path).join('')};
}
