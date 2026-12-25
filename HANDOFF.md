# RetroAssets · Passaggio di consegne

[Repository](https://github.com/zurillion/RetroAssets) · [Galleria](https://zurillion.github.io/RetroAssets/) · [Istruzioni del progetto](AGENTS.md) · [Modelli e fonti](README.md) · [Pubblicazioni](https://github.com/zurillion/RetroAssets/actions)

## Ripartire in una nuova chat

> Continua RetroAssets in italiano. Leggi `AGENTS.md` e `HANDOFF.md` sul ramo `main` di `zurillion/RetroAssets`. Riparti dai file attuali. Per il prossimo computer segui le foto che ti invio, aggiorna la galleria, verifica il risultato e pubblicalo su GitHub e GitHub Pages come indicato nel progetto.

Quando arriva «Adesso il …» con le foto, l’obiettivo è la **scheda pubblicata**, completa di disegno vettoriale, PNG, dettagli e anteprima. Salvo diverse indicazioni dell’utente, esegui l’intero ciclo dopo le verifiche. Per una domanda o un’analisi senza richiesta di modifica, rispondi alla domanda. Chiedi chiarimenti solo se rimane una scelta sostanziale che le fonti e il progetto non risolvono.

1. Controlla il repository, le punte di `main` e `gh-pages` e le eventuali modifiche locali. Con il connettore GitHub leggi prima `branches`, il commit di `main` e il suo albero ricorsivo. Cerca eventuali istruzioni aggiornate.
2. Leggi [models.js](gallery/models.js), [update.mjs](gallery/update.mjs) e il modello più affine. Consulta [app.js](gallery/app.js), [style.css](gallery/style.css) e [index.html](index.html) per il comportamento dell’interfaccia. Verifica quali file sono davvero disponibili.
3. Scegli il percorso [checkout completo](#checkout-completo) oppure [connettore GitHub e copia parziale](#connettore-github-e-copia-parziale). La cartella di lavoro di una chat può contenere solo alcuni SVG. I generatori temporanei, le foto, i test locali e le funzioni della chat precedente possono mancare. Gli SVG nel repository sono la base riutilizzabile.

**Punto di riferimento al 25 dicembre 2026** · [Commit del Commodore 116](https://github.com/zurillion/RetroAssets/commit/12bcaa5ece49da66b67c86eb8adb113a1ff0f6d8), pubblicato su entrambi i rami. Allora la raccolta contava 30 schede principali, 43 disegni completi contando le varianti, 43 PNG, 43 anteprime e 93 dettagli. Ricalcola i totali a ogni ripresa. Usa sempre il commit corrente come base.

## Come ricostruire il computer

- **Vista dall’alto.** Disegna il computer intero, centrato, con margini stretti, fondo trasparente e nessun elemento della scena fotografica. Usa la foto più frontale per geometria e passo dei tasti. Dalle viste oblique ricava rilievi, smussi e scritte sui frontali. Correggi la prospettiva. Confronta più esemplari per escludere ingiallimento, riflessi, difetti, tasti mancanti e modifiche del proprietario.
- **Fedeltà.** Conta file, tasti, spazi, alette e spie. Trascrivi posizione, maiuscole, doppie funzioni, simboli, colori, loghi e suffissi. Identifica la tastiera nazionale di riferimento. Se scocche simili suggeriscono di riusare un disegno, controlla prima incavi, cursori e serigrafie. Per esempio, confronta [C64](SVG/Commodore_64.svg) e [C16](SVG/Commodore_16.svg).
- **Vettori autonomi.** Usa forme, tracciati, gradienti, ombre discrete e grana leggera. Raggruppa i componenti con ID univoci. Converti le scritte in tracciati o usa glifi vettoriali interni con `defs` e `use`. Includi `viewBox`, dimensioni coerenti, `title` e `desc` in italiano. Evita font esterni, riferimenti locali e foto incorporate. Un dettaglio deve aprirsi da solo, con tutte le definizioni necessarie e senza tagli.
- **Scala.** Se c’è una foto comparativa, usa misure documentate o stima i rapporti correggendo la prospettiva. Esplicita le stime. Nella [vista del 116 con il Plus/4](SVG/More/Commodore_116_confronto.svg) il 116 ha circa l’80% della larghezza e il 90% della profondità. Il confronto incorpora entrambi gli SVG, con prefissi distinti per ID e riferimenti. Aggiornalo se cambia uno dei due disegni. Le anteprime della griglia si adattano allo spazio disponibile.
- **Fonti.** Per varianti o date dubbie consulta manuali, pubblicità e riviste dell’epoca, archivi o musei. In [README.md](README.md) aggiorna la tabella cronologica con link e motivazione delle eccezioni. Il riferimento è il debutto commerciale nel mercato d’origine. Distingui presentazione, prime consegne e data stimata. Per C16, C116 e Plus/4 è documentata la scelta del CES di giugno 1984. Evita di inventare il mese.

## File e metadati

Usa un identificatore stabile e sicuro per gli URL, rispettando esattamente maiuscole e minuscole. Conserva i vecchi ID e i link già condivisi.

| Percorso | Contenuto |
|---|---|
| `SVG/<id>.svg` | Computer completo in vettoriale |
| `PNG/<id>.png` | Esportazione ad alta risoluzione dello stesso SVG, trasparente |
| `SVG/More/<id>_<parte>.svg` | Dettagli adatti al modello, per esempio `tastiera`, `logo`, `targhetta`, `cursori`, `pannello` o `tastierino` |
| `gallery/models.js` | Anagrafica, date, gruppi, copertine, ordine e nomi dei dettagli |
| `gallery/thumbs/<id>.webp` | Anteprima generata dal PNG |
| `gallery/inventory.js` | Elenco generato, anteprime disponibili e versioni dei file |
| `index.html` | Riferimenti versionati agli script e al CSS |

In `models` aggiungi in fondo la riga `[id, marchio, nome, colore, variante, modelloBase, alias]`. Usa stringhe vuote nei campi facoltativi intermedi. Il colore è l’accento della scheda. In `releases` inserisci la data documentata `AAAA-MM`. Una variante può ereditare la data di base. Mantieni i filtri per anno e marchio, gli alias di ricerca, l’ordine di aggiunta e l’ordinamento iniziale per data crescente.

Per una famiglia usa `groups` con `variants` nell’ordine desiderato, `cover` uguale al suffisso scelto e, se serve, `pageId` distinto dall’ID del modello. Ogni variante ha un disegno completo `<id>_<suffisso>`, PNG e anteprima. Il suffisso vuoto conserva il nome originario. Il catalogo cerca prima il dettaglio della variante, poi quello comune alla famiglia. Registra le parti in `partLabels`. Controlla le eccezioni TRS-80 in `catalogue()`. La chiave `confronto` oggi indica espressamente il Plus/4, quindi per altri abbinamenti usa una voce distinta o una dicitura specifica per modello.

| Scelta da preservare | Comportamento |
|---|---|
| [VIC-20](https://zurillion.github.io/RetroAssets/#Commodore_VIC-20) | Nove versioni, inclusi il VIC-1001 giapponese e il VIC-21 Lechmere. Copertina `Commodore_VIC-20_Strisce`, seconda della tavola. Mostra le targhette sotto le anteprime. |
| [Atari ST](https://zurillion.github.io/RetroAssets/#Atari_ST) | Dieci configurazioni. Per il 260ST mantieni la tastiera USA del 520ST. Copertina `Atari_ST_1040STF`. Distingui le due profondità della scocca e le sigle. |
| [ZX Spectrum 128K](https://zurillion.github.io/RetroAssets/#ZX_Spectrum_128K_varianti) | Originale con scritte bianche in copertina e reinterpretazione `Colori_48K`. Mantieni `comparison: null`. Nessuna tastiera aggiuntiva sotto le due anteprime. La tastiera giusta resta accessibile nei dettagli di ciascuna versione. |
| [Commodore 116](https://zurillion.github.io/RetroAssets/#Commodore_116) | Scheda autonoma con tastiera, targhetta, cursori e [confronto con il Plus/4](https://zurillion.github.io/RetroAssets/#Commodore_116/confronto). |

Lo slider e i pulsanti per ridimensionare le anteprime funzionano sia nella griglia sia nelle pagine delle varianti. La preferenza è condivisa e persistente. Mantieni la consultazione offline da `index.html`. La ricerca di nuovi file su GitHub eseguita da `discover()` è facoltativa e non sostituisce l’inventario distribuito.

## Generazione e controlli

### Checkout completo

Dalla radice, con Node.js, ImageMagick e, per l’esempio PNG, il modulo `sharp` disponibile. Imposta `ID` sul file da elaborare. Ripeti l’esportazione per ogni variante modificata. La densità 180 produce un PNG a 2,5 volte le dimensioni nominali degli ultimi modelli. Preserva le dimensioni concordate per i modelli precedenti.

```sh
ID=Commodore_116
node - "$ID" <<'NODE'
const sharp = require('sharp')
const id = process.argv[2]
sharp('SVG/' + id + '.svg', { density: 180 })
  .png({ compressionLevel: 9 }).toFile('PNG/' + id + '.png')
  .then(console.log).catch(e => { console.error(e); process.exitCode = 1 })
NODE
node gallery/update.mjs --thumbs
git status --short
git diff --stat
```

Il comando con `--thumbs` rigenera tutte le anteprime. Verifica eventuali differenze estranee dovute alla versione di ImageMagick. Se necessario ripristina solo gli output estranei prodotti da questa esecuzione e rigenera l’inventario. Se `magick` manca, esegui `node gallery/update.mjs`. Per i modelli senza WebP la griglia usa l’SVG. Evita che una vecchia anteprima resti associata a un disegno modificato.

### Connettore GitHub e copia parziale

**Non eseguire il generatore sull’albero incompleto.** Potresti eliminare dal catalogo i modelli assenti dalla copia locale. Se possibile materializza il checkout completo. Altrimenti riproduci [update.mjs](gallery/update.mjs) per l’intero albero remoto più le modifiche previste.

1. Leggi `git/trees/<tree_sha>?recursive=1` sul commit selezionato. Controlla che l’elenco sia completo. Se è troncato, leggi i sottoalberi. Recupera sullo stesso commit inventario, file della galleria e sorgenti necessari.
2. Per ogni PNG nuovo o aggiornato genera il WebP con `magick "PNG/$ID.png" -resize '960x780>' -quality 91 -strip "gallery/thumbs/$ID.webp"`.
3. Ricostruisci `inventory` concatenando i file diretti di `SVG`, `SVG/More` e `PNG` in quest’ordine, ordinati per nome come in JavaScript. In `previewIds` inserisci gli ID ordinati delle anteprime WebP che hanno un SVG completo.
4. Per `assetVersions` usa le prime 12 cifre esadecimali dello SHA-256 dei byte di ogni asset e WebP. Riusa la versione precedente solo per file invariati. Ricalcola anche i file modificati che conservano lo stesso nome. Versiona in `index.html` i quattro riferimenti a `inventory.js`, `models.js`, `app.js` e `style.css` con lo stesso criterio. Gli SHA dei blob Git sono identificatori distinti.
5. Confronta vecchio e nuovo inventario. Verifica che le sole aggiunte, rimozioni e variazioni di versione siano quelle previste.

### Controllo automatico sul checkout completo

Prima di ogni commit e di ogni push esegui dalla radice:

```sh
node gallery/check.mjs
```

Il comando funziona offline con Node.js, senza dipendenze aggiuntive. Legge i file senza modificarli. Verifica inventario, versioni, riferimenti in `index.html`, identificatori, copertine, abbinamenti tra varianti e dettagli e percorsi SVG e PNG del catalogo. Cerca anche ID duplicati e riferimenti interni mancanti negli SVG.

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
assert(item.png && versions[item.png], 'PNG mancante o privo di versione')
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
- Prova la ricerca per nome e alias, marchio, anno, navigazione tramite hash, zoom, trascinamento e ritorno al 100%. Prova ogni voce del menu e i download. Il PNG è disponibile nella vista completa, l’SVG segue la vista selezionata. Controlla ogni variante e il ritorno alla galleria filtrata.
- Esegui i test disponibili e, quando possibile, apri la galleria in un browser. Distingui i controlli automatizzati dalle prove visive. Verifica il diff e includi solo i file voluti, senza foto di lavoro, credenziali, bozze o copie temporanee.

## Pubblicazione su GitHub e GitHub Pages

Al momento del passaggio, GitHub Pages pubblica dalla radice di `gh-pages`. La pubblicazione è avviata dall’aggiornamento del ramo. Nel repository non è presente un workflow personalizzato che copi automaticamente `main` su `gh-pages`. Conserva `.nojekyll`. Se cambia la configurazione, segui la sorgente effettiva.

**Con Git.** Su un checkout sincronizzato prepara esplicitamente i file del lavoro, controlla `git diff --cached` e crea un commit descrittivo in italiano. Prima del push verifica che `HEAD` contenga entrambi i rami remoti e che non includa altri commit locali indesiderati. Su un remoto che supporta il push atomico puoi usare questo blocco dopo il commit.

```sh
git fetch origin main gh-pages &&
git merge-base --is-ancestor origin/main HEAD &&
git merge-base --is-ancestor origin/gh-pages HEAD &&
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
