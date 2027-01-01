import {pocket} from './pocket-desktop.mjs';
import {gameSystems} from './console-systems.mjs';

export const home = {};
export const homeDisplays = {};
// Senza display esterno. Il pannello porta direttamente lo stato di servizio.
pair(null,null,{server:'Apple_Network_Server_500_132 Apple_Network_Server_700at150MHz Apple_Network_Server_700at200MHz Apple_Xserve_G4 Apple_Xserve_G4_Slot_Load Apple_Xserve_G4_Cluster Apple_Xserve_G5 Apple_Xserve_G5_Cluster'});

// Abbinamenti illustrativi. Il profilo video resta legato alla macchina.
function pair(display, name, profiles) {
  const models=[];
  for(const [scene,list] of Object.entries(profiles)) {
    for(const id of list.split(' ')) {
      if(home[id]) throw new Error('Doppio profilo '+id);
      home[id]=scene;
      models.push(id);
    }
  }
  if(display) {
    const group=homeDisplays[display] ??= {name,models:[]};
    group.models.push(...models);
  }
}
pair(null,null,{
  petOrig: 'Commodore_PET_2001_Sanyo Commodore_PET_2001_Blue Commodore_PET_2001_Black',
  petJapan: 'Commodore_PET_2001_JP'
});
pair(null,null,{
  petN8: 'Commodore_PET_2001N_8N Commodore_CBM_3008',
  petN16: 'Commodore_PET_2001N_16N Commodore_CBM_3016',
  petN32: 'Commodore_PET_2001N_32N Commodore_CBM_3032',
  petNBusiness: 'Commodore_PET_2001B'
});
pair(null,null,{
  petFour8: 'Commodore_CBM_4008',
  petFour16: 'Commodore_CBM_4016 Commodore_PET_4016',
  petFour32: 'Commodore_CBM_4032',
  petFourB: 'Commodore_CBM_4032B'
});
pair(null,null,{
  pet80: 'Commodore_CBM_8096SK_Filetti Commodore_CBM_8096SK_CBM Commodore_MMF_9000',
  petPascal: 'Commodore_SuperPET'
});
pair(null,null,{
  b710: 'Commodore_CBM_128_80',
  b720: 'Commodore_CBM_256_80'
});
pair(null,null,{occ1:'Osborne_1_Beige Osborne_1_A',occ2:'Osborne_Executive',occ4:'Osborne_Vixen'});
pair(null,null,{green:'Commodore_Educator_64',pet:'Commodore_Educator_64_4064 Commodore_Educator_64_PET',sx:'Commodore_SX-64'});
pair('CBM1702','Commodore 1702',{
  b128:'Commodore_B128',
  cbm:'Commodore_64 Commodore_64_Silver_Label Commodore_64_Aldi',
  cart:'Atari_800',atari:'Atari_800XL',test:'Atari_1200XL'
});
pair('CBM1701','Commodore 1701',{vic:'Commodore_VIC-20_Computer Commodore_VIC-20_Eurostile Commodore_VIC-20_Strisce Commodore_VIC-20_VC_Color Commodore_VIC-20_VC_Strisce Commodore_VIC-20_VIC_Color'});
pair('CBM1802','Commodore 1802',{ted:'Commodore_16 Commodore_116',plus:'Commodore_Plus_4',cbm:'Commodore_64_C Commodore_64_C_seconda_serie Commodore_64_G'});
pair('CBM1901','Commodore 1901',{c128:'Commodore_128',vdc:'Commodore_128_D Commodore_128_DCR'});
// Il pannello binario è l'interfaccia di base. Nessun CRT di serie.
pair(null,null,{model100:'TRS-80_Model_100',hx20:'Epson_HX20',t1100:'Toshiba_T1100',tp700:'IBM_ThinkPad_700C',kay:'Kaypro_II'});
pair(null,null,{panel:'Olivetti_P101 R2E_Micral_N',alto:'Xerox_Alto',ibm5100:'IBM_5100',hp85:'HP_85'});
pair(null,null,{panel:'Kenbak_1'});
pair(null,null,{panel:'MITS_Altair_8800 IMSAI_8080'});
pair(null,null,{om10:'Olivetti_M10',om21:'Olivetti_M21',om15:'Olivetti_M15',om15plus:'Olivetti_M15Plus'});
pair('Olivetti20','Olivetti M20 · 12″',{om20:'Olivetti_M20'});
pair('Salotto41','Televisore a colori 4:3',{percorso:'Olivetti_Envision_P75'});
pair('SVGA41','SVGA 17″',{percorso:'Be_BeBox'});
pair(null,null,{percorso:'Canon_Cat HP_Integral'});
pair(null,null,{percorso:'Nokia_9000 Sony_PCG_C1 Compaq_iPAQ_H3650 Sharp_Zaurus_SLC700 Sony_CLIE_UX50'});
pair(null,null,{percorso:'Science_of_Cambridge_MK14 MOS_KIM1 Olivetti_P6060 Xerox_Star'});
pair(null,null,{pocket:Object.keys(pocket).join(' ')});
pair(null,null,{z88:'Cambridge_Z88'});
pair(null,null,{quaderno:'Olivetti_Quaderno'});
pair('Olivetti28','Olivetti DSM 2812 · 12″ bianco',{om28:'Olivetti_M28'});
pair('Olivetti240','Olivetti M240 · CRT verde',{om240:'Olivetti_M240'});
pair('Olivetti24','Olivetti M24 · 12″',{om24:'Olivetti_M24'});
pair('ProdestPC1','Olivetti Prodest · verde',{opc1:'Olivetti_Prodest_PC1'});
pair('KX14','Sony KX-14CP1',{mxjp:'Sony_HBF1XD',mxwx:'Panasonic_FSA1WX',mxgt:'Panasonic_FSA1GT'});
pair('IBM5151','IBM 5151 Monochrome Display',{iPC:'IBM_5150'});
pair('IBM5153','IBM 5153 Color Display',{iXT:'IBM_5160'});
pair('IBM5154','IBM 5154 Enhanced Color Display',{iAT:'IBM_5170'});
pair('IBM4863','IBM 4863 PCjr Color Display',{iJR:'IBM_PCjr_4860'});
pair(null,null,{iPT:'IBM_5155'});
pair('IBM8513','IBM 8513',{psmc:'IBM_PS2_30',psvga:'IBM_PS2_50 IBM_PS2_60',ps70:'IBM_PS2_70'});
pair('IBM8514','IBM 8514',{ps386:'IBM_PS2_80'});
pair(null,null,{mz80b:'Sharp_MZ80B'});
pair('Sharp1D22','Sharp MZ-1D22',{mz2500:'Sharp_MZ2500'});
pair(null,null,{mz80:'Sharp_MZ80K'});
pair('SharpX1','Sharp X1 · TV a colori',{sx1:'Sharp_X1'});
pair('Sharp68','Sharp · multisync X68000',{sx68:'Sharp_X68000'});
pair('Sharp608','Sharp CZ-608D-H · 14″',{sxvi:'Sharp_CompactXVI'});
pair('IRISColor','Silicon Graphics Color Monitor',{pi35:'SGI_Personal_IRIS_4D35',iris:'SGI_Indigo'});
pair('SGIIndy','Silicon Graphics Granite e IndyCam',{indy:'SGI_Indy'});
pair('SGIColor','Silicon Graphics Granite',{teal:'SGI_Indigo2',impact:'SGI_Indigo2Impact',o2:'SGI_O2'});
pair('SunMono','Sun Monochrome',{sun3:'Sun_3_60'});
pair('SunColor','Sun Color Monitor',{ss1:'Sun_SPARCstation_1',ipc:'Sun_SPARCstation_IPC'});
pair('SunGDM','Sun GDM-20D10',{ss10:'Sun_SPARCstation_10',ss20:'Sun_SPARCstation_20',ultra:'Sun_Ultra_1'});
pair('MonitorIII','Apple Monitor III',{sos:'Apple_III',sosPlus:'Apple_IIIPlus'});
pair('AppleRGBGS','AppleColor RGB Monitor',{gs:'Apple_IIGS Apple_IIGS_Woz'});
pair('SanyoVM','Sanyo · video monocromatico',{percorso:'Processor_Technology_Sol20',woz:'Apple_1',a2plus:'Apple_IIPlus Apple_IIPlus_J_Plus Apple_IIPlus_Bell_Howell Apple_IIPlus_Europlus'});
pair('AppleII','Apple Monitor II',{apple:'Apple_IIe Apple_IIe_Enhanced Apple_IIe_Platinum'});
pair('AppleIIc','Apple Monitor IIc',{compact:'Apple_IIc'});
pair('AppleColorIIc','AppleColor Composite Monitor IIc',{color:'Apple_IIc_Plus'});
pair('DM602','Commodore DM602-00E',{b610:'Commodore_CBM_610'});
pair(null,null,{b710:'Commodore_CBM_710',b720:'Commodore_CBM_720'});
pair(null,null,{pet40:'Commodore_PET_4032',pet80:'Commodore_CBM_8032 Commodore_CBM_8096 Commodore_CBM_8032SK Commodore_CBM_8296 Commodore_CBM_8296D'});
pair(null,null,{pcw8256:'Amstrad_PCW_8256',pcw9512:'Amstrad_PCW_9512'});
pair('CM14','Amstrad CM14',{cpcplus:'Amstrad_CPC_464Plus Amstrad_CPC_6128Plus'});
pair('CTM644','Amstrad CTM 644',{cpc664:'Amstrad_CPC_664',cpc6128:'Amstrad_CPC_6128'});
pair('CTM640','Amstrad CTM 640',{cpc:'Amstrad_CPC_464 Amstrad_CPC_472_ES',cpc664:'Amstrad_CPC_472_UK'});
pair('Domesday','BBC Colour Monitor',{domesday:'BBC_Master_AIV'});
pair('Soundcolor','TV a colori Soundcolor',{pc128:'Olivetti_Prodest_PC_128'});
pair('Prodest12','Olivetti Prodest 12″ monocromatico',{prodest:'Olivetti_Prodest_PC_128S'});
pair('Cub','Microvitec Cub',{dosplus:'BBC_Master_512',usbasic:'BBC_Export_US',bbc:'BBC_Export_DE BBC_Master_Compact BBC_Master_ET BBC_Master_Turbo BBC_Master_128 BBC_Bplus_128 BBC_Bplus_64 BBC_Model_A BBC_Micro',electron:'Acorn_Elk_Plus3 Acorn_Elk_Plus1 Acorn_Electron'});
pair(null,null,{p2c:'Philips_P2000C'});
pair('NECColor','NEC · CRT a colori',{percorso:'NEC_PC8001',pc88:'NEC_PC8801mkIISR',pc98:'NEC_PC9801'});
pair('FMTColor','FM TOWNS · CRT a colori',{fmt:'Fujitsu_FMTowns_1989'});
pair(null,null,{cpPort:'Compaq_Portable'});
pair('Compaq386','Compaq · Monitor a colori',{cp386:'Compaq_Deskpro_386'});
pair('TandyCM','Tandy · Color Monitor',{ta1000:'Tandy_1000'});
pair('AmstradPC','Amstrad · PC 1512 a colori',{am1512:'Amstrad_PC1512DD Sinclair_PC500 Amstrad_PC1512DD_SD',amHD:'Amstrad_PC1512DD_HD10 Amstrad_PC1512DD_HD20'});
pair('ElektronikaTV','Elektronika · Monitor monocromatico',{bk10:'Elektronika_BK0010'});
pair('GradienteCRT','Gradiente · Monitor a colori',{msx:'Gradiente_Expert_XP800'});
pair('MicrobeeCRT','Microbee · CRT monocromatico',{pc85:'Microbee_PC85'});
pair('AmstradVGA','Amstrad · VGA',{amVga:'Sinclair_APC386SX'});
pair('AmstradColour','Amstrad · RGB a colori',{am20:'Sinclair_PC200 Amstrad_PC20'});
pair('AmstradEGA','Amstrad · PC-ECD',{amEga:'Amstrad_PC1640_SD Amstrad_PC1640_DD',amHD640:'Amstrad_PC1640_HD20 Amstrad_PC1640_HD30'});
pair(null,null,{ppc:'Amstrad_PPC512_S Amstrad_PPC512_D Amstrad_PPC640_S Amstrad_PPC640_D'});
pair(null,null,{pcw8512:'Amstrad_PCW_8512',pcw9256:'Amstrad_PCW_9256',
  pcw9512:'Amstrad_PCW_9512Plus Amstrad_PCW_10',anne:'Amstrad_PCW_16'});
