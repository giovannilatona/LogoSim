# Changelog — LogoSim

Tutte le modifiche rilevanti al simulatore clinico **LogoSim** sono documentate in questo file.

---

## [v0.8.1] — 2026-11-26

### Rinomina Sezione "Teoria", Allineamento Desktop e Tendina Responsive nella Repository (`index.html`, `css/styles.css`, `js/app.js`)
- **Rinomina in "Teoria"**: rinominata la sotto-scheda della Repository da *"Knowledge Base"* a **"Teoria"** e rimosso il contatore numerico dal pulsante.
- **Centratura e tendina responsive**: centrato orizzontalmente il selettore delle sotto-schede (`Definizioni Lampo & Storico Casi` | `Teoria`) su desktop in asse con il selettore centrale della barra di navigazione superiore; replicato sul breakpoint responsive (`<= 1100px`) il menu a tendina centrato con freccia `▾` dallo stile identico a quello della navbar principale.

### Redesign Master-Detail a 2 Colonne per lo Studio Progressivo (`index.html`, `css/styles.css`, `js/app.js`)
- **Intestazione pulita e avvio per materia**: rimossi i badge ridondanti in testa (`CONSULTAZIONE LIBERA` e contatore totale); la vista si apre direttamente sulla prima materia disponibile (`Anatomia`) con pill puliti per cambiare disciplina e barra di ricerca dotata di tasto interno `×` (che cerca istantaneamente su tutte le materie quando attiva e ritorna alla materia selezionata quando svuotata).
- **Colonna sinistra — Indice ad albero per capitoli (`~35%`)**: schede raggruppate sotto capitoli collassabili di `macro_area` con conteggio schede; apertura predefinita del solo primo capitolo (e di quello attivo) per offrire subito la mappa ordinata del programma, con espansione automatica durante la ricerca testuale e righe d'indice essenziali (solo titolo della scheda).
- **Colonna destra — Pannello di lettura dedicato (`~65%`, sticky con scroll interno)**: visualizzazione di una sola scheda alla volta con barra superiore fissa contenente il breadcrumb (`Materia › Macro-area`) e il pulsante `← Indietro` per la cronologia dei correlati; l'apertura di una scheda o di un correlato azzera esclusivamente lo scroll interno del pannello di lettura e sincronizza automaticamente l'albero a sinistra senza alcun salto della pagina globale. Su mobile (`<= 960px`), navigazione fluida a larghezza piena tra indice ad albero e vista di lettura (`← Indice` e `← Indietro`).

### Tag Terminologici Intelligenti & Bonifica Campo `fonte` (`js/app.js`, `data/kb_*.json`, `kb_bozze/*/*.json`)
- **Tag di terminologia intelligenti**: precalcolata in memoria la frequenza globale di ogni termine; i termini presenti in **2 o più schede** sono resi come chip cliccabili col conteggio discreto (es. `laringe · 4`) che filtra l'indice a sinistra, mentre i termini presenti in **1 sola scheda** sono mostrati come etichette di glossario non cliccabili (zero filtri a vuoto).
- **Rimozione `fonte` in UI e sanitizzazione JSON**: rimossa la visualizzazione del campo `fonte` dal piè di scheda in UI e bonificato il valore di `fonte` in tutti i file JSON in `data/kb_anatomia.json`, `data/kb_audiologia.json`, `kb_bozze/anatomia/` e `kb_bozze/audiologia/` con le diciture neutre `"Appunti di studio — Anatomia"` e `"Appunti di studio — Audiologia"`.

---

## [v0.8.0] — 2026-11-26

### Bonifica Clinica di Anatomia & Integrazione Knowledge Base di Audiologia (`data/kb_anatomia.json`, `data/kb_audiologia.json`)
- **Bonifica clinica `data/kb_anatomia.json`**: verificata e consolidata la precisione anatomo-clinica delle 112 schede atomiche di Anatomia.
- **Integrazione `data/kb_audiologia.json`**: aggiunto in produzione il dataset validato di Audiologia (42 schede atomiche, per un totale di 154 schede KB attive e 524 collegamenti relazionali `correlati` verificati).

