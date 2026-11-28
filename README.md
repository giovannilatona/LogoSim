# LogoSim — Simulatore Clinico Logopedico (v0.8.1)

**LogoSim** è una web-application interattiva progettata per l'addestramento al ragionamento clinico, alla lettura di esami strumentali e al triage deontologico per studenti e professionisti di Logopedia.

---

## 1. Mappa dei File Principali e Responsabilità

```text
LogoSim/
├── index.html                         # Entry-point HTML dell'applicazione (viste Home, Simulatore, Statistiche, Repository con sezione Teoria Master-Detail, Modal Segnalazioni)
├── css/
│   └── styles.css                     # Foglio di stile principale (tema Medical Slate, layout responsivo, anti-FOUC, morph Hero-to-Header Home, transizioni Desktop, layout Master-Detail Teoria)
├── js/
│   ├── app.js                         # Controller principale UI, routing tra viste, caricamento plug-and-play Teoria (KB), cartella clinica, storico, statistiche e codici materia
│   ├── visualizers.js                 # Motore di visualizzazione esami strumentali (Audiogramma ASHA/ISO, Timpanogramma, Tabella Parametri, Lightbox immagini)
│   ├── evaluator.js                   # Motore di valutazione deterministica locale, mobilità semantica dei concetti, anti-cheat e formattazione markdown
│   ├── ai-tutor.js                    # Client LLM opzionale, System Prompt del Tutor Clinico e generazione/valutazione assistita da AI
│   └── cases-db.js                    # Database casi precaricati (Modalità Demo), dizionario semplificato, livelli di difficoltà (Base/Intermedio/Avanzato) e varianti
├── data/
│   ├── real-test-cases.json           # Unica fonte di verità in produzione per i 12 casi clinici reali
│   ├── kb-manifest.json               # Registro plug-and-play ordinato dei file Knowledge Base attivi in produzione
│   ├── kb_anatomia.json               # Knowledge Base validata di Anatomia (112 schede atomiche)
│   └── kb_audiologia.json             # Knowledge Base validata di Audiologia (42 schede atomiche)
├── scripts/
│   └── validate_logosim.py            # Gatekeeper automatico di validazione per tutti i file in data/ (incluso kb-manifest.json)
├── Backend_LogoSim/
│   ├── data/
│   │   └── real-test-cases.json       # Dataset di staging/seed per i casi estratti da PubMed
│   └── src/
│       ├── models/case.schema.ts      # Schema Zod di validazione per i casi PubMed e i payload grafici/strumentali
│       ├── services/pubmed.service.ts # Client API NCBI E-Utilities (esearch / efetch) per l'estrazione degli abstract clinici da PubMed
│       ├── services/llm.service.ts    # Servizio di strutturazione JSON dei casi a partire da articoli PubMed
│       └── scripts/seed-test.ts       # Script di popolamento e aggiornamento del dataset `real-test-cases.json`
├── PROJECT_RULES.md                   # Regole architetturali e vincoli di progetto (separazione dati, anti-leak UI, privacy, gatekeeper)
├── SCHEMA_KB.md                       # Standard tecnico e struttura JSON per i file della Knowledge Base (`data/kb_<materia>.json`)
├── README.md                          # Documentazione architetturale e guida di manutenzione
└── CHANGELOG.md                       # Storico delle versioni e degli aggiornamenti
```

---

## 2. Struttura Essenziale di un Oggetto Caso Clinico

Nel frontend (`window.CLINICAL_CASES_DB`), ogni caso clinico (sia nativo in `js/cases-db.js` sia adattato da PubMed tramite `adaptPubMedSimulatedCase` in `js/app.js`) segue questa struttura normalizzata:

```javascript
{
  // --- Identificativi e Metadati Obbligatori ---
  id: "PMID-33275033",               // ID univoco interno (usato per deduplicazione, localStorage e citazioni)
  displayCode: "AUD-001",            // Codice leggibile per materia generato deterministicamente (es. AUD-001, DEG-001)
  pmid: "33275033",                  // (Opzionale) PMID originale per i casi estratti da PubMed
  subject: "Audiologia",             // Materia: "Audiologia" | "Deglutologia" | "Otorinolaringoiatria" | "Diagnostica per Immagini"
  difficulty: "Intermedio",          // Complessità: "Base" (3 quesiti) | "Intermedio" (4 quesiti) | "Avanzato" (5 quesiti)
  isTrap: false,                     // true = Caso Trabocchetto (priorità medico-chirurgica urgente), false = Pertinenza logopedica
  title: "Ipoacusia neurosensoriale acuta ed acufene invalidante post-infezione da SARS-CoV-2",
  topic: "Ipoacusia neurosensoriale acuta...",
  ageGroup: "Adulto",                // "Età Evolutiva" | "Adulto" | "Anziano"
  ageBadge: "🧑 39 anni • M (Adulto)",
  therapeuticCategory: "Funzione Uditiva, Tubarica & Percettiva",
  unlockedTherapeuticGoal: "Sintesi dell'obiettivo riabilitativo o di triage (visibile solo a caso risolto)",

  // --- Profilo Paziente e Cartella Clinica (Vista Completa vs Vista Semplificata) ---
  patient: {
    name: "T.A.",                    // Iniziali puntate del paziente
    age: 39,
    sex: "M",
    occupation: "Ingegnere informatico",
    referralSource: "Reparto Malattie Infettive / Consulenza ORL",
    comorbidities: ["Insonnia secondaria ad acufene acuto (THI: 64/100)"],
    medications: ["Prednisolone per os", "Melatonina 2 mg"],
    history: "Anamnesi patologica prossima formale...",
    symptoms: "Sintomatologia riferita..."
  },
  anamnesi: [
    "**Anamnesi Patologica Remota (APR):** ...",
    "**Comorbidità Rilevanti:** ...",
    "**Terapia Farmacologica / Medica in Atto:** ..."
  ],
  bedside: [
    "**Esame Obiettivo Specialistico e Bilancio Nervi Cranici:** ..."
  ],
  simplified: {                      // Testi dedicati alla Modalità Studio (Visualizzazione Semplificata)
    history: "Racconto discorsivo del paziente/caregiver...",
    symptoms: "Impatto percepito sulla vita quotidiana...",
    anamnesi: ["**Obiettivo / Preoccupazione del Colloquio #1:** ..."],
    bedside: ["**Osservazione Clinica Guidata:** ..."],
    instrumentalReports: { "Audiometria": "Spiegazione guidata del referto..." }
  },

  // --- Esami Strumentali ---
  examTags: ["Audiometria", "ABR", "OAE"],
  defaultExamTag: "Audiometria",
  instrumentalReports: {
    "Audiometria": {
      title: "Audiometria Tonale Liminare e Impedenzometria",
      reportText: "Referto tecnico-clinico privo di spoiler diagnostici...",
      normativeReference: "Soglia normoacusica <= 20 dB HL; Timpanogramma Tipo A (-50/+50 daPa)",
      imageUrl: "",                  // (OPZIONALE) URL o percorso locale di un'immagine clinica reale (attiva il frame + zoom lightbox)
      imageCaption: "",              // (OPZIONALE) Didascalia clinica mostrata sotto l'immagine e nel lightbox
      graphicalData: {               // Dati strutturati per il motore grafico (AUDIOMETRY) o per la Tabella Parametri (HRM, ABR, VOICE_ACOUSTICS, CUSTOM_CHART)
        type: "AUDIOMETRY",
        rightEar: {
          airConduction: [{ frequencyHz: 1000, thresholdDb: 60, masked: false }],
          boneConduction: [{ frequencyHz: 1000, thresholdDb: 55, masked: true }]
        },
        leftEar: {
          airConduction: [{ frequencyHz: 1000, thresholdDb: 25, masked: false }]
        },
        tympanometry: {
          rightType: "A",
          leftType: "A",
          complianceMl: 0.8,
          pressureDaPa: -15,
          // (OPZIONALE) Riflessi Stapediali Adattivi (renderizzati sotto al timpanogramma nella tab Impedenzometria)
          stapedialReflexes: {
            // Modalità 1 (Esito sintetico senza soglie per frequenza):
            // rightEar: { ipsi: "Presenti", contra: "Assenti", decay: "Negativo" },
            // leftEar: { ipsi: "Presenti", contra: "Presenti" },

            // Modalità 2 (Soglie per frequenza - anche parziali, es. solo 500 e 1000 Hz):
            rightEar: {
              ipsi: { "500": 85, "1000": 90 },
              contra: { "500": 90, "1000": "Assente" }
            },
            leftEar: {
              ipsi: { "500": 85, "1000": 85 },
              contra: { "500": 90 } // eventuale cella mancante renderizzata come "—"
            },
            notes: "Eventuale nota clinica (es. Test di Metz positivo / Reflex Decay)"
          }
        }
      },
      vizData: {}                    // Parametri sintetici alternativi per i casi Demo (es. pasScore, yaleValleculae, uesIirpMmHg, stapedialReflexes)
    }
  },

  // --- Domande Scalabili, Rubrica di Valutazione e Repository ---
  tiers: {
    base: { difficulty: "Base", count: 3, questions: [...], rubric: {...} },
    intermedio: { difficulty: "Intermedio", count: 4, questions: [...], rubric: {...} },
    avanzato: { difficulty: "Avanzato", count: 5, questions: [...], rubric: {...} }
  },
  unlockedDefinitions: [
    {
      id: "def-pm-33275033-1",
      term: "Acufenometria (Pitch & Loudness Matching)",
      category: "Segni Strumentali & Scale", // "Manovre & Posture" | "Segni Strumentali & Scale" | "Fisiopatologia & Red Flags"
      definition: "Definizione clinica sbloccata nel Quaderno Clinico dopo la risoluzione del caso."
    }
  ]
}
```