pair('MegaPC','Amstrad · Dual Sync',{megaPC:'Amstrad_MegaPC'});
pair('BabyVGA','Amstrad · VGA compatto',{amVga:'Amstrad_PC4386SX'});
pair(null,null,{integra:'Amstrad_Integra',dot83:'Computer_Devices_DOT'});
pair(null,null,{
  nc100:'Amstrad_NC100', nc150:'Amstrad_NC150', nc200:'Amstrad_NC200',
  alt:'Amstrad_ALT286 Amstrad_ALT386SX', acl:'Amstrad_ACL386SX', anb:'Amstrad_ANB386SX', pda600:'Amstrad_PDA600'
});
pair('AmPC2','Amstrad · VGA serie 2000',{
  amDisk:'Amstrad_PC1000_1286 Amstrad_PC1000_1386 Amstrad_PC2000_2086S',
  amVga:'Amstrad_PC2000_2086HD Amstrad_PC2000_2286 Amstrad_PC2000_2386 Amstrad_PC3000_3086 Amstrad_PC3000_3286 Amstrad_PC3000_3386SX'
});
pair('AmPC5','Amstrad · VGA analogico',{amFive:'Amstrad_PC5000_5086 Amstrad_PC5000_5286',amWin31:'Amstrad_PC8486'});
pair('AmPC7','Amstrad · SVGA serie 7000',{amDesktop:'Amstrad_PC7000_7286 Amstrad_PC7000_7386SX',amWin31:'Amstrad_PC7000_7486SLC'});
pair('AmPC9','Amstrad · SVGA',{amWin31:'Amstrad_PC6486SX Amstrad_PC9000_9486 Amstrad_PC9000_9555i'});
pair('Multimedia9','Amstrad · SVGA e diffusori',{amWin31:'Amstrad_PC9000_9486i'});
pair('CM8500','Philips CM 8500',{vg5:'Philips_VG5000_Philips Philips_VG5000_Radiola Philips_VG5000_Schneider',p2m:'Philips_P2000M',pYes:'Philips_YES',msx:'Philips_VG-8020 Philips_VG-8020_Phonola Philips_VG-8010_Philips Philips_VG-8010_Phonola Philips_VG-8010_FR',
  mx16:'Philips_VG-8000_Philips Philips_VG-8000_Phonola'});
