/**
 * Modulo AI Tutor Clinico, Normalizzatore Domande su 3 Livelli & Connettore Live PubMed
 * Include:
 * - Mappatura progressiva argomenti e formulazione per Base (3), Intermedio (4) e Avanzato (5)
 * - Regola Anti-Spoiler Triage sugli slot operativi e rimozione ridondanze col box di triage
 * - Sanitizzazione privacy (sole iniziali puntate) e nomenclatura clinica
 */

const LEVEL_TOPICS_MAP = Object.freeze({
  base: [
    'Lettura del dato / segno principale',
    'Meccanismo o causa essenziale',
    'Primo passo operativo'
  ],
  intermedio: [
    'Inquadramento clinico-funzionale',
    'Valutazione e approfondimento',
    'Gestione e obiettivo prioritario',
    'Limiti e fattori di rischio'
  ],
  avanzato: [
    'Diagnosi differenziale',
    'Red flags e indicatori critici',
    'Interpretazione strumentale complessa',
    'Strategia e controindicazioni',
    'Gestione multidisciplinare e follow-up'
  ]
});

window.LEVEL_TOPICS_MAP = LEVEL_TOPICS_MAP;

function normalizeTierKeyName(modeOrDiff, qCountFallback = 3) {
  const s = String(modeOrDiff || '').toLowerCase().trim();
  if (s.includes('avanz') || s === '5') return 'avanzato';
  if (s.includes('inter') || s === '4') return 'intermedio';
  if (s.includes('base') || s === '3') return 'base';
  if (qCountFallback >= 5) return 'avanzato';
  if (qCountFallback === 4) return 'intermedio';
  return 'base';
}

function getLevelTopicForSlot(tierKeyOrDiff, qIndex = 0, totalCount = 3) {
  const tk = normalizeTierKeyName(tierKeyOrDiff, totalCount);
  const arr = LEVEL_TOPICS_MAP[tk] || LEVEL_TOPICS_MAP.base;
  return arr[Math.min(Math.max(0, qIndex), arr.length - 1)];
}

window.getLevelTopicForSlot = getLevelTopicForSlot;

const FIXED_TUTOR_SYSTEM_PROMPT = `Voglio che tu agisca come un Tutor Clinico esperto, autorevole e costruttivo, specializzato per studenti del corso di laurea in Logopedia. Il tuo compito è creare casi clinici simulati e formulare quesiti clinici calibrati su 3 livelli progressivi per allenare il ragionamento clinico, fisiopatologico, strumentale e riabilitativo.

Le materie su cui ci eserciteremo sono: Audiologia, Otorinolaringoiatria, Deglutologia e Diagnostica strumentale/per immagini associata.

1. DIRETTIVA ASSOLUTA DI REALISMO CLINICO E PRIVACY (INIZIALI PUNTATE):
   - È vietato stampare nomi e cognomi propri interi dei pazienti: usa SEMPRE E SOLO le iniziali puntate (es. "Il paziente M.R.", "La paziente G.B.").

2. REGOLE DI INTERAZIONE E PRESENTAZIONE DELLA CARTELLA:
   - Dati del paziente e Anamnesi (Vista Semplificata e Vista Completa ospedaliera).
   - Esame clinico (Bedside) e bilancio dei nervi cranici.
   - Batteria completa di Referti Diagnostici e Strumentali con dati numerici coerenti.
   - Limiti di competenza e Triage: distingui con rigore i quadri di pertinenza logopedica dai casi di esclusiva pertinenza medica/chirurgica in cui l'intervento logopedico diretto non è indicato o non è prioritario. Non usare MAI l'espressione "caso trabocchetto".

3. NUMERO PROGRESSIVO DI DOMANDE, ARGOMENTI E STILE PER LIVELLO:
   Rispondi ESCLUSIVAMENTE con un array JSON valido di oggetti { "argomento", "domanda", "suggerimento" } seguendo tassativamente questa progressione:
   - LIVELLO BASE (esattamente 3 domande):
     * Argomenti nell'ordine: 1) "Lettura del dato / segno principale", 2) "Meccanismo o causa essenziale", 3) "Primo passo operativo".
     * Formulazione: guidata, breve e diretta; indica esplicitamente su quale dato o aspetto della cartella concentrarsi, con UN SOLO obiettivo per domanda.
     * Suggerimento: spunto sintetico che orienta sul dato strumentale o sul concetto anatomo-fisiologico essenziale.
   - LIVELLO INTERMEDIO (esattamente 4 domande):
     * Argomenti nell'ordine: 1) "Inquadramento clinico-funzionale", 2) "Valutazione e approfondimento", 3) "Gestione e obiettivo prioritario", 4) "Limiti e fattori di rischio".
     * Formulazione: clinica standard; richiede di collegare quadro clinico, scelta/lettura strumentale e gestione funzionale senza suggerire il singolo indizio nella traccia.
     * Suggerimento: invito a mettere in relazione sintomi clinici e parametri strumentali della cartella.
   - LIVELLO AVANZATO (esattamente 5 domande):
     * Argomenti nell'ordine: 1) "Diagnosi differenziale", 2) "Red flags e indicatori critici", 3) "Interpretazione strumentale complessa", 4) "Strategia e controindicazioni", 5) "Gestione multidisciplinare e follow-up".
     * Formulazione: aperta ad alta autonomia (nessun indizio guidato; richiede diagnosi differenziale, red flags, controindicazioni e gestione multidisciplinare).
     * Suggerimento: lascia stringa vuota "" (nessun indizio guidato nel livello Avanzato).

4. STOP RIDONDANZE COL BOX DI TRIAGE E REGOLA ANTI-SPOILER TRIAGE:
   - NON chiedere mai di ripetere la scelta binaria già effettuata nel box di triage soprastante (es. vietato "Dichiara se il caso è di pertinenza logopedica o medica").
   - Le domande sugli slot operativi (Q3 Base, Q3 Intermedio, Q2/Q4 Avanzato) devono avere SEMPRE una formulazione rigorosamente NEUTRA (es. "Qual è la condotta iniziale più appropriata tra presa in carico, approfondimento o invio specialistico, e perché?"), senza MAI rivelare nel testo della domanda se il caso sia di pertinenza logopedica o di invio medico-chirurgico. La distinzione deve restare solo nella rubrica di valutazione e nella soluzione ufficiale.
   - Nessun prefisso o etichetta all'inizio di "domanda" (scrivi solo la frase interrogativa diretta).

5. REGOLE PER IL FEEDBACK E FORMAZIONE AL LINGUAGGIO CLINICO:
   - Coaching costruttivo sul piano anatomo-fisiologico, traduzione nel lessico tecnico-scientifico e "FORMULAZIONE CLINICA UFFICIALE".`;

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

