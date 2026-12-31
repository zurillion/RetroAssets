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
  Psion_OrganiserI: ["org", 96, 8, "Organiser · 1 riga", "#a3ac85", "I"],
  Psion_OrganiserII_CM: ["org", 96, 16, "Organiser · 2 righe", "#a3ac85", "CM"],
  Psion_OrganiserII_XP: ["org", 96, 16, "Organiser · 2 righe", "#a3ac85", "XP"],
  Psion_OrganiserII_LZ: ["org", 120, 32, "Organiser · 4 righe", "#a3ac85", "LZ"],
  Psion_Series3_3: ["sibo", 240, 80, "Series 3 · System", "#adb48a", "3"],
  Psion_Series3_3a: ["sibo", 480, 160, "Series 3a · System", "#adb48a", "3a"],
  Psion_Series3_3c: ["sibo", 480, 160, "Series 3c · System", "#adb48a", "3c"],
  Psion_Series3_3mx: ["sibo", 480, 160, "Series 3mx · System", "#adb48a", "3mx"],
  Acorn_PocketBook_I: ["sibo", 240, 80, "Desktop", "#adb48a", "Acorn"],
  Acorn_PocketBook_II: ["sibo", 480, 160, "Desktop", "#adb48a", "Acorn"],
  Psion_Siena: ["sibo", 240, 160, "Siena · System", "#adb48a", "Siena"],
  Psion_Series5_5: ["epoc", 640, 240, "EPOC · System", "#b0bca1", "5"],
  Psion_Series5_5Green: ["epoc", 640, 240, "EPOC · System", "#b0bca1", "5"],
  Psion_Series5_5mx: ["epoc", 640, 240, "EPOC · System", "#b0bca1", "5mx"],
  Psion_Revo_8MB: ["epoc", 480, 160, "EPOC · Agenda", "#b0bca1", "revo"],
  Psion_Revo_Plus: ["epoc", 480, 160, "EPOC · Agenda", "#b0bca1", "revo"],
  Psion_Series7: ["epoc", 640, 480, "EPOC · System", "#aabfd5", "color"],
  Psion_netBook: ["epoc", 640, 480, "EPOC · System", "#aabfd5", "color"],
  Psion_MC400: ["epoc", 640, 400, "MC400 · Desktop", "#aeb497", "mc"],
  Psion_WorkaboutMX: ["sibo", 240, 100, "Workabout mx · SIBO", "#acbc9a", "work"],
  HP_Palmtop_95LX: ["lx", 240, 128, "95LX · Filer", "#adb596", "95LX"],
  HP_Palmtop_100LX: ["lx", 640, 200, "System Manager", "#b0b88e", "100LX"],
  HP_Palmtop_200LX: ["lx", 640, 200, "System Manager", "#b0b88e", "200LX"],
  HP_OmniGo_100: ["omni", 240, 240, "GEOS · Home", "#9db19b", "100"],
  HP_OmniGo_120: ["omni", 240, 240, "GEOS · Home", "#b9c499", "120"],
  HP_620LX: ["hpc", 640, 240, "Windows CE 2.0", "#dee5e5", "620LX"],
  HP_Jornada_680: ["hpc", 640, 240, "Handheld PC Pro", "#dee5e5", "680"],
  HP_Jornada_720: ["hpc", 640, 240, "Handheld PC 2000", "#dee5e5", "720"],
  Palm_Pilot_1000: ["palm", 160, 160, "Palm OS 1.0", "#b0b896", "diary"],
  Palm_Pilot_5000: ["palm", 160, 160, "Palm OS 1.0", "#b0b896", "early"],
  Palm_PalmPilot_Personal: ["palm", 160, 160, "Palm OS 2.0", "#b0b896", "diary"],
  Palm_PalmPilot_Professional: ["palm", 160, 160, "Palm OS 2.0", "#b0b896", "early"],
  Palm_III_III: ["palm", 160, 160, "Palm OS · Applicazioni", "#b0b896", "apps"],
  Palm_III_IIIx: ["palm", 160, 160, "Palm OS · Applicazioni", "#b0b896", "apps"],
  Palm_III_IIIc: ["palm", 160, 160, "Palm OS · Colore", "#eceee9", "color"],
  Palm_V_V: ["palm", 160, 160, "Palm OS · Applicazioni", "#afbeab", "apps"],
  Palm_V_Vx: ["palm", 160, 160, "Palm OS · Applicazioni", "#afbeab", "apps"],
  Palm_m100: ["palm", 160, 160, "Palm OS · Applicazioni", "#b0b896", "apps"],
  Palm_m505: ["palm", 160, 160, "Palm OS · Colore", "#eceee9", "color"],
  Handspring_Visor_Original: ["palm", 160, 160, "Palm OS · Applicazioni", "#afbeab", "apps"],
  Handspring_Visor_DeluxeGraphite: ["palm", 160, 160, "Palm OS · Applicazioni", "#afbeab", "apps"],
  Handspring_Visor_DeluxeBlue: ["palm", 160, 160, "Palm OS · Applicazioni", "#afbeab", "apps"],
  Handspring_Visor_DeluxeIce: ["palm", 160, 160, "Palm OS · Applicazioni", "#afbeab", "apps"],
  Handspring_Visor_DeluxeOrange: ["palm", 160, 160, "Palm OS · Applicazioni", "#afbeab", "apps"],
  Handspring_Visor_DeluxeGreen: ["palm", 160, 160, "Palm OS · Applicazioni", "#afbeab", "apps"],
  Handspring_VisorEdge_Silver: ["palm", 160, 160, "Palm OS · Applicazioni", "#afbeab", "apps"],
  Handspring_VisorEdge_Red: ["palm", 160, 160, "Palm OS · Applicazioni", "#afbeab", "apps"],
  Handspring_VisorEdge_Blue: ["palm", 160, 160, "Palm OS · Applicazioni", "#afbeab", "apps"],
  GRiD_GRiDPad1900: ["gridpad", 640, 400, "GRiDPad · Modulo DOS", "#b3bc99", ""],
  EO_Communicator_440: ["eo", 480, 640, "PenPoint · Notebook", "#b9b579", ""],
  EO_Communicator_880: ["eo", 480, 640, "PenPoint · Notebook", "#c3c6a9", ""],
  Sharp_ExpertPad_7000: ["newton", 248, 320, "Newton OS 1.0", "#afb992", "OMP"],
  Sharp_ExpertPad_7100: ["newton", 248, 320, "Newton OS 1.3", "#afb992", "100"],
  Motorola_Marco: ["newton", 240, 320, "Newton OS · Marco", "#9fb6a4", "marco"],
  Sony_MagicLink_PIC1000: ["magic", 480, 320, "Magic Cap · Desk", "#b0bba9", "sony"],
  Motorola_Envoy: ["magic", 480, 320, "Magic Cap · Desk", "#a5b3a5", "envoy"],
  Sharp_PC1500: ["calc", 156, 7, "BASIC · 26 caratteri", "#bfbba4", "sharp"],
  Tandy_TRS80_PC1: ["calc", 144, 8, "Level I BASIC · 24 caratteri", "#bcb053", "trs"],
  HP_75C: ["calc", 160, 9, "BASIC · 32 caratteri", "#d3cdb3", "75"],
  HP_71B: ["calc", 132, 8, "BASIC · 22 caratteri", "#c2bca4", "71"],
  GRiD_Compass1101: ["grid", 320, 240, "GRiD-OS · Avvio", "#131416", ""],
  Poqet_PC: ["dos", 640, 200, "MS-DOS · Poqet Tools", "#abb9a7", "poqet"],
  Epson_PX8: ["dos", 480, 64, "CP/M 2.2 · Menu", "#94a7a5", "epson"],
  Toshiba_Libretto_20: ["windows", 640, 480, "Windows 95 · Giappone", "#008080", "20"],
  Toshiba_Libretto_50CT: ["windows", 640, 480, "Windows 95", "#008080", "50CT"],
  Toshiba_Libretto_100CT: ["windows", 800, 480, "Windows 95", "#008080", "100CT"],
  IBM_ThinkPad701C: ["windows", 640, 480, "Windows 3.11 · Program Manager", "#428285", "701C"],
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
    // inizio 32
    case 'org': {
      const rows=h===8?['FIND SAVE ERASE']:h===16?['FIND SAVE DIARY','CALC PROG ERASE']:['FIND SAVE DIARY TIME','CALC PROG NOTES','WORLD ALARM TIMER','UTILS OFF'];
      rows.forEach((s,i)=>txt(s.slice(0,w/6),0,i*8));
      rect(0,0,6,8);txt('F',0,0,1,paper);
      break;
    }
    case 'sibo': {
      if(id==='Acorn_PocketBook_I') {
        ['Cards','Write','Abacus','Time','Calc','Spell'].forEach((s,i)=>{
          const x=20+i*40;
          icon(x-11,4,[0,6,2,7,5,8][i],1.28);
          if(!i)rect(x-18,29,36,11,ink,1);
          center(s,x,31,1,i?ink:paper);
        });
        center('Acorn',106,55,2.1);
        rect(146,50,13,16,ink,6);rect(145,60,15,1,paper);
        move(152,64,'q1 7 11 7',ink,2);
        break;
      }
      const big=w>300,acorn=variant==='Acorn',work=variant==='work',n=big?6:4,side=big?74:46;
      const names=work?['Data','Files','Comms','Run']:acorn?['Cards','Write','Abacus','Time','Calc','Draw']:['Data','Word','Agenda','Time','World','Calc'];
      rect(w-side,0,1,h);
      const right=w-side/2;
      center(acorn?'ACORN':'PSION',right,5,big?1.6:1);
      const width=(w-side)/n,cy=h===80?19:31;
      for(let i=0;i<n;i++){
        const x=width*(i+.5),s=big?2:1;
        icon(x-9*s,3,[0,6,1,7,9,5][i],s);
        center(names[i],x,9+14*s,big?1.35:1);
        if(i<3) {
          const y=cy+(big?22:14);
          if(i===1)rect(x-width*.46,y-2,width*.92,big?16:11,ink,2);
          center(names[i],x,y,big?1.25:1,i===1?paper:ink);
          center(['Labels','Letter','Dates'][i],x,y+(big?18:11),big?1.25:1);
        }
      }
      icon(right-(big?27:16),big?32:17,7,big?3:1.75);
      center('10:20',right,big?94:51,big?1.7:1);
      if(h>=100)center('Mon 23',right,h-31,big?1.4:1);
      rect(0,h-14,w-side,1);txt(work?'M:  MAIN':'Internal  M:',4,h-11);
      center('System',right,h-11);
      break;
    }
    case 'epoc': {
      if(variant==='5') {
        txt('C:\\Documents',51,6,1.66);rect(0,0,33,h);rect(34,21,485,2);rect(518,0,2,h);
        for(let i=0;i<4;i++)icon(4,17+53*i,[2,6,0,1][i],1.37,paper);
        const names=['Word','Sheet','Data','Agenda','Calc','Sketch','Time','Comms'];
        names.forEach((s,i)=>{
          const x=50+(i>>2)*236,y=30+(i%4)*52;
          icon(x,y,[6,2,0,1,5,6,7,4][i],2.08);
          if(!i)rect(x+53,y+6,91,28,ink,2);
          txt(s,x+61,y+12,2.31,i?ink:paper);
        });
        ['System','Open','Sort','Show'].forEach((s,i)=>{
          border(526,4+i*35,109,31,ink,4,2);
          center(s,580,13+i*35,1.85);
        });
        icon(543,148,7,4.27);center('10:20 am',581,224,1.27);
        break;
      }
      if(variant==='revo'){
        txt('Agenda',7,4,1.42);txt('Week view',w-94,5,1.23);
        rect(0,20,w,2);
        for(let i=0;i<7;i++){
          const x=i<4?0:w/2, y=23+i%4*34;
          rect(x,y,w/2-3,1);
          txt(['Mon  6','Tue  7','Wed  8','Thu  9','Fri 10','Sat 11','Sun 12'][i],x+8,y+5,1.25);
          if(i<4)txt(['10:00 Design meeting','09:30 London','14:15 Call David','16:00 Train'][i],x+70,y+6,1.25);
        }
        for(let i=0;i<10;i++){rect(w/2-8,28+i*13,14,4,ink,2);rect(w/2-6,29+i*13,9,1,paper);}
        center('September 1999',360,136,1.35);
        break;
      }
      const col=variant==='color',mc=variant==='mc',bg=col?'#f4f4ed':paper,bar=col?'#234b7a':ink;
      rect(0,0,w,h,bg);
      rect(0,0,w,25,bar);txt(mc?'Desktop    File    Edit    Special':'System    File    Edit    View    Tools',9,6,1.72,bg);
      txt(mc?'MC 400':'PSION',w-92,5,2,bg);
      rect(118,25,2,h-25);rect(w-100,25,1,h-25);
      icon(32,38,2,2.4,bar);center(mc?'Internal':'Internal (C:)',60,93,1.32);
      rect(9,115,98,19,bar,2);center('Documents',58,119,1.5,bg);
      txt('System',21,146,1.43);
      icon(w-78,42,7,3.2,bar);center('10:20',w-50,114,1.7);
      center('Monday',w-50,138,1.4);
      const apps=mc?['Text','Diary','Files','Notes','System','Data']:['Agenda','Contacts','Data','Sheet','Word','Jotter','Comms','Time','Calc','Sketch','Notes','Email'];
      apps.forEach((s,i)=>{
        const x=172+102*(i%4),y=43+Math.floor(i/4)*(h>300?99:55);
        if(i===0)rect(x-43,y+30,86,17,bar,2);
        icon(x-13,y,[1,0,2,5,6,6,2,7,5,9,6,4][i],1.5,col?['#913733','#30497a','#126a41'][i%3]:ink);
        center(s,x,y+33,1.43,i?ink:bg);
      });
      rect(0,h-21,w,1);txt('Documents',7,h-16,1.43);txt('10:20 am',w-94,h-17,1.43);
      break;
    }
    // fine 32
    // inizio 33
    case 'lx': {
      const first=w===240;
      rect(0,0,w,first?11:15);
      txt(first?'Filer':'Application Manager',5,2,first?1:1.55,paper);
      txt('10:20 am',w-(first?56:90),2,first?1:1.6,paper);
      if(first) {
        txt('C:\\_DAT\\*.*',6,16);rect(0,26,w,1);
        ['..             <DIR>','APPT     ABK    3096   04-23-91','PHONE    PBK    1268   04-23-91','MEMO     TXT     545   04-22-91','TRAVEL   WK1    1467   04-18-91'].forEach((s,i)=>{
          if(i===1)rect(3,28+i*11,w-6,10);
          txt(s,6,30+i*11,1,i===1?paper:ink);
        });
        rect(0,94,w,1);txt('4 files                 6,376 bytes',5,99);
      } else {
        const apps='Filer Appointment Phone Memo Quicken Lotus Calculator More WorldTime Notes Database Setup DOS System'.split(' ');
        apps.forEach((s,i)=>{
          const x=45+(i%7)*91,y=25+Math.floor(i/7)*73;
          icon(x-19,y,[2,1,0,6,5,7,5,2,7,6,0,9,2,6][i],2.14);
          if(!i)rect(x-34,y+40,68,16);
          center(s,x,y+43,1.39,i?ink:paper);
        });
        move(0,171,'H640');txt('Available:  452 K',5,174,1.18);
      }
      'Help Info View Copy Move Del Sort Find Path Quit'.split(' ').forEach((s,i)=>{
        rect(i*w/10,h-14,w/10-1,14);
        center(s,(i+.5)*w/10,h-11,first?.9:1.45,paper);
      });
      break;
    }
    case 'omni': {
      rect(0,0,w,19);txt('Home',7,4,1.5,paper);txt('10:20 am',157,4,1.32,paper);
      border(3,22,233,193,ink,3);
      'Address Appts Phone Jotter Notes Sheet Finance Clock Calc Setup Games Data'.split(' ').forEach((s,i)=>{
        const x=43+i%3*77,y=28+47*Math.floor(i/3);
        icon(x-14,y,[0,1,0,6,6,2,5,7,5,9,3,2][i],1.53);
        center(s,x,y+31,1.27);
      });
      ['Menu','Edit','View','Info','Help'].forEach((s,i)=>{border(1+i*48,219,45,19,ink,3);center(s,23+i*48,225,1.15);});
      break;
    }
    case 'hpc': {
      const pc=variant==='720',back=pc?'#146c86':'#087b86',blue='#102d70',gray='#c5c6bf';
      rect(0,0,w,h,back);
      ['My Handheld PC','Recycle Bin','Inbox'].forEach((s,i)=>{icon(34,12+i*69,[2,6,4][i],1.6,paper);center(s,50,45+i*69,1.09,paper);});
      rect(115,17,478,184,ink);rect(112,14,478,184,gray);rect(115,17,471,178,'#fcfcf6');
      rect(115,16,471,19,blue);txt('My Handheld PC',122,20,1.52,'#fff');
      rect(565,18,18,14,gray);center('X',574,20,1.3);
      rect(115,35,471,21,gray);txt('File   Edit   View   Go   Help',124,40,1.32);
      ['Control Panel','My Documents','Program Files','Windows','Temp','Recycled','Storage Card','Welcome'].forEach((s,i)=>{
        const x=171+i%4*116,y=66+54*Math.floor(i/4);
        rect(x-16,y+7,31,20,i===0?'#99c9e6':'#f7d568',3);
        icon(x-16,y,[5,2,2,2,2,6,6,0][i],1.71,blue);center(s,x,y+32,1.26);
      });
      rect(115,178,471,17,gray);txt('8 object(s)',122,182,1.25);
      rect(0,215,w,25,gray);border(3,217,76,21);
      ['#b52e19','#3c8237','#2755ad','#edbd17'].forEach((c,i)=>rect(9+i%2*8,221+7*(i>>1),7,6,c));
      txt('Start',30,222,1.44);border(85,217,166,21);txt('My Handheld PC',95,222,1.34);txt('10:20 AM',560,222,1.38);
      break;
    }
    // fine 33
    // inizio 34
    case 'palm': {
      const col=variant==='color',bar=col?'#15398d':ink;
      if(variant==='diary'){
        rect(0,0,w,13);txt('Date Book',4,3,1,paper);
        txt('10:20 am',105,3,1,paper);
        center('Wed  4/17/96',80,18,1.22);
        for(let i=0;i<7;i++){
          if(i===3)rect(19+18*i,31,16,12,ink,2);
          center('SMTWTFS'[i],27+18*i,34,1,i===3?paper:ink);
          txt(['8:00','9:00','10:00','11:00','12:00','1:00','2:00'][i],4,48+13*i);
          rect(37,56+13*i,115,1);
        }
        txt('Flight to Boston',42,61);txt('Lunch',42,100);
        ['New','Details','Go To'].forEach((s,i)=>{border(2+46*i,144,42,13,ink,5);center(s,23+46*i,147);});
      } else {
        rect(0,0,w,1,bar);rect(0,0,49,12,bar,3);
        txt('Apps',6,2,1.08,paper);txt('10:20',56,3);txt('All',115,3);
        rect(92,3,15,7,ink,1);rect(93,4,13,5,col?'#72b44a':paper);
        move(109,5,'l2 3 2-3');rect(0,12,w,1,bar);
        const apps=variant==='early'?'Date Book|Address|To Do|Memo Pad|Calc|Expense|Mail|HotSync|Prefs':'Address|Calc|Date Book|Expense|HotSync|Mail|Memo Pad|Prefs|Security|To Do|Welcome|System';
        const ids=variant==='early'?[1,0,6,6,5,2,4,7,9]:[0,5,1,2,7,4,6,9,2,6,10,5];
        apps.split('|').forEach((s,i)=>{
          const x=25+(i%3)*49,y=17+Math.floor(i/3)*34;
          const c=col?['#1b5388','#984226','#204876','#214c66'][i%4]:ink;
          if(col)rect(x-10,y+3,19,15,['#ded591','#c0d8dd','#a9bacc'][i%3],4);
          if(s==='HotSync'){
            move(x-8,y+12,'a8 8 0 0 1 15-6l-4-1m4 1v-5',col?'#b44529':ink,2);
            move(x+8,y+8,'a8 8 0 0 1-15 6l4 1m-4-1v5',col?'#283b9c':ink,2);
          }else icon(x-10,y,ids[i],1.09,c);
          center(s,x,y+21,.89);
        });
        rect(153,17,5,126,col?'#bbbfc8':paper);rect(154,31,3,70,bar,1);
        move(152,22,'l3-4 3 4m-6 114l3 4 3-4',bar,1.4);
      }
      break;
    }
    // fine 34
    // inizio 35
    case 'magic': {
      const wall=paper,shade='#7e847c',white='#e1e3d6',wood='#969d91';
      rect(0,0,w,h,wall);
      rect(0,0,w,22,white);rect(0,21,w,2);
      txt('Desk',12,5,1.72);center('Saturday, August 4',228,5,1.63);
      move(355,5,'l-8 6 8 6m-8-6h19',ink,2.4);txt('Hallway',390,5,1.55);
      move(0,125,'H480',ink,2);rect(0,127,w,125,wood);
      rect(0,245,w,39,shade);border(0,245,w,39,ink,0,2);
      rect(43,251,111,12,wood,3);border(43,251,111,12,ink,3,2);
      rect(330,251,111,12,wood,3);border(330,251,111,12,ink,3,2);
      move(255,245,'v38',ink,2);
      icon(23,32,7,3.8);
      for(let j=0;j<12;j++){
        const a=j*Math.PI/6;rect(55+21*Math.sin(a),64+21*Math.cos(a),3,3);
      }
      ['In','Out'].forEach((s,i)=>{
        const x=172+77*i;
        rect(x+3,75,60,37,shade,1);rect(x,72,58,37,white,1);
        border(x,72,58,37,ink,1,2.4);center(s,x+29,83,1.8);
      });
      rect(370,56,86,69,wood);border(370,56,86,69,ink,2,2);
      border(400,69,27,6,ink,2,2);
      const sheet=(x,y,d,c)=>{ art+='<path d="M'+x+' '+y+d+'" fill="'+c+'" stroke="'+ink+'" stroke-width="2.2" stroke-linejoin="round"/>'; };
      sheet(26,207,'l16-48h49l4 55H28Z',shade);
      sheet(26,208,'l14-51h49l1 51Z',white);
      sheet(39,155,'q20-10 38-1l-2 10h-8v-4h-18v4h-11Z',ink);
      for(let j=0;j<4;j++)for(let k=0;k<3;k++)border(55+k*7,171+j*7,5,4);
      sheet(116,142,'l44 5 15 42-49-7Z',white);
      move(118,152,'l45 4m-43 5 37 4m-35 5 23 3m-20-32q0-12 6 2m4 0q1-12 6 0m5 1q2-12 6 1',ink,2);
      sheet(196,166,'l42-14 26 19-44 13Z',white);move(197,167,'l34 4 7-18m-18 29 6-10m7-2 27 1');
      sheet(281,153,'h50l9 23h-57Z',white);move(286,158,'h41m-40 4h36m-34 5h20');
      sheet(383,164,'h48l19 46h-60Z',white);move(391,172,'h40m-41 27h48m-28 11h30l-5-7');
      center('4',415,178,2.36);
      for(let i=0;i<7;i++){
        const x=i*69;
        rect(x,284,68,35,wall);border(x,284,68,35);
        if(i===2)move(x+14,300,'q8-11 16-2l1-8 8 4 10-1-8 8 10 5h-31l-6-6z',ink,2);
        else icon(x+20,287,[2,3,4,0,9,6,5][i],1.53);
      }
      break;
    }
    case 'eo': {
      rect(0,0,w,25);txt('Notebook',10,5,1.96,paper);txt('Contents',330,6,1.85,paper);
      txt('Notebook   Edit   Create   View   Page',8,37,1.75);
      rect(0,58,w,2);
      txt('Contents',19,77,2.2);txt('Page',377,78,1.75);
      const names=['Personal Notes','Phone Book','Appointments','Travel plans','Flight information','San Francisco','Messages','Incoming mail','Fax','Expenses','On the road','Quick Start','Accessories','Calculator','Clock'];
      names.forEach((s,i)=>{
        const x=[4,5,7,8,10,13,14].includes(i)?49:21,y=112+i*29;
        border(x,y,13,16,ink,1,1.5);
        move(x+8,y,'v6h5m-10 3h7m-7 3h6',ink,1.4);
        txt(s,x+22,y+1,1.76);
        for(let j=287;j<386;j+=7)rect(j,y+11,2,2);
        txt(String(i+1),394,y,1.64);
      });
      ['Notes','Time','Mail','Phone','Data'].forEach((s,i)=>{
        const y=95+i*81;
        border(436,y,41,79,ink,6,1.7);
        art+='<g transform="translate(462 '+(y+10)+') rotate(90)">';txt(s,0,0,1.6);art+='</g>';
      });
      rect(0,588,w,2);
      'GoTo Keyboard Stationery Help Tools Undo Close'.split(' ').forEach((s,i)=>{
        icon(21+67*i,593,i,1.54);center(s,34+67*i,625,1.08);
      });
      break;
    }
    case 'gridpad': {
      border(5,4,w-10,h-9,ink,0,3);
      rect(9,8,w-18,24);center('GRiDPad    /    Field report',320,13,2,paper);
      txt('File      Edit      View      Form      Help',18,42,1.85);rect(5,66,w-10,2);
      ['Name','Location','Item','Count'].forEach((s,i)=>{
        const y=82+i*42;
        txt(s,24,y+5,2);border(150,y,322,29,ink,2,1.8);
        txt(['J. Smith','Warehouse A','Display','3'][i],161,y+5,2);
      });
      ['New','Save','Next'].forEach((s,i)=>{border(494,83+49*i,112,38,ink,4,2);center(s,550,93+49*i,2);});
      rect(5,251,w-10,2);
      ['1234567890-','QWERTYUIOP','ASDFGHJKL','ZXCVBNM'].forEach((chars,i)=>{
        [...chars].forEach((s,j)=>{
          const x=21+10*i+47*j,y=264+i*30;
          border(x,y,43,27,ink,2,2);center(s,x+21,y+6,1.73);
        });
      });
      border(549,264,66,28,ink,2,2);center('Del',582,271,1.73);
      border(494,295,121,56,ink,2,2);center('Enter',555,315,1.87);
      border(396,354,219,28,ink,2,2);center('Space',505,360,1.73);
      break;
    }
    // fine 35
    // inizio 36
    case 'calc': {
      const sample={sharp:'10 PRINT "PC-1500"',trs:'10 PRINT "TRS-80"',75:'Hello! :)',71:'10 DISP "HP-71B"'}[variant];
      const unit=variant==='75'?5:6;
      if(unit===5) art+='<g transform="scale(.833333 1)">';
      txt(sample,0,h===9?1:0);
      if(unit===5) art+='</g>';
      if(variant!=='75') rect(sample.length*unit,h-1,5,1);
      break;
    }
    case 'grid': {
      const amber='#ff9f20';
      art+='<g transform="translate(15 14)" fill="'+amber+'">'+
        '<path d="M37 0H11Q0 0 0 12V42Q0 54 11 54H37V22H20V32H26V43H14Q11 43 11 39V15Q11 11 15 11H37Z"/>'+
        '<path fill-rule="evenodd" d="M41 54V0H68Q80 0 80 13V20Q80 29 73 32L82 54H69L61 34H53V54ZM53 11V23H64Q68 23 68 18V15Q68 11 64 11Z"/>'+
        '<path d="M85 0H97V11H85ZM85 15H97V54H85Z"/>'+
        '<path fill-rule="evenodd" d="M102 54V0H133Q151 0 151 20V35Q151 54 133 54ZM114 11V43H130Q139 43 139 33V21Q139 11 130 11Z"/></g>';
      break;
    }
    case 'dos': {
      if(variant==='epson') {
        txt('*** MENU screen ***   00/00/00 (SUN) 08:02:10    54.5K CP/M ver 2.2 B PAGE 1/1',1,0);
        txt('B:PIP     COM     C:STAT    COM     C:SUBMIT  COM     C:XSUB    COM',1,16);
        txt('C:FILINK  COM     C:TERM    COM     C:CONFIG  COM     B:BASIC   COM',1,24);
        rect(0,16,6,8);txt('B',1,16,1,paper);
        break;
      }
      art+='<g transform="scale(1.333333 1)">';
      ['C:\\>dir',' Volume in drive C is POQET',' Directory of C:\\','','COMMAND  COM    25308   03-15-90   9:00a','AUTOEXEC BAT      160   03-15-90   9:00a','CONFIG   SYS       94   03-15-90   9:00a','POQET    <DIR>          03-15-90   9:00a','TOOLS    <DIR>          03-15-90   9:00a','        5 File(s)','','C:\\>'].forEach((s,i)=>txt(s,0,i*8));
      rect(188,67,113,74);border(189,68,110,71,paper);rect(191,69,106,9,paper);
      center('PoqetTools',244,70);
      ['Calculator','Write','Schedule','Address','Talk','Options','Exit Tools'].forEach((s,i)=>{
        if(i===0)rect(192,80,104,8,paper);
        txt(s,202,81+i*8,1,i?paper:ink);
      });
      rect(0,191,480,9);txt('Select option           <Esc> to Exit                   Poqet Computer Corp.',4,192,1,paper);
      art+='</g>';
      break;
    }
    case 'windows': {
      const old=variant==='701C',white='#ffffff',black='#000000',navy='#000080',silver='#c0c0c0',shadow='#808080';
      const colors=['#ec3918','#6cbe23','#0078cf','#ffc400'];
      if(variant==='20'){
        art+='<defs><linearGradient id="sky95" x2="0" y2="1"><stop stop-color="#7197c4"/><stop offset=".69" stop-color="#c5e0f9"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>';
        rect(0,0,640,480,'url(#sky95)');
        for(let i=0;i<80;i++) {
          const x=(i*67)%700,y=(i%2===0?102:320)+Math.round(51*Math.sin(i*2.7)+33*Math.cos(x/73));
          art+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(27+i%7*8)+'" ry="'+(11+i%6*4)+'" fill="white" opacity=".077"/>';
        }
        art+='<g transform="translate(250 90) rotate(-17) skewX(-5)">';
        const wave=x=>12*Math.sin((x-30)*Math.PI/70);
        for(let i=0;i<4;i++) {
          const x=(i%2)*70,y=(i>>1)*65;
          const path='M'+x+' '+(y+wave(x))+'q35 '+(x?-12:12)+' 70 '+(wave(x+70)-wave(x))+'v65q-35 '+(x?-12:12)+' -70 '+(wave(x)-wave(x+70))+'Z';
          art+='<path d="'+path+'" stroke="#000" stroke-width="10" fill="'+colors[i]+'"/>';
        }
        for(let j=0;j<9;j++)for(let i=1;i<9;i++){
          const x=-i*16,y=j*16+wave(x);
          rect(x,y,14-i,14-i,(j===0||j===4||j===8||i%3===0)?black:colors[j<4?0:2]);
        }
        art+='</g>';
        txt('Microsoft',113,273,3.8,black);txt('Windows',107,310,8.2,black);txt('95',464,310,8.2,'#164580');
        rect(0,460,640,20,'#315291');for(let j=0;j<24;j++)rect(75+j*8,460,8,20,'rgb('+(35+4*j)+','+(86+6*j)+','+(144+4*j)+')');
        break;
      }
      const relief=(x,y,a,b,inset=false)=>{
        rect(x,y,a,b,silver);
        move(x,y+b,'V'+y+'h'+a,inset?shadow:white,2);
        move(x,y+b,'h'+a+'v-'+b,inset?white:black,2);
      };
      function win(x,y,a,b,title,body) {
        relief(x,y,a,b);rect(x+4,y+4,a-8,b-8,body);rect(x+4,y+4,a-8,21,navy);
        if(old) {
          center(title,x+a/2,y+9,1.62,white);relief(x+5,y+5,18,18);rect(x+9,y+13,10,2,black);
        } else {
          rect(x+9,y+8,15,12,silver);rect(x+11,y+10,11,7,paper);txt(title,x+32,y+9,1.55,white);
        }
        for(let j=0;j<(old?2:3);j++) {
          const xx=x+a-23-j*18;
          relief(xx,y+6,15,15);const sym=old?(j?'l4 4 4-4':'l4 -4 4 4'):['l8 8m0-8l-8 8','h8v8h-8Z','m0 8h8'][j];
          move(xx+3,y+(old?14:10),sym,black,1.8);
        }
      }
      const app=(x,y,i)=>{
        rect(x+2,y+3,33,30,shadow);
        if(i===0||i===1){
          rect(x,y,35,31,black);rect(x+1,y+1,33,29,i===0?'#ffe86c':silver);
          if(i===0){rect(x+1,y+1,12,4,'#e28a16');move(x+1,y+11,'h33',black);rect(x+13,y+10,8,5,navy);}
          else for(let j=0;j<4;j++){rect(x+5+7*j,y+4,2,22,navy);rect(x+3+7*j,y+6+4*(j%3),6,7,'#eb2824');}
        }else if(i===4){
          rect(x,y,34,31,black);txt('C:>',x+2,y+10,1.55,white);
        }else{
          rect(x,y,32,28,white);border(x,y,32,28,black);rect(x+1,y+1,30,5,navy);
          icon(x+6,y+7,i,1.04,black);
        }
      };
      if(old){
        win(18,21,605,433,'Program Manager','#acacac');
        rect(22,46,597,21,white);txt('File   Options   Window   Help',34,51,1.45,black);
        win(44,82,551,218,'Main',white);
        ['File Manager','Control Panel','Print Manager','Clipboard','MS-DOS Prompt','Windows Setup','Read Me','PIF Editor'].forEach((s,i)=>{
          const x=114+i%4*135,y=124+86*(i>>2);app(x-16,y,i);
          if(!i)rect(x-53,y+39,106,17,navy);
          center(s,x,y+43,1.37,i?black:white);
        });
        ['Accessories','Games','Startup','Applications'].forEach((s,i)=>{
          const x=116+i*134;app(x-16,347,5+i);center(s,x,390,1.37,black);
        });
      }else{
        ['My Computer','Recycle Bin','My Briefcase'].forEach((s,i)=>{
          const y=21+i*85;
          if(!i){
            relief(32,y,38,28);rect(37,y+4,29,19,black);rect(40,y+6,24,14,'#146e93');relief(29,y+29,44,6);
          }else if(i===1){
            rect(38,y+3,27,30,white);border(38,y+3,27,30,black);rect(35,y+2,33,4,silver);center('R',51,y+12,1.96,'#248637');
          }else{rect(35,y+9,32,20,'#b88d53');icon(33,y-1,2,2,black);}
          center(s,51,y+43,1.32,white);
        });
        const x=122,a=w-174;
        win(x,53,a,290,'My Computer',white);rect(x+4,78,a-8,25,silver);
        txt('File   Edit   View   Help',x+11,85,1.38,black);rect(x+5,103,a-10,2,shadow);
        ['3 1/2 Floppy','(C:)','Control Panel','Printers','Dial-Up','Briefcase'].forEach((s,i)=>{
          const gap=(a-36)/4,cx=Math.round(x+18+gap*(.5+i%4)),y=126+87*(i>>2);
          if(i<2){
            relief(cx-18,y+15,37,16);rect(cx-13,y+20,26,3,black);rect(cx+9,y+26,5,3,'#168021');
            if(!i){rect(cx-11,y-1,23,20,navy);rect(cx-7,y,15,7,silver);rect(cx-7,y+11,15,7,white);}
          }else app(cx-16,y,[0,0,1,2,4,0][i]);
          center(s,cx,y+40,1.31,black);
          if(i===0||i===4)center(i===0?'(A:)':'Networking',cx,y+53,1.31,black);
        });
        relief(x+5,317,a-10,20,true);txt('6 object(s)',x+12,322,1.19,black);
        rect(0,451,w,29,silver);rect(0,451,w,2,white);relief(3,455,71,22);
        colors.forEach((v,i)=>rect(10+(i%2)*8,459+(i>>1)*8,7,7,v));
        txt('Start',31,461,1.35,black);relief(83,455,170,22,true);txt('My Computer',100,461,1.35,black);
        relief(w-90,455,87,23,true);txt('10:20 AM',w-79,461,1.34,black);
      }
      break;
    }

    // fine 36
    // applicazioni
    default: throw Error('Schermata non prevista per '+id);
  }
  return '<svg width="100" height="100" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-label="'+label+'"><defs>'+font.defs()+'</defs>'+art+'</svg>';
}