pair('CM8833','Philips CM8833',{percorso:'Fujitsu_FM7',
  nmsXT:'Philips_NMS9100_XT_9105 Philips_NMS9100_XT_9110 Philips_NMS9100_XT_9111',
  nmsAT:'Philips_NMS9100_AT_9120 Philips_NMS9100_AT_9126',
  mxplain:'Philips_NMS8220',mxjp:'Philips_VG-8235_Philips Philips_VG-8235_Phonola',
  mxnl:'Philips_NMS8245_Philips Philips_NMS8245_Phonola Philips_NMS8250 Philips_NMS8250_8255 Philips_NMS8280_Philips Philips_NMS8280_Phonola Philips_NMS8280_Singolo',ab:'ZX_Spectrum_Plus2_AB',disk:'ZX_Spectrum_Plus3',atari:'Atari_65XE Atari_130XE Atari_800XE'});
pair('Vision','Sinclair Vision QL',{ql:'Sinclair_QL'});
pair('Ferguson','Ferguson TX',{percorso:'Memotech_MTX512',p2t:'Philips_P2000T',mz721:'Sharp_MZ721',mz821:'Sharp_MZ821',ep64:'Enterprise_64',ep128:'Enterprise_128',oric:'Oric-1',atmos:'Oric_Atmos',dragon:'Dragon_32 Dragon_64',ace:'Jupiter_Ace',uk:'ZX_Spectrum_48K ZX_Spectrum_Issue_1 ZX_Spectrum_Plus ZX_Spectrum_Portogallo DK_Tronics Timex_Computer_2048',menu:'ZX_Spectrum_128K ZX_Spectrum_128K_Colori_48K',tape:'ZX_Spectrum_Plus2',timex:'Timex_Computer_2068_Black Timex_Computer_2068_Silver'});
pair('RadioShack','Radio Shack TRS-80 Video Display',{level1:'TRS-80_Model_I',level2:'TRS-80_Model_I_Keypad TRS-80_Expanded'});
pair('TIColor','Texas Instruments PHA4100A',{ti:'TI-99_4A'});
pair('Trinitron','Sony Trinitron',{percorso:'Sega_SC3000_Nero Sega_SC3000_Bianco Sega_SC3000_Rosso Sega_SC3000_HNero Sega_SC3000_HBianco Coleco_ADAM',mxsony:'Sony_HB75P',mxyam:'Yamaha_CX5M',integer:'Apple_II',vic:'Commodore_VIC-20_1001 Commodore_VIC-20_PET',max:'Commodore_MAX_Machine',memo:'Atari_400',atari:'Atari_600XL Atari_XEGS',coco:'TRS-80_Color_Computer_1 TRS-80_Color_Computer_1_Logo_SX',extended:'TRS-80_Color_Computer_2 TRS-80_Color_Computer_2_64K TRS-80_White TRS-80_TDP100 TRS-80_CoCo2_US_Melted TRS-80_CoCo2_US_Full TRS-80_CoCo2_US_Tandy',mc10:'TRS-80_MC10',timex:'Timex_Sinclair_2068'});
pair('Portable','TV portatile B/N da 12 pollici',{atom:'Acorn_Atom',zx80:'ZX80',zx81:'ZX81 Timex_Sinclair_1000 Timex_Sinclair_1500'});

