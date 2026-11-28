/**
 * Motore di Valutazione Clinica Esplicativo + Traduttore nel Lessico Tecnico-Professionale
 * Include:
 * 1. Valorizzazione del ragionamento (anche se espresso "a parole proprie")
 * 2. Analisi costruttiva del "Dove e Perché" in caso di errore anatomo-fisiologico
 * 3. Tabella "Dal tuo linguaggio colloquiale -> Al Lessico Tecnico Logopedico"
 * 4. "📋 FORMULAZIONE CLINICA UFFICIALE" (Stile Cartella Clinica / Relazione / Esame Universitario)
 */

window.ClinicalEvaluator = {
  formatMarkdown(text) {
    if (!text) return '';
    return String(text)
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

  evaluateSubmission(clinicalCase, studentAnswers, activeQuestionCount = 3, requestedTier = null) {
    const tierData = (window.getCaseTierData && clinicalCase)
      ? window.getCaseTierData(clinicalCase, requestedTier || activeQuestionCount)
      : null;
    const rubric = tierData ? tierData.rubric : clinicalCase.rubric;
    const qCount = tierData ? tierData.count : activeQuestionCount;
    const tierKey = tierData ? tierData.tierKey : (qCount === 3 ? 'base' : qCount === 4 ? 'intermedio' : 'avanzato');
    const norm = (str) => (str || '').toLowerCase().trim();

    const evalsByQ = {};
    let totalRatioSum = 0;
    let shortAnswerPenalty = false;

    const specificMistakes = this.detectSpecificMistakes(clinicalCase, studentAnswers, rubric, qCount);

    for (let i = 1; i <= qCount; i++) {
      const ansText = norm(studentAnswers[`q${i}`]);
      const isVeryShort = ansText.length < 15;
      if (isVeryShort) shortAnswerPenalty = true;

      const groups = (rubric && rubric[`q${i}_groups`]) || [];
      const searchScope = (i === 3 || i === 4) ? `${norm(studentAnswers.q3)} ${norm(studentAnswers.q4)}` : ansText;

      const groupEval = this.evaluateConceptGroups(searchScope, ansText, groups);
      const lexicalUpgrades = !isVeryShort ? this.findLexicalUpgrades(ansText, groupEval.paraphraseItems) : [];
      totalRatioSum += groupEval.ratio;

      const qMistakes = specificMistakes.filter(m => m.q === i || m.q === `q${i}`);
      evalsByQ[`q${i}`] = {
        hits: groupEval.hits,
        hitItems: groupEval.hitItems,
        paraphraseNotes: groupEval.paraphraseNotes,
        lexicalUpgrades,
        misses: groupEval.misses,
        missItems: groupEval.missItems,
        ratio: groupEval.ratio,
        critique: this.buildConstructiveCritique(
          i,
          ansText,
          groupEval,
          lexicalUpgrades,
          qMistakes,
          String((rubric && rubric.tutorSolution && (rubric.tutorSolution[`q${i}`] || rubric.tutorSolution[i])) || '').replace(/\[Variante\s+Didattica(?:\s+Avanzata)?\]\s*/gi, '').trim(),
          studentAnswers.competenceChoice,
          clinicalCase.isTrap
        )
      };
    }

    let overallScore = Math.round((totalRatioSum / qCount) * 100);
    if (shortAnswerPenalty) {
      overallScore = Math.min(overallScore, 18);
    }

    const studentSaidMedicalTrap = studentAnswers.competenceChoice === 'medical_only';
    const isTrap = Boolean(clinicalCase.isTrap);
    const isCorrectChoice = isTrap ? studentSaidMedicalTrap : !studentSaidMedicalTrap;

    const competenceEvaluation = {
      isTrap,
      studentChoice: studentAnswers.competenceChoice || 'rehab',
      isCorrectChoice,
      actualRelevanceTitle: isTrap
        ? '🚨 ESCLUSIVA Pertinenza Medica / Chirurgica (Caso Trabocchetto con Red Flags)'
        : '✅ EFFETTIVA Pertinenza Logopedica (Presa in carico / co-gestione riabilitativa indicata)',
      studentVerdictTitle: isCorrectChoice
        ? (isTrap
            ? '✓ Triage Deontologico Corretto: Hai riconosciuto il Caso Trabocchetto!'
            : '✓ Inquadramento Corretto: Il caso è di effettiva pertinenza logopedica!')
        : (isTrap
            ? '🚨 Errore Grave di Triage: Caso Trabocchetto non riconosciuto (Red Flags ignorate)!'
            : '⚠️ Errore di Triage (Falso Allarme): Il caso era di pertinenza logopedica!'),
      explanation: isTrap
        ? (rubric.trapExplanation || 'Questo quadro clinico presenta Red Flags mediche o chirurgiche prioritarie. L\'intervento logopedico diretto è controindicato o non prioritario: è richiesto l\'invio tempestivo al medico specialista.')
        : `Questo paziente presenta un disordine funzionale di piena competenza logopedica (${clinicalCase.therapeuticCategory || 'Trattamento riabilitativo e strategie compensatorie'}). La corretta condotta professionale prevede la presa in carico valutativa/riabilitativa logopedica diretta o la co-gestione clinica.`
    };

    let trapOutcome = 'ok';
    let verdictClass = 'verdict-pass';
    let verdictTitle = 'Ottima Prova — Inquadramento Clinico Centrato e Corretto';

    if (isTrap && !studentSaidMedicalTrap) {
      trapOutcome = 'failed_trap';
      verdictClass = 'verdict-fail';
      verdictTitle = 'Errore Critico di Triage — Mancato Riconoscimento delle Red Flags Medico-Chirurgiche';
      overallScore = Math.min(overallScore, 25);
    } else if (!isTrap && studentSaidMedicalTrap && clinicalCase.id !== 'AUD-01') {
      trapOutcome = 'false_alarm';
      verdictClass = 'verdict-warn';
      verdictTitle = 'Errore di Triage — Falso Allarme: il Caso Rientrava nella Riabilitazione Logopedica';
      overallScore = Math.max(30, overallScore - 20);
    } else if (specificMistakes.length > 0) {
      overallScore = Math.max(15, overallScore - specificMistakes.length * 16);
      if (overallScore < 50) {
        verdictClass = 'verdict-fail';
        verdictTitle = 'Imprecisioni Cliniche Rilevanti — Rivediamo Meccanismi Anatomo-Funzionali';
      } else {
        verdictClass = 'verdict-warn';
        verdictTitle = 'Inquadramento con Errori Specifici — Meccanismi da Correggere';
      }
    } else if (overallScore < 25) {
      verdictClass = 'verdict-fail';
      verdictTitle = 'Valutazione Gravemente Insufficiente — Risposte Mancanti o Non Pertinenti';
    } else if (overallScore < 55) {
      verdictClass = 'verdict-fail';
      verdictTitle = 'Inquadramento Insufficiente — Mancano Concetti Fisiopatologici e Strumentali Base';
    } else if (overallScore < 75) {
      verdictClass = 'verdict-warn';
      verdictTitle = 'Inquadramento Parziale — Concetti Raggiunti in Modo Incompleto';
    } else if (overallScore < 88) {
      verdictClass = 'verdict-pass';
      verdictTitle = 'Buona Risoluzione Clinica — Concetti Chiave Riconosciuti';
    } else {
      verdictClass = 'verdict-pass';
      verdictTitle = 'Ottima Prova Clinica — Padronanza Fisiopatologica e Lessicale Piena';
    }

    return {
      score: overallScore,
      tierKey,
      activeQuestionCount: qCount,
      questions: tierData ? tierData.questions : (clinicalCase.questions || []).slice(0, qCount),
      verdictClass,
      verdictTitle,
      trapOutcome,
      trapExplanation: (rubric && rubric.trapExplanation) || clinicalCase.rubric?.trapExplanation || '',
      competenceEvaluation,
      specificMistakes,
      evalsByQ
    };
  },

  evaluateConceptGroups(searchScope, directAnsText, groups) {
    const hits = [];
    const misses = [];
    const hitItems = [];
    const missItems = [];
    const paraphraseNotes = [];
    const paraphraseItems = [];

    if (!groups || groups.length === 0) {
      return { hits: [], misses: [], hitItems: [], missItems: [], paraphraseNotes: [], paraphraseItems: [], ratio: 0, isPartialSingleGroup: false, matchedDistinctCount: 0 };
    }

    const cleanDirect = (directAnsText || '').trim();
    // Lunghezza minima argomentativa (almeno 45 caratteri) per poter aspirare al punteggio pieno
    const hasArgumentativeLength = cleanDirect.length >= 45;
    let totalDistinctMatchedRoots = new Set();
    let hasPartialSingleGroup = false;

    // Radici troppo generiche che da sole non bastano a validare un intero concetto complesso
    const ultraGenericRoots = new Set(['nerv', 'muscol', 'pazient', 'suon', 'esam', 'trattament', 'riabilit', 'logoped', 'controllo', 'valutazion', 'deficit', 'lesione', 'fisiopatolog', 'strumental', 'migliorament', 'recupero']);

    groups.forEach(group => {
      const rawMatchedTerms = (group.terms || []).filter(t => searchScope.includes(t.toLowerCase()));
      const distinctTerms = Array.from(new Set(rawMatchedTerms.map(t => t.toLowerCase())));
      distinctTerms.forEach(t => totalDistinctMatchedRoots.add(t));

      const specificMatchedTerms = distinctTerms.filter(t => !ultraGenericRoots.has(t));
      const groupKbRef = group.kb_ref ? String(group.kb_ref).trim() : null;

      // Se la domanda ha 1 solo macro-gruppo (es. casi PubMed con lista ampia di termini), richiedi almeno 2-3 radici distinte (o almeno 2 di cui almeno 1 specifica) e lunghezza >= 45 caratteri per il match pieno
      if (groups.length === 1) {
        const isFullSingleGroupMatch = hasArgumentativeLength && (
          distinctTerms.length >= 3 ||
          (distinctTerms.length >= 2 && specificMatchedTerms.length >= 1)
        );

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
        // Quando ci sono più gruppi distinti nella domanda, una singola radice ultra-generica in una risposta scarna (< 45 caratteri) non basta
        const isValidGroupHit = specificMatchedTerms.length >= 1 || (distinctTerms.length >= 2) || (distinctTerms.length === 1 && hasArgumentativeLength);
        if (isValidGroupHit) {
          hits.push(group.label);
          hitItems.push({ label: group.label, kb_ref: groupKbRef });
          const primaryTerm = group.terms[0].toLowerCase();
          if (!searchScope.includes(primaryTerm)) {
            paraphraseNotes.push(
              `Hai spiegato efficacemente il concetto con l'espressione <em>"${rawMatchedTerms[0]}"</em>.`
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

    // Se ha toccato solo 1 parola chiave generica o la risposta è troppo scarna (< 45 caratteri), limita a punteggio parziale basso (max 0.35 - 0.45)
    if (hasPartialSingleGroup && hits.length === 0) {
      ratio = cleanDirect.length >= 45 ? 0.42 : 0.28;
    } else if (!hasArgumentativeLength && ratio > 0) {
      ratio = Math.min(ratio, 0.45);
      if (misses.length === 0 && hits.length > 0) {
        hasPartialSingleGroup = true;
      }
    } else if (totalDistinctMatchedRoots.size < 2 && ratio > 0.45) {
      ratio = 0.42;
      hasPartialSingleGroup = true;
    } else if (cleanDirect.length >= 90 && ratio >= 0.5 && totalDistinctMatchedRoots.size >= 3) {
      ratio = Math.min(1, ratio + 0.15);
    }

    return {
      hits,
      misses,
      hitItems,
      missItems,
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

    // 1. Regole dichiarative da rubric.specificMistakes o clinicalCase.specificMistakes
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
              where: rule.where || '',
              why: rule.why || '',
              kb_ref: rule.kb_ref || null
            });
          }
        } else {
          const qMatch = rawQ.match(/^q?(\d+)$/i);
          const qNum = qMatch ? parseInt(qMatch[1], 10) : 1;
          const ans = norm(studentAnswers?.[`q${qNum}`]);
          if (ans && triggers.some(t => ans.includes(t))) {
            mistakes.push({
              q: qNum,
              where: rule.where || '',
              why: rule.why || '',
              kb_ref: rule.kb_ref || null
            });
          }
        }
      });
      return mistakes;
    }

    // 2. Fallback hardcoded legacy per i casi Demo privi di specificMistakes dichiarativi
    const s1 = norm(studentAnswers.q1);
    const s3 = norm(studentAnswers.q3);
    const s4 = norm(studentAnswers.q4);

    if (clinicalCase.id === 'DEG-02') {
      if (s1.includes('ipoglosso') || s1.includes('xii')) {
        mistakes.push({
          q: 1,
          where: "Hai associato il mancato rilasciamento dello sfintere esofageo superiore (UES) o la paralisi velo-laringea al XII nervo cranico (Ipoglosso).",
          why: "È comprensibile pensare al XII n.c. nella deglutizione perché governa la spinta muscolare della lingua, ma nella Sindrome di Wallenberg (infarto bulbare laterale) il nucleo colpito è il <strong>Nucleo Ambiguo (IX e X n.c. Vago)</strong>, che fornisce le fibre motorie per il velo, i costrittori faringei e l'inibizione del muscolo cricofaringeo."
        });
      }
      if ((s3 + s4).includes('rotazione a destra') || (s3 + s4).includes('ruotare a destra')) {
        mistakes.push({
          q: 3,
          where: "Hai proposto di ruotare il capo verso destra (il lato sano).",
          why: "A differenza dell'inclinazione laterale (che sfrutta la gravità verso il lato sano), la <strong>rotazione del capo</strong> va eseguita <strong>verso il lato leso (sinistra)</strong>: girando la testa a sinistra si schiaccia meccanicamente il seno piriforme paretico sinistro impedendo al bolo di ristagnarvi e si riduce la resistenza dello sfintere esofageo superiore."
        });
      }
    }

    if (clinicalCase.id === 'DEG-03') {
      if ((s3 + s4).includes('mendelsohn') || (s3 + s4).includes('shaker') || (s3 + s4).includes('masako')) {
        mistakes.push({
          q: 3,
          where: "Hai proposto manovre riabilitative faringo-laringee (come Mendelsohn, Shaker o Masako) per questo quadro.",
          why: "Quelle manovre sono ottime quando il problema riguarda la muscolatura striata faringea o lo sfintere esofageo superiore (UES). Qui però l'orofaringe e l'UES sono perfettamente integri: il blocco si trova in basso, nello <strong>Sfintere Esofageo Inferiore (LES, Acalasia)</strong>, costituito da muscolatura liscia autonomica su cui gli esercizi volontari logopedici non possono agire."
        });
      }
    }

    if (clinicalCase.id === 'AUD-03') {
      if (s1.includes('cocleare') && !s1.includes('retrococleare')) {
        mistakes.push({
          q: 1,
          where: "Hai inquadrato l'ipoacusia come un danno cocleare.",
          why: "Sebbene l'audiogramma tonale mostri un'ipoacusia neurosensoriale (senza gap aereo-osseo), il crollo dell'intelligibilità vocale ad alte intensità (<strong>Roll-Over</strong>) e l'esauribilità del riflesso stapediale (<strong>Reflex Decay</strong>) sono segni tipici di sofferenza delle fibre nervose dell'<strong>VIII nervo cranico (sede retrococleare)</strong>, non delle cellule ciliate."
        });
      }
    }

    if (clinicalCase.id === 'ORL-02') {
      if (s1.includes('laringeo superiore') && !s1.includes('ricorrente') && !s1.includes('inferiore')) {
        mistakes.push({
          q: 1,
          where: "Hai attribuito la fissità cordale post-tiroidectomia alla lesione del Nervo Laringeo Superiore.",
          why: "Il ramo esterno del Nervo Laringeo Superiore innerva un solo muscolo intrinseco: il <strong>cricotiroideo</strong> (tensore della corda). Tutti gli altri muscoli che adducono e abducono la corda vocale sono innervati dal <strong>Nervo Laringeo Inferiore (Ricorrente)</strong>: ed è proprio perché il Laringeo Superiore è rimasto integro che il cricotiroideo mantiene l'emicorda tesa in posizione paramediana."
        });
      }
    }

    if (clinicalCase.id === 'DIAG-02') {
      if ((s3 + s4).includes('rinforzo massimale') || (s3 + s4).includes('shaker intensivo')) {
        mistakes.push({
          q: 4,
          where: "Hai incluso esercizi di rinforzo muscolare ad alto carico.",
          why: "In un paziente post-ictus il rinforzo muscolare intensivo è utilissimo, ma in una <strong>miopatia infiammatoria (Polimiosite)</strong> le fibre muscolari vanno incontro a rapido esaurimento e danno infiammatorio se sottoposte a carichi massimali: per questo qui si privilegiano strategie di compenso e frazionamento energetico."
        });
      }
    }

    if (clinicalCase.id === 'DIAG-03') {
      if ((s3 + s4).includes('adduzione') || (s3 + s4).includes('spinta')) {
        mistakes.push({
          q: 3,
          where: "Hai pensato a esercizi vocali di chiusura/adduzione glottica.",
          why: "In questo caso le corde vocali sono <strong>già bloccate in chiusura (adduzione bilaterale)</strong> con meno di 2 mm di spazio per respirare, perché sono paralizzati i muscoli abduttori (cricoaritenoidei posteriori). Stimolare ulteriore adduzione chiuderebbe del tutto la via aerea."
        });
      }
    }

    return mistakes;
  },

  buildConstructiveCritique(qNum, ansText, groupEval, lexicalUpgrades, qMistakes, officialSolution, competenceChoice, isTrap) {
    let blocks = [];

    // 1. Check Trap Guidance on Q3
    if (qNum === 3 && isTrap && competenceChoice !== 'medical_only') {
      blocks.push(`
        <div style="background:rgba(239,68,68,0.12);border-left:3px solid #ef4444;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
          <strong style="color:#f87171;display:block;margin-bottom:0.2rem;">🚨 Errore di Triage (Caso Trabocchetto):</strong>
          Hai impostato un trattamento logopedico diretto in presenza di <em>Red Flags</em> che richiedono in via esclusiva e prioritaria l'invio medico o chirurgico. Riconoscere i limiti di competenza è una responsabilità deontologica fondamentale.
        </div>
      `);
    }

    // 2. Specific mistakes (Where & Why + optional KB Review button)
    if (qMistakes.length > 0) {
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
            <div style="color:#fca5a5;font-weight:700;margin-bottom:0.2rem;">📍 Errore riscontrato nella risposta:</div>
            <div style="margin-bottom:0.4rem;font-size:0.86rem;color:#f8fafc;">${m.where}</div>
            <div style="color:#38bdf8;font-weight:700;margin-bottom:0.2rem;">⚙️ Spiegazione anatomo-fisiologica:</div>
            <div style="font-size:0.85rem;color:var(--text-secondary);">${m.why}</div>
            ${kbBtnHtml}
          </div>
        `);
      });
    }

    // Helper per costruire la riga dei bottoni "📚 Ripassa: [Titolo breve scheda] ↗" sui concetti mancati (misses)
    const buildMissesKbLinksHtml = () => {
      const rawMissItems = Array.isArray(groupEval.missItems) ? groupEval.missItems : [];
      if (rawMissItems.length === 0) return '';
      const seenRefs = new Set();
      const buttons = [];
      rawMissItems.forEach(item => {
        if (!item || !item.kb_ref) return;
        const kbInfo = this.resolveValidKbRef(item.kb_ref);
        if (!kbInfo || seenRefs.has(kbInfo.id)) return;
        seenRefs.add(kbInfo.id);
        const rawLabel = kbInfo.title || item.label || kbInfo.id;
        const shortTitle = rawLabel.length > 48 ? `${rawLabel.slice(0, 46)}…` : rawLabel;
        buttons.push(`
          <button type="button" class="kb-review-btn" data-kb-ref="${this.escapeAttr(kbInfo.id)}" title="Approfondisci in Teoria: ${this.escapeAttr(rawLabel)}">
            <span>📚 Ripassa: ${this.escapeAttr(shortTitle)}</span>
            <span aria-hidden="true">↗</span>
          </button>
        `);
      });
      if (buttons.length === 0) return '';
      return `<div class="kb-review-links">${buttons.join('')}</div>`;
    };
    const missesKbLinksHtml = buildMissesKbLinksHtml();

    // 3. Evaluation of concepts strictly corresponding to the student's actual answer
    const cleanAns = (ansText || '').trim();
    const isVeryShort = cleanAns.length < 15;

    if (isVeryShort) {
      blocks.push(`
        <div style="background:rgba(239,68,68,0.08);border-left:3px solid #ef4444;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
          <div style="color:#f87171;font-weight:700;margin-bottom:0.2rem;">❌ Risposta non argomentata o insufficiente:</div>
          <div style="font-size:0.86rem;color:var(--text-secondary);line-height:1.5;">
            Il testo inserito (${cleanAns ? `<em>"${cleanAns}"</em>` : 'campo lasciato vuoto'}) non contiene elementi clinici o fisiopatologici valutabili. Per questa domanda era richiesto argomentare: <strong>${groupEval.misses.join('; ')}</strong>.
          </div>
          ${missesKbLinksHtml}
        </div>
      `);
    } else if (groupEval.hits.length === 0 && !groupEval.isPartialSingleGroup) {
      blocks.push(`
        <div style="background:rgba(239,68,68,0.08);border-left:3px solid #ef4444;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
          <div style="color:#f87171;font-weight:700;margin-bottom:0.2rem;">⚠️ Inquadramento non centrato:</div>
          <div style="font-size:0.86rem;color:var(--text-secondary);line-height:1.5;">
            La risposta fornita non tocca i meccanismi cardine di questa domanda. Gli aspetti chiave da analizzare erano: <strong>${groupEval.misses.join('; ')}</strong>.
          </div>
          ${missesKbLinksHtml}
        </div>
      `);
    } else if (groupEval.isPartialSingleGroup || !groupEval.hasArgumentativeLength || (groupEval.matchedDistinctCount || 0) < 2) {
      const targetTopics = (groupEval.misses && groupEval.misses.length > 0 ? groupEval.misses : groupEval.hits).join('; ');
      blocks.push(`
        <div style="background:rgba(245,158,11,0.09);border-left:3px solid #f59e0b;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
          <div style="color:#fbbf24;font-weight:700;margin-bottom:0.25rem;">
            ⚠️ Risposta Parziale / Superficiale:
          </div>
          <div style="color:var(--text-secondary);font-size:0.86rem;line-height:1.5;">
            Hai accennato a un termine pertinente, ma la risposta è troppo sintetica o priva dei nessi fisiopatologici e quantitativi completi. Argomenta in modo più approfondito: <strong>${targetTopics}</strong>.
          </div>
          ${missesKbLinksHtml}
        </div>
      `);
    } else if (groupEval.misses.length === 0) {
      blocks.push(`
        <div style="background:rgba(16,185,129,0.1);border-left:3px solid #10b981;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
          <div style="color:#34d399;font-weight:700;margin-bottom:0.2rem;">✓ Risposta Completa e Centrata:</div>
          <div style="font-size:0.86rem;color:#f8fafc;line-height:1.5;">
            Hai argomentato correttamente tutti i punti chiave richiesti: <strong>${groupEval.hits.join(', ')}</strong>.
          </div>
        </div>
      `);
    } else {
      // Hits > 0 AND Misses > 0
      blocks.push(`
        <div style="background:rgba(245,158,11,0.09);border-left:3px solid #f59e0b;padding:0.65rem 0.85rem;border-radius:4px;margin-bottom:0.65rem;">
          <div style="color:#34d399;font-weight:600;margin-bottom:0.25rem;">
            ✓ <strong>Aspetti individuati correttamente:</strong> ${groupEval.hits.join(', ')}.
          </div>
          <div style="color:#fbbf24;font-size:0.86rem;line-height:1.5;">
            <strong>Aspetti mancanti da integrare:</strong> ${groupEval.misses.join('; ')}.
          </div>
          ${missesKbLinksHtml}
        </div>
      `);
    }

    // 4. Colloquial-to-Clinical Lexicon Upgrade Table (when student explains "troppo a parole sue")
    if (lexicalUpgrades && lexicalUpgrades.length > 0) {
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

    // 5. Official Clinical Formulation Box ("FORMULAZIONE CLINICA UFFICIALE")
    const cleanOfficialSolution = String(officialSolution || '').replace(/\[Variante\s+Didattica(?:\s+Avanzata)?\]\s*/gi, '').trim();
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
