// Ricostruzioni originali a griglia. Un pixel del MODE 12 copre due linee fisiche.
import {fixed} from './screen-type.mjs';

export function armMode(id,key) {
  if (!/^(arthur|riscos)/.test(key)) return;
  const [name,w,h]={
    arthur:['Arthur Desktop',640,256],riscos2:['RISC OS 2',640,256],
    riscos3:['RISC OS 3',640,480],riscos31:['RISC OS 3.1',640,480],
    riscosTV:['RISC OS 3.1',640,256],riscos35:['RISC OS 3.5',800,600],
    riscos36:['RISC OS 3.6',800,600],riscos37:['RISC OS 3.7',800,600],riscos38:['Ursula 3.80 · simulazione',800,600]
  }[key];
  return {key,w,h,label:name+' · '+w+' × '+h+(id==='Acorn_A4'?' · LCD 16 grigi':'')};
}

export function armScreen(id,key) {
  const {w,h,label}=armMode(id,key),arthur=key==='arthur',old=key==='riscos2',lcd=id==='Acorn_A4';
  const sy=h===256?2:1, H=h*sy, type=fixed('acorn',8);
  const black='#111111',white='#ffffff',paper='#dddddd',blue=arthur?'#222288':'#0066bb';
  const desk=arthur?'#0000aa':'#777777',bar=arthur?'#ffbb55':'#bbbbbb';
  const palette=['#ffffff','#dddddd','#bbbbbb','#999999','#777777','#555555','#333333','#000000','#004499','#eeee00','#00bb33','#dd0000','#eeeedd','#559944','#ffbb00','#22ccee'];
  let art='';
  function rect(x,y,a,b,f,s='none'){art+='<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" fill="'+f+'" stroke="'+s+'"/>'}
  function text(s,x,y,mid=false){art+='<g transform="translate('+Math.round(x)+' '+Math.round(y)+') scale(1 2)">'+type.text(s,0,0,1,black,mid)+'</g>'}
  function frame(x,y,a,b,t){
    rect(x+4,y+4,a,b,'#444444');rect(x,y,a,b,paper,black);
    rect(x,y,a,21,bar,black);text(t,x+a/2,y+4,true);
    for (const i of [x,x+20,x+a-20])rect(i,y,20,21,bar,black);
    text('X',x+26,y+4);rect(x+5,y+9,10,3,black);rect(x+a-15,y+5,10,10,'none',black);
    rect(x+a-20,y+21,20,b-21,bar,black);rect(x+a-18,y+42,16,b*.43,white,black);
    text('^',x+a-14,y+24);text('v',x+a-14,y+b-36);
    rect(x,y+b-18,a,18,bar,black);rect(x+20,y+b-16,a*.6,14,white,black);
    text('<',x+5,y+b-16);text('>',x+a-33,y+b-16);
  }
  function icon(x,y,t,k) {
    if(k==='folder'){
      rect(x-15,y+4,15,8,blue,black);rect(x-17,y+9,34,21,'#00bbff',black);rect(x-15,y+11,30,3,'#77eeff');
    }else if(k==='disk'){
      rect(x-23,y+7,46,22,'#eecc88',black);rect(x-19,y+13,26,10,black);rect(x+13,y+20,6,4,'#dd2222');
    }else if(k==='acorn'){
      for(let j=0;j<12;j++){const r=Math.round(11*Math.sin((j+1)*.2));rect(x-r,y+2*j,2*r,2,'#00882c')}
      rect(x-12,y+19,24,2,black);rect(x+1,y+24,4,5,'#007700');
    }else{
      rect(x-15,y+1,30,30,white,black);
      for(let j=0;j<5;j++)rect(x-11+j*5,y+5+j*3,4,20-j*3,palette[8+(j+k)%8]);
      rect(x-11,y+25,20,2,black);
    }
    if(t)text(t,x,y+34,true);
  }
  function colours(x,y){
    frame(x,y,148,220,'Palette');
    for(let j=0;j<3;j++){rect(x+6,y+29+j*14,115,8,white,black);rect(x+7,y+30+j*14,91-j*21,6,blue)}
    palette.forEach((f,i)=>rect(x+6+i%4*29,y+75+Math.floor(i/4)*24,29,24,f));
    text('Bor Ms1 Ms2',x+17,y+179);
  }
  rect(0,0,w,H,desk);rect(0,H-59,w,59,arthur?'#ddbb88':paper,black);
  if(key==='riscos38') {
    for(let i=0;i<5;i++) for(let j=0;j<6;j++) {
      const x=i*168-76*(j%2),y=20+j*92;
      icon(x+25,y,'','acorn');text('PHOEBE',x+46,y+6);text('2 1 0 0',x+46,y+26);
    }
  }
  const floppy=/A30[015]|A310|A410/.test(id)&&!id.endsWith('3020');
  if(!floppy)icon(48,H-56,'HardDisc4','disk');
  icon(floppy?38:124,H-56,':0','disk');
  if(!old&&!arthur)icon(floppy?110:192,H-56,'Apps',3);
  icon(w-78,H-50,'',4);icon(w-30,H-50,'','acorn');
  if(arthur) {
    frame(12,18,189,264,'Floppy :0');icon(52,56,'NewFile',3);
    frame(12,294,189,144,'Note-Pad');frame(210,18,141,219,'');
    rect(218,47,105,24,white,black);text('0',306,52);
    [...'789/456*123-0.=+'].forEach((s,i)=>{const x=218+i%4*27,y=78+Math.floor(i/4)*33;rect(x,y,24,30,white,blue);text(s,x+8,y+7)});
    frame(211,250,138,169,'Clock');art+='<circle cx="271" cy="320" r="44" fill="white"/><path d="M247 300L271 320L257 345" stroke="#222" fill="none" stroke-width="3"/>';
    text('10:37:00',236,378);colours(358,18);
    frame(357,265,261,165,'Diary');text('June 1987',389,310);
  }else{
    const x=Math.round(w*.2),y=Math.round(H*.18);
    frame(x,y,363,240,floppy?'ADFS::0.$':'ADFS::HardDisc4.$');
    ['Apps','Games','Public','System','Draw','Fonts','Tools','Work'].forEach((t,i)=>icon(x+45+i%4*82,y+43+Math.floor(i/4)*78,t,'folder'));
    if(old){
      frame(25,249,153,154,'ADFS');['Name disc','Dismount','Format','Backup','Verify'].forEach((t,i)=>text(t,36,278+20*i));
    }else{
      frame(38,42,318,188,'Resources:$.Apps');
      ['!Alarm','!Calc','!Chars','!Edit','!Draw','!Help','!Paint','!Print'].forEach((t,i)=>icon(78+i%4*73,70+Math.floor(i/4)*64,t,i));
      colours(w-160,54);
    }
  }
  if(/^riscos3[5678]$/.test(key)){
    frame(365,304,352,157,'About this computer');
    icon(414,350,'','acorn');
    text(key==='riscos38'?'Ursula 3.80':'RISC OS '+label.split(' ')[2],460,351);
    text('Acorn Computers',460,380);
  }
  art+='<path d="M330 277v28l7 -7 7 11 5 -3 -7 -12h10Z" fill="white" stroke="black"/>';
  if(lcd) art=art.replace(/#([0-9a-f]{6})/gi,(_,hex)=>{
    const l=Math.round((.299*parseInt(hex.slice(0,2),16)+.587*parseInt(hex.slice(2,4),16)+.114*parseInt(hex.slice(4),16))/17);
    return '#'+[31+12*l,39+12*l,45+12*l].map(c=>c.toString(16)).join('');
  }).replaceAll('fill="white"','fill="#d3dbe1"');
  return '<svg x="-261" y="-193" width="522" height="386" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-label="'+label+'"><defs>'+type.defs()+'</defs><g transform="scale(1 '+1/sy+')">'+art+'</g></svg>';
}