pair('AKF12','Acorn AKF12',{"arthur": "Acorn_Archimedes_A305 Acorn_Archimedes_A310 Acorn_Archimedes_A440", "riscos2": "Acorn_Archimedes_A410rev1 Acorn_Archimedes_A420rev1 Acorn_Archimedes_A440rev1 Acorn_A3000 Acorn_Archimedes_A540"});

pair('AKF18','Acorn AKF18',{"riscos3": "Acorn_A5000"});

pair(null,null,{"riscos3": "Acorn_A4"});

pair('AKF52','Acorn AKF52',{"riscos31": "Acorn_A3010 Acorn_A3020 Acorn_A4000"});

pair('AKF60','Acorn AKF60',{"riscos35": "Acorn_RiscPC_600 Acorn_RiscPC_Duo600", "riscos36": "Acorn_RiscPC_700 Acorn_A7000", "riscos37": "Acorn_RiscPC_StrongARM Acorn_A7000plus"});

pair('Peritel','monitor RGB Péritel',{strat:'Oric_Telestrat',"mo5":"Thomson_MO5_Gomma Thomson_MO5_Meccanico Thomson_MO5_Platini Thomson_MO5E_Export Thomson_MO5E_Etendu", "mo5nr":"Thomson_MO5NR", "to7": "Thomson_TO7", "to70": "Thomson_TO770_Gomma Thomson_TO770_Meccanico"});

