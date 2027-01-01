// Esempi di interfaccia e sessioni dimostrative alla risoluzione logica.
import {fixed} from './screen-type.mjs';

const externalDisplays=new Set([
  "IBM_PS2_53", "IBM_PS2_56_SLC", "IBM_PS2_76", "IBM_PS2_77", "IBM_PS2_85", "IBM_PS2_E", "IBM_PS2_57_Ultimedia", "IBM_PS2_56_486", "IBM_PS2_35_SLC",
  "Tandy_1000_SL", "Tandy_1000_TL", "Tandy_1000_PC_1000", "Tandy_1000_SL_2", "Tandy_1000_SL_E", "Tandy_1000_TL_2", "Tandy_1000_TL_3", "Tandy_1000_RL", "Tandy_1000_RL_HD", "Tandy_2000", "Tandy_3000",
  "NEC_PC6001_Originale", "NEC_PC6001_mkII", "Fujitsu_FM8", "NEC_PC6601SR", "Fujitsu_FM77_FM77", "Fujitsu_FM77_FM77AV", "Fujitsu_FM77_FM77AV40", "Fujitsu_FMR50",
  "Compaq_Deskpro_386_8086", "Compaq_Deskpro_386_286",
  // monitor esterni
]);

export const percorsi = {
  Olivetti_Envision_P75: ["olipilot", 640, 480, "OliPilot · Ingresso", "#ebe2d5", ""],
  Be_BeBox: ["be", 800, 600, "BeOS · Tracker", "#285592", ""],
  Canon_Cat: ["cat", 640, 344, "Cat · Ambiente di scrittura", "#d4e4cc", ""],
  HP_Integral: ["hpux", 512, 255, "HP-UX · Personal Applications Manager", "#352310", ""],
  Nokia_9000: ["nokia", 640, 200, "GEOS · Telephone", "#a0ae83", ""],
  Sony_PCG_C1: ["vaio", 1024, 480, "Windows 98 · Smart Capture", "#297f80", ""],
  Compaq_iPAQ_H3650: ["ipaq", 240, 320, "Pocket PC · Today", "#ffffff", ""],
  Sharp_Zaurus_SLC700: ["zaurus", 640, 480, "Qtopia · E-mail", "#ececec", ""],
  Sony_CLIE_UX50: ["clie", 480, 320, "Palm OS · CLIÉ Mail", "#f9f9ff", ""],
  Sega_SC3000_Nero: ["sega", 256, 192, "BASIC Level III · Esempio", "#18379e", ""],
  Sega_SC3000_Bianco: ["sega", 256, 192, "BASIC Level III · Esempio", "#18379e", ""],
  Sega_SC3000_Rosso: ["sega", 256, 192, "BASIC Level III · Esempio", "#18379e", ""],
  Sega_SC3000_HNero: ["sega", 256, 192, "BASIC Level III · Esempio", "#18379e", ""],
  Sega_SC3000_HBianco: ["sega", 256, 192, "BASIC Level III · Esempio", "#18379e", ""],
  Memotech_MTX512: ["mtx", 256, 192, "MTX BASIC · Esempio", "#1a3490", ""],
  NEC_PC8001: ["pc8001", 640, 200, "N-BASIC · Esempio", "#14191e", ""],
  Fujitsu_FM7: ["fm7", 640, 200, "F-BASIC · Esempio", "#10141b", ""],
  Coleco_ADAM: ["adam", 256, 192, "SmartWriter · Typewriter", "#e6e5d7", ""],
  Science_of_Cambridge_MK14: ["mk14", 256, 38, "SC/MP · Monitor esadecimale", "#260c13", ""],
  MOS_KIM1: ["kim1", 240, 45, "KIM · Indirizzo e dato", "#230d15", ""],
  Processor_Technology_Sol20: ["sol", 512, 208, "SOLOS · Terminale", "#102520", ""],
  Olivetti_P6060: ["p6060", 256, 16, "Plasma · 32 caratteri", "#280e08", ""],
  Xerox_Star: ["star", 1024, 808, "Star · Documenti e cartelle", "#c1c6c2", ""],
  'IBM_5110_1': ["ibasic", 512, 192, "BASIC · 64 colonne", "#101c1b", ""],
  'IBM_5110_2': ["ibasic", 512, 192, "BASIC · 64 colonne", "#101c1b", ""],
  'IBM_5120': ["ibasic", 512, 192, "BASIC · 64 colonne", "#101c1b", ""],
  'IBM_PS2_25_8086': ["command", 640, 400, "MS-DOS 3.30", "#101923", "#b0d7eb"],
  'IBM_PS2_25_286': ["command", 640, 480, "MS-DOS 5.0", "#101923", "#b0d7eb"],
  'IBM_PS2_25_SX': ["command", 640, 480, "MS-DOS 5.0", "#101923", "#b0d7eb"],
  'IBM_PS2_53': ["command", 640, 400, "MS-DOS 5.00", "#0c1015", "#d8d9d1"],
  'IBM_PS2_56_SLC': ["command", 640, 400, "MS-DOS 5.00", "#0c1015", "#d8d9d1"],
  'IBM_PS2_76': ["command", 640, 400, "MS-DOS 5.00", "#0c1015", "#d8d9d1"],
  'IBM_PS2_77': ["command", 640, 400, "MS-DOS 5.00", "#0c1015", "#d8d9d1"],
  'IBM_PS2_85': ["command", 640, 400, "MS-DOS 5.00", "#0c1015", "#d8d9d1"],
  'IBM_PS2_E': ["command", 640, 400, "MS-DOS 5.00", "#0c1015", "#d8d9d1"],
  'IBM_PS2_57_Ultimedia': ["command", 640, 400, "MS-DOS 5.00", "#0c1015", "#d8d9d1"],
  'IBM_PS2_56_486': ["command", 640, 400, "MS-DOS 5.00", "#0c1015", "#d8d9d1"],
  'IBM_PS2_35_SLC': ["command", 640, 400, "MS-DOS 5.00", "#0c1015", "#d8d9d1"],
  'IBM_PS2_Portable_P70': ["command", 640, 480, "MS-DOS 4.00", "#29141a", "#ea6a26"],
  'IBM_PS2_Portable_P75': ["command", 640, 480, "MS-DOS 5.00", "#29141a", "#ffa55a"],
  'IBM_5140': ["command", 640, 200, "MS-DOS 3.20", "#adb5a0", "#273338"],
  'IBM_PS2_L40SX': ["command", 640, 480, "MS-DOS 5.00", "#a1a79a", "#232a32"],
  'IBM_PS2_CL57SX': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'IBM_PS2_N33SX': ["command", 640, 480, "MS-DOS 5.00", "#a1a79a", "#232a32"],
  'IBM_PS2_N51SX': ["command", 640, 480, "MS-DOS 5.00", "#a1a79a", "#232a32"],
  'IBM_ThinkPad_300': ["command", 640, 480, "MS-DOS 6.00", "#a1a79a", "#232a32"],
  'IBM_ThinkPad_700C_Mono': ["command", 640, 480, "MS-DOS 6.00", "#a1a79a", "#232a32"],
  'IBM_ThinkPad_720C': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'IBM_ThinkPad_750C': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'IBM_ThinkPad_755CD': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'IBM_ThinkPad_760CD': ["winretro", 800, 600, "Windows 95", "#067e7e", ""],
  'IBM_ThinkPad_500': ["command", 640, 480, "MS-DOS 6.00", "#a1a79a", "#232a32"],
  'IBM_ThinkPad_220': ["command", 640, 480, "MS-DOS 6.00", "#a1a79a", "#232a32"],
  'IBM_ThinkPad_850': ["aix", 640, 480, "AIX · aixterm", "#3c5a75", ""],
  'IBM_ThinkPad_360': ["command", 640, 480, "MS-DOS 6.00", "#a1a79a", "#232a32"],
  'IBM_ThinkPad_365XD': ["winretro", 800, 600, "Windows 95", "#067e7e", ""],
  'IBM_ThinkPad_700T': ["penpoint", 640, 480, "PenPoint · Notebook", "#a6ac9c", ""],
  'IBM_ThinkPad701C_S': ["winretro", 640, 480, "Windows 3.11", "#297484", ""],
  'Olivetti_P6066': ["p6060", 256, 16, "Plasma · 32 caratteri", "#280e08", ""],
  'Olivetti_ETV300': ["terminal47", 640, 400, "OLIVETTI ETV 300//   1    DOCUMENTI/   2    ARCHIVIO/   3    STAMPA//   _", "#10211c", "#88f7a5"],
  'Olivetti_M290_S': ["command", 640, 400, "MS-DOS 4.01", "#0c1015", "#d8d9d1"],
  'Olivetti_M380_C': ["command", 640, 400, "MS-DOS 4.01", "#0c1015", "#d8d9d1"],
  'Olivetti_M380_XP': ["command", 640, 400, "MS-DOS 4.01", "#0c1015", "#d8d9d1"],
  'Olivetti_M300_02': ["command", 640, 400, "MS-DOS 4.01", "#0c1015", "#d8d9d1"],
  'Olivetti_M300_05': ["command", 640, 400, "MS-DOS 4.01", "#0c1015", "#d8d9d1"],
  'Olivetti_PCS_286': ["command", 640, 400, "MS-DOS 4.01", "#0c1015", "#d8d9d1"],
  'Olivetti_PCS_386SX': ["command", 640, 400, "MS-DOS 4.01", "#0c1015", "#d8d9d1"],
  'Olivetti_PCS_86': ["command", 640, 400, "MS-DOS 4.01", "#0c1015", "#d8d9d1"],
  'Olivetti_PCS_11': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'Olivetti_M4_464S': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'Olivetti_M111': ["command", 640, 200, "MS-DOS 3.30", "#a0aa98", "#1c3135"],
  'Olivetti_M316': ["command", 640, 480, "MS-DOS 4.01", "#a0aa98", "#1c3135"],
  'Olivetti_Quaderno_33': ["command", 640, 480, "MS-DOS 5.00", "#699ed1", "#233657"],
  'Olivetti_Philos_33_Color': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'Olivetti_Echos_44_Color': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'TRS-80_Model_II': ["tandypro", 640, 240, "TRSDOS-II · 2.0", "#0b1a17", "#e7e9ed"],
  'TRS-80_Model_16': ["tandypro", 640, 240, "TRSDOS · sistema a dischi", "#0b1a17", "#85edb5"],
  'TRS-80_Model_12': ["tandypro", 640, 240, "TRSDOS · sistema a dischi", "#0b1a17", "#85edb5"],
  'TRS-80_Model_16B': ["tandypro", 640, 240, "XENIX · login", "#0b1a17", "#85edb5"],
  'Tandy_6000HD': ["tandypro", 640, 240, "XENIX · login", "#0b1a17", "#85edb5"],
  'TRS-80_Model_100_102': ["tandynote", 240, 64, "TEXT · Articolo", "#aab19a", "102"],
  'TRS-80_Model_100_200': ["tandynote", 240, 128, "Multiplan · Foglio di calcolo", "#aab19a", "200"],
  'Tandy_600': ["tandynote", 480, 128, "MS-DOS · Menu", "#aab19a", "600"],
  'Tandy_1000_SL': ["command", 640, 200, "MS-DOS 3.30", "#0d0f18", "#dedbd1"],
  'Tandy_1000_TL': ["command", 640, 200, "MS-DOS 3.30", "#0d0f18", "#dedbd1"],
  'Tandy_1000_PC_1000': ["command", 640, 200, "MS-DOS 3.30", "#0d0f18", "#dedbd1"],
  'Tandy_1000_SL_2': ["command", 640, 200, "MS-DOS 3.30", "#0d0f18", "#dedbd1"],
  'Tandy_1000_SL_E': ["command", 640, 200, "MS-DOS 3.30", "#0d0f18", "#dedbd1"],
  'Tandy_1000_TL_2': ["command", 640, 200, "MS-DOS 3.30", "#0d0f18", "#dedbd1"],
  'Tandy_1000_TL_3': ["command", 640, 200, "MS-DOS 3.30", "#0d0f18", "#dedbd1"],
  'Tandy_1000_RL': ["command", 640, 200, "MS-DOS 5.00", "#0d0f18", "#dedbd1"],
  'Tandy_1000_RL_HD': ["command", 640, 200, "MS-DOS 5.00", "#0d0f18", "#dedbd1"],
  'Tandy_1000_RLX': ["command", 640, 400, "MS-DOS 5.00", "#0d0f18", "#dedbd1"],
  'Tandy_1000_RLX_HD': ["command", 640, 400, "MS-DOS 5.00", "#0d0f18", "#dedbd1"],
  'Tandy_1000_RSX': ["command", 640, 400, "MS-DOS 5.00", "#0d0f18", "#dedbd1"],
  'Tandy_1000_RSX_HD': ["command", 640, 400, "MS-DOS 5.00", "#0d0f18", "#dedbd1"],
  'Tandy_1400_LT': ["command", 640, 200, "MS-DOS 3.20", "#9ca994", "#223135"],
  'Tandy_2000': ["command", 640, 400, "MS-DOS 2.0", "#0c1015", "#d8d9d1"],
  'Tandy_3000': ["command", 640, 400, "MS-DOS 3.10", "#0c1015", "#d8d9d1"],
  'Tandy_Sensation': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'NEC_PC6001_Originale': ["n60", 320, 200, "N60-BASIC", "#9ad981", "6001"],
  'NEC_PC6001_mkII': ["n60", 320, 200, "N60m-BASIC", "#9ad981", "6001mkII"],
  'Fujitsu_FM8': ["fm7", 640, 200, "F-BASIC", "#10141b", "FM-8"],
  'NEC_PC6601SR': ["n60", 320, 200, "N66SR-BASIC", "#9ad981", "PC-6601SR"],
  'Fujitsu_FM77_FM77': ["fm7", 640, 200, "F-BASIC", "#10141b", ""],
  'Fujitsu_FM77_FM77AV': ["fm7", 640, 200, "F-BASIC", "#10141b", ""],
  'Fujitsu_FM77_FM77AV40': ["fm7", 640, 200, "F-BASIC", "#10141b", ""],
  'Fujitsu_FMR50': ["command", 640, 400, "MS-DOS 3.10", "#0c1015", "#d8d9d1"],
  'Sharp_MZ80A': ["mz50", 320, 200, "IPL · MZ-80A", "#071c18", "MZ-80A"],
  'Sharp_MZ2000': ["mz50", 640, 400, "IPL · MZ-2000", "#071c18", "MZ-2000"],
  'NEC_PC8201A': ["tandynote", 240, 64, "TEXT", "#9ca78c", "102"],
  'NEC_PC8401A': ["mz50", 480, 128, "CP/M 2.2", "#a3ac94", "star"],
  'Toshiba_T1000': ["command", 640, 200, "MS-DOS 2.11", "#a3ac94", "#1c2c32"],
  'Toshiba_T1200': ["command", 640, 200, "MS-DOS 3.30", "#a3ac94", "#1c2c32"],
  'Toshiba_T3100': ["command", 640, 400, "MS-DOS 3.20", "#210806", "#ff632b"],
  'Toshiba_T3200': ["command", 640, 400, "MS-DOS 3.20", "#210806", "#ff632b"],
  'Toshiba_T5100': ["command", 640, 400, "MS-DOS 4.01", "#210806", "#ff632b"],
  'Toshiba_T5200': ["command", 640, 480, "MS-DOS 4.01", "#210806", "#ff632b"],
  'Toshiba_T4400C': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'Toshiba_J3100SS001': ["command", 640, 400, "MS-DOS 3.30", "#808c9c", "#1c2c32"],
  'Toshiba_Libretto_30': ["winretro", 640, 480, "Windows 95", "#067e7e", ""],
  'Toshiba_Libretto_70CT': ["winretro", 640, 480, "Windows 95", "#067e7e", ""],
  'Toshiba_Libretto_110CT': ["winretro", 800, 480, "Windows 95", "#067e7e", ""],
  'Compaq_Portable_Plus': ["command", 640, 200, "MS-DOS 2.11", "#0a1812", "#6bf297"],
  'Compaq_Portable_II': ["command", 640, 200, "MS-DOS 3.10", "#0a1812", "#6bf297"],
  'Compaq_Portable_III': ["command", 640, 400, "MS-DOS 3.31", "#260e07", "#ff7037"],
  'Compaq_Portable_386': ["command", 640, 400, "MS-DOS 3.31", "#260e07", "#ff7037"],
  'Compaq_Portable_486': ["command", 640, 480, "MS-DOS 5.0", "#202227", "#e8e8e8"],
  'Compaq_Portable_486c': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'Compaq_Deskpro_386_8086': ["command", 640, 200, "MS-DOS 3.10", "#101416", "#e2ddd0"],
  'Compaq_Deskpro_386_286': ["command", 640, 200, "MS-DOS 3.10", "#101416", "#e2ddd0"],
  'Compaq_Deskpro_386_386s': ["command", 640, 400, "MS-DOS 3.30", "#101416", "#e2ddd0"],
  'Compaq_Deskpro_386_386_25': ["command", 640, 400, "MS-DOS 3.30", "#101416", "#e2ddd0"],
  'Compaq_Deskpro_386_486_25': ["command", 640, 400, "MS-DOS 4.01", "#101416", "#e2ddd0"],
  'Compaq_Deskpro_386_XL_566': ["winretro", 640, 480, "Windows 3.11", "#067e7e", ""],
  'Compaq_LTE_Original': ["command", 640, 200, "MS-DOS 3.31", "#98a195", "#20292b"],
  'Compaq_LTE_286': ["command", 640, 200, "MS-DOS 3.31", "#98a195", "#20292b"],
  'Compaq_LTE_386s_20': ["command", 640, 400, "MS-DOS 4.01", "#98a195", "#20292b"],
  'Compaq_LTE_Lite_4_25C': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'Compaq_LTE_Elite_4_50CX': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'Compaq_LTE_5000': ["winretro", 640, 480, "Windows 95", "#067e7e", ""],
  'Compaq_Contura_3_25': ["command", 640, 480, "MS-DOS 5.00", "#354153", "#d7e4f3"],
  'Compaq_Contura_Aero_4_25': ["command", 640, 480, "MS-DOS 5.00", "#243458", "#b4c6de"],
  'Compaq_Presario_425': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'Compaq_Presario_433': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'Compaq_Presario_460': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'Compaq_Presario_520CDTV': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'Compaq_Presario_850': ["winretro", 640, 480, "Windows 3.1", "#067e7e", ""],
  'HP_9000_700_712_60': ["ws52", 1280, 1024, "HP-UX · X11", "#39676c", "HP-UX"],
  'HP_9000_700_735': ["ws52", 1280, 1024, "HP-UX · X11", "#39676c", "HP-UX"],
  'HP_9000_700_715': ["ws52", 1280, 1024, "HP-UX · X11", "#39676c", "HP-UX"],
  'HP_9000_425t': ["ws52", 1280, 1024, "HP-UX · X11", "#39676c", "HP-UX"],
  'HP_Visualize_B180L': ["ws52", 1280, 1024, "HP-UX · X11", "#39676c", "HP-UX"],
  'HP_Visualize_C360': ["ws52", 1280, 1024, "HP-UX · X11", "#39676c", "HP-UX"],
  'DEC_VAXstation_2000': ["ws52", 1024, 864, "VAX/VMS · DECwindows", "#627685", "VAX/VMS"],
  'DEC_VAXstation_3100': ["ws52", 1024, 864, "VAX/VMS · DECwindows", "#627685", "VAX/VMS"],
  'DEC_VAXstation_4000_VLC': ["ws52", 1024, 864, "VAX/VMS · DECwindows", "#627685", "VAX/VMS"],
  'DEC_DECstation_3100': ["ws52", 1280, 1024, "ULTRIX · DECwindows", "#495e80", "ULTRIX"],
  'DEC_DECstation_5000_200': ["ws52", 1280, 1024, "ULTRIX · DECwindows", "#495e80", "ULTRIX"],
  'DEC_DECstation_Personal_25': ["ws52", 1280, 1024, "ULTRIX · DECwindows", "#495e80", "ULTRIX"],
  'DEC_AlphaStation_200': ["ws52", 1280, 1024, "Digital UNIX · DECwindows", "#495e80", "Digital UNIX"],
  'DEC_AlphaStation_255': ["ws52", 1280, 1024, "Digital UNIX · DECwindows", "#495e80", "Digital UNIX"],
  // profili
};

