// File di base, marchio, nome, colore, variante, modello di origine, altre chiavi di ricerca.
const models = [
  ["Nintendo_Satellaview", "Nintendo", "Nintendo Super Famicom con Satellaview", "#d9dcde", "", "", "Console Super Famicom BS-X satellitare"],
  ["Nintendo_PokemonMini", "Nintendo", "Nintendo Pokémon mini", "#a4d2dc", "", "", "Console Pokemon mini MIN-001"],
  ["Nintendo_GWBoxing", "Nintendo", "Nintendo Game & Watch Boxing", "#d19795", "", "", "Console Micro Vs System BX-301"],
  ["Nintendo_GWBros", "Nintendo", "Nintendo Game & Watch Mario Bros.", "#bc939d", "", "", "Console Multi Screen MW-56"],
  ["Nintendo_GWZelda", "Nintendo", "Nintendo Game & Watch The Legend of Zelda", "#8cc8b0", "", "", "Console Game and Watch The Legend of Zelda"],
  ["Nintendo_GWMario", "Nintendo", "Nintendo Game & Watch Super Mario Bros.", "#e4919a", "", "", "Console Game and Watch Super Mario Bros."],
  ["Nintendo_GWOctopus", "Nintendo", "Nintendo Game & Watch Octopus", "#e4919a", "", "", "Console Game and Watch Octopus"],
  ["Nintendo_GWBall", "Nintendo", "Nintendo Game & Watch Ball", "#b49094", "", "", "Console Game and Watch Ball"],
  ["Nintendo_ComputerTV", "Nintendo", "Nintendo Computer TV-Game", "#f1ecdc", "", "", "Console Color TV Game CTG Computer Othello"],
  ["Nintendo_Block", "Nintendo", "Nintendo Color TV-Game Block Kuzushi", "#f6ca89", "", "", "Console Color TV Game CTG BK6"],
  ["Nintendo_CTG15", "Nintendo", "Nintendo Color TV-Game 15", "#e39c8f", "", "", "Console Color TV Game CTG 15"],
  ["Nintendo_CTG6", "Nintendo", "Nintendo Color TV-Game 6", "#f1f0ee", "", "", "Console CTG-6S CTG-6V"],
  ["Nintendo_iQue", "Nintendo", "Nintendo iQue Player", "#d9dcde", "", "", "Console China Shen You N64"],
  ["Nintendo_SFCMini", "Nintendo", "Nintendo Classic Mini Super Famicom", "#d9dcde", "", "", "Console SNES Super Nintendo Mini Classic"],
  ["Nintendo_SNESMiniUS", "Nintendo", "Nintendo Super NES Classic Edition", "#a19fc8", "", "", "Console SNES Super Nintendo Mini Classic"],
  ["Nintendo_SNESMini", "Nintendo", "Nintendo Classic Mini Super Nintendo", "#d9dcde", "", "", "Console SNES Super Nintendo Mini Classic"],
  ["Nintendo_SNES101", "Nintendo", "Nintendo New-Style Super NES", "#a19fc8", "", "", "Console SNES Super Nintendo Jr SNS-101 SHVC-101"],
  ["Nintendo_SFCJr", "Nintendo", "Nintendo Super Famicom Jr.", "#d9dcde", "", "", "Console SNES Super Nintendo Jr SNS-101 SHVC-101"],
  ["Nintendo_SNESUS", "Nintendo", "Nintendo Super NES USA", "#a19fc8", "", "", "Console SNES Super Nintendo "],
  ["Nintendo_SFC", "Nintendo", "Nintendo Super Famicom", "#d9dcde", "", "", "Console SNES Super Nintendo "],
  ["Nintendo_NES101", "Nintendo", "Nintendo NES Top Loader", "#d9dcde", "", "", "Console NES 2 NES-101 dogbone"],
  ["Nintendo_AVFamicom", "Nintendo", "Nintendo AV Famicom", "#d9dcde", "", "", "Console New Famicom AV HVC-101"],
  ["Nintendo_NESMini", "Nintendo", "Nintendo Classic Mini NES", "#d9dcde", "", "", "Console NES Classic Edition Nintendo Entertainment System"],
  ["Nintendo_FamicomMini", "Nintendo", "Nintendo Classic Mini Family Computer", "#e4919a", "", "", "Console Famicom Mini Classic"],
  ["Nintendo_DiskSystem", "Nintendo", "Nintendo Famicom Disk System", "#e4919a", "", "", "Console FDS HVC-022 Family Computer"],
  ["Nintendo_WiiU", "Nintendo", "Nintendo Wii U", "#f4f4f3", "", "", "Console WiiU GamePad Basic Deluxe Premium"],
  ["Nintendo_Wii", "Nintendo", "Nintendo Wii", "#f4f4f3", "", "", "Console Wii Remote Plus Nunchuk RVL-101 Family Edition Wii mini"],
  ["Nintendo_Micro", "Nintendo", "Nintendo Game Boy micro", "#d9dcde", "", "", "Console Gameboy Advance Micro OXY-001"],
  ["Nintendo_GBASP", "Nintendo", "Nintendo Game Boy Advance SP", "#98a2ce", "", "", "Console Gameboy GBA SP AGS-001 AGS-101"],
  ["Nintendo_GameBoyLight", "Nintendo", "Nintendo Game Boy Light", "#e1d4bd", "", "", "Console Gameboy MGB-101"],
  ["Nintendo_GameBoyPocket", "Nintendo", "Nintendo Game Boy Pocket", "#d9dcde", "", "", "Console Gameboy MGB-001"],
  ["Nintendo_New2DSXL", "Nintendo", "New Nintendo 2DS XL", "#98999b", "", "", "Console New Nintendo 2DS XL LL XL JAN-001"],
  ["Nintendo_New3DSXL", "Nintendo", "New Nintendo 3DS XL", "#939cab", "", "", "Console New Nintendo 3DS XL LL XL RED-001"],
  ["Nintendo_New3DS", "Nintendo", "New Nintendo 3DS", "#f4f4f3", "", "", "Console New Nintendo 3DS KTR-001"],
  ["Nintendo_2DS", "Nintendo", "Nintendo 2DS", "#98999b", "", "", "Console Nintendo 2DS FTR-001"],
  ["Nintendo_3DSXL", "Nintendo", "Nintendo 3DS XL", "#98999b", "", "", "Console Nintendo 3DS XL LL XL SPR-001"],
  ["Nintendo_3DS", "Nintendo", "Nintendo 3DS", "#89bac8", "", "", "Console Nintendo 3DS CTR-001"],
  ["Nintendo_DSiXL", "Nintendo", "Nintendo DSi XL", "#ba9498", "", "", "Console Nintendo DSi XL LL XL UTL-001"],
  ["Nintendo_DSi", "Nintendo", "Nintendo DSi", "#98999b", "", "", "Console Nintendo DSi TWL-001"],
  ["Nintendo_DSLite", "Nintendo", "Nintendo DS Lite", "#f4f4f3", "", "", "Console Nintendo DS Lite USG-001"],
  ["Nintendo_DS", "Nintendo", "Nintendo DS", "#dbdddf", "", "", "Console Nintendo DS NTR-001"],
  ["Nintendo_Switch2", "Nintendo", "Nintendo Switch 2", "#98999b", "", "", "Console BEE Joy-Con 2 Switch Blu e rosso"],
  ["Nintendo_SwitchOLED", "Nintendo", "Nintendo Switch OLED", "#f4f4f3", "", "", "Console HEG Joy-Con Switch Bianco"],
  ["Nintendo_SwitchLite", "Nintendo", "Nintendo Switch Lite", "#90dcdc", "", "", "Console HDH Switch Turchese"],
  ["Nintendo_Switch", "Nintendo", "Nintendo Switch", "#82ddeb", "", "", "Console HAC Joy-Con Switch Blu e rosso neon"],
  ["Microsoft_XboxAlly", "Microsoft", "ASUS ROG Xbox Ally", "#cfd2d6", "", "", "Console ASUS ROG Xbox Ally X Ally X20 portatile PC Windows Edition 20"],
  ["Microsoft_XboxSeriesX", "Microsoft", "Microsoft Xbox Series X", "#94ba93", "", "", "Console Xbox Series X UHD All Digital 2 TB Elite Series 2 25th Anniversary OG Green"],
  ["Microsoft_XboxSeriesS", "Microsoft", "Microsoft Xbox Series S", "#c7d2d8", "", "", "Console Xbox Series S All Digital 512 GB 1 TB"],
  ["Microsoft_XboxOneX", "Microsoft", "Microsoft Xbox One X", "#8abb97", "", "", "Console Xbox One X Scorpio Adaptive Controller"],
  ["Microsoft_XboxOneS", "Microsoft", "Microsoft Xbox One S", "#c7d2d8", "", "", "Console Xbox One S All-Digital UHD"],
  ["Microsoft_XboxOne", "Microsoft", "Microsoft Xbox One", "#8abb97", "", "", "Console Xbox One Fat Kinect controller Elite"],
  ["Microsoft_Xbox360E", "Microsoft", "Microsoft Xbox 360 E", "#8abb97", "", "", "Console Xbox 360 E"],
  ["Microsoft_Xbox360S", "Microsoft", "Microsoft Xbox 360 S", "#8abb97", "", "", "Console Xbox 360 Slim S Kinect"],
  ["Microsoft_Xbox360", "Microsoft", "Microsoft Xbox 360", "#cbd1c7", "", "", "Console Xbox 360 Fat Core Pro Premium Arcade Elite Ring of Light"],
  ["Sony_XperiaPlay", "Sony", "Sony Ericsson Xperia PLAY", "#4a4650", "", "", "Console PlayStation Xperia Play R800i Android Xperia telefono PlayStation Certified"],
  ["Sony_PocketStation", "Sony", "Sony PocketStation", "#afbad7", "", "", "Console PlayStation PS1 Pocket Station SCPH-4000 memoria accessorio portatile"],
  ["Sony_Portal", "Sony", "Sony PlayStation Portal", "#b6c1d5", "", "", "Console PlayStation PS Portal Remote Player PS5 streaming 30th Midnight Black"],
  ["Sony_VitaTV", "Sony", "Sony PlayStation Vita TV / PlayStation TV", "#aaafbf", "", "", "Console PlayStation PS TV PSTV Vita TV VTE-1000 VTE-1001"],
  ["Sony_Vita", "Sony", "Sony PlayStation Vita", "#3f4454", "", "", "Console PlayStation PSVita PlayStation Vita Slim OLED PCH-1100 Wi-Fi 3G"],
  ["Sony_PSPgo", "Sony", "Sony PSP go", "#3f4454", "", "", "Console PlayStation PlayStation Portable PSP go N1000 slider"],
  ["Sony_PSP", "Sony", "Sony PlayStation Portable", "#3f4454", "", "", "Console PlayStation PSP Portable UMD Street Slim Lite E1000"],
  ["Sony_PlayStation5", "Sony", "Sony PlayStation 5", "#708bca", "", "", "Console PlayStation PS5 CFI 1000 2000 7000 Digital Slim Pro Disc Drive 30th DualSense Edge"],
  ["Sony_PlayStation4", "Sony", "Sony PlayStation 4", "#474855", "", "", "Console PlayStation PS4 Slim Pro CUH DualShock 4 20th 500 Million"],
  ["Sony_PlayStation3", "Sony", "Sony PlayStation 3", "#45455c", "", "", "Console PlayStation PS3 CECHA CECHB CECHH Slim Super Slim SIXAXIS DualShock 3"],
  ["Sony_Bravia", "Sony", "Sony BRAVIA KDL-22PX300", "#393949", "", "", "Console PlayStation PS2 PlayStation 2 TV 22 PX300"],
  ["Sony_PSX", "Sony", "Sony PSX DESR-5000", "#aab5cd", "", "", "Console PlayStation PlayStation 2 PS2 DVR HDD DESR PSX Giappone"],
  ["Sony_Classic", "Sony", "Sony PlayStation Classic", "#93949c", "", "", "Console PlayStation PS1 mini Classic USB"],
  ["Sony_OneLCD", "Sony", "Sony PS one con schermo LCD", "#93949c", "", "", "Console PlayStation PS1 PSone combo LCD 5 pollici"],
  ["Sony_One", "Sony", "Sony PS one", "#93949c", "", "", "Console PlayStation PS1 PS one PSone SCPH-100"],
  ["Tiger_GameCom", "Tiger Electronics", "Tiger game.com", "#4ccccb", "", "", "Console Tiger Electronics gamecom Pocket Pro"],
  ["Casio_Loopy", "Casio", "Casio Loopy", "#9c9ad9", "", "", "Console SV-100 My Seal Computer"],
  ["Sega_MultiMega", "Sega", "Sega Multi-Mega / Genesis CDX", "#ed674b", "", "", "Console Mega Drive CDX Sega CD"],
  ["Bandai_Playdia", "Bandai", "Bandai Playdia", "#5579f1", "", "", "Console Quick Interactive System QIS"],
  ["Pioneer_LaserActive", "Pioneer", "Pioneer LaserActive", "#d4b377", "", "", "Console CLD-A100 PAC-S10 PAC-N10"],
  ["Sega_Pico", "Sega", "Sega Pico", "#28c3bd", "", "", "Console Kids Computer Pico"],
  ["Fujitsu_FM_Towns_Marty", "Fujitsu", "Fujitsu FM Towns Marty", "#9eabd6", "", "", "Console Towns Marty"],
  ["Watara_Supervision", "Watara", "Watara Supervision", "#38d5c7", "", "", "Console QuickShot Supervision"],
  ["NEC_Handheld", "NEC", "NEC PC Engine GT / TurboExpress", "#858e92", "", "", "Console PC Engine GT TurboGrafx-16 Turbo Express"],
  ["NEC_SuperGrafx", "NEC", "NEC PC Engine SuperGrafx", "#4ebbea", "", "", "Console PC Engine Super Grafx"],
  ["Sharp_Twin_Famicom", "Sharp", "Sharp Twin Famicom", "#f54437", "", "", "Console Nintendo Disk System"],
  ["Casio_PV1000", "Casio", "Casio PV-1000", "#629ac7", "", "", "Console"],
  ["Entex_Adventure_Vision", "Entex", "Entex Adventure Vision", "#dd582e", "", "", "Console"],
  ["Arcadia", "GiG / Emerson", "Leonardo / Arcadia 2001", "#75c6ca", "", "", "Console Arcadia-2001 Leonardo"],
  ["Epoch_Cassette_Vision", "Epoch", "Epoch Cassette Vision", "#d2b292", "", "", "Console"],
  ["MB_Microvision", "Milton Bradley", "Milton Bradley Microvision", "#bb997c", "", "", "Console MB Block Buster"],
  ["Nintendo_Racing_112", "Nintendo", "Nintendo Color TV-Game Racing 112", "#f9b851", "", "", "Console CTG-CR112"],
  ["Interton_VC4000", "Interton", "Interton VC 4000", "#b2b4c6", "", "", "Console"],
  ["Bally_Arcade", "Bally", "Bally Arcade / Astrocade", "#bf8253", "", "", "Console Bally Arcade Astrovision"],
  ["RCA_Studio_II", "RCA", "RCA Studio II", "#d8c6a9", "", "", "Console"],
  ["Nintendo_GBA", "Nintendo", "Nintendo Game Boy Advance", "#5b59ac", "", "", "Console AGB-001 GBA Gameboy Advance"],
  ["Microsoft_Xbox", "Microsoft", "Microsoft Xbox", "#7fab2e", "", "", "Console Xbox original Duke Controller S Crystal Skeleton Halo Kasumi 2001"],
  ["Nintendo_GameCube", "Nintendo", "Nintendo GameCube", "#5348a6", "", "", "Console DOL-001 NGC GCN Indigo"],
  ["SNK_Neo_Geo_Pocket_Color", "SNK", "Neo Geo Pocket Color", "#4383ca", "", "", "Console SNK NGPC"],
  ["Bandai_WonderSwan", "Bandai", "Bandai WonderSwan", "#b59346", "", "", "Console SW-001 Pearl White"],
  ["Nintendo_GBC", "Nintendo", "Nintendo Game Boy Color", "#9560b8", "", "", "Console Gameboy Color CGB-001 GBC"],
  ["Sega_Nomad", "Sega", "Sega Nomad", "#434b94", "", "", "Console Genesis Mega Drive Nomad portable"],
  ["Atari_Lynx", "Atari", "Atari Lynx", "#ec993d", "", "", "Console Handy Epyx Atari Lynx"],
  ["Nintendo_GW_DK52", "Nintendo", "Nintendo Game & Watch · Donkey Kong", "#f87d28", "", "", "Console DK-52 Game and Watch Multi Screen"],
  ["Nintendo_Virtual_Boy", "Nintendo", "Nintendo Virtual Boy", "#cd252b", "", "", "Console"],
  ["Bandai_Pippin", "Bandai", "Bandai Pippin", "#437aba", "", "", "Console Apple Pippin PowerPC AppleJack Macintosh"],
  ["SNK_Neo_Geo_CD", "SNK", "Neo Geo CD", "#cf9d5a", "", "", "Console SNK NeoGeo CD CDZ"],
  ["Philips_CDi_450", "Philips", "Philips CD-i 450", "#568187", "", "", "Console CDi450 CD-i Compact Disc Interactive"],
  ["Panasonic_3DO", "Panasonic", "Panasonic 3DO REAL", "#998268", "", "", "Console R.E.A.L. 3DO Interactive Multiplayer"],
  ["Atari_Jaguar", "Atari", "Atari Jaguar", "#d3432c", "", "", "Console Jaguar 64 Atari Jaguar CD"],
  ["Amstrad_GX4000", "Amstrad", "Amstrad GX4000", "#d22050", "", "", "Console"],
  ["Atari_7800", "Atari", "Atari 7800 ProSystem", "#cb3b28", "", "", "Console CX24 CX78 Pro-Line 1984"],
  ["Sega_SG1000", "Sega", "Sega SG-1000", "#1d63c5", "", "", "Console SG1000 SG-1000 Computer Video Game"],
  ["Atari_5200", "Atari", "Atari 5200 SuperSystem", "#dc7a3a", "", "", "Console"],
  ["Coleco_Telstar_Arcade", "Coleco", "Coleco Telstar Arcade", "#a46c45", "", "", "Console"],
  ["Fairchild_Channel_F", "Fairchild", "Fairchild Channel F", "#f6bb4a", "", "", "Console Video Entertainment System VES"],
  ["Atari_Home_Pong", "Atari", "Atari Home Pong", "#aaff39", "", "", "Console Sears Tele-Games C-100 Pong"],
  ["Zanussi_Ping_O_Tronic", "Zanussi", "Zanussi Ping-O-Tronic", "#f06621", "", "", "Console Ping o tronic Pingotronic Sèleco Italia"],
  ["Sega_Dreamcast", "Sega", "Sega Dreamcast", "#de6335", "", "", "Console HKT-3000 Japan VMU Visual Memory Unit"],
  ["Sega_Saturn", "Sega", "Sega Saturn", "#525e99", "", "", "Console HST-3200 HST-3210 Japan GRAY control pad 6"],
  ["Nintendo_64", "Nintendo", "Nintendo 64", "#3c8a61", "", "", "Console N64 NUS-001 Japan tridente stick analogico"],
  ["Sony_PlayStation2", "Sony", "Sony PlayStation 2", "#324b8c", "", "", "Console PS2 fat SCPH-30001 DualShock 2 USA"],
  ["Sony_PlayStation", "Sony", "Sony PlayStation", "#6c8493", "", "", "Console PS1 PSX Playstation 1 SCPH-1000 Japan"],
  ["GCE_Vectrex", "GCE", "Vectrex", "#588197", "", "", "Console General Consumer Electronics MB vector"],
  ["Sega_Game_Gear", "Sega", "Sega Game Gear", "#555973", "", "", "Console GG handheld portable Japan"],
  ["Nintendo_Game_Boy", "Nintendo", "Nintendo Game Boy", "#738759", "", "", "Console Gameboy DMG-01 Dot Matrix"],
  ["SNK_Neo_Geo_AES", "SNK", "Neo Geo AES", "#b99c62", "", "", "Console NeoGeo Advanced Entertainment System arcade stick"],
  ["Nintendo_SNES", "Nintendo", "Super Nintendo Entertainment System", "#786da9", "", "", "Console Super Nintendo SNES PAL UK SNSP"],
  ["Sega_Mega_Drive", "Sega", "Sega Mega Drive", "#4978a0", "", "", "Console Genesis PAL Model 1 16 bit"],
  ["NEC_PC_Engine", "NEC", "NEC PC Engine", "#d8654c", "", "", "Console Hudson Soft PI-TG001 Japan TurboGrafx"],
  ["Sega_Master_System", "Sega", "Sega Master System", "#b34139", "", "", "Console Power Base SMS 1 PAL Europa"],
  ["Nintendo_NES", "Nintendo", "Nintendo Entertainment System", "#ae3a3b", "", "", "Console NES NES-001 toaster front loader USA"],
  ["Nintendo_Famicom", "Nintendo", "Nintendo Famicom", "#ac3441", "", "", "Console Family Computer Famicon HVC-001 Japan"],
  ["Mattel_Aquarius", "Mattel", "Mattel Aquarius", "#4778bc", "", "", "Console Radofin 5931 Microsoft BASIC Mini Expander", "USA · QWERTY"],
  ["ColecoVision", "Coleco", "ColecoVision", "#54759e", "", "", "Console Coleco Vision CBS USA"],
  ["Mattel_Intellivision", "Mattel", "Mattel Intellivision", "#997448", "", "", "Console Master Component 2609 Mattel Electronics"],
  ["Philips_G7000", "Philips", "Philips Videopac G7000", "#b43c3a", "", "", "Console G 7000 Odyssey 2 Videopac Computer", "Membrana · QWERTY"],
  ["Magnavox_Odyssey", "Magnavox", "Magnavox Odyssey", "#a77451", "", "", "Console 1TL200 Ralph Baer Odyssey 1"],
  ["Atari_2600", "Atari", "Atari 2600", "#964725", "", "", "Console VCS Video Computer System CX2600 CX2600A Junior Sunnyvale"],
  ["Cambridge_Z88", "Cambridge Computer", "Cambridge Z88", "#545f57", "", "", "Sinclair Clive Z 88 Z-88 Cambridge Computer Ltd OZ PipeDream BBC BASIC LCD", "Regno Unito · QWERTY"],
  ["Sharp_MZ2500", "Sharp", "Sharp MZ-2500 · MZ-2521", "#766343", "", "", "Super MZ MZ2500 MZ2521 Model 30", "Giappone · JIS"],
  ["Sharp_MZ80B", "Sharp", "Sharp MZ-80B", "#385978", "", "", "MZ80B SB-1510 SB-5510 Sharp Business", "Internazionale · ASCII"],
  ["IBM_PS2_70", "IBM", "IBM PS/2 Model 70", "#777b7a", "", "", "Personal System/2 8570 386 121 80386 VGA MCA", "USA"],
  ["IBM_PS2_60", "IBM", "IBM PS/2 Model 60", "#777b7a", "", "", "Personal System/2 8560 286 44 VGA MCA", "USA"],
  ["Olivetti_Quaderno", "Olivetti", "Olivetti Quaderno", "#555972", "", "", "PT-XT-20 PT XT V30 Quaderno originale A5 MS-ROM DOS", "Italia · QWERTY"],
  ["Olivetti_M240", "Olivetti", "Olivetti M240", "#772047", "", "", "M 240 8086 MS-DOS Italia", "Italia · QWERTY"],
  ["Olivetti_M28", "Olivetti", "Olivetti M28", "#434e60", "", "", "M 28 80286 AT MS-DOS ANK 2886 DSM 2812", "Danimarca · QWERTY"],
  ["Sun_Ultra_1", "Sun Microsystems", "Ultra 1 Creator", "#494879", "", "", "Sun Ultra 1 Creator Solaris SunOS Ultra_1", "USA"],
  ["Sun_SPARCstation_20", "Sun Microsystems", "SPARCstation 20", "#494879", "", "", "Sun SPARCstation 20 Solaris SunOS SPARCstation_20", "USA"],
  ["Sun_SPARCstation_10", "Sun Microsystems", "SPARCstation 10", "#494879", "", "", "Sun SPARCstation 10 Solaris SunOS SPARCstation_10", "USA"],
  ["Sun_SPARCstation_IPC", "Sun Microsystems", "SPARCstation IPC", "#494879", "", "", "Sun SPARCstation IPC Solaris SunOS SPARCstation_IPC", "USA"],
  ["Sun_SPARCstation_1", "Sun Microsystems", "SPARCstation 1", "#494879", "", "", "Sun SPARCstation 1 Solaris SunOS SPARCstation_1", "USA"],
  ["Sun_3_60", "Sun Microsystems", "Sun-3/60", "#494879", "", "", "Sun Sun-3/60 Solaris SunOS 3_60", "USA"],
  ["SGI_Indigo2Impact", "Silicon Graphics", "Indigo² IMPACT", "#7f3b69", "", "", "SGI IRIX MIPS Indigo2Impact", "USA"],
  ["SGI_Indy", "Silicon Graphics", "Indy", "#417ea7", "", "", "SGI IRIX MIPS Indy", "USA"],
  ["SGI_Indigo2", "Silicon Graphics", "Indigo²", "#17636a", "", "", "SGI IRIX MIPS Indigo2", "USA"],
  ["SGI_Indigo", "Silicon Graphics", "IRIS Indigo", "#483a7e", "", "", "SGI IRIX MIPS Indigo", "USA"],
  ["SGI_Personal_IRIS_4D35", "Silicon Graphics", "Personal IRIS 4D/35", "#4d4855", "", "", "SGI IRIX MIPS Personal_IRIS_4D35", "USA"],
  ["Sharp_CompactXVI", "Sharp", "Sharp X68000 Compact XVI", "#515761", "", "", "CZ-674C Human68k", "Giappone"],
  ["Sharp_X68000", "Sharp", "Sharp X68000", "#b2aa98", "", "", "CZ-600C Human68k", "Giappone"],
  ["Sharp_X1", "Sharp", "Sharp X1 CZ-800C", "#a53d4a", "", "", "X1 CZ800C Hu-BASIC", "Giappone"],
  ["Sharp_MZ821", "Sharp", "Sharp MZ-800 · MZ-821", "#9b8b73", "", "", "MZ800 821", "Regno Unito"],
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
  ["Olivetti_P101", "Olivetti", "Olivetti Programma 101", "#c1dacc", "", "", "Perottina P101 Perotto Bellini New York", "Tastiera numerica"],
  ["Xerox_Alto", "Xerox", "Xerox Alto", "#accac6", "", "", "PARC Palo Alto Smalltalk Diablo", "Tastiera USA"],
  ["R2E_Micral_N", "R2E", "R2E Micral N", "#e4bda4", "", "", "8008 Réalisation Études Électroniques France", "Pannello binario"],
  ["IBM_5100", "IBM", "IBM 5100", "#b3c9df", "", "", "Portable Computer BASIC APL", "Tastiera USA"],
  ["HP_85", "Hewlett-Packard", "Hewlett-Packard HP-85", "#d0d5ae", "", "", "Series 80 HP85 HP-85A", "Tastiera USA"],
  ["NEC_PC8801mkIISR", "NEC", "NEC PC-8801mkIISR", "#cbd7b5", "", "", "model 20 PC88 PC-8801 mkII SR N88 BASIC", "Giappone · Kana"],
  ["NEC_PC9801", "NEC", "NEC PC-9801", "#b6c8d8", "", "", "PC98 9800 NEC 8086 N88 BASIC", "Giappone · Kana"],
  ["Fujitsu_FMTowns_1989", "Fujitsu", "Fujitsu FM TOWNS", "#b3aed2", "", "", "TownsOS 386 CD-ROM modello originale", "Giappone · Kana"],
  ["Compaq_Portable", "Compaq", "Compaq Portable", "#bcd1d3", "", "", "IBM compatible 8088 Portable I Dual floppy", "USA · 83 tasti"],
  ["Compaq_Deskpro_386", "Compaq", "Compaq Deskpro 386", "#c8ceb6", "", "", "Intel 80386 Compaq 386/16", "USA · 101 tasti"],
  ["Tandy_1000", "Tandy", "Tandy 1000", "#d5c6af", "", "", "Radio Shack PCjr 8088 original", "USA · 90 tasti"],
  ["Amstrad_PC1512DD", "Amstrad", "Amstrad PC1512", "#c1cfe5", "", "", "PC 1512 PC1512DD doppio floppy GEM", "Regno Unito · 85 tasti"],
  ["TRS-80_Model_100", "Radio Shack", "TRS-80 Model 100", "#b4d8c6", "", "", "Radio Shack Tandy Kyocera portatile", "Tastiera USA"],
  ["Epson_HX20", "Epson", "Epson HX-20", "#d8c3bc", "", "", "HX20 HC-20 Epson BASIC stampante portatile", "Tastiera USA"],
  ["Toshiba_T1100", "Toshiba", "Toshiba T1100", "#becbd9", "", "", "T-1100 portatile PC XT laptop", "Tastiera USA"],
  ["IBM_ThinkPad_700C", "IBM", "IBM ThinkPad 700C", "#afc6db", "", "", "Think Pad laptop TrackPoint 700 C", "QWERTY"],
  ["Kaypro_II", "Kaypro", "Kaypro II", "#b1cee3", "", "", "Non-Linear Systems Kaypro 2 CP/M Z80", "Tastiera USA"],
  ["Elektronika_BK0010", "Elektronika", "Elektronika BK-0010", "#a8cfc8", "", "", "Электроника БК-0010 BK0010 URSS Unione Sovietica FOCAL membrana", "Cirillico e latino"],
  ["Gradiente_Expert_XP800", "Gradiente", "Gradiente Expert XP-800", "#adbfdb", "", "", "XP800 MSX Brasile Brasil Expert 1.0", "Brasile · QWERTY"],
  ["Microbee_PC85", "Microbee", "Microbee PC85", "#e2ca9c", "", "", "Applied Technology Personal Communicator Premium Series Australia PC 85", "Australia · QWERTY"],
  ["Sinclair_PC200", "Sinclair", "Sinclair PC200", "#d5a795", "", "", "PC 200 Amstrad PC20 Professional Series 512K", "Regno Unito · 102 tasti"],
  ["Sinclair_PC500", "Sinclair", "Sinclair PC500", "#b9d1de", "", "", "PC 500 Amstrad PC1512 SD Professional Series", "Regno Unito · 85 tasti"],
  ["Sinclair_APC386SX", "Sinclair", "Sinclair APC 386SX", "#d3cbbd", "", "", "APC386 SX Amstrad PC3386SX Sinclair by Amstrad", "Regno Unito · 102 tasti"],
  ["Amstrad_PC20", "Amstrad", "Amstrad PC20", "#afcbbf", "", "", "PC 20 PC-20 Sinclair PC200 512K", "Regno Unito · 102 tasti"],
  ["Amstrad_PC1640", "Amstrad", "Amstrad PC1640", "#c1cfe5", "", "", "PC 1640 PC6400 EGA"],
  ["Amstrad_PPC512", "Amstrad", "Amstrad PPC512", "#c6d4bb", "", "", "PPC 512 Portable Personal Computer"],
  ["Amstrad_PPC640", "Amstrad", "Amstrad PPC640", "#bccbe0", "", "", "PPC 640 Portable Personal Computer"],
  ["Amstrad_CPC_472", "Amstrad", "CPC 472", "#a8c9cd", "", "", "CPC472 Indescomp Spagna Espana España ñ 72K"],
  ["Amstrad_PCW_8512", "Amstrad", "Amstrad PCW 8512", "#c8caba", "", "", "PCW8512 Joyce 512 CP/M LocoScript", "Regno Unito · 82 tasti"],
  ["Amstrad_PCW_9256", "Amstrad", "Amstrad PcW 9256", "#d3d5bf", "", "", "PcW9256 LocoScript CP/M", "Regno Unito · 82 tasti"],
  ["Amstrad_PCW_9512Plus", "Amstrad", "Amstrad PcW 9512+", "#d3d5bf", "", "", "PcW9512+ LocoScript CP/M", "Regno Unito · 82 tasti"],
  ["Amstrad_PCW_10", "Amstrad", "Amstrad PcW 10", "#d3d5bf", "", "", "PcW10 LocoScript CP/M", "Regno Unito · 82 tasti"],
  ["Amstrad_PCW_16", "Amstrad", "Amstrad PcW 16", "#d2bac8", "", "", "PcW16 Rosanne Anne", "Regno Unito · 102 tasti"],
  ["Amstrad_MegaPC", "Amstrad", "Amstrad Mega PC", "#bfd2c5", "", "", "Mega Drive Amstrad PC7386SX Sega 386SX Dual Sync", "Regno Unito · 102 tasti"],
  ["Amstrad_PC4386SX", "Amstrad", "Amstrad PC4386SX", "#b3c9df", "", "", "Baby PC Mini Shoehorn PC 4386 SX", "Regno Unito · 102 tasti"],
  ["Amstrad_Integra", "Amstrad", "Amstrad Integra PC/TV", "#d9c7af", "", "", "Integra TV Windows 95 all in one CD-ROM", "Regno Unito · 102 tasti"],
  ["Computer_Devices_DOT", "Computer Devices", "Computer Devices DOT", "#d8bd9b", "", "", "Computer Devices Inc CDI DOT 8088 thermal printer portatile", "USA · QWERTY"],
  ["Amstrad_NC100", "Amstrad", "Amstrad NC100", "#b7cedf", "", "", "Notepad NC 100 UK", "Regno Unito · 64 tasti"],
  ["Amstrad_NC150", "Amstrad", "Amstrad NC150", "#b7cedf", "", "", "Notepad NC 150 Italia Italiano", "Italia · 64 tasti"],
  ["Amstrad_NC200", "Amstrad", "Amstrad NC200", "#b7cedf", "", "", "Notepad NC 200 UK", "Regno Unito · 64 tasti"],
  ["Amstrad_ALT286", "Amstrad", "Amstrad ALT-286", "#c3cddf", "", "", "ALT 286 ALT286 Laptop Notebook", "Regno Unito · 85 tasti"],
  ["Amstrad_ALT386SX", "Amstrad", "Amstrad ALT-386SX", "#c3cddf", "", "", "ALT 386SX ALT386SX Laptop Notebook", "Regno Unito · 85 tasti"],
  ["Amstrad_ACL386SX", "Amstrad", "Amstrad ACL-386SX", "#bad5d0", "", "", "ACL 386SX ACL386SX Laptop Notebook", "Regno Unito · 85 tasti"],
  ["Amstrad_ANB386SX", "Amstrad", "Amstrad ANB-386SX", "#d8c6b5", "", "", "ANB 386SX ANB386SX Laptop Notebook", "Regno Unito · 84 tasti"],
  ["Amstrad_PDA600", "Amstrad", "Amstrad PenPad PDA600", "#d8cbb9", "", "", "Pen Pad PDA 600 Amstrad agenda elettronica stilo", "Stilo · Regno Unito"],
  ["Amstrad_PC1000", "Amstrad", "Amstrad PC1000", "#c9d6cb", "", "", "PC1286 PC1386 PC 1286 1386 VGA"],
  ["Amstrad_PC2000", "Amstrad", "Amstrad PC2000", "#bed0e6", "", "", "PC2086 S PC2086/30 PC2286/40 PC2386/65 VGA PC 2086 2286 2386"],
  ["Amstrad_PC3000", "Amstrad", "Amstrad PC3000", "#c4d2da", "", "", "PC3086 PC3286 PC3386SX 3386 SX Generation 3"],
  ["Amstrad_PC5000", "Amstrad", "Amstrad PC5000", "#e1cfc3", "", "", "PC5086 PC5286 Series 5 PC 5086 5286"],
  ["Amstrad_PC7000", "Amstrad", "Amstrad PC7000", "#bfcfe7", "", "", "PC7286 PC7386SX PC7486SLC Amstrad Desktop PC 7286 7386 SX 7486 SLC"],
  ["Amstrad_PC9000", "Amstrad", "Amstrad PC9000", "#c8c9dd", "", "", "PC9486 PC9486i PC9555i 9486i 9555i Pentium PCI Multimedia DX2"],
  ["Amstrad_PC6486SX", "Amstrad", "Amstrad PC6486SX", "#bed6cc", "", "", "Series 6 PC 6486 SX PC6000 PC6486 i486", "Regno Unito · 102 tasti"],
  ["Amstrad_PC8486", "Amstrad", "Amstrad LP 8486 SX-25", "#cad9c7", "", "", "Amstrad PC8486 PC 8486 LP 8486 SX 25 PC8000 Amstrad by Intel EISA", "Regno Unito · 102 tasti"],
  ["Apple_Newton", "Apple", "Apple Newton MessagePad", "#b9ccdf", "", "", "PDA Newton OMP MP100 MP110 MP120 MP130 MP2000 MP2100 Apple palmare"],
  ["Apple_eMate300", "Apple", "Apple eMate 300", "#dabfa8", "", "", "Newton eMate 300 palmare scuola laptop", "Tastiera USA · Stilo"],
  ["Psion_OrganiserII", "Psion", "Psion Organiser II", "#d7bba1", "", "", "Organizer Datapak Organiser 2 agenda LZ64"],
  ["Psion_Series3", "Psion", "Psion Series 3", "#c6d6bf", "", "", "EPOC SIBO Psion Pocket Book"],
  ["Acorn_PocketBook", "Acorn", "Acorn Pocket Book", "#c8dbc0", "", "", "EPOC SIBO Psion Pocket Book"],
  ["Psion_Series5", "Psion", "Psion Series 5", "#b6cebd", "", "", "EPOC Symbian touch screen"],
  ["Psion_Revo", "Psion", "Psion Revo", "#c7d6e1", "", "", "EPOC Symbian touch screen"],
  ["Psion_OrganiserI", "Psion", "Psion Organiser I", "#c1d4d7", "", "", "Organizer Datapak Organiser 2 agenda LZ64", "ABC · 36 tasti"],
  ["Psion_Siena", "Psion", "Psion Siena", "#c9cadb", "", "", "EPOC SIBO Psion Pocket Book", "Tastiera UK"],
  ["Psion_Series7", "Psion", "Psion Series 7", "#c3c0d3", "", "", "EPOC Symbian touch screen", "Tastiera UK · Stilo"],
  ["Psion_netBook", "Psion", "Psion netBook", "#c3c0d3", "", "", "EPOC Symbian touch screen", "Tastiera UK · Stilo"],
  ["Psion_MC400", "Psion", "Psion MC400", "#c2cec9", "", "", "MC 400 Mobile Computer", "Tastiera UK"],
  ["Psion_WorkaboutMX", "Psion", "Psion Workabout mx", "#ced8da", "", "", "Workabout Work about industriale", "ABC · 57 tasti"],
  ["HP_Palmtop", "Hewlett-Packard", "HP Palmtop LX", "#b0d1cb", "", "", "Hewlett Packard Lotus 123 Palmtop PC"],
  ["HP_OmniGo", "Hewlett-Packard", "HP OmniGo", "#c9d8bd", "", "", "Hewlett Packard GEOS Organizer"],
  ["HP_Jornada", "Hewlett-Packard", "HP Jornada", "#c5c6e4", "", "", "Hewlett Packard Windows CE Handheld PC"],
  ["HP_620LX", "Hewlett-Packard", "HP Palmtop PC 620LX", "#c5d0c8", "", "", "Hewlett Packard Windows CE Handheld PC", "QWERTY USA"],
  ["Palm_Pilot", "Palm", "Pilot", "#ccdfcb", "", "", "Palm Computing 3Com US Robotics PalmPilot Graffiti"],
  ["Palm_PalmPilot", "Palm", "PalmPilot", "#b4cdce", "", "", "Palm Computing 3Com US Robotics PalmPilot Graffiti"],
  ["Palm_III", "Palm", "Palm III", "#cbcfbe", "", "", "Palm Computing 3Com US Robotics PalmPilot Graffiti"],
  ["Palm_V", "Palm", "Palm V", "#c1cba9", "", "", "Palm Computing 3Com US Robotics PalmPilot Graffiti"],
  ["Handspring_Visor", "Handspring", "Handspring Visor", "#adcae9", "", "", "Palm OS Visor Deluxe Springboard"],
  ["Handspring_VisorEdge", "Handspring", "Handspring Visor Edge", "#d8c2c0", "", "", "Palm OS Visor Deluxe Springboard"],
  ["Palm_m100", "Palm", "Palm m100", "#c5b5cc", "", "", "Palm Computing 3Com US Robotics PalmPilot Graffiti", "2 MB"],
  ["Palm_m505", "Palm", "Palm m505", "#d4c2b9", "", "", "Palm Computing 3Com US Robotics PalmPilot Graffiti", "8 MB"],
  ["EO_Communicator", "EO", "EO Personal Communicator", "#d7c9a8", "", "", "AT&T GO PenPoint Hobbit eo"],
  ["Sharp_ExpertPad", "Sharp", "Sharp ExpertPad", "#b4c8c9", "", "", "Expert Pad Newton Apple PDA"],
  ["GRiD_GRiDPad1900", "GRiD", "GRiDPad 1900", "#c8c0ab", "", "", "Grid Systems GridPad 1900 pen tablet GRiDPen DOS", ""],
  ["Motorola_Marco", "Motorola", "Motorola Marco", "#b9d1c1", "", "", "Apple Newton wireless radio ARDIS", ""],
  ["Sony_MagicLink_PIC1000", "Sony", "Sony Magic Link PIC-1000", "#d9c2a8", "", "", "General Magic Cap PIC 1000", ""],
  ["Motorola_Envoy", "Motorola", "Motorola Envoy", "#bacece", "", "", "General Magic Cap Wireless Communicator", ""],
  ["Toshiba_Libretto", "Toshiba", "Toshiba Libretto", "#bdcfd5", "", "", "Libretto 20 50CT 100CT mini notebook Toshiba"],
  ["Sharp_PC1500", "Sharp", "Sharp PC-1500", "#d9cbb6", "", "", "PC 1500 Pocket Computer BASIC", "QWERTY JIS"],
  ["Tandy_TRS80_PC1", "Radio Shack", "TRS-80 Pocket Computer", "#e5cdaa", "", "", "TRS 80 Tandy Radio Shack PC-1 PC1 Sharp PC-1211", "QWERTY USA"],
  ["HP_75C", "Hewlett-Packard", "HP-75C", "#d3c9b0", "", "", "Hewlett Packard HP 75C BASIC", "QWERTY USA"],
  ["HP_71B", "Hewlett-Packard", "HP-71B", "#cdb895", "", "", "Hewlett Packard HP 71B BASIC", "QWERTY USA"],
  ["GRiD_Compass1101", "GRiD", "GRiD Compass 1101", "#cebfab", "", "", "Grid Compass 1100 1101 Bill Moggridge NASA", "QWERTY USA"],
  ["Poqet_PC", "Poqet", "Poqet PC", "#d2cac1", "", "", "Poqet Computer Corporation Fujitsu Classic DOS", "QWERTY USA"],
  ["Epson_PX8", "Epson", "Epson PX-8 Geneva", "#c1cfd1", "", "", "Epson PX 8 Geneva CP/M microcassette", "QWERTY internazionale"],
  ["IBM_ThinkPad701C", "IBM", "IBM ThinkPad 701C", "#babbcc", "", "", "Butterfly TrackWrite Thinkpad 701 TrackPoint IBM", "QWERTY USA"],
  ["Olivetti_Envision_P75", "Olivetti", "Olivetti Envision P75", "#bdc9df", "", "", "Envision Pentium Olipilot TV", "Italiana · Infrarossi"],
  ["Be_BeBox", "Be", "BeBox Dual603-66", "#c5c6e5", "", "", "Be Inc BeOS Be Box 66 MHz blinkenlights", "USA · 101 tasti"],
  ["SGI_O2", "Silicon Graphics", "Silicon Graphics O2", "#bacfdf", "", "", "SGI IRIX MIPS O₂", "USA · Granite"],
  ["Canon_Cat", "Canon", "Canon Cat", "#e2c6bb", "", "", "Jef Raskin V777 Work Processor", "USA · LEAP"],
  ["HP_Integral", "HP", "HP Integral PC", "#edd7ab", "", "", "Hewlett Packard 9807A HP UX", "Italiana · QZERTY"],
  ["Nokia_9000", "Nokia", "Nokia 9000 Communicator", "#c5dbd9", "", "", "GSM GEOS Nokia 9000", "QWERTY · Communicator"],
  ["Sony_PCG_C1", "Sony", "Sony VAIO PCG-C1", "#c6c6e4", "", "", "VAIO PictureBook PCG C1 Motion Eye", "Giappone · JIS"],
  ["Compaq_iPAQ_H3650", "Compaq", "Compaq iPAQ H3650", "#dddaae", "", "", "Pocket PC iPAQ 3600 H 3650 PDA", ""],
  ["Sharp_Zaurus_SLC700", "Sharp", "Sharp Zaurus SL-C700", "#c9dbe2", "", "", "Linux SL C700 CG Silicon", "Giappone · QWERTY"],
  ["Sony_CLIE_UX50", "Sony", "Sony CLIÉ PEG-UX50", "#bed4ec", "", "", "Sony Clie PEG UX50 Palm OS", "Internazionale · QWERTY"],
  ["Sega_SC3000", "Sega", "Sega SC-3000", "#91bbdf", "", "", "SEGA Personal Computer SC3000 SC3000H Giappone BASIC"],
  ["Memotech_MTX512", "Memotech", "Memotech MTX512", "#c39e9d", "", "", "MTX 512 Z80", "Regno Unito · MTX"],
  ["NEC_PC8001", "NEC", "NEC PC-8001", "#dbceb2", "", "", "NEC PC8001 N BASIC", "Giappone · Kana"],
  ["Fujitsu_FM7", "Fujitsu", "Fujitsu FM-7", "#dbd9cd", "", "", "Fujitsu Micro 7 FM7 F BASIC", "Giappone · Kana"],
  ["Coleco_ADAM", "Coleco", "Coleco ADAM", "#ead3a6", "", "", "ColecoVision Family Computer System SmartWriter 2410", "USA · Smart Keys"],
  ["Philips_NMS9100_XT", "Philips", "Philips NMS 9100 XT", "#b2cbd8", "", "", "8088-2 9105 9110 9111 9115 9116 PC XT MS-DOS NMS9100", "XT · 83 tasti"],
  ["Philips_NMS9100_AT", "Philips", "Philips NMS 9100 AT", "#bfcbb9", "", "", "80286 AT286 9120 9125 9126 9130 MS-DOS NMS9100", "AT · 101 tasti"],
  ["Philips_P2000T", "Philips", "Philips P2000T", "#d7bc8f", "", "", "P 2000 T P2001 cassette BASIC Z80", "QWERTY · NL"],
  ["Philips_P2000M", "Philips", "Philips P2000M", "#b7c1bc", "", "", "P 2000 M P2033 Z80 CP/M monitor 80 colonne", "QWERTY · NL"],
  ["Philips_P2000C", "Philips", "Philips P2000C", "#b7cfbf", "", "", "P 2000 C portatile trasportabile CP/M Z80A", "QWERTY · NL"],
  ["Philips_YES", "Philips", "Philips :YES", "#dabab0", "", "", "P2056 80186 DOS Plus YES", "QWERTY"],
  ["Philips_VG5000", "Philips", "Philips VG 5000 µ", "#e1b779", "", "", "VG5000 VG-5000 VG5K Schneider Radiola France", "AZERTY · FR"],
  ["Philips_VG-8000", "Philips", "Philips VG-8000", "#d8b695", "", "", "MSX MSX1 VG8000 Phonola", "QWERTY"],
  ["Philips_VG-8010", "Philips", "Philips VG-8010", "#a5c9d6", "", "", "MSX MSX1 VG8010 Phonola", "QWERTY"],
  ["Philips_NMS8220", "Philips", "Philips NMS 8220", "#b6bedd", "", "", "MSX2 NMS8220", "QWERTY"],
  ["Philips_VG-8235", "Philips", "Philips VG-8235", "#c89d86", "", "", "MSX2 VG8235 Phonola", "QWERTY"],
  ["Philips_NMS8245", "Philips", "Philips NMS 8245", "#acc7c2", "", "", "MSX2 NMS8245 Phonola", "QWERTY"],
  ["Philips_NMS8280", "Philips", "Philips NMS 8280", "#d7b79a", "", "", "MSX2 NMS8280 Phonola", "QWERTY"],
  ["Philips_NMS8250", "Philips", "Philips NMS 8250 / 8255", "#abbbd4", "", "", "MSX2 NMS8250 NMS8255", "Internazionale"],
  ["Yamaha_CX5M", "Yamaha", "Yamaha CX5M", "#557e7d", "", "", "MSX1 Music Computer SFG-01", "Internazionale"],
  ["Sony_HB75P", "Sony", "Sony Hit Bit HB-75P", "#373941", "", "", "MSX1 HB75P", "Internazionale"],
  ["Olivetti_Prodest_PC1", "Olivetti", "Olivetti Prodest PC1", "#dbac49", "", "", "PC 1 PC-1 NEC V40", "Internazionale"],
  ["Olivetti_M15Plus", "Olivetti", "Olivetti M15 Plus", "#752146", "", "", "M 15 Plus M15+ portatile IBM compatibile LCD retroilluminato MS-DOS floppy", "Svizzera · QWERTZ"],
  ["Olivetti_M15", "Olivetti", "Olivetti M15", "#234677", "", "", "M 15 portatile IBM compatibile LCD MS-DOS floppy", "Italia · QWERTY"],
  ["Olivetti_M21", "Olivetti", "Olivetti M21", "#50535a", "", "", "trasportabile 8086 MS-DOS", "Internazionale"],
  ["Olivetti_M24", "Olivetti", "Olivetti M24", "#767d82", "", "", "8086 PC AT&T 6300 MS-DOS", "Internazionale"],
  ["Olivetti_M10", "Olivetti", "Olivetti M10", "#697255", "", "", "M 10 Kyocera portatile LCD BASIC QZERTY", "Italia · QZERTY"],
  ["Olivetti_M20", "Olivetti", "Olivetti M20", "#b28645", "", "", "L1 PCOS Z8001 M20 ST M20ST", "USA · ASCII + BASIC"],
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
  ['Philips_VG-8020', 'Philips', 'Philips VG-8020', '#acd7d2', '', '', 'MSX MSX1 VG8020 Philips MSX VG 8020'],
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
  Nintendo_Switch: {
    cover: "Neon", comparison: null,
    variants: [
      ["Neon", "Blu e rosso neon", "#82ddeb", "HAC-001 con Joy-Con neon e base antracite."],
      ["Grey", "Grigio", "#a2a4a7", "Versione di lancio con entrambi i Joy-Con grigi."],
      ["Island", "Animal Crossing", "#c6f4e4", "Joy-Con pastello e base illustrata con isola e palma."],
    ]
  },
  Nintendo_SwitchLite: {
    cover: "Turquoise", comparison: null,
    variants: [
      ["Turquoise", "Turchese", "#90dcdc", "HDH-001 con croce direzionale e comandi integrati, senza uscita TV."],
      ["Grey", "Grigio", "#b1b2b5", "HDH-001 con croce direzionale e comandi integrati, senza uscita TV."],
      ["Yellow", "Giallo", "#f7e398", "HDH-001 con croce direzionale e comandi integrati, senza uscita TV."],
      ["Coral", "Corallo", "#f9b9bf", "HDH-001 con croce direzionale e comandi integrati, senza uscita TV."],
      ["Blue", "Blu", "#9facd5", "HDH-001 con croce direzionale e comandi integrati, senza uscita TV."],
      ["Hyrule", "Hyrule Edition", "#decdae", "HDH-001 con croce direzionale e comandi integrati, senza uscita TV."],
    ]
  },
  Nintendo_SwitchOLED: {
    cover: "White", comparison: null,
    variants: [
      ["White", "Bianco", "#f4f4f3", "HEG-001 con cornice più sottile, pannello OLED da 7 pollici e base dagli angoli arrotondati."],
      ["Neon", "Neon", "#81dbed", "HEG-001 con cornice più sottile, pannello OLED da 7 pollici e base dagli angoli arrotondati."],
      ["Kingdom", "Tears of the Kingdom", "#e7d6b2", "HEG-001 con cornice più sottile, pannello OLED da 7 pollici e base dagli angoli arrotondati."],
      ["Mario", "Rosso Mario", "#f09194", "HEG-001 con cornice più sottile, pannello OLED da 7 pollici e base dagli angoli arrotondati."],
    ]
  },
  Nintendo_Switch2: {
    cover: "Launch", comparison: null,
    variants: [
      ["Launch", "Blu e rosso", "#98999b", "Joy-Con 2 con innesto magnetico, tasto C e schermo da 7,9 pollici."],
      ["Pastel", "Viola chiaro e verde chiaro", "#98999b", "Joy-Con 2 con innesto magnetico, tasto C e schermo da 7,9 pollici. Coppia di controller venduta separatamente."],
      ["Deep", "Blu e giallo chiaro", "#98999b", "Joy-Con 2 con innesto magnetico, tasto C e schermo da 7,9 pollici. Coppia di controller venduta separatamente."],
      ["Zelda", "Zelda · 40º anniversario", "#90aca4", "Joy-Con 2 con innesto magnetico, tasto C e schermo da 7,9 pollici."],
    ]
  },
  Nintendo_DS: {
    cover: "Silver", comparison: "comandi",
    variants: [
      ["Silver", "Argento", "#dbdddf", "Prima scocca con pulsante di accensione sopra la croce. Argento."],
      ["Blue", "Electric Blue", "#98accc", "Prima scocca con pulsante di accensione sopra la croce. Electric Blue."],
    ]
  },
  Nintendo_DSLite: {
    cover: "White", comparison: "comandi",
    variants: [
      ["White", "Bianco", "#f4f4f3", "Scocca sottile e spie sulla cerniera destra. Bianco."],
      ["Black", "Nero", "#98999b", "Scocca sottile e spie sulla cerniera destra. Nero."],
      ["Pink", "Rosa", "#f4d9e0", "Scocca sottile e spie sulla cerniera destra. Rosa."],
    ]
  },
  Nintendo_DSi: {
    cover: "Black", comparison: "comandi",
    variants: [
      ["Black", "Nero", "#98999b", "Fotocamera nella cerniera e tre indicatori a sinistra. Nero."],
      ["White", "Bianco", "#f4f4f3", "Fotocamera nella cerniera e tre indicatori a sinistra. Bianco."],
      ["Blue", "Blu metallico", "#909fbc", "Fotocamera nella cerniera e tre indicatori a sinistra. Blu metallico."],
    ]
  },
  Nintendo_DSiXL: {
    cover: "Wine", comparison: "comandi",
    variants: [
      ["Wine", "Bordeaux", "#ba9498", "Fotocamera nella cerniera e tre indicatori a sinistra. Bordeaux."],
      ["Brown", "Marrone scuro", "#9f9898", "Fotocamera nella cerniera e tre indicatori a sinistra. Marrone scuro."],
    ]
  },
  Nintendo_3DS: {
    cover: "Aqua", comparison: "comandi",
    variants: [
      ["Aqua", "Aqua Blue", "#89bac8", "Schermo panoramico e regolazione 3D laterale. Aqua Blue."],
      ["Black", "Cosmos Black", "#98999b", "Schermo panoramico e regolazione 3D laterale. Cosmos Black."],
    ]
  },
  Nintendo_3DSXL: {
    cover: "Red", comparison: "comandi",
    variants: [
      ["Red", "Rosso e nero", "#98999b", "Schermo panoramico e regolazione 3D laterale. Rosso e nero."],
      ["Blue", "Blu e nero", "#98999b", "Schermo panoramico e regolazione 3D laterale. Blu e nero."],
    ]
  },
  Nintendo_2DS: {
    cover: "Blue", comparison: "comandi",
    variants: [
      ["Blue", "Nero e blu", "#98999b", "Corpo monoblocco e due finestre. Nero e blu."],
      ["Red", "Bianco e rosso", "#f4f4f3", "Corpo monoblocco e due finestre. Bianco e rosso."],
    ]
  },
  Nintendo_New3DS: {
    cover: "White", comparison: "comandi",
    variants: [
      ["White", "Bianco", "#f4f4f3", "C Stick a destra, Circle Pad a sinistra. Bianco."],
      ["Black", "Nero", "#98999b", "C Stick a destra, Circle Pad a sinistra. Nero."],
    ]
  },
  Nintendo_New3DSXL: {
    cover: "Blue", comparison: "comandi",
    variants: [
      ["Blue", "Blu metallizzato", "#939cab", "C Stick a destra, Circle Pad a sinistra. Blu metallizzato."],
      ["Black", "Nero metallizzato", "#929398", "C Stick a destra, Circle Pad a sinistra. Nero metallizzato."],
    ]
  },
  Nintendo_New2DSXL: {
    cover: "Black", comparison: "comandi",
    variants: [
      ["Black", "Nero e turchese", "#98999b", "C Stick a destra, Circle Pad a sinistra. Nero e turchese."],
      ["White", "Bianco e arancione", "#f4f4f3", "C Stick a destra, Circle Pad a sinistra. Bianco e arancione."],
    ]
  },
  Nintendo_Game_Boy: {
    pageId: 'Nintendo_Game_Boy_varianti',
    cover: "", comparison: "comandi",
    variants: [
      ["", "Grigio classico", "#ced1ce", "DMG-01 grigio con pulsanti bordeaux."],
      ["Red", "Play It Loud! · Rosso", "#e39397", "DMG-01 Play It Loud! con cornice scura e tasti neri. Rosso."],
      ["Yellow", "Play It Loud! · Giallo", "#f5dd8b", "DMG-01 Play It Loud! con cornice scura e tasti neri. Giallo."],
      ["Black", "Play It Loud! · Nero", "#9f9fa1", "DMG-01 Play It Loud! con cornice scura e tasti neri. Nero."],
      ["Green", "Play It Loud! · Verde", "#92c1a7", "DMG-01 Play It Loud! con cornice scura e tasti neri. Verde."],
      ["Blue", "Play It Loud! · Blu", "#90aad1", "DMG-01 Play It Loud! con cornice scura e tasti neri. Blu."],
      ["Clear", "Play It Loud! · Trasparente", "#d8dddf", "DMG-01 Play It Loud! con cornice scura e tasti neri. Trasparente."],
    ]
  },
  Nintendo_GameBoyPocket: {
    cover: "Silver", comparison: "comandi",
    variants: [
      ["Silver", "Argento · prima serie", "#d9dcde", "MGB-001 con cornice argento e senza spia di alimentazione."],
      ["Red", "Rosso", "#e4919a", "MGB-001 con cornice nera e spia di alimentazione."],
      ["Black", "Nero", "#98999b", "MGB-001 con cornice nera e spia di alimentazione."],
    ]
  },
  Nintendo_GameBoyLight: {
    cover: "Gold", comparison: "comandi",
    variants: [
      ["Gold", "Oro", "#e1d4bd", "MGB-101 giapponese con illuminazione elettroluminescente azzurra."],
      ["SilverLight", "Argento", "#d9dcde", "MGB-101 giapponese con illuminazione elettroluminescente azzurra."],
    ]
  },
  Nintendo_GBA: {
    pageId: 'Nintendo_GBA_varianti',
    cover: "", comparison: "comandi",
    variants: [
      ["", "Indigo", "#bab5d2", "AGB-001 indaco con due tasti dorsali."],
      ["Glacier", "Glacier", "#d6dff3", "AGB-001 con tasti dorsali e altoparlante a destra. Glacier."],
      ["White", "Bianco", "#f4f4f3", "AGB-001 con tasti dorsali e altoparlante a destra. Bianco."],
      ["Black", "Nero", "#98999b", "AGB-001 con tasti dorsali e altoparlante a destra. Nero."],
    ]
  },
  Nintendo_GBASP: {
    cover: "Cobalt", comparison: "comandi",
    variants: [
      ["Cobalt", "Cobalt · AGS-001", "#98a2ce", "Schermo con illuminazione frontale, cerniera in tre sezioni e pulsante luce sopra l’altoparlante."],
      ["Silver", "Platinum · AGS-001", "#d9dcde", "Schermo con illuminazione frontale, cerniera in tre sezioni e pulsante luce sopra l’altoparlante."],
      ["Classic", "Classic NES · AGS-001", "#dadad8", "Schermo con illuminazione frontale, cerniera in tre sezioni e pulsante luce sopra l’altoparlante."],
      ["Pearl", "Pearl Blue · AGS-101", "#c8dae2", "Schermo retroilluminato, cerniera in tre sezioni e pulsante luce sopra l’altoparlante."],
      ["Graphite", "Graphite · AGS-101", "#a1a1a3", "Schermo retroilluminato, cerniera in tre sezioni e pulsante luce sopra l’altoparlante."],
    ]
  },
  Nintendo_Micro: {
    cover: "Silver", comparison: "comandi",
    variants: [
      ["Silver", "Argento", "#d9dcde", "OXY-001 con frontalino intercambiabile, tre fori audio e tasti sul bordo inferiore. Argento."],
      ["Black", "Nero", "#98999b", "OXY-001 con frontalino intercambiabile, tre fori audio e tasti sul bordo inferiore. Nero."],
      ["Pink", "Rosa", "#eaa3c1", "OXY-001 con frontalino intercambiabile, tre fori audio e tasti sul bordo inferiore. Rosa."],
      ["FC", "Famicom", "#d09aa0", "OXY-001 con frontalino intercambiabile, tre fori audio e tasti sul bordo inferiore. Famicom."],
    ]
  },
  Nintendo_Wii: {
    cover: "White", comparison: "telecomando",
    variants: [
      ["White", "RVL-001 · bianca", "#f4f4f3", "RVL-001 verticale sul supporto, con telecomando Wii e Nunchuk."],
      ["Black", "RVL-001 · nera", "#8f8f91", "RVL-001 verticale sul supporto, con telecomando Wii e Nunchuk."],
      ["Red", "25º anniversario", "#df9093", "RVL-001 verticale sul supporto, con telecomando Wii e Nunchuk."],
      ["Family", "Family Edition · bianca", "#f4f4f3", "RVL-101 orizzontale, marchio Wii ruotato e sportello SD."],
      ["Blue", "Family Edition · azzurra", "#84d5e7", "RVL-101 orizzontale, marchio Wii ruotato e sportello SD."],
      ["Mini", "Wii mini", "#e4919a", "RVL-201 rossa e nera con caricamento dall’alto."],
    ]
  },
  Nintendo_WiiU: {
    cover: "Basic", comparison: "wiipad",
    variants: [
      ["Basic", "Basic · 8 GB", "#f4f4f3", "WUP-001 con Wii U GamePad, doppia levetta, lettore NFC e schermo tattile da 6,2 pollici."],
      ["Premium", "Premium · 32 GB", "#8f8f92", "WUP-001 con Wii U GamePad, doppia levetta, lettore NFC e schermo tattile da 6,2 pollici."],
    ]
  },
  Nintendo_64: {
    pageId: 'Nintendo_64_varianti',
    cover: "", comparison: "console",
    variants: [
      ["", "Charcoal Grey", "#9c9fa2", "Console NUS-001 e controller grigio a tre impugnature."],
      ["Ice", "Ice Blue", "#9fd7e6", "Serie Funtastic, scocca e controller coordinati in finitura traslucida Ice Blue."],
      ["Grape", "Grape Purple", "#b0a8c8", "Serie Funtastic, scocca e controller coordinati in finitura traslucida Grape Purple."],
      ["Jungle", "Jungle Green", "#92c8b9", "Serie Funtastic, scocca e controller coordinati in finitura traslucida Jungle Green."],
      ["Smoke", "Smoke Black", "#a9a9ac", "Serie Funtastic, scocca e controller coordinati in finitura traslucida Smoke Black."],
      ["Fire", "Fire Orange", "#f3b08e", "Serie Funtastic, scocca e controller coordinati in finitura traslucida Fire Orange."],
      ["Watermelon", "Watermelon Red", "#e3a3ad", "Serie Funtastic, scocca e controller coordinati in finitura traslucida Watermelon Red."],
      ["DD", "Con 64DD", "#9fa0a7", "Unità a dischi magnetici sotto il Nintendo 64 con pulsante di espulsione a destra."],
      ["PikaBlue", "Pikachu · blu", "#91b9e2", "NUS-101 giapponese con scocca asimmetrica, pulsante a sfera e guance luminose."],
      ["PikaOrange", "Pikachu · arancio", "#f7c395", "NUS-101 giapponese con scocca asimmetrica, pulsante a sfera e guance luminose."],
    ]
  },
  Nintendo_GameCube: {
    pageId: 'Nintendo_GameCube_varianti',
    cover: "", comparison: "frontale",
    variants: [
      ["", "Indigo", "#b5b4db", "Modello indaco con maniglia posteriore e quattro prese frontali."],
      ["Jet", "Jet Black", "#969698", "Console e controller nella finitura Jet Black."],
      ["Spice", "Spice Orange", "#f4b58a", "Console e controller nella finitura Spice Orange."],
      ["Platinum", "Platinum", "#d6d7d9", "Console e controller nella finitura Platinum."],
      ["Pearl", "Pearl White", "#f4f3ef", "Console e controller nella finitura Pearl White."],
      ["Player", "Indigo con Game Boy Player", "#a6a4ce", "Unità per le cartucce Game Boy sotto il cubo indaco."],
      ["Q", "Panasonic Q", "#dadcde", "Panasonic SL-GC10 con vassoio DVD frontale, display e quattro prese illuminate."],
    ]
  },
  Nintendo_CTG6: {
    cover: "S", comparison: "pannello",
    variants: [
      ["S", "CTG-6S · avorio", "#f1f0ee", "Prima scocca chiara con manopole piccole e targhetta arretrata."],
      ["V", "CTG-6V · arancio", "#f6ca8b", "Modello arancio con due manopole solidali alla scocca."],
    ]
  },
  Nintendo_PokemonMini: {
    cover: "Blue", comparison: "comandi",
    variants: [
      ["Blue", "Wooper Blue", "#a4d2dc", "Mini portatile a cartucce con LCD monocromatico e scocca Wooper Blue."],
      ["Purple", "Smoochum Purple", "#c6b3d2", "Mini portatile a cartucce con LCD monocromatico e scocca Smoochum Purple."],
      ["Green", "Chikorita Green", "#c1d7a2", "Mini portatile a cartucce con LCD monocromatico e scocca Chikorita Green."],
    ]
  },
  Microsoft_Xbox: {
    pageId: 'Microsoft_Xbox_varianti',
    cover: "", comparison: "frontale",
    variants: [
      ["", "Prima serie · Duke", "#7fab2e", "Scocca nera con medaglione verde e primo controller americano."],
      ["Skeleton", "Special Edition · Giappone", "#a0a6a4", "Involucro nero fumé, medaglione scuro e controller giapponese compatto."],
      ["Crystal", "Crystal", "#c4d2db", "Plastica incolore, medaglione argentato e Controller S trasparente."],
      ["Halo", "Halo Limited Edition", "#acc992", "Scocca verde traslucida e scritta Halo sul lato destro del frontale."],
      ["Kasumi", "Kasumi Blue", "#919dd9", "Versione giapponese azzurra con medaglione argento e dicitura Dead or Alive Ultimate."],
    ]
  },
  Microsoft_Xbox360: {
    cover: "Core", comparison: "frontale",
    variants: [
      ["Core", "Core · cablata", "#cbd1c7", "Prima serie con frontalino bianco, sportello USB aperto e controller con cavo."],
      ["Pro", "Premium · 20 GB", "#cbd1c7", "Lettore cromato, disco esterno sul lato sinistro e controller wireless."],
      ["Arcade", "Arcade", "#cbd1c7", "Scocca bianca senza disco rigido esterno, lettore bianco e gamepad wireless."],
      ["Elite", "Elite · 120 GB", "#8abb97", "Scocca nera con cassetto cromato e disco rigido rimovibile."],
      ["Halo", "Halo 3", "#b3b591", "Verde militare, lettore e inserto del disco rigido color rame."],
      ["Red", "Resident Evil 5", "#d3898b", "Elite rossa, disco rigido nero e gamepad coordinato."],
    ]
  },
  Microsoft_Xbox360S: {
    cover: "Gloss", comparison: "frontale",
    variants: [
      ["Gloss", "250 GB · Kinect", "#8abb97", "Xbox 360 S lucida di giugno, con grande tasto cromato e griglia inclinata. La tavola affianca il Kinect uscito a novembre."],
      ["Matte", "4 GB · opaca", "#8abb97", "Rivestimento opaco, frontale sfaccettato e sportello per due prese USB."],
      ["White", "Kinect Family Bundle", "#c7d2d8", "Edizione bianca lucida con gamepad e sensore bianchi."],
      ["StarWars", "Kinect Star Wars", "#c7d2d8", "Pannelli bianchi con inserti blu, controller dorato e Kinect bianco."],
    ]
  },
  Microsoft_Xbox360E: {
    cover: "Black", comparison: "frontale",
    variants: [
      ["Black", "Nera", "#8abb97", "Due finiture nere, indicatore piccolo e pulsante di espulsione accanto all’accensione."],
      ["Blue", "Blue Special Edition", "#89a8d4", "Due toni di blu e particolari verde menta sul gamepad."],
    ]
  },
  Microsoft_XboxOne: {
    cover: "DayOne", comparison: "frontale",
    variants: [
      ["DayOne", "Day One", "#8abb97", "Modello di lancio con metà coperchio lucida, Kinect di seconda generazione e gamepad Day One 2013."],
      ["White", "Sunset Overdrive", "#c7d2d8", "Prima serie bianca con vano disco nero e parte superiore del controller a contrasto."],
      ["AW", "Advanced Warfare", "#8abb97", "Edizione grigio acciaio con linee dorate, sigla AW e croce direzionale metallica."],
      ["Elite", "Elite Bundle", "#8abb97", "Pannello superiore opaco e primo controller Elite con croce sfaccettata intercambiabile."],
      ["Forza", "Forza Motorsport 6", "#869cb0", "Scocca blu con strisce da corsa e ghiera graduata attorno al pulsante Xbox."],
    ]
  },
  Microsoft_XboxOneS: {
    cover: "White", comparison: "frontale",
    variants: [
      ["White", "Robot White", "#c7d2d8", "Xbox One S con unità Ultra HD Blu-ray, base rientrante nera e griglia circolare sotto la lamiera forata."],
      ["Blue", "Deep Blue", "#899ba6", "Finitura blu scuro opaca con controller coordinato."],
      ["Grey", "Storm Grey", "#acafb5", "Versione grigia da 500 GB con controller nello stesso colore."],
      ["Military", "Military Green", "#b0ad9b", "Verde militare, tasti tono su tono e base nera."],
      ["Digital", "All-Digital Edition", "#c7d2d8", "Pannello bianco continuo, privo di lettore e tasto di espulsione."],
    ]
  },
  Microsoft_XboxOneX: {
    cover: "Black", comparison: "frontale",
    variants: [
      ["Black", "Nera", "#8abb97", "La One X sposta l’unità sotto il bordo superiore. USB a destra, emettitore IR a sinistra."],
      ["Scorpio", "Project Scorpio", "#8abb97", "Finitura a puntini sfumati, dicitura verde sul fronte e sul gamepad."],
      ["White", "Robot White", "#c7d2d8", "Piano superiore bianco sopra una base nera arretrata."],
      ["Gold", "Gold Rush", "#c6b19c", "Finitura sfumata tra oro e nero con controller antracite."],
    ]
  },
  Microsoft_XboxSeriesS: {
    cover: "White", comparison: "frontale",
    variants: [
      ["White", "Robot White · 512 GB", "#c7d2d8", "Modello bianco senza lettore, grande griglia nera circolare e pulsante di associazione."],
      ["Carbon", "Carbon Black · 1 TB", "#8abb97", "Versione nera da 1 TB, griglia circolare sopra e USB a sinistra."],
    ]
  },
  Microsoft_XboxSeriesX: {
    cover: "Black", comparison: "gamepad",
    variants: [
      ["Black", "Carbon Black · 1 TB", "#94ba93", "Torre nera, unità ottica verticale, griglia superiore concava verde e controller con pulsante Condividi."],
      ["Digital", "Robot White · Digital", "#c7d2d8", "Scocca bianca senza fessura per dischi né pulsante di espulsione."],
      ["Galaxy", "Galaxy Black · 2 TB", "#94ba93", "Puntinatura argento e verde, supporto e retro del controller verde brillante."],
      ["Halo", "Halo Infinite", "#94ba93", "Campitura stellata, profili dorati, griglia blu e gamepad coordinato."],
      ["X25", "X25 · 25º anniversario", "#b0c683", "Finitura OG Green traslucida, sigla Xbox 25 sul frontale e pulsanti colorati."],
    ]
  },
  Microsoft_XboxAlly: {
    cover: "White", comparison: "schermo",
    variants: [
      ["White", "Ally · bianca", "#cfd2d6", "PC portatile ASUS con comandi Xbox, display da 7 pollici e anelli luminosi attorno agli stick."],
      ["X", "Ally X · nera", "#999da2", "ROG Xbox Ally X con impugnature nere e levette analogiche asimmetriche."],
      ["X20", "Ally X20 · Edition 20", "#dac39b", "Edizione dei vent’anni di ROG con scocca nera traslucida, comandi dorati e OLED da 7,4 pollici."],
    ]
  },
  Sony_PlayStation: {
    pageId: 'Sony_PlayStation_varianti',
    cover: "", comparison: "console",
    variants: [
      ["", "SCPH-1000 · Giappone", "#6c8493", "Prima serie giapponese grigia con controller digitale."],
      ["Yaroze", "Net Yaroze · DTL-H3000", "#434249", "Kit nero per programmare in casa, con controller digitale coordinato."],
      ["DualShock", "PAL · DualShock", "#93949c", "Serie PAL grigia con doppia leva analogica e vibrazione."],
    ]
  },
  Sony_PlayStation2: {
    pageId: 'Sony_PlayStation2_varianti',
    cover: "", comparison: "console",
    variants: [
      ["", "SCPH-30001 · USA", "#324b8c", "Modello statunitense con DualShock 2."],
      ["JP", "SCPH-10000 · Giappone", "#39405a", "Prima serie giapponese con porta i.LINK e due USB, qui in orizzontale."],
      ["Silver", "SCPH-50004 · Satin Silver", "#acb8cc", "Finitura argentata, ricevitore a infrarossi e DualShock 2 coordinato."],
      ["Slim", "Slim · SCPH-70000", "#39405a", "Prima Slim con sottile fascia lucida e sportello superiore per i dischi."],
      ["Slim90000", "Slim · SCPH-90000 Ceramic White", "#acb8cc", "Ultima scocca Slim, fascia lucida allargata a sinistra e alimentatore integrato."],
    ]
  },
  Sony_PlayStation3: {
    cover: "60GB", comparison: "console",
    variants: [
      ["60GB", "60 GB · CECHA", "#45455c", "Piano Black, cornice cromata, quattro USB, sportello per le schede e SIXAXIS."],
      ["20GB", "20 GB · CECHB", "#45455c", "Prima serie con fascia nera, quattro USB e SIXAXIS."],
      ["White", "40 GB · Ceramic White", "#ccd1da", "Scocca bianca CECHH a due USB, qui con DualShock 3 coordinato."],
      ["Slim", "Slim · CECH-2000", "#45455c", "Finitura opaca, marchio corto in rilievo e lettore a fessura."],
      ["SuperSlim", "Super Slim · CECH-4000", "#45455c", "Coperchio scorrevole rigato con carica dall’alto e fasce lucide."],
      ["Garnet", "Super Slim · Garnet Red", "#ae2139", "Super Slim rosso granato con DualShock 3 abbinato."],
    ]
  },
  Sony_PlayStation4: {
    cover: "Original", comparison: "console",
    variants: [
      ["Original", "CUH-1000 · Jet Black", "#474855", "Pannello rigido lucido a sinistra, barra di stato superiore e DualShock 4."],
      ["Matte", "CUH-1200 · opaca", "#474855", "Scocca interamente opaca e pulsanti meccanici."],
      ["Anniversary", "20º anniversario", "#9799a9", "Grigio della prima PlayStation, simbolo a colori e DualShock 4 coordinato."],
      ["Slim", "Slim · CUH-2000", "#474855", "Due piani con angoli arrotondati, USB distanziate e DualShock 4 con luce sul touchpad."],
      ["Glacier", "Slim · Glacier White", "#9799a9", "Versione bianca della Slim con controller bicolore."],
      ["Pro", "Pro · CUH-7000", "#474855", "Tre strati sovrapposti, lettore nella gola superiore e USB nella gola inferiore."],
      ["Million", "Pro · 500 Million", "#174b8f", "Edizione blu traslucido con marchio rame, placca numerata e controller coordinato."],
    ]
  },
  Sony_PlayStation5: {
    cover: "Disc", comparison: "console",
    variants: [
      ["Disc", "PS5 · lettore Ultra HD Blu-ray", "#708bca", "Scocca originale a due vele continue, lettore integrato e base nera."],
      ["Digital", "PS5 · Digital Edition", "#708bca", "Prima Digital Edition con fianchi simmetrici, USB-A e USB-C frontali."],
      ["Slim", "Slim · lettore rimovibile", "#708bca", "Quattro pannelli, lettore montato, due USB-C e supporto verticale opzionale."],
      ["SlimDigital", "Slim · Digital Edition", "#708bca", "Profilo sottile e quattro pannelli senza lettore, sul supporto ad anello."],
      ["Matte", "Slim · Digital 825 GB opaca", "#708bca", "Revisione europea della Digital Edition con quattro pannelli opachi."],
      ["Slim30", "Slim · Digital 30º anniversario", "#91939f", "Digital Edition grigia con simbolo classico e DualSense coordinato."],
      ["Pro", "PS5 Pro", "#708bca", "Tre fasce nere per lato e pannelli bianchi, qui senza unità ottica."],
      ["ProDrive", "Pro · con lettore", "#708bca", "Configurazione della Pro con lettore Ultra HD Blu-ray opzionale montato."],
      ["Pro30", "Pro · 30º anniversario", "#91939f", "Grigio classico, fasce nere e simbolo a colori. In dettaglio anche il DualSense Edge."],
    ]
  },
  Sony_PSP: {
    cover: "1000", comparison: null,
    variants: [
      ["1000", "PSP-1000 · Piano Black", "#3f4454", "Prima PSP con altoparlanti bassi, tasto HOME e ampio anello UMD sul retro."],
      ["2000", "PSP-2000 · Ceramic White", "#b6c1d5", "Slim e Lite con altoparlanti accanto allo schermo e scocca ridotta."],
      ["3000", "PSP-3000 · Piano Black", "#3f4454", "Microfono, tasto PS e anello posteriore più sottile."],
      ["Red", "PSP-3000 · Radiant Red", "#bb233b", "Serie dai colori brillanti, finitura rossa, frontalino e tasti coordinati."],
      ["Blue", "PSP-3000 · Vibrant Blue", "#318fd5", "Serie blu con microfono sotto lo schermo e retro UMD."],
      ["Street", "PSP Street · E1000", "#3f4454", "Versione europea opaca, altoparlante mono e fascia inferiore a membrana."],
      ["Ice", "PSP Street · Ice White", "#b6c1d5", "Street bianca con fascia di comando continua e pannello posteriore ampio."],
    ]
  },
  Sony_PSPgo: {
    cover: "Black", comparison: null,
    variants: [
      ["Black", "Piano Black", "#3f4454", "PSP-N1000 a scorrimento, senza lettore UMD. Il dettaglio mostra la console richiusa."],
      ["White", "Pearl White", "#b6c1d5", "PSP-N1000 a scorrimento, senza lettore UMD. Il dettaglio mostra la console richiusa."],
    ]
  },
  Sony_Vita: {
    cover: "OLED", comparison: null,
    variants: [
      ["OLED", "OLED · PCH-1000 Wi-Fi", "#3f4454", "Prima Vita con schermo OLED, pulsante PS ovale e leve gemelle."],
      ["3G", "OLED · PCH-1100 3G Crystal White", "#b6c1d5", "Versione giapponese 3G e Wi-Fi bianca con cornice cromata."],
      ["Slim", "Slim · PCH-2000", "#3f4454", "Seconda serie più sottile con LCD, pulsanti circolari e nuovo profilo."],
      ["Aqua", "Slim · Aqua Blue", "#318fd5", "Edizione nordamericana della PCH-2000 in blu con cornice dello schermo nera."],
    ]
  },
  Sony_VitaTV: {
    cover: "JP", comparison: "console",
    variants: [
      ["JP", "Vita TV · Giappone", "#aaafbf", "Microconsole bianca giapponese con uscita HDMI e DualShock 3."],
      ["TV", "PlayStation TV · USA", "#293251", "Edizione nera occidentale senza schermo integrato, con DualShock 3."],
    ]
  },
  Sony_Portal: {
    cover: "White", comparison: null,
    variants: [
      ["White", "Bianco", "#b6c1d5", "Lettore per la riproduzione remota e lo streaming con schermo da 8 pollici e comandi di tipo DualSense."],
      ["Anniversary", "30º anniversario", "#8e98aa", "Lettore per la riproduzione remota e lo streaming con schermo da 8 pollici e comandi di tipo DualSense."],
      ["Black", "Midnight Black", "#3f4454", "Lettore per la riproduzione remota e lo streaming con schermo da 8 pollici e comandi di tipo DualSense."],
    ]
  },
  Sony_PocketStation: {
    cover: "White", comparison: null,
    variants: [
      ["White", "Bianca", "#afbad7", "Memory card SCPH-4000 con LCD monocromatico da 32 × 32 e cinque pulsanti."],
      ["Crystal", "Crystal", "#80938b", "Memory card SCPH-4000 con LCD monocromatico da 32 × 32 e cinque pulsanti. Circuiti interni indicativi."],
    ]
  },
  Sony_XperiaPlay: {
    cover: "Black", comparison: null,
    variants: [
      ["Black", "Black", "#4a4650", "Smartphone Sony Ericsson certificato PlayStation con gamepad a scorrimento e superfici tattili analogiche."],
      ["White", "White", "#acb8c2", "Smartphone Sony Ericsson certificato PlayStation con gamepad a scorrimento e superfici tattili analogiche."],
    ]
  },
  Bally_Arcade: {
    cover: "Professional", comparison: "console",
    variants: [
      ["Professional", "Professional Arcade", "#bf8253", "Profilo a cuneo, tastierino a 24 tasti e impugnatura con grilletto e manopola. Targa Bally Professional Arcade."],
      ["Astrocade", "Astrocade", "#e7b572", "Profilo a cuneo, tastierino a 24 tasti e impugnatura con grilletto e manopola. Targa Astrocade."],
    ]
  },
  Arcadia: {
    cover: "Leonardo", comparison: "console",
    variants: [
      ["Leonardo", "GiG Leonardo", "#75c6ca", "Console italiana GiG con un comando estratto e uno nel vano. La vista Console li mostra entrambi inseriti."],
      ["Emerson", "Emerson Arcadia 2001", "#caa275", "Console americana Emerson con un comando estratto e uno nel vano. La vista Console li mostra entrambi inseriti."],
    ]
  },
  Sharp_Twin_Famicom: {
    cover: "Red", comparison: "console",
    variants: [
      ["Red", "Rossa · AN-500R", "#f54437", "AN-500R rossa con inserto scuro. Controller I davanti e II nel vano posteriore."],
      ["Black", "Nera · AN-500B", "#d3888c", "AN-500B nera con inserto rosa. Controller I davanti e II nel vano posteriore."],
    ]
  },
  NEC_Handheld: {
    cover: "GT", comparison: null,
    variants: [
      ["GT", "PC Engine GT · Giappone", "#858e92", "Lente rialzata, due interruttori turbo e marchio GT sopra la croce."],
      ["Express", "TurboExpress · USA", "#b6b6ba", "Lente rialzata, due interruttori turbo e stemma TurboGrafx-16 al centro."],
    ]
  },
  Watara_Supervision: {
    cover: "Original", comparison: null,
    variants: [
      ["Original", "Watara · monoblocco", "#38d5c7", "Prima scocca monoblocco, quattro direzioni separate e pulsanti turchesi."],
      ["QuickShot", "QuickShot · snodata", "#38d5c7", "QuickShot con cerniera a soffietto, comando a rombo e vista inclinata."],
    ]
  },
  Pioneer_LaserActive: {
    cover: "Sega", comparison: "console",
    variants: [
      ["Sega", "Sega · PAC-S10", "#d4b377", "CLD-A100 con modulo Sega, doppia presa e pad a sei pulsanti."],
      ["NEC", "NEC · PAC-N10", "#d4b377", "CLD-A100 con modulo NEC, ingresso tondo e pad con selettori turbo."],
    ]
  },
  Sega_MultiMega: {
    cover: "PAL", comparison: "console",
    variants: [
      ["PAL", "Multi-Mega · PAL", "#ed674b", "Lettore compatto con vano cartucce, finestra LCD rossa e marchio Multi-Mega."],
      ["CDX", "Genesis CDX · USA", "#bdc9cd", "Lettore compatto con vano cartucce, finestra LCD grigia e marchio CDX."],
    ]
  },
  Tiger_GameCom: {
    cover: "Original", comparison: null,
    variants: [
      ["Original", "Originale", "#4ccccb", "Prima versione con pennino nella gola frontale e tre pulsanti turchesi."],
      ["PocketPro", "Pocket Pro", "#4ccccb", "Pocket Pro con pulsante LIGHT, viti a vista e comandi laterali."],
    ]
  },
  Atari_Jaguar: {
    cover: "Base", comparison: "console",
    variants: [
      ["Base", "Jaguar", "#d3432c", "Console a cartucce con tre tasti rossi e tastierino per le mascherine."],
      ["CD", "Jaguar CD", "#dd3d32", "Lettore Jaguar CD montato sulla porta cartucce, secondo slot posteriore."],
    ]
  },
  Panasonic_3DO: {
    cover: "FZ1", comparison: "console",
    variants: [
      ["FZ1", "FZ-1", "#998268", "FZ-1 a cassetto frontale e colonne scanalate con finitura dorata."],
      ["FZ10", "FZ-10", "#587897", "FZ-10 con lettore dall’alto e pad a impugnature arrotondate."],
    ]
  },
  SNK_Neo_Geo_CD: {
    cover: "Top", comparison: "console",
    variants: [
      ["Front", "Front Loader", "#cf9d5a", "Prima serie giapponese a cassetto frontale e marchio dorato."],
      ["Top", "Top Loader", "#d5a857", "Coperchio superiore, pulsante circolare di alimentazione e pad SNK."],
      ["CDZ", "CDZ", "#cfb77a", "CDZ con due pulsanti triangolari e coperchio arrotondato."],
    ]
  },
  Bandai_Pippin: {
    cover: "Atmark", comparison: "console",
    variants: [
      ["Atmark", "Atmark", "#437aba", "Atmark giapponese platino e controller AppleJack con trackball centrale."],
      ["World", "@WORLD", "#6e6c6d", "@WORLD nera per gli Stati Uniti e controller AppleJack."],
    ]
  },
  Atari_Lynx: {
    cover: "I", comparison: null,
    variants: [
      ["I", "Lynx I", "#ec993d", "Prima serie a pulsanti tondi e diffusore forato. Due coppie di pulsanti A e B."],
      ["II", "Lynx II", "#ce6c2b", "Lynx II. Impugnature scure, feritoie verticali e pulsanti quadrati incassati."],
    ]
  },
  Nintendo_GBC: {
    cover: "Atomic", comparison: null,
    variants: [
      ["Atomic", "Atomic Purple", "#9560b8", "CGB-001 Atomic Purple con guscio viola traslucido. Circuiti interni stilizzati."],
      ["Berry", "Berry", "#dc2059", "CGB-001 Berry con guscio opaco."],
      ["Grape", "Grape", "#7040a6", "CGB-001 Grape con guscio opaco."],
      ["Kiwi", "Kiwi", "#8cac15", "CGB-001 Kiwi con guscio opaco."],
      ["Dandelion", "Dandelion", "#e5b516", "CGB-001 Dandelion con guscio opaco."],
      ["Teal", "Teal", "#03959d", "CGB-001 Teal con guscio opaco."],
    ]
  },
  Atari_2600: {
    cover: "Heavy", comparison: "pannello",
    variants: [
      ["Heavy", "Heavy Sixer", "#a96640", "Scocca spessa, sei leve e joystick CX10."],
      ["Woody", "Woody", "#a96640", "Legno, quattro leve e joystick CX40."],
      ["Vader", "Vader", "#a96640", "Frontale nero, quattro leve e CX40."],
      ["Jr", "Jr.", "#a96640", "Junior, fascia argentata e arcobaleno lungo."],
    ]
  },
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
      ['Beige', 'Beige', '#d2c4ac', 'Prima serie · M0110A', 'Tastiera USA'],
      ['Platino', 'Platino', '#c4d5e6', 'Seconda serie · M0110A', 'Tastiera USA']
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
  Philips_VG5000: {
    cover: 'Philips', comparison: 'targhetta',
    variants: [
      ['Philips', 'Philips VG 5000 µ', '#e1b779', 'Antracite', 'AZERTY · FR'],
      ['Radiola', 'Radiola VG 5000 µ', '#a7cdc7', 'Avorio', 'AZERTY · FR'],
      ['Schneider', 'Schneider VG 5000 µ', '#c4bfdc', 'Bianco', 'AZERTY · FR']
    ]
  },
  'Philips_VG-8000': {
    cover: 'Philips', comparison: 'pannello',
    variants: [
      ['Philips', 'Philips VG-8000', '#d8b695', '16 KB · MSX', 'QWERTY'],
      ['Phonola', 'Phonola VG-8000', '#c7c3a9', '16 KB · MSX · Italia', 'QWERTY']
    ]
  },
  'Philips_VG-8010': {
    cover: 'Philips', comparison: 'pannello',
    variants: [
      ['Philips', 'Philips VG-8010', '#a5c9d6', '32 KB · MSX', 'QWERTY'],
      ['Phonola', 'Phonola VG-8010', '#c7c3a9', '32 KB · MSX · Italia', 'QWERTY'],
      ['FR', 'Philips VG-8010/19', '#d5a39a', '32 KB · Francia', 'AZERTY · FR']
    ]
  },
  'Philips_VG-8020': {
    pageId: 'Philips_VG-8020_varianti',
    cover: '', comparison: 'pannello',
    variants: [
      ['', 'Philips VG-8020', '#acd7d2', '64 KB · MSX', 'QWERTY'],
      ['Phonola', 'Phonola VG-8020', '#c7c3a9', '64 KB · MSX · Italia', 'QWERTY']
    ]
  },
  'Philips_VG-8235': {
    cover: 'Philips', comparison: 'pannello',
    variants: [
      ['Philips', 'Philips VG-8235', '#c89d86', 'Tastiera regolabile · 360 KB', 'QWERTY'],
      ['Phonola', 'Phonola VG-8235', '#c7c3a9', 'Tastiera regolabile · 360 KB · Italia', 'QWERTY']
    ]
  },
  'Philips_NMS8245': {
    cover: 'Philips', comparison: 'pannello',
    variants: [
      ['Philips', 'Philips NMS 8245', '#acc7c2', 'Tastiera fissa · 720 KB', 'QWERTY'],
      ['Phonola', 'Phonola NMS 8245', '#c7c3a9', 'Tastiera fissa · 720 KB · Italia', 'QWERTY']
    ]
  },
  'Philips_NMS8250': {
    pageId: 'Philips_NMS8250_varianti',
    cover: '', comparison: 'frontale',
    variants: [
      ['', 'Philips NMS 8250', '#abbbd4', 'Un lettore · 720 KB', 'QWERTY'],
      ['8255', 'Philips NMS 8255', '#d3b694', 'Due lettori · 720 KB', 'QWERTY']
    ]
  },
  'Philips_NMS8280': {
    cover: 'Philips', comparison: 'frontale',
    variants: [
      ['Philips', 'Philips NMS 8280', '#d7b79a', 'Due lettori · Video', 'QWERTY'],
      ['Phonola', 'Phonola NMS 8280', '#c7c3a9', 'Due lettori · Video · Italia', 'QWERTY'],
      ['Singolo', 'Philips NMS 8280 · Prima serie', '#acbddd', 'Un lettore · Video', 'QWERTY']
    ]
  },
  Apple_Newton: {
    cover: "130", comparison: null,
    variants: [
      ["OMP", "Originale", "#d6c6b5", "Newton OS 1.0", "Stilo"],
      ["100", "100", "#d6c6b5", "Newton OS 1.2", "Stilo"],
      ["110", "110", "#b9ccdf", "Coperchio a ribalta", "Stilo"],
      ["Clear", "110 Developer Edition", "#b5d2d3", "Scocca trasparente", "Stilo"],
      ["120", "120", "#b9ccdf", "Coperchio a ribalta", "Stilo"],
      ["130", "130", "#b9ccdf", "LCD retroilluminato", "Stilo"],
      ["2000", "2000", "#cad9c0", "1 MB di DRAM", "Stilo"],
      ["2100", "2100", "#cad9c0", "4 MB di DRAM", "Stilo"],
    ]
  },
  Psion_OrganiserII: {
    cover: "LZ", comparison: null,
    variants: [
      ["CM", "CM", "#b2cad5", "2 righe", "ABC · 36 tasti"],
      ["XP", "XP", "#b2cad5", "2 righe", "ABC · 36 tasti"],
      ["LZ", "LZ", "#d7bba1", "4 righe", "ABC · 36 tasti"],
    ]
  },
  Psion_Series3: {
    cover: "3a", comparison: null,
    variants: [
      ["3", "3", "#c6d6bf", "240 × 80", "Tastiera UK"],
      ["3a", "3a", "#c6d6bf", "480 × 160", "Tastiera UK"],
      ["3c", "3c", "#ccbfd1", "480 × 160", "Tastiera UK"],
      ["3mx", "3mx", "#ccbfd1", "480 × 160", "Tastiera UK"],
    ]
  },
  Acorn_PocketBook: {
    cover: "I", comparison: null,
    variants: [
      ["I", "I", "#c8dbc0", "Modello scolastico", "Tastiera UK"],
      ["II", "II", "#c8dbc0", "Modello scolastico", "Tastiera UK"],
    ]
  },
  Psion_Series5: {
    cover: "5", comparison: null,
    variants: [
      ["5", "Series 5", "#b6cebd", "Grafite", "Tastiera UK · Stilo"],
      ["5Green", "Series 5 · Special Edition verde", "#ddc8a9", "Verde", "Tastiera UK · Stilo"],
      ["5mx", "Series 5mx", "#b7cde0", "Argento", "Tastiera UK · Stilo"],
    ]
  },
  Psion_Revo: {
    cover: "8MB", comparison: null,
    variants: [
      ["8MB", "8 MB", "#c7d6e1", "8 MB", "Tastiera UK · Stilo"],
      ["Plus", "Plus", "#c7d6e1", "16 MB", "Tastiera UK · Stilo"],
    ]
  },
  HP_Palmtop: {
    cover: "200LX", comparison: null,
    variants: [
      ["95LX", "95LX", "#bdcbd5", "MS-DOS", "QWERTY USA"],
      ["100LX", "100LX", "#d8c6a9", "MS-DOS", "QWERTY USA"],
      ["200LX", "200LX", "#b0d1cb", "MS-DOS", "QWERTY USA"],
    ]
  },
  HP_OmniGo: {
    cover: "100", comparison: null,
    variants: [
      ["100", "100", "#c9d8bd", "Organizer", "QWERTY USA"],
      ["120", "120", "#c9d8bd", "Organizer Plus", "QWERTY USA"],
    ]
  },
  HP_Jornada: {
    cover: "680", comparison: null,
    variants: [
      ["680", "680", "#c5c6e4", "H/PC Pro", "QWERTY USA"],
      ["720", "720", "#b9d1c6", "H/PC 2000", "QWERTY USA"],
    ]
  },
  Palm_Pilot: {
    cover: "5000", comparison: null,
    variants: [
      ["1000", "1000", "#ccdfcb", "128 KB", "128 KB"],
      ["5000", "5000", "#ccdfcb", "512 KB", "512 KB"],
    ]
  },
  Palm_PalmPilot: {
    cover: "Professional", comparison: null,
    variants: [
      ["Personal", "Personal", "#b4cdce", "512 KB", "512 KB"],
      ["Professional", "Professional", "#b4cdce", "1 MB", "1 MB"],
    ]
  },
  Palm_III: {
    cover: "III", comparison: null,
    variants: [
      ["III", "III", "#cbcfbe", "2 MB", "2 MB"],
      ["IIIx", "IIIx", "#bbbfa5", "4 MB", "4 MB"],
      ["IIIc", "IIIc", "#c8c0dc", "8 MB", "8 MB"],
    ]
  },
  Palm_V: {
    cover: "V", comparison: null,
    variants: [
      ["V", "V", "#c1cba9", "2 MB", "2 MB"],
      ["Vx", "Vx", "#bccec2", "8 MB", "8 MB"],
    ]
  },
  Handspring_Visor: {
    cover: "DeluxeBlue", comparison: null,
    variants: [
      ["Original", "Original", "#c4d2da", "2 MB", "2 MB"],
      ["DeluxeGraphite", "Deluxe Graphite", "#c4d2da", "8 MB", "8 MB"],
      ["DeluxeBlue", "Deluxe Blue", "#adcae9", "8 MB", "8 MB"],
      ["DeluxeIce", "Deluxe Ice", "#b8d6dd", "8 MB", "8 MB"],
      ["DeluxeOrange", "Deluxe Orange", "#d6ceb6", "8 MB", "8 MB"],
      ["DeluxeGreen", "Deluxe Green", "#b7d9ca", "8 MB", "8 MB"],
    ]
  },
  Handspring_VisorEdge: {
    cover: "Red", comparison: null,
    variants: [
      ["Silver", "Silver", "#a9bec5", "8 MB", "8 MB"],
      ["Red", "Red", "#d8c2c0", "8 MB", "8 MB"],
      ["Blue", "Blue", "#bbd0d9", "8 MB", "8 MB"],
    ]
  },
  EO_Communicator: {
    cover: "440", comparison: null,
    variants: [
      ["440", "440", "#d7c9a8", "7,5″ riflettente", ""],
      ["880", "880", "#c4c6de", "9,4″ retroilluminato", ""],
    ]
  },
  Sharp_ExpertPad: {
    cover: "7000", comparison: null,
    variants: [
      ["7000", "PI-7000", "#b4c8c9", "Newton OS 1.0", ""],
      ["7100", "PI-7100", "#b4c8c9", "Newton OS 1.3", ""],
    ]
  },
  Toshiba_Libretto: {
    cover: "50CT", comparison: null,
    variants: [
      ["20", "20", "#c5bdd7", "6,1″ TFT", "Giappone · JIS"],
      ["50CT", "50CT", "#bdcfd5", "6,1″ TFT", "QWERTY USA"],
      ["100CT", "100CT", "#d7ccbc", "7,1″ TFT", "QWERTY USA"],
    ]
  },
  Sega_SC3000: {
    cover: "Nero", comparison: null,
    variants: [
      ["Nero", "Nero", "#91bbdf", "Tastiera in gomma · Giappone", "Giappone · Kana"],
      ["Bianco", "Bianco", "#e0d3b3", "Tastiera in gomma · Giappone", "Giappone · Kana"],
      ["Rosso", "Rosso", "#e58886", "Tastiera in gomma · Giappone", "Giappone · Kana"],
      ["HNero", "H · Nero", "#a4c4e3", "Tasti rigidi · Giappone", "Giappone · Kana"],
      ["HBianco", "H · Bianco", "#ede3cc", "Tasti rigidi · Giappone", "Giappone · Kana"],
    ]
  },
  Amstrad_PC1512DD: {
    pageId: 'Amstrad_PC1512', cover: '', comparison: 'frontale',
    variants: [
      ["SD", "PC1512 SD", "#c1cfe5", "Singola unità da 5¼″", "Regno Unito · 85 tasti"],
      ["", "PC1512 DD", "#c1cfe5", "Due unità da 5¼″", "Regno Unito · 85 tasti"],
      ["HD10", "PC1512 HD10", "#c1cfe5", "Floppy e disco da 10 MB", "Regno Unito · 85 tasti"],
      ["HD20", "PC1512 HD20", "#c1cfe5", "Floppy e disco da 20 MB", "Regno Unito · 85 tasti"]
    ]
  },
  Amstrad_PC1640: {
    cover: 'DD', comparison: 'frontale',
    variants: [
      ["SD", "PC1640 SD", "#b1cdc4", "Singola unità da 5¼″", "Regno Unito · 85 tasti"],
      ["DD", "PC1640 DD", "#b1cdc4", "Due unità da 5¼″", "Regno Unito · 85 tasti"],
      ["HD20", "PC1640 HD20", "#b1cdc4", "Floppy e disco da 20 MB", "Regno Unito · 85 tasti"],
      ["HD30", "PC1640 HD30", "#b1cdc4", "Floppy e disco da 30 MB", "Regno Unito · 85 tasti"]
    ]
  },
  Amstrad_PPC512: {
    cover: 'D', comparison: 'fianco',
    variants: [
      ["S", "PPC512S", "#c6d4bb", "Un lettore da 3½″", "Regno Unito · 102 tasti"],
      ["D", "PPC512D", "#c6d4bb", "Due lettori da 3½″", "Regno Unito · 102 tasti"]
    ]
  },
  Amstrad_PPC640: {
    cover: 'D', comparison: 'fianco',
    variants: [
      ["S", "PPC640S", "#bccbe0", "Un lettore da 3½″ e modem", "Regno Unito · 102 tasti"],
      ["D", "PPC640D", "#bccbe0", "Due lettori da 3½″ e modem", "Regno Unito · 102 tasti"]
    ]
  },
  Amstrad_CPC_472: {
    cover: 'ES', comparison: 'tastiera',
    variants: [
      ["UK", "CPC 472 senza Ñ", "#b1ccbb", "Prima serie · BASIC 1.1", "Regno Unito · QWERTY"],
      ["ES", "CPC 472 con Ñ", "#a8c9cd", "Seconda serie · BASIC 1.0", "Spagna · Ñ"]
    ]
  },
  Amstrad_PC1000: {
    cover: '1286', comparison: 'frontale',
    variants: [
      ["1286", "PC1286", "#c9d6cb", "80286 · 12 MHz · floppy da 3½″", "Regno Unito · 102 tasti"],
      ["1386", "PC1386", "#c9d6cb", "80386 · 20 MHz · floppy da 3½″", "Regno Unito · 102 tasti"]
    ]
  },
  Amstrad_PC2000: {
    cover: '2286', comparison: 'frontale',
    variants: [
      ["2086S", "PC2086 S", "#bed0e6", "8086 · un floppy da 3½″", "Regno Unito · 102 tasti"],
      ["2086HD", "PC2086/30", "#bed0e6", "8086 · disco da 30 MB", "Regno Unito · 102 tasti"],
      ["2286", "PC2286/40", "#bed0e6", "80286 · disco da 40 MB", "Regno Unito · 102 tasti"],
      ["2386", "PC2386/65", "#bed0e6", "80386 · disco da 65 MB", "Regno Unito · 102 tasti"]
    ]
  },
  Amstrad_PC3000: {
    cover: '3386SX', comparison: 'frontale',
    variants: [
      ["3086", "PC3086", "#c4d2da", "8086 · lettori da 3½″ e 5¼″", "Regno Unito · 102 tasti"],
      ["3286", "PC3286", "#c4d2da", "80286 · lettore da 3½″", "Regno Unito · 102 tasti"],
      ["3386SX", "PC3386SX", "#c4d2da", "80386SX · lettori da 3½″ e 5¼″", "Regno Unito · 102 tasti"]
    ]
  },
  Amstrad_PC5000: {
    cover: '5286', comparison: 'frontale',
    variants: [
      ["5086", "PC5086", "#e1cfc3", "8086 · floppy da 720 KB", "Regno Unito · 102 tasti"],
      ["5286", "PC5286", "#e1cfc3", "80286 · floppy da 1,44 MB e disco fisso", "Regno Unito · 102 tasti"]
    ]
  },
  Amstrad_PC7000: {
    cover: '7386SX', comparison: 'frontale',
    variants: [
      ["7286", "PC7286", "#bfcfe7", "80286 · 16 MHz", "Regno Unito · 102 tasti"],
      ["7386SX", "PC7386SX", "#bfcfe7", "80386SX · 25 MHz", "Regno Unito · 102 tasti"],
      ["7486SLC", "PC7486SLC", "#bfcfe7", "486SLC · 33 MHz", "Regno Unito · 102 tasti"]
    ]
  },
  Amstrad_PC9000: {
    cover: '9555i', comparison: 'frontale',
    variants: [
      ["9486", "PC9486", "#c8c9dd", "486DX2/66 · prima serie", "Regno Unito · 102 tasti"],
      ["9486i", "PC9486i", "#c8c9dd", "486DX2/66 · PCI e CD-ROM", "Regno Unito · 102 tasti"],
      ["9555i", "PC9555i", "#c8c9dd", "Pentium 75 · PCI", "Regno Unito · 102 tasti"]
    ]
  },
  Philips_NMS9100_XT: {
    cover: '9105', comparison: 'frontale',
    variants: [
      ['9105', 'NMS 9105 / 9115', '#b2cbd8', '3½″ · HD da 20 MB sul 9115', 'XT · 83 tasti'],
      ['9110', 'NMS 9110', '#b2cfcf', 'Due unità da 3½″', 'XT · 83 tasti'],
      ['9111', 'NMS 9111 / 9116', '#c4c6dc', '3½″ e 5¼″ · HD da 20 MB sul 9116', 'XT · 83 tasti']
    ]
  },
  Philips_NMS9100_AT: {
    cover: '9120', comparison: 'frontale',
    variants: [
      ['9120', 'NMS 9120 / 9125 / 9130', '#bfcbb9', '3½″ · HD da 20 MB sul 9125 e 40 MB sul 9130 (settembre 1988)', 'AT · 101 tasti'],
      ['9126', 'NMS 9126', '#d2c3ad', '3½″ e 5¼″ · HD da 20 MB', 'AT · 101 tasti']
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
  Nintendo_Switch: '2017-03',
  Nintendo_Switch_Island: '2020-03',
  Nintendo_SwitchLite: '2019-09',
  Nintendo_SwitchLite_Coral: '2020-03',
  Nintendo_SwitchLite_Blue: '2021-05',
  Nintendo_SwitchLite_Hyrule: '2024-09',
  Nintendo_SwitchOLED: '2021-10',
  Nintendo_SwitchOLED_Kingdom: '2023-04',
  Nintendo_SwitchOLED_Mario: '2023-10',
  Nintendo_Switch2: '2025-06',
  Nintendo_Switch2_Pastel: '2026-02',
  Nintendo_Switch2_Deep: '2026-07',
  Nintendo_Switch2_Zelda: '2026-10',
  Nintendo_DS: '2004-11',
  Nintendo_DS_Blue: '2005-06',
  Nintendo_DSLite: '2006-03',
  Nintendo_DSLite_Black: '2006-06',
  Nintendo_DSLite_Pink: '2006-07',
  Nintendo_DSi: '2008-11',
  Nintendo_DSi_Blue: '2009-03',
  Nintendo_DSiXL: '2010-03',
  Nintendo_3DS: '2011-02',
  Nintendo_3DSXL: '2012-07',
  Nintendo_2DS: '2013-10',
  Nintendo_New3DS: '2014-10',
  Nintendo_New3DSXL: '2015-02',
  Nintendo_New2DSXL: '2017-07',
  Nintendo_Game_Boy_Red: '1995-03',
  Nintendo_Game_Boy_Yellow: '1995-03',
  Nintendo_Game_Boy_Black: '1995-03',
  Nintendo_Game_Boy_Green: '1995-03',
  Nintendo_Game_Boy_Blue: '1995-03',
  Nintendo_Game_Boy_Clear: '1995-03',
  Nintendo_GameBoyPocket: '1996-07',
  Nintendo_GameBoyPocket_Red: '1996-09',
  Nintendo_GameBoyPocket_Black: '1996-09',
  Nintendo_GameBoyLight: '1998-04',
  Nintendo_GBA_Glacier: '2001-06',
  Nintendo_GBA_White: '2001-06',
  Nintendo_GBA_Black: '2001-10',
  Nintendo_GBASP: '2003-03',
  Nintendo_GBASP_Silver: '2003-02',
  Nintendo_GBASP_Classic: '2004-06',
  Nintendo_GBASP_Pearl: '2005-09',
  Nintendo_GBASP_Graphite: '2005-09',
  Nintendo_Micro: '2005-09',
  Nintendo_Wii: '2006-11',
  Nintendo_Wii_Black: '2009-08',
  Nintendo_Wii_Red: '2010-10',
  Nintendo_Wii_Family: '2011-11',
  Nintendo_Wii_Blue: '2011-11',
  Nintendo_Wii_Mini: '2012-12',
  Nintendo_WiiU: '2012-11',
  Nintendo_DiskSystem: '1986-02',
  Nintendo_FamicomMini: '2016-11',
  Nintendo_NESMini: '2016-11',
  Nintendo_AVFamicom: '1993-12',
  Nintendo_NES101: '1993-10',
  Nintendo_SFC: '1990-11',
  Nintendo_SNESUS: '1991-08',
  Nintendo_SFCJr: '1998-03',
  Nintendo_SNES101: '1997-10',
  Nintendo_SNESMini: '2017-09',
  Nintendo_SNESMiniUS: '2017-09',
  Nintendo_SFCMini: '2017-10',
  Nintendo_64_Ice: '2000-02',
  Nintendo_64_Grape: '2000-02',
  Nintendo_64_Jungle: '1999-11',
  Nintendo_64_Smoke: '2000-02',
  Nintendo_64_Fire: '2000-02',
  Nintendo_64_Watermelon: '2000-02',
  Nintendo_64_DD: '1999-12',
  Nintendo_64_PikaBlue: '2000-07',
  Nintendo_64_PikaOrange: '2000-07',
  Nintendo_iQue: '2003-11',
  Nintendo_GameCube_Jet: '2001-11',
  Nintendo_GameCube_Spice: '2001-11',
  Nintendo_GameCube_Platinum: '2002-11',
  Nintendo_GameCube_Pearl: '2005-11',
  Nintendo_GameCube_Player: '2003-03',
  Nintendo_GameCube_Q: '2001-12',
  Nintendo_CTG6: '1977-06',
  Nintendo_CTG6_V: '1977',
  Nintendo_CTG15: '1977-06',
  Nintendo_Block: '1979-04',
  Nintendo_ComputerTV: '1980-12',
  Nintendo_GWBall: '1980-04',
  Nintendo_GWOctopus: '1981-07',
  Nintendo_GWMario: '2020-11',
  Nintendo_GWZelda: '2021-11',
  Nintendo_GWBros: '1983-03',
  Nintendo_GWBoxing: '1984-07',
  Nintendo_PokemonMini: '2001-11',
  Nintendo_Satellaview: '1995-04',
  Microsoft_Xbox_Skeleton: '2002-02',
  Microsoft_Xbox_Crystal: '2004-03',
  Microsoft_Xbox_Halo: '2004-04',
  Microsoft_Xbox_Kasumi: '2004-11',
  Microsoft_Xbox360: '2005-11',
  Microsoft_Xbox360_Arcade: '2007-10',
  Microsoft_Xbox360_Elite: '2007-04',
  Microsoft_Xbox360_Halo: '2007-09',
  Microsoft_Xbox360_Red: '2009-03',
  Microsoft_Xbox360S: '2010-06',
  Microsoft_Xbox360S_Matte: '2010-08',
  Microsoft_Xbox360S_White: '2012-02',
  Microsoft_Xbox360S_StarWars: '2012-04',
  Microsoft_Xbox360E: '2013-06',
  Microsoft_Xbox360E_Blue: '2014-09',
  Microsoft_XboxOne: '2013-11',
  Microsoft_XboxOne_White: '2014-10',
  Microsoft_XboxOne_AW: '2014-11',
  Microsoft_XboxOne_Elite: '2015-11',
  Microsoft_XboxOne_Forza: '2015-09',
  Microsoft_XboxOneS: '2016-08',
  Microsoft_XboxOneS_Blue: '2016-11',
  Microsoft_XboxOneS_Grey: '2016-11',
  Microsoft_XboxOneS_Military: '2016-10',
  Microsoft_XboxOneS_Digital: '2019-05',
  Microsoft_XboxOneX: '2017-11',
  Microsoft_XboxOneX_White: '2018-11',
  Microsoft_XboxOneX_Gold: '2018-11',
  Microsoft_XboxSeriesS: '2020-11',
  Microsoft_XboxSeriesS_Carbon: '2023-09',
  Microsoft_XboxSeriesX: '2020-11',
  Microsoft_XboxSeriesX_Digital: '2024-10',
  Microsoft_XboxSeriesX_Galaxy: '2024-10',
  Microsoft_XboxSeriesX_Halo: '2021-11',
  Microsoft_XboxSeriesX_X25: '2026-11',
  Microsoft_XboxAlly: '2025-10',
  Microsoft_XboxAlly_X20: '2026-10',
  Sony_PlayStation_Yaroze: '1996',
  Sony_PlayStation_DualShock: '1998',
  Sony_One: '2000-07',
  Sony_OneLCD: '2001',
  Sony_Classic: '2018-12',
  Sony_PlayStation2_JP: '2000-03',
  Sony_PlayStation2_Silver: '2003-09',
  Sony_PlayStation2_Slim: '2004-11',
  Sony_PlayStation2_Slim90000: '2007-11',
  Sony_PSX: '2003-12',
  Sony_Bravia: '2010-12',
  Sony_PlayStation3: '2006-11',
  Sony_PlayStation3_White: '2007-11',
  Sony_PlayStation3_Slim: '2009-09',
  Sony_PlayStation3_SuperSlim: '2012-09',
  Sony_PlayStation3_Garnet: '2013',
  Sony_PlayStation4: '2013-11',
  Sony_PlayStation4_Matte: '2015-06',
  Sony_PlayStation4_Anniversary: '2014-12',
  Sony_PlayStation4_Slim: '2016-09',
  Sony_PlayStation4_Glacier: '2017-01',
  Sony_PlayStation4_Pro: '2016-11',
  Sony_PlayStation4_Million: '2018-08',
  Sony_PlayStation5: '2020-11',
  Sony_PlayStation5_Slim: '2023-11',
  Sony_PlayStation5_SlimDigital: '2023-11',
  Sony_PlayStation5_Matte: '2025',
  Sony_PlayStation5_Slim30: '2024-11',
  Sony_PlayStation5_Pro: '2024-11',
  Sony_PlayStation5_ProDrive: '2024-11',
  Sony_PlayStation5_Pro30: '2024-11',
  Sony_PSP: '2004-12',
  Sony_PSP_2000: '2007-09',
  Sony_PSP_3000: '2008-10',
  Sony_PSP_Red: '2009-03',
  Sony_PSP_Blue: '2009-03',
  Sony_PSP_Street: '2011',
  Sony_PSP_Ice: '2012-07',
  Sony_PSPgo: '2009-10',
  Sony_Vita: '2011-12',
  Sony_Vita_3G: '2012-06',
  Sony_Vita_Slim: '2013-10',
  Sony_Vita_Aqua: '2015-11',
  Sony_VitaTV: '2013-11',
  Sony_VitaTV_TV: '2014-10',
  Sony_Portal: '2023-11',
  Sony_Portal_Anniversary: '2024-11',
  Sony_Portal_Black: '2025-02',
  Sony_PocketStation: '1999-01',
  Sony_XperiaPlay: '2011-04',
  RCA_Studio_II: '1977-01',
  Bally_Arcade: '1978',
  Bally_Arcade_Astrocade: '1982',
  Interton_VC4000: '1978',
  Nintendo_Racing_112: '1978-06',
  MB_Microvision: '1979',
  Epoch_Cassette_Vision: '1981-07',
  Arcadia: '1982',
  Entex_Adventure_Vision: '1982',
  Casio_PV1000: '1983-10',
  Sharp_Twin_Famicom: '1986-07',
  NEC_SuperGrafx: '1989-12',
  NEC_Handheld: '1990-12',
  NEC_Handheld_Express: '1990',
  Watara_Supervision: '1992',
  Fujitsu_FM_Towns_Marty: '1993',
  Sega_Pico: '1993-06',
  Pioneer_LaserActive: '1993-10',
  Bandai_Playdia: '1994-09',
  Sega_MultiMega: '1994',
  Casio_Loopy: '1995-10',
  Tiger_GameCom: '1997',
  Tiger_GameCom_PocketPro: '1999',
  Zanussi_Ping_O_Tronic: '1974',
  Atari_Home_Pong: '1975',
  Fairchild_Channel_F: '1976',
  Coleco_Telstar_Arcade: '1977',
  Atari_5200: '1982-11',
  Sega_SG1000: '1983-07',
  Atari_7800: '1986',
  Amstrad_GX4000: '1990',
  Atari_Jaguar: '1993-11',
  Atari_Jaguar_CD: '1995-09',
  Panasonic_3DO: '1993-10',
  Panasonic_3DO_FZ10: '1994',
  Philips_CDi_450: '1994',
  SNK_Neo_Geo_CD: '1994',
  SNK_Neo_Geo_CD_CDZ: '1995-12',
  Bandai_Pippin: '1996-03',
  Bandai_Pippin_World: '1996-09',
  Nintendo_Virtual_Boy: '1995-07',
  Nintendo_GW_DK52: '1982-06',
  Atari_Lynx: '1989',
  Atari_Lynx_II: '1991',
  Sega_Nomad: '1995-10',
  Nintendo_GBC: '1998-10',
  Bandai_WonderSwan: '1999-03',
  SNK_Neo_Geo_Pocket_Color: '1999-03',
  Nintendo_GameCube: '2001-09',
  Microsoft_Xbox: '2001-11',
  Nintendo_GBA: '2001-03',
  Atari_2600: '1977-09',
  Magnavox_Odyssey: '1972-09',
  Atari_2600_Heavy: '1977-09',
  Atari_2600_Woody: '1980',
  Atari_2600_Vader: '1982',
  Atari_2600_Jr: '1986',
  Philips_G7000: '1978-12',
  Mattel_Intellivision: '1979',
  ColecoVision: '1982-08',
  Mattel_Aquarius: '1983-06',
  Nintendo_Famicom: '1983-07',
  Nintendo_NES: '1985-10',
  Sega_Master_System: '1987',
  NEC_PC_Engine: '1987-10',
  Sega_Mega_Drive: '1990-11',
  Nintendo_SNES: '1992-04',
  SNK_Neo_Geo_AES: '1991',
  Nintendo_Game_Boy: '1989-04',
  Sega_Game_Gear: '1990-10',
  GCE_Vectrex: '1982',
  Sony_PlayStation: '1994-12',
  Sony_PlayStation2: '2000-10',
  Nintendo_64: '1996-06',
  Sega_Saturn: '1994-11',
  Sega_Dreamcast: '1998-11',
  'Cambridge_Z88': '1987-06',
  'Sharp_MZ2500': '1985-10',
  'Sharp_MZ80B': '1981-04',
  'IBM_PS2_70': '1988-06',
  'IBM_PS2_60': '1987-04',
  'Olivetti_Quaderno': '1992',
  'Olivetti_M240': '1987',
  'Olivetti_M28': '1986-02',
  'Sun_Ultra_1': '1995-11',
  'Sun_SPARCstation_20': '1994-03',
  'Sun_SPARCstation_10': '1992-05',
  'Sun_SPARCstation_IPC': '1990-07',
  'Sun_SPARCstation_1': '1989-04',
  'Sun_3_60': '1987-07',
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
  'Philips_P2000T': '1981',
  'Philips_P2000M': '1980-03',
  'Philips_P2000C': '1983-12',
  'Philips_YES': '1985-04',
  'Philips_VG5000': '1984-10',
  'Philips_VG5000_Philips': '1984-10',
  'Philips_VG5000_Radiola': '1984-10',
  'Philips_VG5000_Schneider': '1984-10',
  'Philips_VG-8000': '1984',
  'Philips_VG-8000_Philips': '1984',
  'Philips_VG-8000_Phonola': '1984',
  'Philips_VG-8010': '1985',
  'Philips_VG-8010_Philips': '1985',
  'Philips_VG-8010_Phonola': '1985',
  'Philips_VG-8010_FR': '1985',
  'Philips_VG-8020_Phonola': '1985',
  'Philips_NMS8220': '1987',
  'Philips_VG-8235': '1986',
  'Philips_VG-8235_Philips': '1986',
  'Philips_VG-8235_Phonola': '1986',
  'Philips_NMS8245': '1987-09',
  'Philips_NMS8245_Philips': '1987-09',
  'Philips_NMS8245_Phonola': '1987',
  'Philips_NMS8250_8255': '1987',
  'Philips_NMS8280': '1987-04',
  'Philips_NMS8280_Philips': '1987-04',
  'Philips_NMS8280_Phonola': '1987',
  'Philips_NMS8280_Singolo': '1987-04',
  'Olivetti_P101': '1965-10',
  'Xerox_Alto': '1973',
  'R2E_Micral_N': '1973',
  'IBM_5100': '1975',
  'HP_85': '1980',
  'NEC_PC8801mkIISR': '1985-01',
  'NEC_PC9801': '1982-10',
  'Fujitsu_FMTowns_1989': '1989-02',
  'Compaq_Portable': '1983',
  'Compaq_Deskpro_386': '1986',
  'Tandy_1000': '1984',
  'Amstrad_PC1512DD': '1986',
  'TRS-80_Model_100': '1983',
  'Epson_HX20': '1982-07',
  'Toshiba_T1100': '1985-04',
  'IBM_ThinkPad_700C': '1992',
  'Kaypro_II': '1982',
  'Elektronika_BK0010': '1984',
  'Gradiente_Expert_XP800': '1985',
  'Microbee_PC85': '1985',
  'Sinclair_PC200': '1988',
  'Sinclair_PC500': '1988',
  'Sinclair_APC386SX': '1990',
  'Amstrad_PC20': '1988',
  'Amstrad_PC1512DD_SD': '1986',
  'Amstrad_PC1512DD_HD10': '1986',
  'Amstrad_PC1512DD_HD20': '1986',
  'Amstrad_PC1640_SD': '1987',
  'Amstrad_PC1640_DD': '1987',
  'Amstrad_PC1640_HD20': '1987',
  'Amstrad_PC1640_HD30': '1987',
  'Amstrad_PPC512_S': '1988',
  'Amstrad_PPC512_D': '1988',
  'Amstrad_PPC640_S': '1988',
  'Amstrad_PPC640_D': '1988',
  'Amstrad_CPC_472_UK': '1985',
  'Amstrad_CPC_472_ES': '1986',
  'Amstrad_PCW_8512': '1985',
  'Amstrad_PCW_9256': '1991',
  'Amstrad_PCW_9512Plus': '1991',
  'Amstrad_PCW_10': '1993-08',
  'Amstrad_PCW_16': '1995',
  'Amstrad_MegaPC': '1993',
  'Amstrad_PC4386SX': '1991-03',
  'Amstrad_Integra': '1996',
  'Computer_Devices_DOT': '1983',
  'Amstrad_NC100': '1992-09',
  'Amstrad_NC150': '1993-04',
  'Amstrad_NC200': '1993-10',
  'Amstrad_ALT286': '1990',
  'Amstrad_ALT386SX': '1990',
  'Amstrad_ACL386SX': '1991',
  'Amstrad_ANB386SX': '1991-03',
  'Amstrad_PDA600': '1993',
  'Amstrad_PC1000_1286': '1989-09',
  'Amstrad_PC1000_1386': '1989-09',
  'Amstrad_PC2000_2086S': '1988-09',
  'Amstrad_PC2000_2086HD': '1988-09',
  'Amstrad_PC2000_2286': '1989',
  'Amstrad_PC2000_2386': '1989',
  'Amstrad_PC3000_3086': '1990-09',
  'Amstrad_PC3000_3286': '1990-09',
  'Amstrad_PC3000_3386SX': '1990-09',
  'Amstrad_PC5000_5086': '1991-09',
  'Amstrad_PC5000_5286': '1991-09',
  'Amstrad_PC6486SX': '1992',
  'Amstrad_PC7000_7286': '1992-09',
  'Amstrad_PC7000_7386SX': '1992-09',
  'Amstrad_PC7000_7486SLC': '1993',
  'Amstrad_PC8486': '1992-03',
  'Amstrad_PC9000_9486': '1994-01',
  'Amstrad_PC9000_9486i': '1995-03',
  'Amstrad_PC9000_9555i': '1995-03',
  'Apple_Newton_OMP': '1993-08',
  'Apple_Newton_100': '1994-03',
  'Apple_Newton_110': '1994-03',
  'Apple_Newton_Clear': '1994',
  'Apple_Newton_120': '1995-01',
  'Apple_Newton_130': '1996-03',
  'Apple_Newton_2000': '1997-03',
  'Apple_Newton_2100': '1997-11',
  'Apple_eMate300': '1997-03',
  'Psion_OrganiserI': '1984',
  'Psion_OrganiserII_CM': '1986',
  'Psion_OrganiserII_XP': '1986',
  'Psion_OrganiserII_LZ': '1989',
  'Psion_Series3_3': '1991-09',
  'Psion_Series3_3a': '1993-09',
  'Psion_Series3_3c': '1996-09',
  'Psion_Series3_3mx': '1998-09',
  'Acorn_PocketBook_I': '1992',
  'Acorn_PocketBook_II': '1995-02',
  'Psion_Siena': '1996-09',
  'Psion_Series5_5': '1997-06',
  'Psion_Series5_5Green': '1997',
  'Psion_Series5_5mx': '1999-06',
  'Psion_Revo_8MB': '1999-10',
  'Psion_Revo_Plus': '2000-09',
  'Psion_Series7': '1999-09',
  'Psion_netBook': '1999',
  'Psion_MC400': '1989-09',
  'Psion_WorkaboutMX': '1998-10',
  'HP_Palmtop_95LX': '1991-04',
  'HP_Palmtop_100LX': '1993-05',
  'HP_Palmtop_200LX': '1994-08',
  'HP_OmniGo_100': '1995-10',
  'HP_OmniGo_120': '1996-09',
  'HP_620LX': '1998-03',
  'HP_Jornada_680': '1999-03',
  'HP_Jornada_720': '2000-09',
  'Palm_Pilot_1000': '1996-04',
  'Palm_Pilot_5000': '1996-04',
  'Palm_PalmPilot_Personal': '1997-03',
  'Palm_PalmPilot_Professional': '1997-03',
  'Palm_III_III': '1998-04',
  'Palm_III_IIIx': '1999-02',
  'Palm_III_IIIc': '2000-02',
  'Palm_V_V': '1999-02',
  'Palm_V_Vx': '1999-10',
  'Palm_m100': '2000-08',
  'Palm_m505': '2001-05',
  'Handspring_Visor_Original': '1999-10',
  'Handspring_Visor_DeluxeGraphite': '1999-10',
  'Handspring_Visor_DeluxeBlue': '1999-10',
  'Handspring_Visor_DeluxeIce': '1999-10',
  'Handspring_Visor_DeluxeOrange': '1999-10',
  'Handspring_Visor_DeluxeGreen': '1999-10',
  'Handspring_VisorEdge_Silver': '2001-03',
  'Handspring_VisorEdge_Red': '2001-03',
  'Handspring_VisorEdge_Blue': '2001-03',
  'GRiD_GRiDPad1900': '1989-09',
  'EO_Communicator_440': '1993-04',
  'EO_Communicator_880': '1993',
  'Sharp_ExpertPad_7000': '1993-08',
  'Sharp_ExpertPad_7100': '1994-04',
  'Motorola_Marco': '1995-01',
  'Sony_MagicLink_PIC1000': '1994-09',
  'Motorola_Envoy': '1994-12',
  'Sharp_PC1500': '1981-12',
  'Tandy_TRS80_PC1': '1980-07',
  'HP_75C': '1982-09',
  'HP_71B': '1984-02',
  'GRiD_Compass1101': '1982-04',
  'Poqet_PC': '1990-03',
  'Epson_PX8': '1984',
  'Toshiba_Libretto_20': '1996-04',
  'Toshiba_Libretto_50CT': '1997-06',
  'Toshiba_Libretto_100CT': '1998-02',
  'IBM_ThinkPad701C': '1995-03',
  'Olivetti_Envision_P75': '1995',
  'Be_BeBox': '1995-10',
  'SGI_O2': '1996-10',
  'Canon_Cat': '1987-07',
  'HP_Integral': '1985',
  'Nokia_9000': '1996-08',
  'Sony_PCG_C1': '1998-09',
  'Compaq_iPAQ_H3650': '2000-06',
  'Sharp_Zaurus_SLC700': '2002-12',
  'Sony_CLIE_UX50': '2003-08',
  'Sega_SC3000_Nero': '1983-07',
  'Sega_SC3000_Bianco': '1983-07',
  'Sega_SC3000_Rosso': '1983-07',
  'Sega_SC3000_HNero': '1983',
  'Sega_SC3000_HBianco': '1983',
  'Memotech_MTX512': '1983',
  'NEC_PC8001': '1979-09',
  'Fujitsu_FM7': '1982-11',
  'Coleco_ADAM': '1983-10',
  'Philips_NMS8250': '1986',
  Philips_NMS9100_XT: '1987-09',
  Philips_NMS9100_XT_9111: '1988-06',
  Philips_NMS9100_AT: '1988-06',
  'Yamaha_CX5M': '1984',
  'Sony_HB75P': '1984',
  'Olivetti_Prodest_PC1': '1988',
  'Olivetti_M15Plus': '1988',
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
  Philips_NMS9100_XT_9111: 'entro giugno 1988',
  "TRS-80_CoCo2_US_Full": 'serie successiva al debutto del 1983',
  "TRS-80_CoCo2_US_Tandy": 'serie successiva al debutto del 1983',
  Commodore_128_DCR: 'seconda metà 1986',
  Amiga_3000_UX: 'entro gennaio 1991',
  Commodore_64_C_seconda_serie: 'metà 1987',
  Commodore_64_Aldi: 'fine estate 1987'
};
const releaseFormat = new Intl.DateTimeFormat('it-IT', {month:'long', year:'numeric', timeZone:'UTC'});
const nameOrder = new Intl.Collator('it', {sensitivity:'base', numeric:true});

// Una famiglia compare quando è entrato il suo disegno più recente.
// La numerazione della griglia è indipendente da quella interna alle famiglie.
function numberByAddition(items) {
  const rank = new Map(additionOrder.map((id,i) => [id,i]));
  const position = item => rank.get(item.id) ?? Infinity;
  return items.map(item => ({item, index:item.variants
    ? Math.min(...item.variants.map(position)) : position(item)}))
    .sort((a,b) => a.index - b.index)
    .map(({item},i) => ({...item,number:i+1}));
}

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
// CD32 e Aquarius mantengono anche la scheda in Computer.
const consoleFamilies = new Set([
  'Nintendo_Switch',
  'Nintendo_SwitchLite',
  'Nintendo_SwitchOLED',
  'Nintendo_Switch2',
  'Nintendo_DS',
  'Nintendo_DSLite',
  'Nintendo_DSi',
  'Nintendo_DSiXL',
  'Nintendo_3DS',
  'Nintendo_3DSXL',
  'Nintendo_2DS',
  'Nintendo_New3DS',
  'Nintendo_New3DSXL',
  'Nintendo_New2DSXL',
  'Nintendo_GameBoyPocket',
  'Nintendo_GameBoyLight',
  'Nintendo_GBASP',
  'Nintendo_Micro',
  'Nintendo_Wii',
  'Nintendo_WiiU',
  'Nintendo_DiskSystem',
  'Nintendo_FamicomMini',
  'Nintendo_NESMini',
  'Nintendo_AVFamicom',
  'Nintendo_NES101',
  'Nintendo_SFC',
  'Nintendo_SNESUS',
  'Nintendo_SFCJr',
  'Nintendo_SNES101',
  'Nintendo_SNESMini',
  'Nintendo_SNESMiniUS',
  'Nintendo_SFCMini',
  'Nintendo_iQue',
  'Nintendo_CTG6',
  'Nintendo_CTG15',
  'Nintendo_Block',
  'Nintendo_ComputerTV',
  'Nintendo_GWBall',
  'Nintendo_GWOctopus',
  'Nintendo_GWMario',
  'Nintendo_GWZelda',
  'Nintendo_GWBros',
  'Nintendo_GWBoxing',
  'Nintendo_PokemonMini',
  'Nintendo_Satellaview',
  'Microsoft_Xbox360',
  'Microsoft_Xbox360S',
  'Microsoft_Xbox360E',
  'Microsoft_XboxOne',
  'Microsoft_XboxOneS',
  'Microsoft_XboxOneX',
  'Microsoft_XboxSeriesS',
  'Microsoft_XboxSeriesX',
  'Microsoft_XboxAlly',
  'Sony_One',
  'Sony_OneLCD',
  'Sony_Classic',
  'Sony_PSX',
  'Sony_Bravia',
  'Sony_PlayStation3',
  'Sony_PlayStation4',
  'Sony_PlayStation5',
  'Sony_PSP',
  'Sony_PSPgo',
  'Sony_Vita',
  'Sony_VitaTV',
  'Sony_Portal',
  'Sony_PocketStation',
  'Sony_XperiaPlay',
  'RCA_Studio_II',
  'Bally_Arcade',
  'Interton_VC4000',
  'Nintendo_Racing_112',
  'MB_Microvision',
  'Epoch_Cassette_Vision',
  'Arcadia',
  'Entex_Adventure_Vision',
  'Casio_PV1000',
  'Sharp_Twin_Famicom',
  'NEC_SuperGrafx',
  'NEC_Handheld',
  'Watara_Supervision',
  'Fujitsu_FM_Towns_Marty',
  'Sega_Pico',
  'Pioneer_LaserActive',
  'Bandai_Playdia',
  'Sega_MultiMega',
  'Casio_Loopy',
  'Tiger_GameCom',
  'Zanussi_Ping_O_Tronic',
  'Atari_Home_Pong',
  'Fairchild_Channel_F',
  'Coleco_Telstar_Arcade',
  'Atari_5200',
  'Sega_SG1000',
  'Atari_7800',
  'Amstrad_GX4000',
  'Atari_Jaguar',
  'Panasonic_3DO',
  'Philips_CDi_450',
  'SNK_Neo_Geo_CD',
  'Bandai_Pippin',
  'Nintendo_Virtual_Boy',
  'Nintendo_GW_DK52',
  'Atari_Lynx',
  'Sega_Nomad',
  'Nintendo_GBC',
  'Bandai_WonderSwan',
  'SNK_Neo_Geo_Pocket_Color',
  'Nintendo_GameCube_varianti',
  'Microsoft_Xbox_varianti',
  'Nintendo_GBA_varianti',
  'Amiga_CD32',
  'Atari_2600',
  'Magnavox_Odyssey',
  'Philips_G7000',
  'Mattel_Intellivision',
  'ColecoVision',
  'Mattel_Aquarius',
  'Nintendo_Famicom',
  'Nintendo_NES',
  'Sega_Master_System',
  'NEC_PC_Engine',
  'Sega_Mega_Drive',
  'Nintendo_SNES',
  'SNK_Neo_Geo_AES',
  'Nintendo_Game_Boy_varianti',
  'Sega_Game_Gear',
  'GCE_Vectrex',
  'Sony_PlayStation_varianti',
  'Sony_PlayStation2_varianti',
  'Nintendo_64_varianti',
  'Sega_Saturn',
  'Sega_Dreamcast',
]);
const controllerLabels = {
  joycon: 'Joy-Con', joycon2: 'Joy-Con 2', pro: 'Controller Pro', nunchuk: 'Nunchuk', wiipad: 'Wii U GamePad',
  kinect: 'Kinect', adaptive: 'Xbox Adaptive Controller', elite: 'Xbox Elite Series 2',
  telecomando: 'Telecomando', edge: 'DualSense Edge',
  pulsantiera: 'Pulsantiera',
  volante: 'Volante',
  paddle: 'Comando a manopole', disco: 'Comando a disco', secondo: 'Controller II',
  mouse: 'Mouse', gamepad: 'Gamepad', trackball: 'Trackball', trackpad: 'Trackpad',
  vector_pad: 'Vector Pad', joystick: 'Joystick', lightpen: 'Light Pen', lightgun: 'Light Gun'
};
const partLabels = {
  cartuchos: 'Vani per cartucce',
  megadrive: 'Mega Drive con monitor e gamepad',
  circuito: 'Scheda e componenti', matrice: 'Matrice dei tasti', cerniera: 'Cerniera',
  datapak: 'DataPak',
  profilo: 'Profilo laterale', apertura: 'Apertura', custodia: 'Custodia', aggancio: 'Base di sincronizzazione',
  stilo: 'Stilo',
  stampante: 'Stampante', scheda: 'Lettore di schede', nastro: 'Unità a nastro',
  puntatore: 'Mouse', accordi: 'Tastierina a cinque tasti',
  dock: 'Nella base TV', satellaview: 'Satellaview', gbplayer: 'Game Boy Player', dd64: 'Lettore 64DD',
  superiore: 'Schermo superiore', touch: 'Touch screen', sinistro: 'Schermo sinistro', destro: 'Schermo destro',
  griglia: 'Griglia di ventilazione', hdd: 'Disco rigido',
  base: 'Base',
  inclinata: 'Schermo inclinato', modulo: 'Modulo', stampa: 'Stampante', penna: 'Pennino', libro: 'Libro',
  chiuso: 'Chiuso per il trasporto',
  chiusa: 'Console chiusa', verticale: 'In verticale', visore: 'Visore',
  interruttori: 'Interruttori', indicatori: 'Indicatori',
  processore: 'Processore e PIA',
  soundbox: 'NeXT Sound Box',
  promemoria: 'Promemoria di PipeDream', guida: 'Promemoria BASIC', monitor: 'Monitor CRT', schermo: 'Schermo', profile: 'ProFile', fianco: 'Fianco', diffusori: 'Apple Pro Speakers',
  unita: 'Unità centrale', frontale: 'Pannello frontale',
  console: 'Console', atascii: 'Simboli ATASCII',
  tastiera: 'Tastiera', tastierino: 'Tastierino numerico', ...controllerLabels, registratore: 'Registratore',
  targhetta: 'Targhetta', targhetta_orizzontale: 'Targhetta orizzontale',
  targhetta_64K: 'Targhetta 64K', logo: 'Logo', modello: 'Sigla del modello',
  retro: 'Pannello posteriore', espansione: 'Espansione', con_espansione: 'Con Mini-Expander', sportello: 'Sportello aperto', laserdisc: 'Lettore LaserDisc', lettore: 'Lettore floppy', cdrom: 'Lettore ottico', zip: 'Unità Zip', bose: 'Unità bassi Bose', comandi: 'Comandi', adesivi: 'Adesivi', microdrive: 'Microdrive',
  pannello: 'Pannello superiore', cartuccia: 'Vano cartucce', cursori: 'Tasti direzionali', spie: 'Spie',
  confronto: 'Confronto con il Plus/4', confronto_800XL: 'Confronto con l’800XL'
};

function partLabel(id, key) {
  if (key==='monitor' && /^Olivetti_M1[05]$/.test(id)) return 'Schermo LCD';
  if (id==='Amstrad_PDA600' && key==='guida') return 'Guida dei comandi';
  if (id==='Amstrad_PC9000_9486i' && key==='diffusori') return 'Diffusori multimediali';
  return partLabels[key] || key.replaceAll('_',' ');
}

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
  const cards = keys.map((id, i) => {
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
          if (file) views.push({label:partLabel(key,part), path:'SVG/More/'+file+'.svg', key:part});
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
      return {id:pageId, brand, name, hue, variation, release:first.release,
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
      .map(s => ({label:partLabel(id,s), path:'SVG/More/' + prefix + s + '.svg', key:s}));
    return {
      id, brand, name, hue, variation, aliases, keyboardLabel,
      release, dateLabel, year:release.slice(0,4),
      views:[{label:'Vista completa', path:'SVG/'+id+'.svg', key:''}, ...details]
    };
  });
  return numberByAddition(cards);
}

// Conserva l’indirizzo storico del gamepad senza includere i pannelli comandi.
function deviceKey(item,view) {
  return item.id==='Amiga_CD32' && view.key==='comandi' ? 'gamepad' : view.key;
}

function viewLabel(item,view) {
  if (/^Nintendo_Switch(?:OLED|2)?_/.test(item.id)) {
    if (view.key==='base') return 'Base TV vuota';
    if (view.key==='dock') return 'Console nella base TV';
    if (view.key==='gamepad') return (item.id.startsWith('Nintendo_Switch2_') ? 'Joy-Con 2' : 'Joy-Con')+' sull’impugnatura';
  }
  if (item.id==='Sega_Pico' && view.key==='lightpen') return 'Penna Pico';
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
      const label = mouse ? mouseNames[computer.id] : keyboard ? computer.keyboardLabel : key==='lightpen' && computer.brand==='Thomson' ? 'Penna ottica · Crayon optique' : viewLabel(computer,view);
      const measure = mouse ? (mouse.estimated ? '≈ ' : '') + mouse.w+' × '+mouse.h+' mm' : profile?.ratio;
      const summary = keyboard ? [type,measure,label] : [label,mouse && measure];
      result.push({...computer, deviceType:type, focusPart:view,
        mouseHeight:mouse && mouse.h+24, summary:summary.filter(Boolean).join(' · ')});
    }
  }
  return numberByAddition(result);
}