pair('ThomsonRGB','Thomson RGB a colori',{"mo6": "Thomson_MO6", "to8": "Thomson_TO8", "to8d": "Thomson_TO8D", "to9":"Thomson_TO9", "to9p":"Thomson_TO9plus"});

pair('NeXTMega','NeXT MegaPixel Display 17″',{"nx10": "NeXT_Computer", "nx20": "NeXTcube NeXTstation", "nx22": "NeXTcubeTurbo", "nx30": "NeXTstationTurbo"});

pair('NeXTColor','NeXT MegaPixel Color Display',{"nx20": "NeXTstationColor", "nx30": "NeXTstationTurboColor"});

pair(null,null,{"trs3": "TRS-80_M3_Cassette TRS-80_M3_Disk TRS-80_M3_Dual TRS-80_M4_Cassette", "trs4": "TRS-80_M4_Disk TRS-80_M4_Dual", "trs4p": "TRS-80_4P", "trs4d": "TRS-80_4D"});

pair('CM8','Tandy CM-8',{"coco3": "TRS-80_CoCo3"});

homeDisplays.Wide={name:'TV LCD 16:9',models:[]};
for (const [id,[scene,display]] of Object.entries(gameSystems)) {
  if (home[id]) throw Error('Profilo duplicato · '+id);
  home[id]=scene;
  if (display) homeDisplays[display].models.push(id);
}

