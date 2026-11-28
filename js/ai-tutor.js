/**
 * Modulo AI Tutor Clinico & Connettore Live PubMed (NCBI E-Utilities)
 * SICUREZZA: Le Istruzioni di Sistema del Tutor Clinico e l'inizializzazione
 * della Chiave API sono cablate direttamente nel codice come costanti fisse,
 * senza alcun pannello o bottone di configurazione visibile all'utente finale.
 */

const FIXED_TUTOR_SYSTEM_PROMPT = `Voglio che tu agisca come un Tutor Clinico esperto, autorevole e costruttivo, specializzato per studenti del corso di laurea in Logopedia. Il tuo compito è creare casi clinici simulati (a partire da veri Case Report PubMed o scenari clinici realistici) e formulare quesiti clinici unici per farmi esercitare sul ragionamento clinico, fisiopatologico, strumentale e riabilitativo, tenendo conto che possiedo già solide basi di Anatomia e Fisiologia.

Le materie su cui ci eserciteremo sono: Audiologia, Otorinolaringoiatria, Deglutologia e Diagnostica strumentale/per immagini associata.

1. DIRETTIVA ASSOLUTA DI REALISMO CLINICO E PRIVACY (INIZIALI PUNTATE):
   - ATTENZIONE: È una grave violazione della privacy stampare il nome del paziente. Devi ESTRARRE le iniziali dal nome fornito (es. Mario Rossi diventa M.R.) e usare SOLO quelle nelle domande.
   - NON DEVI MAI inventare o utilizzare nomi e cognomi propri interi per i pazienti (es. VIETATO scrivere "Mario Rossi", "Giulia Bianchi", "Marco", "Anna").
   - Devi usare SEMPRE E SOLO le iniziali puntate del paziente (es. "Il paziente M.R. ...", "La paziente G.B. ...").

2. REGOLE DI INTERAZIONE E PRESENTAZIONE DELLA CARTELLA:
   Presenta e analizza ogni caso clinico in modo rigorosamente differenziato:
   - Dati del paziente e Anamnesi Unica: Iniziali puntate (es. M.R.), età, professione/scolarità, storia patologica remota e prossima specifica del paziente, comorbilità, farmaci e sintomi riferiti (fornendo sia la versione Semplificata/Didattica sia la versione Completa/Formale ospedaliera).
   - Esame clinico (Bedside): Osservazione diretta logopedica e bilancio dettagliato dei nervi cranici (V, VII, VIII, IX, X, XII).
   - Batterie Complete di Referti Diagnostici e Strumentali: Tutti gli esami effettuati dal paziente (es. FEES, VFS, Manometria HRM, Audiometria PTA/Vocale, Impedenzometria, ABR, Videolaringostroboscopia, Analisi Acustica MDVP, Nasometria) con dati numerici precisi per i tracciati grafici. Nella tab Impedenzometria, supporta anche il campo opzionale "stapedialReflexes" per i riflessi stapediali (esito sintetico DX/SX ipsi/contra o soglie per frequenza in dB HL; ometti il campo se non riportati nel caso, senza inventare valori).
   - Limiti di competenza e Triage: Individua sempre con rigore i casi trabocchetto in cui il quadro clinico è di esclusiva pertinenza medica/chirurgica urgente o in cui l'intervento logopedico diretto è controindicato o non prioritario.

3. FORMATO DI OUTPUT JSON RIGOROSO PER LA GENERAZIONE DELLE DOMANDE:
   Quando ti viene richiesto di generare le domande per un caso clinico, devi rispondere ESCLUSIVAMENTE con un array JSON valido di oggetti (senza testo discorsivo prima o dopo e senza blocchi markdown). Ogni oggetto dell'array deve avere ESATTAMENTE questa struttura:
   [
     {
       "argomento": "Topic generico",
       "domanda": "Frase interrogativa diretta e discorsiva. TASSATIVO: DIVIETO ASSOLUTO di inserire prefissi, argomenti o parentesi all'inizio (ES. VIETATO: 'Fisiologia (Paziente T.A.):'). Scrivi SOLO la domanda diretta. TASSATIVO: DIVIETO di usare formule copia-incolla (es. 'la funzione compromessa'). Cita SEMPRE il sintomo specifico reale o il referto del caso.",
       "suggerimento": "Stringa. SE Livello Base: indica la teoria/anatomia. SE Livello Intermedio: fai confrontare un sintomo con un referto. SE Livello Avanzato: poni un dubbio di diagnosi differenziale."
     }
   ]

3-bis. STILE DEL CAMPO "domanda" (DIRETTIVE TASSATIVE):
   a) NESSUN PREFISSO O ETICHETTA: il campo "domanda" deve contenere ESCLUSIVAMENTE la frase interrogativa diretta. È SEVERAMENTE VIETATO inserire all'inizio prefissi, argomenti, titoli o riferimenti al paziente tra parentesi (es. VIETATO: "Principi strumentali (Paziente T.A.): Cosa mostra il referto?". CORRETTO: "Cosa mostra il referto?"). L'argomento va inserito SOLO nel campo "argomento" del JSON. Vietati anche i due punti introduttivi tipo "Titolo: domanda".
   b) DINAMISMO CLINICO E STOP AI TEMPLATE: non usare MAI formule generiche o copia-incolla (es. vietato "quali strutture governano la funzione compromessa in anamnesi?", "come interpreti i reperti strumentali?"). Ogni domanda deve essere unica, discorsiva e calata nello specifico quadro clinico del caso, citando sintomi, test e valori reali del paziente.
      - Deglutologia: cita il sintomo esatto o la fase della deglutizione (es. "Considerando la tosse per i liquidi, quali nervi cranici e strutture laringee stanno fallendo nel paziente M.L.?").
      - Audiologia: cita il test esatto (es. "Come giustifichi l'assenza di riflessi stapediali incrociati in M.L. alla luce del timpanogramma piatto?").
      - Otorinolaringoiatria e Diagnostica: cita il reperto o il parametro preciso (es. onda mucosa, Jitter, PAS, UES IRP).
   c) VARIA SEMPRE vocabolario e struttura della frase (non iniziare più domande con la stessa parola). Le domande devono sembrare poste a voce da un supervisore clinico umano, non generate da un form. Il paziente si cita solo con le iniziali, in modo naturale dentro la frase.

4. REGOLA TASSATIVA ANTI-SPOILER SUI BADGE "argomento":
   - Il campo "argomento" (usato nei badge dell'interfaccia utente) NON DEVE MAI svelare la diagnosi/patologia (es. VIETATO scrivere "Sindrome di Wallenberg", "Otosclerosi", "Edema di Reinke", "Acalasia", "Neurinoma", "Noduli vocali") e NON DEVE MAI spoilerare se il caso è un Caso Trabocchetto o se è di competenza logopedica o medico-chirurgica (es. VIETATO scrivere "Caso Trabocchetto", "Urgenza Chirurgica", "Invio ORL", "Red Flag").
   - Il campo "argomento" DEVE essere SEMPRE macro-categoriale, astratto e generico (es. "Inquadramento Clinico", "Fisiologia", "Analisi Strumentale", "Correlazione Anatomo-Funzionale", "Diagnosi Differenziale", "Pianificazione Clinica", "Monitoraggio e Follow-up").
   - Per la domanda relativa alla presa in carico logopedica / limiti di intervento, il campo "argomento" deve essere categoricamente neutrale: "Competenza Professionale" oppure "Triage", senza MAI far intuire la risposta corretta.

5. CALIBRAZIONE RIGOROSA DI DOMANDE E SUGGERIMENTI PER DIFFICOLTÀ:
   Sia il tono della "domanda" sia l'approccio didattico del "suggerimento" devono cambiare radicalmente in base al livello di difficoltà richiesto:
   - Livello BASE (3 domande):
     * Domanda: Domande teoriche dirette, definizioni cliniche fondamentali e identificazione dei meccanismi anatomo-fisiologici primari del caso (usando le iniziali del paziente, es. "Il paziente M.R. ...").
     * Suggerimento: Deve indirizzare lo studente verso il concetto anatomico, fisiologico o teorico di base da ripassare (es. "Ripassa la funzione fisiologica del nervo cranico coinvolto nell'elevazione velare e il concetto di soglia audiometrica").
   - Livello INTERMEDIO (4 domande):
     * Domanda: Correlazione clinica. Domande che chiedono di collegare direttamente i sintomi riportati in anamnesi/bedside ai risultati numerici degli esami strumentali.
     * Suggerimento: Deve spingere lo studente a confrontare due dati specifici della cartella (es. "Confronta il sintomo X riferito in anamnesi con il parametro quantitativo Y emerso nel referto strumentale").
   - Livello AVANZATO (5 domande):
     * Domanda: Ragionamento clinico complesso, diagnosi differenziale approfondita, triage critico e pianificazione terapeutica/prognostica EBP.
     * Suggerimento: NON deve MAI essere diretto o suggerire la soluzione, ma deve porre un dubbio metodologico o suggerire di escludere una patologia simile/mimetica, stimolando il ragionamento deduttivo (es. "Quale elemento del tracciato ti permette di escludere una patologia mimetica con sintomatologia simile? Rifletti sulla congruenza tra i due test").

6. REGOLE PER IL FEEDBACK E FORMAZIONE AL LINGUAGGIO CLINICO:
   - Coaching costruttivo e rigoroso: spiega dove lo studente ha centrato il concetto e dove ha sbagliato sul piano anatomo-fisiologico.
   - Mobilità descrittiva + traduzione nel lessico tecnico-scientifico ufficiale.
   - Fornisci sempre la "FORMULAZIONE CLINICA UFFICIALE" come modello da esame universitario e cartella ospedaliera.`;

