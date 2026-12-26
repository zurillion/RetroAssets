# RetroAssets

Per riprendere il lavoro in una nuova chat, leggi [HANDOFF.md](HANDOFF.md) per i criteri grafici, le scelte sulle varianti, i controlli e la pubblicazione.

Sul checkout completo esegui sempre `node gallery/check.mjs` prima di ogni commit e di ogni push. Se il controllo fallisce, correggi gli errori e ripetilo prima di procedere. Esamina gli avvisi sulle anteprime.

Quando aggiungi o modifichi un modello, aggiorna anche la galleria nello stesso intervento. Per ogni nuovo modello richiesto, pubblica direttamente il disegno e la scheda su GitHub e GitHub Pages dopo le verifiche, salvo indicazioni diverse.

- Metti il computer completo in `SVG/<nome>.svg`. Il browser genera il PNG dal disegno corrente. Non aggiungere PNG statici. Salva i dettagli in `SVG/More/<nome>_<dettaglio>.svg`.
- In `gallery/models.js` aggiungi il nome leggibile, il marchio, un colore e le eventuali varianti. Controlla che ogni variante mostri i dettagli corretti. Conserva gli identificatori esistenti per mantenere validi i link.
- Dalla radice del repository esegui `node gallery/update.mjs --thumbs` con ImageMagick e includi le anteprime in `gallery/thumbs/` e il catalogo `gallery/inventory.js` nel commit. Se ImageMagick manca, usa `node gallery/update.mjs` e la griglia mostrerà direttamente gli SVG per i nuovi modelli. Se lavori tramite API, rigenera lo stesso elenco dai percorsi aggiornati. La galleria funziona anche quando l’API pubblica di GitHub è temporaneamente indisponibile.
- Verifica la nuova scheda, l’ingrandimento, i dettagli e i download SVG e PNG anche nei dettagli. Se GitHub Pages pubblica dal ramo `gh-pages`, allinealo a `main` in fast-forward dopo il salvataggio, preservando eventuali modifiche concorrenti. Verifica la pubblicazione.