pair(null,null,{
  percorso: "IBM_5110_1 IBM_5110_2 IBM_5120 IBM_PS2_25_8086 IBM_PS2_25_286 IBM_PS2_25_SX IBM_PS2_Portable_P70 IBM_PS2_Portable_P75 IBM_5140 IBM_PS2_L40SX IBM_PS2_CL57SX IBM_PS2_N33SX IBM_PS2_N51SX IBM_ThinkPad_300 IBM_ThinkPad_700C_Mono IBM_ThinkPad_720C IBM_ThinkPad_750C IBM_ThinkPad_755CD IBM_ThinkPad_760CD IBM_ThinkPad_500 IBM_ThinkPad_220 IBM_ThinkPad_850 IBM_ThinkPad_360 IBM_ThinkPad_365XD IBM_ThinkPad_700T IBM_ThinkPad701C_S",
});

pair("IBM5154",'IBM 5154 Enhanced Color Display',{
  iAT: "IBM_5162",
});

pair("IBM8513",'IBM 8513',{
  psvga: "IBM_PS2_30_286 IBM_PS2_35_SX IBM_PS2_40SX IBM_PS2_50_Z IBM_PS2_55SX IBM_PS2_57_SX IBM_PS2_65SX IBM_PS2_70_486",
  percorso: "IBM_PS2_53 IBM_PS2_56_SLC IBM_PS2_E IBM_PS2_57_Ultimedia IBM_PS2_56_486 IBM_PS2_35_SLC",
});

pair("IBM8514",'IBM 8514',{
  percorso: "IBM_PS2_76 IBM_PS2_77 IBM_PS2_85",
  psvga: "IBM_PS2_90XP IBM_PS2_95XP",
});

pair(null,null,{
  percorso: "Olivetti_P6066 Olivetti_ETV300 Olivetti_M111 Olivetti_M316 Olivetti_Quaderno_33 Olivetti_Philos_33_Color Olivetti_Echos_44_Color",
  panel: "Olivetti_P602 Olivetti_P652 Olivetti_P203",
});