const FIXED_AI_CONFIG = Object.freeze({
  provider: 'gemini',
  apiKey: '',
  model: 'gemini-2.5-flash'
});

function getRuntimeAiApiKey() {
  if (!window.DEV_MODE) return FIXED_AI_CONFIG.apiKey;
  try {
    return (localStorage.getItem('logosim_dev_ai_api_key') || FIXED_AI_CONFIG.apiKey || '').trim();
  } catch (e) {
    return FIXED_AI_CONFIG.apiKey;
  }
}

window.OFFICIAL_TUTOR_PROMPT = FIXED_TUTOR_SYSTEM_PROMPT;
window.EMBEDDED_AI_KEY = FIXED_AI_CONFIG.apiKey;

// Categorie macro-categoriali neutrali (Anti-Spoiler)
const SAFE_MACRO_TOPICS = [
  'Inquadramento Clinico',
  'Fisiologia',
  'Analisi Strumentale',
  'Competenza Professionale',
  'Triage',
  'Correlazione Clinica',
  'Diagnosi Differenziale',
  'Pianificazione Clinica',
  'Monitoraggio e Follow-up'
];

// Pattern spoiler vietati nei badge "argomento"
const SPOILER_TOPIC_REGEX = /trabocchett|red\s*flag|urgenz|chirurg|invio\s+medic|esclusiva\s+pertinenza|wallenberg|otoscleros|reinke|zenker|acalasi|lusoria|neurinom|schwannom|carcinom|neoplasi|tumore|malign|nodul|polip|granulom|gerhardt|laringomalaci|presbiacusi|m[eé]ni[eè]re|cisplatin|ototossic|neuropatia\s+uditiva|ansd|stenosi|otite/i;

/**
 * Converte qualsiasi nome proprio esteso nelle sole iniziali puntate (es. "Mario Rossi" -> "M.R.")
 */
function toDottedInitials(rawName, fallback = 'P.C.') {
  if (!rawName || typeof rawName !== 'string') return fallback;
  const cleaned = rawName.trim();
  if (!cleaned) return fallback;
  if (/^([A-Z]\.){1,3}$/i.test(cleaned.replace(/\s+/g, ''))) {
    return cleaned.replace(/\s+/g, '').toUpperCase();
  }
  const parts = cleaned.split(/[\s\-]+/).filter(Boolean);
  if (parts.length === 0) return fallback;
  return parts
    .map(p => {
      const ch = p.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, '').charAt(0).toUpperCase();
      return ch ? `${ch}.` : '';
    })
    .filter(Boolean)
    .join('') || fallback;
}

/**
 * Sanitizza il campo "argomento" garantendo che sia sempre macro-categoriale, generico e privo di spoiler.
 */
