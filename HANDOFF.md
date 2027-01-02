# RetroAssets · Passaggio di consegne

[Repository](https://github.com/zurillion/RetroAssets) · [Galleria](https://zurillion.github.io/RetroAssets/) · [Istruzioni del progetto](AGENTS.md) · [Modelli e fonti](README.md) · [Pubblicazioni](https://github.com/zurillion/RetroAssets/actions)

Aggiorna [il registro delle incertezze](INCERTEZZE.md) quando emerge un dubbio o una nuova prova.

## Ripartire in una nuova chat

> Continuiamo RetroAssets in italiano. Apri il checkout in `/Users/giovanni/Documents/GitHub/RetroAssets` oppure il repository `zurillion/RetroAssets` su GitHub. Leggi `AGENTS.md` e `HANDOFF.md`, poi verifica lo stato corrente. La serie Macintosh II è completa fino a IIvi e IIvx. I Macintosh LC modulari sono in catalogo fino ai modelli LC III+ e LC 475. Il ramo modulare arriva a Power Mac G5 e Mac mini G4. I portatili includono iBook e PowerBook fino al G4. Gli all-in-one includono iMac G3, iMac G4, eMac e iMac G5. Fermarsi prima dei Mac Intel. La serie Apple è in pausa. Per riprenderla leggi [APPLE-ROADMAP.md](APPLE-ROADMAP.md).

### Stato alla chiusura della chat

- **[Mini-arcade d’epoca](CONSOLE.md#mini-arcade-depoca)** · Sette schede Coleco del 1982 e 1983. Mantieni i comandi specifici di ciascun modello e l’ordine invertito dei giocatori su Ms. Pac-Man. Zaxxon ha due piani VFD. Il Coleco 2398 è l’edizione LCD di Donkey Kong Junior, distinta dal Nintendo CJ-71 già in galleria.

- **[Mini-arcade contemporanei](CONSOLE.md#mini-arcade-contemporanei)** · Cinque configurazioni in quattro schede. Le due varianti Sega Toys hanno matrici differenti. Su Taito_EgretIIMini conserva la vista verticale con il proprio raster egVert. Le due postazioni di KochMedia_CapcomHomeArcade appartengono anche a Controller e si accendono sul televisore esterno. Le scene sono originali.

- **[Console speciali](CONSOLE.md#console-speciali)** · Aggiunte 19 configurazioni in 17 schede. Le famiglie Sharp_SF1 e APF_MP1000 hanno due varianti ciascuna. In Sharp_X1Twin_PCE il pad usa PAD. In Sharp_X1_twin la tastiera a 88 tasti usa KEYBOARD sullo stesso frontale a due floppy. I due identificatori preservano i rispettivi cataloghi e le diverse schermate.

- **[KIM-1 e MK14](PERCORSI2.md)** · Conserva i due pettini laterali, i 22 integrati e la separazione fra indirizzo e dato del KIM-1. Nell’MK14 con memoria espansa, il processore è in IC1 accanto al quarzo e l’INS8154 in IC8 in alto. Le piste rappresentano il lato componenti. Verifica gli ingrandimenti e l’allineamento dei segmenti in `gallery/percorsi-desktop.mjs` dopo ogni modifica ai display.

- **[General Processor Modello T](COMPUTER.md)** · Esemplare bordeaux con piano metallico, marchio GP a due fasce continue con scritta minuscola ricostruita dal primo piano, frecce in colonna e BRK accanto a Shift. La piastrina, la sigla e le singole lettere seguono la fuga dei pannelli superiori in (512, 5200). Mantieni il dettaglio del logo frontale e la tastiera nella proiezione del piano metallico. Conserva l’avvio a 64 colonne sul vetro nelle due viste accese.

- **Kit Z80** · I due moduli separati hanno la stessa scala di 5 unità SVG per mm. Le piste lato componenti seguono le scansioni e i rilievi di Andrea Genovese. Conserva le posizioni di piazzole, pin e tacche nei particolari e nelle viste accese. [Fonti](COMPUTER.md#computer-italiani-da-tavolo-in-kit-e-portatili).

- **[MSX europei e MSX2 giapponesi](COMPUTER.md)** · Sony con tastiera staccata e presa frontale. National nero con stampante e tastiera 50-on. Conserva la distinzione tra hiragana sul Sony e katakana sul National e le due tastiere europee.

- **Vetro dei monitor Digital** · DEC52 e HP52 seguono il bordo arrotondato del tubo anche da accesi. Per la bombatura usa sfumature leggere. Le due linee sovrapposte sono state rimosse anche sugli altri schermi con lo stesso disegno. Le tastiere dei tre PC desktop Commodore, del C386SX-LT e di Olivetti M22 hanno entrambe le barre sul tasto del backslash.

- **[I PC compatibili di Commodore](COMPUTER.md)** · Tre PC con tastiera, vista in pianta, frontale separato in scala e postazione con 1901. Il portatile include il coperchio esterno e il pannello delle spie.

- **[Computer italiani da tavolo, in kit e portatili](COMPUTER.md)** · Scheda famiglia NE_Z80, con tastiera, schermo e ingrandimenti propri di ciascun allestimento. La sigla LX.384 indica il modulo con le otto cifre a sette segmenti. La M22 ha un dettaglio del drive laterale.

- **[Texas Instruments](COMPUTER.md)** · Il TI-99/4 resta autonomo. La famiglia TI-99/4A_varianti conserva il collegamento TI-99_4A e i dettagli della versione in metallo. La beige ha il suo interruttore. Sul TI-74 conserva i 62 comandi e le 115 legende in coordinate locali. CON è stampato sopra RUN. Solo RESET, OFF e ON sono ribassati. Il display a 31 posizioni mostra π in modalità BASIC.

- **[Sorcerer, Lynx, Einstein e M5](COMPUTER.md)** · Nella scheda del Sorcerer il fregio è nel frontale. Sul TC-01 la mensola copre le unità in pianta. Conserva i due marchi e le legende distinte del M5.

- **[Game & Watch](CONSOLE.md#game--watch)** · 60 classici, Ball RGW-001 e due anniversari. Le 11 famiglie e i tre modelli singoli conservano gli indirizzi storici. Usa la sigla di serie per i nuovi prefissi. I 15 Multi Screen hanno un dettaglio doppio e due indipendenti. Le legende sono tracciati. I display a segmenti usano data-projected-lcd nel disegno, quelli a colori usano gallery/console-screen.mjs. Verifica la coppia, i due dettagli e le varianti accese.

- **[Apple USB](TASTIERE.md)** · Verifica insieme M2452, M7803 e A1048 sui 34 abbinamenti. Mantieni `piano-usb` e `matrice-usb` nella stessa proiezione. Il controllo misura ingombri e sovrapposizioni e confronta i dettagli con l’insieme spento e acceso. Per le torri e il Mac mini rigenera anche le composizioni con monitor.

- **[Controller Sega](CONSOLE.md#controller-sega)** · 53 configurazioni. Mantieni la stessa variante e lo stesso numero di tasti in `sg-comando` nel dettaglio e nella tavola completa. Le due proiezioni cambiano lo scorcio di tutti i tracciati. Sul Mega PC confronta il dettaglio con la vista Mega Drive. Con Dreamcast e Divers controlla anche la Visual Memory accesa. Rigenera le composizioni con monitor, le viste accese e le anteprime.
- **[Controller e collegamenti](CONSOLE.md)** · Verifica insieme tutte le varianti con la stessa scocca, i dettagli e le composizioni con monitor. Sui 37 gamepad Sony le sedi seguono il profilo del guscio. Il controllo automatico verifica anche lo spazio fra i tasti laterali e il touchpad di DualShock 4, DualSense e DualSense Edge. I due 32X e il Satellaview hanno il dettaglio `innesto`. Controlla in particolare i cavi del Color TV-Game 15, le due leve dei Videopac e di Odyssey² e l’incavo della croce sui quattro Game Gear.

- **[Console](CONSOLE.md#sega-e-derivati)** · 136 nuove configurazioni. Ultima fase completata — Console e computer. Conserva gli ID storici e i gruppi con suffisso _varianti. Per le espansioni controlla anche le viste isolate e le combinazioni con la console. I mesi non confermati restano vuoti.

- **[Compaq Contura Aero 4/25](https://zurillion.github.io/RetroAssets/#Compaq_Contura_Aero_4_25)** · La tastiera USA chiara a 76 tasti è l’ultimo gruppo della base (tastiera-aero). La cerniera e gli indicatori restano sopra la fila Esc. Il controllo automatico confronta la matrice con il dettaglio nelle due viste, accesa e spenta, come per l’Echos.

- **[Apple](SERIE3.md#apple)** · Aggiunti 196 profili a configurazioni esistenti. I desktop visti dall’alto usano la quota del frontale. Verificare sempre le proporzioni con Mostra monitor attivo e disattivo.

- **[Workstation](SERIE3.md#workstation)** · 33 configurazioni. Vedi riferimenti, dettagli e limiti delle ricostruzioni.

- **[Compaq](SERIE3.md#compaq)** · 25 configurazioni. Vedi riferimenti, dettagli e limiti delle ricostruzioni.

- **[Giappone](SERIE3.md#giappone)** · 38 configurazioni. Vedi riferimenti, dettagli e limiti delle ricostruzioni.

- **[Radio Shack e Tandy](SERIE3.md#radio-shack-e-tandy)** · 32 configurazioni. Vedi riferimenti, dettagli e limiti delle ricostruzioni.

- **[Olivetti](SERIE3.md#olivetti)** · 26 configurazioni. Vedi riferimenti, dettagli e limiti delle ricostruzioni.

- **[IBM](SERIE3.md#ibm)** · 46 configurazioni. Vedi riferimenti, dettagli e limiti delle ricostruzioni.

- **[Gamma Apple](APPLE-GAMMA.md)** · 343 configurazioni in 157 schede Apple fino ai PowerPC. I 307 Macintosh comprendono i 16 Workgroup Server. I tre Network Server AIX e i cinque Xserve hanno pannello e spie con il profilo server in gallery/home-systems.mjs. Verificare anche la variante Cluster con un solo disco. Per i modelli prima autonomi la variante con suffisso vuoto conserva il vecchio collegamento, mentre la pagina di gruppo termina in _varianti. Verificare ad esempio #Apple_IIe, #Apple_IIe_varianti, #Power_Macintosh_7200_varianti e #Apple_Xserve_G5_Cluster. [Criteri e verifiche aperte](APPLE-ROADMAP.md).
- **[Macintosh Performa](PERFORMA.md)** · 77 tavole in 11 serie. Il prefisso dei file è Macintosh_Performa, distinto dagli ID delle famiglie. Conserva gli indirizzi storici del 600CD, 630CD, 6200CD, 6300CD e 6400/180. Le versioni prive di CD del 600 e 630 hanno il suffisso _base. Prova la [ricerca per serie](https://zurillion.github.io/RetroAssets/?q=Performa&split=0) e la [cronologia](https://zurillion.github.io/RetroAssets/?q=Performa&split=1). Le note sulle fonti spiegano le tastiere JIS e le due date senza mese certo.

- **[Pionieri e postazioni Xerox](PERCORSI2.md)** · Science of Cambridge MK14, MOS Technology KIM-1, Kenbak-1, Processor Technology Sol-20, Olivetti P6060, Xerox 8010 Star Information System. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **Xerox Alto e MK14** · La revisione dell’Alto conserva `Xerox_Alto`, il 1973 e la tastiera dell’esemplare del Computer History Museum. Nuovi dettagli `diablo`, `griglia` e `postazione`. L’area utile del monitor è di 606 × 808 punti. L’MK14 è registrato come Science of Cambridge ed è ricercabile anche con Sinclair.

- **[Home computer internazionali](PERCORSI2.md)** · Sega SC-3000 · Nero, Sega SC-3000 · Bianco, Sega SC-3000 · Rosso, Sega SC-3000H · Nero, Sega SC-3000H · Bianco, Memotech MTX512, NEC PC-8001, Fujitsu FM-7, Coleco ADAM. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[Palmari e ultraportatili](PERCORSI2.md)** · Nokia 9000 Communicator, Sony VAIO PCG-C1, Compaq iPAQ H3650, Sharp Zaurus SL-C700, Sony CLIÉ PEG-UX50. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[Design e workstation](PERCORSI2.md)** · Olivetti Envision P75, BeBox Dual603-66, Silicon Graphics O2, Canon Cat, HP Integral PC. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[Portatili e computer tascabili](MOBILI.md)** · Sharp PC-1500, TRS-80 Pocket Computer, HP-75C, HP-71B, GRiD Compass 1101, Poqet PC, Epson PX-8 Geneva, Toshiba Libretto 20, Toshiba Libretto 50CT, Toshiba Libretto 100CT, IBM ThinkPad 701C. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **Display dei palmari** · In `gallery/pocket-desktop.mjs` sono definiti i 76 profili LCD e le scene dimostrative. Le icone stampate sulla cornice e le aree Graffiti rimangono nel disegno anche a display spento. Per il 701C mantieni le due sezioni della tastiera più larghe della base. Nei gruppi con stilo e senza tasti fisici verifica le eccezioni in `penComputers`.

- **[Computer a penna](MOBILI.md)** · GRiDPad 1900, EO Personal Communicator 440, EO Personal Communicator 880, Sharp ExpertPad PI-7000, Sharp ExpertPad PI-7100, Motorola Marco, Sony Magic Link PIC-1000, Motorola Envoy. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[Pilot, Palm e Handspring](MOBILI.md)** · Pilot 1000, Pilot 5000, PalmPilot Personal, PalmPilot Professional, Palm III, Palm IIIx, Palm IIIc, Palm V, Palm Vx, Palm m100, Palm m505, Handspring Visor, Handspring Visor Deluxe Graphite, Handspring Visor Deluxe Blue, Handspring Visor Deluxe Ice, Handspring Visor Deluxe Orange, Handspring Visor Deluxe Green, Handspring Visor Edge Silver, Handspring Visor Edge Red, Handspring Visor Edge Blue. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[Hewlett-Packard](MOBILI.md)** · HP 95LX, HP 100LX, HP 200LX, HP OmniGo 100, HP OmniGo 120, HP Palmtop PC 620LX, HP Jornada 680, HP Jornada 720. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **Tastiere Psion** · Series 5 e Revo hanno 53 tasti. Conserva sul 5mx le icone Contacts, Email e Jotter, sul 5 le icone Data, Time e Sketch. Per la tastiera Cherry del modello MC400 considera 61 tasti e mantieni gli otto comandi nella vista con il touchpad.

- **[Psion e Acorn Pocket Book](MOBILI.md)** · Psion Organiser I, Psion Organiser II CM, Psion Organiser II XP, Psion Organiser II LZ, Psion Series 3, Psion Series 3a, Psion Series 3c, Psion Series 3mx, Acorn Pocket Book, Acorn Pocket Book II, Psion Siena, Psion Series 5, Psion Series 5 · Special Edition verde, Psion Series 5mx, Psion Revo, Psion Revo Plus, Psion Series 7, Psion netBook, Psion MC400, Psion Workabout mx. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[Apple Newton ed eMate](MOBILI.md)** · Apple Newton MessagePad Originale, Apple Newton MessagePad 100, Apple Newton MessagePad 110, Apple Newton MessagePad 110 Developer Edition, Apple Newton MessagePad 120, Apple Newton MessagePad 130, Apple Newton MessagePad 2000, Apple Newton MessagePad 2100, Apple eMate 300. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[I desktop Amstrad](AMSTRAD-PC.md)** · Amstrad PC1286, Amstrad PC1386, Amstrad PC2086 S, Amstrad PC2086/30, Amstrad PC2286/40, Amstrad PC2386/65, Amstrad PC3086, Amstrad PC3286, Amstrad PC3386SX, Amstrad PC5086, Amstrad PC5286, Amstrad PC6486SX, Amstrad PC7286, Amstrad PC7386SX, Amstrad PC7486SLC, Amstrad LP 8486 SX-25, Amstrad PC9486, Amstrad PC9486i, Amstrad PC9555i. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[Notepad, portatili e PenPad](AMSTRAD-PC.md)** · Amstrad NC100, Amstrad NC150, Amstrad NC200, Amstrad ALT-286, Amstrad ALT-386SX, Amstrad ACL-386SX, Amstrad ANB-386SX, Amstrad PenPad PDA600. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[PC ibridi e Computer Devices DOT](AMSTRAD-PC.md)** · Amstrad Mega PC, Amstrad PC4386SX, Amstrad Integra PC/TV, Computer Devices DOT. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[CPC spagnoli e videoscrittura](AMSTRAD-PC.md)** · Amstrad CPC 472 senza Ñ, Amstrad CPC 472 con Ñ, Amstrad PCW 8512, Amstrad PcW 9256, Amstrad PcW 9512+, Amstrad PcW 10, Amstrad PcW 16. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[PC1512, PC1640 e PPC](AMSTRAD-PC.md)** · Amstrad PC1512 SD, Amstrad PC1512 HD10, Amstrad PC1512 HD20, Amstrad PC1640 SD, Amstrad PC1640 DD, Amstrad PC1640 HD20, Amstrad PC1640 HD30, Amstrad PPC512S, Amstrad PPC512D, Amstrad PPC640S, Amstrad PPC640D. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[Sinclair Professional e PC20](AMSTRAD-PC.md)** · Sinclair PC200, Sinclair PC500, Sinclair APC 386SX, Amstrad PC20. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[Il resto del mondo](PERCORSI.md)** · Elektronika BK-0010, Gradiente Expert XP-800, Microbee PC85. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[I portatili](PERCORSI.md)** · TRS-80 Model 100, Epson HX-20, Toshiba T1100, IBM ThinkPad 700C, Kaypro II. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[I PC compatibili](PERCORSI.md)** · Compaq Portable, Compaq Deskpro 386, Tandy 1000, Amstrad PC1512 DD. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[Il Giappone](PERCORSI.md)** · NEC PC-8801mkIISR, NEC PC-9801, Fujitsu FM TOWNS. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[I pionieri](PERCORSI.md)** · Olivetti Programma 101, Xerox Alto, R2E Micral N, IBM 5100, Hewlett-Packard HP-85. Riferimenti, scelte di rappresentazione e limiti nella nota collegata.

- **[Philips](PHILIPS.md)** · Fonti e criteri per P2000, :YES, VG 5000 µ, MSX e MSX2. Conserva gli indirizzi storici Philips_VG-8020 e Philips_NMS8250 delle singole macchine. Le relative famiglie aggiungono il suffisso _varianti. L’8255 reca la sigla 8250 sul frontale e si riconosce dal secondo lettore. Il CRT interno del P2000C usa il punto di inserimento home-raster nel dettaglio Monitor e nella vista completa.

- **[Philips NMS 9100](SERIE.md#philips-nms-9100)** · Cinque tavole per nove configurazioni. Ogni frontale distingue le unità floppy visibili. Il disco fisso è interno. Mantieni gli 83 tasti XT e i 101 AT e il CM8833 con MS-DOS.

- **[Nintendo](CONSOLE.md#nintendo)** · 63 schede per 185 configurazioni. I link a Game Boy, Advance, Nintendo 64 e GameCube conservano gli identificatori di partenza. Le rispettive famiglie aggiungono il suffisso _varianti. In `home-power.mjs` i marcatori `data-lcd` collocano il secondo LCD e lo schermo delle ibride. Il Wii U GamePad usa `data-projected-lcd="wpad"` e contiene già il menu in prospettiva in un gruppo `data-power`. Verificare insieme TV e GamePad su Wii U, entrambi gli LCD su DS e 3DS e la base TV sulle Switch che la supportano. Nelle anteprime Switch lascia una sola vista per variante. Con Mostra monitor componi `dock` col tablet dietro al pannello, `gamepad` con i Joy-Con sull’impugnatura e sotto la vista completa in modalità portatile. Con Accendi verifica il menu su TV e portatile. La Lite resta portatile. Sulla RVL-001 il logo Wii è sotto EJECT. La spia della Wii mini appartiene al pannello superiore.
- **[Xbox](CONSOLE.md#xbox)** · 10 schede per 41 configurazioni, comprese le tre ASUS ROG Xbox Ally sotto il filtro Microsoft. Microsoft_Xbox apre ancora la prima serie con Duke, Microsoft_Xbox_varianti apre il gruppo. Verifica le viste dei due Kinect, le versioni Digital senza lettore e lo schermo degli Ally con gli anelli accesi. I dettagli dei comandi Ally accostano due sezioni della scocca. Controllare i tasti anche nelle viste in prospettiva e nelle edizioni speciali.

- **[PlayStation](CONSOLE.md#playstation)** · 17 schede per 57 configurazioni. Mantieni i collegamenti Sony_PlayStation e Sony_PlayStation2 e il suffisso _varianti delle due famiglie. Il monitor Wide ha una finestra 16:9. Prova anche Accendi su PSP go e Xperia PLAY chiuse. I parametri marca=Sony e split=1 aprono la sezione con le varianti separate.

- **Prospettiva delle console** · Quando sono visibili più facce, usa una camera centrale rialzata comune a piani, frontali, connettori e periferiche. I bordi contigui devono coincidere. Controlla la continuità del cavo dal connettore al controller. Le tavole di dettaglio possono restare ortogonali. Verifica sia la vista singola sia la composizione col TV e i due stati di Accendi. Nei master con `data-projection="pinhole"`, l’angolo è in gradi sopra il piano di appoggio e la focale è in millesimi della larghezza della scocca.

- **[Console](CONSOLE.md)** · La sezione ?catalogo=console usa le famiglie in consoleFamilies, le sette schede comuni in sharedFamilies e le periferiche di tutti i cataloghi. Conserva i link brevi. gallery/console-systems.mjs registra le larghezze indicative della composizione, i TV e la scena. gallery/console-screen.mjs disegna i segnali e gallery/console-titles.mjs contiene le scritte degli avvii. I gruppi SVG con data-power separano le due posizioni dei comandi. Rigenera con node gallery/render-home.mjs, poi node gallery/update.mjs. Verifica anche la vista in Controller e i dettagli di ciascuna variante. Nelle portatili verifica anche i comandi integrati. Controlla la [QuickShot inclinata](CONSOLE.md#display-integrato) accesa e spenta. La pulsantiera della RCA è nel catalogo Controller. La vista verticale della WonderSwan usa data-console-mode per scegliere il formato della scena. Sul DK-52 il segnale attraversa una maschera che isola i due LCD.

- [Serie e fonti](SERIE.md). Altair e IMSAI si usano dal pannello. Sono esclusi da Tastiere e Mostra monitor, Accendi agisce sulle spie e sulla leva di alimentazione.
- Per le postazioni modulari recenti vedi [SERIE.md](SERIE.md). La tabella `desks` in `gallery/home-compose.mjs` compone i dettagli frontale e tastiera con il CRT. Il disegno di base dei desktop include anche il coperchio visto dall’alto. Il PCjr usa la tastiera a infrarossi. Le scene SGI e Sun sono in `gallery/unix-desktop.mjs`. In `gallery/mouse.mjs` mantieni le eccezioni per le prime SGI e Sun prima della regola generale di marca.

- [Apple precedenti al Mac](APPLE-CLASSICI.md) · Apple-1 senza involucro, tastiera ASCII nella postazione. Apple II con POWER in rilievo, II Plus con POWER a filo.

- [Osborne](OSBORNE.md) · 1 e 1A raggruppati. Executive e Vixen autonomi, 80 colonne ambra.

- [Jupiter ACE, Dragon 64 e Oric Telestrat](OTTO-BIT.md) · Il Dragon si avvia in modalità 32. Per il Telestrat conservare il disco esterno.

- **IBM PS/2** · Per il Model 60 conserva i 318 mm inclusi gli stabilizzatori nel frontale e i 165 mm del solo cabinet nella tabella delle tastiere. Sul 70 la spia è sotto la fessura del lettore. [Fonti](SERIE.md#ibm--personal-system2).
- **Olivetti M28, M240 e Quaderno** · Due CRT distinti. La postazione M28 usa una composizione dedicata. Conserva gli attributi `data-projection` della ANK 2886 per proiettare profili e tasti insieme alle scritte. Il dettaglio resta in pianta. Il cavo proviene dal gruppo SVG `spirale` del computer. La sigla M28 compare solo sul frontale. Sul Quaderno mantieni il display di servizio presso la cerniera e i 94 tasti. Il dettaglio Pannello superiore mostra il registratore a computer chiuso. [Fonti](SERIE.md#olivetti--dieci-configurazioni).
- **Olivetti M20** · Mantieni la stessa proiezione della base con e senza video. Il compositore sovrappone il monitor al coperchio usando le coordinate della macchina completa. Il dettaglio Frontale isola lettori e piano inclinato. Il dettaglio Tastiera resta in pianta. [Fonti](SERIE.md#olivetti--dieci-configurazioni).
- **Olivetti M15 e M15 Plus** · Due schede con tastiera estraibile montata. Conserva le spie di accesso separate dai simboli stampati e la legenda delle funzioni come inserto. I due esemplari hanno entrambi due floppy. La leva sotto VOLUME comanda l’altoparlante sull’M15 e la retroilluminazione sul Plus. Vedi [fonti e scelte grafiche](SERIE.md#olivetti--dieci-configurazioni).
- **Sharp MZ-80B e MZ-2500** · [Fonti](SERIE.md#sharp--mz-x1-e-x68000). L’80B usa 92 tasti e lo schermo integrato. Per il 2521 la postazione riusa la tastiera giapponese inclinata da 98 tasti. Le matrici dei tasti conservano la larghezza locale in `data-width` per verificare il punto di fuga. I due lettori e il registratore restano inattivi nella scena di avvio.
- **Sharp MZ** · Per il disegno intero usa una vista frontale rialzata, simmetrica rispetto al centro della base. Mostra il dislivello del registratore. Conserva il dettaglio della tastiera in pianta. Vedi [fonti e varianti](SERIE.md#sharp--mz-x1-e-x68000).
- **Sharp X** · Con il monitor il compositore legge il sottoelemento SVG `tastiera-inclinata` del disegno completo. Usa gli stessi tasti nel dettaglio in pianta. Sulle torri conserva `data-mouse-port` alle coordinate della presa per ogni composizione. Il cavo passa davanti alla scocca.
- **Primi PET** · [Varianti e fonti](PET.md). Monitor da 9″, profili simmetrici, dettaglio della tastiera in pianta. Il registratore e i tasti condividono la prospettiva del piano.

- **CBM-II** · B128-80 e 610 a 80 colonne con monitor esterno, 710 e 720 con matrice 8 × 16 e CRT verde integrato. Per le due versioni americane ad alto profilo e il caso del 620 vedi [PET.md](PET.md). [Studi 500 e fonti](AMSTRAD-CBM.md).
- **PET e CBM** · Il 4032 da 12″ ha tastiera grafica, 8032 e 8096 business. I tre monoblocchi condividono il punto di fuga del piano tasti. Conservare tastiere in pianta nei dettagli. [Fonti](AMSTRAD-CBM.md).
- **Amstrad** · CPC britannici con tastiera QWERTY. CTM 640 per il 464, CTM 644 per 664 e 6128. Vedi [fonti e scelte grafiche](AMSTRAD-CBM.md).

- **Radio Shack e Tandy** · [Fonti](RADIOSHACK.md). Model I espanso, gruppi Model III e 4, 4P e 4D. Famiglia Color Computer fino al 3 con CM-8, TDP-100 e MC-10. Tenere separati i Colour Computer 2 con scocca lunga e i Color Computer 2 USA compatti. [Famiglie da valutare](RADIOSHACK-ROADMAP.md). Il marcatore trs-raster serve i CRT integrati anche nei dettagli. La vista del Model I espanso monta il Video Display sopra l’interfaccia.

- **NeXT** · [Fonti e configurazioni](NEXT.md). Quattro configurazioni del cubo, compresa NeXTdimension con due monitor, e quattro NeXTstation, tutti con fianco. Sound Box nelle due configurazioni Color. Composizioni in home-compose.mjs, scene in next-desktop.mjs, marchio in next-logo.mjs. Il cablaggio del mouse si innesta sulla tastiera.

- **Thomson** · [Fonti e scelte grafiche](THOMSON.md). 14 disegni, 10 schede. Le penne ottiche sono dettagli lightpen e sono indicizzate in Controller, anche quando il computer ha un mouse. Le misure dei due mouse TO9 sono stimate. Tenere separati gli ID TO7 e TO770. I menu sono in home-desktop.mjs.
- **Mostra fianco** · Il dettaglio `_fianco.svg` abilita la composizione a destra. Verifica `?side=1&power=1&mouse=0#iMac_G3_Flower_Power`, i quattro stati per ogni fianco e i download. Il generatore `gallery/side.mjs` isola gli identificatori. I pacchetti compressi sono prodotti da `gallery/update.mjs`.
- **Mostra mouse** · Il comando è indipendente da Accendi e Mostra monitor. `node gallery/update.mjs` genera i pacchetti compressi `gallery/bare/` per browser e consultazione offline. Verifica anche `?mouse=0&monitor=1&power=1#Macintosh_Centris_660AV` e i download ricavati dalla tavola senza mouse.
- **Mouse** · 410 configurazioni con mouse esterno e 381 dettagli, alcuni condivisi. Vedi [MOUSE.md](MOUSE.md) e `gallery/mouse.mjs`. Nel gruppo SVG `mouse`, `data-keyboard` registra l’angolo inferiore destro di tastiera o computer integrato e `data-frame` la larghezza e il viewBox precedenti. Per una nuova macchina usa `withMouse(svg,id,right,bottom)` sulla tavola originale. Per aggiornare le esistenti usa `node gallery/update.mjs --mice`, rigenera anche monitor, accensioni e anteprime interessati, poi aggiorna di nuovo l’inventario. I frontali separati Atari mantengono la scala dell’unità anche con il mouse a lato.
- **Tastiere** · Mantieni allineati il disegno completo, il dettaglio anche se condiviso e [le proporzioni](TASTIERE.md). Controlla i bordi dei cursori e le legende secondarie nello zoom. Il CD32 ha solo il gamepad. La postazione CD32 usa il riquadro completo della proiezione, centrato sull’asse della scocca a x = 500. Le coordinate negative comprendono anche il cavo. Rigenera entrambe le viste con `node gallery/render-retro.mjs` e aggiorna l’inventario. Per 128D e 128DCR applica lo stesso fattore di scala a tastiera e frontale nella vista monitor. Conserva la striscia rimovibile del TI-99/4A, le funzioni specifiche del 2068 e la variante artistica 128K nei colori del 48K. Rigenera anche le viste con monitor e accese interessate e i relativi WebP.
- **Schermate accese** · In `gallery/`, `screen-type.mjs` contiene le matrici dei caratteri a passo fisso e `mac-type.mjs` i caratteri proporzionali. Conserva la griglia logica di ogni scena e adatta i pixel al display solo in composizione. Dopo modifiche ai caratteri comuni rigenera con `node gallery/render-home.mjs`, `node gallery/render-retro.mjs` e `node gallery/render-power.mjs` con Sharp disponibile. Verifica sia la scena isolata sia l’esportazione sul monitor. `gallery/check.mjs` controlla anche le dimensioni interne e la descrizione della modalità video.
- **Monitor e TV** · 83 master SVG in `gallery/monitors/` per 282 abbinamenti. Riusa i marchi a tracciati dei disegni hardware. Non usare `pixel.mjs` per etichette, numeri o serigrafie della scocca. Controlla foto frontali, standard video e ingressi. I 29 schermi del gruppo home includono il Tandy CM-8, il Prodest da 12″, il CM 8500 per VG-8020, il Vision QL e l’AppleColor Composite Monitor IIc per il Plus. Oric-1 e Atmos sono mostrati con un TV PAL. Amiga 1000 USA usa il 1080 e Amiga 500 prima serie il 1081 per la scena PAL.
- **Commodore 1701 e 1901** · I due master SVG adottano il marchio a tracciati della targhetta del C64. Mantieni i glifi a pixel sullo schermo. Su entrambi la spia rettangolare verde usa l’ID `lamp`. Il 1701 serve sei VIC-20, il 1901 i tre C128.
- **Copertura completa** · Accendi per tutti i 1548 disegni, Mostra monitor per gli 888 con monitor esterno. I 70 profili home originali includono SX-64 e tre Educator con display integrato. Gli abbinamenti illustrativi sono indicati in gallery/home-systems.mjs. Il guscio DK’Tronics ospita uno Spectrum 48K.
- **Cambridge Z88** · La vista completa è in prospettiva simmetrica. Per la pianta dei tasti confronta il dettaglio tastiera. Mantieni i 34 comandi stampati separati dalla matrice LCD. La scena di PipeDream è in gallery/z88-desktop.mjs, i caratteri del testo e del menu in gallery/screen-type.mjs.
- **Sorgenti home computer** · Per questa serie usa `gallery/home-systems.mjs`, i master SVG in `gallery/monitors/`, `home-compose.mjs`, `home-desktop.mjs` e `home-power.mjs`. Da radice esegui `node gallery/render-home.mjs` con Sharp disponibile, poi `node gallery/update.mjs` e `node gallery/check.mjs`. Usa `--all` con render-home per forzare l’esportazione. Verifica gli indicatori anche nei dettagli e mantieni spenti i lettori inattivi.
- **Aggiornamento Amiga e Atari** · Mostra monitor e Accendi coprono anche 20 disegni della famiglia Amiga (compresi CDTV e CD32) e 24 Atari a 16 e 32 bit. Sono 39 composizioni con CRT e 5 LCD. I 9 Atari a 8 bit restano invariati. In totale 61 viste con monitor e 92 computer accendibili. Il catalogo resta a 108 schede, 162 disegni e 1059 dettagli.
- **Atari Mega STE** · Conserva la pianta da 2600 × 1523 unità, il frontale separato da 2600 e la spirale sinistra. Il compositore riprende dalla pianta il gruppo `cavo` fino al commento `fine cavo`. Il CRT appoggia sulla superficie superiore visibile in prospettiva.
- **Sorgenti Amiga e Atari** · I profili per disegno sono in `gallery/retro-systems.mjs`, gli undici CRT in `gallery/monitors/`, le composizioni in `retro-compose.mjs`, le scene in `retro-desktop.mjs` e spie e dettagli in `retro-power.mjs`. Dopo modifiche esegui `node gallery/render-retro.mjs` con Sharp, quindi `node gallery/update.mjs` e `node gallery/check.mjs`. Per rigenerare tutti i raster Amiga e Atari usa `--all` su render-retro. Le STacy condividono il dettaglio spento e hanno un LCD acceso per variante. I Mega ST, Mega STE e TT030 includono il frontale nei file accesi. Mostralo separatamente solo nella vista originale spenta.
- **Plastiche Apple** · Usa il 512Ke platino come campione per i primi Macintosh, entrambi i Plus, i quattro Lisa, i ProFile e il Macintosh XL. Mantieni i nomi storici delle serie. Confronta la scocca, i tasti, i cavi e il mouse nella vista completa e nei dettagli, incluso il fianco. La tinta dei mouse si imposta in `gallery/mouse.mjs`.
- **Accendi sui Macintosh** · 307 disegni Macintosh, di cui 92 all-in-one, 160 modulari e 55 portatili. La preferenza `retro.power` è indipendente da `retro.monitor`. Prova `?power=1&monitor=1#Macintosh_II` e `?power=1#Macintosh_128K/unita`. I dettagli con schermo o spie seguono Accendi. Per Performa 460, 466, 467, 475 e 476, LC III+, LC 475 e Quadra 605 lo chassis senza monitor resta identico.
- **Sorgenti** · Per ciascun nuovo Macintosh aggiungi versione, risoluzione e scena in `gallery/systems.mjs`, verifica area visibile e lenti in `gallery/power.mjs`. Disegni e glifi interni sono in `gallery/desktop.mjs` e `gallery/pixel.mjs`. Dopo modifiche ai disegni di base o ai monitor, rigenera prima le viste con monitor, quindi esegui `node gallery/render-power.mjs` con Sharp disponibile (anche tramite NODE_PATH), `node gallery/update.mjs` e `node gallery/check.mjs`. L’opzione `--all` di render-power rigenera anche i raster invariati. Includi le sottocartelle `Accesi` di SVG e gallery/thumbs.
- **Mostra monitor** · 160 viste alternative dei Macintosh modulari, desktop con monitor sopra e torri con monitor a sinistra. Il selettore generale e quello nel visualizzatore condividono la preferenza `retro.monitor`, disattivata all’inizio. Verificare anche `?monitor=1#Macintosh_II`. Mostra monitor non interviene sui dettagli o sugli all-in-one.
- **Manutenzione** · I monitor Apple sono in `gallery/monitors/`. Aggiungi i nuovi abbinamenti a `gallery/monitors.json`, controlla i criteri di copertura in `gallery/check.mjs` e la disposizione in `gallery/monitors.mjs`. Il compositore riusa i dettagli frontale o unita e tastiera. Con ImageMagick esegui `node gallery/update.mjs --monitors` per ricostruire SVG e anteprime nelle sottocartelle `Monitor` dei rispettivi percorsi. Per questa pubblicazione le rasterizzazioni sono state prodotte con Sharp a 108 dpi e WebP entro 960 × 780, qualità 91. Esegui `node gallery/update.mjs` dopo ogni modifica ai file generati. Il controllo confronta anche le composizioni con le sorgenti.
- **Pulsanti dei portatili Apple** · Il 17″ ha il pulsante nella porzione interna della griglia destra, il 15″ al centro della griglia. Sul Titanium sta sopra i fori e sul 12″ a destra della cerniera. Confronta le [foto del 17″](https://macdat.net/images/laptops/apple/powerbook_g4_17inch_dlsd/keyboard.jpg) e del [Titanium](https://macdat.net/images/laptops/apple/powerbook_g4_titanium/keyboard.jpg). Diametri e distanze sono stime fotografiche. Per i sette PowerBook G3 e G4 con pulsante separato verifica anche il dettaglio Comandi. Sul 2400c il tasto è sulla tastiera. Negli iBook mantieni allineati Comandi e tavola completa.
- **Portatili Apple** · Vista aperta, LCD di fronte e tastiera dall’alto. Usa gli ID Macintosh_Portable_, PowerBook_ o iBook_. Per ogni profilo LCD in `gallery/systems.mjs` conserva la larghezza locale del vetro, tecnologia, livelli, tonalità e tipo di puntatore. Il gruppo del vetro parte da (0,0). Rigenera con render-power.mjs e controlla sia la tavola sia il dettaglio schermo, tastiera e controller.
- **Power Macintosh** · Le periferiche USB dei Power Macintosh iniziano con il G3 Blue & White. Controlla la M2452, la M7803 e la A1048 in modalità tastiera e i mouse USB in Controller. Per iMac G4, eMac, iBook G4, iMac G5 e Mac mini consulta anche `gallery/finder.mjs` per Aqua, Panther e Tiger. Le cinque scene di Jaguar per desktop e portatili sono in `gallery/aqua.mjs`, indicizzate per risoluzione. Il Cube ha anche il dettaglio del pannello superiore.
- **Esportazione** · Dopo il commit 088ab5c i PNG sono generati nel visualizzatore da `gallery/app.js`. Mantieni SVG e WebP e non reintrodurre la cartella PNG. Le quattro dimensioni sono 1024, 2048, 4096 e 8192 px sul lato lungo. Per l’esportazione da file locali seleziona la cartella SVG quando richiesto. Verifica che il PNG rispetti trasparenza, monitor, accensione e mouse.
- **Olivetti Prodest PC 128** · Thomson MO6 italiano. Conservare la scheda separata dal PC 128 S derivato dal BBC Master Compact. Scocca da 362 × 315 mm, 69 tasti inclusi i cinque doppi, sei comandi del nastro. Nella [foto di riferimento](https://www.vecchicomputer.com/2022/03/olivetti-prodest-pc-128-1986/) il menu SIMIV appare su un TV Soundcolor. Abbinamento illustrativo. La parte inferiore del TV, coperta dalla macchina, è stimata. Colori e glifi del menu ricostruiti a 320 × 200. Al menu iniziale la spia di alimentazione è verde, con registratore fermo e Shift Lock disinserito.
- **Acorn** · Sei tappe pubblicate fino all’A7000+. Confrontare ogni frontale a grandezza leggibile con la foto della stessa variante e contare separatamente unità, sportelli, incavi, comandi e connettori. I test automatici non verificano la fedeltà visiva. Le scene ARM sono in gallery/acorn-desktop.mjs. Per configurazioni e fonti vedi [ACORN.md](ACORN.md). Conservare il collegamento BBC_Micro del Model B.
- **Apple** · Lisa, Lisa 2, 2/5, 2/10, Macintosh XL, 170 JLPGA, Duo Dock e Duo Dock II. I 256 fianchi e i 55 pannelli superiori Apple sono descritti in [APPLE-ROADMAP.md](APPLE-ROADMAP.md). Profili in systems.mjs, scene in lisa.mjs. Conservare il rapporto fisico dei pixel e la distinzione tra ProFile esterno e Widget interno.
- **Controllo eseguito** · 860 schede raggruppate, 1548 disegni completi, 7661 dettagli, 4773 anteprime WebP incluse le viste alternative. Ricalcola i totali con `node gallery/check.mjs`.
- **Prossima attività** · Attendere indicazioni dopo Amstrad e Commodore PET/CBM. Le attività Apple rimaste sono in [APPLE-ROADMAP.md](APPLE-ROADMAP.md). Il limite provvisorio per i Mac è PowerPC incluso. Escludere per ora i Mac Intel.
- **Serie LC** · La targhetta del modello a 33 MHz riporta LC III senza il segno più. In galleria cerca LC III+ o LC III Plus. Conserva gli ID `Macintosh_LC_IIIPlus` e `Macintosh_LC_originale` per evitare sovrapposizioni fra i dettagli degli LC. I frontali dei Macintosh modulari sono già inclusi nella vista completa, quindi non aggiungerli in `separateFronts`.
- **iMac G3** · La galleria distingue cassetto e fessura. Le viste laterali mostrano le finiture. Usa la proprietà width del profilo anche per i CRT integrati di questa serie.
- **Altri filoni** · Ultimi Commodore trattati SX-64 e famiglia Educator 64 / PET 64 / 4064. L’utente ha escluso i cloni dalla ricerca su Sinclair.
- **Ambiente** · Il checkout completo su questo Mac è nella cartella GitHub indicata sopra. La cartella della conversazione contiene prove e generatori temporanei. Non dipendere dalla loro presenza. Lascia fuori dal commit i file `.DS_Store` e le modifiche estranee.

### Come riprendere

Quando arriva «Adesso il …» con le foto, l’obiettivo è la **scheda pubblicata**, completa di disegno vettoriale, dettagli e anteprima. Salvo diverse indicazioni dell’utente, esegui l’intero ciclo dopo le verifiche. Per una domanda o un’analisi senza richiesta di modifica, rispondi alla domanda. Chiedi chiarimenti solo se rimane una scelta sostanziale che le fonti e il progetto non risolvono.

1. Controlla il repository, le punte di `main` e `gh-pages` e le eventuali modifiche locali. Con il connettore GitHub leggi prima `branches`, il commit di `main` e il suo albero ricorsivo. Cerca eventuali istruzioni aggiornate.
2. Leggi [models.js](gallery/models.js), [update.mjs](gallery/update.mjs) e il modello più affine. Consulta [app.js](gallery/app.js), [style.css](gallery/style.css) e [index.html](index.html) per il comportamento dell’interfaccia. Verifica quali file sono davvero disponibili.
3. Scegli il percorso [checkout completo](#checkout-completo) oppure [connettore GitHub e copia parziale](#connettore-github-e-copia-parziale). La cartella di lavoro di una chat può contenere solo alcuni SVG. I generatori temporanei, le foto, i test locali e le funzioni della chat precedente possono mancare. Gli SVG nel repository sono la base riutilizzabile.

## Come ricostruire il computer

- **Vista dall’alto.** Disegna il computer intero, centrato, con margini stretti, fondo trasparente e nessun elemento della scena fotografica. Usa la foto più frontale per geometria e passo dei tasti. Dalle viste oblique ricava rilievi, smussi e scritte sui frontali. Correggi la prospettiva. Confronta più esemplari per escludere ingiallimento, riflessi, difetti, tasti mancanti e modifiche del proprietario.
- **Fedeltà.** Conta file, tasti, spazi, alette e spie. Trascrivi posizione, maiuscole, doppie funzioni, simboli, colori, loghi e suffissi. Identifica la tastiera nazionale di riferimento. Se scocche simili suggeriscono di riusare un disegno, controlla prima incavi, cursori e serigrafie. Per esempio, confronta [C64](SVG/Commodore_64.svg) e [C16](SVG/Commodore_16.svg).
- **Vettori autonomi.** Usa forme, tracciati, gradienti, ombre discrete e grana leggera. Raggruppa i componenti con ID univoci. Converti le scritte in tracciati o usa glifi vettoriali interni con `defs` e `use`. Includi `viewBox`, dimensioni coerenti, `title` e `desc` in italiano. Evita font esterni, riferimenti locali e foto incorporate. Un dettaglio deve aprirsi da solo, con tutte le definizioni necessarie e senza tagli.
- **Scala.** Se c’è una foto comparativa, usa misure documentate o stima i rapporti correggendo la prospettiva. Esplicita le stime. Nella [vista del 116 con il Plus/4](SVG/More/Commodore_116_confronto.svg) il 116 ha circa l’80% della larghezza e il 90% della profondità. Il confronto incorpora entrambi gli SVG, con prefissi distinti per ID e riferimenti. Aggiornalo se cambia uno dei due disegni. Le anteprime della griglia si adattano allo spazio disponibile.
- **Schermo e tastiera nello stesso blocco rigido.** Usa la [prospettiva del Model III](https://zurillion.github.io/RetroAssets/?power=1#TRS-80_M3_Dual) per il Model III, il 4 e il 4D. Per [Educator 64, PET 64 e CBM 4064](https://zurillion.github.io/RetroAssets/#Commodore_Educator_64_varianti) conserva il gradino sotto il tubo, la fascia identificativa e il promemoria inclinato. Centra la vista sulla scocca, usa un punto di fuga sull’asse per il piano tasti e mantieni il dettaglio tastiera ortogonale. Il controllo della galleria confronta i profili dei due lati, incluse le curve. La posizione dei comandi segue la macchina reale.
- **Computer con tastiera separata.** Mostra chassis e tastiera collegati, nella stessa scala. Mantieni la vista ortogonale dall’alto. Se il frontale è utile, disegnalo a parte alla larghezza dello chassis. Controlla se l’SVG completo lo include già. In [app.js](gallery/app.js) `separateFronts` aggiunge il frontale solo a Mega ST, Mega STE e TT030. Evita il doppione su Amiga e CDTV. Sullo Spectrum +3 conserva lo scalino fra drive e piano inclinato dei tasti.
- **Dettagli già corretti.** Sull’Amiga 1000 la tastiera entra fra i due supporti laterali. Sul 2000 e affini mantieni la tastiera nella tinta del metallo e il frontale in plastica di una tonalità diversa. Per gli Atari con layout nazionale la preferenza è USA. Sulle tastiere XE mantieni i simboli ATASCII sui bordi dei tasti, scorciati secondo il punto di vista.
- **Fonti.** Per varianti o date dubbie consulta manuali, pubblicità e riviste dell’epoca, archivi o musei. In [README.md](README.md) aggiorna la tabella cronologica con link e motivazione delle eccezioni. Il riferimento è il debutto commerciale nel mercato d’origine. Distingui presentazione, prime consegne e data stimata. Per C16, C116 e Plus/4 è documentata la scelta del CES di giugno 1984. Evita di inventare il mese.

## File e metadati

Usa un identificatore stabile e sicuro per gli URL, rispettando esattamente maiuscole e minuscole. Conserva i vecchi ID e i link già condivisi.

| Percorso | Contenuto |
|---|---|
| `SVG/<id>.svg` | Computer completo in vettoriale |
| `SVG/More/<id>_<parte>.svg` | Dettagli adatti al modello, per esempio `tastiera`, `logo`, `targhetta`, `cursori`, `pannello` o `tastierino` |
| `gallery/models.js` | Anagrafica, date, gruppi, copertine e nomi dei dettagli |
| `gallery/additions.json` | Registro di ingresso dei disegni completi, dalla pubblicazione più recente |
| `gallery/thumbs/<id>.webp` | Anteprima generata dallo SVG |
| `gallery/inventory.js` | Elenco generato, anteprime disponibili e versioni dei file |
| `index.html` | Riferimenti versionati agli script e al CSS |

In `models` segui lo schema `[id, marchio, nome, colore, variante, modelloBase, alias, tastiera]`. Usa stringhe vuote nei campi facoltativi intermedi. Il colore è l’accento della scheda. In `releases` inserisci la data documentata `AAAA-MM`. Una variante eredita la data di base se manca una voce specifica. Per un debutto diverso usa l’ID completo in `releases`. Se è noto solo l’anno, documenta la scelta nel README e includi gli ID interessati in `yearOnly` di [check.mjs](gallery/check.mjs). Usa `releasePeriods` per eventuali diciture di periodo. Mantieni i filtri per anno e marchio, gli alias di ricerca, l’ordine di aggiunta e l’ordinamento iniziale per data crescente.

Per una famiglia usa `groups` con `variants` nell’ordine desiderato, `cover` uguale al suffisso scelto e, se serve, `pageId` distinto dall’ID del modello. Ogni riga di `variants` segue lo schema `[suffisso, nomeVariante, colore, descrizione, tastiera]`. Dopo la tastiera puoi aggiungere gli alias per la ricerca. Con modelPrefix il nome del modello in vista separata include la sigla della variante. Per i Performa il campo modelloBase fornisce il prefisso comune a più gruppi e comparison può elencare i dettagli in ordine di preferenza. Ogni variante ha un disegno completo `<modelloBase o id>_<suffisso>` e anteprima. Il suffisso vuoto conserva il nome originario. Il catalogo cerca prima il dettaglio della variante, poi quello comune alla famiglia. Registra le parti in `partLabels`. Controlla le eccezioni TRS-80 in `catalogue()`. La chiave `confronto` oggi indica espressamente il Plus/4, quindi per altri abbinamenti usa una voce distinta o una dicitura specifica per modello.

| Scelta da preservare | Comportamento |
|---|---|
| [ZX Spectrum](https://zurillion.github.io/RetroAssets/#ZX_Spectrum) | Tre varianti visive. `Issue_1` ha tasti chiari, `48K` resta l’ID della copertina Issue 2 e successive con tasti scuri, `Portogallo` ha scocca nera da TS 1500 e targhetta argentata. Il 1984 è indicativo. Nessuna distinzione estetica per 16K e 48K. |
| [Spectrum +2](https://zurillion.github.io/RetroAssets/#ZX_Spectrum_Plus2_varianti) | +2 grigio e +2A/+2B neri. Spectrum+ e +3 hanno schede autonome. |
| [Timex Computer 2068](https://zurillion.github.io/RetroAssets/#Timex_Computer_2068) | Finiture argento e nera nello stesso gruppo. Il TC 2048 raffigura il PAL. Mantieni distinti Timex Computer e Timex Sinclair (TS 1000, 1500 e 2068). |
| [VIC-20](https://zurillion.github.io/RetroAssets/#Commodore_VIC-20) | Otto versioni, incluso il VIC-1001 giapponese. Il VIC-21 era un’offerta di Lechmere con cartuccia di espansione. Il vecchio link rimanda al VIC-20 a strisce. Copertina `Commodore_VIC-20_Strisce`, seconda della tavola. Mostra le targhette sotto le anteprime. |
| [Atari ST](https://zurillion.github.io/RetroAssets/#Atari_ST) | Dieci configurazioni. Per il 260ST mantieni la tastiera USA del 520ST. Copertina `Atari_ST_1040STF`. Distingui le due profondità della scocca e le sigle. |
| [ZX Spectrum 128K](https://zurillion.github.io/RetroAssets/#ZX_Spectrum_128K_varianti) | Originale con scritte bianche in copertina e reinterpretazione `Colori_48K`. Mantieni `comparison: null`. Nessuna tastiera aggiuntiva sotto le due anteprime. La tastiera giusta resta accessibile nei dettagli di ciascuna versione. |
| [Commodore 116](https://zurillion.github.io/RetroAssets/#Commodore_116) | Scheda autonoma con tastiera, targhetta, cursori e [confronto con il Plus/4](https://zurillion.github.io/RetroAssets/#Commodore_116/confronto). |

## Galleria e navigazione

- I cataloghi `?catalogo=tastiere` e `?catalogo=controller` derivano da `peripheralItems` in `gallery/models.js`. Una scheda per abbinamento, comprese le varianti con SVG condiviso. Le misure provengono dalle tabelle di `TASTIERE.md` e dai profili in `gallery/mouse.mjs`, inclusi nell’inventario con `node gallery/update.mjs`. Un nuovo dettaglio compare anche se mancano le misure.
- Per un controller usa il suffisso registrato in `controllerLabels`, ad esempio `_gamepad.svg`, `_lightpen.svg` o `_lightgun.svg`. Il filtro propone solo tipi presenti. Il gamepad del CD32 conserva il collegamento storico `#Amiga_CD32/comandi`. Verifica anche **Mostra computer**, filtri, ritorno dalla scheda e download.

- Con **Separa varianti** disattivato, ← e → scorrono le schede principali e si fermano sulla famiglia. ↑ entra nelle varianti, ← e → scorrono il gruppo e ↓ torna alla famiglia.
- Con il toggle attivo, ogni disegno occupa la propria posizione nella cronologia globale. Verifica che anno, marchio, ricerca e frecce seguano l’elenco filtrato anche in ordine inverso. La preferenza è salvata in `retro.split`. Un link diretto a una famiglia deve funzionare anche con la preferenza attiva.
- Prova griglia ed elenco su desktop e mobile. Lo slider delle anteprime condivide la preferenza tra galleria e famiglie. Mantieni la consultazione offline da `index.html`. La galleria usa l’inventario versionato locale.

## Generazione e controlli

### Checkout completo

Dalla radice, con Node.js e ImageMagick, dopo aver aggiornato le composizioni e le viste accese interessate.

```sh
node gallery/update.mjs --thumbs
git status --short
git diff --stat
```

Il comando con `--thumbs` rigenera tutte le anteprime. Verifica eventuali differenze estranee dovute alla versione di ImageMagick. Se necessario ripristina solo gli output estranei prodotti da questa esecuzione e rigenera l’inventario. Se `magick` manca, puoi generare le sole anteprime interessate dallo SVG con `sharp` (entro 960 × 780, proporzioni conservate, WebP qualità 91). Poi esegui `node gallery/update.mjs`. Includi nel commit anche `gallery/additions.json`, `gallery/inventory.js` e `index.html` quando cambiano. Per i modelli senza WebP la griglia usa l’SVG. Evita che una vecchia anteprima resti associata a un disegno modificato.

**Ordine di aggiunta** usa [il registro](gallery/additions.json) inizializzato con i commit di prima aggiunta degli SVG completi. Ogni riga raggruppa gli ID di una pubblicazione. A parità di commit storico si conserva l’ordine della raccolta. `update.mjs` antepone automaticamente gli ID nuovi e lascia fermi quelli già registrati. Conserva il registro fra le generazioni. La famiglia segue la variante aggiunta più recentemente e l’ordine interno della pagina resta quello di `groups`.

### Connettore GitHub e copia parziale

**Non eseguire il generatore sull’albero incompleto.** Potresti eliminare dal catalogo i modelli assenti dalla copia locale. Se possibile materializza il checkout completo. Altrimenti riproduci [update.mjs](gallery/update.mjs) per l’intero albero remoto più le modifiche previste.

1. Leggi `git/trees/<tree_sha>?recursive=1` sul commit selezionato. Controlla che l’elenco sia completo. Se è troncato, leggi i sottoalberi. Recupera sullo stesso commit inventario, file della galleria e sorgenti necessari.
2. Per ogni SVG completo nuovo o aggiornato genera il WebP con `magick -background none -density 144 "SVG/$ID.svg" -resize '960x780>' -quality 91 -strip "gallery/thumbs/$ID.webp"`.
3. Ricostruisci `inventory` concatenando i file diretti di `SVG` e `SVG/More` in quest’ordine, ordinati per nome come in JavaScript. Anteponi a `gallery/additions.json` una riga con i soli nuovi ID completi, se presenti, e riporta il registro appiattito in `additionOrder` in `gallery/inventory.js`. In `previewIds` inserisci gli ID ordinati delle anteprime WebP che hanno un SVG completo.
4. Per `assetVersions` usa le prime 12 cifre esadecimali dello SHA-256 dei byte di ogni asset e WebP. Riusa la versione precedente solo per file invariati. Ricalcola anche i file modificati che conservano lo stesso nome. Versiona in `index.html` i quattro riferimenti a `inventory.js`, `models.js`, `app.js` e `style.css` con lo stesso criterio. Gli SHA dei blob Git sono identificatori distinti.
5. Confronta vecchio e nuovo inventario. Verifica che le sole aggiunte, rimozioni e variazioni di versione siano quelle previste.

### Controllo automatico sul checkout completo

Prima di ogni commit e di ogni push esegui dalla radice:

```sh
node gallery/check.mjs
```

Il comando funziona offline con Node.js, senza dipendenze aggiuntive. Legge i file senza modificarli. Verifica inventario, versioni, riferimenti in `index.html`, identificatori, copertine, abbinamenti tra varianti e dettagli e percorsi SVG del catalogo. Cerca anche ID duplicati e riferimenti interni mancanti negli SVG.

Se termina con codice diverso da zero, correggi gli errori e ripeti il controllo prima di procedere. Per versioni o inventario obsoleti esegui `node gallery/update.mjs` dopo aver verificato i file. Un WebP assente con ripiego su SVG genera un avviso. Verifica che il ripiego sia voluto. Mantieni le prove visive e dei download nel browser quando modifichi disegni o interfaccia.

### Prova rapida del catalogo

Il controllo seguente usa solo Node.js e i due file della galleria. Funziona anche con una copia parziale. Cambia l’argomento per controllare una scheda o una singola variante.

```sh
node - Commodore_116 <<'NODE'
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const ctx = vm.createContext({})
for (const name of ['inventory', 'models']) {
  vm.runInContext(fs.readFileSync('gallery/' + name + '.js', 'utf8'), ctx)
}
const {list, versions, previews} = vm.runInContext(
  '({list: catalogue(inventory), versions: assetVersions, previews: previewIds})', ctx)
const all = list.flatMap(m => m.variants || [m])
const item = all.find(m => m.id === process.argv[2])
assert(item, 'Scheda assente')
assert.equal(new Set(all.map(m => m.id)).size, all.length)
for (const view of item.views) {
  assert(versions[view.path], view.path)
  console.log('#' + item.id + (view.key ? '/' + view.key : ''), view.path)
}
if (previews.includes(item.id)) assert(versions['gallery/thumbs/' + item.id + '.webp'])
else console.warn('Verificare il caricamento SVG senza anteprima WebP')
console.log(list.length, 'schede,', all.length, 'disegni,', item.dateLabel)
NODE
```

Prima del commit verifica anche i punti seguenti.

- Renderizza completo e particolari. Guarda il risultato sia ingrandito sia in formato anteprima. Confronta con le foto, controlla i bordi, gli allineamenti, le scritte più piccole e i simboli. Controlla trasparenza, ID univoci e tutti i riferimenti interni degli SVG.
- Prova la ricerca per nome e alias, marchio, anno, navigazione tramite hash, zoom, trascinamento e ritorno al 100%. Prova ogni voce del menu e i download. PNG e SVG seguono la vista selezionata. Prova anche i dettagli, le tavole senza mouse e il frontale separato di Atari Mega STE. Controlla ogni variante e il ritorno alla galleria filtrata.
- Esegui i test disponibili e, quando possibile, apri la galleria in un browser. Distingui i controlli automatizzati dalle prove visive. Verifica il diff e includi solo i file voluti, senza foto di lavoro, credenziali, bozze o copie temporanee.

## Pubblicazione su GitHub e GitHub Pages

Al momento del passaggio, GitHub Pages pubblica dalla radice di `gh-pages`. La pubblicazione è avviata dall’aggiornamento del ramo. Nel repository non è presente un workflow personalizzato che copi automaticamente `main` su `gh-pages`. Conserva `.nojekyll`. Se cambia la configurazione, segui la sorgente effettiva.

**Con Git.** Su un checkout sincronizzato prepara esplicitamente i file del lavoro, controlla `git diff --cached` e crea un commit descrittivo in italiano. Prima del push verifica che `HEAD` contenga entrambi i rami remoti e che non includa altri commit locali indesiderati. Su un remoto che supporta il push atomico puoi usare questo blocco dopo il commit.

```sh
git fetch origin main gh-pages &&
git merge-base --is-ancestor origin/main HEAD &&
git merge-base --is-ancestor origin/gh-pages HEAD &&
node gallery/check.mjs &&
git push --atomic origin HEAD:refs/heads/main HEAD:refs/heads/gh-pages
```

**Con il connettore GitHub.** Usa `repository_full_name = zurillion/RetroAssets`. Le operazioni seguenti corrispondono al percorso usato per il Commodore 116.

1. Rileggi `branches` e `commits/<sha_main>`. Prendi `commit.tree.sha` come `base_tree_sha`. Se `main` è cambiato dal momento della lettura, integra le novità e ripeti i controlli interessati.
2. Con `create_blob` invia i byte di ogni file modificato in Base64, `encoding: "base64"`. Controlla che lo SHA restituito corrisponda a `git hash-object <file>`. In caso di limiti sulla lettura locale, leggi a blocchi multipli di tre byte e ricomponi il Base64 prima di creare il singolo blob.
3. Chiama `create_tree` con l’albero di base e le sole voci cambiate in `tree_elements`. Per file ordinari usa `{path, mode: "100644", type: "blob", sha}`. Confronta ricorsivamente il nuovo albero con quello di partenza. Ogni altro percorso e SHA deve restare intatto.
4. Chiama `create_commit` con `tree_sha` dell’albero nuovo, `parent_sha` del commit di partenza di `main` e `message`. Usa `update_ref` prima su `main`, poi su `gh-pages`, con lo stesso nuovo `sha`, `expected_sha` specifico per ciascun ramo e `force: false`.

Se una scrittura viene respinta, rileggi le punte e preserva i commit concorrenti. Se solo `main` risulta già aggiornato, verifica l’ascendenza e completa il fast-forward di `gh-pages` senza duplicare il commit. Non forzare i rami.

### Verifica e risposta

1. Conferma gli SHA remoti dopo il push. Cerca in `actions/runs` l’esecuzione **pages build and deployment** con `head_branch = gh-pages` e `head_sha` del commit appena pubblicato. Segui `actions/runs/<id>` fino a `status = completed` e `conclusion = success`. Una vecchia esecuzione riuscita non conferma il nuovo rilascio.
2. Quando raggiungibile, prova il collegamento pubblico alla scheda e a un dettaglio. Se il rilascio fallisce, consulta i job, correggi il problema e ricontrolla. Se rimane un blocco, precisa cosa risulta salvato e cosa rimane da verificare.
3. Rispondi in italiano con il link diretto, l’anteprima e i dettagli utili. Segnala le stime e le scelte interpretative. Per evitare cache obsolete inserisci la versione **prima** del frammento, come in `https://zurillion.github.io/RetroAssets/?v=<sha-breve>#<id>/<parte>`. Per il modello completo ometti `/<parte>`. L’anteprima si trova in `gallery/thumbs/<id>.webp`.
