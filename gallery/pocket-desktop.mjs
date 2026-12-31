// Ricostruzioni delle matrici LCD alla risoluzione logica del dispositivo.
// I simboli permanenti sulla pellicola restano invece nelle tavole hardware.
import {fixed} from './screen-type.mjs';

export const pocket = {
  Apple_Newton_OMP: ["newton", 240, 336, "Newton OS 1.0 · Notes", "#afb59e", "OMP"],
  Apple_Newton_100: ["newton", 240, 336, "Newton OS 1.2 · Notes", "#afb59e", "100"],
  Apple_Newton_110: ["newton", 240, 320, "Newton OS 1.2 · Notes", "#acb8a7", "110"],
  Apple_Newton_Clear: ["newton", 240, 320, "Newton OS 1.2 · Notes", "#acb8a7", "Clear"],
  Apple_Newton_120: ["newton", 240, 320, "Newton OS 1.3 · Notes", "#acb8a7", "120"],
  Apple_Newton_130: ["newton", 240, 320, "Newton OS 2.0 · Notes", "#9ac19a", "130"],
  Apple_Newton_2000: ["newton", 320, 480, "Newton OS 2.1 · Notes", "#9ac19a", "2000"],
  Apple_Newton_2100: ["newton", 320, 480, "Newton OS 2.1 · Extras", "#9ac19a", "2100"],
  Apple_eMate300: ["emate", 480, 320, "Newton OS 2.1 · Extras", "#95c7b5", ""],
  // profili
};

export function pocketMode(id) {
  const [type, w, h, name, paper, variant] = pocket[id];
  return {type,w,h,paper,variant,label:name+' · '+w+' × '+h};
}