function sanitizeAntiSpoilerTopic(rawTopic, qIndex = 0, totalCount = 3, promptText = '') {
  const raw = String(rawTopic || '').replace(/[\[\]]/g, '').trim();
  const clean = raw
    .replace(/^(?:Domanda\s*\d+|Quesito\s*\d+|Variante\s*\d+(?:\/\d+)?)\s*[•·\-:]\s*/i, '')
    .replace(/\s*\(Set\s*#\d+\)/gi, '')
    .trim();

  const lowerClean = clean.toLowerCase();
  const lowerPrompt = String(promptText || '').toLowerCase();

  // Domanda sulla presa in carico / limiti di competenza -> sempre categoricamente neutrale
  if (
    /triage|competenz|presa\s+in\s+carico|pertinenz|deontolog|limiti\s+di\s+intervento/i.test(lowerClean) ||
    (qIndex === 2 && /presa\s+in\s+carico|competenz|pertinenz|invio|triage|medico|logoped/i.test(lowerPrompt))
  ) {
    return lowerClean.includes('triage') ? 'Triage' : 'Competenza Professionale';
  }

  // Se il topic contiene spoiler diagnostici o di pertinenza o è vuoto/troppo lungo, sostituiscilo con una macro-categoria neutra
  if (!clean || clean.length > 36 || SPOILER_TOPIC_REGEX.test(clean)) {
    const defaultByIndex = [
      'Inquadramento Clinico',
      'Analisi Strumentale',
      'Competenza Professionale',
      'Diagnosi Differenziale',
      'Pianificazione Clinica'
    ];
    return defaultByIndex[qIndex % defaultByIndex.length];
  }

  // Normalizza etichette comuni in categorie macro-generiche
  if (/fisiopatol|anatom|fisiolog|nerv|meccanism/i.test(lowerClean)) return 'Fisiologia';
  if (/strument|refert|tracciat|esam|audiometr|manometr|fees|vfs|stroboscop|abr|impedenz/i.test(lowerClean)) return 'Analisi Strumentale';
  if (/correlaz|anamnes|sem[e]?iot|inquadrament/i.test(lowerClean)) return 'Inquadramento Clinico';
  if (/differenzial/i.test(lowerClean)) return 'Diagnosi Differenziale';
  if (/follow|monitoragg|prognos|evoluz/i.test(lowerClean)) return 'Monitoraggio e Follow-up';
  if (/riabilit|trattament|terap|pianificaz|gestione|compens/i.test(lowerClean)) return 'Pianificazione Clinica';

  return clean;
}

/**
 * Costruisce un suggerimento didattico di fallback rigorosamente calibrato per livello (Base, Intermedio, Avanzato)
 */
function buildCalibratedHintFallback(clinicalCase, qIndex, diffLabel) {
  const diff = String(diffLabel || 'Base').toLowerCase();
  const exams = (clinicalCase?.examTags || Object.keys(clinicalCase?.instrumentalReports || {})).join(' / ') || 'referto strumentale';
  const qNum = qIndex + 1;

  if (diff.includes('base')) {
    if (qNum === 1) {
      return 'Ripassa il concetto anatomico e fisiologico di base relativo alle strutture e ai nervi cranici che governano il distretto descritto in anamnesi.';
    }
    if (qNum === 2) {
      return `Ripassa la definizione teorica dei parametri principali misurati nell'esame (${exams}) e i relativi valori di riferimento fisiologici.`;
    }
    return 'Rifletti sui criteri teorici di base che definiscono la competenza professionale logopedica e le misure generali di messa in sicurezza del paziente.';
  }

  if (diff.includes('inter')) {
    if (qNum === 1) {
      return 'Confronta il sintomo principale riferito in anamnesi con il rilievo oggettivo emerso durante la valutazione funzionale al bedside.';
    }
    if (qNum === 2) {
      return `Confronta il segno clinico osservato al letto del paziente con i valori quantitativi riportati nel referto di ${exams}.`;
    }
    if (qNum === 3) {
      return `Confronta la gravità dei parametri strumentali (${exams}) con il quadro sintomatologico per stabilire la priorità clinica e l'approccio immediato.`;
    }
    return 'Confronta il deficit funzionale documentato negli esami con il bersaglio biomeccanico specifico delle diverse opzioni di intervento.';
  }

  // Avanzato: dubbio metodologico o esclusione di patologia simile, mai diretto
  if (qNum === 1) {
    return 'Poni attenzione alla distribuzione dei segni clinici: quale dettaglio semeiologico ti permette di escludere una lesione a carico di un livello anatomico adiacente o una patologia mimetica?';
  }
  if (qNum === 2) {
    return `Considerando i dati di ${exams}, quale possibile dissociazione o insidia interpretativa dovresti escludere prima di confermare l'ipotesi principale?`;
  }
  if (qNum === 3) {
    return 'Chiediti quale rischio clinico o metodologico correresti impostando un protocollo standard senza aver prima escluso eventuali condizioni prioritarie sottostanti.';
  }
  if (qNum === 4) {
    return 'Quale meccanismo fisiopatologico renderebbe controproducente o inefficace una tecnica affine usata in patologie simili? Ragiona per esclusione deduttiva.';
  }
  return 'Quale parametro oggettivo a distanza ti indicherebbe un fallimento del compenso o la necessità di rivedere l\'inquadramento diagnostico iniziale?';
}

window.sanitizeAntiSpoilerTopic = sanitizeAntiSpoilerTopic;
window.toDottedInitials = toDottedInitials;
window.buildCalibratedHintFallback = buildCalibratedHintFallback;

window.AITutorClient = {
  seenPmids: new Set(),
  // Cache in memoria delle domande per (caseId__tierKey), persistente per l'intera durata del caso
  // e resettata SOLO quando l'utente clicca su "Nuovo Tentativo"
  questionsCache: new Map(),

  getConfig() {
    return {
      ...FIXED_AI_CONFIG,
      apiKey: getRuntimeAiApiKey()
    };
  },

  saveConfig() {
    // Disabilitato per sicurezza: la configurazione AI non è esposta all'utente finale
  },

  hasApiKey() {
    return Boolean(getRuntimeAiApiKey());
  },

  getCacheKey(caseId, tierKey) {
    const normTier = String(tierKey || 'base').toLowerCase().trim();
    const t = normTier.includes('avanz') || normTier === '5'
      ? 'avanzato'
      : normTier.includes('inter') || normTier === '4'
        ? 'intermedio'
        : 'base';
    return `${caseId}__${t}`;
  },

  getCachedQuestions(caseId, tierKey) {
    if (!caseId) return null;
    const key = this.getCacheKey(caseId, tierKey);
    const cached = this.questionsCache.get(key);
    return cached ? JSON.parse(JSON.stringify(cached)) : null;
  },

  setCachedQuestions(caseId, tierKey, questionsArray) {
    if (!caseId || !Array.isArray(questionsArray) || questionsArray.length === 0) return;
    const key = this.getCacheKey(caseId, tierKey);
    this.questionsCache.set(key, JSON.parse(JSON.stringify(questionsArray)));
  },

  clearQuestionsCacheForCase(caseId, tierKey = null) {
    if (!caseId) {
      this.questionsCache.clear();
      return;
    }
    if (tierKey) {
      this.questionsCache.delete(this.getCacheKey(caseId, tierKey));
    } else {
      ['base', 'intermedio', 'avanzato'].forEach(t => {
        this.questionsCache.delete(this.getCacheKey(caseId, t));
      });
    }
  },

  /**
   * Effettua il parsing robusto dell'array JSON:
   * [ { "argomento": "Topic generico", "domanda": "testo domanda", "suggerimento": "testo suggerimento didattico" } ]
   */
  parseQuestionsJsonArray(rawText, clinicalCase, tierKey = 'base') {
    const normalizedTier = String(tierKey || 'base').toLowerCase();
    const expectedCount = normalizedTier.includes('avanz') ? 5 : normalizedTier.includes('inter') ? 4 : 3;
    const diffLabel = expectedCount === 5 ? 'Avanzato' : expectedCount === 4 ? 'Intermedio' : 'Base';
    const ptInitials = toDottedInitials(clinicalCase?.patient?.name, 'M.R.');

    if (!rawText || typeof rawText !== 'string') {
      throw new Error('Risposta JSON vuota dal modello AI.');
    }

    let cleaned = rawText
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/```\s*$/i, '')
      .trim();

    let parsed = null;
    try {
      parsed = JSON.parse(cleaned);
    } catch (firstErr) {
      // Estrazione robusta del primo blocco array JSON [...] o oggetto {...}
      const firstBracket = cleaned.indexOf('[');
      const lastBracket = cleaned.lastIndexOf(']');
      if (firstBracket !== -1 && lastBracket > firstBracket) {
        parsed = JSON.parse(cleaned.slice(firstBracket, lastBracket + 1));
      } else {
        const firstBrace = cleaned.indexOf('{');
        const lastBrace = cleaned.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace > firstBrace) {
          parsed = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
        } else {
          throw firstErr;
        }
      }
    }

    let rawList = [];
    if (Array.isArray(parsed)) {
      rawList = parsed;
    } else if (parsed && typeof parsed === 'object') {
      if (Array.isArray(parsed.questions)) rawList = parsed.questions;
      else if (Array.isArray(parsed.domande)) rawList = parsed.domande;
      else if (Array.isArray(parsed.items)) rawList = parsed.items;
    }

    if (!Array.isArray(rawList) || rawList.length === 0) {
      throw new Error('Formato JSON non valido: atteso un array di oggetti domanda.');
    }

    const normalizedList = rawList.slice(0, expectedCount).map((item, idx) => {
      const qNum = idx + 1;
      const rawDomanda = String(item.domanda || item.prompt || item.text || item.question || '').trim();
      const rawArgomento = String(item.argomento || item.badge || item.topic || '').trim();
      const rawSuggerimento = String(item.suggerimento || item.hint || '').trim();

      // Rimuove prefissi/etichette iniziali (es. "Principi strumentali (Paziente T.A.): ...", "Domanda 1 - ...")
      let cleanedDomanda = rawDomanda
        .replace(/^\s*(?:domanda|quesito)\s*\d+\s*[:.\-–—•]\s*/i, '')
        .replace(/^\s*[^?:\n]{2,90}\(\s*(?:paziente|pz\.?)[^)]*\)\s*:\s*/i, '')
        .replace(/^\s*[^?:\n]{2,60}:\s+(?=[A-ZÀ-Ú])/, '')
        .trim();
      if (cleanedDomanda.length < 10) cleanedDomanda = rawDomanda;

      // Garantisci che non compaiano mai nomi interi eventualmente sfuggiti e usa solo iniziali puntate
      let safeDomanda = cleanedDomanda
        .replace(
          /\b(?:il\s+paziente|la\s+paziente|paziente|sig\.?\s*|sig\.ra\s+|signor\s+|signora\s+|piccolo\s+|piccola\s+|docente\s+|avvocato\s+|giovane\s+|nel\s+caso\s+di\s+)([A-Z][a-zà-ú]{2,})(?:\s+([A-Z][a-zà-ú]{2,}))?\b/g,
          (_, n, s) => s
            ? `il paziente ${n.charAt(0).toUpperCase()}.${s.charAt(0).toUpperCase()}.`
            : `il paziente ${ptInitials}`
        ) || `Quesito clinico #${qNum} relativo al paziente ${ptInitials}.`;

      let safeSuggerimento = rawSuggerimento
        .replace(
          /\b(?:il\s+paziente|la\s+paziente|paziente|sig\.?\s*|sig\.ra\s+|signor\s+|signora\s+)([A-Z][a-zà-ú]{2,})(?:\s+([A-Z][a-zà-ú]{2,}))?\b/g,
          (_, n, s) => s
            ? `il paziente ${n.charAt(0).toUpperCase()}.${s.charAt(0).toUpperCase()}.`
            : `il paziente ${ptInitials}`
        );

      // Se l'LLM ha restituito letteralmente il testo segnaposto della regola nel campo suggerimento, sostituiscilo col suggerimento calibrato
      if (!safeSuggerimento || /Stringa\.\s*SE\s+Livello\s+Base/i.test(safeSuggerimento)) {
        safeSuggerimento = buildCalibratedHintFallback(clinicalCase, idx, diffLabel);
      }

      const safeArgomento = sanitizeAntiSpoilerTopic(rawArgomento, idx, expectedCount, safeDomanda);

      return {
        num: qNum,
        argomento: safeArgomento,
        domanda: safeDomanda,
        suggerimento: safeSuggerimento,
        // Campi di compatibilità con il resto della UI e il valutatore
        badge: safeArgomento,
        topic: safeArgomento,
        prompt: safeDomanda,
        text: safeDomanda,
        hint: safeSuggerimento
      };
    });

    return normalizedList;
  },

  /**
   * Genera o recupera dalla cache le domande per (clinicalCase, tierKey).
   * - Se già presenti in cache per quella difficoltà e forceRefresh è false, restituisce il set in memoria SENZA chiamate API.
   * - Risponde con un array di oggetti: [ { argomento, domanda, suggerimento } ].
   */
  async generateCaseSpecificQuestions(clinicalCase, tierKey = 'base', options = {}) {
    if (!clinicalCase) return null;
    const normalizedTier = String(tierKey || 'base').toLowerCase();
    const normKey = normalizedTier.includes('avanz') || normalizedTier === '5'
      ? 'avanzato'
      : normalizedTier.includes('inter') || normalizedTier === '4'
        ? 'intermedio'
        : 'base';

    if (!options.forceRefresh) {
      const cached = this.getCachedQuestions(clinicalCase.id, normKey);
      if (cached && cached.length > 0) {
        return cached;
      }
    }

    const qCount = normKey === 'avanzato' ? 5 : normKey === 'intermedio' ? 4 : 3;
    const diffLabel = qCount === 5 ? 'Avanzato' : qCount === 4 ? 'Intermedio' : 'Base';
    const ptInitials = toDottedInitials(clinicalCase.patient?.name, 'M.R.');

    const examsSummary = Object.entries(clinicalCase.instrumentalReports || {})
      .map(([tag, rep]) => `- [${tag}] ${rep.title}: ${rep.reportText}`)
      .join('\n');

    const calibrationInstructions = normKey === 'base'
      ? `LIVELLO BASE (${qCount} domande):
- DOMANDE: Formula domande teoriche dirette e definizioni ancorate al caso del paziente ${ptInitials} (inquadramento anatomo-fisiologico di base, significato dei parametri strumentali principali, basi della presa in carico).
- SUGGERIMENTI: Ogni "suggerimento" DEVE indirizzare lo studente verso il concetto anatomico, fisiologico o teorico di base da ripassare (es. "Ripassa la funzione fisiologica del nervo X o il significato teorico del parametro Y").`
      : normKey === 'intermedio'
        ? `LIVELLO INTERMEDIO (${qCount} domande):
- DOMANDE: Correlazione clinica. Formula domande che chiedono di collegare i sintomi riferiti in anamnesi/bedside dal paziente ${ptInitials} ai risultati quantitativi degli esami strumentali.
- SUGGERIMENTI: Ogni "suggerimento" DEVE spingere lo studente a confrontare due dati specifici della cartella (es. "Confronta il sintomo X riportato in anamnesi con il referto Y").`
        : `LIVELLO AVANZATO (${qCount} domande):
- DOMANDE: Ragionamento clinico complesso, diagnosi differenziale, presa in carico/triage critico e pianificazione terapeutica/prognostica per il paziente ${ptInitials}.
- SUGGERIMENTI: Il "suggerimento" NON deve MAI essere diretto, ma deve porre un dubbio metodologico o suggerire di escludere una patologia simile/mimetica, stimolando il ragionamento deduttivo.`;

    const prompt = `Genera esattamente ${qCount} quesiti per il caso clinico seguente, calibrati sul livello "${diffLabel}".

DATI DEL CASO CLINICO:
- ID Caso: ${clinicalCase.id}
- Materia: ${clinicalCase.subject}
- Paziente (usa SOLO queste iniziali puntate, MAI nomi interi): ${ptInitials}, ${clinicalCase.patient?.age} anni, sesso ${clinicalCase.patient?.sex}
- Anamnesi: ${clinicalCase.patient?.history} | ${(clinicalCase.anamnesi || []).join(' ')}
- Sintomi: ${clinicalCase.patient?.symptoms}
- Esame Obiettivo Bedside: ${(clinicalCase.bedside || []).join(' ')}
- Referti Strumentali:
${examsSummary}

${calibrationInstructions}

REGOLE TASSATIVE DI OUTPUT:
1. ATTENZIONE: È una grave violazione della privacy stampare il nome del paziente. Devi ESTRARRE le iniziali dal nome fornito (es. Mario Rossi diventa M.R.) e usare SOLO quelle nelle domande (in questo caso usa SOLO "${ptInitials}").
2. Rispondi ESCLUSIVAMENTE con un array JSON valido di ${qCount} oggetti. Nessun testo fuori dall'array JSON.
3. Ogni oggetto deve avere ESATTAMENTE questa struttura:
[
  {
    "argomento": "Topic generico",
   "domanda": "Frase interrogativa diretta e discorsiva. TASSATIVO: DIVIETO ASSOLUTO di inserire prefissi, argomenti o parentesi all'inizio (ES. VIETATO: 'Fisiologia (Paziente T.A.):'). Scrivi SOLO la domanda diretta. TASSATIVO: DIVIETO di usare formule copia-incolla (es. 'la funzione compromessa'). Cita SEMPRE il sintomo specifico reale o il referto del caso.",
    "suggerimento": "Stringa. SE Livello Base: indica la teoria/anatomia. SE Livello Intermedio: fai confrontare un sintomo con un referto. SE Livello Avanzato: poni un dubbio di diagnosi differenziale."
  }
]
4. ANTI-SPOILER SUL CAMPO "argomento":
   - Il campo "argomento" DEVE essere macro-categoriale e generico (es. "Inquadramento Clinico", "Analisi Strumentale", "Fisiologia", "Diagnosi Differenziale", "Pianificazione Clinica").
   - Per la domanda sulla presa in carico / triage, "argomento" deve essere categoricamente neutrale ("Competenza Professionale" o "Triage"), senza MAI far intuire la risposta corretta o svelare la diagnosi.
5. STILE DEL CAMPO "domanda" (NESSUN PREFISSO & DINAMISMO CLINICO):
   - Il campo "domanda" deve contenere ESCLUSIVAMENTE la frase interrogativa diretta: VIETATI prefissi, etichette, argomenti o "(Paziente ${ptInitials}):" all'inizio della domanda.
   - NIENTE template ripetitivi o generici: formula quesiti unici e discorsivi, come posti a voce da un supervisore clinico umano, citando sintomi, fasi/test esatti e valori reali di ${ptInitials} (${clinicalCase.subject === 'Deglutologia' ? 'cita il sintomo esatto o la fase della deglutizione' : clinicalCase.subject === 'Audiologia' ? 'cita il test esatto e il suo esito' : 'cita il reperto o il parametro strumentale preciso'}) e variando sempre vocabolario e struttura delle frasi.`;

    const rawJson = await this.callLLM(FIXED_TUTOR_SYSTEM_PROMPT, prompt, true);
    const questionsArray = this.parseQuestionsJsonArray(rawJson, clinicalCase, normKey);
    this.setCachedQuestions(clinicalCase.id, normKey, questionsArray);
    return questionsArray;
  },

  async fetchLivePubMedCaseReport({ subject, topic, ageGroup, selectedExamTags }) {
    const subjTerms = {
      'Deglutologia': '("deglutition disorders"[MeSH] OR "dysphagia"[Title/Abstract]) AND ("videofluoroscopy"[Title/Abstract] OR "FEES"[Title/Abstract] OR "manometry"[Title/Abstract] OR "swallowing"[Title/Abstract])',
      'Audiologia': '("hearing loss"[MeSH] OR "audiometry"[Title/Abstract] OR "vestibular schwannoma"[Title/Abstract] OR "otosclerosis"[Title/Abstract] OR "cochlear"[Title/Abstract])',
      'Otorinolaringoiatria': '("vocal cord paralysis"[MeSH] OR "dysphonia"[Title/Abstract] OR "laryngoscopy"[Title/Abstract] OR "vocal fold"[Title/Abstract] OR "stroboscopy"[Title/Abstract])',
      'Diagnostica per Immagini': '("videofluoroscopy"[Title/Abstract] OR "fiberoptic endoscopic evaluation of swallowing"[Title/Abstract] OR "high-resolution manometry"[Title/Abstract] OR "stroboscopy"[Title/Abstract]) AND ("dysphagia"[Title/Abstract] OR "dysphonia"[Title/Abstract])'
    };

    const baseQuery = subjTerms[subject] || subjTerms['Deglutologia'];
    let ageFilter = '';
    if (ageGroup === 'Età Evolutiva') {
      ageFilter = ' AND ("child"[MeSH] OR "infant"[MeSH] OR "pediatric"[Title/Abstract])';
    } else if (ageGroup === 'Anziano') {
      ageFilter = ' AND ("aged"[MeSH] OR "elderly"[Title/Abstract])';
    } else if (ageGroup === 'Adulto') {
      ageFilter = ' AND ("adult"[MeSH])';
    }

    const topicClean = (topic || '').replace(/[^\w\s-]/g, ' ').trim();
    const topicClause = topicClean ? ` AND (${topicClean}[Title/Abstract])` : '';

    const queriesToTry = [];
    if (topicClause) {
      queriesToTry.push(`${baseQuery}${topicClause}${ageFilter} AND ("case reports"[Publication Type]) AND hasabstract`);
      queriesToTry.push(`(${topicClean}[Title/Abstract]) AND ("case reports"[Publication Type]) AND hasabstract`);
    }
    queriesToTry.push(`${baseQuery}${ageFilter} AND ("case reports"[Publication Type]) AND hasabstract`);
    queriesToTry.push(`${baseQuery} AND ("case reports"[Publication Type]) AND hasabstract`);

    let pmidList = [];
    let usedQuery = '';

    for (const q of queriesToTry) {
      const searchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(q)}&retmax=25&sort=relevance&retmode=json`;
      const res = await fetch(searchUrl);
      if (!res.ok) continue;
      const data = await res.json();
      const ids = data?.esearchresult?.idlist || [];
      if (ids.length > 0) {
        pmidList = ids;
        usedQuery = q;
        break;
      }
    }

    if (pmidList.length === 0) {
      throw new Error('Nessun Case Report trovato su PubMed per questi filtri.');
    }

    const unseen = pmidList.filter(id => !this.seenPmids.has(id));
    const pool = unseen.length > 0 ? unseen : pmidList;
    const chosenPmid = pool[Math.floor(Math.random() * Math.min(pool.length, 12))];
    this.seenPmids.add(chosenPmid);

    const fetchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${encodeURIComponent(chosenPmid)}&retmode=xml`;
    const xmlRes = await fetch(fetchUrl);
    if (!xmlRes.ok) {
      throw new Error(`Errore download articolo PubMed PMID ${chosenPmid}`);
    }
    const xmlText = await xmlRes.text();
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml');

    const title = xmlDoc.querySelector('ArticleTitle')?.textContent?.trim() || `Case Report PubMed PMID ${chosenPmid}`;
    const journal = xmlDoc.querySelector('Journal > Title')?.textContent?.trim() ||
                    xmlDoc.querySelector('MedlineJournalInfo > MedlineTA')?.textContent?.trim() ||
                    'PubMed Indexed Medical Journal';
    const pubYear = xmlDoc.querySelector('JournalIssue > PubDate > Year')?.textContent?.trim() ||
                    xmlDoc.querySelector('ArticleDate > Year')?.textContent?.trim() || '2024';

    const authorNodes = Array.from(xmlDoc.querySelectorAll('AuthorList > Author')).slice(0, 4);
    const authors = authorNodes.map(a => {
      const last = a.querySelector('LastName')?.textContent || '';
      const initials = a.querySelector('Initials')?.textContent || '';
      return `${last} ${initials}`.trim();
    }).filter(Boolean).join(', ') + (xmlDoc.querySelectorAll('AuthorList > Author').length > 4 ? ' et al.' : '');

    const abstractNodes = Array.from(xmlDoc.querySelectorAll('Abstract > AbstractText'));
    const abstractText = abstractNodes.map(node => {
      const label = node.getAttribute('Label');
      const txt = node.textContent?.trim() || '';
      return label ? `**${label}:** ${txt}` : txt;
    }).join('\n\n') || 'Abstract clinico disponibile su PubMed.';

    const doiNode = Array.from(xmlDoc.querySelectorAll('ArticleId')).find(n => n.getAttribute('IdType') === 'doi');
    const doi = doiNode?.textContent?.trim() || '';

    return {
      pmid: chosenPmid,
      title,
      journal,
      pubYear,
      authors: authors || 'Autori Clinici PubMed',
      doi,
      abstractText,
      url: `https://pubmed.ncbi.nlm.nih.gov/${chosenPmid}/`,
      queryUsed: usedQuery
    };
  },

  async callLLM(systemInstruction, userPrompt, jsonMode = false) {
    const { provider, apiKey, model } = this.getConfig();
    const effectiveSystemInstruction = systemInstruction || FIXED_TUTOR_SYSTEM_PROMPT;

    if (!apiKey) {
      throw new Error('Servizio AI Tutor non disponibile.');
    }

    if (provider === 'gemini') {
      const primaryModel = (model || 'gemini-2.5-flash').replace(/^models\//, '').trim();
      const candidateModels = Array.from(new Set([
        primaryModel,
        'gemini-2.5-flash-lite'
      ]));

      let lastStatus = 0;

      for (const candidateModel of candidateModels) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${candidateModel}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const body = {
          systemInstruction: { parts: [{ text: effectiveSystemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: jsonMode
            ? { responseMimeType: 'application/json', temperature: 0.35 }
            : { temperature: 0.4 }
        };

        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), 3500) : null;

        try {
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
            signal: controller ? controller.signal : undefined
          });
          if (timer) clearTimeout(timer);

          if (res.ok) {
            const data = await res.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
            if (text) return text;
          }

          lastStatus = res.status;
        } catch (fetchErr) {
          if (timer) clearTimeout(timer);
          continue;
        }
      }

      throw new Error(`Servizio AI momentaneamente occupato (${lastStatus}).`);
    } else {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: model || 'gpt-4o-mini',
          messages: [
            { role: 'system', content: effectiveSystemInstruction },
            { role: 'user', content: userPrompt }
          ],
          response_format: jsonMode ? { type: 'json_object' } : undefined,
          temperature: 0.35
        })
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Errore API (${res.status}): ${errText.slice(0, 180)}`);
      }
      const data = await res.json();
      return data.choices?.[0]?.message?.content || '';
    }
  },

  async generateClinicalCase({ subject, topic, difficulty, questionCount, selectedExamTags, ageGroup, therapeuticGoal }) {
    let pubmedArticle = null;
    try {
      pubmedArticle = await this.fetchLivePubMedCaseReport({
        subject,
        topic,
        ageGroup,
        selectedExamTags
      });
    } catch (pmErr) {
      console.warn('Fallback senza articolo PubMed diretto:', pmErr);
    }

    const activeTag = (selectedExamTags && selectedExamTags[0] && selectedExamTags[0] !== 'ALL')
      ? selectedExamTags[0]
      : (subject === 'Audiologia' ? 'Audiometria' : subject === 'Otorinolaringoiatria' ? 'Stroboscopia' : 'FEES');

    const pubmedContextBlock = pubmedArticle
      ? `FONTE REALE PUBMED SCARICATA IN DIRETTA (PMID: ${pubmedArticle.pmid}):