### Architettura Plug-and-Play `data/kb-manifest.json` & Validazione Gatekeeper
- **Registro `data/kb-manifest.json`**: introdotto il manifest JSON ordinato (`kb_anatomia.json`, `kb_audiologia.json`) caricato dinamicamente via `fetch()` in `js/app.js`, con indicizzazione in memoria sia in array completo sia in mappa `id -> scheda` (lookup `O(1)` per la risoluzione dei `correlati`).
- **Aggiornamento `scripts/validate_logosim.py` e `PROJECT_RULES.md`**: esteso il gatekeeper per validare `data/kb-manifest.json` (sintassi JSON, campo `files` non vuoto, esistenza in `data/` di ogni file elencato e obbligo di registrazione nel manifest per ogni file `data/kb_*.json` presente nella cartella `data/`).

### Nuova Scheda Navigabile "Knowledge Base" nella Repository (`index.html`, `js/app.js`, `css/styles.css`)
- **Sotto-sezione "Knowledge Base" a consultazione libera (Opzione A)**: affiancata alla scheda *Definizioni Lampo & Storico Casi* senza alterarne la logica di sblocco (`PUBMED_BESPOKE_DATA`).
- **Filtri dinamici e ricerca istantanea**:
  - Filtro **Materia** con pill dinamiche e conteggio schede (`Tutte`, `Anatomia`, `Audiologia`, ecc.);
  - Filtro **Macro-area** (`<select>`) popolato dinamicamente in base alla materia selezionata;
  - **Barra di ricerca istantanea** case-insensitive su `titolo`, `terminologia`, `concetti_chiave` e `macro_area`, con contatore (`154 di 154 schede`) e tasto rapido `↺ Azzera filtri`.
- **Schede espandibili e navigazione relazionale dei `correlati`**:
  - Elenco puntato dei `concetti_chiave`, chip cliccabili per `terminologia` (con filtro rapido al click) e visualizzazione discreta della `fonte`;
  - Risoluzione automatica degli ID in `correlati` con il **`titolo`** della scheda di destinazione, apertura diretta al click (con reset automatico dei filtri se la scheda era nascosta) e barra di cronologia con pulsante `← Torna a [titolo precedente]`.

### Fix Race Condition Repository al Ricaricamento (`js/app.js`)
- **Re-render automatico post-`fetch`**: risolto il bug per cui ricaricando la pagina (`F5`) mentre si era posizionati sulla vista Repository le Definizioni Lampo sbloccate apparivano temporaneamente vuote fino al cambio scheda; il completamento del `fetch()` di `data/real-test-cases.json` e di `data/kb-manifest.json` scatena ora immediatamente il re-render della vista Repository (o Statistiche) se attiva.

---

## [v0.7.3] — 2026-11-26

### Consolidamento Knowledge Base di Anatomia (`data/kb_anatomia.json`)
- **Validazione 112 schede atomiche (`data/kb_anatomia.json`)**: consolidato il dataset ufficiale di Anatomia in produzione con 112 schede atomiche validate, ID semantici univoci (`anat_*`) e 412 collegamenti relazionali `correlati` privi di riferimenti orfani, separato nettamente dalle bozze di sviluppo in `kb_bozze/anatomia/`.

