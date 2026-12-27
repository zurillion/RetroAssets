import {fixed} from './screen-type.mjs';

// OZ riserva 10 celle ai menu a sinistra e 16 pixel allo stato a destra.
// La zona di lavoro di PipeDream occupa le 94 celle intermedie.
export const z88Mode = {
  key:'z88', w:640, h:64, cols:104, rows:8, cw:6, ch:8,
  label:'OZ · PipeDream · 640 × 64'
};

export function z88Screen() {
  const {w,h,cw,ch,label}=z88Mode;
  const type=fixed('z88',cw), menu=fixed('z88Tiny',cw);
  const fg='#313767', bg='#9da989';
  const lines=[
    'Notes from the train',
    '',
    'The morning train has just left Cambridge. I can type on the Z88 without',
    'waking the passenger in the next seat.'
  ];
  const rect=(x,y,a,b,fill=fg)=>'<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" fill="'+fill+'"/>';
  let ink=rect(0,0,w,h,bg);
  for (const [i,entry] of ['PIPEDREAM','BLOCKS','CURSOR','EDIT','FILES','LAYOUT','OPTIONS','PRINT'].entries())
    ink+=menu.text(entry,0,i*ch+1,1,i?'#565875':fg);
  ink+=rect(0,7,54,1)+type.text('A1',60,0,1,fg);

  // Sei colonne da dodici celle. Puntini ravvicinati sulla colonna A.
  const start=16*cw;
  for (let i=0;i<6;i++) {
    const x=start+i*12*cw;
    for (let j=0;j<11*cw;j+=i?cw:2) ink+=rect(x+j,i?12:14,1,i?3:1);
    ink+=type.text('ABCDEF'[i],x+11*cw,ch,1,fg);
  }
  ink+='<path d="M518 9h2v4h2l-3 3-3-3h2Z" fill="'+fg+'"/>';
  for (const [i,line] of lines.entries()) {
    if (line.length>72) throw Error('Riga oltre il margine di PipeDream');
    const y=(i+2)*ch;
    ink+=type.text(String(i+1),84,y,1,fg)+type.text(line,start,y,1,fg);
    // Mappa della pagina, un punto per carattere.
    for (const word of line.matchAll(/\S+/g))
      ink+=rect(544+word.index,i+3,word[0].length,1);
  }
  ink+=rect(619,3,1,6)+rect(start,2*ch,cw,ch)+type.text(lines[0][0],start,2*ch,1,bg);
  const end=(lines.length+2)*ch;
  ink+=rect(start,end,13*cw,ch)+type.text('End of text',start+cw,end,1,bg);
  ink+='<path fill="'+fg+'" fill-rule="evenodd" d="M626 0h5l2 2v3l-2 2h-5l-2-2V2ZM627 2v3h3V2ZM633 0h7v2l-4 3h4v2h-7V5l4-3h-4Z"/>';
  return '<svg x="0" y="0" width="100" height="100" viewBox="0 0 '+w+' '+h+
    '" preserveAspectRatio="none" aria-label="'+label+'"><defs>'+menu.defs()+type.defs()+'</defs>'+ink+'</svg>';
}