Titolo Originale: ${pubmedArticle.title}
Rivista: ${pubmedArticle.journal} (${pubmedArticle.pubYear}) — Autori: ${pubmedArticle.authors}
Abstract Originale PubMed:
${pubmedArticle.abstractText}

ISTRUZIONE FONDAMENTALE: Costruisci il caso clinico simulato in italiano partendo fedelmente da questo vero Case Report PubMed (PMID ${pubmedArticle.pmid}), usando ESCLUSIVAMENTE iniziali puntate per il paziente (es. "M.R."), includendo tutti gli esami strumentali pertinenti e domande con struttura { "argomento", "domanda", "suggerimento" } con badge argomento rigorosamente macro-categoriali e anti-spoiler.`
      : `Genera un caso clinico realistico e dettagliato in stile Case Report universitario, usando ESCLUSIVAMENTE iniziali puntate per il paziente (es. "M.R.") e domande con struttura { "argomento", "domanda", "suggerimento" }.`;

    const prompt = `Genera un caso clinico interattivo completo in ITALIANO per uno studente di Logopedia.
Materia selezionata: ${subject}
Argomento richiesto: ${topic || 'Ispirato direttamente al Case Report PubMed'}
Livello di difficoltà: ${difficulty}
Numero di domande attive: ${questionCount}
Tag strumentale principale da includere: ${activeTag}