### Unificazione Fonte di Verità dei Casi Reali & Chiusura Falle PMID
- **Promozione su `data/real-test-cases.json`**: unificata in `data/real-test-cases.json` la versione più recente e pulita dei 12 casi clinici reali (con rimozione dei riferimenti `"PMID..."` dai campi visibili allo studente e mantenimento del codice solo in `metadata.pmid`).
- **Aggiornamento `fetch` e rimozione fallback embedded (`js/app.js`)**: aggiornato `loadRealPubMedCasesFromBackend()` per leggere direttamente `data/real-test-cases.json`, rimosso il blocco duplicato `window.EMBEDDED_REAL_TEST_CASES` (con messaggio di avviso chiaro in console/UI se l'app non viene aperta via server HTTP locale) e chiuse le falle PMID residue in `tutorSolution.q1` e nel fallback di `anamnesi`.

### Governance Dati e Gatekeeper Automatico (`PROJECT_RULES.md`, `scripts/validate_logosim.py`)
- **Creazione `PROJECT_RULES.md`**: fissate le regole vincolanti del progetto (separazione `data/` vs `kb_bozze/`, un solo `kb_<materia>.json` per dominio clinico, supporto casi multi-KB, origini `pubmed`/`synthetic_kb`/`faculty_vignette` blindate lato UI tramite codici deterministici `AUD-001`..`DIA-001`, privacy con sole iniziali puntate, doppia visualizzazione e schemi `visualizers.js` cristallizzati).
- **Creazione `scripts/validate_logosim.py`**: introdotto lo script gatekeeper (solo libreria standard Python, exit code `0`/`1`) che verifica automaticamente sintassi JSON, campi obbligatori, regex e integrità referenziale globale dei `correlati` su tutti i `data/kb_*.json`, oltre a privacy, anti-leak UI, doppia vista e coerenza numerica/fisiologica dei tracciati `graphicalData` su `data/real-test-cases.json`.

### Rinomina Entry Point (`index.html`)
- **Rinomina da `LogoSim.html` a `index.html`**: rinominato il file HTML principale in `index.html` per il caricamento diretto tramite server HTTP locale o hosting statico e allineati i riferimenti nella documentazione (`README.md`).

---

## [v0.7.2] — 2026-11-25

### Controllo `DEV_MODE` Esclusivamente tramite URL
- **Rimozione listener 5 clic sul logo `LS` (`js/app.js`, `css/styles.css`)**: rimosso completamente il listener sul logo della schermata Home e lo stile `cursor: pointer`.
- **Persistenza via URL in `localStorage` (`js/app.js`)**: `DEV_MODE` resta `false` di default ed è controllato esclusivamente tramite i parametri URL `?dev=1` (attiva e persiste in `localStorage`) e `?dev=0` (disattiva e rimuove il flag salvato).

### Pulizia e Aggiornamento Testi del Banner Statistiche (`DEV_MODE === false`)
- **Aggiornamento testi del banner principale (`LogoSim.html`)**: nella vista Statistiche, aggiornati i testi statici del banner superiore con badge `"STATISTICHE & PROGRESSI"`, titolo `"📊 Andamento Clinico e Aree di Miglioramento"` e sottotitolo `"Monitora i risultati nelle singole materie, la gestione dei Casi Trabocchetto e le indicazioni del Tutor."`.
- **Uniformità spaziatura verticale (`LogoSim.html`, `css/styles.css`)**: rimosso il contenitore spaziatore vuoto `#statsKpiGrid` tra il banner superiore e la riga delle card sottostanti (*"Curva di Miglioramento"* / *"Tentativi Svolti"*), uniformando la distanza verticale al `gap` standard del contenitore `.stats-fullscreen-view`.
- **Occultamento pulsanti ausiliari (`js/app.js`, `css/styles.css`)**: nel banner della vista Statistiche, i pulsanti a destra `Azzera Storico Reale` (`#btnResetStats`) e `← Torna al Simulatore` (`#btnBackToSimulator`) sono nascosti quando `DEV_MODE === false` e visibili solo quando `DEV_MODE === true`, lasciando il ritorno al Simulatore affidato alla barra di navigazione principale superiore.

### Attivazione e Popolamento Riflessi Stapediali (`Impedenzometria`)
- **Tab dedicata `#Impedenzometria` e popolamento casi reali (`js/app.js`, `js/visualizers.js`, `Backend_LogoSim/data/real-test-cases.json`, `data/real-test-cases.json`)**: verificato l'aggancio del componente dei riflessi stapediali adattivi nella tab *Impedenzometria* e popolato il campo opzionale `stapedialReflexes` su 2 casi clinici di Audiologia:
  - `AUD-001` (PMID `33275033`): formato con soglie per frequenza (`500`, `1000`, `2000`, `4000 Hz`, con frequenze parziali sul controlaterale e positività del Test di Metz in OD).
  - `AUD-003` (PMID `39391172`): formato sintetico `OD` / `OS` (`Ipsilaterale` e `Controlaterale`) coerente con la stenosi di Grado IV del CUE destro.
  - `AUD-002` (PMID `38189623`) lasciato privo del campo `stapedialReflexes` per verificare la totale assenza di riquadri vuoti quando il dato non è presente.

### Standard per la Knowledge Base (`SCHEMA_KB.md`)
- **Creazione `SCHEMA_KB.md` e aggiornamento `README.md`**: definito lo standard tecnico per i futuri file `data/kb_<materia>.json` (`kb_anatomia.json`, `kb_fisiologia.json`, `kb_audiologia.json`, `kb_deglutologia.json`, `kb_orl.json`, `kb_glottologia.json`), la convenzione per gli `id` univoci (`<prefisso>_<argomento>_<sottoargomento>`), i campi obbligatori, opzionali clinici e relazionali (`correlati`), con esempio JSON cross-materia Anatomia ↔ Audiologia.

---

## [v0.7.1] — 2026-11-25

### Fix UX Schermata Home
- **Eliminazione flash del tasto "Segnala un problema" (`css/styles.css`)**: impostato `.home-report-topright` con stato base `opacity: 0; pointer-events: none;` e `animation-fill-mode: both` su `homeHeroReportBtnFade`, riattivando `pointer-events: auto` solo al termine della dissolvenza post-morph (e immediatamente in caso di `prefers-reduced-motion: reduce`).

### Modalità Sviluppo (`DEV_MODE`)
- **Pulizia dell'interfaccia ufficiale (`js/app.js`, `css/styles.css`)**: introdotto il flag globale `window.DEV_MODE` (`false` di default). Quando disattivato, la Modalità Demo e tutti i bottoni di debug/switch rapido (`#btnToggleEnvHeader`, `#btnToggleDemoSetup`, `#btnToggleDemoStats`, `#btnToggleDemoRepo`, badge sorgente dati) sono rimossi dalla vista lasciando attiva unicamente la modalità ufficiale.
- **Attivazione rapida per test**: `DEV_MODE` si attiva tramite parametro URL `?dev=1` (persistito in `sessionStorage` per la sessione corrente) oppure con 5 clic rapidi sul logo `LS` nella schermata Home (`applyDevModeUI`).

### Segnalazioni via Google Form Precompilato (4 Campi Separati)
- **Configurazione `REPORT_FORM_CONFIG` e contesto automatico (`js/app.js`, `LogoSim.html`)**: aggiornata l'icona del pulsante di invio nel modale (`📩 Invia Segnalazione`) e sostituito il download del file `.txt` con l'apertura in nuova scheda di un Google Form precompilato tramite `URLSearchParams` (`usp=pp_url` + 4 campi `entry.*`: `title`, `topic`, `description`, `context` con vista attiva, codice caso es. `AUD-001` e versione `v0.7.1`).
- **Fallback Appunti senza download**: finché `formBaseUrl` contiene il placeholder `'INSERISCI_QUI_URL_GOOGLE_FORM'`, la segnalazione formattata (incluso il contesto automatico) viene copiata negli appunti via `navigator.clipboard.writeText` mostrando l'avviso *"Segnalazione copiata negli appunti — Google Form non ancora configurato"*.

### Riflessi Stapediali Adattivi in Impedenzometria
- **Rendering data-driven sotto il timpanogramma (`js/visualizers.js`, `css/styles.css`, `js/cases-db.js`, `js/app.js`)**: aggiunto `renderAdaptiveStapedialReflexes` nella tab *Impedenzometria*:
  - *Assenza di dati*: nessuna sezione renderizzata e nessuna etichetta *"Non riportato"*.
  - *Esito sintetico*: schedina compatta `OD` / `OS` (`Ipsilaterale`, `Controlaterale`, eventuale `Reflex Decay`).
  - *Soglie per frequenza (anche parziali)*: tabella compatta `OD` / `OS` (`Ipsilaterale` e `Controlaterale`) con generazione dinamica delle sole colonne delle frequenze presenti nel JSON e trattino `—` per singole celle mancanti.
- **Allineamento Schema & Prompt (`Backend_LogoSim/src/models/case.schema.ts`, `Backend_LogoSim/src/services/llm.service.ts`, `js/ai-tutor.js`)**: aggiunto lo schema Zod opzionale `StapedialReflexesSchema` (`stapedialReflexes`) e aggiornate le istruzioni di estrazione.

---

## [v0.7] — 2026-11-24

### Documentazione & Passaggio di Consegne
- **Creazione `README.md`**: documentata l'architettura del progetto, la mappa dei file principali (`LogoSim.html`, `css/styles.css`, `js/app.js`, `js/visualizers.js`, `js/evaluator.js`, `js/ai-tutor.js`, `js/cases-db.js`, `Backend_LogoSim`), lo schema completo di un oggetto caso clinico (inclusi i campi opzionali `imageUrl` e `imageCaption`) e le istruzioni operative per aggiungere nuove materie, aggiornare le query PubMed o intervenire sul sistema di segnalazione.
- **Creazione `CHANGELOG.md`**: tracciamento strutturato delle versioni `v0.6` e `v0.7`.

### Fix Flash Grafico al Ricaricamento (Anti-FOUC)
- **Protezione pre-init delle viste (`css/styles.css`, `js/app.js`, `LogoSim.html`)**: rimossa la classe `.active` statica di default dalla Home e impostata l'opacità iniziale del contenitore applicativo a `0` finché il controller JS non ha letto `sessionStorage`, ripristinato la vista attiva (`home`, `simulator`, `stats`, `repository`) e applicato la classe `app-ready` con transizione fluida, eliminando qualsiasi apparizione fugace della schermata Home durante il refresh (`F5`).

### Micro-Animazioni UX & Transizioni Desktop
- **Sequenza di ingresso "Hero-to-Header" sulla Home (`css/styles.css`)**: introdotta una sequenza CSS pura a 3 fasi (`~1.5s`, curva `cubic-bezier(0.22, 1, 0.36, 1)`):
  1. *Stato Iniziale (`0–380 ms`)*: la card Hero compare centrata con proporzioni grandi e quasi quadrate (`max-width: min(440px, 88vw)`, `min-height: 390px`) e contenuto logo/titolo ingrandito a `scale(1.12)`.
  2. *Morph in Banner (`380–1050 ms`)*: la card si allarga a `max-width: 100%` e si compatta verticalmente alla forma finale di banner mentre il logo/titolo torna a `scale(1)` e il tasto *"Segnala un problema"* entra in dissolvenza sul finire dell'allargamento (`820 ms`).
  3. *Comparsa a scorrimento delle sezioni sottostanti (`680 ms` in poi)*: *"Benvenuto in LogoSim"* e i blocchi successivi scorrono dal basso verso l'alto (`translateY(20px)` → `0`) con delay progressivi di `140 ms`, usando `overflow-x: clip` (senza doppia scrollbar verticale) e rispettando `prefers-reduced-motion: reduce`.
- **Transizione a scivolamento della Cartella Clinica in modalità Correzione (`css/styles.css`, `js/app.js`)**: su schermi desktop (`@media (min-width: 1024px)`), l'apertura e la chiusura della Cartella Clinica a fianco delle correzioni del Tutor avviene tramite una transizione fluida a scivolamento (`transform` + `opacity` + `grid-template-columns`, `~280 ms ease-out`), mantenendo invece un cambio istantaneo e statico su dispositivi mobile e tablet.

---

## [v0.6] — 2026-11-23

### Cartella Clinica & Pulizia Anti-Spoiler (Step 1)
- **Eliminazione ridondanze in Anamnesi e Osservazione Diretta (`js/app.js`)**: rimossi tutti i blocchi duplicati tra *Inquadramento*, *Sintomatologia*, *APR/Comorbidità* e *Bedside* (inclusa la rimozione del secondo box duplicato su inviante e contesto professionale nella scheda Bedside).
- **Neutralizzazione spoiler pre-valutazione (`js/app.js`, `js/cases-db.js`, `Backend_LogoSim/data/real-test-cases.json`)**: rimossi dai titoli, dall'anamnesi e dai referti strumentali i nomi espliciti delle diagnosi finali e le etichette di emergenza prima dell'invio delle risposte, preservandoli integralmente nel debriefing post-valutazione.
- **Differenziazione netta tra Visualizzazione Semplificata e Completa**:
  - *Visualizzazione Semplificata (Modalità Studio)*: taglio narrativo-didattico con tooltip *Definizioni Lampo* attivi e riferimenti normativi espliciti.
  - *Visualizzazione Completa (Modalità Esame)*: cartella clinica formale asciutta, senza tooltip né anticipazioni dei range di riferimento.

### Struttura Unificata degli Esami Strumentali (Step 2)
- **Selettore unico a tab orizzontali (`js/app.js`)**: eliminati i selettori duplicati e il *Quadro Sinottico Completo* multi-esame in calce; ogni tab mostra esclusivamente l'area grafica/parametrica e il singolo referto dell'esame selezionato.
- **Separazione dei Valori di Riferimento Normativi**: nascosti di default in Visualizzazione Completa dietro il toggle discreto `📏 Mostra valori di riferimento` e soppresso il box inferiore ridondante quando l'esame espone già la tabella *Prospetto Quantitativo*.

### Motore Grafico Clinico Standardizzato & Tabella Parametri (Step 3)
- **Audiogramma Tonale Standard ASHA/ISO (`js/visualizers.js`)**: asse Y invertito da `-10` a `120 dB HL`, asse X per ottave standard (`125–8000 Hz`), simbologia clinica ufficiale per Via Aerea (`O` rossa OD, `X` blu OS) e Via Ossea non mascherata (`<` / `>`) e mascherata (`[` rossa OD, `]` blu OS, attivata automaticamente in presenza di asimmetria interaurale `>= 15 dB` o flag `masked: true`).
- **Timpanometria Standard (`js/visualizers.js`)**: curva continua realistica a campana da `-400` a `+200 daPa` e compliance `0.0–2.0 ml`, con box normativo di Tipo A sincronizzato con la vista attiva.
- **Tabella Strutturata Universale dei Parametri (`js/visualizers.js`, `css/styles.css`)**: rimossi i finti tracciati poligonali per HRM, FEES, VFS, ABR, Stroboscopia e Analisi Acustica a favore del *Prospetto Quantitativo dei Parametri Rilevati* (inclusi motilità del corpo esofageo e `IRP LES`), corredato da badge di stato semantici (`.status-normal`, `.status-altered`, `.status-critical`, `.status-neutral`) e slot opzionale per immagini cliniche reali con lightbox (`imageUrl` / `imageCaption`).

### Classificazione Leggibile dei Casi per Materia
- **Codici progressivi per disciplina (`js/app.js`)**: introdotta la codifica deterministica a 3 lettere + 3 cifre (`AUD-001`, `DEG-001`, `ORL-001`, `DIA-001`, estendibile a `FON`, `NEU`, `CAS`) mostrata in selettori, badge della cartella, storico tentativi, grafico statistiche e Repository, mantenendo intatti `id` e `pmid` interni per persistenza e citazioni bibliografiche.
