import { macType } from './mac-type.mjs';

// Pixel rettangolari. La trasformazione fisica è applicata al vetro in power.mjs.
export function lisaDesktop(scene) {
  const {text,defs}=macType();
  const box=(x,y,w,h,fill='#fff',stroke='#000')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}"/>`;
  const line=(x,y,w,h=1)=>box(x,y,w,h,'#000','none');
  const label=(s,x,y)=>`<g transform="translate(${x} ${y}) scale(1.42 1)">${text(s,0,0)}</g>`;
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const disk=(x,y)=>box(x,y,42,27)+box(x+8,y,25,11)+box(x+7,y+17,28,10)+line(x+13,y+20,17);
  let s=box(0,0,720,364,'url(#lisa-gray)');
  if(scene==='lisaBoot'){
    s+=box(98,92,524,98)+label('Startup from',118,101)+disk(154,133)+disk(281,133)+box(405,132,54,23)+line(412,140,38)+box(524,134,25,22)+line(534,125,4,10);
    s+=box(277,129,50,35,'none');
  } else {
    const calc=scene==='lisaCalc';
    s+=box(0,0,720,17)+label(calc?'File/Print    Edit    Select    Format    Calculate':'File/Print    Edit    Search    Type Style    Format    Page Layout',20,4);
    s+=box(34,37,582,285,'#000')+box(31,35,582,285)+box(31,35,582,16,'url(#lisa-lines)')+box(208,35,229,16)+label('Untitled',284,38)+box(32,52,580,13)+box(596,65,17,255,'url(#lisa-gray)')+box(596,66,17,32)+box(32,307,564,13,'url(#lisa-gray)')+box(48,307,89,13);
    if(calc){
      s+=label('A1',42,54)+repeat(6,i=>line(75+86*i,66,1,241)+label('ABCDEF'[i],109+86*i,70));
      s+=repeat(13,i=>line(32,83+18*i,564)+label(String(i+1),42,87+18*i));
      ['Month','Sales','Costs','Total'].forEach((v,i)=>s+=label(v,82+i*86,87));
      ['Jan','Feb','Mar','Apr','May','Jun'].forEach((v,i)=>s+=label(v,82,105+18*i)+label(String(320+35*i),184,105+18*i)+label(String(130+20*i),270,105+18*i)+label(String(190+15*i),356,105+18*i));
      s+=box(76,84,86,17,'none')+box(77,85,84,15,'none');
    }else{
      s+=label('Ruler',44,54)+label('M E M O R A N D U M',206,88)+line(91,106,447);
      ['To:       Office Staff','From:     Administration','Date:     January 19, 1983','','The new office is ready.','Please review the attached report.'].forEach((v,i)=>s+=label(v,94,125+i*21));
      s+=line(94,253,2,13);
    }
    s+=box(658,35,43,23)+line(664,44,31)+label('Disk',658,63)+disk(658,106)+label('Diskette',636,137)+box(661,305,34,29)+line(656,302,44,3)+repeat(4,i=>line(667+i*7,310,1,18))+label('Wastebasket',604,340);
  }
  return '<defs><pattern id="lisa-gray" width="2" height="2" patternUnits="userSpaceOnUse">'+box(0,0,2,2,'#fff','none')+line(0,0,1)+line(1,1,1)+'</pattern><pattern id="lisa-lines" width="2" height="3" patternUnits="userSpaceOnUse">'+box(0,0,2,3,'#fff','none')+line(0,0,2)+'</pattern>'+defs()+'</defs><g id="scrivania" shape-rendering="crispEdges">'+s+'</g>';
}