---

## 3. Guida Rapida di Manutenzione ed Estensione

### A. Aggiungere o Modificare Materie e Prefissi (`AUD-001`, `DEG-001`, ecc.)
1. **Mappatura Prefissi Codice Caso**: In [`js/app.js`](js/app.js), aggiorna l'oggetto `SUBJECT_DISPLAY_PREFIX_MAP` e la funzione `getSubjectPrefixCode(subject)` (sono già predisposti `AUD`, `DEG`, `ORL`, `DIA`, `FON`, `NEU` e il fallback `CAS`).
2. **Filtri UI e Colori**:
   - Aggiungi il pulsante della nuova materia in [`index.html`](index.html) (dentro `#subjectGrid`, `#trapsSubjectFilterGroup`, `#historySubjectFilterGroup`) e nell'array `subjectButtonsData` dentro `renderStatsDashboard()` in [`js/app.js`](js/app.js).
   - Definisci il colore associato alla classe `.subj-<nome>` in [`css/styles.css`](css/styles.css).

### B. Aggiornare le Query PubMed o Aggiungere Nuovi Casi Reali
1. **Query di Ricerca NCBI PubMed**: Modifica la costante `SUBJECT_CONFIGS` in [`Backend_LogoSim/src/scripts/seed-test.ts`](Backend_LogoSim/src/scripts/seed-test.ts) o la logica di fetch in [`Backend_LogoSim/src/services/pubmed.service.ts`](Backend_LogoSim/src/services/pubmed.service.ts).
2. **Rigenerazione Dataset**: Dalla cartella `Backend_LogoSim`, esegui `npm run seed:test`, promuovi il file ripulito in [`data/real-test-cases.json`](data/real-test-cases.json) e valida con `python scripts/validate_logosim.py`.
3. **Domande e Definizioni Curate per PMID**: Per personalizzare domande, suggerimenti e definizioni di un singolo PMID nel frontend, aggiungi la chiave corrispondente a `PUBMED_BESPOKE_DATA` in [`js/app.js`](js/app.js).

