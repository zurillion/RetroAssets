// Le dimensioni sono quelle del raster. Sui CRT i pixel non sono sempre quadrati.
export const stations = {
  Amiga_1000: ['C1080','Workbench 1.0',640,200,'Preferences'],
  Amiga_500_Prima_serie: ['C1081','Workbench 1.2',640,256,'Utilities'],
  Amiga_500: ['C1084','Workbench 1.3',640,256,'Demos'],
  Amiga_500_A500: ['C1084','Workbench 1.3',640,256,'System'],
  Amiga_500_Plus: ['C1084','Workbench 2.04',640,256,'Prefs'],
  Amiga_2000: ['C1084','Workbench 1.2',640,200,'System'],
  Amiga_2000_1500: ['C1084','Workbench 1.3',640,256,'Tools'],
  Amiga_2000_2500: ['C1084','Workbench 1.3',640,200,'Utilities'],
  Amiga_3000: ['C1950','Workbench 2.0',640,400,'System'],
  Amiga_3000_T: ['C1950','Workbench 2.04',640,400,'Utilities'],
  Amiga_3000_UX: ['C1950','Amiga UNIX · X11',640,400,'amix'],
  Amiga_600: ['C1084','Workbench 2.05',640,256,'Storage'],
  Amiga_600_HD: ['C1084','Workbench 2.05',640,256,'System'],
  Amiga_1200: ['C1084','Workbench 3.0',640,256,'Utilities'],
  Amiga_1200_HD: ['C1084','Workbench 3.0',640,256,'Tools'],
  Amiga_4000: ['C1960','Workbench 3.0',640,480,'Prefs'],
  Amiga_4000_030: ['C1960','Workbench 3.0',640,480,'System'],
  Amiga_4000_T: ['C1960','Workbench 3.1',640,480,'Tools'],
  Commodore_CDTV: ['CBlack','CDTV · CD Player',320,256,'CDTV'],
  Amiga_CD32: ['CBlack','CD32 · CD Player',320,256,'CD32'],
  Atari_ST_520ST: ['SC1224','TOS 1.00',320,200,'DESKTOP'],
  Atari_ST_260ST: ['SC1224','TOS 1.00',640,200,'SYSTEM'],
  Atari_ST_520STplus: ['SM124','TOS 1.00',640,400,'DOCUMENT'],
  Atari_ST_520STM: ['SC1224','TOS 1.00',320,200,'PAINT'],
  Atari_ST_520STF: ['SC1224','TOS 1.00',640,200,'UTILS'],
  Atari_ST_1040STF: ['SM124','TOS 1.00',640,400,'MIDI'],
  Atari_ST_520STFM: ['SC1224','TOS 1.02',320,200,'PICTURES'],
  Atari_ST_1040STFM: ['SC1224','TOS 1.02',640,200,'SAMPLES'],
  Atari_ST_520STE: ['SC1435','TOS 1.06',320,200,'SOUND'],
  Atari_ST_1040STE: ['SC1435','TOS 1.06',640,200,'MUSIC'],
  Atari_Mega_ST_ST2: ['SM124','TOS 1.02',640,400,'FONTS'],
  Atari_Mega_ST_ST4: ['SM124','TOS 1.02',640,400,'PUBLISH'],
  Atari_Mega_ST_1: ['SM124','TOS 1.04',640,400,'TEXT'],
  Atari_Mega_ST_2: ['SM124','TOS 1.04',640,400,'LAYOUT'],
  Atari_Mega_ST_4: ['SM124','TOS 1.04',640,400,'SCORES'],
  Atari_Mega_STE: ['SC1435','TOS 2.05',640,200,'CONTROL'],
  Atari_TT030: ['PTC1426','TOS 3.01',640,480,'TTDESK'],
  Atari_Falcon030: ['PTC1426','TOS 4.02',640,480,'AUDIO'],
  Atari_ATW800: ['ATW','Helios · X11',640,480,'helios'],
  Atari_STacy_1: [null,'TOS 1.04',640,400,'STACY'],
  Atari_STacy_2: [null,'TOS 1.04',640,400,'SEQUENCE'],
  Atari_STacy_4: [null,'TOS 1.04',640,400,'STUDIO'],
  Atari_ST_Book: [null,'TOS 2.06',640,400,'NOTES'],
  Atari_Portfolio: [null,'DIP DOS 2.11',240,64,'DOS']
};

const names = {
  C1080:'Commodore Amiga 1080', C1081:'Commodore Amiga 1081', C1084:'Commodore 1084S', CBlack:'Commodore 1084S-D2 nero',
  C1950:'Commodore 1950', C1960:'Commodore 1960', SC1224:'Atari SC1224',
  SM124:'Atari SM124', SC1435:'Atari SC1435', PTC1426:'Atari PTC1426', ATW:'CRT RGB per ATW800'
};
export const retroDisplays = {};
for (const [id,[display]] of Object.entries(stations)) {
  if (!display) continue;
  retroDisplays[display] ??= {name:names[display],models:[]};
  retroDisplays[display].models.push(id);
}
