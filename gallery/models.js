// File di base, marchio, nome, colore, variante, modello di origine, altre chiavi di ricerca.
const models = [
  ["SGI_Indigo2Impact", "Silicon Graphics", "Indigo² IMPACT", "#7f3b69", "", "", "SGI IRIX MIPS Indigo2Impact", "USA"],
  ["SGI_Indy", "Silicon Graphics", "Indy", "#417ea7", "", "", "SGI IRIX MIPS Indy", "USA"],
  ["SGI_Indigo2", "Silicon Graphics", "Indigo²", "#17636a", "", "", "SGI IRIX MIPS Indigo2", "USA"],
  ["SGI_Indigo", "Silicon Graphics", "IRIS Indigo", "#483a7e", "", "", "SGI IRIX MIPS Indigo", "USA"],
  ["SGI_Personal_IRIS_4D35", "Silicon Graphics", "Personal IRIS 4D/35", "#4d4855", "", "", "SGI IRIX MIPS Personal_IRIS_4D35", "USA"],
  ["Sharp_CompactXVI", "Sharp", "Sharp X68000 Compact XVI", "#515761", "", "", "CZ-674C Human68k", "Giappone"],
  ["Sharp_X68000", "Sharp", "Sharp X68000", "#b2aa98", "", "", "CZ-600C Human68k", "Giappone"],
  ["Sharp_X1", "Sharp", "Sharp X1 CZ-800C", "#a53d4a", "", "", "X1 CZ800C Hu-BASIC", "Giappone"],
  ["Sharp_MZ821", "Sharp", "Sharp MZ-800 · MZ-821", "#84827b", "", "", "MZ800 821", "Regno Unito"],
  ["Sharp_MZ721", "Sharp", "Sharp MZ-700 · MZ-721", "#b77738", "", "", "MZ700 721", "Regno Unito"],
  ["Sharp_MZ80K", "Sharp", "Sharp MZ-80K", "#516486", "", "", "MZ 80K SP-1002", "Regno Unito"],
  ["IBM_PS2_80", "IBM", "IBM PS/2 Model 80", "#858787", "", "", "Personal System/2 8580 386 VGA MCA", "USA"],
  ["IBM_PS2_50", "IBM", "IBM PS/2 Model 50", "#858787", "", "", "Personal System/2 8550 286 VGA MCA", "USA"],
  ["IBM_PS2_30", "IBM", "IBM PS/2 Model 30", "#858787", "", "", "Personal System/2 8530 MCGA", "USA"],
  ["IBM_5170", "IBM", "IBM PC AT 5170", "#727674", "", "", "Personal Computer 5170 AT 286", "USA"],
  ["IBM_5155", "IBM", "IBM Portable PC 5155", "#727674", "", "", "Personal Computer 5155", "USA"],
  ["IBM_PCjr_4860", "IBM", "IBM PCjr 4860", "#508e86", "", "", "PC junior PCjr 4860 chicklet", "USA"],
  ["IBM_5160", "IBM", "IBM PC XT 5160", "#727674", "", "", "Personal Computer 5160 XT", "USA"],
  ["IBM_5150", "IBM", "IBM PC 5150", "#727674", "", "", "Personal Computer 5150", "USA"],
  ["Panasonic_FSA1GT", "Panasonic", "Panasonic FS-A1GT", "#959aa0", "", "", "MSX turbo R R800", "Giappone"],
  ["Panasonic_FSA1WX", "Panasonic", "Panasonic FS-A1WX", "#ac8d42", "", "", "MSX2+", "Giappone"],
  ["Sony_HBF1XD", "Sony", "Sony Hit Bit HB-F1XD", "#da2532", "", "", "MSX2 FDD", "Giappone"],
  ["Philips_NMS8250", "Philips", "Philips NMS 8250", "#373941", "", "", "MSX2", "Internazionale"],
  ["Yamaha_CX5M", "Yamaha", "Yamaha CX5M", "#557e7d", "", "", "MSX1 Music Computer SFG-01", "Internazionale"],
  ["Sony_HB75P", "Sony", "Sony Hit Bit HB-75P", "#373941", "", "", "MSX1 HB75P", "Internazionale"],
  ["Olivetti_Prodest_PC1", "Olivetti", "Olivetti Prodest PC1", "#dbac49", "", "", "PC 1 PC-1 NEC V40", "Internazionale"],
  ["Olivetti_M15", "Olivetti", "Olivetti M15", "#334578", "", "", "portatile IBM compatibile LCD", "Internazionale"],
  ["Olivetti_M21", "Olivetti", "Olivetti M21", "#50535a", "", "", "trasportabile 8086 MS-DOS", "Internazionale"],
  ["Olivetti_M24", "Olivetti", "Olivetti M24", "#767d82", "", "", "8086 PC AT&T 6300 MS-DOS", "Internazionale"],
  ["Olivetti_M10", "Olivetti", "Olivetti M10", "#697255", "", "", "Kyocera portatile LCD BASIC", "Internazionale"],
  ["Olivetti_M20", "Olivetti", "Olivetti M20", "#b28645", "", "", "L1 PCOS Z8001", "Internazionale"],
  ["Enterprise_128", "Enterprise Computers", "Enterprise 128", "#0883ac", "", "", "Elan Flan IS-BASIC EXOS Nick Dave ONETWOEIGHT", "Regno Unito"],
  ["Enterprise_64", "Enterprise Computers", "Enterprise 64", "#1e50a1", "", "", "Elan Flan IS-BASIC EXOS Nick Dave SIXTYFOUR", "Regno Unito"],
  ["IMSAI_8080", "IMSAI", "IMSAI 8080", "#dda492", "", "", "IMS Associates S100 8080", "Pannello binario"],
  ["MITS_Altair_8800", "MITS", "Altair 8800", "#9ec9e9", "", "", "Altair 8080 S100 Intel 8080", "Pannello binario"],
  ["Apple_IIGS", "Apple", "Apple IIGS", "#c8d6ed", "", "", "Apple IIgs II GS 2GS ADB 65C816", "USA · Apple Desktop Bus Keyboard A9M0330"],
  ["Apple_IIIPlus", "Apple", "Apple III Plus", "#d9c6a9", "", "", "Apple /// Plus III+ 3+ SOS Business BASIC", "USA · 75 tasti"],
  ["Apple_III", "Apple", "Apple III", "#d9c6a9", "", "", "Apple /// 3 SOS Business BASIC", "USA · 74 tasti"],
  ["Apple_IIPlus", "Apple", "Apple II Plus", "#e6cead", "", "", "Apple 2 Plus Apple ][+ II+ Applesoft", "USA · QWERTY"],
  ["Apple_II", "Apple", "Apple II", "#e6cead", "", "", "Apple 2 Apple ][ Integer BASIC", "USA · QWERTY"],
  ["Apple_1", "Apple", "Apple I", "#b4d7b8", "", "", "Apple-1 Apple 1 Wozniak 6502 Byte Shop", "Datanetics ASCII · accessorio di esempio"],
  ["Osborne_Vixen", "Osborne", "Osborne 4 Vixen", "#b7c8e2", "", "", "OCC 4 Vixen O4 CP/M Z80", "USA · QWERTY"],
  ["Osborne_Executive", "Osborne", "Osborne Executive", "#b7c8e2", "", "", "OCC 2 Executive CP/M Plus CP/M Z80", "USA · QWERTY"],
  ["Osborne_1", "Osborne", "Osborne 1 e 1A", "#dec49c", "", "", "OCC 1 1A OCC1 CP/M Z80", "USA · QWERTY"],
  ["Oric_Telestrat", "Oric", "Oric Telestrat", "#d4b8aa", "", "", "Téléstrat IQ164 64K Hyper Basic Telematic Stratsed", "Francia · QWERTY · 58 tasti"],
  ["Dragon_64", "Dragon Data", "Dragon 64", "#c7c7e4", "", "", "D64 64K Wales", "Regno Unito · 53 tasti"],
  ["Jupiter_Ace", "Jupiter Cantab", "Jupiter ACE", "#efb6b0", "", "", "FORTH Vickers Altwasser", "Regno Unito · 40 tasti in gomma"],
  ["Commodore_CBM_256_80", "Commodore", "CBM 256-80", "#ddd5c7", "", "", "CBM-II serie 700 USA high profile 256K 720 80 colonne BASIC 4+", "USA · 94 tasti"],
  ["Commodore_CBM_128_80", "Commodore", "CBM 128-80", "#ddd5c7", "", "", "CBM-II serie 700 USA high profile 128K 710 80 colonne BASIC 4+", "USA · 94 tasti"],
  ["Commodore_MMF_9000", "Commodore", "MMF 9000", "#e4e1d5", "", "", "PET CBM 9000 MicroMainFrame MMF9000 Waterloo 6809 6502 80 colonne", "Business · QWERTY"],
  ["Commodore_SuperPET", "Commodore", "SuperPET SP9000", "#e4e1d5", "", "", "PET CBM 9000 Super PET SP 9000 Waterloo 6809 6502 80 colonne", "Business · QWERTY"],
  ["Commodore_CBM_8096SK", "Commodore", "CBM 8096-SK", "#e3e1d7", "", "", "CBM 8096 SK 8096SK PET 96 KB 8032-SK 80 colonne BASIC 4.0", "Business · QWERTY"],
  ["Commodore_PET_4016", "Commodore", "PET 4016 · Fat 40", "#e5e1d3", "", "", "CBM 4016 Fat 40 12 pollici 16K BASIC 4.0", "USA · Graphics"],
  ["Commodore_CBM_4032B", "Commodore", "CBM 4032B", "#dcdcd5", "", "", "CBM PET 4032-B 4032 Business BASIC 4.0 Thin 40 9 pollici 32K 40 colonne", "QWERTY · Business"],
  ["Commodore_CBM_4032", "Commodore", "CBM 4032 · Thin 40", "#dcdcd5", "", "", "CBM PET 4032 BASIC 4.0 Thin 40 9 pollici 32K 40 colonne", "QWERTY · Graphics"],
  ["Commodore_CBM_4016", "Commodore", "CBM 4016", "#dcdcd5", "", "", "CBM PET 4016 BASIC 4.0 Thin 40 9 pollici 16K 40 colonne", "QWERTY · Graphics"],
  ["Commodore_CBM_4008", "Commodore", "CBM 4008", "#dcdcd5", "", "", "CBM PET 4008 BASIC 4.0 Thin 40 9 pollici 8K 40 colonne", "QWERTY · Graphics"],
  ["Commodore_CBM_3032", "Commodore", "CBM 3032", "#dcdcd5", "", "", "PET 3032 CBM 3000 3001 series BASIC 2.0 32K 40 colonne", "QWERTY · Graphics"],
  ["Commodore_CBM_3016", "Commodore", "CBM 3016", "#dcdcd5", "", "", "PET 3016 CBM 3000 3001 series BASIC 2.0 16K 40 colonne", "QWERTY · Graphics"],
  ["Commodore_CBM_3008", "Commodore", "CBM 3008", "#dcdcd5", "", "", "PET 3008 CBM 3000 3001 series BASIC 2.0 8K 40 colonne", "QWERTY · Graphics"],
  ["Commodore_PET_2001B", "Commodore", "PET 2001-32B", "#dcdcd5", "", "", "CBM PET 2001-B 2001B-32 2001 32B 32K BASIC 2.0 40 colonne", "QWERTY · Business"],
  ["Commodore_PET_2001N", "Commodore", "PET 2001-N", "#dcdcd5", "", "", "PET 2001-8N 2001-16N 2001-32N BASIC 2.0 2001N-32 40 colonne", "QWERTY · Graphics"],
  ["Commodore_PET_2001", "Commodore", "PET 2001-8", "#cbcaca", "", "", "2001 Series PET 2001-8 8K chiclet Sanyo Blue Black Japan", "Chiclet · USA"],
  ["Commodore_B128", "Commodore", "B128-80", "#d4cbbd", "", "", "CBM-II CBM II serie 600 B-128 B128-80 BASIC 4+ 128K", "QWERTY · 94 tasti"],
  ["Commodore_CBM_720", "Commodore", "CBM 720", "#d4cbbd", "", "", "CBM-II CBM II serie 700 720 BASIC 4+ 256K", "QWERTY · 94 tasti"],
  ["Commodore_CBM_710", "Commodore", "CBM 710", "#d4cbbd", "", "", "CBM-II CBM II serie 700 710 BASIC 4+ 128K", "QWERTY · 94 tasti"],
  ["Commodore_CBM_610", "Commodore", "CBM 610", "#d4cbbd", "", "", "CBM-II CBM II serie 600 610 BASIC 4+ 128K", "QWERTY · 94 tasti"],
  ["Commodore_CBM_8296D", "Commodore", "CBM 8296-D", "#d8cbb5", "", "", "PET 8296-D 8296D 80 colonne BASIC 4.0", "Business · QWERTY"],
  ["Commodore_CBM_8296", "Commodore", "CBM 8296", "#e5e1d3", "", "", "PET 8296 8296 80 colonne BASIC 4.0", "Business · QWERTY"],
  ["Commodore_CBM_8032SK", "Commodore", "CBM 8032-SK", "#e5e1d3", "", "", "PET 8032-SK 8032SK 80 colonne BASIC 4.0", "Business · QWERTY"],
  ["Commodore_CBM_8096", "Commodore", "CBM 8096", "#e5e1d3", "", "", "PET 8096 CBM 8096 BASIC 4.0 80 colonne", "USA · Business"],
  ["Commodore_CBM_8032", "Commodore", "CBM 8032", "#e5e1d3", "", "", "PET 8032 CBM 8032 BASIC 4.0 80 colonne", "USA · Business"],
  ["Commodore_PET_4032", "Commodore", "PET 4032", "#e5e1d3", "", "", "PET 4032 CBM 4032 BASIC 4.0 Fat 40 4032-N 40 colonne", "USA · Graphics"],
  ["Amstrad_PCW_9512", "Amstrad", "PCW 9512", "#e5dfcf", "", "", "PCW9512 Joyce CP/M Plus LocoScript Word Processor", "Regno Unito · QWERTY"],
  ["Amstrad_PCW_8256", "Amstrad", "PCW 8256", "#e5dfcf", "", "", "PCW8256 Joyce CP/M Plus LocoScript Word Processor", "Regno Unito · QWERTY"],
  ["Amstrad_CPC_6128Plus", "Amstrad", "6128 Plus", "#e3dfd8", "", "", "CPC 6128+ 6128plus CM14 floppy Burnin Rubber", "Regno Unito · QWERTY"],
  ["Amstrad_CPC_464Plus", "Amstrad", "464 Plus", "#e3dfd8", "", "", "CPC 464+ 464plus CM14 cassette Burnin Rubber", "Regno Unito · QWERTY"],
  ["Amstrad_CPC_6128", "Amstrad", "CPC 6128", "#ced0cd", "", "", "CPC6128 CTM 644 AMSDOS Locomotive BASIC 1.1", "Regno Unito · QWERTY"],
  ["Amstrad_CPC_664", "Amstrad", "CPC 664", "#9acfe7", "", "", "CPC664 CTM 644 AMSDOS Locomotive BASIC 1.1", "Regno Unito · QWERTY"],
  ["TRS-80_CoCo3", "Tandy", "Color Computer 3", "#e1dacc", "", "", "Radio Shack CoCo3 CoCo 3 128K Tandy", "USA · 57 tasti"],
  ["TRS-80_CoCo2_US", "Radio Shack", "Color Computer 2 · USA", "#e1dacc", "", "", "TRS-80 Radio Shack Tandy CoCo 2 64K USA", "USA · 53 tasti"],
  ["TRS-80_MC10", "Radio Shack", "TRS-80 MC-10", "#e1dacc", "", "", "Tandy Micro Color Computer MC10 CoCo", "USA · 48 tasti"],
  ["TRS-80_White", "Radio Shack", "TRS-80 Color Computer 1 · Bianco", "#e1dacc", "", "", "Tandy CoCo 1 white 26-3003B", "USA · 53 tasti"],
  ["TRS-80_TDP100", "Tandy", "TDP-100", "#e1dacc", "", "", "Tandy Data Products Radio Shack Color Computer System 100 RCA CoCo 1", "USA · 53 tasti"],
  ["TRS-80_4D", "Tandy", "TRS-80 Model 4D", "#c4c8cb", "", "", "Radio Shack 26-1070 Tandy DeskMate", "USA · frecce raggruppate"],
  ["TRS-80_4P", "Radio Shack", "TRS-80 Model 4P", "#c4c8cb", "", "", "Tandy 26-1080 4P TRSDOS", "USA · 70 tasti"],
  ["TRS-80_M4", "Radio Shack", "TRS-80 Model 4", "#c4c8cb", "", "", "Tandy Model 4 BASIC TRSDOS cassette", "USA · frecce separate"],
  ["TRS-80_M3", "Radio Shack", "TRS-80 Model III", "#c4c8cb", "", "", "Tandy Model 3 BASIC TRSDOS cassette", "USA · 65 tasti"],
  ["TRS-80_Expanded", "Radio Shack", "TRS-80 Model I · Expansion Interface", "#c4c8cb", "", "", "Tandy Model 1 TRSDOS floppy", "USA · 53 tasti"],
  ["NeXTstationTurboColor", "NeXT", "NeXTstation Turbo Color", "#80828c", "", "", "Annuncio della versione a 33 MHz a colori, raffigurata con periferiche ADB successive NeXTSTEP MegaPixel", "USA · ADB"],
  ["NeXTstationTurbo", "NeXT", "NeXTstation Turbo", "#80828c", "", "", "Presentazione della versione a 33 MHz, raffigurata con periferiche ADB successive NeXTSTEP MegaPixel", "USA · ADB"],
  ["NeXTstationColor", "NeXT", "NeXTstation Color", "#80828c", "", "", "Prime consegne il 12 marzo, 4096 colori e Sound Box NeXTSTEP MegaPixel", "USA · AAE"],
  ["NeXTstation", "NeXT", "NeXTstation", "#80828c", "", "", "Annuncio della versione monocromatica con 68040 a 25 MHz NeXTSTEP MegaPixel", "USA · AAE"],
  ["NeXTcubeTurbo", "NeXT", "NeXTcube Turbo", "#80828c", "", "", "68040 a 33 MHz nel medesimo chassis, documentato a marzo senza attribuire un mese di debutto NeXTSTEP MegaPixel", "USA · AAE"],
  ["NeXTcube", "NeXT", "NeXTcube", "#80828c", "", "", "Annuncio del 68040 a 25 MHz, disponibilità prevista per novembre NeXTSTEP MegaPixel", "USA · AAE"],
  ["NeXT_Computer", "NeXT", "NeXT Computer", "#80828c", "", "", "Presentazione del cubo con 68030 a 25 MHz e unità magneto-ottica, sistema 1.0 del 1989 NeXTSTEP MegaPixel", "USA · ABP"],
  ["Thomson_TO9plus", "Thomson", "TO9+", "#d7d4c9", "", "", "SIMIV 6809E crayon optique souris Thomson", "AZERTY separata · 81 tasti"],
  ["Thomson_TO9", "Thomson", "TO9", "#d7d4c9", "", "", "SIMIV 6809E crayon optique souris Thomson", "AZERTY separata · 81 tasti"],
  ["Thomson_TO8D", "Thomson", "TO8D", "#d7d4c9", "", "", "SIMIV 6809E crayon optique", "AZERTY · 81 tasti"],
  ["Thomson_TO8", "Thomson", "TO8", "#d7d4c9", "", "", "SIMIV 6809E crayon optique", "AZERTY · 81 tasti"],
  ["Thomson_MO6", "Thomson", "MO6", "#d7d4c9", "", "", "SIMIV 6809E crayon optique", "AZERTY · 69 tasti"],
  ["Thomson_MO5NR", "Thomson", "MO5NR", "#d7d4c9", "", "", "Léanord Nanoréseau MO5 NR", "AZERTY · Nanoréseau"],
  ["Thomson_MO5E", "Thomson", "MO5E", "#d7d4c9", "", "", "MO5 E Étendu Export", "QWERTY"],
  ["Thomson_MO5", "Thomson", "MO5", "#948c82", "", "", "MO 5 Michel Platini crayon optique", "AZERTY in gomma"],
  ["Thomson_TO770", "Thomson", "TO7/70", "#d7d4c9", "", "", "TO770 TO7-70 MEMO7 crayon optique", "AZERTY francese"],
  ["Thomson_TO7", "Thomson", "TO7", "#d7d4c9", "", "", "Téléordinateur MEMO7 crayon optique", "AZERTY a membrana"],
  ["Acorn_A7000plus", "Acorn", "A7000+", "#cedecc", "", "", "A7000+ ARM7500FE, configurazione con lettore CD. riscos37 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_RiscPC_StrongARM", "Acorn", "StrongARM Risc PC", "#cedecc", "", "", "StrongARM Risc PC Un modulo sopra la base, come negli esemplari SRP26. riscos37 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_A7000", "Acorn", "A7000", "#cedecc", "", "", "A7000 Desktop compatto con ARM7500. riscos36 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_RiscPC_700", "Acorn", "Risc PC 700", "#cedecc", "", "", "Risc PC 700 ARM710 e due moduli. riscos36 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_RiscPC_Duo600", "Acorn", "Risc PC 600 · due livelli", "#cedecc", "", "", "Risc PC 600 · due livelli Configurazione espansa con secondo modulo. riscos35 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_RiscPC_600", "Acorn", "Risc PC 600", "#cedecc", "", "", "Risc PC 600 ARM610, chassis a un livello. riscos35 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_A4000", "Acorn", "A4000", "#cedecc", "", "", "A4000 Desktop ribassato con ARM250. riscos31 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_A3020", "Acorn", "A3020", "#cedecc", "", "", "A3020 Tasti funzione rossi e disco rigido. riscos31 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_A3010", "Acorn", "A3010", "#cedecc", "", "", "A3010 Tasti funzione verdi e monitor della configurazione Learning Curve. riscos31 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_A4", "Acorn", "A4", "#cedecc", "", "", "A4 Portatile con LCD 640 × 480 a 16 grigi. riscos3 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_A5000", "Acorn", "A5000", "#cedecc", "", "", "A5000 ARM3 e monitor multiscan. riscos3 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_Archimedes_A540", "Acorn", "Archimedes A540", "#cedecc", "", "", "Archimedes A540 ARM3 e SCSI, debutto in fiera secondo Acorn. riscos2 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_A3000", "Acorn", "BBC A3000", "#cedecc", "", "", "BBC A3000 Lancio alla fiera di luglio, tastiera integrata. riscos2 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_Archimedes_A440rev1", "Acorn", "Archimedes A440/1", "#cedecc", "", "", "Archimedes A440/1 Disco da 50 MB. riscos2 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_Archimedes_A420rev1", "Acorn", "Archimedes A420/1", "#cedecc", "", "", "Archimedes A420/1 Disco da 20 MB. riscos2 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_Archimedes_A410rev1", "Acorn", "Archimedes A410/1", "#cedecc", "", "", "Archimedes A410/1 Serie 400/1 con solo floppy. riscos2 Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_Archimedes_A440", "Acorn", "Archimedes A440", "#cedecc", "", "", "Archimedes A440 Serie professionale con disco da 20 MB. arthur Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_Archimedes_A310", "Acorn", "Archimedes A310", "#cedecc", "", "", "Archimedes A310 1 MB, dischetto e tastiera BBC. arthur Archimedes ARM RISC OS", "Regno Unito"],
  ["Acorn_Archimedes_A305", "Acorn", "Archimedes A305", "#cedecc", "", "", "Archimedes A305 512 KB, dischetto e tastiera BBC. arthur Archimedes ARM RISC OS", "Regno Unito"],
  ["BBC_Export_US", "Acorn", "BBC Micro Model B · USA", "#e4b7a9", "", "", "BBC Micro Model B · USA UNB09 con sintesi vocale e BASIC III. usbasic BBC BASIC", "USA"],
  ["BBC_Export_DE", "Acorn", "BBC Micro Model B · Germania", "#e4b7a9", "", "", "BBC Micro Model B · Germania Anno indicativo. Econet e avvio Acorn OS. bbc BBC BASIC", "Germania"],
  ["Acorn_Elk_Plus3", "Acorn", "Electron + Plus 3", "#e4b7a9", "", "", "Electron + Plus 3 Lettore da 3½″ sul fianco e ADFS. electron BBC BASIC", "Regno Unito"],
  ["Acorn_Elk_Plus1", "Acorn", "Electron + Plus 1", "#e4b7a9", "", "", "Electron + Plus 1 Espansione posteriore con due vani cartuccia. electron BBC BASIC", "Regno Unito"],
  ["BBC_Master_AIV", "Acorn", "BBC Master AIV · Domesday", "#e4b7a9", "", "", "BBC Master AIV · Domesday Postazione Domesday, Philips VP415 e trackerball. domesday BBC BASIC", "Regno Unito"],
  ["Olivetti_Prodest_PC_128", "Olivetti", "Prodest PC 128", "#afc8e5", "", "", "PC128 Thomson MO6 SIMIV Motorola 6809E 128 KB QWERTY italiana registratore a cassette BASIC Soundcolor", "Italia"],
  ["Olivetti_Prodest_PC_128S", "Olivetti", "Prodest PC 128 S", "#e4b7a9", "", "", "Prodest PC 128 S Variante italiana del Master Compact. Monitor Olivetti Prodest monocromatico 12″. Piramide. bbc BBC BASIC", "Italia"],
  ["BBC_Master_Compact", "Acorn", "BBC Master Compact", "#e4b7a9", "", "", "BBC Master Compact Unità disco da 3½″ separata. bbc BBC BASIC", "Regno Unito"],
  ["BBC_Master_512", "Acorn", "BBC Master 512", "#e4b7a9", "", "", "BBC Master 512 Intel 80186, sessione DOS Plus. dosplus BBC BASIC", "Regno Unito"],
  ["BBC_Master_ET", "Acorn", "BBC Master ET", "#e4b7a9", "", "", "BBC Master ET Terminale di rete Econet. bbc BBC BASIC", "Regno Unito"],
  ["BBC_Master_Turbo", "Acorn", "BBC Master Turbo", "#e4b7a9", "", "", "BBC Master Turbo Coprocessore 65C102 attivo. bbc BBC BASIC", "Regno Unito"],
  ["BBC_Master_128", "Acorn", "BBC Master 128", "#e4b7a9", "", "", "BBC Master 128 MOS e ADFS, tastierino e due vani cartuccia. bbc BBC BASIC", "Regno Unito"],
  ["BBC_Bplus_128", "Acorn", "BBC Micro Model B+ 128K", "#e4b7a9", "", "", "BBC Micro Model B+ 128K Esemplare con tre etichette 128K. bbc BBC BASIC", "Regno Unito"],
  ["BBC_Bplus_64", "Acorn", "BBC Micro Model B+ 64K", "#e4b7a9", "", "", "BBC Micro Model B+ 64K Targhetta 64K e MOS 2.00. bbc BBC BASIC", "Regno Unito"],
  ["BBC_Model_A", "Acorn", "BBC Micro Model A", "#e4b7a9", "", "", "BBC Micro Model A 16 KB, avvio senza DFS. La scocca è comune al B. bbc BBC BASIC", "Regno Unito"],
  ["Acorn_Atom", "Acorn", "Atom", "#e4b7a9", "", "", "Atom Tastiera britannica, uscita TV monocromatica. atom Atom BASIC", "Regno Unito"],
  ["PowerBook_DuoDockII_280c", "Apple", "PowerBook Duo 280c con Duo Dock II", "#bdd0e7", "", "", "Duo Dock espansione", "Apple Extended Keyboard II M3501 · USA"],
  ["PowerBook_DuoDock_230", "Apple", "PowerBook Duo 230 con Duo Dock", "#bdd0e7", "", "", "Duo Dock espansione", "Apple Extended Keyboard II M3501 · USA"],
  ["PowerBook_JLPGA_170", "Apple", "PowerBook 170 JLPGA", "#bdd0e7", "", "", "JLPGA Japan Golf", "Giappone · kana"],
  ["Macintosh_XL", "Apple", "Macintosh XL", "#bdd0e7", "", "", "Apple Lisa 2/10 MacWorks XL", "Lisa Keyboard · USA"],
  ["Lisa", "Apple", "Lisa", "#d7c8ad", "", "", "Lisa 1 Lisa 2/5 2/10 Twiggy ProFile Widget Office System", "Lisa Keyboard · USA"],
  ["Mac_mini_G4", "Apple", "Mac mini G4", "#d4dfe3", "", "", "Macintosh PowerPC Mac mini G4 Apple Cinema Display 20″ DVI 1,25 GHz", "Apple Keyboard A1048 USA"],
  ["iMac_G5", "Apple", "iMac G5", "#d4dfe3", "", "", "Macintosh PowerPC iMac G5 LCD 17″ 1,6 GHz", "Apple Keyboard A1048 USA"],
  ["eMac", "Apple", "eMac", "#d4dfe3", "", "", "Macintosh PowerPC eMac CRT 17″ colore PowerPC G4", "Apple Pro Keyboard M7803 USA"],
  ["iMac_G4", "Apple", "iMac G4", "#d4dfe3", "", "", "Macintosh PowerPC iMac G4 LCD 15″ 800 MHz", "Apple Pro Keyboard M7803 USA"],
  ["iBook_G4", "Apple", "iBook G4", "#d4dfe3", "", "", "Macintosh PowerPC iBook G4 LCD 12,1″ TFT 800 MHz", "Tastiera integrata USA · trackpad"],
  ["iBook_G3", "Apple", "iBook G3 Dual USB", "#d4dfe3", "", "", "Macintosh PowerPC iBook G3 Dual USB LCD 12,1″ TFT 500 MHz", "Tastiera integrata USA · trackpad"],
  ["iBook_Clamshell", "Apple", "iBook Clamshell", "#008fab", "", "", "Macintosh PowerPC iBook Clamshell LCD 12,1″ TFT 300 MHz", "Tastiera integrata USA · trackpad"],
  ["iMac_G3", "Apple", "iMac G3", "#0086a4", "", "", "Macintosh PowerPC iMac G3 CRT 15″ colore 233 MHz", "Apple USB Keyboard M2452 USA"],
  ["PowerBook_G4_Aluminium_17", "Apple", "PowerBook G4 Aluminium 17″", "#aec7db", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_G4_Aluminium_17 LCD 17″ colore attivo trackpad G4 17 1.0", "Tastiera integrata USA · trackpad"],
  ["PowerBook_G4_Aluminium_15", "Apple", "PowerBook G4 Aluminium 15″", "#aec7db", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_G4_Aluminium_15 LCD 15,2″ colore attivo trackpad G4 15 1.25", "Tastiera integrata USA · trackpad"],
  ["PowerBook_G4_Aluminium_12", "Apple", "PowerBook G4 Aluminium 12″", "#aec7db", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_G4_Aluminium_12 LCD 12,1″ colore attivo trackpad G4 12 867", "Tastiera integrata USA · trackpad"],
  ["PowerBook_G4_Titanium", "Apple", "PowerBook G4 Titanium", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_G4_Titanium LCD 15,2″ colore attivo trackpad G4 Titanium 400", "Tastiera integrata USA · trackpad"],
  ["PowerBook_G3_Pismo", "Apple", "PowerBook G3 Pismo", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_G3_Pismo LCD 14,1″ colore attivo trackpad G3 Pismo 400", "Tastiera integrata USA · trackpad"],
  ["PowerBook_G3_Lombard", "Apple", "PowerBook G3 Lombard", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_G3_Lombard LCD 14,1″ colore attivo trackpad G3 Lombard 333", "Tastiera integrata USA · trackpad"],
  ["PowerBook_G3_Wallstreet", "Apple", "PowerBook G3 Wallstreet", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_G3_Wallstreet LCD 12,1″ colore passivo trackpad G3 Wallstreet 233", "Tastiera integrata USA · trackpad"],
  ["PowerBook_G3_Kanga", "Apple", "PowerBook G3 Kanga", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_G3_Kanga LCD 12,1″ colore attivo trackpad G3 250 Kanga", "Tastiera integrata USA · trackpad"],
  ["PowerBook_3400c", "Apple", "PowerBook 3400c", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_3400c LCD 12,1″ colore attivo trackpad 3400c", "Tastiera integrata USA · trackpad"],
  ["PowerBook_2400c", "Apple", "PowerBook 2400c", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_2400c LCD 10,4″ colore attivo trackpad 2400c", "Tastiera integrata USA · trackpad"],
  ["PowerBook_1400c", "Apple", "PowerBook 1400c", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_1400c LCD 11,3″ colore attivo trackpad 1400c", "Tastiera integrata USA · trackpad"],
  ["PowerBook_1400cs", "Apple", "PowerBook 1400cs", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_1400cs LCD 11,3″ colore passivo trackpad 1400cs", "Tastiera integrata USA · trackpad"],
  ["PowerBook_5300ce", "Apple", "PowerBook 5300ce", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_5300ce LCD 10,4″ colore attivo trackpad 5300ce", "Tastiera integrata USA · trackpad"],
  ["PowerBook_5300c", "Apple", "PowerBook 5300c", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_5300c LCD 10,4″ colore attivo trackpad 5300c", "Tastiera integrata USA · trackpad"],
  ["PowerBook_5300cs", "Apple", "PowerBook 5300cs", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_5300cs LCD 10,4″ colore passivo trackpad 5300cs", "Tastiera integrata USA · trackpad"],
  ["PowerBook_5300", "Apple", "PowerBook 5300", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_5300 LCD 9,5″ 16 grigi passivo trackpad 5300", "Tastiera integrata USA · trackpad"],
  ["PowerBook_190cs", "Apple", "PowerBook 190cs", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_190cs LCD 10,4″ colore passivo trackpad 190cs", "Tastiera integrata USA · trackpad"],
  ["PowerBook_190", "Apple", "PowerBook 190", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_190 LCD 9,5″ 16 grigi passivo trackpad 190", "Tastiera integrata USA · trackpad"],
  ["PowerBook_Duo_2300c", "Apple", "PowerBook Duo 2300c", "#d7cdbf", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_Duo_2300c LCD 9,5″ colore attivo trackpad Duo 2300c", "Tastiera integrata USA · trackpad"],
  ["PowerBook_550c", "Apple", "PowerBook 550c", "#c1d9d4", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_550c LCD 10,4″ colore attivo trackpad 550c", "Tastiera integrata JIS · trackpad"],
  ["PowerBook_540c", "Apple", "PowerBook 540c", "#c1d9d4", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_540c LCD 9,5″ colore attivo trackpad 540c", "Tastiera integrata USA · trackpad"],
  ["PowerBook_540", "Apple", "PowerBook 540", "#c1d9d4", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_540 LCD 9,5″ 16 grigi attivo trackpad 540", "Tastiera integrata USA · trackpad"],
  ["PowerBook_520c", "Apple", "PowerBook 520c", "#c1d9d4", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_520c LCD 9,5″ colore passivo trackpad 520c", "Tastiera integrata USA · trackpad"],
  ["PowerBook_520", "Apple", "PowerBook 520", "#c1d9d4", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_520 LCD 9,5″ 16 grigi passivo trackpad 520", "Tastiera integrata USA · trackpad"],
  ["PowerBook_Duo_280c", "Apple", "PowerBook Duo 280c", "#d3cce4", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_Duo_280c LCD 8,4″ colore attivo trackball Duo 280c", "Tastiera integrata USA · trackball"],
  ["PowerBook_Duo_280", "Apple", "PowerBook Duo 280", "#d3cce4", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_Duo_280 LCD 9,1″ 16 grigi attivo trackball Duo 280", "Tastiera integrata USA · trackball"],
  ["PowerBook_Duo_270c", "Apple", "PowerBook Duo 270c", "#d3cce4", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_Duo_270c LCD 8,4″ colore attivo trackball Duo 270c", "Tastiera integrata USA · trackball"],
  ["PowerBook_Duo_250", "Apple", "PowerBook Duo 250", "#d3cce4", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_Duo_250 LCD 9,1″ 16 grigi attivo trackball Duo 250", "Tastiera integrata USA · trackball"],
  ["PowerBook_Duo_230", "Apple", "PowerBook Duo 230", "#d3cce4", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_Duo_230 LCD 9,1″ 16 grigi passivo trackball Duo 230", "Tastiera integrata USA · trackball"],
  ["PowerBook_Duo_210", "Apple", "PowerBook Duo 210", "#d3cce4", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_Duo_210 LCD 9,1″ 16 grigi passivo trackball Duo 210", "Tastiera integrata USA · trackball"],
  ["PowerBook_180c", "Apple", "PowerBook 180c", "#ddc9ae", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_180c LCD 8,4″ colore attivo trackball 180c", "Tastiera integrata USA · trackball"],
  ["PowerBook_180", "Apple", "PowerBook 180", "#ddc9ae", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_180 LCD 9,8″ 16 grigi attivo trackball 180", "Tastiera integrata USA · trackball"],
  ["PowerBook_165c", "Apple", "PowerBook 165c", "#ddc9ae", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_165c LCD 8,9″ colore passivo trackball 165c", "Tastiera integrata USA · trackball"],
  ["PowerBook_165", "Apple", "PowerBook 165", "#ddc9ae", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_165 LCD 9,8″ 16 grigi passivo trackball 165", "Tastiera integrata USA · trackball"],
  ["PowerBook_160", "Apple", "PowerBook 160", "#ddc9ae", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_160 LCD 9,8″ 16 grigi passivo trackball 160", "Tastiera integrata USA · trackball"],
  ["PowerBook_150", "Apple", "PowerBook 150", "#ddc9ae", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_150 LCD 9,5″ 4 grigi passivo trackball 150", "Tastiera integrata USA · trackball"],
  ["PowerBook_145B", "Apple", "PowerBook 145B", "#ddc9ae", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_145B LCD 9,8″ monocromatico passivo trackball 145B", "Tastiera integrata USA · trackball"],
  ["PowerBook_145", "Apple", "PowerBook 145", "#ddc9ae", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_145 LCD 9,8″ monocromatico passivo trackball 145", "Tastiera integrata USA · trackball"],
  ["PowerBook_170", "Apple", "PowerBook 170", "#ddc9ae", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_170 LCD 9,8″ monocromatico attivo trackball 170", "Tastiera integrata USA · trackball"],
  ["PowerBook_140", "Apple", "PowerBook 140", "#ddc9ae", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_140 LCD 9,8″ monocromatico passivo trackball 140", "Tastiera integrata USA · trackball"],
  ["PowerBook_100", "Apple", "PowerBook 100", "#bbcfd9", "", "", "Macintosh PowerBook Apple portatile laptop notebook PowerBook_100 LCD 9″ monocromatico passivo trackball 100", "Tastiera integrata USA · trackball"],
  ["Macintosh_Portable_M5126", "Apple", "Macintosh Portable Backlit", "#c6d9cd", "", "", "Macintosh PowerBook Apple portatile laptop notebook Macintosh_Portable_M5126 LCD 9,8″ monocromatico attivo trackball Macintosh Portable Backlit", "Tastiera integrata USA · trackball"],
  ["Macintosh_Portable_M5120", "Apple", "Macintosh Portable", "#c6d9cd", "", "", "Macintosh PowerBook Apple portatile laptop notebook Macintosh_Portable_M5120 LCD 9,8″ monocromatico riflettente trackball Macintosh Portable", "Tastiera integrata USA · trackball"],
  ["Power_Macintosh_G5", "Apple", "Power Mac G5", "#d9d4c7", "", "", "Power Macintosh G5 Mac Apple A1048 Applications", "Apple Keyboard A1048 USA"],
  ["Power_Macintosh_G4_Mirrored_Drive_Doors", "Apple", "Power Mac G4 Mirrored Drive Doors", "#c8cede", "", "", "Power Macintosh G4 Mirrored Drive Doors Mac Apple M7803 Pictures", "Apple Pro Keyboard M7803 USA"],
  ["Power_Macintosh_G4_Quicksilver", "Apple", "Power Mac G4 Quicksilver", "#e6cebc", "", "", "Power Macintosh G4 Quicksilver Mac Apple M7803 Horizon", "Apple Pro Keyboard M7803 USA"],
  ["Power_Macintosh_G4_Cube", "Apple", "Power Mac G4 Cube", "#b3d4cf", "", "", "Power Macintosh G4 Cube Mac Apple M7803 Home", "Apple Pro Keyboard M7803 USA"],
  ["Power_Macintosh_G4_Graphite", "Apple", "Power Mac G4 Graphite", "#c5d4de", "", "", "Power Macintosh G4 Graphite Mac Apple M2452 Studio", "Apple USB Keyboard M2452 USA"],
  ["Power_Macintosh_G3_Blue_and_White", "Apple", "Power Macintosh G3 Blue & White", "#d9d4c7", "", "", "Power Macintosh G3 Blue & White Mac Apple M2452 QuickTime", "Apple USB Keyboard M2452 USA"],
  ["Power_Macintosh_G3_Minitower", "Apple", "Power Macintosh G3 Minitower", "#c8cede", "", "", "Power Macintosh G3 Minitower Mac Apple M2980 Mountains", "AppleDesign Keyboard M2980 USA"],
  ["Power_Macintosh_G3_Desktop", "Apple", "Power Macintosh G3 Desktop", "#e6cebc", "", "", "Power Macintosh G3 Desktop Mac Apple M2980 Applications", "AppleDesign Keyboard M2980 USA"],
  ["Power_Macintosh_6500", "Apple", "Power Macintosh 6500", "#b3d4cf", "", "", "Power Macintosh 6500 Mac Apple M2980 Cinema", "AppleDesign Keyboard M2980 USA"],
  ["Power_Macintosh_4400", "Apple", "Power Macintosh 4400", "#c5d4de", "", "", "Power Macintosh 4400 Mac Apple M2980 Accounts", "AppleDesign Keyboard M2980 USA"],
  ["Power_Macintosh_9600", "Apple", "Power Macintosh 9600", "#d9d4c7", "", "", "Power Macintosh 9600 Mac Apple M2980 Publishing", "AppleDesign Keyboard M2980 USA"],
  ["Power_Macintosh_8600", "Apple", "Power Macintosh 8600", "#c8cede", "", "", "Power Macintosh 8600 Mac Apple M2980 Mixdown", "AppleDesign Keyboard M2980 USA"],
  ["Power_Macintosh_9500", "Apple", "Power Macintosh 9500", "#e6cebc", "", "", "Power Macintosh 9500 Mac Apple M2980 Postcard", "AppleDesign Keyboard M2980 USA"],
  ["Power_Macintosh_8500", "Apple", "Power Macintosh 8500", "#b3d4cf", "", "", "Power Macintosh 8500 Mac Apple M2980 Edit Suite", "AppleDesign Keyboard M2980 USA"],
  ["Power_Macintosh_7300", "Apple", "Power Macintosh 7300", "#c5d4de", "", "", "Power Macintosh 7300 Mac Apple M2980 Budget", "AppleDesign Keyboard M2980 USA"],
  ["Power_Macintosh_7600", "Apple", "Power Macintosh 7600", "#d9d4c7", "", "", "Power Macintosh 7600 Mac Apple M2980 Concert", "AppleDesign Keyboard M2980 USA"],
  ["Power_Macintosh_7500", "Apple", "Power Macintosh 7500", "#c8cede", "", "", "Power Macintosh 7500 Mac Apple M2980 Preview", "AppleDesign Keyboard M2980 USA"],
  ["Power_Macintosh_7200", "Apple", "Power Macintosh 7200", "#e6cebc", "", "", "Power Macintosh 7200 Mac Apple M2980 Market", "AppleDesign Keyboard M2980 USA"],
  ["Power_Macintosh_8100", "Apple", "Power Macintosh 8100", "#b3d4cf", "", "", "Power Macintosh 8100 Mac Apple M3501 Studio", "Apple Extended Keyboard II M3501 USA"],
  ["Power_Macintosh_7100", "Apple", "Power Macintosh 7100", "#c5d4de", "", "", "Power Macintosh 7100 Mac Apple M3501 Voice Memo", "Apple Extended Keyboard II M3501 USA"],
  ["Power_Macintosh_6100", "Apple", "Power Macintosh 6100", "#d9d4c7", "", "", "Power Macintosh 6100 Mac Apple M3501 PowerPC", "Apple Extended Keyboard II M3501 USA"],
  ["Macintosh_Performa_6400", "Apple", "Macintosh Performa 6400", "#c8cede", "", "", "Performa 6400 Mac Apple M2980 Garage Band", "AppleDesign Keyboard M2980 USA"],
  ["Macintosh_Performa_6360", "Apple", "Macintosh Performa 6360", "#e6cebc", "", "", "Performa 6360 Mac Apple M2980 Homework", "AppleDesign Keyboard M2980 USA"],
  ["Macintosh_Performa_6300", "Apple", "Macintosh Performa 6300", "#b3d4cf", "", "", "Performa 6300 Mac Apple M2980 Family", "AppleDesign Keyboard M2980 USA"],
  ["Macintosh_Performa_6200", "Apple", "Macintosh Performa 6200", "#c5d4de", "", "", "Performa 6200 Mac Apple M2980 Sunrise", "AppleDesign Keyboard M2980 USA"],
  ["Macintosh_Performa_630", "Apple", "Macintosh Performa 630", "#d9d4c7", "", "", "Performa 630 Mac Apple M2980 Vacation", "AppleDesign Keyboard M2980 USA"],
  ["Macintosh_Performa_600", "Apple", "Macintosh Performa 600", "#c8cede", "", "", "Performa 600 Mac Apple M0487 CD-ROM", "Apple Keyboard II M0487 USA"],
  ["Macintosh_Performa_475", "Apple", "Macintosh Performa 475", "#e6cebc", "", "", "Performa 475 Mac Apple M0487 Savings", "Apple Keyboard II M0487 USA"],
  ["Macintosh_Performa_460", "Apple", "Macintosh Performa 460", "#b3d4cf", "", "", "Performa 460 Mac Apple M0487 Garden", "Apple Keyboard II M0487 USA"],
  ["Macintosh_Performa_450", "Apple", "Macintosh Performa 450", "#c5d4de", "", "", "Performa 450 Mac Apple M0487 Budget", "Apple Keyboard II M0487 USA"],
  ["Macintosh_Performa_400", "Apple", "Macintosh Performa 400", "#d9d4c7", "", "", "Performa 400 Mac Apple M0487 Letter", "Apple Keyboard II M0487 USA"],
  ["Macintosh_Quadra_630", "Apple", "Macintosh Quadra 630", "#d9d4c7", "", "", "Quadra 630 Mac Apple M2980 Orchard", "AppleDesign Keyboard M2980 USA"],
  ["Macintosh_Centris_660AV", "Apple", "Macintosh Centris 660AV", "#b3d4cf", "", "", "Centris 660AV Mac Apple M3501 Movie Capture", "Apple Extended Keyboard II M3501 USA"],
  ["Macintosh_Centris_650", "Apple", "Macintosh Centris 650", "#c5d4de", "", "", "Centris 650 Mac Apple M3501 Sales", "Apple Extended Keyboard II M3501 USA"],
  ["Macintosh_Centris_610", "Apple", "Macintosh Centris 610", "#d9d4c7", "", "", "Centris 610 Mac Apple M3501 System Folder", "Apple Extended Keyboard II M3501 USA"],
  ['Macintosh_Quadra_650', 'Apple', 'Macintosh Quadra 650', '#c4d5e6', '', '', 'Mac Quadra650 Q650 68040 33 MHz M3501 ADB desktop CD-ROM', 'Apple Extended Keyboard II M3501 · Layout USA'],
  ['Macintosh_Quadra_610', 'Apple', 'Macintosh Quadra 610', '#b9daca', '', '', 'Mac Quadra610 Q610 68040 25 MHz M3501 ADB desktop CD-ROM', 'Apple Extended Keyboard II M3501 · Layout USA'],
  ['Macintosh_Quadra_605', 'Apple', 'Macintosh Quadra 605', '#dfcba9', '', '', 'Mac Quadra605 Q605 68LC040 25 MHz M3501 ADB desktop', 'Apple Extended Keyboard II M3501 · Layout USA'],
  ['Macintosh_Quadra_660AV', 'Apple', 'Macintosh Quadra 660AV', '#c4b8df', '', '', 'Mac Quadra660AV Q660AV 68040 25 MHz DSP M3501 ADB desktop CD-ROM', 'Apple Extended Keyboard II M3501 · Layout USA'],
  ['Macintosh_Quadra_840AV', 'Apple', 'Macintosh Quadra 840AV', '#c4b8df', '', '', 'Mac Quadra840AV Q840AV 68040 40 MHz DSP M3501 ADB torre CD-ROM', 'Apple Extended Keyboard II M3501 · Layout USA'],
  ['Macintosh_Quadra_800', 'Apple', 'Macintosh Quadra 800', '#dfcba9', '', '', 'Mac Quadra800 Q800 68040 33 MHz M3501 ADB torre', 'Apple Extended Keyboard II M3501 · Layout USA'],
  ['Macintosh_Quadra_950', 'Apple', 'Macintosh Quadra 950', '#c4d5e6', '', '', 'Mac Quadra950 Q950 68040 33 MHz M3501 ADB torre CD-ROM', 'Apple Extended Keyboard II M3501 · Layout USA'],
  ['Macintosh_Quadra_900', 'Apple', 'Macintosh Quadra 900', '#c4b8df', '', '', 'Mac Quadra900 Q900 68040 25 MHz M3501 ADB torre', 'Apple Extended Keyboard II M3501 · Layout USA'],
  ['Macintosh_Quadra_700', 'Apple', 'Macintosh Quadra 700', '#b9daca', '', '', 'Mac Quadra700 Q700 68040 25 MHz M3501 ADB torre', 'Apple Extended Keyboard II M3501 · Layout USA'],
  ['Macintosh_LC_475', 'Apple', 'Macintosh LC 475', '#dfcba9', '', '', 'Mac LC475 LC 475 68LC040 M0487 ADB pizza box', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_LC_IIIPlus', 'Apple', 'Macintosh LC III+', '#c4b8df', '', '', 'Mac LCIII+ LC3+ LC III Plus LCIIIplus 68030 33 MHz M0487 ADB pizza box', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_LC_III', 'Apple', 'Macintosh LC III', '#b9daca', '', '', 'Mac LCIII LC3 LC 3 68030 25 MHz M0487 ADB pizza box', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_LC_II', 'Apple', 'Macintosh LC II', '#c4d5e6', '', '', 'Mac LCII LC2 LC 2 68030 16 MHz M0487 ADB pizza box', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_LC_originale', 'Apple', 'Macintosh LC', '#dfcba9', '', '', 'Mac LC originale LC1 68020 16 MHz M0487 ADB pizza box doppio floppy', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_IIvx', 'Apple', 'Macintosh IIvx', '#b9daca', '', '', 'Mac IIvx Mac 2vx 68030 32 MHz M0487 ADB CD-ROM', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_IIvi', 'Apple', 'Macintosh IIvi', '#c4d5e6', '', '', 'Mac IIvi Mac 2vi 68030 16 MHz M0487 ADB', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_IIsi', 'Apple', 'Macintosh IIsi', '#bfcfda', '', '', 'Mac IIsi Mac 2si 68030 M0487 ADB', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_IIfx', 'Apple', 'Macintosh IIfx', '#d2b2c8', '', '', 'Mac IIfx Mac 2fx 68030 M0116 ADB', 'Apple M0116 · Layout USA'],
  ['Macintosh_IIci', 'Apple', 'Macintosh IIci', '#c4b8df', '', '', 'Mac IIci Mac 2ci 68030 M0116 ADB', 'Apple M0116 · Layout USA'],
  ['Macintosh_IIcx', 'Apple', 'Macintosh IIcx', '#c4d5e6', '', '', 'Mac IIcx Mac 2cx 68030 M0116 ADB', 'Apple M0116 · Layout USA'],
  ['Macintosh_IIx', 'Apple', 'Macintosh IIx', '#b9daca', '', '', 'Mac IIx Mac 2x 68030 M0116 ADB', 'Apple M0116 · Layout USA'],
  ['Macintosh_II', 'Apple', 'Macintosh II', '#dfcba9', '', '', 'Mac II Mac 2 68020 M0116 ADB', 'Apple M0116 · Layout USA'],
  ['Power_Macintosh_G3_AIO', 'Apple', 'Power Macintosh G3 All-in-One', '#bfcfda', '', '', 'Molar Mac G3 AIO PowerMac Zip M2980', 'AppleDesign Keyboard M2980 · Layout USA'],
  ['Twentieth_Anniversary_Macintosh', 'Apple', 'Twentieth Anniversary Macintosh', '#dac19a', '', '', 'TAM 20th Spartacus Bose trackpad', 'Tastiera TAM con trackpad estraibile · Layout USA'],
  ['Power_Macintosh_5500', 'Apple', 'Power Macintosh 5500', '#b9daca', '', '', 'PowerMac Power Mac 5500/225 5500/275 PowerPC 603ev M2980'],
  ['Macintosh_Performa_5400_180', 'Apple', 'Macintosh Performa 5400/180', '#c4b8df', '', '', 'Performa 5400 nero black PPC 603e M2980', 'AppleDesign Keyboard nera · Layout USA'],
  ['Power_Macintosh_5400', 'Apple', 'Power Macintosh 5400', '#c4d5e6', '', '', 'PowerMac Power Mac 5400/120 5400/180 PowerPC 603e M2980'],
  ['Power_Macintosh_5300', 'Apple', 'Power Macintosh 5300/100 LC', '#dfcba9', '', '', 'PowerMac Power Mac 5300 LC PowerPC 603e M2980', 'AppleDesign Keyboard · Layout USA'],
  ['Power_Macintosh_5200', 'Apple', 'Power Macintosh 5200/75 LC', '#b9daca', '', '', 'PowerMac Power Mac 5200 LC PowerPC 603 M2980', 'AppleDesign Keyboard · Layout USA'],
  ['Macintosh_LC_580', 'Apple', 'Macintosh LC 580', '#c4d5e6', '', '', 'Mac LC580 68LC040 M0487 CD-ROM', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_TV', 'Apple', 'Macintosh TV', '#d2b2c8', '', '', 'Mac TV MacTV 68030 M0487 CD-ROM televisione nero', 'Apple Keyboard II M0487 nera · Layout USA'],
  ['Macintosh_LC_575', 'Apple', 'Macintosh LC 575', '#c4d5e6', '', '', 'Mac LC575 68LC040 M0487 CD-ROM', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_LC_550', 'Apple', 'Macintosh LC 550', '#b9daca', '', '', 'Mac LC550 68030 M0487', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_LC_520', 'Apple', 'Macintosh LC 520', '#dfcba9', '', '', 'Mac LC520 68030 M0487 CD-ROM', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_Color_ClassicII', 'Apple', 'Macintosh Color Classic II', '#c4d5e6', '', '', 'Mac Colour Classic II Color Classic 2 ClassicII 68030 M0487', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_Color_Classic', 'Apple', 'Macintosh Color Classic', '#dfcba9', '', '', 'Mac Colour Classic 68030 M0487', 'Apple Keyboard II M0487 · Layout USA'],
  ['Macintosh_ClassicII', 'Apple', 'Macintosh Classic II', '#c4d5e6', '', '', 'Mac Classic 2 ClassicII 68030 M0487', 'Tastiera USA · Apple Keyboard II M0487'],
  ['Macintosh_Classic', 'Apple', 'Macintosh Classic', '#dfcba9', '', '', 'Mac Classic 68000 M0487', 'Tastiera USA · Apple Keyboard II M0487'],
  ['Macintosh_SE30', 'Apple', 'Macintosh SE/30', '#c4d5e6', '', '', 'SE30 SE 30 Mac 68030 M0116', 'Tastiera USA · Apple M0116'],
  ['Macintosh_SE', 'Apple', 'Macintosh SE', '#d2c4ac', '', '', 'Mac SE Dual floppy HD FDHD SuperDrive M0116'],
  ['Macintosh_Plus', 'Apple', 'Macintosh Plus', '#d2c4ac', '', '', 'Mac Plus M0001A M0110A'],
  ['Macintosh', 'Apple', 'Macintosh', '#dfcba9', '', '', 'Mac 128K 512K 512Ke Fat Mac M0001 M0001W M0001E M0110 M0110A'],
  ['Timex_Sinclair_1000', 'Timex Sinclair', 'Timex Sinclair 1000', '#b6dce5', '', '', 'TS1000 ZX81 membrana', 'Tastiera USA'],
  ['Timex_Sinclair_1500', 'Timex Sinclair', 'Timex Sinclair 1500', '#efbeaa', '', '', 'TS1500 ZX81 gomma', 'Tastiera USA'],
  ['Timex_Sinclair_2068', 'Timex Sinclair', 'Timex Sinclair 2068', '#b9daca', '', '', 'TS2068 NTSC cartucce', 'Tastiera USA'],
  ['Timex_Computer_2048', 'Timex Computer', 'Timex Computer 2048', '#f4c274', '', '', 'TC2048 PAL Portogallo', 'Tastiera inglese'],
  ['Timex_Computer_2068', 'Timex Computer', 'Timex Computer 2068', '#c4d6ef', '', '', 'TC2068 PAL Portogallo cartucce'],
  ['ZX_Spectrum', 'Sinclair', 'ZX Spectrum', '#f4c274', '', '', 'Speccy 16K 48K Issue 1 Issue 2 gomma Portogallo portoghese Portugal Timex TS1500'],
  ['ZX_Spectrum_Plus', 'Sinclair', 'ZX Spectrum+', '#c4d6ef', '', '', 'ZX Spectrum Plus 48K', 'Tastiera britannica'],
  ['Commodore_Educator_64', 'Commodore', 'Commodore Educator 64', '#b9daca', '', '', 'PET64 PET 64 CBM 4064 scuola scolastico BASIC'],
  ['Commodore_SX-64', 'Commodore', 'Commodore SX-64', '#b6dce5', '', '', 'SX64 Executive 64 trasportabile floppy', 'Tastiera USA'],
  ['Commodore_64', 'Commodore', 'Commodore 64', '#b9d4e9', '', '', 'C64 CBM C64C C64G Silver Label Aldi PETSCII'],
  ['Atari_800', 'Atari', 'Atari 800', '#bdd9bf'],
  ['Apple_IIe', 'Apple', 'Apple IIe', '#eac4b2', '', '', 'enhanced'],
  ['Amstrad_CPC_464', 'Amstrad', 'CPC 464', '#cfc6e5', '', '', 'datacorder'],
  ['Oric-1', 'Oric', 'Oric-1', '#a8d7d4'],
  ['TI-99_4A', 'Texas Instruments', 'TI-99/4A', '#f3d9a1'],
  ['ZX80', 'Sinclair', 'ZX80', '#c3cfe0'],
  ['DK_Tronics', "DK’Tronics", 'Tastiera per ZX Spectrum', '#efbeaa', '', '', 'Sinclair'],
  ['TRS-80_Model_I', 'Radio Shack', 'TRS-80 Model I', '#b4d7cf', '', '', 'Tandy'],
  ['Dragon_32', 'Dragon Data', 'Dragon 32', '#c7c7e4'],
  ['Sinclair_QL', 'Sinclair', 'Sinclair QL', '#edb9ad', '', '', 'quantum leap'],
  ['TRS-80_Color_Computer_1', 'Radio Shack', 'TRS-80 Color Computer 1', '#bdcee5', '', '', 'Tandy CoCo 1'],
  ['TRS-80_Color_Computer_2', 'Radio Shack', 'TRS-80 Colour Computer 2', '#bfdac4', '', '', 'Tandy CoCo 2 Color PAL'],
  ['TRS-80_Model_I_Keypad', 'Radio Shack', 'TRS-80 Model I', '#f4d396', 'Con tastierino numerico', 'TRS-80_Model_I', 'Tandy'],
  ['TRS-80_Color_Computer_1_Logo_SX', 'Radio Shack', 'TRS-80 Color Computer 1', '#efc3b0', 'Logo a sinistra', 'TRS-80_Color_Computer_1', 'Tandy CoCo 1'],
  ['TRS-80_Color_Computer_2_64K', 'Radio Shack', 'TRS-80 Colour Computer 2', '#cfc8e6', '64K', 'TRS-80_Color_Computer_2', 'Tandy CoCo 2 Color PAL'],
  ['Philips_VG-8020', 'Philips', 'VG-8020', '#acd7d2', '', '', 'MSX MSX1 VG8020 Philips MSX VG 8020'],
  ['Acorn_Electron', 'Acorn', 'Electron', '#b9cde7', '', '', 'Elk BBC BASIC Electron tedesco Germania German GLA01'],
  ['ZX81', 'Sinclair', 'ZX81', '#e8c0af', '', '', 'ZX 81 ZX-81'],
  ['Commodore_MAX_Machine', 'Commodore', 'Commodore MAX Machine', '#e8b6ae', '', '', 'CBM Ultimax VC-10 VICKEY'],
  ['Commodore_VIC-20', 'Commodore', 'Commodore VIC-20', '#acd7d2', '', '', 'CBM VC20 VIC20 arcobaleno VIC1001 VIC-1001 Giappone katakana PET Microgramma Eurostile Euro'],
  ['Commodore_Plus_4', 'Commodore', 'Commodore Plus/4', '#ecb798', '', '', 'CBM Plus4 Plus 4 264 TED'],
  ['ZX_Spectrum_Plus2', 'Sinclair', 'ZX Spectrum +2', '#b6dce5', '', '', 'Amstrad Plus 2 Plus2A Plus2B +2A +2B 128K Datacorder'],
  ['ZX_Spectrum_Plus3', 'Sinclair', 'ZX Spectrum +3', '#f4c274', '', '', 'Amstrad Plus 3 Plus3B +3B 128K FDD floppy', 'Tastiera britannica'],
  ['ZX_Spectrum_128K', 'Sinclair', 'ZX Spectrum 128K', '#ebaca3', '', '', 'Speccy Toastrack Toast Rack ZX128 Spectrum 128 Investrónica'],
  ['Commodore_128', 'Commodore', 'Commodore 128', '#aac9d8', '', '', 'C128 CBM 128 C 128 Personal Computer C128D C128DCR 128D 128DCR 1571'],
  ['Atari_ST', 'Atari', 'Atari ST', '#b6cfea', '', '', '260 ST 260ST 520ST Plus Enhanced'],
  ['BBC_Micro', 'Acorn', 'BBC Micro Model B', '#e4b7a9', '', '', 'BBC Microcomputer System Beeb BBC Model B'],
  ['Oric_Atmos', 'Oric', 'Oric Atmos', '#efad97', '', '', '48K 48 KB Oric International'],
  ['Commodore_16', 'Commodore', 'Commodore 16', '#9ccee1', '', '', 'C16 C 16 CBM 16 TED 264'],
  ['Commodore_116', 'Commodore', 'Commodore 116', '#a7c7d4', '', '', 'C116 C 116 C-116 CBM 116 TED 264 gomma'],
  ['Apple_IIc', 'Apple', 'Apple IIc', '#c4d6bb', '', '', 'Apple 2c 2c+ IIc+ IIc Plus 65C02 USA QWERTY'],
  ['Amiga_500', 'Commodore', 'Amiga 500', '#bdd4e5', '', '', 'A500 A-500 A500+ A500 Plus CBM Chicken Lips Hi-Tek'],
  ['Atari_400', 'Atari', 'Atari 400', '#e7bf8f', '', '', 'Atari400 A400 Candy membrana 8 bit'],
  ['Atari_800XL', 'Atari', 'Atari 800XL', '#d2c5ad', '', '', 'Atari800XL 800 XL 8 bit 64 KB'],
  ['Atari_600XL', 'Atari', 'Atari 600XL', '#bdd4ce', '', '', 'Atari600XL 600 XL 8 bit 16 KB'],
  ['Atari_800XE', 'Atari', 'Atari 800XE', '#d2cadc', '', '', 'Atari800XE 800 XE 8 bit 64 KB ATASCII'],
  ['Atari_1200XL', 'Atari', 'Atari 1200XL', '#d2c3ad', '', '', 'Atari1200XL 1200 XL 8 bit 64 KB'],
  ['Atari_65XE', 'Atari', 'Atari 65XE', '#d2cadc', '', '', 'Atari65XE 65 XE 8 bit 64 KB ATASCII'],
  ['Atari_130XE', 'Atari', 'Atari 130XE', '#d2cadc', '', '', 'Atari130XE 130 XE 8 bit 128 KB ATASCII'],
  ['Atari_Falcon030', 'Atari', 'Atari Falcon030', '#b5c7e1', '', '', 'Atari Falcon 030 Falcon 30 F030 68030 QWERTY USA'],
  ['Atari_XEGS', 'Atari', 'Atari XEGS', '#b7decf', '', '', 'Atari XE Game System XE System XES4001 XE GS 64 KB QWERTY USA ATASCII'],
  ['Atari_Mega_ST', 'Atari', 'Atari Mega ST', '#b6cfea', '', '', 'MegaST Mega ST1 Mega ST 1 Mega ST 2 Mega ST 4 QWERTY USA'],
  ['Atari_Mega_STE', 'Atari', 'Atari Mega STE', '#b6d6df', '', '', 'MegaSTE Mega ST E 68000 QWERTY USA', 'Tastiera USA'],
  ['Atari_TT030', 'Atari', 'Atari TT030', '#b7decf', '', '', 'TT 030 68030 QWERTY USA', 'Tastiera USA'],
  ['Atari_STacy', 'Atari', 'Atari STacy', '#b3c9df', '', '', 'Stacy 1 STacy 2 STacy 4 LST trackball portatile USA'],
  ['Atari_ST_Book', 'Atari', 'Atari ST Book', '#b7d7cc', '', '', 'STBook notebook NST-141 Vector Pad QWERTY USA', 'Tastiera USA ricostruita'],
  ['Atari_Portfolio', 'Atari', 'Atari Portfolio', '#d2c3dd', '', '', 'HPC-004 PC Folio DIP palmare QWERTY USA', 'Tastiera USA'],
  ['Atari_ATW800', 'Atari', 'Atari ATW800', '#c4d6db', '', '', 'Atari Transputer Workstation 800 ATW 800 ABAQ QWERTY USA', 'Tastiera USA'],
  ['Amiga_600', 'Commodore', 'Amiga 600', '#d6c9e6', '', '', 'A600 A600HD Amiga 600HD'],
  ['Amiga_1200', 'Commodore', 'Amiga 1200', '#ccdfc6', '', '', 'A1200 A1200HD Amiga 1200HD'],
  ['Amiga_1000', 'Commodore', 'Amiga 1000', '#eed2b6', '', '', 'A1000 Lorraine', 'Tastiera USA'],
  ['Amiga_2000', 'Commodore', 'Amiga 2000', '#bed5e7', '', '', 'A2000 A1500 A2500 Amiga 1500 Amiga 2500'],
  ['Amiga_3000', 'Commodore', 'Amiga 3000', '#d6c9e6', '', '', 'Amiga A3000 A3000UX A3000T Unix AMIX'],
  ['Amiga_4000', 'Commodore', 'Amiga 4000', '#ccdfc6', '', '', 'Amiga A4000 A4000T 68040 68EC030 4000/030 4000/040'],
  ['Commodore_CDTV', 'Commodore', 'Commodore CDTV', '#eed2b6', '', '', 'Amiga CD TV CD1000', 'Tastiera USA'],
  ['Amiga_CD32', 'Commodore', 'Amiga CD32', '#eed2b6', '', '', 'Commodore CD 32 32bit console']
];

// Ordine delle anteprime e variante da mostrare nella galleria principale.
const groups = {
  Osborne_1: {
    pageId: 'Osborne_1_varianti', comparison: 'targhetta', cover: 'Beige',
    variants: [
      ["Beige", "Osborne 1", "#dec49c", "Prima scocca · Cavo piatto", "USA · QWERTY"],
      ["A", "Osborne 1A", "#b7c8e2", "Seconda scocca · Cavo a spirale", "USA · QWERTY"]
    ]
  },
  Commodore_CBM_8096SK: {
    pageId: 'Commodore_CBM_8096SK_varianti', comparison: 'targhetta', cover: 'Filetti',
    variants: [
      ["Filetti", "Doppio filetto", "#e3e1d7", "Marchio centrale", "Business · QWERTY"],
      ["CBM", "Fascia CBM", "#e3e1d7", "Modello a destra", "Business · QWERTY"]
    ]
  },
  Commodore_PET_2001N: {
    pageId: 'Commodore_PET_2001N_varianti', comparison: 'targhetta', cover: '32N',
    variants: [
      ["8N", "2001-8N", "#dcdcd5", "8 KB · 7167 byte liberi", "QWERTY · Graphics"],
      ["16N", "2001-16N", "#dcdcd5", "16 KB · 15359 byte liberi", "QWERTY · Graphics"],
      ["32N", "2001-32N", "#dcdcd5", "32 KB · 31743 byte liberi", "QWERTY · Graphics"]
    ]
  },
  Commodore_PET_2001: {
    pageId: 'Commodore_PET_2001_varianti', comparison: 'targhetta', cover: 'Black',
    variants: [
      ["Sanyo", "Sanyo", "#cbcaca", "Prima serie · registratore Sanyo", "Chiclet · USA"],
      ["Blue", "Blue Label", "#617697", "Cornice blu e tasti del registratore avorio", "Chiclet · USA"],
      ["Black", "Black Label", "#cbcaca", "Cornice e tasti del registratore neri", "Chiclet · USA"],
      ["JP", "Giappone", "#cbcaca", "Katakana e simbolo dello yen", "Chiclet · カナ"]
    ]
  },
  "TRS-80_CoCo2_US": {"cover": "Melted", "comparison": "targhetta", "variants": [["Melted", "Radio Shack · Tasti sagomati", "#e1dacc", "Prima serie compatta", "USA · 53 tasti"], ["Full", "Radio Shack · Corsa lunga", "#e1dacc", "Logo TRS-80, tasti a corsa lunga", "USA · 53 tasti"], ["Tandy", "Tandy · 64K", "#e1dacc", "Marchio con tre bande inclinate", "USA · 53 tasti"]]},
  "TRS-80_M4": {"cover": "Dual", "comparison": "frontale", "variants": [["Cassette", "Cassetta", "#c4c8cb", "16 KB, senza lettori interni", "USA · frecce separate"], ["Disk", "Un floppy", "#c4c8cb", "64 KB, un lettore da 5¼″", "USA · frecce separate"], ["Dual", "Due floppy", "#c4c8cb", "64 KB, due lettori da 5¼″", "USA · frecce separate"]]},
  "TRS-80_M3": {"cover": "Dual", "comparison": "frontale", "variants": [["Cassette", "Cassetta", "#c4c8cb", "16 KB, senza lettori interni", "USA · 65 tasti"], ["Disk", "Un floppy", "#c4c8cb", "32 KB, un lettore da 5¼″", "USA · 65 tasti"], ["Dual", "Due floppy", "#c4c8cb", "32 KB, due lettori da 5¼″", "USA · 65 tasti"]]},
  Thomson_MO5E: {"cover": "Export", "comparison": "tastiera", "variants": [["Export", "Export", "#d7d4c9", "Export", "QWERTY"], ["Etendu", "Étendu", "#dedbd1", "Étendu", "AZERTY"]]},
  Thomson_MO5: {"cover": "Gomma", "comparison": "tastiera", "variants": [["Gomma", "Gomma", "#948c82", "Gomma", "AZERTY in gomma"], ["Meccanico", "Meccanica", "#66616a", "Meccanica", "AZERTY meccanica"], ["Platini", "Michel Platini", "#eae6d9", "Michel Platini", "AZERTY meccanica · serie limitata"]]},
  Thomson_TO770: {"cover": "Gomma", "comparison": "tastiera", "variants": [["Gomma", "Gomma", "#d7d4c9", "Gomma", "AZERTY francese"], ["Meccanico", "Meccanica", "#bfb6ad", "Meccanica", "QWERTY internazionale"]]},
  Lisa: {"cover": "1", "comparison": null, "variants": [["1", "Lisa originale", "#ebd9b8", "Due lettori Twiggy", "Lisa Keyboard · USA"], ["2", "Lisa 2", "#e1d3b8", "Solo Micro Floppy", "Lisa Keyboard · USA"], ["2_5", "Lisa 2/5", "#e7dabf", "ProFile da 5 MB", "Lisa Keyboard · USA"], ["2_10", "Lisa 2/10", "#decaad", "Widget da 10 MB", "Lisa Keyboard · USA"]]},
  iMac_G5: {"cover": "17", "comparison": null, "variants": [["17", "17″", "#d4dfe3", "1,6 GHz", "Apple Keyboard A1048 USA"], ["20", "20″", "#d4dfe3", "1,8 GHz", "Apple Keyboard A1048 USA"], ["iSight_17", "iSight 17″", "#d4dfe3", "1,9 GHz", "Apple Keyboard A1048 USA"], ["iSight_20", "iSight 20″", "#d4dfe3", "2,1 GHz", "Apple Keyboard A1048 USA"]]},
  eMac: {"cover": "700", "comparison": null, "variants": [["700", "700 MHz", "#d4dfe3", "PowerPC G4", "Apple Pro Keyboard M7803 USA"], ["1420", "1,42 GHz", "#d4dfe3", "PowerPC G4", "Apple Keyboard A1048 USA"]]},
  iMac_G4: {"cover": "15", "comparison": null, "variants": [["15", "15″", "#d4dfe3", "800 MHz", "Apple Pro Keyboard M7803 USA"], ["17", "17″", "#d4dfe3", "800 MHz", "Apple Pro Keyboard M7803 USA"], ["20", "20″", "#d4dfe3", "1,25 GHz", "Apple Keyboard A1048 USA"]]},
  iBook_G4: {"cover": "12", "comparison": null, "variants": [["12", "12,1″", "#d4dfe3", "800 MHz", "Tastiera integrata USA · trackpad"], ["14", "14,1″", "#d4dfe3", "933 MHz", "Tastiera integrata USA · trackpad"]]},
  iBook_G3: {"cover": "12", "comparison": null, "variants": [["12", "12,1″", "#d4dfe3", "500 MHz", "Tastiera integrata USA · trackpad"], ["14", "14,1″", "#d4dfe3", "600 MHz", "Tastiera integrata USA · trackpad"]]},
  iBook_Clamshell: {"cover": "Blueberry", "comparison": null, "variants": [["Blueberry", "Blueberry", "#008fab", "300 MHz", "Tastiera integrata USA · trackpad"], ["Tangerine", "Tangerine", "#f2791e", "300 MHz", "Tastiera integrata USA · trackpad"], ["SE_Graphite", "Graphite SE", "#526472", "366 MHz", "Tastiera integrata USA · trackpad"], ["FW_Indigo", "Indigo FireWire", "#153894", "366 MHz", "Tastiera integrata USA · trackpad"], ["FW_Key_Lime", "Key Lime FireWire", "#a7d823", "366 MHz", "Tastiera integrata USA · trackpad"], ["FW_SE_Graphite", "Graphite SE FireWire", "#526472", "466 MHz", "Tastiera integrata USA · trackpad"], ["FW_SE_Key_Lime", "Key Lime SE FireWire", "#a7d823", "466 MHz", "Tastiera integrata USA · trackpad"]]},
  iMac_G3: {"cover": "Bondi_Blue", "comparison": "fianco", "variants": [["Bondi_Blue", "Bondi Blue · cassetto", "#0086a4", "233 MHz", "Apple USB Keyboard M2452 USA"], ["Tray_Blueberry", "Blueberry · cassetto", "#008fab", "266 MHz", "Apple USB Keyboard M2452 USA"], ["Tray_Lime", "Lime · cassetto", "#69ba38", "266 MHz", "Apple USB Keyboard M2452 USA"], ["Tray_Tangerine", "Tangerine · cassetto", "#f2791e", "266 MHz", "Apple USB Keyboard M2452 USA"], ["Tray_Strawberry", "Strawberry · cassetto", "#df4370", "266 MHz", "Apple USB Keyboard M2452 USA"], ["Tray_Grape", "Grape · cassetto", "#7652a4", "266 MHz", "Apple USB Keyboard M2452 USA"], ["Slot_Blueberry", "Blueberry · fessura", "#008fab", "400 MHz", "Apple USB Keyboard M2452 USA"], ["Slot_Lime", "Lime · fessura", "#69ba38", "400 MHz", "Apple USB Keyboard M2452 USA"], ["Slot_Tangerine", "Tangerine · fessura", "#f2791e", "400 MHz", "Apple USB Keyboard M2452 USA"], ["Slot_Strawberry", "Strawberry · fessura", "#df4370", "400 MHz", "Apple USB Keyboard M2452 USA"], ["Slot_Grape", "Grape · fessura", "#7652a4", "400 MHz", "Apple USB Keyboard M2452 USA"], ["Graphite", "Graphite · fessura", "#526472", "400 MHz", "Apple USB Keyboard M2452 USA"], ["Indigo", "Indigo · fessura", "#153894", "400 MHz", "Apple Pro Keyboard M7803 USA"], ["Ruby", "Ruby · fessura", "#af1834", "400 MHz", "Apple Pro Keyboard M7803 USA"], ["Sage", "Sage · fessura", "#4b8972", "450 MHz", "Apple Pro Keyboard M7803 USA"], ["Snow", "Snow · fessura", "#d4dfe3", "500 MHz", "Apple Pro Keyboard M7803 USA"], ["Flower_Power", "Flower Power · fessura", "#ef9779", "500 MHz", "Apple Pro Keyboard M7803 USA"], ["Blue_Dalmatian", "Blue Dalmatian · fessura", "#77badc", "500 MHz", "Apple Pro Keyboard M7803 USA"]]},
  Power_Macintosh_5400: {
    cover: '120',
    comparison: 'targhetta',
    variants: [
      ['120', '120 MHz', '#c4d5e6', 'Platino', 'AppleDesign Keyboard · Layout USA'],
      ['180', '180 MHz', '#dfcba9', 'Platino', 'AppleDesign Keyboard · Layout USA']
    ]
  },
  Power_Macintosh_5500: {
    cover: '225',
    comparison: 'targhetta',
    variants: [
      ['225', '225 MHz · Platino', '#b9daca', '5500/225', 'AppleDesign Keyboard · Layout USA'],
      ['275', '275 MHz · Nero', '#c4b8df', '5500/275', 'AppleDesign Keyboard nera · Layout USA']
    ]
  },
  Macintosh_SE: {
    cover: 'Dual',
    comparison: 'lettore',
    variants: [
      ['Dual', 'Doppio floppy', '#dfcba9', 'Due lettori da 800 KB', 'Tastiera USA · Apple M0116'],
      ['HD', 'Disco rigido', '#b9daca', 'Lettore da 800 KB e disco interno', 'Tastiera USA · Apple M0116'],
      ['FDHD', 'FDHD', '#c4d5e6', 'SuperDrive da 1,44 MB e disco interno', 'Tastiera USA · Apple M0116']
    ]
  },
  Macintosh: {
    cover: '128K',
    comparison: null,
    variants: [
      ['128K', '128K / 512K / 512Ke beige', '#dfcba9', 'Mela incassata · M0110', 'Tastiera USA'],
      ['512Ke', '512Ke platino', '#c4d5e6', 'Mela a filo · M0110A', 'Tastiera USA']
    ]
  },
  Macintosh_Plus: {
    cover: 'Beige',
    comparison: 'logo',
    variants: [
      ['Beige', 'Beige', '#d2c4ac', 'M0110A con tastierino', 'Tastiera USA'],
      ['Platino', 'Platino', '#c4d5e6', 'M0110A con tastierino', 'Tastiera USA']
    ]
  },
  Timex_Computer_2068: {
    comparison: null,
    cover: 'Silver',
    variants: [
      ['Silver', 'Argento', '#c4d6ef', 'PAL', 'Tastiera inglese'],
      ['Black', 'Nero', '#ebaca3', 'PAL', 'Tastiera inglese']
    ]
  },
  ZX_Spectrum_Plus2: {
    pageId: 'ZX_Spectrum_Plus2_varianti',
    cover: '',
    comparison: null,
    variants: [
      ['', '+2 grigio', '#b6dce5', 'Simboli sui pulsanti', 'Tastiera britannica'],
      ['AB', '+2A / +2B', '#eac4b2', 'Scocca nera · simboli sopra i pulsanti', 'Tastiera britannica']
    ]
  },
  ZX_Spectrum: {
    cover: '48K', // Mantiene il collegamento storico alla tastiera scura.
    comparison: null,
    variants: [
      ['Issue_1', 'Issue 1', '#e3ceb5', 'Tasti in gomma chiara', 'Tastiera britannica'],
      ['48K', 'Issue 2 e successive', '#f4c274', 'Tasti in gomma scura', 'Tastiera britannica'],
      ['Portogallo', 'Versione portoghese', '#b9daca', 'Timex Portugal · Scocca del TS 1500', 'Tastiera britannica']
    ]
  },
  Commodore_Educator_64: {
    pageId: 'Commodore_Educator_64_varianti',
    comparison: 'targhetta',
    cover: '',
    variants: [
      ['', 'Educator 64', '#b9daca', 'Guida ai comandi BASIC e disco', 'Tastiera USA'],
      ['PET', 'PET 64', '#c4d5e6', 'Sigla su due righe e spia rossa', 'Tastiera USA'],
      ['4064', 'CBM 4064', '#e3d2b7', 'Fascia CBM · Model 4064', 'Tastiera USA']
    ]
  },
  Amiga_4000: {
    pageId: 'Amiga_4000_varianti',
    cover: '',
    comparison: 'targhetta',
    variants: [
      ['', 'A4000/040', '#bed5e7', 'Desktop · 68040', 'Tastiera USA'],
      ['030', 'A4000/030', '#d6c9e6', 'Desktop · 68EC030', 'Tastiera USA'],
      ['T', 'A4000T', '#ccdfc6', 'Tower Commodore', 'Tastiera USA']
    ]
  },
  Amiga_3000: {
    pageId: 'Amiga_3000_varianti',
    cover: '',
    comparison: 'targhetta',
    variants: [
      ['', 'A3000', '#bed5e7', 'Desktop · doppio floppy', 'Tastiera USA'],
      ['UX', 'A3000UX', '#d6c9e6', 'Workstation UNIX', 'Tastiera USA'],
      ['T', 'A3000T', '#ccdfc6', 'Tower', 'Tastiera USA']
    ]
  },
  Amiga_2000: {
    pageId: 'Amiga_2000_varianti',
    cover: '',
    comparison: 'targhetta',
    variants: [
      ['', 'A2000', '#bed5e7', 'Un lettore floppy', 'Tastiera USA'],
      ['2500', 'A2500', '#d6c9e6', 'Acceleratore e disco interno', 'Tastiera USA'],
      ['1500', 'A1500', '#ccdfc6', 'Due lettori floppy · modello UK', 'Tastiera USA']
    ]
  },
  Amiga_1200: {
    pageId: 'Amiga_1200_varianti',
    cover: '',
    comparison: 'targhetta',
    variants: [
      ['', 'A1200', '#bed5e7', 'Configurazione base', 'Tastiera USA'],
      ['HD', 'A1200HD', '#d6c9e6', 'Disco IDE in attività', 'Tastiera USA']
    ]
  },
  Amiga_600: {
    pageId: 'Amiga_600_varianti',
    cover: '',
    comparison: 'targhetta',
    variants: [
      ['', 'A600', '#bed5e7', 'Configurazione base', 'Tastiera USA'],
      ['HD', 'A600HD', '#d6c9e6', 'Disco rigido interno', 'Tastiera USA']
    ]
  },
  Commodore_64: {
    pageId: 'Commodore_64_varianti',
    cover: '',
    comparison: 'targhetta',
    variants: [
      ['Silver_Label', 'C64 Silver Label', '#e3ceb5', '64 accanto alla spia', 'Tastiera USA'],
      ['', 'C64 classico', '#b9d4e9', 'Targhetta arcobaleno', 'Tastiera USA'],
      ['C', 'C64C prima serie', '#bfd9cd', 'PETSCII sul bordo frontale', 'Tastiera USA'],
      ['C_seconda_serie', 'C64C seconda serie', '#d2cae4', 'PETSCII sulla faccia superiore', 'Tastiera USA'],
      ['Aldi', 'C64 Aldi', '#ebcfbc', 'Scocca grigio beige e tasti chiari', 'Tastiera USA'],
      ['G', 'C64G', '#c8dae2', 'Scocca avorio e spia verde', 'Tastiera USA']
    ]
  },
  Amiga_500: {
    pageId: 'Amiga_500_varianti',
    cover: '',
    comparison: 'targhetta',
    variants: [
      ['Prima_serie', 'Prima serie', '#e4c9ac', 'Marchio in rilievo', 'Tastiera USA'],
      ['', 'Marchio quadrato', '#bdd4e5', 'C= argentata', 'Tastiera italiana'],
      ['A500', 'Targhetta A-500', '#c4d6be', 'Targhetta lunga', 'Tastiera italiana'],
      ['Plus', 'Plus', '#d2c7e4', 'A-500 Plus', 'Tastiera italiana']
    ]
  },
  Apple_IIc: {
    pageId: 'Apple_IIc_varianti',
    cover: '',
    comparison: null,
    variants: [
      ['', 'IIc', '#c4d6bb', '1 MHz · Floppy da 5,25″ · 140 KB'],
      ['Plus', 'IIc Plus', '#b9cddd', '4 MHz · Floppy da 3,5″ · 800 KB']
    ]
  },
  Atari_STacy: {
    cover: '2',
    comparison: 'targhetta',
    variants: [
      ['1', 'STacy', '#b3c9df', '1 MB', 'Tastiera USA'],
      ['2', 'STacy 2', '#b9c9ee', '2 MB', 'Tastiera USA'],
      ['4', 'STacy 4', '#bdd9bf', '4 MB', 'Tastiera USA']
    ]
  },
  Atari_Mega_ST: {
    cover: 'ST2',
    comparison: 'frontale',
    variants: [
      ['ST2', 'MEGA ST2', '#b6cfea', '2 MB · Prima serie', 'Tastiera USA'],
      ['ST4', 'MEGA ST4', '#bcd7df', '4 MB · Prima serie', 'Tastiera USA'],
      ['1', 'MEGA 1', '#bedbd1', '1 MB · Serie 1989', 'Tastiera USA'],
      ['2', 'MEGA 2', '#b6cfea', '2 MB · Serie 1989', 'Tastiera USA'],
      ['4', 'MEGA 4', '#bcd7df', '4 MB · Serie 1989', 'Tastiera USA']
    ]
  },
  Atari_ST: {
    cover: '1040STF',
    variants: [
      ['520ST', '520ST', '#bcd7df', '512 KB · Floppy esterno'],
      ['260ST', '260ST', '#bcd7df', '512 KB · Floppy esterno', 'Tastiera USA'],
      ['520STplus', '520ST+', '#c4d7ed', '1 MB · Floppy esterno'],
      ['520STM', '520STM', '#bedbd1', '512 KB · Floppy esterno e uscita TV'],
      ['520STF', '520STF', '#bedbd1', '512 KB · Floppy interno'],
      ['1040STF', '1040STF', '#b6cfea', '1 MB · Floppy interno'],
      ['520STFM', '520STFM', '#c4d7ed', '512 KB · Floppy interno e uscita TV'],
      ['1040STFM', '1040STFM', '#bcd7df', '1 MB · Floppy interno e uscita TV'],
      ['1040STE', '1040STE', '#b9c9ee', '1 MB · Grafica avanzata e audio stereo'],
      ['520STE', '520STE', '#c3cbea', '512 KB · Grafica avanzata e audio stereo']
    ]
  },
  'ZX_Spectrum_128K': {
    // Il suffisso vuoto conserva i file e i link della versione originale.
    pageId: 'ZX_Spectrum_128K_varianti',
    cover: '',
    comparison: null,
    variants: [
      ['', 'Serigrafie originali', '#ebaca3'],
      ['Colori_48K', 'Colori del 48K', '#acd7d2']
    ]
  },
  Commodore_128: {
    pageId: 'Commodore_128_varianti',
    cover: '',
    comparison: 'targhetta',
    variants: [
      ['', 'C128', '#aac9d8', 'Tastiera integrata', 'Tastiera USA'],
      ['D', 'C128D', '#d2dabc', 'Plastica con maniglia', 'Tastiera USA'],
      ['DCR', 'C128DCR', '#c4cce1', 'Coperchio in acciaio', 'Tastiera USA']
    ]
  },
  'Commodore_VIC-20': {
    cover: 'Strisce',
    variants: [
      ['VC_Strisce', 'VC 20 a strisce', '#b9cfe6'],
      ['Strisce', 'VIC20 a strisce', '#acd7d2'],
      ['VC_Color', 'VC 20 multicolore', '#edb9ad'],
      ['VIC_Color', 'VIC 20 multicolore', '#cfc6e5'],
      ['Computer', 'VIC 20 COMPUTER', '#f2d297'],
      ['1001', 'VIC-1001', '#e8bcb2', 'Katakana e yen', 'Tastiera giapponese'],
      ['PET', 'VIC-20 PET', '#c2d5e6', 'Tasti piatti · Microgramma', 'Tastiera USA'],
      ['Eurostile', 'VIC-20 Eurostile', '#d9cae6', 'Tasti concavi · Eurostile', 'Tastiera USA'],
    ]
  }
};

// Debutto del modello nel mercato di origine (AAAA-MM). Le varianti
// ereditano la data di base, salvo una data propria documentata.
const releases = {
  'SGI_Indigo2Impact': '1995',
  'SGI_Indy': '1993-07',
  'SGI_Indigo2': '1993',
  'SGI_Indigo': '1991',
  'SGI_Personal_IRIS_4D35': '1991',
  'Sharp_CompactXVI': '1992-02',
  'Sharp_X68000': '1987-03',
  'Sharp_X1': '1982',
  'Sharp_MZ821': '1984-10',
  'Sharp_MZ721': '1983-10',
  'Sharp_MZ80K': '1979-10',
  'IBM_PS2_80': '1987-04',
  'IBM_PS2_50': '1987-04',
  'IBM_PS2_30': '1987-04',
  'IBM_5170': '1984-08',
  'IBM_5155': '1984-02',
  'IBM_PCjr_4860': '1983-11',
  'IBM_5160': '1983-03',
  'IBM_5150': '1981-08',
  'Panasonic_FSA1GT': '1991-12',
  'Panasonic_FSA1WX': '1988-10',
  'Sony_HBF1XD': '1987',
  'Philips_NMS8250': '1986',
  'Yamaha_CX5M': '1984',
  'Sony_HB75P': '1984',
  'Olivetti_Prodest_PC1': '1988',
  'Olivetti_M15': '1987',
  'Olivetti_M21': '1984',
  'Olivetti_M24': '1983',
  'Olivetti_M10': '1983',
  'Olivetti_M20': '1982-03',
  'Enterprise_128': '1985',
  'Enterprise_64': '1985',
  'IMSAI_8080': '1975-12',
  'MITS_Altair_8800': '1975-01',
  'Apple_IIGS': '1986-09',
  'Apple_IIIPlus': '1983-12',
  'Apple_III': '1980-11',
  'Apple_IIPlus': '1979-06',
  'Apple_II': '1977-06',
  'Apple_1': '1976-07',
  'Osborne_Vixen': '1984-11',
  'Osborne_Executive': '1983-04',
  'Osborne_1_A': '1982',
  'Osborne_1_Beige': '1981-04',
  'Osborne_1': '1981-04',
  'Oric_Telestrat': '1986-04',
  'Dragon_64': '1983-11',
  'Jupiter_Ace': '1982-09',
  'Commodore_CBM_256_80': '1983',
  'Commodore_CBM_128_80': '1983',
  'Commodore_MMF_9000': '1981',
  'Commodore_SuperPET': '1981',
  'Commodore_CBM_8096SK_CBM': '1981',
  'Commodore_CBM_8096SK_Filetti': '1981',
  'Commodore_CBM_8096SK': '1981',
  'Commodore_PET_4016': '1981',
  'Commodore_CBM_4032B': '1980',
  'Commodore_CBM_4032': '1980',
  'Commodore_CBM_4016': '1980',
  'Commodore_CBM_4008': '1980',
  'Commodore_CBM_3032': '1979',
  'Commodore_CBM_3016': '1979',
  'Commodore_CBM_3008': '1979',
  'Commodore_PET_2001B': '1979',
  'Commodore_PET_2001N_32N': '1979',
  'Commodore_PET_2001N_16N': '1979',
  'Commodore_PET_2001N_8N': '1979',
  'Commodore_PET_2001N': '1979',
  'Commodore_PET_2001_JP': '1978',
  'Commodore_PET_2001_Black': '1978',
  'Commodore_PET_2001_Blue': '1977',
  'Commodore_PET_2001_Sanyo': '1977',
  'Commodore_PET_2001': '1977',
  'Commodore_B128': '1983',
  'Commodore_CBM_720': '1983',
  'Commodore_CBM_710': '1983',
  'Commodore_CBM_610': '1983',
  'Commodore_CBM_8296D': '1984',
  'Commodore_CBM_8296': '1983',
  'Commodore_CBM_8032SK': '1981',
  'Commodore_CBM_8096': '1981',
  'Commodore_CBM_8032': '1980',
  'Commodore_PET_4032': '1981',
  'Amstrad_PCW_9512': '1987',
  'Amstrad_PCW_8256': '1985-09',
  'Amstrad_CPC_6128Plus': '1990',
  'Amstrad_CPC_464Plus': '1990',
  'Amstrad_CPC_6128': '1985-08',
  'Amstrad_CPC_664': '1985-05',
  "TRS-80_CoCo3": '1986-07',
  "TRS-80_CoCo2_US": '1983-09',
  "TRS-80_MC10": '1983',
  "TRS-80_White": '1983',
  "TRS-80_TDP100": '1982',
  "TRS-80_4D": '1985',
  "TRS-80_4P": '1983-11',
  "TRS-80_M4": '1983-04',
  "TRS-80_M3": '1980-07',
  "TRS-80_Expanded": '1978',
  NeXTstationTurboColor: '1992-01',
  NeXTstationTurbo: '1992-01',
  NeXTstationColor: '1991-03',
  NeXTstation: '1990-09',
  NeXTcubeTurbo: '1992',
  NeXTcube: '1990-09',
  NeXT_Computer: '1988-10',
  Thomson_TO9plus: '1986',
  Thomson_TO9: '1985-09',
  Thomson_TO8D: '1987',
  Thomson_TO8: '1986',
  Thomson_MO6: '1986',
  Thomson_MO5NR: '1986',
  Thomson_MO5E: '1985',
  Thomson_MO5E_Export: '1985',
  Thomson_MO5E_Etendu: '1986',
  Thomson_MO5: '1984-06',
  Thomson_MO5_Gomma: '1984-06',
  Thomson_MO5_Meccanico: '1984',
  Thomson_MO5_Platini: '1985',
  Thomson_TO770: '1984-06',
  Thomson_TO770_Gomma: '1984-06',
  Thomson_TO770_Meccanico: '1984',
  Thomson_TO7: '1982-11',
  Acorn_A7000plus: '1997-05',
  Acorn_RiscPC_StrongARM: '1996-09',
  Acorn_A7000: '1995-07',
  Acorn_RiscPC_700: '1995-07',
  Acorn_RiscPC_Duo600: '1994-04',
  Acorn_RiscPC_600: '1994-04',
  Acorn_A4000: '1992-09',
  Acorn_A3020: '1992-09',
  Acorn_A3010: '1992-09',
  Acorn_A4: '1992-06',
  Acorn_A5000: '1991-09',
  Acorn_Archimedes_A540: '1990-09',
  Acorn_A3000: '1989-07',
  Acorn_Archimedes_A440rev1: '1989-05',
  Acorn_Archimedes_A420rev1: '1989-05',
  Acorn_Archimedes_A410rev1: '1989-05',
  Acorn_Archimedes_A440: '1987',
  Acorn_Archimedes_A310: '1987-06',
  Acorn_Archimedes_A305: '1987-06',
  BBC_Export_US: '1984',
  BBC_Export_DE: '1984',
  Acorn_Elk_Plus3: '1984',
  Acorn_Elk_Plus1: '1984-09',
  BBC_Master_AIV: '1986-11',
  Olivetti_Prodest_PC_128: '1986',
  Olivetti_Prodest_PC_128S: '1987',
  BBC_Master_Compact: '1986-09',
  BBC_Master_512: '1986',
  BBC_Master_ET: '1986',
  BBC_Master_Turbo: '1986',
  BBC_Master_128: '1986-01',
  BBC_Bplus_128: '1985',
  BBC_Bplus_64: '1985',
  BBC_Model_A: '1981-12',
  Acorn_Atom: '1980-03',
  PowerBook_DuoDockII_280c: '1994-05',
  PowerBook_DuoDock_230: '1992-10',
  PowerBook_JLPGA_170: '1992',
  Macintosh_XL: '1985-01',
  Lisa_2_10: '1984-01',
  Lisa_2_5: '1984-01',
  Lisa_2: '1984-01',
  Lisa_1: '1983-01',
  Lisa: '1983-01',
  Mac_mini_G4: '2005-01',
  iMac_G5_iSight_20: '2005-10',
  iMac_G5_iSight_17: '2005-10',
  iMac_G5_20: '2004-08',
  iMac_G5_17: '2004-08',
  iMac_G5: '2004-08',
  eMac_1420: '2005-05',
  eMac_700: '2002-04',
  eMac: '2002-04',
  iMac_G4_20: '2003-11',
  iMac_G4_17: '2002-07',
  iMac_G4_15: '2002-01',
  iMac_G4: '2002-01',
  iBook_G4_14: '2003-10',
  iBook_G4_12: '2003-10',
  iBook_G4: '2003-10',
  iBook_G3_14: '2002-01',
  iBook_G3_12: '2001-05',
  iBook_G3: '2001-05',
  iBook_Clamshell_FW_SE_Key_Lime: '2000-09',
  iBook_Clamshell_FW_SE_Graphite: '2000-09',
  iBook_Clamshell_FW_Key_Lime: '2000-09',
  iBook_Clamshell_FW_Indigo: '2000-09',
  iBook_Clamshell_SE_Graphite: '2000-02',
  iBook_Clamshell_Tangerine: '1999-07',
  iBook_Clamshell_Blueberry: '1999-07',
  iBook_Clamshell: '1999-07',
  iMac_G3_Blue_Dalmatian: '2001-02',
  iMac_G3_Flower_Power: '2001-02',
  iMac_G3_Snow: '2000-07',
  iMac_G3_Sage: '2000-07',
  iMac_G3_Ruby: '2000-07',
  iMac_G3_Indigo: '2000-07',
  iMac_G3_Graphite: '1999-10',
  iMac_G3_Slot_Grape: '1999-10',
  iMac_G3_Slot_Strawberry: '1999-10',
  iMac_G3_Slot_Tangerine: '1999-10',
  iMac_G3_Slot_Lime: '1999-10',
  iMac_G3_Slot_Blueberry: '1999-10',
  iMac_G3_Tray_Grape: '1999-01',
  iMac_G3_Tray_Strawberry: '1999-01',
  iMac_G3_Tray_Tangerine: '1999-01',
  iMac_G3_Tray_Lime: '1999-01',
  iMac_G3_Tray_Blueberry: '1999-01',
  iMac_G3_Bondi_Blue: '1998-08',
  iMac_G3: '1998-08',
  PowerBook_G4_Aluminium_17: '2003-03',
  PowerBook_G4_Aluminium_15: '2003-09',
  PowerBook_G4_Aluminium_12: '2003-01',
  PowerBook_G4_Titanium: '2001-01',
  PowerBook_G3_Pismo: '2000-02',
  PowerBook_G3_Lombard: '1999-05',
  PowerBook_G3_Wallstreet: '1998-05',
  PowerBook_G3_Kanga: '1997-11',
  PowerBook_3400c: '1997-02',
  PowerBook_2400c: '1997-05',
  PowerBook_1400c: '1996-11',
  PowerBook_1400cs: '1996-11',
  PowerBook_5300ce: '1995-08',
  PowerBook_5300c: '1995-08',
  PowerBook_5300cs: '1995-08',
  PowerBook_5300: '1995-08',
  PowerBook_190cs: '1995-08',
  PowerBook_190: '1995-08',
  PowerBook_Duo_2300c: '1995-08',
  PowerBook_550c: '1995-05',
  PowerBook_540c: '1994-05',
  PowerBook_540: '1994-05',
  PowerBook_520c: '1994-05',
  PowerBook_520: '1994-05',
  PowerBook_Duo_280c: '1994-05',
  PowerBook_Duo_280: '1994-05',
  PowerBook_Duo_270c: '1993-10',
  PowerBook_Duo_250: '1993-10',
  PowerBook_Duo_230: '1992-10',
  PowerBook_Duo_210: '1992-10',
  PowerBook_180c: '1993-06',
  PowerBook_180: '1992-10',
  PowerBook_165c: '1993-02',
  PowerBook_165: '1993-08',
  PowerBook_160: '1992-10',
  PowerBook_150: '1994-07',
  PowerBook_145B: '1993-06',
  PowerBook_145: '1992-08',
  PowerBook_170: '1991-10',
  PowerBook_140: '1991-10',
  PowerBook_100: '1991-10',
  Macintosh_Portable_M5126: '1991-02',
  Macintosh_Portable_M5120: '1989-09',
  Power_Macintosh_G5: '2003-06',
  Power_Macintosh_G4_Mirrored_Drive_Doors: '2002-08',
  Power_Macintosh_G4_Quicksilver: '2001-07',
  Power_Macintosh_G4_Cube: '2000-07',
  Power_Macintosh_G4_Graphite: '1999-08',
  Power_Macintosh_G3_Blue_and_White: '1999-01',
  Power_Macintosh_G3_Minitower: '1997-11',
  Power_Macintosh_G3_Desktop: '1997-11',
  Power_Macintosh_6500: '1997-04',
  Power_Macintosh_4400: '1996-11',
  Power_Macintosh_9600: '1997-02',
  Power_Macintosh_8600: '1997-02',
  Power_Macintosh_9500: '1995-06',
  Power_Macintosh_8500: '1995-08',
  Power_Macintosh_7300: '1997-02',
  Power_Macintosh_7600: '1996-04',
  Power_Macintosh_7500: '1995-08',
  Power_Macintosh_7200: '1995-08',
  Power_Macintosh_8100: '1994-03',
  Power_Macintosh_7100: '1994-03',
  Power_Macintosh_6100: '1994-03',
  Macintosh_Performa_6400: '1996-08',
  Macintosh_Performa_6360: '1996-10',
  Macintosh_Performa_6300: '1996-01',
  Macintosh_Performa_6200: '1995-07',
  Macintosh_Performa_630: '1994-07',
  Macintosh_Performa_600: '1992-09',
  Macintosh_Performa_475: '1993-10',
  Macintosh_Performa_460: '1993-10',
  Macintosh_Performa_450: '1993-04',
  Macintosh_Performa_400: '1992-09',
  Macintosh_Quadra_630: '1994-07',
  Macintosh_Centris_660AV: '1993-07',
  Macintosh_Centris_650: '1993-02',
  Macintosh_Centris_610: '1993-02',
  Macintosh_Quadra_660AV: '1993-10',
  Macintosh_Quadra_605: '1993-10',
  Macintosh_Quadra_610: '1993-10',
  Macintosh_Quadra_650: '1993-10',
  Macintosh_Quadra_950: '1992-05',
  Macintosh_Quadra_800: '1993-02',
  Macintosh_Quadra_840AV: '1993-07',
  Macintosh_Quadra_700: '1991-10',
  Macintosh_Quadra_900: '1991-10',
  Macintosh_LC_IIIPlus: '1993-10',
  Macintosh_LC_475: '1993-10',
  Macintosh_LC_originale: '1990-10',
  Macintosh_LC_II: '1992-03',
  Macintosh_LC_III: '1993-02',
  Macintosh_IIvi: '1992-10',
  Macintosh_IIvx: '1992-10',
  Macintosh_II: '1987-03',
  Macintosh_IIx: '1988-09',
  Macintosh_IIcx: '1989-03',
  Macintosh_IIci: '1989-09',
  Macintosh_IIfx: '1990-03',
  Macintosh_IIsi: '1990-10',
  Twentieth_Anniversary_Macintosh: '1997-06',
  Power_Macintosh_G3_AIO: '1998-04',
  Power_Macintosh_5200: '1995-04',
  Power_Macintosh_5300: '1995-08',
  Power_Macintosh_5400: '1996-04',
  Power_Macintosh_5400_180: '1996-10',
  Macintosh_Performa_5400_180: '1996-08',
  Power_Macintosh_5500: '1997-02',
  Power_Macintosh_5500_275: '1997-03',
  Macintosh_TV: '1993-10',
  Macintosh_LC_580: '1995-04',
  Macintosh_LC_520: '1993-06',
  Macintosh_LC_550: '1994-02',
  Macintosh_LC_575: '1994-02',
  Macintosh_Color_Classic: '1993-02',
  Macintosh_Color_ClassicII: '1993-10',
  Macintosh_Classic: '1990-10',
  Macintosh_ClassicII: '1991-10',
  Macintosh_SE: '1987-03',
  Macintosh_SE30: '1989-01',
  Macintosh_SE_FDHD: '1989-08',
  Macintosh: '1984-01',
  Macintosh_512Ke: '1987',
  Macintosh_Plus: '1986-01',
  Macintosh_Plus_Platino: '1987',
  Timex_Sinclair_1000: '1982-07',
  Timex_Sinclair_1500: '1983-09',
  Timex_Sinclair_2068: '1983-11',
  Timex_Computer_2048: '1984',
  Timex_Computer_2068: '1985',
  ZX_Spectrum_Plus2: '1986-09',
  ZX_Spectrum_Plus2_AB: '1987',
  ZX_Spectrum_Plus3: '1987-05',
  Commodore_Educator_64: '1983',
  'Commodore_SX-64': '1984-01',
  Amiga_CD32: '1993-09',
  Commodore_CDTV: '1991-05',
  Amiga_4000_T: '1994',
  Amiga_4000_030: '1993-04',
  Amiga_4000: '1992-09',
  Amiga_3000_T: '1991-10',
  Amiga_3000_UX: '1991-01',
  Amiga_3000: '1990-04',
  Amiga_2000_1500: '1990',
  Amiga_2000_2500: '1989',
  Amiga_2000: '1987-03',
  Amiga_1000: '1985-09',
  Amiga_1200: '1992-10',
  Amiga_600: '1992-03',
  ZX_Spectrum_Portogallo: '1984',
  ZX_Spectrum: '1982-04', // Debutto della famiglia 16K e 48K.
  ZX_Spectrum_Plus: '1984-10',
  Commodore_64: '1982-08',
  Commodore_64_C: '1986',
  Commodore_64_C_seconda_serie: '1987',
  Commodore_64_Aldi: '1987',
  Commodore_64_G: '1988',
  Atari_400: '1979-11',
  Atari_800: '1979-11',
  Atari_1200XL: '1983-03',
  Atari_600XL: '1983-11',
  Atari_800XL: '1983-12',
  Apple_IIe: '1983-01',
  Apple_IIc: '1984-04',
  Apple_IIc_Plus: '1988-09',
  Atari_130XE: '1985-03',
  Atari_65XE: '1986-03',
  Atari_800XE: '1987-07',
  Atari_XEGS: '1987-09',
  Atari_Mega_ST: '1987-09',
  Atari_Mega_STE: '1991-07',
  Atari_TT030: '1990-11',
  Atari_STacy: '1989-09',
  Atari_STacy_2: '1990-01',
  Atari_STacy_4: '1990-01',
  Atari_ST_Book: '1992-02',
  Atari_Portfolio: '1989-09',
  Atari_ATW800: '1989-05',
  Atari_Mega_ST_1: '1989-04',
  Atari_Mega_ST_2: '1989-04',
  Atari_Mega_ST_4: '1989-04',
  Amiga_500: '1987-10',
  Amiga_500_Plus: '1991-11',
  Amstrad_CPC_464: '1984-06',
  'Oric-1': '1983-01',
  'TI-99_4A': '1981-06',
  ZX80: '1980-01',
  DK_Tronics: '1983-02', // Già pubblicizzata in Sinclair User n. 11.
  'TRS-80_Model_I': '1977-08',
  Dragon_32: '1982-08',
  Sinclair_QL: '1984-01',
  'TRS-80_Color_Computer_1': '1980-07',
  'TRS-80_Color_Computer_2': '1983-09',
  'Philips_VG-8020': '1984-10',
  Acorn_Electron: '1983-08',
  ZX81: '1981-03',
  Commodore_MAX_Machine: '1982-11',
  'Commodore_VIC-20': '1981-05',
  Commodore_Plus_4: '1984-06',
  ZX_Spectrum_128K: '1985-09',
  Commodore_128: '1985-07',
  Commodore_128_D: '1985-12',
  Commodore_128_DCR: '1986',
  'Commodore_VIC-20_1001': '1980-10',
  Atari_ST: '1985-07',
  Atari_ST_260ST: '1985-12',
  Atari_ST_520STplus: '1985-12',
  Atari_ST_520STM: '1986-03',
  Atari_ST_520STF: '1986-03',
  Atari_ST_1040STF: '1986-03',
  Atari_ST_520STFM: '1986-12',
  Atari_ST_1040STFM: '1988-09',
  Atari_ST_1040STE: '1989-09',
  Atari_ST_520STE: '1989-10',
  Atari_Falcon030: '1993-06',
  BBC_Micro: '1981-12',
  Oric_Atmos: '1984-02',
  Commodore_16: '1984-06',
  Commodore_116: '1984-06'
};

const releasePeriods = {
  "TRS-80_CoCo2_US_Full": 'serie successiva al debutto del 1983',
  "TRS-80_CoCo2_US_Tandy": 'serie successiva al debutto del 1983',
  Commodore_128_DCR: 'seconda metà 1986',
  Amiga_3000_UX: 'entro gennaio 1991',
  Commodore_64_C_seconda_serie: 'metà 1987',
  Commodore_64_Aldi: 'fine estate 1987'
};
const releaseFormat = new Intl.DateTimeFormat('it-IT', {month:'long', year:'numeric', timeZone:'UTC'});
const nameOrder = new Intl.Collator('it', {sensitivity:'base', numeric:true});

function compareModels(a,b,mode) {
  if (mode === 'original') return a.number - b.number;
  const byName = nameOrder.compare(a.name,b.name) || nameOrder.compare(a.variation,b.variation);
  if (mode === 'name-asc') return byName;
  if (mode === 'name-desc') return -byName;
  // Mantieni in fondo i modelli scoperti prima dell'aggiornamento del catalogo.
  if (!a.release || !b.release) return Number(!!b.release) - Number(!!a.release) || byName;
  const byDate = a.release.localeCompare(b.release);
  return (mode === 'date-desc' ? -byDate : byDate) || byName;
}

// Un tipo è disponibile nel filtro quando esiste il corrispondente dettaglio SVG.
const controllerLabels = {
  mouse: 'Mouse', gamepad: 'Gamepad', trackball: 'Trackball', trackpad: 'Trackpad',
  vector_pad: 'Vector Pad', joystick: 'Joystick', lightpen: 'Light Pen', lightgun: 'Light Gun'
};
const partLabels = {
  interruttori: 'Interruttori', indicatori: 'Indicatori',
  processore: 'Processore e PIA',
  soundbox: 'NeXT Sound Box',
  guida: 'Promemoria BASIC', monitor: 'Monitor CRT', schermo: 'Schermo', profile: 'ProFile', fianco: 'Fianco', diffusori: 'Apple Pro Speakers',
  unita: 'Unità centrale', frontale: 'Pannello frontale',
  console: 'Console', atascii: 'Simboli ATASCII',
  tastiera: 'Tastiera', tastierino: 'Tastierino numerico', ...controllerLabels, registratore: 'Registratore',
  targhetta: 'Targhetta', targhetta_orizzontale: 'Targhetta orizzontale',
  targhetta_64K: 'Targhetta 64K', logo: 'Logo', modello: 'Sigla del modello',
  retro: 'Pannello posteriore', espansione: 'Espansione', sportello: 'Sportello aperto', laserdisc: 'Lettore LaserDisc', lettore: 'Lettore floppy', cdrom: 'Lettore ottico', zip: 'Unità Zip', bose: 'Unità bassi Bose', comandi: 'Comandi', adesivi: 'Adesivi', microdrive: 'Microdrive',
  pannello: 'Pannello superiore', cartuccia: 'Vano cartucce', cursori: 'Tasti direzionali', spie: 'Spie',
  confronto: 'Confronto con il Plus/4', confronto_800XL: 'Confronto con l’800XL'
};

function catalogue(paths) {
  const bases = paths.filter(path => /^SVG\/[^/]+\.svg$/i.test(path)).map(path => path.slice(4, -4));
  const parts = paths.filter(path => /^SVG\/More\/[^/]+\.svg$/i.test(path)).map(path => path.slice(9, -4));
  const order = Object.keys(partLabels);
  const known = new Map(models.map(row => [row[0], row]));
  const members = new Set();
  const available = new Map();
  for (const [id, group] of Object.entries(groups)) {
    const present = group.variants.map(([suffix, ...rest]) => [suffix ? id+'_'+suffix : id, ...rest])
      .filter(([key]) => bases.includes(key));
    if (present.length) available.set(id, present);
    for (const [key] of present) members.add(key);
  }
  const keys = [...known.keys()].filter(id => bases.includes(id) || available.has(id))
    .concat(bases.filter(id => !known.has(id) && !members.has(id)).sort());
  return keys.map((id, i) => {
    const [_, brand, name, hue, variation = '', base = '', aliases = '', keyboardLabel] = known.get(id) ||
      [id, id.split('_')[0], id.replaceAll('_',' '), models[i % 6][3]];
    const root = base || id;
    const release = releases[id] || releases[root] || '';
    const month = release.length === 7 ? releaseFormat.format(new Date(release+'-01T00:00:00Z')) : release;
    const dateLabel = root === 'DK_Tronics' ? 'entro '+month : month;
    const prefix = root + '_';
    if (available.has(id)) {
      const {pageId = id, comparison = 'logo', cover: suffix} = groups[id];
      const variants = available.get(id).map(([key, variation, hue, description, keyboardLabel], j) => {
        const debut = releases[key] || release;
        const views = [{label:'Vista completa', path:'SVG/'+key+'.svg', key:''}];
        for (const part of order) {
          const file = [key+'_'+part, prefix+part].find(f=>parts.includes(f));
          if (file) views.push({label:partLabels[part], path:'SVG/More/'+file+'.svg', key:part});
        }
        return {id:key, group:pageId, comparison, brand, name, hue, variation, keyboardLabel, number:j+1,
          description:[description, keyboardLabel].filter(Boolean).join(' · '),
          release:debut, year:debut.slice(0,4), views,
          dateLabel:releasePeriods[key] || (debut === release ? dateLabel :
            debut.length === 4 ? debut : releaseFormat.format(new Date(debut+'-01T00:00:00Z')))};
      });
      const cover = variants.find(v=>v.id === (suffix ? prefix+suffix : id)) || variants[0];
      // Il VIC-1001 precede il VIC-20, che resta la copertina della famiglia.
      const first = variants.reduce((a,b) => b.release < a.release ? b : a);
      return {id:pageId, brand, name, hue, variation, number:i+1, release:first.release,
        dateLabel:first.dateLabel, year:first.year, variants, cover, views:cover.views,
        aliases:[aliases, ...variants.map(v=>v.variation)].join(' ')};
    }
    const details = parts.filter(f => f.startsWith(prefix)).map(f => f.slice(prefix.length))
      .filter(s => {
        if (root === 'TRS-80_Model_I' && ['tastierino','targhetta','targhetta_orizzontale'].includes(s))
          return base ? s !== 'targhetta' : s === 'targhetta';
        if (root === 'TRS-80_Color_Computer_2' && ['targhetta','targhetta_64K'].includes(s))
          return base ? s === 'targhetta_64K' : s === 'targhetta';
        return true;
      })
      .sort((a,b) => order.indexOf(a) - order.indexOf(b))
      .map(s => ({label:s==='monitor' && /^Olivetti_M1[05]$/.test(id)?'Schermo LCD':partLabels[s] || s.replaceAll('_',' '), path:'SVG/More/' + prefix + s + '.svg', key:s}));
    return {
      id, brand, name, hue, variation, aliases, keyboardLabel, number:i+1,
      release, dateLabel, year:release.slice(0,4),
      views:[{label:'Vista completa', path:'SVG/'+id+'.svg', key:''}, ...details]
    };
  });
}

// Conserva l’indirizzo storico del gamepad senza includere i pannelli comandi.
function deviceKey(item,view) {
  return item.id==='Amiga_CD32' && view.key==='comandi' ? 'gamepad' : view.key;
}

function viewLabel(item,view) {
  if (item.brand==='Thomson' && view.key==='lightpen') return 'Penna ottica';
  if (item.id==='BBC_Master_AIV' && view.key==='mouse') return 'Trackerball';
  if (view.key==='targhetta' && /^Power_Macintosh_(G3_Blue_and_White|G4_Graphite|G4_Quicksilver)$/.test(item.id)) return 'Altoparlante';
  return controllerLabels[deviceKey(item,view)] || view.label;
}

function peripheralItems(computers, mode) {
  const result = [];
  for (const computer of computers) {
    for (const view of computer.views) {
      const key = deviceKey(computer,view);
      const keyboard = mode==='tastiere';
      if (keyboard ? key!=='tastiera' : !Object.hasOwn(controllerLabels,key)) continue;
      const profile = keyboardProfiles[computer.id];
      const type = keyboard ? profile?.type || 'Tastiera' : controllerLabels[key];
      const mouse = key==='mouse' && mouseSizes[computer.id];
      const label = mouse ? mouseNames[computer.id] : keyboard ? computer.keyboardLabel : key==='lightpen' ? 'Penna ottica · Crayon optique' : type;
      const measure = mouse ? (mouse.estimated ? '≈ ' : '') + mouse.w+' × '+mouse.h+' mm' : profile?.ratio;
      const summary = keyboard ? [type,measure,label] : [label,mouse && measure];
      result.push({...computer, number:result.length+1, deviceType:type, focusPart:view,
        mouseHeight:mouse && mouse.h+24, summary:summary.filter(Boolean).join(' · ')});
    }
  }
  return result;
}