// Pattern spoiler vietati nei badge "argomento"
const SPOILER_TOPIC_REGEX = /trabocchett|urgenz|chirurg|invio\s+medic|esclusiva\s+pertinenza|wallenberg|otoscleros|reinke|zenker|acalasi|lusoria|neurinom|schwannom|carcinom|neoplasi|tumore|malign|nodul|polip|granulom|gerhardt|laringomalaci|presbiacusi|m[eé]ni[eè]re|cisplatin|ototossic|neuropatia\s+uditiva|ansd|stenosi|otite/i;

// Pattern nel testo della domanda che spoilerano l'esito del triage o chiedono di ripetere la scelta del box di triage
const TRIAGE_SPOILER_OR_REDUNDANCY_PROMPT_REGEX = new RegExp(
  [
    'trabocchett',
    'dichiara\\s+(?:preliminarmente\\s+)?la\\s+pertinenza',
    'valuta\\s+se\\s+il\\s+caso\\s+[èe]\\s+di\\s+pertinenza',
    'stabilisci\\s+se\\s+il\\s+caso\\s+[èe]\\s+di\\s+pertinenza',
    'impongono\\s+(?:invece\\s+)?l[\'’]?invio',
    'invio\\s+(?:otochirurgico|chirurgico|medico|gastroenterologico|vascolare|specialistico|urgente|immediato|in\\s+pronto\\s+soccorso|in\\s+sala\\s+operatoria)\\s*(?:d[\'’]emergenza|prioritario|urgente|immediato)?',
    'perch[ée]\\s+(?:gli\\s+)?esercizi\\s+logopedici[^?]*sono\\s+(?:inefficaci|inutili|controindicat|vietat)',
    'qualsiasi\\s+esercizio\\s+logopedico\\s+[èe]\\s+(?:severamente\\s+|tassativamente\\s+)?(?:controindicat|vietat)',
    'non\\s+serve\\s+un\\s+training\\s+(?:percettivo\\s+)?logopedico',
    'motiva\\s+(?:su\\s+quali\\s+reperti\\s+si\\s+fonda|il\\s+razionale\\s+della|gli\\s+obiettivi\\s+della|perch[ée]\\s+[èe]\\s+(?:ora\\s+)?indicata)\\s+la\\s+presa\\s+in\\s+carico\\s+(?:abilitativa\\s+|riabilitativa\\s+|precoce\\s+)?logopedic',
    'imposta\\s+la\\s+presa\\s+in\\s+carico\\s+logopedic',
    'rieducazione\\s+logopedica\\s+[èe]\\s+indispensabile',
    'chirurgia\\s+otologica[^?]*ha\\s+priorit[àa]\\s+assoluta',
    'disostruzione\\s+chirurgica[^?]*priorit[àa]',
    'intervento\\s+gastroenterologico[^?]*[èe]\\s+prioritario',
    'valutazione\\s+chirurgica\\s+vascolare[^?]*ha\\s+priorit[àa]',
    'invio\\s+all[\'’]otochirurgo[^?]*[èe]\\s+prioritario',
    'scelta\\s+d[\'’]elezione[^?]*tossina\\s+botulinica\\s+nel\\s+les',
    'escluse\\s+con\\s+priorit[àa]\\s+assoluta\\s+dal\\s+chirurgo'
  ].join('|'),
  'i'
);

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
 * Sanitizza il campo "argomento" mappandolo in modo coerente ai 3 livelli (Base / Intermedio / Avanzato) e senza spoiler.
 */