pair("Olivetti20",'Olivetti M20 · 12″',{
  om20: "Olivetti_M20_BC",
});

pair("Olivetti24",'Olivetti M24 · 12″',{
  om24: "Olivetti_M24_SP Olivetti_M19",
});

pair("Olivetti240",'Olivetti M240 · CRT verde',{
  om240: "Olivetti_M280 Olivetti_M250 Olivetti_M290_base",
});

pair("SVGA41",'SVGA 17″',{
  percorso: "Olivetti_M290_S Olivetti_M380_C Olivetti_M380_XP Olivetti_M300_02 Olivetti_M300_05 Olivetti_PCS_286 Olivetti_PCS_386SX Olivetti_PCS_86 Olivetti_PCS_11 Olivetti_M4_464S",
});

pair(null,null,{
  percorso: "TRS-80_Model_II TRS-80_Model_16 TRS-80_Model_12 TRS-80_Model_16B Tandy_6000HD TRS-80_Model_100_102 TRS-80_Model_100_200 Tandy_600 Tandy_1400_LT",
});

pair("TandyCM",'Tandy · Color Monitor',{
  ta1000: "Tandy_1000_A Tandy_1000_HD Tandy_1000_EX Tandy_1000_SX Tandy_1000_AX Tandy_1000_HX Tandy_1000_TX",
  percorso: "Tandy_1000_SL Tandy_1000_TL Tandy_1000_PC_1000 Tandy_1000_SL_2 Tandy_1000_SL_E Tandy_1000_TL_2 Tandy_1000_TL_3 Tandy_1000_RL Tandy_1000_RL_HD Tandy_2000 Tandy_3000",
});

pair("SVGA41",'SVGA 17″',{
  percorso: "Tandy_1000_RLX Tandy_1000_RLX_HD Tandy_1000_RSX Tandy_1000_RSX_HD Tandy_Sensation",
});

pair("NECColor",'NEC · CRT a colori',{
  percorso: "NEC_PC6001_Originale NEC_PC6001_mkII Fujitsu_FM8 NEC_PC6601SR Fujitsu_FM77_FM77 Fujitsu_FM77_FM77AV Fujitsu_FM77_FM77AV40 Fujitsu_FMR50",
  pc88: "NEC_PC8801_PC8801 NEC_PC8801_PC8801FH NEC_PC98DO",
  pc98: "NEC_PC9801_PC9801VM NEC_PC9801_PC9801RA NEC_PC9821",
});

pair("SharpX1",'Sharp X1 · TV a colori',{
  sx1: "Sharp_X1_X1turbo Sharp_X1_twin",
});

pair("FMTColor",'FM TOWNS · CRT a colori',{
  fmt: "Fujitsu_FMTowns_1989_FMTOWNSIIMX",
});

pair("Sharp608",'Sharp CZ-608D-H · 14″',{
  sx68: "Sharp_X68000_ACE Sharp_X68000_EXPERT",
  sxvi: "Sharp_X68000_SUPER Sharp_X68000_XVI Sharp_X68000_X68030",
});

pair(null,null,{
  percorso: "Sharp_MZ80A Sharp_MZ2000 NEC_PC8201A NEC_PC8401A Toshiba_T1000 Toshiba_T1200 Toshiba_T3100 Toshiba_T3200 Toshiba_T5100 Toshiba_T5200 Toshiba_T4400C Toshiba_J3100SS001 Toshiba_Libretto_30 Toshiba_Libretto_70CT Toshiba_Libretto_110CT",
  fmt: "Fujitsu_FMTowns_1989_UX",
});