export function percorsoMode(id) {
  const [type, w, h, name, paper, variant] = percorsi[id];
  return {type,w,h,paper,variant,label:name+' · '+w+' × '+h};
}

export function percorsoScreen(id) {
  const {type,w,h,paper,variant,label}=percorsoMode(id);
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
  // Le lenti dell’MK14 e le sei custodie del KIM-1 sono disegnate sulla scheda.
  if(type!=='kim1' && type!=='mk14') rect(0,0,w,h,paper);
  switch(type) {
    // inizio 41
    case 'olipilot': {
      // Atrio circolare, pavimento a scacchiera, fontana e porte di OliPilot.
      const poly=(d,c)=>{ art+='<path d="'+d+'" fill="'+c+'"/>'; };
      rect(0,0,w,h,'#97c6eb');
      poly('M0 15Q320 200 640 15V480H0Z','#f1e9d8');
      poly('M0 408Q320 260 640 408V480H0Z','#708b2c');
      for(let j=0;j<3;j++){
        const a=[334,363,409,480],b=[39,49,74,116];
        for(let i=-5;i<5;i++) if((i+j)%2===0){
          const x=320+b[j]*i,y=320+b[j+1]*i;
          if(Math.abs(x-320)<279||j>0)poly('M'+x+' '+a[j]+'h'+b[j]+'L'+(y+b[j+1])+' '+a[j+1]+'H'+y+'Z','#fbf3d9');
        }
      }
      for(let i=0;i<42;i++){
        const x=i*15.25,y=19+x*(640-x)*.00089;
        move(x,y,'q7 25 15 0','#74869b',2);
      }
      ['Studio','Soggiorno','Ragazzi','EXIT'].forEach((s,i)=>{
        const x=[66,213,365,493][i],y=i===0||i===3?137:166;
        const c=['#efaa56','#82c7c0','#ef96a4','#7d9edc'][i];
        art+='<g transform="translate('+x+' '+y+') matrix(1 '+[.27,.09,-.09,-.27][i]+' 0 1 0 0)">';
        rect(-10,-9,105,207,c);rect(0,0,85,192,'#123947');
        rect(4,4,77,185,['#428db7','#25958c','#ad82c2','#5280c0'][i]);
        rect(8,28,69,26,'#eee9d9');center(s,42,36,1.1,'#53382e');
        icon(23,87,[5,3,7,9][i],2,'#efe0d0');rect(70,97,9,10,'#fdeda8',4);art+='</g>';
      });
      art+='<ellipse cx="320" cy="418" rx="83" ry="31" fill="#798597"/><ellipse cx="320" cy="400" rx="84" ry="32" fill="#cfdce3" stroke="#607c92"/><ellipse cx="320" cy="399" rx="71" ry="24" fill="#94bfd0"/>';
      rect(305,323,30,83,'#d7e5ef');rect(320,304,8,105,'#8baabc');
      poly('M246 261H392L361 291H279Z','#becddc');
      for(let i=0;i<13;i++)stroke('M320 299Q'+(246+12*i)+' 180 '+(253+i*11)+' 400','#89bbdf',2);
      break;
    }
    case 'be': {
      const wall='#d8d8d8',gold='#ffd526',black='#161513';
      const box=(x,y,a,b,title)=>{
        rect(x+3,y+3,a,b,'#102345');rect(x,y,a,b,wall);border(x,y,a,b,black);
        rect(x,y-20,155,20,gold,2);border(x,y-20,155,20,black,2);
        border(x+6,y-15,10,10,black);txt(title,x+25,y-15,1.35);
      };
      box(105,79,438,283,'BeBox');rect(109,102,429,255,'#fff');
      txt('File   Edit   Window   Attributes',116,85,1.34);
      ['apps','demos','develop','home','preferences','system'].forEach((name,i)=>{
        const x=161+136*(i%3),y=141+108*Math.floor(i/3);
        rect(x-19,y-4,17,7,'#ebc868');rect(x-19,y,41,26,'#cf974e',2);border(x-19,y,41,26);
        center(name,x,y+34,1.34);
      });
      box(275,325,385,175,'About BeOS');rect(282,332,371,161,'#f8f8f8');
      txt('Be',322,349,7,'#133b98');txt('OS',410,349,7,'#bc2030');
      txt('Be Incorporated',317,430,2);txt('PowerPC 603   66 MHz    x 2',316,463,1.36);
      box(625,49,157,127,'Deskbar');txt('BeOS',654,68,2);txt('Tracker',646,114,1.5);
      box(47,425,168,103,'Pulse');
      for(let j=0;j<2;j++) for(let i=0;i<15;i++)rect(59+10*i,443+40*j,8,25,i<(j?5:12)?'#29984c':'#244532');
      break;
    }
    case 'cat': {
      rect(0,0,w,36,'#425450');txt('1        2        3        4        5        6        7        8',44,9,1.75,paper);
      for(let j=0;j<73;j++)rect(40+j*8,29,1,6,paper);
      txt('Dear Colleague,',44,68,1.55);
      txt('Press either LEAP key and type a few letters.',44,108,1.55);
      txt('The cursor moves to the text you want.',44,129,1.55);
      rect(44,158,9,18);rect(0,h-19,w,19);txt('1     LETTER                         PAGE 1',36,h-15,1.28,paper);
      break;
    }
    case 'hpux': {
      const amber='#ffc637';
      border(2,2,w-4,h-4,amber);rect(4,4,w-8,15,amber);
      txt(' Personal Applications Manager',7,7,1.17,paper);
      ['Files','Editor','Terminal','Calculator','Clock','Preferences','Printer','HP-UX'].forEach((s,i)=>{
        const x=64+(i%4)*126,y=41+Math.floor(i/4)*83;
        icon(x-15,y,[0,1,5,5,7,8,4,2][i],1.85,amber);center(s,x,y+39,1.19,amber);
        rect(i*64+2,235,61,17,amber);center('f'+(i+1),32+i*64,239,1.2,paper);
      });
      break;
    }
    // fine 41
    // inizio 42
    case 'nokia': {
      border(1,1,638,198);border(83,1,425,198);rect(84,2,423,25);
      center('Telephone',296,8,2,paper);txt('GSM',15,12,2);
      icon(27,52,7,1.56);center('12:45',41,92,1.7);
      border(17,135,49,20);rect(66,141,4,9);rect(20,138,39,14);
      for(let j=0;j<5;j++)rect(16+j*11,186-j*4,8,6+j*4);
      txt('Telephone directory',98,40,2);rect(93,64,405,1);
      ['Office','Reception','Service desk','Travel'].forEach((a,i)=>{
        if(i===1)rect(92,99,405,27);
        txt(a,100,77+i*28,2,i===1?paper:ink);txt('555 01'+(10+i),363,77+i*28,2,i===1?paper:ink);
      });
      ['Call','Search','Settings','Close'].forEach((v,i)=>{border(514,5+i*49,120,42,ink,3);center(v,574,18+i*49,2);});
      break;
    }
    case 'vaio': {
      const grey='#c4c4c4',navy='#000081',white='#fff';
      ['Computer','Documents','Internet','Recycle Bin'].forEach((a,i)=>{
        rect(31,i*92+19,40,37,i===1?'#eada74':grey,3);icon(33,18+i*92,i,2,navy);
        center(a,52,64+i*92,1.31,white);
      });
      rect(221,43,614,356,grey);border(221,43,614,356,white);
      rect(225,47,606,25,navy);txt('Smart Capture',239,52,1.7,white);
      for(let i=0;i<3;i++){rect(763+i*22,50,19,18,grey);center(['_','+','X'][i],773+i*22,53,1.5);}
      txt('File     Edit     View     Options     Help',237,79,1.55);
      border(246,108,402,265,ink);rect(247,109,400,263,'#71bce0');
      art+='<circle cx="525" cy="174" r="36" fill="#ffefca"/><path d="M247 289L347 202 365 204 423 254 486 235 568 282 647 263V372H247Z" fill="#4778ab"/><path d="M317 228L347 202 365 204 396 231 355 221Z" fill="#ecf4ff"/>';
      rect(247,304,400,68,'#4184b3');for(let i=0;i<10;i++)rect(490+(i*71)%47,307+6*i,25-i,2,'#b3d8ea');
      ['Still Mode','Effect','Options','Capture'].forEach((a,i)=>{rect(669,121+i*63,142,40,'#4e5476',7);center(a,740,133+i*63,1.83,white);});
      rect(0,444,w,36,grey);border(4,448,89,29,white);txt('Start',18,455,1.95);
      rect(112,448,217,27,'#eee');txt('Smart Capture',125,455,1.64);txt('14:20',944,455,1.63);
      break;
    }
    case 'ipaq': {
      const teal='#246683',navy='#153f69';
      rect(0,0,w,25,navy);txt('Today',27,7,1.68,paper);txt('10:45',182,8,1.35,paper);
      ['#b32327','#56a432','#2464af','#f0c235'].forEach((c,i)=>rect(5+i%2*8,6+Math.floor(i/2)*7,7,6,c));
      rect(0,25,w,49,'#b5dce4');txt('Wednesday',9,32,1.91,navy);txt('28 June 2000',10,53,1.5,navy);
      ['Owner information','No appointments today','No unread messages','No active tasks'].forEach((a,i)=>{
        icon(7,84+43*i,[6,1,2,0][i],1.3,teal);txt(a,39,90+43*i,1.44,navy);rect(7,114+43*i,225,1,'#789296');
      });
      rect(0,293,240,27,'#dcdad4');txt('New',12,300,1.65);icon(208,295,4,1.14,navy);
      break;
    }
    case 'zaurus': {
      const navy='#264a74',gold='#ffd956';
      rect(0,0,w,32,navy);txt('E-mail',13,8,2,'#fff');txt('X',611,8,2,'#fff');
      txt('File     Mail    View    Tools',14,43,2);for(let i=0;i<8;i++)icon(297+i*40,35,i,1.6,navy);
      rect(6,72,626,354,'#fff');border(6,72,626,354,navy);rect(182,72,1,354,navy);
      ['Inbox','Outbox','Sent','Drafts','Trash'].forEach((a,i)=>{icon(22,87+i*34,2,1.35,navy);txt(a,58,92+i*34,1.9);});
      rect(183,73,448,32,'#d5e0eb');txt('From             Subject',195,80,2);
      rect(183,106,448,31,gold);txt('Team             Meeting notes',195,113,2);txt('Support          Welcome',195,145,2);
      rect(0,441,w,39,'#c7d7e3');for(let i=0;i<5;i++)icon(8+i*46,446,i,1.59,navy);txt('21:17',543,453,2,navy);
      break;
    }
    case 'clie': {
      const blu='#283d96';
      rect(0,0,w,25,blu);txt('Edit',9,5,2,paper);txt('11:26',388,6,1.7,paper);
      ['To:     Kim','CC:','BCC:','Subject: Tomorrow'].forEach((a,i)=>{txt(a,13,35+i*28,2);rect(8,56+i*28,435,1,'#9b9dbe');});
      rect(6,143,439,3,blu);txt('Kim,',10,157,2);txt('Can we meet tomorrow to',10,186,2);txt('discuss the proposal?',10,211,2);rect(266,210,2,20);
      ['Send','Draft','Insert','Cancel'].forEach((a,i)=>{border(5+100*i,279,94,34,blu,9,2);center(a,52+100*i,288,2);});
      for(let i=0;i<8;i++){rect(452,27+36*i,26,34,'#cdd3e0');icon(455,35+i*36,i,1.1,blu);}
      break;
    }

    // fine 42
    // inizio 43
    case 'sega':
    case 'mtx': {
      const col='#faf9e6',sega=type==='sega';
      const word=sega?'SEGA SC-3000':'MEMOTECH MTX';
      const base=sega?'BASIC Level III':'MTX BASIC';
      txt(base,12,10,1.23,col);txt('Ready',12,29,1.18,col);
      txt('10 PRINT "'+word+'"',12,46,1.18,col);txt('20 GOTO 10',12,60,1.18,col);
      txt('LIST',12,80,1.18,col);txt('10 PRINT "'+word+'"',12,95,1.18,col);txt('20 GOTO 10',12,109,1.18,col);
      txt('Ready',12,134,1.18,col);rect(12,149,7,9,col);
      break;
    }
    case 'pc8001':
    case 'fm7': {
      const nec=type==='pc8001',white='#e1e6e2';
      txt(nec?'N-BASIC':'F-BASIC',12,7,1.12,white);txt('Ok',12,21,1.12,white);
      txt('10 FOR I=1 TO 7',12,35,1.12,white);txt('20 COLOR I',12,46,1.12,white);
      txt('30 PRINT "'+(nec?'NEC PC-8001':'FUJITSU FM-7')+'"',12,57,1.12,white);
      txt('40 NEXT I',12,68,1.12,white);txt('RUN',12,81,1.12,white);
      ['#647ed8','#e3635b','#bf73c2','#49be67','#59c4c5','#f2dc67',white].forEach((a,i)=>{
        txt(nec?'NEC PC-8001':'FUJITSU FM-7',12,93+10*i,1.12,a);
      });
      txt('Ok',12,168,1.12,white);rect(12,179,7,8,white);
      break;
    }
    case 'adam': {
      const dark='#1b2635';
      rect(0,0,w,h,dark);rect(5,5,246,139,paper,1);
      txt('ADAM',13,17,1.32,dark);txt('SmartWriter',13,34,1.16,dark);
      rect(13,50,6,9,dark);rect(6,123,244,1,dark);
      txt('1....:....2....:....3....:....4',12,130,1.16,dark);
      center('TYPEWRITER',128,150,1.23,paper);
      ['I','II','III','IV','V','VI'].forEach((v,i)=>{
        rect(6+i*41,168,38,18,paper);center(v,25+i*41,173,1,dark);
      });
      break;
    }

    // fine 43
    // inizio 44
    case 'mk14':
    case 'kim1': {
      const mk=type==='mk14';
      const glyphs=['00111111','00000110','01011011','01001111','01100110','01101101',
        '01111101','00000111','01111111','01101111','01110111'];
      const value=mk?'0010  33':'0200A9';
      // Il KIM-1 separa indirizzo e dato. Centri in mm dal bordo sinistro.
      const centriKIM=[137.27,148.02,158.84,169.61,183.58,194.39];
      for(let i=0;i<value.length;i++){
        const x=mk ? i*32+16 : (centriKIM[i]-132)*w/67.5;
        const mask=value[i]===' '?0:parseInt(glyphs[parseInt(value[i],16)],2);
        art+='<g transform="translate('+x+' '+(h/2)+') skewX(-5)'+(mk?' scale(.78 1)':'')+'">';
        ['M-6 -13H6','M8 -11V-2','M8 2V11','M-6 13H6','M-8 2V11','M-8 -11V-2','M-6 0H6'].forEach((d,j)=>{
          if(mask&(1<<j)){
            stroke(d,'#7c1523',6);stroke(d,'#ee322b',3.3);stroke(d,'#ffb294',1.25);
          }else stroke(d,'#48171e',2.2);
        });
        art+='</g>';
      }
      break;
    }
    case 'p6060': {
      const message='Select OPTION:(1,2,3)?';
      for(let j=0;j<message.length;j++){
        txt(message[j],3+8*j,4,1,'#ff8935');
      }
      rect(4+message.length*8,12,6,1,'#ff8935');
      break;
    }
    case 'sol': {
      const green='#85f7b7';
      ['>DU 0100 011F','0100  21 00 CC 36 53 23 36 4F 23 36 4C C9 00 00 00 00',
        '0110  00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00','>'].forEach((a,i)=>txt(a,2,6+i*13,1.31,green));
      rect(11,45,7,10,green);
      break;
    }
    case 'star': {
      const black='#161c1f',white='#eff0e8',grey='#b2b8b2';
      art+='<defs><pattern id="stars" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0h1v1H0ZM2 2h1v1H2Z" fill="#141819"/></pattern></defs>';
      rect(0,0,w,h,'url(#stars)');
      rect(4,4,1016,41,white);border(4,4,1016,41,black,1,2);
      txt('Desktop',17,16,2,black);txt('27 Apr 1981   9:41',785,16,2,black);
      rect(29,93,633,669,black);rect(21,83,633,669,white);border(21,83,633,669,black,1,3);
      rect(22,84,630,35,grey);
      txt('Close    Paginate',37,94,1.82);txt('Project report',315,94,1.92);
      rect(21,119,633,2,black);rect(621,122,1,631,black);
      border(628,172,18,384,black);rect(628,180,18,79,black);txt('1',632,134,2);
      center('OFFICE SYSTEMS',324,174,3.8,black);center('Technical report',324,222,2,black);
      rect(89,259,469,2,black);
      for(let col=0;col<2;col++)for(let line=0;line<28;line++){
        if(col && line<16) continue;
        if(line%9===8) continue;
        const x=89+250*col,y=291+14*line;
        const lineWidth=line%9===7?146:211;
        for(let l=0;l<lineWidth;l+=17){
          const m=7+((l+line*5)%8);
          rect(x+l,y,m,4,black);
          if((l+line)%3===1)rect(x+l+3,y-2,1,2,black);
        }
      }
      border(342,288,212,182,black,0,2);
      for(let i=0;i<5;i++){border(358+35*i,414-i*26,24,29+i*26,black,0,2);rect(360+35*i,416-i*26,20,25+i*26,i%2?grey:'url(#stars)');}
      txt('Figure 1',392,484,1.72,black);
      center('1',321,713,1.52,black);
      const file=(x,y,name,dir=false)=>{
        art+='<g transform="translate('+x+' '+y+')">';
        art+='<path d="'+(dir?'M0 9H31L39 0H77V63H0Z':'M6 0H55L70 15V75H6ZM55 0V15H70')+'" fill="'+white+'" stroke="'+black+'" stroke-width="3"/>';
        center(name,38,dir?29:33,1.28,black);art+='</g>';
      };
      ['Reports','Office','Archive','Memo','Letter','Budget','Graph','Notes','Draft','Mail','In Box','Out Box'].forEach((v,i)=>file(712+i%3*98,85+Math.floor(i/3)*121,v,i<3||i>8));
      file(708,672,'Printer',true);file(823,672,'Files',true);file(923,672,'Waste');
      art+='<path d="M688 556v48l14-10 14 19 8-7-13-19h16Z" fill="'+white+'" stroke="'+black+'" stroke-width="3"/>';
      break;
    }

    // fine 44
    case 'ibasic':
    case 'command':
    case 'terminal47': {
      const c=variant||'#dcebcf', basic=type==='ibasic';
      const textRows=basic?['    LOAD','    0100 FOR I=1 TO 5','    0110 PRINT I,I*I','    0120 NEXT I','    0130 END','    RUN','          1         1','          2         4','          3         9','          4        16','          5        25','    END','    _']:
        type==='terminal47'?label.split(' · ')[0].split('/'):
        ['','C:\\>VER','',''+label.split(' · ')[0].replace('DOS ','DOS Version '),'','C:\\>DIR','',' Volume in drive C is SYSTEM',' Directory of C:\\','','COMMAND  COM','AUTOEXEC BAT','CONFIG   SYS','DOS          <DIR>','','C:\\>_'];
      const size=Math.max(1,Math.floor(w/382));
      const dy=h/(basic?16:h<120?8:25);
      art+='<g transform="scale(1 '+(dy/(size*10))+')">';
      textRows.forEach((s,i)=>txt(s,size*4,(i+.16)*10*size,size,c));
      art+='</g>';
      break;
    }
    case 'winretro':
    case 'penpoint':
    case 'aix': {
      const pen=type==='penpoint',unix=type==='aix';
      const modern=label.includes('95')||label.includes('98');
      const white=pen?'#d8dcc7':'#ffffff',face=pen?'#a1a494':'#c3c4c6',blue=pen?'#353b38':'#02087d';
      const win=(x,y,a,b,title,body)=>{
        rect(x+3,y+3,a,b,'#101019');
        rect(x,y,a,b,face);
        border(x,y,a,b,'#12151c',0,1.3);
        rect(x+4,y+4,a-8,20,blue);
        center(title,x+a/2,y+7,2,white);
        rect(x+5,y+5,18,17,face);
        move(x+9,y+13,'h10',ink,2);
        [0,1].forEach(i=>{rect(x+a-43+19*i,y+5,18,17,face);move(x+a-38+i*19,y+13,'h8',ink,1.3)});
        rect(x+5,y+26,a-10,b-32,body);
      };
      if(pen){
        win(33,21,w-71,h-47,'Notebook',white);
        txt('Page     Edit     View     Arrange     Help',51,54,2);
        for(let i=0;i<11;i++){move(55,100+i*29,'h500','#83877a',1);rect(564,87+i*29,23,20,face,3);}
        txt('Table of Contents',77,108,3);txt('1   Notes',77,170,2);txt('2   Calendar',77,228,2);
        stroke('M80 279q22 15 46-17t35 2q-9 24-37 52q40-43 75-44',ink,2.4);
      }else if(unix){
        win(50,39,w-108,h-133,'aixterm','#141726');
        ['AIX Version 4','','$ uname -s','AIX','$ ls','bin      dev      home     tmp      usr','$ _'].forEach((s,i)=>txt(s,67,86+i*24,2,'#dde4df'));
        rect(110,h-67,w-220,51,face,3);for(let i=0;i<8;i++)icon(126+45*i,h-57,i,1.18);
      }else{
        const x=36,y=28;
        win(x,y,w-72,h-98,modern?'My Computer':'Program Manager',modern?white:face);
        rect(x+6,y+26,w-84,22,white);
        txt(modern?'File   Edit   View   Help':'File   Options   Window   Help',x+15,y+29,2,'#080809');
        if(!modern)win(66,98,w-132,Math.min(203,h-174),'Main',white);
        const icons=modern?['Drive A','Drive C','Control Panel','Printers']:['File Manager','Control Panel','Print Manager','Clipboard','MS-DOS Prompt','Windows Setup'];
        icons.forEach((s,i)=>{
          const dx=modern?116+i*131:138+(i%4)*120,dy=modern?104:140+Math.floor(i/4)*75;
          rect(dx-17,dy,34,27,'#9295ac');rect(dx-15,dy+2,29,23,white);
          icon(dx-13,dy+3,i,1,blue);
          if(!i)rect(dx-41,dy+32,82,13,blue);
          center(s,dx,dy+34,1,i?ink:white);
        });
        if(modern){rect(0,h-31,w,31,face);border(3,h-28,77,24,'#434346');txt('Start',11,h-24,2);txt('12:00',w-51,h-21,1)}
        else ['Accessories','Games','Startup'].forEach((s,i)=>{icon(83+101*i,h-134,i+2,1.17);center(s,96+101*i,h-100,1)});
        stroke('M381 255v25l7-7 6 10 4-2-6-10h10Z',ink,2);
      }
      break;
    }
    case 'tandypro': {
      const unix=label.includes('XENIX'), c=variant;
      const lines=unix?['XENIX SYSTEM V','','login: ']:['R A D I O   S H A C K   T R S - 8 0','','TRSDOS','', 'DATE (MM/DD/YY) ? '];
      lines.forEach((s,j)=>txt(s,10,12+15*j,1.4,c));
      rect(10+lines.at(-1).length*8.4,12+15*(lines.length-1),7,11,c);
      break;
    }
    case 'tandynote': {
      if(variant==='102'){
        ['FIELD NOTES','', 'The observatory opens at sunset.', 'First light on the new telescope','is scheduled for Saturday.'].forEach((s,j)=>txt(s,0,j*8,1));
        rect(156,32,5,7);
        ['Find','Load','Save',' ','Copy','Cut',' ','Menu'].forEach((s,j)=>{if(s!==' '){rect(j*30,56,28,8);txt(s,j*30+1,56,1,paper);}});
      }else if(variant==='200'){
        rect(0,0,240,8);txt('       1       2       3       4',0,0,1,paper);
        for(let j=1;j<=12;j++){rect(0,j*8,17,8);txt(String(j).padStart(2,' '),0,j*8,1,paper);}
        ['     JAN     FEB     MAR','      14      17      23','      28      12      19','      42      29      42'].forEach((s,j)=>txt(s,18,8+j*8,1));
        rect(18,40,47,8);txt('COMMAND: Alpha Blank Copy Delete Edit',0,105);txt('R5C1                         MULTIPLAN',0,120);
      }else{
        rect(0,0,w,9);txt(' TANDY 600                          MENU',0,1,1,paper);
        ['Word','Multiplan','Calendar','File','Telecom','System'].forEach((s,i)=>{if(!i)rect(17,21,76,10);txt(s,21,22+i*12,1,i?ink:paper);});
        txt('Select an application',6,117);
      }
      break;
    }

    case 'n60': {
      const c='#183f23';
      const rom=variant==='6001'?'N60':variant==='6001mkII'?'N60m':'N66SR';
      [rom+'-BASIC','Ok','10 FOR I=1 TO 8','20 PRINT I,I*I','30 NEXT I','RUN'].forEach((s,j)=>txt(s,5,4+j*10,1,c));
      for(let j=1;j<=8;j++)txt(' '+j+'       '+j*j,5,54+j*10,1,c);
      txt('Ok',5,144,1,c);
      rect(5,154,6,8,c);
      break;
    }
    case 'mz50': {
      const star=variant==='star',z=w===640?2:1, c=star?ink:'#87ebac';
      const lines=star?['CP/M  Version 2.2','','A>']:variant==='MZ-80A'?['** MONITOR **','*L','LOADING  BASIC']:['IPL is looking for a program','on the CMT.'];
      lines.forEach((s,j)=>txt(s,6,4+j*z*10,z,c));
      break;
    }

    case 'ws52': {
      const hp=variant==='HP-UX', digital=variant==='Digital UNIX', vms=variant==='VAX/VMS';
      const base=hp?'#91b6b8':digital?'#a1a1b3':'#bcbdbf',bar=hp?'#415879':'#406395';
      function window52(title,x,y,a,b,inside){
        rect(x+7,y+7,a,b,'#111a2b',3);
        rect(x,y,a,b,base,3);
        stroke('M'+x+' '+(y+b)+'v-'+b+'h'+a,'#edf5ff',2);
        rect(x+6,y+5,a-12,31,bar);
        center(title,x+a/2,y+12,2,'#fbfff7');
        [11,a-28].forEach(dx=>{rect(x+dx,y+11,16,16,base);rect(x+dx+3,y+15,10,3,'#334252');});
        rect(x+8,y+40,a-16,b-48,inside);
      }
      window52(hp?'HP VUE - File Manager':digital?'File Manager':'Session Manager',36,32,w-72,193,'#e1e3e1');
      txt('Session    Applications    Options    Help',58,83,2);
      for(let j=0;j<6;j++){
        rect(70+j*134,123,52,43,'#3b4c6a',1);
        rect(73+j*134,116,22,10,'#829fb8');rect(73+j*134,121,46,36,'#829fb8');
        txt(['home','bin','lib','local','share','user'][j],75+j*134,177,1.9);
      }
      window52(variant+' - '+(vms?'DECterm':'Terminal'),100,266,w*.63,436,'#f5f4e9');
      const lines=vms?['$ SHOW TIME','','$ DIRECTORY','','  LOGIN.COM     NOTES.TXT     DEMO.DIR','','$']:['$ uname -s',variant,'$ pwd',hp?'/users/guest':'/usr/users/guest','$ ls','bin      demo      notes      src','$'];
      lines.forEach((s,j)=>txt(s,128,330+j*27,2.4));
      rect(158,490,14,23);
      window52('Clock',w-246,346,208,233,'#deded7');
      const cx=w-142,cy=478;
      art+='<circle cx="'+cx+'" cy="'+cy+'" r="78" fill="#fcfcfa" stroke="#24304b" stroke-width="4"/>';
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6;rect(cx+Math.sin(a)*67-2,cy+Math.cos(a)*67-2,5,5);
      }
      move(cx-28,cy-24,'l28 24l53 -33',ink,5);
      move(cx,cy,'l-20 53','#983536',2);
      if(hp||digital){
        rect(w/2-350,h-137,700,110,base,3);
        for(let i=0;i<10;i++){
          const x=w/2-340+i*69;rect(x,h-122,58,77,'#516979',3);
          rect(x+3,h-119,52,71,'#bec2bf',2);icon(x+11,h-104,i%5,2);
        }
      }
      break;
    }

    // applicazioni
    default: throw Error('Schermata non prevista per '+id);
  }
  // I CRT della collezione usano un'apertura centrata. I pannelli integrati
  // e i due schermi creati per Envision e BeBox hanno coordinate da 0 a 100.
  const standardCRT=externalDisplays.has(id)||['sega','pc8001','fm7','mtx','adam','sol'].includes(type);
  const bezel=standardCRT ? '<rect x="-261" y="-193" width="522" height="386" rx="18" fill="'+paper+'"/>' : '';
  const aperture=standardCRT ? 'x="-226" y="-166" width="452" height="332"' : 'width="100" height="100"';
  return bezel+'<svg '+aperture+' viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-label="'+label+'"><defs>'+font.defs()+'</defs>'+art+'</svg>';
}
