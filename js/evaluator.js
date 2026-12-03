/**
 * Motore di Valutazione Clinica Esplicativo + Equalizzazione su 3 Livelli (Base / Intermedio / Avanzato)
 * Include:
 * 1. Gestione risposte "Non svolta" (punteggio 0, badge neutro/grigio, sblocco completo soluzioni, concetti, errori da evitare e link Teoria)
 * 2. Soglie di valutazione differenziate per livello (Base tollerante sui 2 concetti chiave, Intermedio standard, Avanzato rigoroso su precisione terminologica e clinica)
 * 3. Analisi costruttiva di errori commessi ed errori clinici da evitare + rimandi diretti alla Knowledge Base di Teoria
 * 4. Tabella "Dal tuo linguaggio descrittivo -> Al Lessico Tecnico Logopedico" e "📋 FORMULAZIONE CLINICA UFFICIALE"
 */

window.sanitizeUiTriageText = function sanitizeUiTriageText(rawText) {
  if (!rawText) return '';
  let out = String(rawText);
  out = out
    .replace(/🚨\s*/g, '🩺 ')
    .replace(/ATTENZIONE\s*[-–—:]\s*CASO\s+TRABOCCHETTO(?:\s+D['’]EMERGENZA)?\s*!?\s*/gi, 'PRIORITÀ MEDICO-CHIRURGICA / INVIO SPECIALISTICO: ')
    .replace(/\(\s*Caso\s+Trabocchetto(?:\s+con\s+Red\s+Flags)?\s*\)/gi, '(Invio Specialistico Prioritario)')
    .replace(/CASO\s+TRABOCCHETTO\s+DI\s+ESCLUSIVA\s+PERTINENZA/gi, 'QUADRO DI ESCLUSIVA PERTINENZA')
    .replace(/CASO\s+TRABOCCHETTO\s+DI\s+/gi, 'QUADRO DI ')
    .replace(/Caso\s+Trabocchetto\s+di\s+/gi, 'Quadro di ')
    .replace(/Caso\s+Trabocchetto\s+Medico\s*\/\s*Chirurgico/gi, 'Esclusiva Pertinenza Medica / Chirurgica')
    .replace(/CASO\s+TRABOCCHETTO\s+MEDICO\s*\/\s*CHIRURGICO/gi, 'ESCLUSIVA PERTINENZA MEDICA / CHIRURGICA')
    .replace(/Caso\s+Trabocchetto\s+(?:Critico|Medico|Oncologico\s+ORL|ORL|d['’]Emergenza(?:\s+Vitale(?:\s+Assoluta)?)?)/gi, 'Quadro di Esclusiva Pertinenza Medica / Chirurgica')
    .replace(/CASO\s+TRABOCCHETTO/g, 'ESCLUSIVA PERTINENZA MEDICA')
    .replace(/Caso\s+Trabocchetto/gi, 'Esclusiva Pertinenza Medica')
    .replace(/Casi\s+Trabocchetto/gi, 'Casi di Esclusiva Pertinenza Medica')
    .replace(/casi\s+trabocchetto/gi, 'casi di esclusiva pertinenza medica')
    .replace(/del\s+Trabocchetto/gi, 'della Pertinenza Medica')
    .replace(/Trabocchetti/g, 'Esclusiva Pertinenza Medica')
    .replace(/trabocchetti/gi, 'casi di esclusiva pertinenza medica')
    .replace(/trabocchetto/gi, 'esclusiva pertinenza medica')
    .replace(/🩺\s*🩺\s*/g, '🩺 ');
  return out;
};

window.ClinicalEvaluator = {
  sanitizeUiTriageText: window.sanitizeUiTriageText,

  formatMarkdown(text) {
    if (!text) return '';
    const cleaned = window.sanitizeUiTriageText(text);
    return String(cleaned)
      .replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>')
      .replace(/\*\*/g, '');
  },

  escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  },

  resolveValidKbRef(kbRef) {
    if (!kbRef || typeof kbRef !== 'string') return null;
    const cleanRef = kbRef.trim();
    if (!cleanRef) return null;
    const kbMap = window.KNOWLEDGE_BASE_MAP instanceof Map ? window.KNOWLEDGE_BASE_MAP : null;
    if (kbMap && kbMap.size > 0) {
      if (!kbMap.has(cleanRef)) return null;
      const card = kbMap.get(cleanRef);
      return { id: cleanRef, title: (card && card.titolo) ? String(card.titolo).trim() : '' };
    }
    return { id: cleanRef, title: '' };
  },

  findFallbackKbRefsForQuestion(clinicalCase, groups = [], maxRefs = 2) {
    const cards = Array.isArray(window.KNOWLEDGE_BASE_CARDS) ? window.KNOWLEDGE_BASE_CARDS : [];
    if (cards.length === 0) return [];
    const subj = String(clinicalCase?.subject || '').toLowerCase();
    const subjTokens = subj.includes('audio')
      ? ['audiolog', 'fisiolog', 'anatom']
      : subj.includes('deglut')
        ? ['deglutolog', 'fisiolog', 'anatom']
        : subj.includes('otorino') || subj.includes('orl')
          ? ['otorino', 'orl', 'anatom', 'fisiolog']
          : ['fisiolog', 'anatom', 'deglutolog', 'otorino', 'audiolog'];

    const searchTerms = [];
    (groups || []).forEach(g => {
      (g.terms || []).forEach(t => {
        const cleanT = String(t || '').toLowerCase().trim();
        if (cleanT.length >= 4) searchTerms.push(cleanT);
      });
    });

    const scored = [];
    cards.forEach(card => {
      if (!card || !card.id) return;
      const mat = String(card.materia || '').toLowerCase();
      const hay = `${card.titolo || ''} ${card.macro_area || ''} ${(card.terminologia || []).join(' ')}`.toLowerCase();
      let score = 0;
      if (subjTokens.some(st => mat.includes(st))) score += 2;
      searchTerms.forEach(term => {
        if (hay.includes(term)) score += 3;
      });
      if (score >= 4) {
        scored.push({ id: card.id, title: String(card.titolo || card.id).trim(), score });
      }
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, maxRefs).map(s => ({ id: s.id, title: s.title }));
  },

  TIER_EVAL_PROFILES: {
    base: {
      tierKey: 'base',
      label: 'Base',
      minArgChars: 20,
      essentialConceptsTarget: 2,
      lexicalImprecisionPenalty: 0,
      mistakePenaltyPts: 10,
      falseAlarmPenaltyPts: 12,
      failedTrapCap: 25,
      passThreshold: 60,
      excellentThreshold: 80,
      warnThreshold: 40
    },
    intermedio: {
      tierKey: 'intermedio',
      label: 'Intermedio',
      minArgChars: 40,
      essentialConceptsTarget: null,
      lexicalImprecisionPenalty: 0,
      mistakePenaltyPts: 15,
      falseAlarmPenaltyPts: 18,
      failedTrapCap: 25,
      passThreshold: 70,
      excellentThreshold: 85,
      warnThreshold: 50
    },
    avanzato: {
      tierKey: 'avanzato',
      label: 'Avanzato',
      minArgChars: 65,
      essentialConceptsTarget: null,
      lexicalImprecisionPenalty: 0.12,
      mistakePenaltyPts: 20,
      falseAlarmPenaltyPts: 24,
      failedTrapCap: 20,
      passThreshold: 78,
      excellentThreshold: 90,
      warnThreshold: 58
    }
  },

  getTierProfile(tierKeyOrDiff) {
    const raw = String(tierKeyOrDiff || 'base').toLowerCase().trim();
    if (raw.includes('avanz') || raw === '5') return this.TIER_EVAL_PROFILES.avanzato;
    if (raw.includes('inter') || raw === '4') return this.TIER_EVAL_PROFILES.intermedio;
    return this.TIER_EVAL_PROFILES.base;
  },

  /**
   * Riconosce risposte non valutabili ("Non svolta"):
   * vuote, puntini ("."), simboli, "boh", "non lo so", placeholder o frammenti troppo brevi.
   */
  isNonEvaluableAnswer(rawText) {
    const clean = String(rawText || '').trim();
    if (!clean) return true;
    const compactLower = clean
      .toLowerCase()
      .replace(/[.,;:!?…\-–—_'"`()[\]{}/\\|+*#@~^<>]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!compactLower) return true;

    const lettersOnly = compactLower.replace(/[^a-zà-öø-ÿ]/gi, '');
    if (lettersOnly.length < 6) return true;
    if (clean.length < 10) return true;

    // Caratteri ripetuti (es. "aaaaaaaa", "........")
    if (/^([a-zà-öø-ÿ])\1{4,}$/i.test(lettersOnly)) return true;

    // Espressioni esplicite di rinuncia / placeholder non valutabili
    const giveUpRegex = /^(?:boh+|bho+|bo+|mah+|eh+|hm+|non\s+lo\s+so(?:\s+proprio)?|non\s+saprei(?:\s+rispondere|\s+dire)?|non\s+so(?:\s+rispondere|\s+cosa\s+scrivere)?|non\s+ne\s+ho\s+idea|nessuna\s+idea|non\s+ricordo|non\s+rispondo|passo(?:\s+la\s+domanda)?|salto(?:\s+la\s+domanda)?|skip|nulla|niente|vuot[oa]|nessuna\s+risposta|n\s*d|n\s*a|test(?:\s+di\s+prova|\s+prova)?|prova(?:\s+test)?|qwerty\w*|asdf\w*|zxcv\w*|ok|si|sì|no)$/i;
    if (giveUpRegex.test(compactLower)) return true;

    return false;
  },

  COLLOQUIAL_LEXICON_MAP: [
    {
      triggers: ["pomo d'adamo", "tenere su la laringe", "mantenere sollevata la laringe", "tenere alta la gola", "prolungare l'elevazione"],
      colloquial: "Tenere su la laringe / pomo d'Adamo durante la deglutizione",
      technical: "Manovra di Mendelsohn (prolungamento volontario dell'escursione antero-superiore del complesso io-laringeo)"
    },
    {
      triggers: ["valvola", " anello muscolare", "bocca dell'esofago", "ingresso dell'esofago"],
      colloquial: "Valvola / ingresso dell'esofago che non si apre",
      technical: "Mancato rilasciamento dello Sfintere Esofageo Superiore (UES / muscolo cricofaringeo)"
    },
    {
      triggers: ["cibo che scivola prima", "cade prima", "scende prima di ingoiare", "cade giù prima"],
      colloquial: "Il liquido/cibo scivola giù prima di deglutire",
      technical: "Caduta pre-deglutitoria (spillage prematuro) per deficit del sigillo glossopalatale e ritardo d'innesco del riflesso faringeo"
    },
    {
      triggers: ["abbassare il mento", "testa in giù", "mento verso il petto", "piegare la testa in avanti", "abbassare il capo"],
      colloquial: "Abbassare il mento verso il petto / piegare la testa in avanti",
      technical: "Postura di compenso a capo flesso anteriore (Chin-Tuck)"
    },
    {
      triggers: ["girare la testa", "voltare la testa", "girare il capo"],
      colloquial: "Girare la testa da un lato",
      technical: "Postura di compenso a capo ruotato verso il lato leso/paretico (esclusione del seno piriforme omolaterale)"
    },
    {
      triggers: ["sollevare la testa da sdraiato", "guardare le dita dei piedi", "alzare la testa dal letto"],
      colloquial: "Alzare la testa da sdraiato guardando i piedi",
      technical: "Esercizio di Shaker (rinforzo isometrico/isotonico della muscolatura sopraioidea)"
    },
    {
      triggers: ["punta della lingua tra i denti", "tenere la lingua tra gli incisivi", "mordere la punta della lingua", "trattenere la lingua"],
      colloquial: "Deglutire tenendo la punta della lingua tra i denti",
      technical: "Manovra di Masako (Tongue-Hold Maneuver, reclutamento del costrittore faringeo superiore a secco)"
    },
    {
      triggers: ["spingere forte con la lingua", "ingoiare con forza", "spingere sul palato"],
      colloquial: "Ingoiare spingendo forte la lingua contro il palato",
      technical: "Deglutizione Forzata (Effortful Swallow, incremento della pressione propulsiva a pistone della base lingua)"
    },
    {
      triggers: ["cibo fermo in gola", "rimane in gola", "incollato in gola", "resta nelle sacche"],
      colloquial: "Il cibo rimane fermo/incollato in gola",
      technical: "Ristagno faringeo post-deglutitorio (nelle vallecole glosso-epiglottiche e/o nei seni piriformi)"
    },
    {
      triggers: ["va di traverso", "entra nelle vie respiratorie", "finisce nei polmoni", "va nella trachea"],
      colloquial: "Il bolo va di traverso / entra in trachea",
      technical: "Penetrazione endolaringea (sopraglottica) o Aspirazione endotracheale (sottoglottica, scala PAS)"
    },
    {
      triggers: ["bolle nell'acqua", "tubicino nell'acqua", "soffiare nella cannuccia"],
      colloquial: "Fare le bolle col tubicino/cannuccia nell'acqua",
      technical: "Esercizio a Tratto Vocale Semi-Occluso (SOVTE) a resistenza idrica (Lax Vox / Water Resistance Therapy)"
    },
    {
      triggers: ["corda ferma", "non si muove", "bloccata"],
      colloquial: "La corda vocale è ferma / bloccata",
      technical: "Fissità / immobilità dell'emicorda vocale (in posizione paramediana, intermedia o mediana)"
    },
    {
      triggers: ["non vibra", "ferma quando parla", "mucosa rigida"],
      colloquial: "La corda non vibra alla luce",
      technical: "Assenza dell'onda mucosa stroboscopica (silenzio stroboscopico da infiltrazione degli strati profondi)"
    },
    {
      triggers: ["suoni forti danno fastidio", "rimbomba", "urla dà fastidio"],
      colloquial: "I suoni forti rimbombano e danno fastidio",
      technical: "Fenomeno del Recruitment cocleare (restringimento del campo dinamico da danno delle Cellule Ciliate Esterne)"
    },
    {
      triggers: ["più alzo il volume meno capisce", "ad alto volume peggiora", "crolla se alzo la voce"],
      colloquial: "Più si alza il volume e meno il paziente capisce le parole",
      technical: "Fenomeno del Roll-Over paradossale all'audiometria vocale (indice di desincronizzazione neurale retrococleare)"
    }
  ],

  getReferencePitfallsForQuestion(clinicalCase, rubric, qNum, qCount, triggeredMistakes = [], qObj = null) {
    const triggeredSet = new Set(
      (triggeredMistakes || []).map(m => String(m.why || m.where || '').toLowerCase().trim())
    );
    const pitfalls = [];

    const declarativeRules = Array.isArray(rubric?.specificMistakes)
      ? rubric.specificMistakes
      : (Array.isArray(clinicalCase?.specificMistakes)
          ? clinicalCase.specificMistakes
          : (Array.isArray(clinicalCase?.rubric?.specificMistakes) ? clinicalCase.rubric.specificMistakes : []));

    declarativeRules.forEach(rule => {
      if (!rule || !rule.why) return;
      const rawQ = String(rule.q ?? 'any').trim().toLowerCase();
      let matchesSlot = false;
      if (rawQ === 'any' || rawQ === 'all' || rawQ === '*') {
        // Associa regole generali allo slot operativo/strategico per non ripeterle identiche su ogni domanda
        const opSlot = qCount === 3 ? 3 : qCount === 4 ? 3 : 4;
        matchesSlot = (qNum === opSlot);
      } else {
        const qMatch = rawQ.match(/^q?(\d+)$/i);
        const ruleQNum = qMatch ? parseInt(qMatch[1], 10) : null;
        matchesSlot = (ruleQNum === qNum);
      }
      if (!matchesSlot) return;
      const sig = String(rule.why || rule.where || '').toLowerCase().trim();
      if (triggeredSet.has(sig)) return;
      pitfalls.push({
        summary: window.sanitizeUiTriageText(rule.where || '')
          .replace(/^Hai\s+(?:attribuito|interpretato|consigliato|proposto|inquadrato|associato|pensato|impostato|incluso|indicato|scelto|confuso)\s+/i, 'Evitare di attribuire/impostare: '),
        why: window.sanitizeUiTriageText(rule.why || ''),
        kb_ref: rule.kb_ref || null
      });
    });

    if (pitfalls.length > 0) return pitfalls;

    // Fallback didattico sintetico per i casi Demo legacy privi di specificMistakes dichiarativi su ogni singolo quesito
    const topicLower = String(qObj?.argomento || qObj?.badge || '').toLowerCase();
    const isTrap = Boolean(clinicalCase?.isTrap);
    if (isTrap && (/operativ|triage|red\s*flag|priorit|gestione|strategi/i.test(topicLower) || qNum === 3)) {
      pitfalls.push({
        summary: 'Avviare esercizi logopedici diretti senza prima inviare il paziente alla valutazione medico-chirurgica prioritaria.',
        why: window.sanitizeUiTriageText(
          rubric?.trapExplanation ||
          clinicalCase?.rubric?.trapExplanation ||
          'In presenza di indicatori critici (Red Flags) medici o chirurgici, il trattamento riabilitativo diretto va differito dopo l\'inquadramento specialistico.'
        ),
        kb_ref: null
      });
    } else if (/strument|dato|lettura|valutazion/i.test(topicLower)) {
      pitfalls.push({
        summary: 'Interpretare un singolo indice strumentale in modo isolato senza confrontarlo con i valori normativi e col quadro clinico.',
        why: 'La corretta lettura semeiologica richiede sempre il confronto tra dato quantitativo, soglia fisiologica di riferimento e segni osservati al bedside.',
        kb_ref: null
      });
    } else if (/meccanism|causa|fisiolog|inquadrament|differenzial/i.test(topicLower)) {
      pitfalls.push({
        summary: 'Confondere l\'effetto sintomatico superficiale con la sede anatomo-funzionale primaria della lesione.',
        why: 'Distinguere sempre il livello anatomico e neurofisiologico effettivamente coinvolto rispetto ai distretti rimasti integri.',
        kb_ref: null
      });
    } else {
      pitfalls.push({
        summary: 'Applicare manovre o compensi generici non calibrati sulla specifica biomeccanica o fisiopatologia documentata.',
        why: 'Ogni indicazione operativa o riabilitativa deve agire in modo mirato sul meccanismo funzionale alterato, evitando sovraccarichi o compensi maladattivi.',
        kb_ref: null
      });
    }
    return pitfalls;
  },

  evaluateSubmission(clinicalCase, studentAnswers, activeQuestionCount = 3, requestedTier = null) {
    const tierData = (window.getCaseTierData && clinicalCase)
      ? window.getCaseTierData(clinicalCase, requestedTier || activeQuestionCount)
      : null;
    const rubric = tierData ? tierData.rubric : clinicalCase.rubric;
    const qCount = tierData ? tierData.count : activeQuestionCount;
    const tierKey = tierData ? tierData.tierKey : (qCount === 3 ? 'base' : qCount === 4 ? 'intermedio' : 'avanzato');
    const profile = this.getTierProfile(tierKey);
    const questionsList = (tierData ? tierData.questions : (clinicalCase.questions || [])).slice(0, qCount);
    const norm = (str) => (str || '').toLowerCase().trim();

    // Filtra le risposte non valutabili prima di cercare errori specifici (così "." o "boh" non attivano falsi match)
    const sanitizedAnswersForMistakes = {};
    const unansweredMap = {};
    let unansweredCount = 0;

    for (let i = 1; i <= qCount; i++) {
      const rawAns = String(studentAnswers?.[`q${i}`] || '').trim();
      const isUnanswered = this.isNonEvaluableAnswer(rawAns);
      unansweredMap[`q${i}`] = isUnanswered;
      if (isUnanswered) {
        unansweredCount += 1;
        sanitizedAnswersForMistakes[`q${i}`] = '';
      } else {
        sanitizedAnswersForMistakes[`q${i}`] = rawAns;
      }
    }

    const specificMistakes = this.detectSpecificMistakes(clinicalCase, sanitizedAnswersForMistakes, rubric, qCount);
    const evalsByQ = {};
    let totalRatioSum = 0;
    const allLexicalTranslations = [];

    for (let i = 1; i <= qCount; i++) {
      const rawAns = String(studentAnswers?.[`q${i}`] || '').trim();
      const ansText = norm(rawAns);
      const isUnanswered = Boolean(unansweredMap[`q${i}`]);
      const qObj = questionsList[i - 1] || null;
      const rawGroups = (rubric && rubric[`q${i}_groups`]) || [];
      const groups = rawGroups.map(g => ({
        ...g,
        label: window.sanitizeUiTriageText(g.label || '')
      }));

      const qMistakes = isUnanswered
        ? []
        : specificMistakes.filter(m => m.q === i || m.q === `q${i}`);
      const pitfallsToAvoid = this.getReferencePitfallsForQuestion(clinicalCase, rubric, i, qCount, qMistakes, qObj);

      let groupEval;
      let lexicalUpgrades = [];

      if (isUnanswered) {
        groupEval = {
          hits: [],
          misses: groups.map(g => g.label),
          hitItems: [],
          missItems: groups.map(g => ({ label: g.label, kb_ref: g.kb_ref ? String(g.kb_ref).trim() : null })),
          allItems: groups.map(g => ({ label: g.label, kb_ref: g.kb_ref ? String(g.kb_ref).trim() : null })),
          paraphraseNotes: [],
          paraphraseItems: [],
          ratio: 0,
          isPartialSingleGroup: false,
          matchedDistinctCount: 0,
          hasArgumentativeLength: false,
          usedOnlyColloquial: false
        };
      } else {
        // Ricerca strettamente legata alla risposta fornita (con tolleranza incrociata tra Q3/Q4 solo se ENTRAMBE sono state svolte)
        const canCrossCheckQ3Q4 = (i === 3 || i === 4) && qCount >= 4 && !unansweredMap.q3 && !unansweredMap.q4;
        const searchScope = canCrossCheckQ3Q4
          ? `${norm(studentAnswers.q3)} ${norm(studentAnswers.q4)}`
          : ansText;

        groupEval = this.evaluateConceptGroups(searchScope, ansText, groups, profile);
        lexicalUpgrades = this.findLexicalUpgrades(ansText, groupEval.paraphraseItems);

        // Nel livello Avanzato si applica rigore sulla precisione terminologica se lo studente usa solo perifrasi colloquiali
        if (profile.tierKey === 'avanzato' && lexicalUpgrades.length > 0 && groupEval.ratio > 0) {
          groupEval.ratio = Math.max(0.25, Math.min(0.84, groupEval.ratio - profile.lexicalImprecisionPenalty));
          groupEval.terminologyPenaltyApplied = true;
        }

        lexicalUpgrades.forEach(u => allLexicalTranslations.push(u));
      }

      totalRatioSum += groupEval.ratio;
      const qScore = isUnanswered ? 0 : Math.round(groupEval.ratio * 100);
      const qStatus = isUnanswered
        ? 'unanswered'
        : (qMistakes.length > 0 || qScore < profile.warnThreshold)
          ? 'error'
          : (qScore >= profile.passThreshold ? 'pass' : 'partial');
      const qStatusLabel = isUnanswered
        ? 'Non svolta'
        : qStatus === 'pass'
          ? 'Corretta'
          : qStatus === 'partial'
            ? 'Parziale'
            : 'Da rivedere';

      const officialSolRaw = String(
        (rubric && rubric.tutorSolution && (rubric.tutorSolution[`q${i}`] || rubric.tutorSolution[i])) || ''
      ).replace(/\[Variante\s+Didattica(?:\s+Avanzata)?\]\s*/gi, '').trim();

      evalsByQ[`q${i}`] = {
        isUnanswered,
        status: qStatus,
        statusLabel: qStatusLabel,
        score: qScore,
        hits: groupEval.hits,
        hitItems: groupEval.hitItems,
        allItems: groupEval.allItems,
        paraphraseNotes: groupEval.paraphraseNotes,
        lexicalUpgrades,
        misses: groupEval.misses,
        missItems: groupEval.missItems,
        pitfallsToAvoid,
        ratio: groupEval.ratio,
        critique: this.buildConstructiveCritique({
          qNum: i,
          clinicalCase,
          ansText: rawAns,
          isUnanswered,
          profile,
          groupEval,
          lexicalUpgrades,
          qMistakes,
          pitfallsToAvoid,
          officialSolution: window.sanitizeUiTriageText(officialSolRaw),
          competenceChoice: studentAnswers?.competenceChoice,
          isTrap: Boolean(clinicalCase.isTrap),
          qObj
        })
      };
    }

    const allUnanswered = unansweredCount === qCount;
    let overallScore = qCount > 0 ? Math.round((totalRatioSum / qCount) * 100) : 0;
    if (allUnanswered) {
      overallScore = 0;
    }

    const studentSaidMedicalTrap = studentAnswers?.competenceChoice === 'medical_only';
    const isTrap = Boolean(clinicalCase.isTrap);
    const isCorrectChoice = isTrap ? studentSaidMedicalTrap : !studentSaidMedicalTrap;

    const rawTrapExplanation = (rubric && rubric.trapExplanation) || clinicalCase.rubric?.trapExplanation || '';
    const cleanTrapExplanation = window.sanitizeUiTriageText(rawTrapExplanation);

    const competenceEvaluation = {
      isTrap,
      studentChoice: studentAnswers?.competenceChoice || 'speech_therapy',
      isCorrectChoice,
      actualRelevanceTitle: isTrap
        ? '🩺 Esclusiva Pertinenza Medica / Chirurgica (Invio specialistico prioritario)'
        : '✅ Effettiva Pertinenza Logopedica (Presa in carico / co-gestione riabilitativa indicata)',
      studentVerdictTitle: isCorrectChoice
        ? (isTrap
            ? '✓ Triage Deontologico Corretto: Hai riconosciuto l\'Esclusiva Pertinenza Medica / Specialistica!'
            : '✓ Inquadramento Corretto: Il caso è di effettiva pertinenza logopedica!')
        : (isTrap
            ? '⚠️ Errore Critico di Triage: Quadro di Esclusiva Pertinenza Medica non riconosciuto (Red Flags ignorate)!'
            : '⚠️ Errore di Triage (Invio Improprio): Il caso rientrava nella pertinenza logopedica!'),
      explanation: isTrap
        ? (cleanTrapExplanation || 'Questo quadro clinico presenta priorità mediche o chirurgiche che richiedono valutazione specialistica: l\'intervento logopedico diretto non è indicato o non è prioritario.')
        : `Questo paziente presenta un disordine funzionale di competenza logopedica (${clinicalCase.therapeuticCategory || 'Trattamento riabilitativo e strategie compensatorie'}). La corretta condotta professionale prevede la presa in carico valutativa/riabilitativa logopedica diretta o la co-gestione clinica.`
    };

    let trapOutcome = 'ok';
    let verdictClass = 'verdict-pass';
    let verdictTitle = 'Ottima Prova — Inquadramento Clinico Centrato e Corretto';

    if (allUnanswered && isCorrectChoice) {
      verdictClass = 'verdict-neutral';
      verdictTitle = 'Prova Non Svolta (0/100) — Soluzioni Ufficiali e Schede di Teoria Sbloccate';
    } else if (isTrap && !studentSaidMedicalTrap) {
      trapOutcome = 'failed_trap';
      verdictClass = 'verdict-fail';
      verdictTitle = 'Errore Critico di Triage — Mancato Riconoscimento dell\'Esclusiva Pertinenza Medica';
      overallScore = allUnanswered ? 0 : Math.min(overallScore, profile.failedTrapCap);
    } else if (!isTrap && studentSaidMedicalTrap && clinicalCase.id !== 'AUD-01') {
      trapOutcome = 'false_alarm';
      verdictClass = allUnanswered ? 'verdict-fail' : 'verdict-warn';
      verdictTitle = 'Errore di Triage — Invio Specialistico Improprio su Caso di Pertinenza Logopedica';
      overallScore = allUnanswered ? 0 : Math.max(25, overallScore - profile.falseAlarmPenaltyPts);
    } else if (specificMistakes.length > 0) {
      overallScore = Math.max(10, overallScore - specificMistakes.length * profile.mistakePenaltyPts);
      if (overallScore < profile.warnThreshold) {
        verdictClass = 'verdict-fail';
        verdictTitle = 'Imprecisioni Cliniche Rilevanti — Rivediamo i Meccanismi Anatomo-Funzionali';
      } else {
        verdictClass = 'verdict-warn';
        verdictTitle = 'Inquadramento con Errori Specifici — Meccanismi da Correggere';
      }
    } else if (allUnanswered) {
      verdictClass = 'verdict-neutral';
      verdictTitle = 'Prova Non Svolta (0/100) — Soluzioni Ufficiali e Schede di Teoria Sbloccate';
    } else if (overallScore < 25) {
      verdictClass = 'verdict-fail';
      verdictTitle = 'Valutazione Insufficiente — Concetti Clinici Chiave Assenti';
    } else if (overallScore < profile.warnThreshold) {
      verdictClass = 'verdict-fail';
      verdictTitle = `Inquadramento Insufficiente (Livello ${profile.label}) — Concetti Essenziali da Consolidare`;
    } else if (overallScore < profile.passThreshold) {
      verdictClass = 'verdict-warn';
      verdictTitle = `Inquadramento Parziale (Livello ${profile.label}) — Concetti Raggiunti in Modo Incompleto`;
    } else if (overallScore < profile.excellentThreshold) {
      verdictClass = 'verdict-pass';
      verdictTitle = `Buona Risoluzione Clinica (Livello ${profile.label}) — Concetti Chiave Riconosciuti`;
    } else {
      verdictClass = 'verdict-pass';
      verdictTitle = `Ottima Prova Clinica (Livello ${profile.label}) — Padronanza Fisiopatologica e Lessicale Piena`;
    }

    return {
      score: overallScore,
      tierKey,
      tierProfile: profile,
      unansweredCount,
      allUnanswered,
      activeQuestionCount: qCount,
      questions: questionsList,
      verdictClass,
      verdictTitle,
      trapOutcome,
      trapExplanation: cleanTrapExplanation,
      competenceEvaluation,
      specificMistakes,
      lexicalTranslations: allLexicalTranslations,
      evalsByQ
    };
  },

  evaluateConceptGroups(searchScope, directAnsText, groups, profile = null) {
    const tierProfile = profile || this.TIER_EVAL_PROFILES.intermedio;
    const isBase = tierProfile.tierKey === 'base';
    const isAvanzato = tierProfile.tierKey === 'avanzato';

    const hits = [];
    const misses = [];
    const hitItems = [];
    const missItems = [];
    const allItems = [];
    const paraphraseNotes = [];
    const paraphraseItems = [];

    if (!groups || groups.length === 0) {
      return {
        hits: [],
        misses: [],
        hitItems: [],
        missItems: [],
        allItems: [],
        paraphraseNotes: [],
        paraphraseItems: [],
        ratio: 0,
        isPartialSingleGroup: false,
        matchedDistinctCount: 0,
        hasArgumentativeLength: false
      };
    }

    const cleanDirect = (directAnsText || '').trim();
    const hasArgumentativeLength = cleanDirect.length >= tierProfile.minArgChars;
    let totalDistinctMatchedRoots = new Set();
    let primaryTechnicalHitsCount = 0;
    let hasPartialSingleGroup = false;

    const ultraGenericRoots = new Set([
      'nerv', 'muscol', 'pazient', 'suon', 'esam', 'trattament', 'riabilit',
      'logoped', 'controllo', 'valutazion', 'deficit', 'lesione', 'fisiopatolog',
      'strumental', 'migliorament', 'recupero'
    ]);

    groups.forEach(group => {
      const groupKbRef = group.kb_ref ? String(group.kb_ref).trim() : null;
      allItems.push({ label: group.label, kb_ref: groupKbRef });

      const rawMatchedTerms = (group.terms || []).filter(t => searchScope.includes(t.toLowerCase()));
      const distinctTerms = Array.from(new Set(rawMatchedTerms.map(t => t.toLowerCase())));
      distinctTerms.forEach(t => totalDistinctMatchedRoots.add(t));

      const specificMatchedTerms = distinctTerms.filter(t => !ultraGenericRoots.has(t));
      const primaryTerm = group.terms && group.terms[0] ? group.terms[0].toLowerCase() : '';
      if (primaryTerm && searchScope.includes(primaryTerm)) {
        primaryTechnicalHitsCount += 1;
      }

      if (groups.length === 1) {
        const isFullSingleGroupMatch = isBase
          ? (hasArgumentativeLength && (specificMatchedTerms.length >= 1 || distinctTerms.length >= 2))
          : isAvanzato
            ? (hasArgumentativeLength && distinctTerms.length >= 3 && specificMatchedTerms.length >= 2)
            : (hasArgumentativeLength && (distinctTerms.length >= 3 || (distinctTerms.length >= 2 && specificMatchedTerms.length >= 1)));

        if (isFullSingleGroupMatch) {
          hits.push(group.label);
          hitItems.push({ label: group.label, kb_ref: groupKbRef });
        } else if (distinctTerms.length >= 1) {
          hasPartialSingleGroup = true;
          misses.push(group.label);
          missItems.push({ label: group.label, kb_ref: groupKbRef });
        } else {
          misses.push(group.label);
          missItems.push({ label: group.label, kb_ref: groupKbRef });
        }
      } else {
        const isValidGroupHit = isBase
          ? (specificMatchedTerms.length >= 1 || distinctTerms.length >= 1)
          : isAvanzato
            ? (hasArgumentativeLength && (specificMatchedTerms.length >= 1 && (distinctTerms.length >= 2 || (primaryTerm && searchScope.includes(primaryTerm))))) || (specificMatchedTerms.length >= 2)
            : (specificMatchedTerms.length >= 1 || distinctTerms.length >= 2 || (distinctTerms.length === 1 && hasArgumentativeLength));

        if (isValidGroupHit) {
          hits.push(group.label);
          hitItems.push({ label: group.label, kb_ref: groupKbRef });
          if (primaryTerm && !searchScope.includes(primaryTerm) && rawMatchedTerms[0]) {
            paraphraseNotes.push(
              `Hai espresso efficacemente il concetto con <em>"${rawMatchedTerms[0]}"</em>.`
            );
            paraphraseItems.push({
              studentExpr: rawMatchedTerms[0],
              officialLabel: group.label
            });
          }
        } else {
          if (distinctTerms.length > 0) hasPartialSingleGroup = true;
          misses.push(group.label);
          missItems.push({ label: group.label, kb_ref: groupKbRef });
        }
      }
    });

    let ratio = hits.length / groups.length;

    if (isBase) {
      // BASE: centrato sui 2 concetti chiave essenziali, tollerante sulla rigidità lessicale
      const targetEssential = Math.min(2, groups.length);
      if (hits.length >= targetEssential && hasArgumentativeLength) {
        ratio = hits.length >= groups.length ? 1 : Math.max(ratio, 0.92);
      } else if (hits.length === 1 && groups.length >= 2) {
        ratio = hasArgumentativeLength ? Math.max(ratio, 0.58) : 0.45;
      } else if (hasPartialSingleGroup && hits.length === 0) {
        ratio = hasArgumentativeLength ? 0.48 : 0.35;
      }
      if (!hasArgumentativeLength && ratio > 0.6) {
        ratio = 0.6;
        hasPartialSingleGroup = true;
      }
    } else if (isAvanzato) {
      // AVANZATO: soglia rigorosa su completezza clinica e precisione terminologica
      if (hasPartialSingleGroup && hits.length === 0) {
        ratio = hasArgumentativeLength ? 0.34 : 0.2;
      } else if (!hasArgumentativeLength && ratio > 0) {
        ratio = Math.min(ratio, 0.42);
        hasPartialSingleGroup = true;
      } else if (totalDistinctMatchedRoots.size < 3 && ratio > 0.65) {
        ratio = 0.62;
        hasPartialSingleGroup = true;
      } else if (primaryTechnicalHitsCount === 0 && ratio > 0.78) {
        ratio = 0.76;
      }
    } else {
      // INTERMEDIO: soglia clinica standard equilibrata
      if (hasPartialSingleGroup && hits.length === 0) {
        ratio = hasArgumentativeLength ? 0.42 : 0.28;
      } else if (!hasArgumentativeLength && ratio > 0) {
        ratio = Math.min(ratio, 0.48);
        if (misses.length === 0 && hits.length > 0) {
          hasPartialSingleGroup = true;
        }
      } else if (totalDistinctMatchedRoots.size < 2 && ratio > 0.5) {
        ratio = 0.45;
        hasPartialSingleGroup = true;
      } else if (cleanDirect.length >= 85 && ratio >= 0.5 && totalDistinctMatchedRoots.size >= 3) {
        ratio = Math.min(1, ratio + 0.1);
      }
    }

    return {
      hits,
      misses,
      hitItems,
      missItems,
      allItems,
      paraphraseNotes,
      paraphraseItems,
      ratio,
      isPartialSingleGroup: hasPartialSingleGroup,
      matchedDistinctCount: totalDistinctMatchedRoots.size,
      hasArgumentativeLength
    };
  },

  findLexicalUpgrades(ansText, paraphraseItems = []) {
    const upgrades = [];

    this.COLLOQUIAL_LEXICON_MAP.forEach(entry => {
      const found = entry.triggers.find(t => ansText.includes(t));
      if (found) {
        upgrades.push({
          from: `"${found}" (${entry.colloquial})`,
          to: entry.technical
        });
      }
    });

    paraphraseItems.forEach(item => {
      const alreadyListed = upgrades.some(u => u.to.toLowerCase().includes(item.officialLabel.toLowerCase()));
      if (!alreadyListed) {
        upgrades.push({
          from: `"${item.studentExpr}"`,
          to: item.officialLabel
        });
      }
    });

    return upgrades;
  },

  detectSpecificMistakes(clinicalCase, studentAnswers, rubric = null, qCount = 5) {
    const norm = (s) => (s || '').toLowerCase();
    const mistakes = [];

    const declarativeRules = Array.isArray(rubric?.specificMistakes)
      ? rubric.specificMistakes
      : (Array.isArray(clinicalCase?.specificMistakes)
          ? clinicalCase.specificMistakes
          : (Array.isArray(clinicalCase?.rubric?.specificMistakes) ? clinicalCase.rubric.specificMistakes : null));

    if (Array.isArray(declarativeRules) && declarativeRules.length > 0) {
      declarativeRules.forEach(rule => {
        if (!rule || !Array.isArray(rule.triggerTerms) || rule.triggerTerms.length === 0) return;
        const rawQ = String(rule.q ?? 'any').trim().toLowerCase();
        const triggers = rule.triggerTerms.map(t => String(t || '').toLowerCase().trim()).filter(Boolean);
        if (triggers.length === 0) return;

        if (rawQ === 'any' || rawQ === 'all' || rawQ === '*') {
          let matchedQNum = null;
          for (let i = 1; i <= qCount; i++) {
            const ans = norm(studentAnswers?.[`q${i}`]);
            if (ans && triggers.some(t => ans.includes(t))) {
              matchedQNum = i;
              break;
            }
          }
          if (matchedQNum !== null) {
            mistakes.push({
              q: matchedQNum,
              where: window.sanitizeUiTriageText(rule.where || ''),
              why: window.sanitizeUiTriageText(rule.why || ''),
              kb_ref: rule.kb_ref || null
            });
          }
        } else {
          const qMatch = rawQ.match(/^q?(\d+)$/i);
          const qNum = qMatch ? parseInt(qMatch[1], 10) : 1;
          if (qNum > qCount) return;
          const ans = norm(studentAnswers?.[`q${qNum}`]);
          if (ans && triggers.some(t => ans.includes(t))) {
            mistakes.push({
              q: qNum,
              where: window.sanitizeUiTriageText(rule.where || ''),
              why: window.sanitizeUiTriageText(rule.why || ''),
              kb_ref: rule.kb_ref || null
            });
          }
        }
      });
      return mistakes;
    }

    // Fallback legacy per i casi Demo privi di specificMistakes dichiarativi
    const allAns = [];
    for (let i = 1; i <= qCount; i++) {
      allAns.push(norm(studentAnswers?.[`q${i}`]));
    }
    const findMatchingSlot = (predicate, fallbackQ = 1) => {
      const idx = allAns.findIndex(a => a && predicate(a));
      return idx >= 0 ? (idx + 1) : Math.min(fallbackQ, qCount);
    };

    if (clinicalCase.id === 'DEG-02') {
      const qHit = findMatchingSlot(a => a.includes('ipoglosso') || a.includes('xii'), 1);
      if (allAns[qHit - 1] && (allAns[qHit - 1].includes('ipoglosso') || allAns[qHit - 1].includes('xii'))) {
        mistakes.push({
          q: qHit,
          where: "Hai associato il mancato rilasciamento dello sfintere esofageo superiore (UES) o la paralisi velo-laringea al XII nervo cranico (Ipoglosso).",
          why: "Nella Sindrome di Wallenberg (infarto bulbare laterale) il nucleo colpito è il <strong>Nucleo Ambiguo (IX e X n.c. Vago)</strong>, che fornisce le fibre motorie per il velo, i costrittori faringei e l'inibizione del muscolo cricofaringeo."
        });
      }
      const qRot = findMatchingSlot(a => a.includes('rotazione a destra') || a.includes('ruotare a destra'), 3);
      if (allAns[qRot - 1] && (allAns[qRot - 1].includes('rotazione a destra') || allAns[qRot - 1].includes('ruotare a destra'))) {
        mistakes.push({
          q: qRot,
          where: "Hai proposto di ruotare il capo verso destra (il lato sano).",
          why: "La <strong>rotazione del capo</strong> va eseguita <strong>verso il lato leso (sinistra)</strong>: girando la testa a sinistra si esclude il seno piriforme paretico sinistro e si riduce la resistenza dello sfintere esofageo superiore."
        });
      }
    }

    if (clinicalCase.id === 'DEG-03') {
      const qMen = findMatchingSlot(a => a.includes('mendelsohn') || a.includes('shaker') || a.includes('masako'), 3);
      if (allAns[qMen - 1] && (allAns[qMen - 1].includes('mendelsohn') || allAns[qMen - 1].includes('shaker') || allAns[qMen - 1].includes('masako'))) {
        mistakes.push({
          q: qMen,
          where: "Hai proposto manovre riabilitative faringo-laringee (Mendelsohn, Shaker o Masako) per questo quadro.",
          why: "Qui l'orofaringe e l'UES sono integri: il blocco riguarda lo <strong>Sfintere Esofageo Inferiore (LES, Acalasia)</strong>, costituito da muscolatura liscia autonomica su cui gli esercizi volontari logopedici non possono agire."
        });
      }
    }

    if (clinicalCase.id === 'AUD-03') {
      const qCoc = findMatchingSlot(a => a.includes('cocleare') && !a.includes('retrococleare'), 1);
      if (allAns[qCoc - 1] && allAns[qCoc - 1].includes('cocleare') && !allAns[qCoc - 1].includes('retrococleare')) {
        mistakes.push({
          q: qCoc,
          where: "Hai inquadrato l'ipoacusia come un danno cocleare.",
          why: "Il crollo dell'intelligibilità vocale ad alte intensità (<strong>Roll-Over</strong>) e l'esauribilità del riflesso stapediale (<strong>Reflex Decay</strong>) sono segni tipici di sofferenza delle fibre dell'<strong>VIII nervo cranico (sede retrococleare)</strong>."
        });
      }
    }

    if (clinicalCase.id === 'ORL-02') {
      const qNls = findMatchingSlot(a => a.includes('laringeo superiore') && !a.includes('ricorrente') && !a.includes('inferiore'), 1);
      if (allAns[qNls - 1] && allAns[qNls - 1].includes('laringeo superiore') && !allAns[qNls - 1].includes('ricorrente') && !allAns[qNls - 1].includes('inferiore')) {
        mistakes.push({
          q: qNls,
          where: "Hai attribuito la fissità cordale post-tiroidectomia alla lesione del Nervo Laringeo Superiore.",
          why: "Tutti i muscoli intrinseci che adducono e abducono la corda vocale (eccetto il cricotiroideo) sono innervati dal <strong>Nervo Laringeo Inferiore (Ricorrente)</strong>."
        });
      }
    }

    if (clinicalCase.id === 'DIAG-02') {
      const qMax = findMatchingSlot(a => a.includes('rinforzo massimale') || a.includes('shaker intensivo'), Math.min(4, qCount));
      if (allAns[qMax - 1] && (allAns[qMax - 1].includes('rinforzo massimale') || allAns[qMax - 1].includes('shaker intensivo'))) {
        mistakes.push({
          q: qMax,
          where: "Hai incluso esercizi di rinforzo muscolare ad alto carico.",
          why: "In una <strong>miopatia infiammatoria (Polimiosite)</strong> le fibre muscolari vanno incontro a esaurimento e danno se sottoposte a carichi massimali: si privilegiano strategie di compenso e frazionamento energetico."
        });
      }
    }

    if (clinicalCase.id === 'DIAG-03') {
      const qAdd = findMatchingSlot(a => a.includes('adduzione') || a.includes('spinta'), 3);
      if (allAns[qAdd - 1] && (allAns[qAdd - 1].includes('adduzione') || allAns[qAdd - 1].includes('spinta'))) {
        mistakes.push({
          q: qAdd,
          where: "Hai pensato a esercizi vocali di chiusura/adduzione glottica.",
          why: "Le corde vocali sono <strong>già bloccate in adduzione bilaterale</strong> con spazio respiratorio < 2 mm per paralisi degli abduttori: stimolare adduzione ridurrebbe ulteriormente la pervietà aerea."
        });
      }
    }

    return mistakes;
  },

  buildConstructiveCritique({
    qNum,
    clinicalCase,
    ansText,
    isUnanswered,
    profile,
    groupEval,
    lexicalUpgrades,
    qMistakes,
    pitfallsToAvoid,
    officialSolution,
    competenceChoice,
    isTrap,
    qObj
  }) {
    const blocks = [];
    const topicLower = String(qObj?.argomento || qObj?.badge || '').toLowerCase();
    const isOperationalSlot = /operativ|triage|red\s*flag|priorit|gestione/i.test(topicLower) || qNum === 3;

    // 1. Avviso di Triage sullo slot operativo SOLO se la domanda è stata svolta con errore sul triage medico
    if (!isUnanswered && isOperationalSlot && isTrap && competenceChoice !== 'medical_only') {
      blocks.push(`
        <div style="background:rgba(239,68,68,0.12);border-left:3px solid #ef4444;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
          <strong style="color:#f87171;display:block;margin-bottom:0.2rem;">⚠️ Errore di Triage (Esclusiva Pertinenza Medica / Invio Specialistico):</strong>
          Hai impostato un trattamento logopedico diretto in presenza di <em>Red Flags</em> che richiedono in via prioritaria la valutazione o l'intervento medico-chirurgico specialistico.
        </div>
      `);
    }

    // 2. Errori clinici effettivamente commessi dallo studente (box rosso)
    if (!isUnanswered && qMistakes && qMistakes.length > 0) {
      qMistakes.forEach(m => {
        const kbInfo = this.resolveValidKbRef(m.kb_ref);
        const kbBtnHtml = kbInfo
          ? `<div class="kb-review-links" style="margin-top:0.5rem;">
               <button type="button" class="kb-review-btn" data-kb-ref="${this.escapeAttr(kbInfo.id)}" title="${this.escapeAttr(kbInfo.title ? `Approfondisci in Teoria: ${kbInfo.title}` : 'Approfondisci in Teoria')}">
                 <span>📚 Ripassa in Teoria</span>
                 <span aria-hidden="true">↗</span>
               </button>
             </div>`
          : '';
        blocks.push(`
          <div style="background:rgba(239,68,68,0.1);border-left:3px solid #f87171;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
            <div style="color:#fca5a5;font-weight:700;margin-bottom:0.2rem;">📍 Errore clinico riscontrato nella risposta:</div>
            <div style="margin-bottom:0.4rem;font-size:0.86rem;color:#f8fafc;">${this.formatMarkdown(m.where)}</div>
            <div style="color:#38bdf8;font-weight:700;margin-bottom:0.2rem;">⚙️ Spiegazione anatomo-fisiologica:</div>
            <div style="font-size:0.85rem;color:var(--text-secondary);">${this.formatMarkdown(m.why)}</div>
            ${kbBtnHtml}
          </div>
        `);
      });
    }

    // Helper per costruire SEMPRE i link alla Teoria (sia per concetti centrati sia mancati, inclusa "Non svolta")
    const buildQuestionKbLinksHtml = () => {
      const candidateItems = [
        ...(Array.isArray(groupEval.missItems) ? groupEval.missItems : []),
        ...(Array.isArray(groupEval.hitItems) ? groupEval.hitItems : []),
        ...(Array.isArray(pitfallsToAvoid) ? pitfallsToAvoid : [])
      ];
      const seenRefs = new Set();
      const buttons = [];

      candidateItems.forEach(item => {
        if (!item || !item.kb_ref) return;
        const kbInfo = this.resolveValidKbRef(item.kb_ref);
        if (!kbInfo || seenRefs.has(kbInfo.id)) return;
        seenRefs.add(kbInfo.id);
        const rawLabel = kbInfo.title || item.label || kbInfo.id;
        const shortTitle = rawLabel.length > 50 ? `${rawLabel.slice(0, 48)}…` : rawLabel;
        buttons.push(`
          <button type="button" class="kb-review-btn" data-kb-ref="${this.escapeAttr(kbInfo.id)}" title="Approfondisci in Teoria: ${this.escapeAttr(rawLabel)}">
            <span>📚 Teoria: ${this.escapeAttr(shortTitle)}</span>
            <span aria-hidden="true">↗</span>
          </button>
        `);
      });

      if (buttons.length === 0) {
        const fallbackRefs = this.findFallbackKbRefsForQuestion(clinicalCase, groupEval.allItems || [], 2);
        fallbackRefs.forEach(kbInfo => {
          if (!kbInfo || seenRefs.has(kbInfo.id)) return;
          seenRefs.add(kbInfo.id);
          const rawLabel = kbInfo.title || kbInfo.id;
          const shortTitle = rawLabel.length > 50 ? `${rawLabel.slice(0, 48)}…` : rawLabel;
          buttons.push(`
            <button type="button" class="kb-review-btn" data-kb-ref="${this.escapeAttr(kbInfo.id)}" title="Approfondisci in Teoria: ${this.escapeAttr(rawLabel)}">
              <span>📚 Teoria: ${this.escapeAttr(shortTitle)}</span>
              <span aria-hidden="true">↗</span>
            </button>
          `);
        });
      }

      if (buttons.length === 0) return '';
      return `<div class="kb-review-links" style="margin-top:0.55rem;">${buttons.join('')}</div>`;
    };

    const allKbLinksHtml = buildQuestionKbLinksHtml();
    const expectedConceptsList = (groupEval.allItems || []).map(i => i.label).filter(Boolean);

    // 3. Stato risposta: "Non svolta" (neutro/grigio) vs Valutazione clinica della risposta data
    if (isUnanswered) {
      blocks.push(`
        <div style="background:rgba(148,163,184,0.11);border-left:3px solid #94a3b8;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
          <div style="color:#cbd5e1;font-weight:700;margin-bottom:0.22rem;">⚪ Risposta Non Svolta (0 pt):</div>
          <div style="font-size:0.86rem;color:var(--text-secondary);line-height:1.5;">
            Non è stata inserita una risposta clinicamente valutabile. Per questo quesito i <strong>concetti chiave attesi</strong> erano: <strong>${expectedConceptsList.join('; ') || 'vedi Formulazione Clinica Ufficiale'}</strong>.
          </div>
          ${allKbLinksHtml}
        </div>
      `);
    } else if (groupEval.hits.length === 0 && !groupEval.isPartialSingleGroup) {
      blocks.push(`
        <div style="background:rgba(239,68,68,0.08);border-left:3px solid #ef4444;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
          <div style="color:#f87171;font-weight:700;margin-bottom:0.2rem;">⚠️ Inquadramento non centrato:</div>
          <div style="font-size:0.86rem;color:var(--text-secondary);line-height:1.5;">
            La risposta non tocca i concetti chiave richiesti dal quesito: <strong>${groupEval.misses.join('; ')}</strong>.
          </div>
          ${allKbLinksHtml}
        </div>
      `);
    } else if (groupEval.isPartialSingleGroup || !groupEval.hasArgumentativeLength) {
      const targetTopics = (groupEval.misses && groupEval.misses.length > 0 ? groupEval.misses : groupEval.hits).join('; ');
      blocks.push(`
        <div style="background:rgba(245,158,11,0.09);border-left:3px solid #f59e0b;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
          <div style="color:#fbbf24;font-weight:700;margin-bottom:0.25rem;">
            ⚠️ Risposta Parziale / Sintetica:
          </div>
          <div style="color:var(--text-secondary);font-size:0.86rem;line-height:1.5;">
            Hai individuato uno spunto pertinente, ma per il livello <strong>${profile.label}</strong> occorre completare i nessi clinici su: <strong>${targetTopics}</strong>.
          </div>
          ${allKbLinksHtml}
        </div>
      `);
    } else if (groupEval.misses.length === 0 || (profile.tierKey === 'base' && groupEval.hits.length >= Math.min(2, expectedConceptsList.length))) {
      const extraBaseNote = (profile.tierKey === 'base' && groupEval.misses.length > 0)
        ? `<div style="font-size:0.82rem;color:var(--text-secondary);margin-top:0.25rem;">Ulteriore dettaglio di approfondimento: <em>${groupEval.misses.join('; ')}</em>.</div>`
        : '';
      const advTermNote = groupEval.terminologyPenaltyApplied
        ? `<div style="font-size:0.82rem;color:#fbbf24;margin-top:0.3rem;">Nota Livello Avanzato: concetti centrati, ma il punteggio riflette l'uso di perifrasi descrittive al posto della terminologia specialistica rigorosa.</div>`
        : '';
      blocks.push(`
        <div style="background:rgba(16,185,129,0.1);border-left:3px solid #10b981;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
          <div style="color:#34d399;font-weight:700;margin-bottom:0.2rem;">✓ Risposta Centrata:</div>
          <div style="font-size:0.86rem;color:#f8fafc;line-height:1.5;">
            Hai argomentato correttamente i concetti chiave richiesti: <strong>${groupEval.hits.join(', ')}</strong>.
          </div>
          ${extraBaseNote}
          ${advTermNote}
          ${allKbLinksHtml}
        </div>
      `);
    } else {
      blocks.push(`
        <div style="background:rgba(245,158,11,0.09);border-left:3px solid #f59e0b;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
          <div style="color:#34d399;font-weight:600;margin-bottom:0.25rem;">
            ✓ <strong>Concetti individuati:</strong> ${groupEval.hits.join(', ')}.
          </div>
          <div style="color:#fbbf24;font-size:0.86rem;line-height:1.5;">
            <strong>Concetti attesi da integrare:</strong> ${groupEval.misses.join('; ')}.
          </div>
          ${allKbLinksHtml}
        </div>
      `);
    }

    // 4. Box didattico SEMPRE visibile: "Errori clinici da evitare" (distinto dagli errori commessi)
    if (pitfallsToAvoid && pitfallsToAvoid.length > 0) {
      const pitfallItemsHtml = pitfallsToAvoid.map(p => `
        <div style="margin-bottom:0.35rem;last-child:margin-bottom:0;">
          ${p.summary ? `<div style="font-size:0.83rem;color:#e2e8f0;font-weight:600;">• ${this.formatMarkdown(p.summary)}</div>` : ''}
          <div style="font-size:0.82rem;color:var(--text-secondary);line-height:1.48;">${this.formatMarkdown(p.why)}</div>
        </div>
      `).join('');

      blocks.push(`
        <div style="background:rgba(245,158,11,0.07);border:1px solid rgba(251,191,36,0.25);border-left:3px solid #f59e0b;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
          <strong style="color:#fbbf24;font-size:0.8rem;text-transform:uppercase;letter-spacing:0.03em;display:block;margin-bottom:0.3rem;">
            🛡️ Errori Clinici da Evitare
          </strong>
          ${pitfallItemsHtml}
        </div>
      `);
    }

    // 5. Tabella "Dal tuo linguaggio descrittivo al Lessico Tecnico Logopedico"
    if (!isUnanswered && lexicalUpgrades && lexicalUpgrades.length > 0) {
      const rowsHtml = lexicalUpgrades.map(u => `
        <div style="display:grid;grid-template-columns:38% 28px 1fr;align-items:center;column-gap:0.5rem;padding:0.4rem 0;border-bottom:1px dashed rgba(148,163,184,0.2);">
          <span style="color:#94a3b8;font-style:italic;word-break:break-word;overflow-wrap:anywhere;line-height:1.45;">${this.formatMarkdown(u.from)}</span>
          <span style="color:#38bdf8;font-weight:800;text-align:center;font-size:1rem;user-select:none;">→</span>
          <span style="color:#f8fafc;font-weight:600;word-break:break-word;overflow-wrap:anywhere;line-height:1.45;">${this.formatMarkdown(u.to)}</span>
        </div>
      `).join('');

      blocks.push(`
        <div style="background:rgba(99,102,241,0.12);border-left:3px solid #818cf8;padding:0.75rem 0.95rem;border-radius:4px;margin-bottom:0.65rem;">
          <strong style="color:#a5b4fc;display:block;margin-bottom:0.4rem;">
            🔄 Dal tuo linguaggio descrittivo al Lessico Tecnico Logopedico:
          </strong>
          <div style="display:grid;grid-template-columns:38% 28px 1fr;column-gap:0.5rem;padding-bottom:0.25rem;border-bottom:1px solid rgba(129,140,248,0.3);font-size:0.72rem;font-family:var(--font-mono);color:#a5b4fc;text-transform:uppercase;letter-spacing:0.04em;">
            <span>Espressione Descrittiva</span>
            <span style="text-align:center;">→</span>
            <span>Termine Tecnico Ufficiale</span>
          </div>
          <div style="font-size:0.84rem;">${rowsHtml}</div>
        </div>
      `);
    }

    // 6. Box SEMPRE visibile: "📋 Formulazione Clinica Ufficiale"
    const cleanOfficialSolution = String(officialSolution || '')
      .replace(/\[Variante\s+Didattica(?:\s+Avanzata)?\]\s*/gi, '')
      .trim() || 'Inquadramento clinico-funzionale e gestionale secondo i parametri della cartella e le linee guida di riferimento.';
    const formattedOfficialSolution = this.formatMarkdown(cleanOfficialSolution);
    blocks.push(`
      <div style="background:rgba(14,165,233,0.09);border:1px solid rgba(56,189,248,0.35);padding:0.8rem 1rem;border-radius:6px;margin-top:0.45rem;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.35rem;">
          <strong style="color:#38bdf8;font-size:0.82rem;text-transform:uppercase;letter-spacing:0.04em;">
            📋 Formulazione Clinica Ufficiale
          </strong>
        </div>
        <div style="color:#f8fafc;font-size:0.9rem;line-height:1.65;">${formattedOfficialSolution}</div>
      </div>
    `);

    return blocks.join('');
  }
};
