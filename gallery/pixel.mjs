// Glifi della scrivania, disegnati per colonne di sette punti, dal basso verso l'alto.
export const alphabet = {
  [String.fromCharCode(92)]:'01061860','>':'41221408',
  A:'7e0909097e',B:'7f49494936',C:'3e41414122',D:'7f4141221c',E:'7f49494941',
  F:'7f09090901',G:'3e4141497a',H:'7f0808087f',I:'417f41',J:'2040413f01',
  K:'7f08142241',L:'7f40404040',M:'7f020c027f',N:'7f0204087f',O:'3e4141413e',
  P:'7f09090906',Q:'3e4151215e',R:'7f09192946',S:'2649494932',T:'01017f0101',
  U:'3f4040403f',V:'1f2040201f',W:'7f2018207f',X:'6314081463',Y:'0304780403',Z:'6151494543',
  a:'2054545478',b:'7f444438',c:'38444428',d:'3844447f',e:'38545418',f:'087e0901',
  g:'4854543c',h:'7f040478',i:'7d',j:'20403d',k:'7f102844',l:'7f',m:'7c04180478',
  n:'7c040478',o:'38444438',p:'7c141408',q:'0814147c',r:'7c080404',s:'48545424',
  t:'043f4440',u:'3c40407c',v:'1c2040201c',w:'3c4030403c',x:'4428102844',y:'4c50503c',z:'4464544c',
  0:'3e4141413e',1:'427f40',2:'6251494946',3:'2241494936',4:'1814127f10',
  5:'2745454539',6:'3e49494932',7:'0161190503',8:'3649494936',9:'264949493e',
  '.':'60',',':'4030',':':'36','/':'60180601','-':'08080808','+':'08083e0808',
  '=':'14141414','*':'14083e0814',' ':'0000','!':'5f',"'":'03','%':'6313086463'
};
export const measure = s => [...s].reduce((w,c) => w+alphabet[c].length/2+1,0);
export function lettering() {
  const used = new Map();
  function text(s,x,y,size=1,color='#111',center=false) {
    if (center) x -= Math.round(measure(s)*size/2);
    let glyphs = '', dx = 0;
    for (const c of s) {
      const code = c.charCodeAt(0);
      const columns = alphabet[c].match(/../g).map(v=>parseInt(v,16));
      if (c !== ' ') {
        if (!used.has(code)) {
          let path = '';
          for (let row=0; row<7; row++) {
            for (let col=0; col<columns.length;) {
              const start = col;
              while (columns[col] & (1<<row)) col++;
              if (col>start) path += `M${start} ${row}h${col-start}v1H${start}Z`;
              col++;
            }
          }
          used.set(code,`<path id="os-${code}" d="${path}"/>`);
        }
        glyphs += `<use href="#os-${code}" x="${dx}"/>`;
      }
      dx += columns.length+1;
    }
    return `<g transform="translate(${x} ${y}) scale(${size})" fill="${color}">${glyphs}</g>`;
  }
  return {text, defs:()=>[...used.values()].join('')};
}