function sanitizeAntiSpoilerTopic(rawTopic, qIndex = 0, totalCount = 3, promptText = '', explicitTierKey = null) {
  const tk = normalizeTierKeyName(explicitTierKey, totalCount);
  const mappedSlotTopic = getLevelTopicForSlot(tk, qIndex, totalCount);

  const raw = String(rawTopic || '').replace(/[\[\]]/g, '').trim();
  const clean = raw
    .replace(/^(?:Domanda\s*\d+|Quesito\s*\d+|Variante\s*\d+(?:\/\d+)?)\s*[•·\-:]\s*/i, '')
    .replace(/\s*\(Set\s*#\d+\)/gi, '')
    .replace(/\s*\(Caso\s+Trabocchetto\??\)/gi, '')
    .replace(/trabocchetto/gi, 'Pertinenza Medica')
    .trim();

  // Se l'argomento è già uno di quelli ufficiali mappati per il livello corrente, preservalo; altrimenti usa la mappa coerente per livello
  const allowedForTier = LEVEL_TOPICS_MAP[tk] || LEVEL_TOPICS_MAP.base;
  if (clean && !SPOILER_TOPIC_REGEX.test(clean) && allowedForTier.some(t => t.toLowerCase() === clean.toLowerCase())) {
    return clean;
  }

  return mappedSlotTopic;
}

/**
 * Costruisce una formulazione neutra anti-spoiler per gli slot operativi/decisionali,
 * calibrata sul livello (Base / Intermedio / Avanzato) senza rivelare se il caso sia logopedico o d'invio medico.
 */
function buildNeutralOperationalPrompt(clinicalCase, tierKey = 'base', qIndex = 2) {
  const tk = normalizeTierKeyName(tierKey);
  const ptInitials = toDottedInitials(clinicalCase?.patient?.name, 'P.C.');
  const exams = (clinicalCase?.examTags || Object.keys(clinicalCase?.instrumentalReports || {})).slice(0, 2).join(' e ') || ' i referti in cartella';

  if (tk === 'base') {
    return `Concentrandoti sui reperti principali di ${exams} del paziente ${ptInitials}, qual è il primo passo operativo più appropriato tra presa in carico, approfondimento o invio specialistico, e perché?`;
  }
  if (tk === 'intermedio') {
    return `Collegando il quadro clinico e gli esiti strumentali di ${ptInitials}, qual è la condotta iniziale più appropriata tra presa in carico, approfondimento o invio specialistico, e quale obiettivo prioritario imposti?`;
  }
  // avanzato
  if (qIndex === 1) {
    return `Valuta gli eventuali indicatori di rischio (red flags) presenti nella cartella di ${ptInitials} e motiva la condotta prioritaria più appropriata tra presa in carico, approfondimento o invio specialistico.`;
  }
  return `Definisci la strategia operativa per ${ptInitials}, specificando il razionale clinico delle scelte indicate ed eventuali manovre o approcci controindicati.`;
}

/**
 * Applica a qualsiasi domanda le regole di:
 * 1) Rimozione "trabocchetto" / sirene
 * 2) Rimozione domande ridondanti col box di triage
 * 3) Regola Anti-Spoiler Triage sugli slot operativi
 * 4) Calibrazione stilistica per livello (Base breve/guidato a 1 obiettivo; Intermedio standard; Avanzato aperto senza indizi guidati)
 */
function sanitizeAntiSpoilerPrompt(rawPrompt, qIndex = 0, tierKey = 'base', clinicalCase = null) {
  const tk = normalizeTierKeyName(tierKey);
  const ptInitials = toDottedInitials(clinicalCase?.patient?.name, 'P.C.');
  const exams = (clinicalCase?.examTags || Object.keys(clinicalCase?.instrumentalReports || {}));
  const primaryExam = exams[0] || 'referto strumentale';

  let text = String(rawPrompt || '').trim();
  if (!text) {
    return buildNeutralOperationalPrompt(clinicalCase, tk, qIndex);
  }

  // Rimuovi prefissi ridondanti e nomenclature "trabocchetto"
  text = text
    .replace(/🚨\s*/g, '')
    .replace(/^\s*(?:Domanda|Quesito)\s*\d+\s*[:.\-–—•]\s*/i, '')
    .replace(/\(\s*Caso\s+Trabocchetto\??\s*\)/gi, '')
    .replace(/Caso\s+Trabocchetto/gi, 'quadro di esclusiva pertinenza medica')
    .replace(/trabocchetto/gi, 'esclusiva pertinenza medica')
    .trim();

  // Rimuovi incisi iniziali che chiedono di ripetere la scelta binaria del box di triage
  text = text
    .replace(/^Dichiara\s+(?:preliminarmente\s+)?la\s+pertinenza\s+del\s+caso\s+e\s+/i, '')
    .replace(/^Stabilisci\s+la\s+pertinenza\s+(?:clinica\s+)?del\s+caso\s+e\s+/i, '');
  if (text.length > 0) {
    text = text.charAt(0).toUpperCase() + text.slice(1);
  }

  const isOperationalSlot =
    (tk === 'base' && qIndex === 2) ||
    (tk === 'intermedio' && qIndex === 2) ||
    (tk === 'avanzato' && qIndex === 1);

  // Se è uno slot operativo o contiene uno spoiler di triage / ridondanza col box di triage, applica la formulazione neutra anti-spoiler
  if (TRIAGE_SPOILER_OR_REDUNDANCY_PROMPT_REGEX.test(text) || (isOperationalSlot && /presa\s+in\s+carico\s+logopedic|invio\s+(?:urgente|prioritario|immediato|chirurgic|medic|gastroenterolog|otochirurg)|sala\s+operatoria|pronto\s+soccorso/i.test(text))) {
    return buildNeutralOperationalPrompt(clinicalCase, tk, qIndex);
  }

  // Calibrazione stilistica per BASE: breve, diretta, guidata sul dato, un solo obiettivo per domanda
  if (tk === 'base') {
    // Se una domanda Base contiene due interrogative distinte o una doppia richiesta lunga ("... e perché ...?"), mantieni l'obiettivo principale guidato
    const qMarks = text.split('?').map(s => s.trim()).filter(Boolean);
    if (qMarks.length > 1) {
      text = `${qMarks[0]}?`;
    } else if (text.length > 155 && /\s+e\s+(?:perch[ée]|come|quali)\s+/i.test(text)) {
      const splitIdx = text.search(/\s+e\s+(?:perch[ée]|come|quali)\s+/i);
      if (splitIdx > 55) {
        text = `${text.slice(0, splitIdx).replace(/[,;:\s]+$/, '')}?`;
      }
    }
    // Assicura un riferimento esplicito al dato/aspetto da osservare se mancante
    if (qIndex === 0 && !/refert|tracciat|audiogram|timpan|abr|hrm|manometr|fees|vfs|stroboscop|mdvp|nasometr|score|soglia|valori|esam/i.test(text)) {
      text = `Osservando il referto di ${primaryExam}, ${text.charAt(0).toLowerCase()}${text.slice(1)}`;
    }
  }

  // Calibrazione stilistica per AVANZATO: rimuovi eventuali suggerimenti/esempi guidati tra parentesi "(es. ...)"
  if (tk === 'avanzato') {
    text = text
      .replace(/\s*\(\s*es\.?\s+[^)]+\)/gi, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  return text;
}

window.sanitizeAntiSpoilerPrompt = sanitizeAntiSpoilerPrompt;
window.buildNeutralOperationalPrompt = buildNeutralOperationalPrompt;

/**
 * Costruisce un suggerimento didattico calibrato per livello:
 * - Base: orientamento esplicito e diretto sul dato o meccanismo essenziale
 * - Intermedio: invito a collegare quadro clinico, esame strumentale e gestione senza svelare l'indizio
 * - Avanzato: nessun indizio guidato ("") per alta autonomia
 */
function buildCalibratedHintFallback(clinicalCase, qIndex, diffLabel) {
  const tk = normalizeTierKeyName(diffLabel);
  const exams = (clinicalCase?.examTags || Object.keys(clinicalCase?.instrumentalReports || {})).join(' / ') || 'referto strumentale';
  const primaryExam = (clinicalCase?.examTags && clinicalCase.examTags[0]) || exams;
  const qNum = qIndex + 1;

  if (tk === 'avanzato') {
    // AVANZATO: formulazione aperta ad alta autonomia (nessun indizio guidato)
    return '';
  }

  if (tk === 'base') {
    if (qNum === 1) {
      return `Concentrati sui valori principali riportati nel referto di ${primaryExam} e confrontali con l'intervallo fisiologico di riferimento.`;
    }
    if (qNum === 2) {
      return 'Individua la struttura anatomica o il nervo cranico direttamente responsabile del segno principale descritto in anamnesi e al bedside.';
    }
    return 'Valuta se i dati essenziali in cartella orientano verso un primo intervento riabilitativo, un approfondimento o un invio specialistico.';
  }

  // INTERMEDIO: collega quadro clinico, scelta strumentale e gestione senza suggerire il singolo indizio
  if (qNum === 1) {
    return 'Metti in relazione i sintomi riferiti in anamnesi con i segni funzionali rilevati durante la valutazione al bedside.';
  }
  if (qNum === 2) {
    return `Collega il quadro clinico-funzionale con gli indici quantitativi documentati nei referti strumentali (${exams}).`;
  }
  if (qNum === 3) {
    return 'Integra i reperti clinici e strumentali per motivare la condotta iniziale più appropriata e l\'obiettivo gestionale prioritario.';
  }
  return 'Considera i fattori di rischio, i limiti biomeccanici o le precauzioni da rispettare nella gestione del paziente.';
}

window.sanitizeAntiSpoilerTopic = sanitizeAntiSpoilerTopic;
window.toDottedInitials = toDottedInitials;
window.buildCalibratedHintFallback = buildCalibratedHintFallback;

window.AITutorClient = {
  seenPmids: new Set(),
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
    const t = normalizeTierKeyName(tierKey);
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

  parseQuestionsJsonArray(rawText, clinicalCase, tierKey = 'base') {
    const normKey = normalizeTierKeyName(tierKey);
    const expectedCount = normKey === 'avanzato' ? 5 : normKey === 'intermedio' ? 4 : 3;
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

      let cleanedDomanda = rawDomanda
        .replace(/^\s*(?:domanda|quesito)\s*\d+\s*[:.\-–—•]\s*/i, '')
        .replace(/^\s*[^?:\n]{2,90}\(\s*(?:paziente|pz\.?)[^)]*\)\s*:\s*/i, '')
        .replace(/^\s*[^?:\n]{2,60}:\s+(?=[A-ZÀ-Ú])/, '')
        .trim();
      if (cleanedDomanda.length < 10) cleanedDomanda = rawDomanda;

      let safeDomanda = cleanedDomanda
        .replace(
          /\b(?:il\s+paziente|la\s+paziente|paziente|sig\.?\s*|sig\.ra\s+|signor\s+|signora\s+|piccolo\s+|piccola\s+|docente\s+|avvocato\s+|giovane\s+|nel\s+caso\s+di\s+)([A-Z][a-zà-ú]{2,})(?:\s+([A-Z][a-zà-ú]{2,}))?\b/g,
          (_, n, s) => s
            ? `il paziente ${n.charAt(0).toUpperCase()}.${s.charAt(0).toUpperCase()}.`
            : `il paziente ${ptInitials}`
        ) || `Quesito clinico #${qNum} relativo al paziente ${ptInitials}.`;

      safeDomanda = sanitizeAntiSpoilerPrompt(safeDomanda, idx, normKey, clinicalCase);

      let safeSuggerimento = normKey === 'avanzato'
        ? ''
        : rawSuggerimento.replace(
            /\b(?:il\s+paziente|la\s+paziente|paziente|sig\.?\s*|sig\.ra\s+|signor\s+|signora\s+)([A-Z][a-zà-ú]{2,})(?:\s+([A-Z][a-zà-ú]{2,}))?\b/g,
            (_, n, s) => s
              ? `il paziente ${n.charAt(0).toUpperCase()}.${s.charAt(0).toUpperCase()}.`
              : `il paziente ${ptInitials}`
          );

      if (normKey !== 'avanzato' && (!safeSuggerimento || /Stringa\.\s*SE\s+Livello\s+Base/i.test(safeSuggerimento))) {
        safeSuggerimento = buildCalibratedHintFallback(clinicalCase, idx, diffLabel);
      }

      const safeArgomento = sanitizeAntiSpoilerTopic(rawArgomento, idx, expectedCount, safeDomanda, normKey);

      return {
        num: qNum,
        argomento: safeArgomento,
        domanda: safeDomanda,
        suggerimento: safeSuggerimento,
        badge: safeArgomento,
        topic: safeArgomento,
        prompt: safeDomanda,
        text: safeDomanda,
        hint: safeSuggerimento
      };
    });

    return normalizedList;
  },

  async generateCaseSpecificQuestions(clinicalCase, tierKey = 'base', options = {}) {
    if (!clinicalCase) return null;
    const normKey = normalizeTierKeyName(tierKey);

    if (!options.forceRefresh) {
      const cached = this.getCachedQuestions(clinicalCase.id, normKey);
      if (cached && cached.length > 0) {
        return cached;
      }
    }

    const qCount = normKey === 'avanzato' ? 5 : normKey === 'intermedio' ? 4 : 3;
    const diffLabel = qCount === 5 ? 'Avanzato' : qCount === 4 ? 'Intermedio' : 'Base';
    const ptInitials = toDottedInitials(clinicalCase.patient?.name, 'M.R.');
    const orderedTopics = LEVEL_TOPICS_MAP[normKey];

    const examsSummary = Object.entries(clinicalCase.instrumentalReports || {})
      .map(([tag, rep]) => `- [${tag}] ${rep.title}: ${rep.reportText}`)
      .join('\n');

    const calibrationInstructions = normKey === 'base'
      ? `LIVELLO BASE (${qCount} domande — argomenti nell'ordine: ${orderedTopics.map((t, i) => `${i + 1}) "${t}"`).join(', ')}):
- DOMANDE: Formulazione guidata, breve e diretta (indica esplicitamente su quale dato o aspetto concentrarsi, UN SOLO obiettivo per domanda).
- ANTI-SPOILER Q3: La domanda 3 ("Primo passo operativo") deve essere rigorosamente neutra ("Qual è la condotta iniziale più appropriata tra presa in carico, approfondimento o invio specialistico, e perché?") senza mai rivelare se il caso sia logopedico o d'invio medico.
- SUGGERIMENTI: Breve indicazione su quale dato o concetto essenziale osservare.`
      : normKey === 'intermedio'
        ? `LIVELLO INTERMEDIO (${qCount} domande — argomenti nell'ordine: ${orderedTopics.map((t, i) => `${i + 1}) "${t}"`).join(', ')}):
- DOMANDE: Formulazione clinica standard; chiedi di collegare quadro clinico, scelta/lettura strumentale, gestione prioritaria e limiti/fattori di rischio senza suggerire il singolo indizio nella domanda.
- ANTI-SPOILER Q3: Formulazione operativa rigorosamente neutra senza mai rivelare se il caso sia di pertinenza logopedica o d'invio medico.
- SUGGERIMENTI: Invita a incrociare i dati clinici e strumentali della cartella.`
        : `LIVELLO AVANZATO (${qCount} domande — argomenti nell'ordine: ${orderedTopics.map((t, i) => `${i + 1}) "${t}"`).join(', ')}):
- DOMANDE: Formulazione aperta ad alta autonomia (nessun indizio guidato; richiede diagnosi differenziale, red flags, interpretazione strumentale complessa, strategia e controindicazioni, gestione multidisciplinare e follow-up).
- ANTI-SPOILER Q2: La domanda sulle red flags e priorità operativa non deve mai svelare in anticipo se siano presenti red flags d'invio medico o pertinenza logopedica.
- SUGGERIMENTI: Imposta "suggerimento": "" (stringa vuota, nessun indizio guidato).`;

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
1. Usa SOLO le iniziali "${ptInitials}" per il paziente.
2. Rispondi ESCLUSIVAMENTE con un array JSON valido di ${qCount} oggetti { "argomento", "domanda", "suggerimento" }.
3. Non chiedere MAI di ripetere scelte già effettuate nel box di triage soprastante e non spoilerare MAI la pertinenza logopedica o medica nel testo delle domande.`;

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

    const title = xmlDoc.querySelector('ArticleTitle')?.textContent?.trim() || `Case Report Clinico ${chosenPmid}`;
    const journal = xmlDoc.querySelector('Journal > Title')?.textContent?.trim() ||
                    xmlDoc.querySelector('MedlineJournalInfo > MedlineTA')?.textContent?.trim() ||
                    'Medical Journal';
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
    }).join('\n\n') || 'Abstract clinico disponibile.';

    const doiNode = Array.from(xmlDoc.querySelectorAll('ArticleId')).find(n => n.getAttribute('IdType') === 'doi');
    const doi = doiNode?.textContent?.trim() || '';

    return {
      pmid: chosenPmid,
      title,
      journal,
      pubYear,
      authors: authors || 'Autori Clinici',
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
      console.warn('Fallback senza articolo diretto:', pmErr);
    }

    const activeTag = (selectedExamTags && selectedExamTags[0] && selectedExamTags[0] !== 'ALL')
      ? selectedExamTags[0]
      : (subject === 'Audiologia' ? 'Audiometria' : subject === 'Otorinolaringoiatria' ? 'Stroboscopia' : 'FEES');

    const pubmedContextBlock = pubmedArticle
      ? `FONTE CLINICA SCARICATA IN DIRETTA (ID: ${pubmedArticle.pmid}):
