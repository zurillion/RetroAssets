// Ricostruzioni ottiche. Una coppia esadecimale per riga, bit alto a sinistra.
// I caratteri sono tracciati su punti interi, senza font installati o ROM.
import {alphabet} from './pixel.mjs';

const narrow={...alphabet,'©':'3e415d5555413e',']':'417f','(':'1c2241',')':'41221c','"':'070007','?':'0201510906',
  '<':'08142241',';':'4036','_':'4040404040','&':'3649552250'};
function rows(chars,values){
  const words=values.trim().split(/\s+/);
  if(chars.length!==words.length) throw Error(chars);
  return Object.fromEntries([...chars].map((c,i)=>[c,words[i]]));
}
const upper='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const lower='abcdefghijklmnopqrstuvwxyz';
const commodore=rows(upper,`
  183c667e666666 7c66667c66667c 3c66606060663c 786c6666666c78 7e60607860607e 7e606078606060
  3c66606e66663c 6666667e666666 3c18181818183c 1e0c0c0c0c6c38 666c7870786c66 6060606060607e
  63777f6b636363 66767e7e6e6666 3c66666666663c 7c66667c606060 3c666666663c0e 7c66667c786c66
  3c66603c06663c 7e181818181818 6666666666663c 66666666663c18 6363636b7f7763 66663c183c6666
  6666663c181818 7e060c1830607e 3c666e7666663c 1818381818187e 3c66060c30607e 3c66061c06663c
  060e1e667f0606 7e607c0606663c 3c66607c66663c 7e66060c181818 3c66663c66663c 3c66663e06663c`);
Object.assign(commodore,{'*':'00663cff3c6600','.':'00000000001818',',':'0000000000181830',
  '-':'0000007e000000','(':'0c18303030180c',')':'30180c0c0c1830','"':'66666600000000'});
const spectrum={...rows(upper,`
  003c42427e4242 007c427c42427c 003c424040423c 00784442424478 007e407c40407e 007e407c404040
  003c42404e423c 0042427e424242 003e080808083e 0002020242423c 00444870484442 0040404040407e
  0042665a424242 004262524a4642 003c424242423c 007c42427c4040 003c4242524a3c 007c42427c4442
  003c403c02423c 00fe1010101010 0042424242423c 00424242422418 00424242425a24 00422418182442
  00824428101010 007e040810207e 003c464a52623c 0010301010107c 003c42023c407e 003c420c02423c
  00081828487e08 007e407c02423c 003c407c42423c 007e0204081010 003c423c42423c 003c42423e023c`),
  ...rows(lower,`000038043c443c 00404078444478 00003840404038 0004043c44443c 0000384478403c 000c1018101010
  00003c44443c0438 00404078444444 00100030101038 0008000808084830 00202830302824 00301010101038
  00006854545454 00007844444444 00003844444438 0000784444784040 00003c44443c0406 00001c20202020
  00003c40380478 0010381010100c 00004444444438 00004444282810 00004454545428 00004428102844
  00004444443c0438 00007c0810207c`),'©':'3c4299a1a199423c','+':'000010107c1010','.':'00000000001818',',':'0000000000101020'};
const atari={...commodore,...rows('ABDEGIJMNOSVWYZ01234',`
  183c66667e6666 7c66667c66667c 786c6666666c78 7e60607c60607e 3c66606e66663e 7e18181818187e
  0606060606663c 63777f6b636363 66767e7e6e6666 3c66666666663c 3c66603c06663c 66666666663c18
  6363636b7f7763 6666663c181818 7e060c1830607e 3c666e7666663c 1838181818187e 3c66060c18307e
  7e0c183c06663c 0c1c3c6c7e0c0c`)};
const terminal={...commodore,...rows('ABCDEFGIJKLMNQRSTWZ',`
  386cc6c6fec6c6 fc66667c6666fc 3c66c0c0c0663c f86c6666666cf8 fe6268786862fe fe6268786860f0
  3c66c0cecc663e 3c18181818183c 1e0c0c0ccccc78 e6666c786c66e6 f06060606266fe c6eefed6c6c6c6
  c6e6f6decec6c6 7cc6c6c6dacc76 fc66667c6c66e6 7cc6c07c06c67c 7e5a181818183c c6c6c6d6feeec6
  fe8c183062c6fe`),...rows(lower,`
  0000780c7ccc76 e0607c666666dc 00003c6660663c 1c0c7ccccccc76 00003c667e603c 1c363078303078
  000076cccc7c0cf8 e0606c766666e6 1800381818183c 06000e060666663c e060666c786ce6 3818181818183c
  0000ecfed6d6c6 0000dc66666666 00003c6666663c 0000dc66667c60f0 000076cccc7c0c1e 0000dc766060f0
  00003e603c067c 10307c3030361c 0000666666663e 00006666663c18 0000c6c6d6fe6c 0000663c183c66
  00006666663e067c 00007e0c18307e`)};
const cpc={...terminal,...rows('ABCEIMNTW',`183c66667e6666 fc66667c6666fc 3c66c0c0c0663c fe6268786862fe 3c18181818183c c6eefed6c6c6c6 c6e6f6decec6c6 7e5a181818183c c6c6c6d6feeec6`),'©':'7c82baa2ba827c'};
const sets={commodore,atari,spectrum,cpc,terminal,
  vic:{...rows('ABCMV2EYSTRDF38',`182442427e4242 7c42427c42427c 3c42404040423c 42665a5a424242
    42424242241818 3c42020c30407e 7e40407840407e 42422418181818 3c42403c02423c 7e181818181818
    7c42427c484442 78444242424478 7e404078404040 3c42021c02423c 3c42423c42423c`),'*':'00185438541800'},
  gem:{...terminal,...atari},acorn:{...terminal,...atari,'^':'10386c00000000','$':'103c5038147810'}};
export function bitmap(c,style,width=8){
  if(width===6 && c==='©') return [120,132,180,164,180,132,120];
  const bytes=sets[style]?.[c];
  if(bytes) return bytes.match(/../g).map(v=>parseInt(v,16));
  const cols=narrow[c]?.match(/../g)?.map(v=>parseInt(v,16));
  if(!cols) throw Error('Glifo mancante '+c);
  const x=Math.max(0,Math.floor((width-cols.length)/2));
  return Array.from({length:7},(_,y)=>cols.reduce((a,v,i)=>a|((v>>y&1)<<(7-i-x)),0));
}
export function bitmapPath(bits,width=8) {
  let d='';
  bits.forEach((value,y)=>{
    for(let i=0;i<width;i++){
      if(!(value&(128>>i))) continue;
      const start=i;
      while(i+1<width && (value&(128>>(i+1)))) i++;
      d+='M'+start+' '+y+'h'+(i-start+1)+'v1H'+start+'Z';
    }
  });
  return d;
}
export function fixed(style,width=8) {
  const used=new Map();
  function text(s,x,y,size=1,color='#000',center=false) {
    if(center) x-=Math.round(s.length*width*size/2);
    let out='';
    for(const [i,c] of [...s].entries()){
      if(c===' ') continue;
      const id='glyph-'+style+'-'+c.codePointAt(0);
      if(!used.has(id)) used.set(id,'<path id="'+id+'" d="'+bitmapPath(bitmap(c,style,width),width)+'"/>');
      out+='<use href="#'+id+'" x="'+i*width+'"/>';
    }
    return '<g transform="translate('+Math.round(x)+' '+Math.round(y)+') scale('+size+')" fill="'+color+'">'+out+'</g>';
  }
  return {text,defs:()=>[...used.values()].join('')};
}
