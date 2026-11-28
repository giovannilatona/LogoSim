# Standard Tecnico della Knowledge Base (`SCHEMA_KB.md`)

> **Versione Specifica:** `1.0` (introdotta in **LogoSim v0.7.2**)  
> **Ambito:** Standard di strutturazione dati per i file JSON della Knowledge Base teorico-clinica (`data/kb_<materia>.json`).

---

## 1. Obiettivo

Questo documento definisce lo schema formale, le convenzioni di denominazione e le regole relazionali per le schede atomiche della Knowledge Base di **LogoSim**.  
Lo standard garantisce coerenza strutturale tra discipline di base (Anatomia, Fisiologia, Glottologia) e discipline cliniche (Audiologia, Deglutologia, ORL), consentendo collegamenti trasversali (`correlati`) tra fondamenti morfo-funzionali, semeiotica strumentale e quadri patologici.

---

## 2. Naming dei File JSON

Tutti i file della Knowledge Base risiedono nella cartella `data/` con codifica **UTF-8** e seguono la convenzione `kb_<materia>.json` (tutto minuscolo):

| File JSON | Materia (`materia`) | Prefisso ID (`<prefisso>_`) | Ambito Disciplinare |
| :--- | :--- | :--- | :--- |
| `data/kb_anatomia.json` | `"Anatomia"` | `anat_` | Strutture anatomiche dell'apparato uditivo, vestibolare, fonatorio, deglutitorio e del SNC/SNP |
| `data/kb_fisiologia.json` | `"Fisiologia"` | `fisio_` | Meccanismi neurofisiologici della trasduzione uditiva, fonazione, biomeccanica deglutitoria |
| `data/kb_audiologia.json` | `"Audiologia"` | `aud_` | Patologie uditive periferiche/centrali, diagnostica audiologica, protesizzazione e riabilitazione |
| `data/kb_deglutologia.json` | `"Deglutologia"` | `degl_` | Disfagie orofaringee/esofagee, diagnostica strumentale (FEES, VFS, HRM) e presa in carico |
| `data/kb_orl.json` | `"ORL"` | `orl_` | Patologia otorinolaringoiatrica e foniatrica di interesse medico-chirurgico e logopedico |
| `data/kb_glottologia.json` | `"Glottologia"` | `glot_` | Fonetica acustica e articolatoria, fonologia, prosodia e linguistica clinica |

Ciascun file `kb_<materia>.json` può esporre alla radice un array JSON di schede atomiche (`[ ... ]`) oppure un oggetto contenitore con metadati di versione e array `schede` (`{ "version": "1.0", "materia": "...", "schede": [ ... ] }`).

---

## 3. Convenzione per gli Identificativi Univoci (`id`)

Ogni scheda atomica è identificata da una stringa `id` immutabile e univoca a livello dell'intera Knowledge Base:

- **Formato obbligatorio:** `<prefisso>_<argomento>_<sottoargomento>`
- **Regole sintattiche:**
  - Esclusivamente lettere minuscole (`a-z`), cifre (`0-9`) e underscore (`_`).
  - **Nessuno spazio**, **nessun accento** o carattere speciale (es. `à` -> `a`, `è` -> `e`).
  - Il `<prefisso>` deve corrispondere a quello della materia di appartenenza (`anat_`, `fisio_`, `aud_`, `degl_`, `orl_`, `glot_`).
- **Esempi validi:**
  - `anat_orecchio_organo_corti`
  - `fisio_udito_riflesso_stapediale`
  - `aud_ipoacusia_endococleare_recruitment`
  - `degl_fasi_riflesso_faringeo`
  - `orl_laringe_paralisi_cordale_ricorrenziale`
  - `glot_fonetica_formanti_vocaliche`

---

## 4. Struttura JSON della Singola Scheda Atomica

### 4.1 Campi Obbligatori (Tutte le Materie)

| Campo | Tipo JSON | Descrizione |
| :--- | :--- | :--- |
| `id` | `string` | Identificativo univoco nel formato `<prefisso>_<argomento>_<sottoargomento>` (tutto minuscolo, senza spazi né accenti). |
| `materia` | `string` | Nome ufficiale della disciplina (`"Anatomia"`, `"Fisiologia"`, `"Audiologia"`, `"Deglutologia"`, `"ORL"`, `"Glottologia"`). |
| `macro_area` | `string` | Capitolo o compartimento tematico all'interno della materia (es. `"Orecchio Interno"`, `"Semeiotica Impedenzometrica"`, `"Biomeccanica Faringea"`). |
| `titolo` | `string` | Titolo descrittivo e leggibile della scheda atomica. |
| `fonte` | `string` | Riferimento bibliografico, linea guida ufficiale o manuale accademico di riferimento. |
| `concetti_chiave` | `string[]` | Array non vuoto di proposizioni sintetiche, autonome e verificabili che riassumono il nucleo teorico o clinico della scheda. |
| `terminologia` | `string[]` | Array di termini tecnici, sinonimi clinici, eponimi o acronimi associati all'argomento (utili anche per indicizzazione e matching semantico). |

### 4.2 Campi Opzionali Specifici per Materie Cliniche (`Audiologia`, `Deglutologia`, `ORL`)