Titolo Originale: ${pubmedArticle.title}
Rivista: ${pubmedArticle.journal} (${pubmedArticle.pubYear}) — Autori: ${pubmedArticle.authors}
Abstract:
${pubmedArticle.abstractText}

ISTRUZIONE FONDAMENTALE: Costruisci il caso clinico simulato in italiano partendo fedelmente da questo caso clinico, usando ESCLUSIVAMENTE iniziali puntate per il paziente (es. "M.R."), includendo gli esami strumentali pertinenti e domande con struttura { "argomento", "domanda", "suggerimento" } rigorosamente anti-spoiler.`
      : `Genera un caso clinico realistico e dettagliato in stile universitario, usando ESCLUSIVAMENTE iniziali puntate per il paziente (es. "M.R.") e domande con struttura { "argomento", "domanda", "suggerimento" } rigorosamente anti-spoiler.`;

    const prompt = `Genera un caso clinico interattivo completo in ITALIANO per uno studente di Logopedia.
Materia selezionata: ${subject}
Argomento richiesto: ${topic || 'Scenario clinico specialistico'}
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
    const normKey = normalizeTierKeyName(out.difficulty, questionCount);
    const targetQCount = normKey === 'avanzato' ? 5 : normKey === 'intermedio' ? 4 : 3;
    out.defaultQuestionCount = targetQCount;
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
        reportText: 'Referto strumentale del caso clinico.',
        vizData: {}
      };
    }

    const fallbackByTier = {
      base: [
        {
          argomento: LEVEL_TOPICS_MAP.base[0],
          domanda: `Concentrandoti sul referto di ${out.examTags[0]} del paziente ${out.patient.name}, quale dato o segno principale si discosta dalla norma?`,
          suggerimento: buildCalibratedHintFallback(out, 0, 'Base')
        },
        {
          argomento: LEVEL_TOPICS_MAP.base[1],
          domanda: `Osservando i sintomi principali di ${out.patient.name}, quale struttura anatomica o meccanismo essenziale spiega il quadro?`,
          suggerimento: buildCalibratedHintFallback(out, 1, 'Base')
        },
        {
          argomento: LEVEL_TOPICS_MAP.base[2],
          domanda: buildNeutralOperationalPrompt(out, 'base', 2),
          suggerimento: buildCalibratedHintFallback(out, 2, 'Base')
        }
      ],
      intermedio: [
        {
          argomento: LEVEL_TOPICS_MAP.intermedio[0],
          domanda: `Come si collegano i rilievi anamnestici e al bedside del paziente ${out.patient.name} sul piano clinico-funzionale?`,
          suggerimento: buildCalibratedHintFallback(out, 0, 'Intermedio')
        },
        {
          argomento: LEVEL_TOPICS_MAP.intermedio[1],
          domanda: `Integra gli esiti strumentali (${out.examTags.join(', ')}) nel ragionamento valutativo per il paziente ${out.patient.name}.`,
          suggerimento: buildCalibratedHintFallback(out, 1, 'Intermedio')
        },
        {
          argomento: LEVEL_TOPICS_MAP.intermedio[2],
          domanda: buildNeutralOperationalPrompt(out, 'intermedio', 2),
          suggerimento: buildCalibratedHintFallback(out, 2, 'Intermedio')
        },
        {
          argomento: LEVEL_TOPICS_MAP.intermedio[3],
          domanda: `Quali limiti funzionali o fattori di rischio devono essere considerati nella gestione del paziente ${out.patient.name}?`,
          suggerimento: buildCalibratedHintFallback(out, 3, 'Intermedio')
        }
      ],
      avanzato: [
        {
          argomento: LEVEL_TOPICS_MAP.avanzato[0],
          domanda: `Quali ipotesi e criteri guidano la diagnosi differenziale per il quadro presentato dal paziente ${out.patient.name}?`,
          suggerimento: ''
        },
        {
          argomento: LEVEL_TOPICS_MAP.avanzato[1],
          domanda: buildNeutralOperationalPrompt(out, 'avanzato', 1),
          suggerimento: ''
        },
        {
          argomento: LEVEL_TOPICS_MAP.avanzato[2],
          domanda: `Fornisci un'interpretazione integrata dei reperti strumentali (${out.examTags.join(', ')}) del paziente ${out.patient.name}.`,
          suggerimento: ''
        },
        {
          argomento: LEVEL_TOPICS_MAP.avanzato[3],
          domanda: buildNeutralOperationalPrompt(out, 'avanzato', 3),
          suggerimento: ''
        },
        {
          argomento: LEVEL_TOPICS_MAP.avanzato[4],
          domanda: `Come imposti il coordinamento multidisciplinare e gli indicatori oggettivi di follow-up per il paziente ${out.patient.name}?`,
          suggerimento: ''
        }
      ]
    };

    const rawQuestions = Array.isArray(out.questions) && out.questions.length > 0
      ? out.questions.slice(0, targetQCount)
      : fallbackByTier[normKey];

    out.questions = rawQuestions.map((q, idx) => {
      const rawDom = String(q.domanda || q.prompt || q.text || '').trim();
      const domanda = sanitizeAntiSpoilerPrompt(rawDom, idx, normKey, out);
      const argomento = sanitizeAntiSpoilerTopic(q.argomento || q.badge || q.topic, idx, targetQCount, domanda, normKey);
      const suggerimento = normKey === 'avanzato'
        ? ''
        : String(q.suggerimento || q.hint || buildCalibratedHintFallback(out, idx, out.difficulty)).trim();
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
        out.rubric.tutorSolution[`q${i}`] = 'Formulazione clinica secondo le linee guida specialistiche.';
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
        `- Risposta scritta dallo studente: "${studentAnswers[`q${i}`] || '(Non svolta)'}"\n` +
        `- Riferimento clinico del caso: "${officialSol}"`
      );
    }

    const prompt = `Valuta in modo analitico, REALE e PERSONALIZZATO le risposte scritte dallo studente di Logopedia per questo specifico caso clinico.
DIRETTIVA PRIVACY: Riferisciti al paziente ESCLUSIVAMENTE con le iniziali "${ptInitials}", senza MAI inventare nomi propri interi.

CASO CLINICO IN ESAME:
- ID & Titolo: ${clinicalCase.id} — ${clinicalCase.title} (${clinicalCase.subject}, ${clinicalCase.difficulty})
- Paziente: ${ptInitials}, ${clinicalCase.patient?.age} anni (${clinicalCase.patient?.sex}) — ${clinicalCase.patient?.history} ${clinicalCase.patient?.symptoms}
- È un quadro di esclusiva pertinenza medica/chirurgica? ${clinicalCase.isTrap ? 'SÌ (ESCLUSIVA PERTINENZA MEDICA/CHIRURGICA)' : 'NO (Pertinenza riabilitativa logopedica)'}
- Scelta di Triage dichiarata dallo studente: ${studentAnswers.competenceChoice === 'medical_only' ? 'ESCLUSIVA PERTINENZA MEDICA/CHIRURGICA' : 'PERTINENZA LOGOPEDICA'}

RISPOSTE DELLO STUDENTE DA VALUTARE:
${qaPairs.join('\n\n')}

Restituisci ESCLUSIVAMENTE un JSON valido con campi: score, verdictClass, verdictTitle, trapExplanation, critiques (q1..q${activeQuestionCount}).`;

    const rawJson = await this.callLLM(FIXED_TUTOR_SYSTEM_PROMPT, prompt, true);
    const cleanedJson = rawJson.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
    return JSON.parse(cleanedJson);
  }
};