### C. Configurare il Sistema di Segnalazione Problemi (Google Form Precompilato a 4 Campi)
- **Interfaccia Modal**: Il markup del modulo `#reportIssueModal` si trova in fondo a [`index.html`](index.html) (con bottone di invio `📩 Invia Segnalazione`).
- **Configurazione `REPORT_FORM_CONFIG` in [`js/app.js`](js/app.js)**:
  In cima a `js/app.js` è definito l'oggetto `REPORT_FORM_CONFIG`:
  ```javascript
  const REPORT_FORM_CONFIG = {
    formBaseUrl: 'INSERISCI_QUI_URL_GOOGLE_FORM',
    entries: {
      title: 'entry.000000001',       // Campo 1: Titolo della segnalazione
      topic: 'entry.000000002',       // Campo 2: Materia / Argomento
      description: 'entry.000000003', // Campo 3: Descrizione del Problema
      context: 'entry.000000004'      // Campo 4: Contesto Automatico (Vista attiva, Codice Caso, Versione v0.8.1)
    }
  };
  ```
  - **Con Google Form configurato**: sostituendo `formBaseUrl` con l'URL `/viewform` del proprio modulo Google e i 4 ID `entry.*` ottenuti tramite *"Ottieni link precompilato"*, il clic su **"Invia Segnalazione"** costruisce l'URL con `URLSearchParams` (`usp=pp_url` + i 4 campi separati) e lo apre in una nuova scheda (`window.open(..., '_blank', 'noopener')`), chiudendo e resettando il modale.
  - **Modalità Fallback (senza Google Form configurato)**: finché `formBaseUrl` mantiene il placeholder `'INSERISCI_QUI_URL_GOOGLE_FORM'`, il sistema copia automaticamente negli appunti (`navigator.clipboard.writeText`) il riepilogo formattato comprensivo del contesto automatico e mostra l'avviso *"Segnalazione copiata negli appunti — Google Form non ancora configurato"*, senza scaricare alcun file `.txt` nella cartella Download.

### D. Modalità Sviluppo (`DEV_MODE`)
- Di default `window.DEV_MODE` è impostato a `false` per offrire agli studenti un'interfaccia ufficiale pulita (nascondendo la Modalità Demo, i bottoni di switch rapido/test e i pulsanti ausiliari `Azzera Storico Reale` / `← Torna al Simulatore` nel banner della vista Statistiche).
- **Come controllare `DEV_MODE` (esclusivamente tramite URL persistito in `localStorage`)**:
  - **Attivazione**: aprendo l'applicazione con `?dev=1` (es. `index.html?dev=1`); lo stato viene memorizzato in `localStorage` (`logosim_dev_mode = '1'`).
  - **Disattivazione**: aprendo l'applicazione con `?dev=0` (es. `index.html?dev=0`); il flag salvato viene rimosso da `localStorage` ripristinando l'interfaccia normale.

### E. Riflessi Stapediali Adattivi nella Tab Impedenzometria
- In [`js/visualizers.js`](js/visualizers.js) (`extractTympModel` e `renderAdaptiveStapedialReflexes`), la tab *Impedenzometria* renderizza subito sotto il timpanogramma una sezione opzionale adattiva basata sui dati presenti in `stapedialReflexes` (dentro `graphicalData.tympanometry.stapedialReflexes`, `graphicalData.stapedialReflexes` o `vizData.stapedialReflexes`):
  - **Assenza totale di dati**: se `stapedialReflexes` è assente o vuoto, non viene renderizzato alcun box né alcuna dicitura *"Non riportato"*.
  - **Esito sintetico (senza soglie per frequenza)**: renderizza una schedina compatta bipartita `OD (Orecchio Destro)` / `OS (Orecchio Sinistro)` con i valori `Ipsilaterale`, `Controlaterale` ed eventuale `Reflex Decay`.
  - **Soglie per frequenza (anche parziali, es. solo `500` e `1000 Hz`)**: renderizza una tabella compatta (`OD Ipsilaterale`, `OD Controlaterale`, `OS Ipsilaterale`, `OS Controlaterale`) generando dinamicamente **solo le colonne delle frequenze presenti nel JSON** e mostrando un trattino `—` per eventuali singole celle mancanti.

### F. Standard della Knowledge Base (`SCHEMA_KB.md` e `data/kb-manifest.json`)
- La struttura tecnica per i file JSON della Knowledge Base (`data/kb_anatomia.json`, `data/kb_audiologia.json`, e i futuri `data/kb_fisiologia.json`, `data/kb_deglutologia.json`, `data/kb_orl.json`, `data/kb_glottologia.json`), le convenzioni per gli identificativi univoci (`<prefisso>_<argomento>_<sottoargomento>`) e i collegamenti relazionali cross-materia (`correlati`) sono documentati in [`SCHEMA_KB.md`](SCHEMA_KB.md).
- Ogni nuovo file `data/kb_<materia>.json` aggiunto in `data/` va registrato nell'array `"files"` di [`data/kb-manifest.json`](data/kb-manifest.json) per essere automaticamente caricato nella sezione **Teoria** della Repository e validato da `python scripts/validate_logosim.py`.