export function pocketScreen(id) {
  const {type,w,h,paper,variant,label}=pocketMode(id);
  const font=fixed('narrow',6);
  const ink='#192620';
  let art='';
  const rect=(x,y,a,b,c=ink,t=0)=>{ art+='<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" rx="'+t+'" fill="'+c+'"/>'; };
  const border=(x,y,a,b,c=ink,t=0,z=1)=>{ art+='<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" rx="'+t+'" stroke="'+c+'" stroke-width="'+z+'" fill="none"/>'; };
  const txt=(s,x,y,sz=1,c=ink,mid=false)=>{ art+=font.text(s,x,y,sz,c,mid); };
  const center=(s,x,y,sz=1,c=ink)=>txt(s,x,y,sz,c,true);
  const stroke=(d,c=ink,z=1)=>{ art+='<path d="'+d+'" stroke="'+c+'" stroke-width="'+z+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; };
  const move=(x,y,d,c,z)=>stroke('M'+x+' '+y+d,c,z);
  const icon=(x,y,i,size=1,c=ink)=>{
    const paths=[
      'M1 4L9 6L17 4V14L9 17L1 14ZM9 6V17M3 7l4 1M3 10l4 1M11 8l4-1M11 11l4-1',
      'M2 3h14v13H2ZM2 7h14M5 1v4M13 1v4M6 9h2v4h2',
      'M1 6h16v10H1ZM2 6l4-4h6l4 4M1 9h16M8 9v2h2V9',
      'M2 13h14M5 12V7a4 4 0 0 1 8 0v5M1 15h16M8 1V0M6 17h4',
      'M1 3h16v12H1ZM1 3l8 7 8-7M1 15l6-6M17 15l-6-6',
      'M4 1h10v16H4ZM6 3h6v4H6ZM6 10h1m2 0h1m2 0h1M6 13h1m2 0h1m2 0h1',
      'M3 1h12v16H3ZM1 4h4M1 9h4M1 14h4M7 6h6M7 9h6M7 12h4',
      'M8 2a7 7 0 1 0 2 0ZM9 2v7l4 2',
      'M3 15L9 9a5 5 0 1 1 1 1L4 16Z',
      'M6 12C-3 0 20 -2 12 12ZM7 14H11M8 16h2',
      'M7 3L1 8l6 4V9Q16 9 14 14Q20 5 7 6Z'
    ];
    art+='<g transform="translate('+x+' '+y+') scale('+size+')">';
    stroke(paths[i%paths.length],c,1.35);
    art+='</g>';
  };
  rect(0,0,w,h,paper);
  switch(type) {
    case 'newton':case 'emate': {
      const wide=w===480, large=h===480, dock=large||wide;
      if(variant==='2100'||wide){
        rect(0,0,w,18);txt('Extras',6,5,1.25,paper);txt('All Icons',w-86,5,1.1,paper);
        const cols=wide?6:5;
        const apps='Names Dates Notes InOut Calls Calculator Clock TimeZones Prefs Setup Connection Help Styles Tour Owner Card Dictionary Text Tutor'.split(' ');
        apps.forEach((s,i)=>{
          const x=(i%cols+.5)*w/cols,y=36+Math.floor(i/cols)*(wide?57:74);
          icon(x-14,y,[0,1,6,2,3,5,7,7,2,3,4,9,6,8,0,2,0,6,5][i],1.6);
          center(s,x,y+34,1);
        });
      }else{
        const entry=variant==='100'?'Fri, Mar 4':variant==='OMP'?'Mon, Aug 2':large?'Mon, Mar 24':variant==='130'?'Mon, Mar 25':variant==='120'?'Mon, Jan 30':'Fri, Mar 4';
        rect(0,0,w,16); txt('Notes',4,4,1,paper);txt('Unfiled Notes',w-85,4,1,paper);
        icon(4,21,6,.83);txt(entry,24,24,1.25);border(w-19,22,13,9,ink,1);rect(w-37,25,11,2);
        for(let y=42;y<h-(dock?68:35);y+=large?23:20)rect(1,y,w-2,1,'#667968');
        if(variant==='OMP'||variant==='110'){
          stroke('M88 160 C77 149 50 126 78 97 C107 62 173 87 160 128 Q151 147 130 154 L123 176 H92 M91 185l32 -5 M96 193l25 -5 M101 200l13 -2 M108 158L97 126Q110 135 118 121L113 158 M56 93l-11 -9 M72 73l-6 -13 M111 69l1 -15 M147 74l7 -13 M172 97l14 -9',ink,3);
          center('Newton',114,228,2);
        }else if(variant==='100'||variant==='Clear'){
          stroke('M41 214L122 74 195 215ZM124 48V249M33 176H214M126 84a56 56 0 1 1 -1 0M125 139l66 78',ink,2);
        }else{
          txt('Project notes',12,large?47:46,1.75);
          ['Review new sketches','Meet at 10:30','Bring the drawings'].forEach((s,i)=>{
            const y=large?94+i*46:86+i*40;
            border(12,y,11,11,ink,2);txt(s,34,y+1,1.35);
            if(!i)move(12,y+5,'l5 4 9-12',ink,2.4);
          });
          move(15,large?285:224,'q8 -30 11 -3t26 -5q-5 24 6 6t2 6q14 -9 24 -4l36 -7m-99 20l102 -8',ink,2);
        }
        border(1,h-(dock?82:32),w-2,30,ink,3);
        txt('New',7,h-(dock?72:22),1.25);txt('Show',52,h-(dock?72:22),1.25);
        [6,0,4].forEach((n,j)=>icon(w-75+j*24,h-(dock?76:26),n));
      }
      if(dock){
        const names=['Extras','Names','Dates','Notes','Undo','Find','Assist'];
        const stride=(w-39)/7;
        rect(0,h-50,w,2);
        names.forEach((s,i)=>{const x=(i+.5)*stride;icon(x-10,h-44,[2,0,1,6,10,8,9][i],1.17);center(s,x,h-18);});
        move(w-20,h-42,'l-7 9h14zl0 30-7-9h14z',ink,2);
      }
      break;
    }
    // applicazioni
    default: throw Error('Schermata non prevista per '+id);
  }
  return '<svg width="100" height="100" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-label="'+label+'"><defs>'+font.defs()+'</defs>'+art+'</svg>';
}