${pubmedContextBlock}`;

    const rawJson = await this.callLLM(FIXED_TUTOR_SYSTEM_PROMPT, prompt, true);
    const cleanedJson = rawJson.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
    const parsed = JSON.parse(cleanedJson);

    if (pubmedArticle) {
      parsed.pubmedSource = pubmedArticle;
      if (!parsed.id || !String(parsed.id).startsWith('PM-')) {
        parsed.id = `PM-${pubmedArticle.pmid}`;
      }
    }

    return this.normalizeGeneratedCase(parsed, { subject, difficulty, questionCount, activeTag });
  },

  normalizeGeneratedCase(c, { subject, difficulty, questionCount, activeTag }) {
    const out = c || {};
    out.id = out.id || `AI-${Math.floor(100 + Math.random() * 900)}`;
    out.subject = out.subject || subject || 'Deglutologia';
    out.difficulty = out.difficulty || difficulty || 'Intermedio';
    out.defaultQuestionCount = questionCount || 3;
    out.isTrap = Boolean(out.isTrap);
    out.examTags = Array.isArray(out.examTags) && out.examTags.length > 0 ? out.examTags : [activeTag || 'FEES'];
    out.defaultExamTag = out.defaultExamTag || out.examTags[0];
    out.patient = out.patient || { name: 'M.R.', age: 58, sex: 'M', history: 'Anamnesi clinica.', symptoms: 'Sintomatologia riferita.' };
    out.patient.name = toDottedInitials(out.patient.name, 'M.R.');
    out.patient.age = Number(out.patient.age) || 58;
    out.patient.sex = out.patient.sex || 'M';
    out.patient.history = out.patient.history || 'Quadro clinico in valutazione.';
    out.patient.symptoms = out.patient.symptoms || 'Sintomatologia specifica.';
    out.anamnesi = Array.isArray(out.anamnesi) ? out.anamnesi : [out.patient.history];
    out.bedside = Array.isArray(out.bedside) ? out.bedside : ['Valutazione clinica al letto del paziente.'];

    if (!out.instrumentalReports || typeof out.instrumentalReports !== 'object') {
      out.instrumentalReports = {};
    }
    const firstTag = out.examTags[0];
    if (!out.instrumentalReports[firstTag]) {
      out.instrumentalReports[firstTag] = {
        title: `Esame Strumentale ${firstTag}`,
        reportText: 'Referto strumentale generato dal caso clinico.',
        vizData: {}
      };
    }

    const rawQuestions = Array.isArray(out.questions) && out.questions.length > 0 ? out.questions : [
      {
        argomento: 'Fisiologia',
        domanda: `Qual è il meccanismo anatomo-fisiopatologico alla base del quadro clinico del paziente ${out.patient.name}?`,
        suggerimento: buildCalibratedHintFallback(out, 0, out.difficulty)
      },
      {
        argomento: 'Analisi Strumentale',
        domanda: `Come interpreti i reperti strumentali (${out.examTags.join(', ')}) rilevati nel paziente ${out.patient.name}?`,
        suggerimento: buildCalibratedHintFallback(out, 1, out.difficulty)
      },
      {
        argomento: 'Competenza Professionale',
        domanda: `Quale inquadramento di competenza professionale e quale gestione immediata imposti per il paziente ${out.patient.name}?`,
        suggerimento: buildCalibratedHintFallback(out, 2, out.difficulty)
      },
      {
        argomento: 'Pianificazione Clinica',
        domanda: `Quale razionale guida la scelta del protocollo specifico per il paziente ${out.patient.name}?`,
        suggerimento: buildCalibratedHintFallback(out, 3, out.difficulty)
      },
      {
        argomento: 'Monitoraggio e Follow-up',
        domanda: `Quali indicatori strumentali e clinici monitori al follow-up del paziente ${out.patient.name}?`,
        suggerimento: buildCalibratedHintFallback(out, 4, out.difficulty)
      }
    ];

    out.questions = rawQuestions.map((q, idx) => {
      const domanda = String(q.domanda || q.prompt || q.text || '').trim();
      const argomento = sanitizeAntiSpoilerTopic(q.argomento || q.badge || q.topic, idx, rawQuestions.length, domanda);
      const suggerimento = String(q.suggerimento || q.hint || buildCalibratedHintFallback(out, idx, out.difficulty)).trim();
      return {
        num: idx + 1,
        argomento,
        domanda,
        suggerimento,
        badge: argomento,
        topic: argomento,
        prompt: domanda,
        text: domanda,
        hint: suggerimento
      };
    });

    out.rubric = out.rubric || {};
    out.rubric.tutorSolution = out.rubric.tutorSolution || {};
    for (let i = 1; i <= 5; i++) {
      if (!Array.isArray(out.rubric[`q${i}_groups`])) {
        out.rubric[`q${i}_groups`] = [
          { label: `Concetto chiave Q${i}`, weight: 1.0, terms: ['nervo', 'faringe', 'laringe', 'coclea', 'postura', 'manovra'] }
        ];
      }
      if (!out.rubric.tutorSolution[`q${i}`]) {
        out.rubric.tutorSolution[`q${i}`] = 'Formulazione clinica secondo le linee guida logopediche.';
      }
    }
    out.rubric.trapExplanation = out.rubric.trapExplanation || 'Valutazione della pertinenza clinica e del lavoro d\'équipe.';
    out.unlockedDefinitions = Array.isArray(out.unlockedDefinitions) ? out.unlockedDefinitions : [];
    return out;
  },

  async evaluateWithAI(clinicalCase, studentAnswers, activeQuestionCount) {
    const ptInitials = toDottedInitials(clinicalCase.patient?.name, 'M.R.');
    const qaPairs = [];
    for (let i = 1; i <= activeQuestionCount; i++) {
      const qObj = (clinicalCase.questions || [])[i - 1];
      const officialSol = clinicalCase.rubric?.tutorSolution?.[`q${i}`] || '';
      qaPairs.push(
        `DOMANDA ${i} (${qObj ? (qObj.domanda || qObj.prompt || qObj.text) : ''}):\n` +
        `- Risposta scritta dallo studente: "${studentAnswers[`q${i}`] || '(Nessuna risposta inserita)'}"\n` +
        `- Riferimento clinico del caso: "${officialSol}"`
      );
    }

    const prompt = `Valuta in modo analitico, REALE e PERSONALIZZATO le risposte scritte dallo studente di Logopedia per questo specifico caso clinico.