| Campo | Tipo JSON | Descrizione |
| :--- | :--- | :--- |
| `esami_e_reperti` | `string[]` | *(Opzionale)* Array di indagini strumentali o test clinici pertinenti con l'indicazione del reperto atteso (es. `"Impedenzometria: Test di Metz positivo con differenziale soglia-riflesso <= 50 dB"`). |
| `valori_soglia` | `string[]` | *(Opzionale)* Array di cut-off normativi, range fisiologici o gradi di severità quantitativi (es. `"Riflesso stapediale fisiologico: 70–95 dB HL sopra soglia"`). |

### 4.3 Campo Relazionale Opzionale (`correlati`)

| Campo | Tipo JSON | Descrizione |
| :--- | :--- | :--- |
| `correlati` | `string[]` | *(Opzionale)* Array contenente gli `id` di altre schede della Knowledge Base correlate, **inclusi riferimenti cross-materia** tra schede cliniche e schede di Anatomia/Fisiologia/Glottologia. |

---

## 5. Esempio JSON Valido (Collegamento Cross-Materia Anatomia ↔ Audiologia)

Di seguito è riportato un esempio completo e conforme allo schema che mostra una scheda di **Anatomia** (`anat_orecchio_organo_corti`) e una scheda clinica di **Audiologia** (`aud_ipoacusia_endococleare_recruitment`) collegate reciprocamente tramite il campo `correlati`:

```json
[
  {
    "id": "anat_orecchio_organo_corti",
    "materia": "Anatomia",
    "macro_area": "Orecchio Interno e Coclea",
    "titolo": "Organo del Corti e Citoarchitettura delle Cellule Ciliate",
    "fonte": "Trattato di Anatomia Funzionale dell'Apparato Uditivo; Standring S., Gray's Anatomy (42nd Ed.)",
    "concetti_chiave": [
      "L'organo del Corti poggia sulla membrana basilare all'interno del dotto cocleare (scala media), bagnato dall'endolinfa ricca di ioni potassio (K+).",
      "È composto da una singola fila mediale di Cellule Ciliate Interne (CCI, circa 3.500), principali trasduttori sensoriali afferenti (95% delle fibre del ganglio spirale di Tipo I), e da tre-quattro file laterali di Cellule Ciliate Esterne (CCE, circa 12.000).",
      "Le CCE possiedono proprietà elettromotili mediate dalla proteina di membrana prestina e fungono da amplificatore cocleare attivo, affinando la selettività frequenziale (tuning) e comprimendo la dinamica acustica per i suoni a bassa intensità."
    ],
    "terminologia": [
      "Organo del Corti",
      "Cellule Ciliate Interne (CCI)",
      "Cellule Ciliate Esterne (CCE)",
      "Membrana basilare",
      "Membrana tectoria",
      "Prestina",
      "Amplificatore cocleare",
      "Tonotopia cocleare"
    ],
    "correlati": [
      "fisio_udito_trasduzione_meccanoelettrica",
      "aud_ipoacusia_endococleare_recruitment",
      "aud_diagnostica_otoemissioni_acustiche"
    ]
  },
  {
    "id": "aud_ipoacusia_endococleare_recruitment",
    "materia": "Audiologia",
    "macro_area": "Fisiopatologia Cocleare e Semeiotica Audiologica",
    "titolo": "Danno Endococleare delle CCE e Fenomeno del Recruitment",
    "fonte": "ASHA Practice Portal - Sensorineural Hearing Loss; Linee Guida SIO di Audiologia Clinica",
    "concetti_chiave": [
      "La perdita selettiva delle Cellule Ciliate Esterne (CCE) nell'organo del Corti abolisce il guadagno dell'amplificatore cocleare per gli stimoli deboli (innalzando la soglia audiometrica di 40-60 dB HL), mentre la risposta alle alte intensità mediata dalle CCI resta quasi invariata.",
      "Ne deriva il fenomeno del recruitment (ricrutamento di loudness): una crescita abnormemente rapida della sensazione soggettiva di intensità sonora al crescere della pressione acustica sopra la soglia patologica, con riduzione del campo dinamico uditivo.",
      "Sul piano riabilitativo e protesico, la presenza di recruitment richiede strategie di compressione dinamica non lineare (WDRC) e un attento bilanciamento dell'uscita massima (MPO) per evitare fastidio acustico."
    ],
    "terminologia": [
      "Recruitment",
      "Ipoacusia neurosensoriale cocleare",
      "Test di Metz",
      "Riduzione del campo dinamico",
      "SISI test",
      "WDRC (Wide Dynamic Range Compression)"
    ],
    "esami_e_reperti": [
      "Audiometria Tonale Liminare (PTA): ipoacusia neurosensoriale pura senza gap aereo-osseo (CA = CO).",
      "Impedenzometria (Riflessi Stapediali): Test di Metz positivo, con riflesso stapediale evocabile a intensità normali (80-90 dB HL) nonostante l'innalzamento della soglia tonale.",
      "ABR Neurodiagnostico @ 80 dB nHL: onde I, III e V presenti con latenze interpicco I-V fisiologiche, a esclusione di danno retrococleare."
    ],
    "valori_soglia": [
      "Differenziale soglia tonale - soglia riflesso stapediale (Test di Metz positivo): <= 50 dB SL (spesso <= 30-40 dB SL).",
      "Soglia fisiologica del riflesso stapediale nell'orecchio normoacusico: 70-95 dB HL (500-4000 Hz).",
      "Latenza interpicco I-V all'ABR per esclusione retrococleare: <= 4.2 ms."
    ],
    "correlati": [
      "anat_orecchio_organo_corti",
      "fisio_udito_riflesso_stapediale",
      "orl_orecchio_idrope_endolinfatica_meniere"
    ]
  }
]
```
