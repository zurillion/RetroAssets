// Versione, larghezza, altezza, scena e documento. Una scelta per disegno,
// anche quando la macchina condivide lo schermo con un altro modello.
export const systems = {
  Macintosh_Quadra_630: ["7.1.2P", 640, 480, "paint", "Orchard"],
  Macintosh_Centris_660AV: ["7.1", 640, 480, "movie", "Movie Capture"],
  Macintosh_Centris_650: ["7.1", 832, 624, "chart", "Sales"],
  Macintosh_Centris_610: ["7.1", 640, 480, "finder", "System Folder"],
  Macintosh_128K: ['1.0',512,342,'paint','Mountains'],
  Macintosh_Plus_Beige: ['3.0',512,342,'write','MacWrite'],
  Macintosh_512Ke: ['3.2',512,342,'finder','Utilities'],
  Macintosh_Plus_Platino: ['4.0',512,342,'calc','Accounts'],
  Macintosh_SE_Dual: ['4.0',512,342,'finder','Work Disk'],
  Macintosh_SE_HD: ['4.0',512,342,'write','Project Notes'],
  Macintosh_SE30: ['6.0.3',512,342,'paint','High Sierra'],
  Macintosh_SE_FDHD: ['6.0.3',512,342,'calc','Budget'],
  Macintosh_Classic: ['6.0.7',512,342,'write','Letter'],
  Macintosh_ClassicII: ['7.0.1',512,342,'finder','Control Panels'],
  Macintosh_II: ['4.1',640,480,'paint','First Light'],
  Macintosh_IIx: ['6.0.1',640,480,'calc','Expenses'],
  Macintosh_IIcx: ['6.0.3',640,480,'finder','Utilities'],
  Macintosh_IIci: ['6.0.4',640,870,'write','Page Layout'],
  Macintosh_IIfx: ['6.0.5',1152,870,'spread','Two Pages'],
  Macintosh_IIsi: ['6.0.7',640,480,'chart','Sales'],
  Macintosh_LC_originale: ['6.0.7',512,384,'paint','Sunrise'],
  Macintosh_LC_II: ['7.0.1',512,384,'finder','School'],
  Macintosh_Quadra_700: ['7.0.1',640,870,'write','Newsletter'],
  Macintosh_Quadra_900: ['7.0.1',832,624,'chart','Production'],
  Macintosh_Quadra_950: ['7.0.1',832,624,'paint','Pacific'],
  Macintosh_IIvi: ['7.1',640,480,'finder','Applications'],
  Macintosh_IIvx: ['7.1',640,480,'calc','Studio'],
  Macintosh_LC_III: ['7.1',640,480,'chart','Science'],
  Macintosh_Quadra_800: ['7.1',832,624,'write','Design'],
  Macintosh_Color_Classic: ['7.1',512,384,'paint','Alpine Lake'],
  Macintosh_LC_520: ['7.1',640,480,'write','Class Notes'],
  Macintosh_Quadra_840AV: ['7.1',640,480,'movie','Movie Capture'],
  Macintosh_Quadra_660AV: ['7.1',640,480,'wave','Sound Input'],
  Macintosh_LC_IIIPlus: ['7.1',640,480,'paint','Orchard'],
  Macintosh_LC_475: ['7.1',640,480,'calc','Homework'],
  Macintosh_Quadra_605: ['7.1',640,480,'chart','Quarterly'],
  Macintosh_Quadra_610: ['7.1',640,480,'finder','System Folder'],
  Macintosh_Quadra_650: ['7.1',832,624,'finder','Control Panels'],
  Macintosh_Color_ClassicII: ['7.1',512,384,'finder','Projects'],
  Macintosh_TV: ['7.1',640,480,'movie','Television'],
  Macintosh_LC_550: ['7.1',640,480,'finder','Library'],
  Macintosh_LC_575: ['7.1',640,480,'wave','Sound'],
  Macintosh_LC_580: ['7.5',640,480,'notes','School'],
  Power_Macintosh_5200: ['7.5.1',640,480,'movie','Field Trip'],
  Power_Macintosh_5300: ['7.5.1',800,600,'notes','Projects'],
  Power_Macintosh_5400_120: ['7.5.3',800,600,'paint','Wildflowers'],
  Macintosh_Performa_5400_180: ['7.5.3',800,600,'movie','Home Movies'],
  Power_Macintosh_5400_180: ['7.5.3',832,624,'wave','Recording'],
  Power_Macintosh_5500_225: ['7.5.5',832,624,'notes','Design'],
  Power_Macintosh_5500_275: ['7.5.5',800,600,'chart','Portfolio'],
  Twentieth_Anniversary_Macintosh: ['7.6.1',800,600,'wave','Sound Studio'],
  Power_Macintosh_G3_AIO: ['8.1',832,624,'finder','Applications']
};

export function profile(id) {
  const [version,w,h,scene,document] = systems[id];
  const mono = h === 342 || h === 870;
  const system = (parseFloat(version) >= 7.6 ? 'Mac OS ' : 'System ') + version;
  const label = system + ' · ' + w + ' × ' + h + (mono ? ' · B/N' : ' · Colore');
  return {id,version,system,w,h,scene,document,mono,label};
}