pair(null,null,{
  percorso: "Compaq_Portable_Plus Compaq_Portable_II Compaq_Portable_III Compaq_Portable_386 Compaq_Portable_486 Compaq_Portable_486c Compaq_LTE_Original Compaq_LTE_286 Compaq_LTE_386s_20 Compaq_LTE_Lite_4_25C Compaq_LTE_Elite_4_50CX Compaq_LTE_5000 Compaq_Contura_3_25 Compaq_Contura_Aero_4_25 Compaq_Presario_425 Compaq_Presario_433 Compaq_Presario_460 Compaq_Presario_520CDTV",
});

pair("IBM5153",'IBM 5153 Color Display',{
  percorso: "Compaq_Deskpro_386_8086 Compaq_Deskpro_386_286",
});

pair("SVGA41",'SVGA 17″',{
  percorso: "Compaq_Deskpro_386_386s Compaq_Deskpro_386_386_25 Compaq_Deskpro_386_486_25 Compaq_Deskpro_386_XL_566 Compaq_Presario_850",
});


pair("SunMono",'Sun Monochrome',{
  sun3: "Sun_3_50",
});

pair("SunColor",'Sun Color Monitor',{
  ss1: "Sun_3_80 Sun_SPARCstation_1_Plus",
  ipc: "Sun_SPARCstation_2 Sun_SPARCstation_IPX",
});

pair("SunGDM",'Sun GDM-20D10',{
  ss10: "Sun_SPARCclassic Sun_SPARCstation_LX",
  ss20: "Sun_SPARCstation_5",
  ultra: "Sun_Ultra_2",
  sun26: "Sun_Ultra_5 Sun_Ultra_10",
});

pair("IRISColor",'Silicon Graphics Color Monitor',{
  iris: "SGI_Indigo_R4000 SGI_Crimson",
});

pair("SGIColor",'Silicon Graphics Granite',{
  irix64: "SGI_Octane_Prima",
  irix65: "SGI_Octane_Due SGI_O2_Plus SGI_Fuel",
  impact: "SGI_Onyx",
});

pair("HP52",'HP · CRT a colori',{
  percorso: "HP_9000_700_712_60 HP_9000_700_735 HP_9000_700_715 HP_9000_425t HP_Visualize_B180L HP_Visualize_C360",
});

pair("DEC52",'Digital · CRT a colori',{
  percorso: "DEC_VAXstation_2000 DEC_VAXstation_3100 DEC_VAXstation_4000_VLC DEC_DECstation_3100 DEC_DECstation_5000_200 DEC_DECstation_Personal_25 DEC_AlphaStation_200 DEC_AlphaStation_255",
});

pair("NeXTMega",'NeXT MegaPixel Display 17″',{
  nx22: "NeXTcube_Dimension",
});

pair("Trinitron","Sony Trinitron",{
  exidy: "Exidy_Sorcerer",
  sord: "Sord_M5_JP Sord_M5_CGL"
});

pair("Ferguson","Ferguson TX",{
  lynx48: "Camputers_Lynx_48K",
  einstein: "Tatung_Einstein_TC01"
});

pair("TIColor","Texas Instruments PHA4100A",{
  ti79: "TI-99_4",
  ti: "TI-99_4A_Beige"
});

pair(null,null,{
  cc40: "TI_CC40",
  ti74: "TI_74"
});

pair(null,null,{
  p6040: "Olivetti_P6040",
  gpt: "General_Processor_Modello_T",
  nekit: "NE_Z80_Kit",
  nevideo: "NE_Z80_Video",
  olm22: "Olivetti_M22"
});

pair("CBM1901","Commodore 1901",{
  cbpc1: "Commodore_PC_I",
  cbpc10: "Commodore_PC_10_II",
  cbpc20: "Commodore_PC_20_III"
});

pair(null,null,{
  c386lt: "Commodore_C386SX_LT"
});

pair("Trinitron","Sony Trinitron",{
  mxsony: "Canon_V20 Toshiba_HX10"
});

pair("KX14","Sony KX-14CP1",{
  mxjp: "Sony_HBF900",
  mxplain: "National_FS4500"
});