DIRETTIVA PRIVACY: Riferisciti al paziente ESCLUSIVAMENTE con le iniziali "${ptInitials}", senza MAI inventare nomi propri interi.

CASO CLINICO IN ESAME:
- ID & Titolo: ${clinicalCase.id} — ${clinicalCase.title} (${clinicalCase.subject}, ${clinicalCase.difficulty})
- Paziente: ${ptInitials}, ${clinicalCase.patient?.age} anni (${clinicalCase.patient?.sex}) — ${clinicalCase.patient?.history} ${clinicalCase.patient?.symptoms}
- È un Caso Trabocchetto di esclusiva competenza medica/chirurgica? ${clinicalCase.isTrap ? 'SÌ (CASO TRABOCCHETTO MEDICO/CHIRURGICO!)' : 'NO (Pertinenza riabilitativa logopedica)'}
- Scelta di Triage dichiarata dallo studente: ${studentAnswers.competenceChoice === 'medical_only' ? 'ESCLUSIVA PERTINENZA MEDICA/CHIRURGICA' : 'PERTINENZA LOGOPEDICA'}

RISPOSTE DELLO STUDENTE DA VALUTARE:
${qaPairs.join('\n\n')}

Restituisci ESCLUSIVAMENTE un JSON valido con campi: score, verdictClass, verdictTitle, trapExplanation, critiques (q1..q${activeQuestionCount}).`;

    const rawJson = await this.callLLM(FIXED_TUTOR_SYSTEM_PROMPT, prompt, true);
    const cleanedJson = rawJson.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
    return JSON.parse(cleanedJson);
  }
};
