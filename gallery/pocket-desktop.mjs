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
  Psion_Series5_5mx: ["epoc", 640, 240, "EPOC · System", "#b0bca1", "5"],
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
    // applicazioni
    default: throw Error('Schermata non prevista per '+id);
  }
  return '<svg width="100" height="100" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-label="'+label+'"><defs>'+font.defs()+'</defs>'+art+'</svg>';
}
