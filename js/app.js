/**
 * Controller Principale di LogoSim — Supporta Domande Scalabili (3, 4, 5)
 * e Valutazione con Rigore Anatomico + Mobilità Descrittiva/Clinica.
 */

/**
 * ============================================================================
 * CONFIGURAZIONE GOOGLE FORM PER LE SEGNALAZIONI (4 CAMPI SEPARATI - v0.7.1)
 * ============================================================================
 * Per attivare l'apertura automatica del Google Form precompilato:
 * 1. Crea un Google Form con 4 domande a risposta breve / paragrafo:
 *    - Titolo della segnalazione
 *    - Materia / Argomento
 *    - Descrizione del problema
 *    - Contesto Tecnico Automatico (Vista attiva, Codice Caso, Versione App)
 * 2. Dal menu del Google Form clicca "Ottieni link precompilato", compila dei
 *    valori di prova, genera il link e copia l'URL base (fino a `/viewform`)
 *    e i 4 codici `entry.XXXXXXXXX` corrispondenti qui sotto.
 * 3. Finché `formBaseUrl` contiene `'INSERISCI_QUI_URL_GOOGLE_FORM'`, l'invio
 *    copierà automaticamente il riepilogo formattato negli appunti di sistema
 *    senza scaricare alcun file `.txt`.
 */
const REPORT_FORM_CONFIG = {
  formBaseUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdrj_mORYjbIHymPeWNAmO0ftQF6RKPptICerjrR7vVBKEkkQ/viewform',
  entries: {
    title: 'entry.203788115',
    topic: 'entry.535808302',
    description: 'entry.973691104',
    context: 'entry.985226022'
  }
};
window.REPORT_FORM_CONFIG = REPORT_FORM_CONFIG;

/**
 * Flag globale Modalità Sviluppo (`DEV_MODE`):
 * - Di default `false` (interfaccia ufficiale pulita, senza Modalità Demo né switch di test).
 * - Attivabile solo tramite chiave dedicata via parametro URL (`?devkey=...`), salvata in `localStorage`
 *   e rimossa immediatamente dall'URL per non esporre parametri di debug nell'interfaccia.
 */
window.DEV_MODE = false;

(function () {
  const APP_VERSION = 'v0.9.1';
  const DEV_UNLOCK_TOKEN = 'logosim_admin_2026';
  const DEV_STORAGE_KEY = 'logosim_dev_unlocked';

  function isStrictLocalDevHost() {
    try {
      const host = String(window.location.hostname || '').toLowerCase();
      return host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host === '::1';
    } catch (e) {
      return false;
    }
  }

  // Rilevamento blindato di DEV_MODE esclusivamente su localhost tramite chiave dedicata (?devkey=...) persistita in localStorage
  try {
    if (!isStrictLocalDevHost()) {
      localStorage.removeItem(DEV_STORAGE_KEY);
      localStorage.removeItem('logosim_dev_mode');
      localStorage.setItem('logosim_demo_mode', '0');
      sessionStorage.removeItem('logosim_dev_mode');
      sessionStorage.removeItem(DEV_STORAGE_KEY);
      window.DEV_MODE = false;
    } else {
      const url = new URL(window.location.href);
      const devKeyParam = url.searchParams.get('devkey');
      if (devKeyParam === DEV_UNLOCK_TOKEN) {
        localStorage.setItem(DEV_STORAGE_KEY, '1');
        url.searchParams.delete('devkey');
        window.history.replaceState({}, document.title, url.pathname + url.search + url.hash);
      } else if (devKeyParam === 'off' || devKeyParam === '0') {
        localStorage.removeItem(DEV_STORAGE_KEY);
        localStorage.removeItem('logosim_dev_mode');
        sessionStorage.removeItem('logosim_dev_mode');
        url.searchParams.delete('devkey');
        window.history.replaceState({}, document.title, url.pathname + url.search + url.hash);
      }
      window.DEV_MODE = localStorage.getItem(DEV_STORAGE_KEY) === '1';
    }
  } catch (e) {
    window.DEV_MODE = false;
  }
  document.documentElement.setAttribute('data-dev-mode', window.DEV_MODE ? 'true' : 'false');

  // Se DEV_MODE è disattivato, assicurati che la modalità Demo sia spenta in localStorage
  if (!window.DEV_MODE) {
    try {
      localStorage.setItem('logosim_demo_mode', '0');
    } catch (e) {}
  }

  // Generazione immediata Favicon dinamico Retina (64x64) e anti-flash sessione
  try {
    const rawV = sessionStorage.getItem('logosim_active_view') || 'home';
    const v = ['home', 'simulator', 'stats', 'repository'].includes(rawV) ? rawV : 'home';
    const savedSubEarly = sessionStorage.getItem('logosim_sim_subview');
    const savedCaseIdEarly = sessionStorage.getItem('logosim_active_case_id');
    const sub = (savedSubEarly === 'setup')
      ? 'setup'
      : ((savedSubEarly === 'case' && savedCaseIdEarly) || savedCaseIdEarly ? 'case' : 'setup');
    if (sub === 'setup') {
      sessionStorage.removeItem('logosim_active_case_id');
      sessionStorage.removeItem('logosim_active_stats_case_id');
    }
    const mode = (sub === 'case') ? (sessionStorage.getItem('logosim_sim_view_mode') || 'neutral') : 'neutral';
    document.documentElement.setAttribute('data-initial-view', v);
    document.documentElement.setAttribute('data-active-view', v);
    document.documentElement.setAttribute('data-initial-subview', sub);
    document.documentElement.setAttribute('data-subview', sub);
    document.documentElement.setAttribute('data-initial-viewmode', mode);

    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const r = 15, w = 64, h = 64;
      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.lineTo(w - r, 0);
      ctx.quadraticCurveTo(w, 0, w, r);
      ctx.lineTo(w, h - r);
      ctx.quadraticCurveTo(w, h, w - r, h);
      ctx.lineTo(r, h);
      ctx.quadraticCurveTo(0, h, 0, h - r);
      ctx.lineTo(0, r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, 0, 64, 64);
      grad.addColorStop(0, '#0ea5e9');
      grad.addColorStop(0.5, '#38bdf8');
      grad.addColorStop(1, '#6366f1');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.stroke();
      ctx.fillStyle = '#020617';
      ctx.font = '900 31px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('LS', 32, 33);
      const dataUri = canvas.toDataURL('image/png');
      document.querySelectorAll("link[rel*='icon']").forEach(link => { link.href = dataUri; });
    }
  } catch (e) {}

  // Caricamento persistente dello storico reale da localStorage con protezione da dati corrotti/incompatibili
  let savedStats = { completed: 0, totalScore: 0, trapsSeen: 0, trapsCaught: 0, history: [] };
  try {
    const rawStats = localStorage.getItem('logosim_stats');
    if (rawStats) {
      const parsed = JSON.parse(rawStats);
      if (parsed && typeof parsed === 'object' && Array.isArray(parsed.history)) {
        savedStats = {
          completed: Number(parsed.completed) || 0,
          totalScore: Number(parsed.totalScore) || 0,
          trapsSeen: Number(parsed.trapsSeen) || 0,
          trapsCaught: Number(parsed.trapsCaught) || 0,
          history: parsed.history.filter(h => h && typeof h === 'object' && h.caseId)
        };
      } else {
        localStorage.removeItem('logosim_stats');
      }
    }
  } catch (e) {
    try { localStorage.removeItem('logosim_stats'); } catch (_) {}
  }

  const state = {
    selectedSubject: 'Tutte',
    selectedSubjects: [], // Selezione multipla materie sessione: [] (Tutte) o ['Deglutologia', 'Otorinolaringoiatria']
    selectedExamTagFilter: 'ALL',
    selectedExamTags: [], // Selezione multipla esami strumentali: [] (Tutto) o ['FEES', 'Manometria-HRM']
    selectedAgeGroup: 'ALL',
    selectedAgeGroups: [], // Selezione multipla fasce d'età: [] (Tutto) o ['Età Evolutiva']
    selectedTherapeuticGoal: 'ALL',
    selectedDifficulty: 'Tutto',
    selectedDifficulties: [], // Selezione multipla difficoltà: [] (Tutto) | ['Base'] | ['Intermedio'] | ['Avanzato']
    topicQuery: '',
    questionCountMode: 'auto', // 'auto' | 'base' | 'intermedio' | 'avanzato'
    questionTierMode: 'auto',
    currentCase: null,
    activeInstrumentalTag: null,
    caseReadMode: 'guided', // 'guided' | 'standard'
    patientViewMode: 'simplified', // 'simplified' | 'official'
    showOfficialRawReport: false,
    useDemoStats: (() => {
      if (!window.DEV_MODE) return false;
      try { return localStorage.getItem('logosim_demo_mode') === '1'; } catch (e) { return false; }
    })(), // Attivo solo se DEV_MODE === true e abilitato dallo sviluppatore
    statsSubjectFilter: 'Tutte',
    statsSubjectFilters: [], // Selezione multipla materie statistiche: [] (Tutte) o ['Deglutologia', 'Audiologia']
    chartZoomLevel: 1,
    selectedChartCaseId: null,
    selectedChartAttemptId: null,
    selectedChartAttemptNumber: null,
    chartDotConfirmedId: null,
    repoCategoryFilter: 'ALL',
    repoCategoryFilters: [],
    repoSearchQuery: '',
    trapsSubjectFilter: 'Tutti',
    trapsSearchQuery: '',
    historySubjectFilter: 'Tutte',
historySubjectFilters: [],
historyDifficultyFilters: [],
    historySearchQuery: '',
    statsDifficultyFilter: 'Tutti',
    statsDifficultyFilters: [], // Selezione multipla difficoltà statistiche: [] (Tutti) o ['Base', 'Intermedio']
    repoActiveSubTab: (() => {
      try {
        const savedTab = sessionStorage.getItem('logosim_repo_subtab');
        if (savedTab === 'kb' || savedTab === 'flashcards') return savedTab;
        return 'quaderno';
      } catch (e) {
        return 'quaderno';
      }
    })(),
    kbSubjectFilter: null,
    kbSearchQuery: '',
    kbSelectedCardId: null,
    kbOpenChapters: new Set(),
    kbNavHistory: [],
    kbMobileViewMode: 'tree',
    kbLoading: false,
    kbError: null,
    fcSubjectFilter: 'Tutte',
    fcDeckMode: 'all', // 'all' | 'review' | 'unseen'
    fcShuffledDeck: [],
    fcCurrentIndex: 0,
    fcIsFlipped: false,
    fcProgress: (() => {
      try {
        const raw = localStorage.getItem('logosim_flash_progress');
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          return parsed;
        }
        localStorage.removeItem('logosim_flash_progress');
        return {};
      } catch (e) {
        try { localStorage.removeItem('logosim_flash_progress'); } catch (_) {}
        return {};
      }
    })(),
    stats: savedStats
  };

  window.DEMO_CLINICAL_CASES_DB = Array.isArray(window.CLINICAL_CASES_DB)
    ? [...window.CLINICAL_CASES_DB]
    : [];
  window.REAL_PUBMED_CASES_DB = [];
  window.CASES_RUBRICS_MAP = {};
  window.KNOWLEDGE_BASE_CARDS = [];
  window.KNOWLEDGE_BASE_MAP = new Map();
  window.KNOWLEDGE_BASE_TERM_FREQ = new Map();

  const SUBJECT_DISPLAY_PREFIX_MAP = {
    'Audiologia': 'AUD',
    'Deglutologia': 'DEG',
    'Otorinolaringoiatria': 'ORL',
    'ORL & Voce': 'ORL',
    'Foniatria': 'FON',
    'Neurologia': 'NEU',
    'Diagnostica per Immagini': 'DIA',
    'Diagnostica': 'DIA'
  };

  function getSubjectPrefixCode(subject) {
    const s = String(subject || '').trim();
    if (SUBJECT_DISPLAY_PREFIX_MAP[s]) return SUBJECT_DISPLAY_PREFIX_MAP[s];
    const sLower = s.toLowerCase();
    if (sLower.includes('audio')) return 'AUD';
    if (sLower.includes('deglut')) return 'DEG';
    if (sLower.includes('otorino') || sLower.includes('orl')) return 'ORL';
    if (sLower.includes('foniatr') || sLower.includes('voce')) return 'FON';
    if (sLower.includes('neurol')) return 'NEU';
    if (sLower.includes('diagnost')) return 'DIA';
    return 'CAS';
  }

  function assignDeterministicDisplayCodes(casesArray) {
    if (!Array.isArray(casesArray)) return casesArray;
    const countersByPrefix = {};
    casesArray.forEach(c => {
      if (!c) return;
      const prefix = getSubjectPrefixCode(c.subject);
      const existingMatch = String(c.id || '').match(/^([A-Z]{3,4})-(\d+)$/i);
      if (existingMatch && existingMatch[1].toUpperCase() !== 'PMID') {
        const rawPre = existingMatch[1].toUpperCase();
        const normPre = rawPre === 'DIAG' ? 'DIA' : rawPre;
        const num = parseInt(existingMatch[2], 10);
        if (!isNaN(num)) {
          countersByPrefix[normPre] = Math.max(countersByPrefix[normPre] || 0, num);
          c.displayCode = `${normPre}-${String(num).padStart(3, '0')}`;
          return;
        }
      }
      countersByPrefix[prefix] = (countersByPrefix[prefix] || 0) + 1;
      c.displayCode = `${prefix}-${String(countersByPrefix[prefix]).padStart(3, '0')}`;
    });
    return casesArray;
  }

  function getCaseDisplayCode(caseOrId, fallbackSubject = null) {
    if (!caseOrId) return '';
    if (typeof caseOrId === 'object') {
      if (caseOrId.displayCode) return caseOrId.displayCode;
      const found = (window.CLINICAL_CASES_DB || []).find(c => c.id === caseOrId.id)
        || (window.REAL_PUBMED_CASES_DB || []).find(c => c.id === caseOrId.id)
        || (window.DEMO_CLINICAL_CASES_DB || []).find(c => c.id === caseOrId.id);
      if (found && found.displayCode) {
        caseOrId.displayCode = found.displayCode;
        return found.displayCode;
      }
      const m = String(caseOrId.id || '').match(/^([A-Z]{3,4})-(\d+)$/i);
      if (m && m[1].toUpperCase() !== 'PMID') {
        const pre = m[1].toUpperCase() === 'DIAG' ? 'DIA' : m[1].toUpperCase();
        return `${pre}-${String(parseInt(m[2], 10)).padStart(3, '0')}`;
      }
      return caseOrId.id || '';
    }
    const rawId = String(caseOrId).trim();
    const found = (window.CLINICAL_CASES_DB || []).find(c => c.id === rawId || c.displayCode === rawId)
      || (window.REAL_PUBMED_CASES_DB || []).find(c => c.id === rawId || c.displayCode === rawId)
      || (window.DEMO_CLINICAL_CASES_DB || []).find(c => c.id === rawId || c.displayCode === rawId);
    if (found && found.displayCode) return found.displayCode;
    const m = rawId.match(/^([A-Z]{3,4})-(\d+)$/i);
    if (m && m[1].toUpperCase() !== 'PMID') {
      const pre = m[1].toUpperCase() === 'DIAG' ? 'DIA' : m[1].toUpperCase();
      return `${pre}-${String(parseInt(m[2], 10)).padStart(3, '0')}`;
    }
    if (fallbackSubject) {
      return `${getSubjectPrefixCode(fallbackSubject)}-001`;
    }
    return rawId;
  }
  window.getCaseDisplayCode = getCaseDisplayCode;
  window.assignDeterministicDisplayCodes = assignDeterministicDisplayCodes;
  assignDeterministicDisplayCodes(window.DEMO_CLINICAL_CASES_DB);

  function adaptPubMedSimulatedCase(rawCase) {
    const meta = rawCase.metadata || {};
    const prof = rawCase.patientProfile || {};
    const rec = rawCase.medicalRecords || {};
    const simp = rec.simplifiedNarrative || {};
    const form = rec.formalClinicalRecord || {};
    const findings = Array.isArray(rawCase.diagnosticFindings) ? rawCase.diagnosticFindings : [];
    const out = rawCase.expectedOutcome || {};

    const pmid = meta.pmid ? String(meta.pmid) : '';
    const caseId = meta.caseId ? String(meta.caseId) : `PMID-${pmid || '000000'}`;
    const rawSubj = meta.subjectArea || 'Deglutologia';
    const subject = rawSubj === 'Diagnostica' ? 'Diagnostica per Immagini' : rawSubj;
    const difficulty = meta.difficulty || 'Intermedio';
    const qCount = difficulty === 'Base' ? 3 : difficulty === 'Intermedio' ? 4 : 5;
    const age = Number(prof.ageYears ?? 48);
    const sex = prof.biologicalSex === 'F' ? 'F' : 'M';
    const ageGroup = age < 18 ? 'Età Evolutiva' : age < 65 ? 'Adulto' : 'Anziano';
    const ageIcon = ageGroup === 'Età Evolutiva' ? '👶' : ageGroup === 'Adulto' ? '🧑' : '🧓';

    const examTags = [];
    const instrumentalReports = {};
    const simplifiedInstrumental = {};

    // Mappa ogni singolo referto di diagnosticFindings in un tag distinto così TUTTI gli esami del paziente sono visibili e selezionabili
    findings.forEach((f, idx) => {
      const gType = f.graphicalData?.type || 'CUSTOM_CHART';
      const nameLower = String(f.examName || '').toLowerCase();
      let tag = '';
      if (nameLower.includes('audiometr') || nameLower.includes('play audiometry')) tag = 'Audiometria';
      else if (nameLower.includes('impedenz') || nameLower.includes('timpan')) tag = 'Impedenzometria';
      else if (nameLower.includes('abr') || nameLower.includes('potenziali evocati')) tag = 'ABR';
      else if (nameLower.includes('acufenometr') || nameLower.includes('profilo percettivo') || nameLower.includes('oae')) tag = 'OAE';
      else if (nameLower.includes('stroboscop') || nameLower.includes('laringotracheo') || nameLower.includes('sunnybrook')) tag = 'Stroboscopia';
      else if (nameLower.includes('fibrolaringoscop') || nameLower.includes('laringoscop')) tag = 'Fibrolaringoscopia';
      else if (nameLower.includes('analisi acustica') || nameLower.includes('mdvp') || nameLower.includes('prosodia')) tag = 'Analisi Acustica della Voce';
      else if (nameLower.includes('nasometr')) tag = 'Nasometria';
      else if (nameLower.includes('vfs') || nameLower.includes('videofluoroscop') || nameLower.includes('esofagogramma') || nameLower.includes('angio-tc')) tag = 'VFS';
      else if (nameLower.includes('fees') || nameLower.includes('endoscop')) tag = 'FEES';
      else if (nameLower.includes('manometr') || nameLower.includes('hrm') || nameLower.includes('pression')) tag = 'Manometria-HRM';
      else if (nameLower.includes('robertson') || nameLower.includes('semg')) tag = 'sEMG';
      else if (nameLower.includes('percettiva') || nameLower.includes('girbas') || nameLower.includes('vhi')) tag = 'Valutazione Percettiva';
      else if (nameLower.includes('deglutitoria') || nameLower.includes('guss') || nameLower.includes('eat-10') || nameLower.includes('test dell')) tag = 'Valutazione Deglutitoria';
      else if (nameLower.includes('tc ') || nameLower.startsWith('tc') || nameLower.includes('tomografia')) tag = 'TC';
      else if (nameLower.includes('rm ') || nameLower.startsWith('rm') || nameLower.includes('risonanza')) tag = 'RM';
      else if (nameLower.includes('bilancio articolatorio') || nameLower.includes('intelligibilit')) tag = 'Bilancio Articolatorio';
      else if (nameLower.includes('soglia uditiva') || nameLower.includes('confronto soglia') || nameLower.includes('canaloplastica')) tag = 'Audiometria Post-Op';
      else if (gType === 'AUDIOMETRY') tag = 'Audiometria';
      else if (gType === 'HRM') tag = 'Manometria-HRM';
      else if (gType === 'VOICE_ACOUSTICS') tag = 'Analisi Acustica della Voce';
      else if (gType === 'ABR') tag = 'ABR';
      else {
        const cleanBase = String(f.examName || '').split('(')[0].trim();
        tag = (cleanBase && cleanBase.length <= 24 && cleanBase.split(/\s+/).length <= 3) ? cleanBase : 'Referto Strumentale';
      }

      if (examTags.includes(tag)) {
        tag = tag === 'Audiometria' ? 'Impedenzometria' : tag === 'FEES' ? 'VFS' : `${tag}-${idx + 1}`;
      }
      examTags.push(tag);

      const stapedialData =
        f.stapedialReflexes ||
        f.graphicalData?.stapedialReflexes ||
        f.graphicalData?.tympanometry?.stapedialReflexes ||
        null;

      const imgUrl = f.graphicalData?.imageUrl || f.imageUrl || '';
      const imgCap = f.graphicalData?.imageCaption || f.imageCaption || '';
      const imgAlt = f.graphicalData?.imageAlt || f.imageAlt || '';
      const imgCred = f.graphicalData?.imageCredit || f.imageCredit || '';

      instrumentalReports[tag] = {
        title: f.examName || `Referto Strumentale ${tag}`,
        reportText: f.clinicalInterpretation || '',
        normativeReference: f.normativeReference || '',
        graphicalData: f.graphicalData,
        imageUrl: imgUrl,
        imageCaption: imgCap,
        imageAlt: imgAlt,
        imageCredit: imgCred,
        stapedialReflexes: stapedialData,
        vizData: {
          graphicalData: f.graphicalData,
          imageUrl: imgUrl,
          imageCaption: imgCap,
          imageAlt: imgAlt,
          imageCredit: imgCred,
          stapedialReflexes: stapedialData,
          normativeReference: f.normativeReference || '',
          findingSummary: f.clinicalInterpretation || ''
        }
      };

      simplifiedInstrumental[tag] = f.clinicalInterpretation || '';

      // Se il referto AUDIOMETRY include dati di Impedenzometria/Timpanometria e non esiste già un referto Impedenzometria separato,
      // espone anche la tab dedicata #Impedenzometria con Timpanogramma e Riflessi Stapediali Adattivi
      const hasSeparateTympFinding = findings.some(
        (other, otherIdx) =>
          otherIdx !== idx &&
          /impedenz|timpan/i.test(String(other.examName || '')) &&
          !/audiometr|play audiometry/i.test(String(other.examName || ''))
      );
      if (
        tag === 'Audiometria' &&
        f.graphicalData?.tympanometry &&
        !hasSeparateTympFinding &&
        !examTags.includes('Impedenzometria')
      ) {
        examTags.push('Impedenzometria');
        const tympRefText =
          'Timpanogramma Tipo A: picco -50 / +50 daPa • Compliance statica 0.3 – 1.6 ml • Riflessi stapediali: 70 – 95 dB HL';
        instrumentalReports['Impedenzometria'] = {
          title: 'Impedenzometria (Timpanogramma e Riflessia Stapediale)',
          reportText: f.clinicalInterpretation || '',
          normativeReference: tympRefText,
          graphicalData: f.graphicalData,
          stapedialReflexes: stapedialData,
          vizData: {
            graphicalData: f.graphicalData,
            stapedialReflexes: stapedialData,
            normativeReference: tympRefText,
            findingSummary: f.clinicalInterpretation || ''
          }
        };
        simplifiedInstrumental['Impedenzometria'] = f.clinicalInterpretation || '';
      }
    });

    if (examTags.length === 0) examTags.push('FEES');

    const isTrap = out.isPertinentToLogopedics === false;
    const goalBySubj = {
      'Audiologia': 'Funzione Uditiva, Tubarica & Percettiva',
      'Otorinolaringoiatria': 'Funzione Glottica, Vocale & Pneumofonica',
      'Deglutologia': 'Propulsione Faringea & Dinamica Sfinteriale',
      'Diagnostica per Immagini': 'Fase Oro-Faringea & Protezione Vie Aeree'
    };

    const ptInitials = (() => {
      const rawFull = `${prof.firstName || ''} ${prof.lastName || ''}`.trim();
      if (!rawFull) return 'N.D.';
      return rawFull
        .split(/[\s\-]+/)
        .filter(Boolean)
        .map(part => (part.endsWith('.') ? part.toUpperCase() : `${part.charAt(0).toUpperCase()}.`))
        .join('');
    })();

    const chiefComplaintText = (prof.chiefComplaint || `quadro clinico di ${subject}`)
      .replace(/\s*\([^)]*\)/g, '')
      .replace(/\.$/, '')
      .trim();
    const examsJoined = examTags.join(', ');
    const primaryExam = examTags[0] || examsJoined;
    const primaryNormRef = findings[0]?.normativeReference || 'standard normativi di riferimento';

    const cleanTriageStr = (s) => (typeof window.sanitizeUiTriageText === 'function' ? window.sanitizeUiTriageText(s) : String(s || ''));

    const baseFallbackRubric = {
      q1_groups: [
        { label: `Lettura del dato principale (${primaryExam})`, terms: ['db', 'hz', 'mmhg', 'ms', 'jitter', 'shimmer', 'hnr', 'onda', 'soglia', 'pressione', 'ues', 'les', 'latenza', 'timpan', 'pas', 'yale', 'nasalance', 'tracciato'] }
      ],
      q2_groups: [
        { label: `Meccanismo o causa essenziale (${chiefComplaintText})`, terms: ['fisiopatolog', 'lesione', 'deficit', 'nerv', 'muscol', 'cocle', 'laring', 'faring', 'esofag', 'veli', 'gangli', 'sinaps', 'otoferlin', 'granulom', 'acalasi', 'opmd', 'aort', 'miller', 'wilson', 'virus', 'sars'] }
      ],
      q3_groups: [
        { label: isTrap ? 'Riconoscimento priorità medico-chirurgica e invio specialistico' : 'Impostazione del primo passo operativo logopedico', terms: isTrap ? ['medico', 'chirurg', 'urgen', 'priorit', 'invio', 'specialistic', 'controindicat', 'red flag', 'trabocchetto'] : ['logoped', 'counselling', 'riabilit', 'trattament', 'compenso', 'sicurezza', 'presa in carico'] }
      ],
      trapExplanation: cleanTriageStr(out.redFlagJustification || out.logopedicDiagnosis || 'Valutazione multidisciplinare e condotta operativa secondo evidenze cliniche.'),
      tutorSolution: {
        q1: `**Lettura del Dato Strumentale (${examsJoined}):** ${findings.map(f => `*${f.examName}*: ${f.clinicalInterpretation}`).join(' • ')}`,
        q2: `**Meccanismo Anatomo-Fisiopatologico (${ptInitials}, ${age} anni):** ${out.logopedicDiagnosis || prof.chiefComplaint}. ${form.proximatePathologicalAnamnesis || ''}`,
        q3: cleanTriageStr(`**Primo Passo Operativo:** ${(out.recommendedTreatmentPlan || []).join('; ')}. ${out.redFlagJustification ? `**Nota Triage:** ${out.redFlagJustification}` : ''}`)
      }
    };

    const intermedioFallbackRubric = {
      q1_groups: baseFallbackRubric.q2_groups,
      q2_groups: baseFallbackRubric.q1_groups,
      q3_groups: baseFallbackRubric.q3_groups,
      q4_groups: [
        { label: 'Limiti operativi, precauzioni e fattori di rischio', terms: ['eserciz', 'manovr', 'postur', 'consistenz', 'iddsi', 'training', 'vocale', 'percettiv', 'deglut', 'igiene', 'sovte', 'articol', 'ling', 'botulin', 'rischi', 'controindicat', 'fatica', 'monitoragg'] }
      ],
      trapExplanation: baseFallbackRubric.trapExplanation,
      tutorSolution: {
        q1: baseFallbackRubric.tutorSolution.q2,
        q2: baseFallbackRubric.tutorSolution.q1,
        q3: baseFallbackRubric.tutorSolution.q3,
        q4: cleanTriageStr(`**Strategia, Limiti e Fattori di Rischio:** ${(out.recommendedTreatmentPlan || []).slice(1).join('; ') || 'Attenzione alle precauzioni biomeccaniche e ai fattori di rischio specifici del paziente.'}`)
      }
    };

    const avanzatoFallbackRubric = {
      q1_groups: baseFallbackRubric.q2_groups,
      q2_groups: baseFallbackRubric.q3_groups,
      q3_groups: baseFallbackRubric.q1_groups,
      q4_groups: intermedioFallbackRubric.q4_groups,
      q5_groups: [
        { label: 'Gestione multidisciplinare e indicatori oggettivi di follow-up', terms: ['follow-up', 'controllo', 'rivalutazion', 'strumental', 'migliorament', 'recupero', 'soglia', 'score', 'multidisciplin', 'équipe', 'specialistic'] }
      ],
      trapExplanation: baseFallbackRubric.trapExplanation,
      tutorSolution: {
        q1: baseFallbackRubric.tutorSolution.q2,
        q2: baseFallbackRubric.tutorSolution.q3,
        q3: baseFallbackRubric.tutorSolution.q1,
        q4: intermedioFallbackRubric.tutorSolution.q4,
        q5: `**Gestione Multidisciplinare e Follow-up:** Rivalutazione strumentale comparativa su ${examsJoined} in équipe rispetto ai riferimenti normativi (${primaryNormRef}).`
      }
    };

    const baseTierQuestions = [
      {
        num: 1,
        argomento: 'Lettura del dato / segno principale',
        badge: 'Lettura del dato / segno principale',
        domanda: `Concentrandoti sul referto di ${primaryExam} del paziente ${ptInitials}, quale parametro o segno principale risulta fuori norma?`,
        prompt: `Concentrandoti sul referto di ${primaryExam} del paziente ${ptInitials}, quale parametro o segno principale risulta fuori norma?`,
        suggerimento: `Confronta i valori riportati in ${primaryExam} con le soglie fisiologiche di riferimento (${primaryNormRef}).`
      },
      {
        num: 2,
        argomento: 'Meccanismo o causa essenziale',
        badge: 'Meccanismo o causa essenziale',
        domanda: `Osservando l'anamnesi e l'esame clinico di ${ptInitials} (${age} anni), quale struttura anatomica o meccanismo essenziale causa ${chiefComplaintText}?`,
        prompt: `Osservando l'anamnesi e l'esame clinico di ${ptInitials} (${age} anni), quale struttura anatomica o meccanismo essenziale causa ${chiefComplaintText}?`,
        suggerimento: `Individua il distretto anatomico o il nervo cranico direttamente coinvolto nel sintomo principale di ${ptInitials}.`
      },
      {
        num: 3,
        argomento: 'Primo passo operativo',
        badge: 'Primo passo operativo',
        domanda: `Alla luce dei dati principali in cartella per ${ptInitials}, qual è la condotta iniziale più appropriata tra presa in carico, approfondimento o invio specialistico, e perché?`,
        prompt: `Alla luce dei dati principali in cartella per ${ptInitials}, qual è la condotta iniziale più appropriata tra presa in carico, approfondimento o invio specialistico, e perché?`,
        suggerimento: `Valuta se il quadro consente di avviare subito indicazioni riabilitative o richiede prima una valutazione specialistica.`
      }
    ];

    const intermedioTierQuestions = [
      {
        num: 1,
        argomento: 'Inquadramento clinico-funzionale',
        badge: 'Inquadramento clinico-funzionale',
        domanda: `Come si collegano i sintomi di ${chiefComplaintText} riferiti da ${ptInitials} (${age} anni) con i rilievi oggettivi emersi all'esame clinico al bedside?`,
        prompt: `Come si collegano i sintomi di ${chiefComplaintText} riferiti da ${ptInitials} (${age} anni) con i rilievi oggettivi emersi all'esame clinico al bedside?`,
        suggerimento: `Metti in relazione il disturbo riferito in anamnesi con i segni funzionali rilevati all'esame obiettivo.`
      },
      {
        num: 2,
        argomento: 'Valutazione e approfondimento',
        badge: 'Valutazione e approfondimento',
        domanda: `Come integri le evidenze quantitative dei referti di ${examsJoined} nell'inquadramento funzionale di ${ptInitials}?`,
        prompt: `Come integri le evidenze quantitative dei referti di ${examsJoined} nell'inquadramento funzionale di ${ptInitials}?`,
        suggerimento: `Incrocia i valori numerici dei referti di ${examsJoined} con i segni clinici del paziente.`
      },
      {
        num: 3,
        argomento: 'Gestione e obiettivo prioritario',
        badge: 'Gestione e obiettivo prioritario',
        domanda: `Collegando quadro clinico ed esiti di ${examsJoined} per ${ptInitials}, qual è la condotta iniziale più appropriata tra presa in carico, approfondimento o invio specialistico, e quale obiettivo prioritario definisci?`,
        prompt: `Collegando quadro clinico ed esiti di ${examsJoined} per ${ptInitials}, qual è la condotta iniziale più appropriata tra presa in carico, approfondimento o invio specialistico, e quale obiettivo prioritario definisci?`,
        suggerimento: `Bilancia gli esiti di ${primaryExam} con i criteri di appropriatezza e sicurezza clinica.`
      },
      {
        num: 4,
        argomento: 'Limiti e fattori di rischio',
        badge: 'Limiti e fattori di rischio',
        domanda: `Quali limiti funzionali, precauzioni o fattori di rischio occorre considerare nella gestione del paziente ${ptInitials}?`,
        prompt: `Quali limiti funzionali, precauzioni o fattori di rischio occorre considerare nella gestione del paziente ${ptInitials}?`,
        suggerimento: `Valuta le condizioni biomeccaniche o cliniche in cartella che richiedono cautele specifiche.`
      }
    ];

    const avanzatoTierQuestions = [
      {
        num: 1,
        argomento: 'Diagnosi differenziale',
        badge: 'Diagnosi differenziale',
        domanda: `Quale meccanismo eziopatogenetico spiega il quadro di ${ptInitials} (${age} anni) e quali ipotesi vanno discusse in diagnosi differenziale?`,
        prompt: `Quale meccanismo eziopatogenetico spiega il quadro di ${ptInitials} (${age} anni) e quali ipotesi vanno discusse in diagnosi differenziale?`,
        suggerimento: ''
      },
      {
        num: 2,
        argomento: 'Red flags e indicatori critici',
        badge: 'Red flags e indicatori critici',
        domanda: `Valuta l'eventuale presenza di red flags nella cartella di ${ptInitials} e giustifica la condotta prioritaria tra presa in carico, approfondimento o invio specialistico.`,
        prompt: `Valuta l'eventuale presenza di red flags nella cartella di ${ptInitials} e giustifica la condotta prioritaria tra presa in carico, approfondimento o invio specialistico.`,
        suggerimento: ''
      },
      {
        num: 3,
        argomento: 'Interpretazione strumentale complessa',
        badge: 'Interpretazione strumentale complessa',
        domanda: `Fornisci un'interpretazione integrata dei tracciati e parametri strumentali (${examsJoined}) eseguiti su ${ptInitials}.`,
        prompt: `Fornisci un'interpretazione integrata dei tracciati e parametri strumentali (${examsJoined}) eseguiti su ${ptInitials}.`,
        suggerimento: ''
      },
      {
        num: 4,
        argomento: 'Strategia e controindicazioni',
        badge: 'Strategia e controindicazioni',
        domanda: `Definisci la strategia d'intervento per ${ptInitials}, motivandone il razionale neurofisiologico ed esplicitando eventuali manovre controindicate.`,
        prompt: `Definisci la strategia d'intervento per ${ptInitials}, motivandone il razionale neurofisiologico ed esplicitando eventuali manovre controindicate.`,
        suggerimento: ''
      },
      {
        num: 5,
        argomento: 'Gestione multidisciplinare e follow-up',
        badge: 'Gestione multidisciplinare e follow-up',
        domanda: `Come imposti il coordinamento multidisciplinare e gli indicatori quantitativi di follow-up su ${examsJoined} per il paziente ${ptInitials}?`,
        prompt: `Come imposti il coordinamento multidisciplinare e gli indicatori quantitativi di follow-up su ${examsJoined} per il paziente ${ptInitials}?`,
        suggerimento: ''
      }
    ];

    const tiers = {
      base: {
        _levelEqualized: true,
        tierKey: 'base',
        difficulty: 'Base',
        count: 3,
        title: 'Livello Base — 3 Domande Guidate',
        questions: baseTierQuestions,
        rubric: baseFallbackRubric
      },
      intermedio: {
        _levelEqualized: true,
        tierKey: 'intermedio',
        difficulty: 'Intermedio',
        count: 4,
        title: 'Livello Intermedio — 4 Domande Cliniche',
        questions: intermedioTierQuestions,
        rubric: intermedioFallbackRubric
      },
      avanzato: {
        _levelEqualized: true,
        tierKey: 'avanzato',
        difficulty: 'Avanzato',
        count: 5,
        title: 'Livello Avanzato — 5 Domande ad Alta Autonomia',
        questions: avanzatoTierQuestions,
        rubric: avanzatoFallbackRubric
      }
    };

    const caseStubForEqualizer = {
      id: caseId,
      subject,
      topic: chiefComplaintText,
      title: chiefComplaintText,
      isTrap,
      examTags,
      instrumentalReports,
      patient: { name: ptInitials, age, sex }
    };

    // Se data/cases_rubrics.json (window.CASES_RUBRICS_MAP) contiene una voce per questo caso,
    // riallinea gli slot e sanitizza le tracce tramite remapTierSlotsToLevelSchema senza modificare il JSON su disco
    const rubricsMap = (window.CASES_RUBRICS_MAP && typeof window.CASES_RUBRICS_MAP === 'object')
      ? window.CASES_RUBRICS_MAP
      : {};
    const externalEntry = rubricsMap[caseId] || rubricsMap[pmid] || (rawCase.id && rubricsMap[rawCase.id]) || null;
    if (externalEntry && externalEntry.tiers && typeof externalEntry.tiers === 'object') {
      ['base', 'intermedio', 'avanzato'].forEach(key => {
        const extTier = externalEntry.tiers[key];
        if (extTier && typeof extTier === 'object') {
          const fallbackRub = tiers[key].rubric;
          const mergedRawTier = {
            ...extTier,
            questions: Array.isArray(extTier.questions) && extTier.questions.length > 0
              ? extTier.questions
              : tiers[key].questions,
            rubric: (extTier.rubric && typeof extTier.rubric === 'object')
              ? {
                  ...fallbackRub,
                  ...extTier.rubric,
                  tutorSolution: {
                    ...fallbackRub.tutorSolution,
                    ...(extTier.rubric.tutorSolution || {})
                  }
                }
              : fallbackRub
          };
          tiers[key] = typeof window.remapTierSlotsToLevelSchema === 'function'
            ? window.remapTierSlotsToLevelSchema(mergedRawTier, key, caseStubForEqualizer)
            : mergedRawTier;
        }
      });
    }

    const activeDefaultTierKey = difficulty === 'Base' ? 'base' : difficulty === 'Intermedio' ? 'intermedio' : 'avanzato';
    const activeDefaultQuestions = (tiers[activeDefaultTierKey] && Array.isArray(tiers[activeDefaultTierKey].questions))
      ? tiers[activeDefaultTierKey].questions
      : baseTierQuestions;
    const activeDefaultRubric = (tiers[activeDefaultTierKey] && tiers[activeDefaultTierKey].rubric)
      ? tiers[activeDefaultTierKey].rubric
      : baseFallbackRubric;

    return {
      id: caseId,
      pmid,
      isRealPubMedCase: true,
      rawSimulatedCase: rawCase,
      subject,
      rawSubjectArea: rawSubj,
      topic: chiefComplaintText || 'Caso Clinico',
      difficulty,
      defaultQuestionCount: qCount,
      isTrap,
      examTags,
      defaultExamTag: examTags[0],
      title: `${chiefComplaintText || 'Caso Clinico'}`,
      ageGroup,
      ageBadge: `${ageIcon} ${age} anni • ${sex} (${ageGroup})`,
      therapeuticCategory: goalBySubj[subject] || 'Fase Oro-Faringea & Protezione Vie Aeree',
      unlockedTherapeuticGoal: cleanTriageStr((out.recommendedTreatmentPlan && out.recommendedTreatmentPlan[0]) || out.logopedicDiagnosis || chiefComplaintText),
      patient: {
        name: (() => {
          const rawFull = `${prof.firstName || ''} ${prof.lastName || ''}`.trim();
          if (!rawFull) return 'N.D.';
          return rawFull
            .split(/[\s\-]+/)
            .filter(Boolean)
            .map(part => (part.endsWith('.') ? part.toUpperCase() : `${part.charAt(0).toUpperCase()}.`))
            .join('');
        })(),
        age,
        sex,
        occupation: prof.occupationOrSchooling || 'N/D',
        referral: prof.referralSource || `Specialista in ${subject}`,
        referralSource: prof.referralSource || `Specialista in ${subject}`,
        comorbidities: form.comorbidities || [],
        medications: form.currentMedications || [],
        remoteHistory: form.remotePathologicalAnamnesis || '',
        history: form.proximatePathologicalAnamnesis || simp.patientOrCaregiverStory || '',
        symptoms: `${chiefComplaintText || ''}${simp.perceivedImpactOnDailyLife ? ` — ${simp.perceivedImpactOnDailyLife}` : ''}`
      },
      anamnesi: [
        form.remotePathologicalAnamnesis ? `**Anamnesi Patologica Remota (APR):** ${form.remotePathologicalAnamnesis}` : `**Anamnesi Patologica Remota (APR):** Nessun dato aggiuntivo in anamnesi patologica remota.`,
        ...(Array.isArray(form.comorbidities) && form.comorbidities.length > 0
          ? [`**Comorbidità Rilevanti:** ${form.comorbidities.join(' • ')}`]
          : []),
        ...(Array.isArray(form.currentMedications) && form.currentMedications.length > 0
          ? [`**Terapia Farmacologica / Medica in Atto:** ${form.currentMedications.join(' • ')}`]
          : [])
      ].filter(Boolean),
      bedside: [
        `**Esame Obiettivo Specialistico e Bilancio Nervi Cranici:** ${form.clinicalExaminationSummary || 'Valutazione clinica specialistica completata.'}`
      ],
      simplified: {
        history: simp.patientOrCaregiverStory || '',
        symptoms: simp.perceivedImpactOnDailyLife || chiefComplaintText || '',
        anamnesi: [
          ...(Array.isArray(simp.mainConcerns) ? simp.mainConcerns.map((c, i) => `**Obiettivo / Preoccupazione del Colloquio #${i + 1}:** ${c}`) : [])
        ].filter(Boolean),
        bedside: [
          `**Osservazione Clinica Guidata (${age} anni):** ${form.clinicalExaminationSummary || ''}`
        ],
        instrumentalReports: simplifiedInstrumental
      },
      diagnosticFindings: findings,
      instrumentalReports,
      tiers,
      questions: activeDefaultQuestions,
      rubric: activeDefaultRubric,
      unlockedDefinitions: (externalEntry && Array.isArray(externalEntry.unlockedDefinitions) && externalEntry.unlockedDefinitions.length > 0)
        ? externalEntry.unlockedDefinitions.map(d => ({
            ...d,
            term: cleanTriageStr(d.term || ''),
            definition: cleanTriageStr(d.definition || ''),
            caseId,
            subject
          }))
        : [
            {
              id: `DEF-${pmid}`,
              caseId,
              subject,
              term: prof.chiefComplaint.replace(/\.$/, ''),
              category: 'Segni Strumentali & Scale',
              definition: `Caso clinico (${subject}): ${findings[0]?.examName || 'Valutazione strumentale'} — ${findings[0]?.normativeReference || ''}.`
            }
          ]
    };
  }

  async function loadCasesRubricsFromBackend() {
    if (window.CASES_RUBRICS_MAP && typeof window.CASES_RUBRICS_MAP === 'object' && Object.keys(window.CASES_RUBRICS_MAP).length > 0) {
      return window.CASES_RUBRICS_MAP;
    }
    try {
      const resp = await fetch('data/cases_rubrics.json');
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const data = await resp.json();
      window.CASES_RUBRICS_MAP = (data && typeof data === 'object' && !Array.isArray(data)) ? data : {};
      return window.CASES_RUBRICS_MAP;
    } catch (err) {
      console.warn('Caricamento data/cases_rubrics.json non riuscito (fallback a {}):', err);
      window.CASES_RUBRICS_MAP = window.CASES_RUBRICS_MAP || {};
      return window.CASES_RUBRICS_MAP;
    }
  }

  async function loadRealPubMedCasesFromBackend() {
    if (Array.isArray(window.REAL_PUBMED_CASES_DB) && window.REAL_PUBMED_CASES_DB.length > 0) {
      return window.REAL_PUBMED_CASES_DB;
    }
    try {
      await loadCasesRubricsFromBackend();
      const response = await fetch('data/real-test-cases.json');
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const rawCases = Array.isArray(data) ? data : (Array.isArray(data.cases) ? data.cases : []);
      window.REAL_PUBMED_CASES_DB = assignDeterministicDisplayCodes(rawCases.map(adaptPubMedSimulatedCase));
      return window.REAL_PUBMED_CASES_DB;
    } catch (err) {
      console.error('Errore caricamento data/real-test-cases.json via fetch. Assicurarsi di aprire LogoSim tramite un server HTTP locale (es. python -m http.server o Live Server):', err);
      const listContainer = document.getElementById('caseListContainer');
      if (listContainer) {
        listContainer.innerHTML = `
          <div style="font-size:0.84rem;color:#f87171;background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.35);border-radius:8px;padding:0.9rem;">
            <strong>⚠️ Errore caricamento casi clinici (<code>data/real-test-cases.json</code>)</strong><br/>
            Impossibile caricare il database dei casi reali tramite <code>fetch</code>. Assicurati di aprire l'applicazione tramite un <strong>server HTTP locale</strong> (es. <code>python -m http.server</code> o Live Server) e non tramite protocollo <code>file://</code>.
          </div>
        `;
      }
      return window.REAL_PUBMED_CASES_DB || [];
    }
  }

  async function loadKnowledgeBaseFromManifest() {
    if (Array.isArray(window.KNOWLEDGE_BASE_CARDS) && window.KNOWLEDGE_BASE_CARDS.length > 0) {
      return window.KNOWLEDGE_BASE_CARDS;
    }
    state.kbLoading = true;
    state.kbError = null;
    try {
      const manifestResp = await fetch('data/kb-manifest.json');
      if (!manifestResp.ok) {
        throw new Error(`Impossibile caricare data/kb-manifest.json (HTTP ${manifestResp.status})`);
      }
      const manifestData = await manifestResp.json();
      const filesList = Array.isArray(manifestData?.files) ? manifestData.files : [];
      if (filesList.length === 0) {
        throw new Error('data/kb-manifest.json non contiene file validi nella chiave "files".');
      }

      const allCards = [];
      const cardsMap = new Map();
      const termFreqMap = new Map();

      for (const fileName of filesList) {
        const cleanFile = String(fileName || '').trim();
        if (!cleanFile) continue;
        const fileUrl = cleanFile.startsWith('data/') ? cleanFile : `data/${cleanFile}`;
        const fileResp = await fetch(fileUrl);
        if (!fileResp.ok) {
          throw new Error(`Impossibile caricare ${fileUrl} (HTTP ${fileResp.status})`);
        }
        const rawKb = await fileResp.json();
        const cards = Array.isArray(rawKb) ? rawKb : (Array.isArray(rawKb?.schede) ? rawKb.schede : []);
        cards.forEach(card => {
          if (card && typeof card === 'object' && card.id) {
            allCards.push(card);
            cardsMap.set(card.id, card);
            if (Array.isArray(card.terminologia)) {
              const seenTermsInCard = new Set();
              card.terminologia.forEach(t => {
                const normTerm = String(t || '').trim().toLowerCase();
                if (normTerm && !seenTermsInCard.has(normTerm)) {
                  seenTermsInCard.add(normTerm);
                  termFreqMap.set(normTerm, (termFreqMap.get(normTerm) || 0) + 1);
                }
              });
            }
          }
        });
      }

      window.KNOWLEDGE_BASE_CARDS = allCards;
      window.KNOWLEDGE_BASE_MAP = cardsMap;
      window.KNOWLEDGE_BASE_TERM_FREQ = termFreqMap;
      state.kbLoading = false;
      state.kbError = null;

      // Imposta la prima materia disponibile come materia attiva di default
      if (allCards.length > 0 && (!state.kbSubjectFilter || state.kbSubjectFilter === 'Tutte')) {
        state.kbSubjectFilter = String(allCards[0].materia || 'Anatomia').trim();
      }
      if (allCards.length > 0 && !state.kbSelectedCardId) {
        const firstCard = allCards.find(c => String(c.materia || '').trim() === state.kbSubjectFilter) || allCards[0];
        if (firstCard) {
          state.kbSelectedCardId = firstCard.id;
          state.kbOpenChapters = new Set([`${firstCard.materia}:::${firstCard.macro_area}`]);
        }
      }

      return allCards;
    } catch (err) {
      state.kbLoading = false;
      state.kbError = err?.message || 'Errore di rete durante il caricamento della Knowledge Base.';
      console.error('Errore caricamento Knowledge Base tramite data/kb-manifest.json:', err);
      return window.KNOWLEDGE_BASE_CARDS || [];
    }
  }

  function formatHistoryDate(d = new Date()) {
    const pad = n => String(n).padStart(2, '0');
    const day = pad(d.getDate());
    const month = pad(d.getMonth() + 1);
    const year = String(d.getFullYear()).slice(-2);
    return `${day}/${month}/${year}`;
  }

  function calculateWeightedAverage(items) {
    if (!items || items.length === 0) return 0;
    let totalQ = 0;
    let correctQ = 0;
    items.forEach(item => {
      const qCount = item.totalQuestions || (item.difficulty === 'Base' ? 3 : item.difficulty === 'Intermedio' ? 4 : 5);
      const corr = item.correctQuestions != null ? item.correctQuestions : ((item.score / 100) * qCount);
      totalQ += qCount;
      correctQ += corr;
    });
    if (totalQ === 0) return 0;
    return Math.round((correctQ / totalQ) * 100);
  }

  const DEMO_HISTORY_DATA = [
    {
      caseId: 'DEG-01', subject: 'Deglutologia', difficulty: 'Base', score: 62, q1: 68, q2: 60, q3: 58, lexCount: 2, mistakes: 1, isTrap: false, trapCaught: false,
      attemptNumber: 1, date: '05/11/26', totalQuestions: 3, correctQuestions: 1.9,
      coachNote: 'Buon inquadramento iniziale della disfagia post-ictus: rivedere questo caso ti aiuterà a consolidare la distinzione tra ristagno vallecolare e penetrazione laringea (PAS 3).',
      shortSummary: 'Consolidare la distinzione tra ristagno vallecolare e penetrazione laringea (PAS 3).'
    },
    {
      caseId: 'DEG-01', subject: 'Deglutologia', difficulty: 'Intermedio', score: 82, q1: 85, q2: 80, q3: 82, lexCount: 3, mistakes: 0, isTrap: false, trapCaught: false,
      attemptNumber: 2, date: '12/11/26', totalQuestions: 4, correctQuestions: 3.3,
      coachNote: 'Notevole progresso al secondo tentativo! Ottima gestione delle manovre di deglutizione e del razionale posturale.',
      shortSummary: 'Secondo tentativo superato con 82/100: gestione ottimale delle posture di compenso.'
    },
    {
      caseId: 'ORL-01', subject: 'Otorinolaringoiatria', difficulty: 'Base', score: 68, q1: 72, q2: 66, q3: 65, lexCount: 2, mistakes: 0, isTrap: false, trapCaught: false,
      attemptNumber: 1, date: '06/11/26', totalQuestions: 3, correctQuestions: 2.0,
      coachNote: 'Ragionamento clinico ben impostato sui noduli vocali: utile da ripassare per affinare i termini stroboscopici (chiusura a clessidra) e il razionale degli esercizi SOVTE.',
      shortSummary: 'Buon inquadramento dei noduli vocali; ripassare glottide a clessidra e razionale SOVTE.'
    },
    {
      caseId: 'AUD-01', subject: 'Audiologia', difficulty: 'Base', score: 65, q1: 62, q2: 60, q3: 72, lexCount: 2, mistakes: 1, isTrap: false, trapCaught: false,
      attemptNumber: 1, date: '07/11/26', totalQuestions: 3, correctQuestions: 2.0,
      coachNote: 'Hai colto bene la natura trasmissiva dell\'OME pediatrica; puoi rivedere il caso per associare con ancora più sicurezza il timpanogramma piatto (Tipo B) all\'assenza dei riflessi.',
      shortSummary: 'Inquadrata l\'OME trasmissiva; associare timpanogramma Tipo B e assenza dei riflessi.'
    },
    {
      caseId: 'DIAG-01', subject: 'Diagnostica per Immagini', difficulty: 'Base', score: 72, q1: 75, q2: 70, q3: 70, lexCount: 2, mistakes: 0, isTrap: false, trapCaught: false,
      attemptNumber: 1, date: '08/11/26', totalQuestions: 3, correctQuestions: 2.2,
      coachNote: 'Buona prima lettura integrata di VFS e FEES: rivedilo quando vuoi ripassare la corrispondenza rapida tra i gradi della scala PAS e della Yale Pharyngeal Residue Scale.',
      shortSummary: 'Buona correlazione VFS/FEES; ripassare i gradi delle scale PAS e Yale.'
    },
    {
      caseId: 'DEG-03', subject: 'Deglutologia', difficulty: 'Avanzato', score: 42, q1: 55, q2: 52, q3: 25, lexCount: 1, mistakes: 1, isTrap: true, trapCaught: false,
      attemptNumber: 1, date: '09/11/26', totalQuestions: 5, correctQuestions: 2.1,
      coachNote: 'Quadro di esclusiva pertinenza medica che ha abbassato temporaneamente la media: quando faringe e UES sono integri ma il LES non si rilascia (IRP elevato), la priorità è l\'invio al gastroenterologo.',
      shortSummary: 'Esclusiva pertinenza medica: con faringe/UES integri e blocco del LES, inviare al gastroenterologo.'
    },
    {
      caseId: 'AUD-02', subject: 'Audiologia', difficulty: 'Intermedio', score: 76, q1: 78, q2: 74, q3: 76, lexCount: 1, mistakes: 0, isTrap: false, trapCaught: false,
      attemptNumber: 1, date: '10/11/26', totalQuestions: 4, correctQuestions: 3.0,
      coachNote: 'Bel salto di qualità sull\'otosclerosi e sulla lettura della tacca di Carhart a 2000 Hz associata a timpanogramma Tipo As e riflesso on-off.',
      shortSummary: 'Ottima lettura di tacca di Carhart a 2000 Hz e timpanogramma Tipo As.'
    },
    {
      caseId: 'ORL-02', subject: 'Otorinolaringoiatria', difficulty: 'Intermedio', score: 80, q1: 82, q2: 78, q3: 80, lexCount: 1, mistakes: 0, isTrap: false, trapCaught: false,
      attemptNumber: 1, date: '11/11/26', totalQuestions: 4, correctQuestions: 3.2,
      coachNote: 'Ottima correlazione anatomo-funzionale tra il decorso del nervo laringeo ricorrente sinistro e la paralisi cordale post-tiroidectomia.',
      shortSummary: 'Solida correlazione tra lesione del ricorrente sinistro e paralisi cordale.'
    },
    {
      caseId: 'ORL-02', subject: 'Otorinolaringoiatria', difficulty: 'Avanzato', score: 90, q1: 92, q2: 88, q3: 90, lexCount: 2, mistakes: 0, isTrap: false, trapCaught: false,
      attemptNumber: 2, date: '13/11/26', totalQuestions: 5, correctQuestions: 4.5,
      coachNote: 'Secondo tentativo eccellente a livello Avanzato! Padronanza completa del protocollo vocale post-chirurgico.',
      shortSummary: 'Secondo tentativo Avanzato superato con 90/100: eccellente padronanza riabilitativa.'
    },
    {
      caseId: 'DEG-02', subject: 'Deglutologia', difficulty: 'Intermedio', score: 81, q1: 84, q2: 80, q3: 78, lexCount: 1, mistakes: 0, isTrap: false, trapCaught: false,
      attemptNumber: 1, date: '11/11/26', totalQuestions: 4, correctQuestions: 3.2,
      coachNote: 'Netto miglioramento dopo il caso precedente! Hai scelto con precisione la rotazione del capo verso il lato paretico nella sindrome di Wallenberg.',
      shortSummary: 'Scelta precisa della rotazione del capo verso il lato leso e manovra di Mendelsohn.'
    },
    {
      caseId: 'DIAG-02', subject: 'Diagnostica per Immagini', difficulty: 'Intermedio', score: 85, q1: 86, q2: 84, q3: 85, lexCount: 1, mistakes: 0, isTrap: false, trapCaught: false,
      attemptNumber: 1, date: '11/11/26', totalQuestions: 4, correctQuestions: 3.4,
      coachNote: 'Interpretazione molto solida del tracciato HRM con ipocontrattilità faringea e impostazione corretta dei compensi senza affaticare la muscolatura.',
      shortSummary: 'Ottima lettura HRM dell\'ipocontrattilità e gestione del carico muscolare.'
    },
    {
      caseId: 'AUD-03', subject: 'Audiologia', difficulty: 'Avanzato', score: 88, q1: 88, q2: 85, q3: 92, lexCount: 1, mistakes: 0, isTrap: true, trapCaught: true,
      attemptNumber: 1, date: '12/11/26', totalQuestions: 5, correctQuestions: 4.4,
      coachNote: 'Quadro di esclusiva pertinenza medica riconosciuto con successo: hai individuato subito il Roll-Over vocale e il decadimento del riflesso come segni retrococleari da inviare a RM encefalo.',
      shortSummary: 'Invio specialistico centrato: riconosciuti Roll-Over e Decay per invio a RM encefalo.'
    },
    {
      caseId: 'ORL-03', subject: 'Otorinolaringoiatria', difficulty: 'Avanzato', score: 91, q1: 90, q2: 92, q3: 92, lexCount: 0, mistakes: 0, isTrap: true, trapCaught: true,
      attemptNumber: 1, date: '12/11/26', totalQuestions: 5, correctQuestions: 4.6,
      coachNote: 'Eccellente riconoscimento dell\'assenza di onda mucosa alla stroboscopia come Red Flag oncologica di competenza chirurgica ORL.',
      shortSummary: 'Invio specialistico centrato: riconosciuta l\'assenza di onda mucosa per invio ORL.'
    },
    {
      caseId: 'DIAG-03', subject: 'Diagnostica per Immagini', difficulty: 'Avanzato', score: 94, q1: 95, q2: 92, q3: 95, lexCount: 0, mistakes: 0, isTrap: true, trapCaught: true,
      attemptNumber: 1, date: '12/11/26', totalQuestions: 5, correctQuestions: 4.7,
      coachNote: 'Padronanza completa dei criteri diagnostici della dispnea glottica e del corretto invio chirurgico prima della presa in carico riabilitativa.',
      shortSummary: 'Invio specialistico centrato: priorità alla pervietà aerea chirurgica prima della logopedia.'
    },
    {
      caseId: 'DEG-04', subject: 'Deglutologia', difficulty: 'Intermedio', score: 78, q1: 80, q2: 76, q3: 78, lexCount: 1, mistakes: 0, isTrap: false, trapCaught: false,
      attemptNumber: 1, date: '12/11/26', totalQuestions: 4, correctQuestions: 3.1,
      coachNote: 'Buona gestione della selettività alimentare pediatrica e della coordinazione masticatoria.',
      shortSummary: 'Inquadrata la difficoltà ai solidi nel bambino ex-pretermine.'
    },
    {
      caseId: 'AUD-04', subject: 'Audiologia', difficulty: 'Base', score: 84, q1: 85, q2: 86, q3: 82, lexCount: 1, mistakes: 0, isTrap: false, trapCaught: false,
      attemptNumber: 1, date: '12/11/26', totalQuestions: 3, correctQuestions: 2.5,
      coachNote: 'Ottima correlazione tra otite siero-mucosa prescolare, timpanogramma tipo B e ricaduta sulle consonanti fricative.',
      shortSummary: 'Corretta lettura della CPA pediatrica e impostazione igiene tubarica.'
    },
    {
      caseId: 'ORL-04', subject: 'Otorinolaringoiatria', difficulty: 'Base', score: 86, q1: 84, q2: 88, q3: 86, lexCount: 1, mistakes: 0, isTrap: false, trapCaught: false,
      attemptNumber: 1, date: '13/11/26', totalQuestions: 3, correctQuestions: 2.6,
      coachNote: 'Buon approccio comportamentale e ludico alla disfonia infantile da noduli vocali.',
      shortSummary: 'Gestione comportamentale corretta senza indicazioni chirurgiche.'
    },
    {
      caseId: 'DIAG-04', subject: 'Diagnostica per Immagini', difficulty: 'Intermedio', score: 83, q1: 82, q2: 85, q3: 82, lexCount: 1, mistakes: 0, isTrap: false, trapCaught: false,
      attemptNumber: 1, date: '13/11/26', totalQuestions: 4, correctQuestions: 3.3,
      coachNote: 'Buona lettura dei segni endoscopici di laringomalacia e gestione della fatica durante la poppata.',
      shortSummary: 'Riconosciuta epiglottide a omega e coordinazione suzione-deglutizione-respirazione.'
    },
    {
      caseId: 'TRP-01', fallbackCaseId: 'AUD-03', demoTitle: 'Pertinenza Medica: Otite media acuta purulenta con febbre alta', subject: 'Audiologia', difficulty: 'Base', score: 90, q1: 88, q2: 92, q3: 90, lexCount: 1, mistakes: 0, isTrap: true, trapCaught: true,
      attemptNumber: 1, date: '13/11/26', totalQuestions: 3, correctQuestions: 2.7,
      coachNote: 'Quadro di esclusiva pertinenza medica riconosciuto subito: presenza di infezione acuta che richiede terapia medica pediatrica/ORL.',
      shortSummary: 'Pertinenza medica riconosciuta: invio medico immediato per otite acuta.'
    },
    {
      caseId: 'TRP-02', fallbackCaseId: 'DEG-03', demoTitle: 'Pertinenza Medica: Diverticolo di Zenker sintomatico con rigurgito', subject: 'Deglutologia', difficulty: 'Intermedio', score: 48, q1: 60, q2: 55, q3: 30, lexCount: 0, mistakes: 1, isTrap: true, trapCaught: false,
      attemptNumber: 1, date: '13/11/26', totalQuestions: 4, correctQuestions: 1.9,
      coachNote: 'Attenzione al diverticolo di Zenker: le manovre di forza non risolvono l\'ostruzione meccanica, serve valutazione chirurgica.',
      shortSummary: 'Pertinenza medica non riconosciuta: ostruzione meccanica da diverticolo di competenza chirurgica.'
    },
    {
      caseId: 'TRP-03', fallbackCaseId: 'ORL-03', demoTitle: 'Pertinenza Medica: Edema di Reinke severo con dispnea a riposo', subject: 'Otorinolaringoiatria', difficulty: 'Avanzato', score: 92, q1: 92, q2: 90, q3: 94, lexCount: 1, mistakes: 0, isTrap: true, trapCaught: true,
      attemptNumber: 1, date: '13/11/26', totalQuestions: 5, correctQuestions: 4.6,
      coachNote: 'Ottimo triage: lo stridore e la riduzione dello spazio respiratorio glottico impongono priorità ORL.',
      shortSummary: 'Pertinenza medica riconosciuta: priorità alla valutazione ORL per riduzione lume glottico.'
    },
    {
      caseId: 'TRP-04', fallbackCaseId: 'DIAG-03', demoTitle: 'Pertinenza Medica: Stenosi sottoglottica post-intubazione', subject: 'Diagnostica per Immagini', difficulty: 'Avanzato', score: 95, q1: 96, q2: 94, q3: 95, lexCount: 1, mistakes: 0, isTrap: true, trapCaught: true,
      attemptNumber: 1, date: '13/11/26', totalQuestions: 5, correctQuestions: 4.8,
      coachNote: 'Eccellente lettura TC/endoscopica e immediato rinvio specialistico per stenosi tracheo-laringea.',
      shortSummary: 'Pertinenza medica riconosciuta: stenosi sottoglottica di pertinenza chirurgica.'
    }
  ];

  const subjectBtns = document.querySelectorAll('#subjectGrid .subject-btn');
  const examFilterChips = document.querySelectorAll('#sidebarExamTagFilter .exam-filter-chip');
  const ageFilterChips = document.querySelectorAll('#sidebarAgeGroupFilter .age-filter-chip');
  const therapeuticGoalSelect = document.getElementById('therapeuticGoalSelect');
  const btnResetAllFilters = document.getElementById('btnResetAllFilters');
  const diffBtns = document.querySelectorAll('.diff-btn');
  const topicInput = document.getElementById('topicInput');
  const caseListContainer = document.getElementById('caseListContainer');
  const filteredCasesCount = document.getElementById('filteredCasesCount');
  const questionCountSelect = document.getElementById('questionCountSelect');
  const dynamicQuestionsContainer = document.getElementById('dynamicQuestionsContainer');
  const dynamicFeedbackGrid = document.getElementById('dynamicFeedbackGrid');

  const folderTabs = document.querySelectorAll('.folder-tab');
  const tabPanes = document.querySelectorAll('.tab-pane');

  const competenceRadios = document.querySelectorAll('input[name="competenceChoice"]');
  const labelChoiceSpeech = document.getElementById('labelChoiceSpeech');
  const labelChoiceMedical = document.getElementById('labelChoiceMedical');

  const clinicalAnswersForm = document.getElementById('clinicalAnswersForm');
  const feedbackSection = document.getElementById('feedbackSection');
  const btnBackToTopTag = document.getElementById('btnBackToTopTag');

  let activeScrollAnimId = null;

  function cancelSmoothScroll() {
    if (activeScrollAnimId !== null) {
      cancelAnimationFrame(activeScrollAnimId);
      activeScrollAnimId = null;
    }
  }

  function smoothScrollToTop(duration = 680) {
    cancelSmoothScroll();
    const startY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    if (startY <= 2) {
      window.scrollTo(0, 0);
      return;
    }
    const startTime = performance.now();
    const easeInOutCubic = (t) => t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);
      window.scrollTo(0, Math.round(startY * (1 - eased)));
      if (progress < 1) {
        activeScrollAnimId = requestAnimationFrame(step);
      } else {
        activeScrollAnimId = null;
      }
    }
    activeScrollAnimId = requestAnimationFrame(step);
  }

  function triggerViewTransition(el, className = 'view-entering') {
    if (!el) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  function updateBackToTopTag() {
    if (!btnBackToTopTag) return;
    const homeView = document.getElementById('homeMainView');
    const isHomeActive = homeView && homeView.style.display !== 'none' && getComputedStyle(homeView).display !== 'none';
    const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    const shouldShow = !isHomeActive && scrollY > 180;
    btnBackToTopTag.classList.toggle('visible', shouldShow);
  }

  function normalizeUnifiedDifficultyLabel(rawVal) {
    const s = String(rawVal || '').trim().toLowerCase();
    if (s.includes('avanz') || s === '5') return 'Avanzato';
    if (s.includes('inter') || s === '4') return 'Intermedio';
    return 'Base';
  }

  function updateUnifiedDifficultyBadgeUI(diffLabel) {
    const normDiff = normalizeUnifiedDifficultyLabel(diffLabel);
    const pillEl = document.getElementById('unifiedDifficultyInfoPill');
    const subnoteEl = document.getElementById('unifiedDifficultySubnote');
    const scaffRowEl = document.getElementById('scaffoldingControlsRow');

    if (pillEl) {
      pillEl.className = `meta-pill diff-tag-${normDiff}`;
      const qCount = normDiff === 'Base' ? 3 : normDiff === 'Intermedio' ? 4 : 5;
      pillEl.textContent = `Livello ${normDiff} • ${qCount} domande`;
    }

    if (subnoteEl) {
      subnoteEl.textContent = 'Cambia livello da Configura la Sessione';
    }

    if (scaffRowEl) {
      scaffRowEl.style.display = normDiff === 'Avanzato' ? 'none' : 'flex';
    }
  }

  function syncDifficultyButtonsUI() {
    const activeDiffs = Array.isArray(state.selectedDifficulties) ? state.selectedDifficulties : [];
    const isAll = activeDiffs.length === 0;
    diffBtns.forEach(b => {
      if (b.dataset.diff === 'Tutto') {
        b.classList.toggle('active', isAll);
      } else {
        b.classList.toggle('active', activeDiffs.includes(b.dataset.diff));
      }
    });
  }

  function setUnifiedDifficulty(rawDiff, options = {}) {
    const isArrayInput = Array.isArray(rawDiff);
    const rawStr = isArrayInput ? '' : String(rawDiff || '').trim().toLowerCase();
    const isAllMode = isArrayInput
      ? rawDiff.length === 0
      : (!rawStr || rawStr === 'tutto' || rawStr === 'tutti' || rawStr === 'all');

    let nextDiffs = [];
    if (!isAllMode) {
      if (isArrayInput) {
        nextDiffs = [...new Set(rawDiff.map(normalizeUnifiedDifficultyLabel))];
      } else {
        nextDiffs = [...new Set(String(rawDiff).split(',').map(s => s.trim()).filter(Boolean).map(normalizeUnifiedDifficultyLabel))];
      }
      if (nextDiffs.length >= 3) nextDiffs = [];
    }

    const effectiveAll = nextDiffs.length === 0;
    const singleDiff = nextDiffs.length === 1 ? nextDiffs[0] : null;
    const normLabel = effectiveAll ? 'Tutto' : nextDiffs.join(', ');
    const tierKey = singleDiff ? singleDiff.toLowerCase() : 'auto';

    if (options.saveDrafts && state.currentCase) {
      saveDraftAnswersForCurrentTier(state.currentCase);
    }

    state.selectedDifficulties = nextDiffs;
    state.selectedDifficulty = normLabel;
    state.questionTierMode = tierKey;
    state.questionCountMode = tierKey;

    syncDifficultyButtonsUI();
    if (questionCountSelect && singleDiff) {
      questionCountSelect.value = tierKey;
    }
    updateUnifiedDifficultyBadgeUI(singleDiff || state.currentCase?.difficulty || 'Base');

    if (!options.skipPersist) {
      try {
        sessionStorage.setItem('logosim_unified_difficulty', normLabel);
        sessionStorage.setItem('logosim_active_tier', tierKey);
      } catch (e) {}
    }

    if (!options.skipRenderList) {
      renderCaseList();
    }
    if (options.rerenderQuestions && state.currentCase) {
      if (dynamicQuestionsContainer) dynamicQuestionsContainer.innerHTML = '';
      renderScalableQuestions(state.currentCase);
    }
  }

  function resetAllSidebarFilters() {
    state.selectedSubjects = [];
    state.selectedSubject = 'Tutte';
    state.selectedExamTags = [];
    state.selectedExamTagFilter = 'ALL';
    state.selectedAgeGroups = [];
    state.selectedAgeGroup = 'ALL';
    state.selectedTherapeuticGoal = 'ALL';
    state.topicQuery = '';

    subjectBtns.forEach(b => b.classList.toggle('active', b.dataset.subject === 'Tutte'));
    examFilterChips.forEach(c => c.classList.toggle('active', c.dataset.tag === 'ALL'));
    ageFilterChips.forEach(c => c.classList.toggle('active', c.dataset.age === 'ALL'));
    if (therapeuticGoalSelect) therapeuticGoalSelect.value = 'ALL';
    if (topicInput) topicInput.value = '';
    setUnifiedDifficulty(state.selectedDifficulty || 'Base', { skipRenderList: true });
    renderCaseList();
    smoothScrollToTop();
  }

  function init() {
    initMobileControls();
    // Riporta SEMPRE la pagina e i container in cima (0, 0) ad ogni avvio/ricaricamento
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
    const clCol = document.getElementById('clinicalColumn');
    const quCol = document.getElementById('questionsColumn');
    if (clCol) clCol.scrollTop = 0;
    if (quCol) quCol.scrollTop = 0;

    // Al caricamento/riavvio della pagina ripristina sempre la difficoltà su "Tutto"
    const savedUnifiedDiff = 'Tutto';
    try {
      sessionStorage.removeItem('logosim_unified_difficulty');
      sessionStorage.removeItem('logosim_active_tier');
    } catch (e) {}

    state.selectedSubjects = [];
    state.selectedSubject = 'Tutte';
    state.selectedExamTags = [];
    state.selectedExamTagFilter = 'ALL';
    state.selectedAgeGroups = [];
    state.selectedAgeGroup = 'ALL';
    state.topicQuery = '';

    state.statsSubjectFilters = [];
    state.statsSubjectFilter = 'Tutte';
    state.statsDifficultyFilters = [];
    state.statsDifficultyFilter = 'Tutti';

    state.historySubjectFilter = 'Tutte';
    state.historyDifficultyFilter = 'Tutti';
    state.historySearchQuery = '';

    state.trapsSubjectFilter = 'Tutte';
    state.trapsSearchQuery = '';

    state.repoCategoryFilters = [];
    state.repoCategoryFilter = 'ALL';
    state.repoSearchQuery = '';

    if (topicInput) topicInput.value = '';
    if (therapeuticGoalSelect) therapeuticGoalSelect.value = 'ALL';
    const hSearch = document.getElementById('historySearchInput');
    if (hSearch) hSearch.value = '';
    const tSearch = document.getElementById('trapsSearchInput');
    if (tSearch) tSearch.value = '';
    const rSearch = document.getElementById('repoSearchInput');
    if (rSearch) rSearch.value = '';

    subjectBtns.forEach(b => b.classList.toggle('active', b.dataset.subject === 'Tutte'));
    examFilterChips.forEach(c => c.classList.toggle('active', c.dataset.tag === 'ALL'));
    ageFilterChips.forEach(c => c.classList.toggle('active', c.dataset.age === 'ALL'));
    setUnifiedDifficulty(savedUnifiedDiff, { skipRenderList: true, skipPersist: false });

    updateStatsUI();

    // 1. Materie (Selezione Multipla cumulativa con 'Tutte' speciale)
    subjectBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.subject;
        if (val === 'Tutte') {
          state.selectedSubjects = [];
          state.selectedSubject = 'Tutte';
        } else {
          if (!Array.isArray(state.selectedSubjects)) state.selectedSubjects = [];
          const idx = state.selectedSubjects.indexOf(val);
          if (idx >= 0) {
            state.selectedSubjects.splice(idx, 1);
          } else {
            state.selectedSubjects.push(val);
          }
          const allSpecificSubjs = Array.from(subjectBtns).map(b => b.dataset.subject).filter(s => s && s !== 'Tutte');
          if (state.selectedSubjects.length >= allSpecificSubjs.length) {
            state.selectedSubjects = [];
          }
          state.selectedSubject = state.selectedSubjects.length === 0 ? 'Tutte' : state.selectedSubjects.join(', ');
        }
        const isAll = !state.selectedSubjects || state.selectedSubjects.length === 0;
        subjectBtns.forEach(b => {
          if (b.dataset.subject === 'Tutte') {
            b.classList.toggle('active', isAll);
          } else {
            b.classList.toggle('active', state.selectedSubjects.includes(b.dataset.subject));
          }
        });
        renderCaseList();
      });
    });

    // 2. Esami Strumentali (Selezione Multipla cumulativa con 'Tutto' speciale)
    examFilterChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const tag = chip.dataset.tag;
        if (tag === 'ALL') {
          state.selectedExamTags = [];
          state.selectedExamTagFilter = 'ALL';
        } else {
          if (!Array.isArray(state.selectedExamTags)) state.selectedExamTags = [];
          const idx = state.selectedExamTags.indexOf(tag);
          if (idx >= 0) {
            state.selectedExamTags.splice(idx, 1);
          } else {
            state.selectedExamTags.push(tag);
          }
          const allSpecificExams = Array.from(examFilterChips).map(c => c.dataset.tag).filter(t => t && t !== 'ALL');
          if (state.selectedExamTags.length >= allSpecificExams.length) {
            state.selectedExamTags = [];
          }
          state.selectedExamTagFilter = state.selectedExamTags.length === 0 ? 'ALL' : state.selectedExamTags.join(', ');
        }
        const isAll = !state.selectedExamTags || state.selectedExamTags.length === 0;
        examFilterChips.forEach(c => {
          if (c.dataset.tag === 'ALL') {
            c.classList.toggle('active', isAll);
          } else {
            c.classList.toggle('active', state.selectedExamTags.includes(c.dataset.tag));
          }
        });
        renderCaseList();
      });
    });

    // 3. Fascia d'Età (Selezione Multipla cumulativa con 'Tutto' speciale)
    ageFilterChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const age = chip.dataset.age;
        if (age === 'ALL') {
          state.selectedAgeGroups = [];
          state.selectedAgeGroup = 'ALL';
        } else {
          if (!Array.isArray(state.selectedAgeGroups)) state.selectedAgeGroups = [];
          const idx = state.selectedAgeGroups.indexOf(age);
          if (idx >= 0) {
            state.selectedAgeGroups.splice(idx, 1);
          } else {
            state.selectedAgeGroups.push(age);
          }
          const allSpecificAges = Array.from(ageFilterChips).map(c => c.dataset.age).filter(a => a && a !== 'ALL');
          if (state.selectedAgeGroups.length >= allSpecificAges.length) {
            state.selectedAgeGroups = [];
          }
          state.selectedAgeGroup = state.selectedAgeGroups.length === 0 ? 'ALL' : state.selectedAgeGroups.join(', ');
        }
        const isAll = !state.selectedAgeGroups || state.selectedAgeGroups.length === 0;
        ageFilterChips.forEach(c => {
          if (c.dataset.age === 'ALL') {
            c.classList.toggle('active', isAll);
          } else {
            c.classList.toggle('active', state.selectedAgeGroups.includes(c.dataset.age));
          }
        });
        renderCaseList();
      });
    });

    if (therapeuticGoalSelect) {
      therapeuticGoalSelect.addEventListener('change', (e) => {
        state.selectedTherapeuticGoal = e.target.value;
        renderCaseList();
      });
    }

    if (btnResetAllFilters) {
      btnResetAllFilters.addEventListener('click', resetAllSidebarFilters);
    }

    // 4. Selettore Unico di Difficoltà (Base / Intermedio / Avanzato): governa bacino casi, domande e rubrica
    diffBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const diff = btn.dataset.diff || 'Tutto';
        if (diff === 'Tutto') {
          setUnifiedDifficulty('Tutto', { saveDrafts: true, rerenderQuestions: true });
          return;
        }
        const cur = Array.isArray(state.selectedDifficulties) ? [...state.selectedDifficulties] : [];
        const idx = cur.indexOf(diff);
        if (idx >= 0) {
          cur.splice(idx, 1);
        } else {
          cur.push(diff);
        }
        setUnifiedDifficulty(cur, { saveDrafts: true, rerenderQuestions: true });
      });
    });

    topicInput.addEventListener('input', (e) => {
      state.topicQuery = e.target.value.trim().toLowerCase();
      renderCaseList();
    });

    if (questionCountSelect) {
      questionCountSelect.addEventListener('change', (e) => {
        setUnifiedDifficulty(e.target.value, { saveDrafts: true, rerenderQuestions: true });
      });
    }

    document.querySelectorAll('.scaffolding-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.scaffolding-mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.caseReadMode = btn.dataset.readmode || 'guided';
        // Mostra il 'suggerimento' SOLO se il bottone/toggle dei suggerimenti è attivo ('guided')
        const isGuided = state.caseReadMode === 'guided';
        document.querySelectorAll('.question-hint-wrapper').forEach(w => {
          w.style.display = isGuided ? 'block' : 'none';
          if (!isGuided) {
            const box = w.querySelector('.hint-reveal-box');
            const revBtn = w.querySelector('.hint-reveal-btn');
            if (box) box.classList.remove('open');
            if (revBtn) revBtn.innerHTML = '💡 Vuoi uno spunto di ragionamento? Clicca per scoprire l\'indizio';
          }
        });
      });
    });

    document.querySelectorAll('.patient-view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.patientViewMode = btn.dataset.ptview || 'simplified';
        applyPatientViewMode();
      });
    });

    folderTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        if (tab.classList.contains('active')) return;
        folderTabs.forEach(t => t.classList.remove('active'));
        tabPanes.forEach(p => {
          p.classList.remove('active');
          p.classList.remove('pane-entering');
        });
        tab.classList.add('active');
        const targetPane = document.getElementById(tab.dataset.pane);
        if (targetPane) {
          targetPane.classList.add('active');
          triggerViewTransition(targetPane, 'pane-entering');
        }
      });
    });

    competenceRadios.forEach(radio => {
      radio.addEventListener('change', () => {
        if (radio.value === 'speech_therapy' && radio.checked) {
          labelChoiceSpeech?.classList.add('active', 'selected-rehab');
          labelChoiceMedical?.classList.remove('active', 'selected-medical');
        } else if (radio.value === 'medical_only' && radio.checked) {
          labelChoiceMedical?.classList.add('active', 'selected-medical');
          labelChoiceSpeech?.classList.remove('active', 'selected-rehab');
        }
      });
    });

    function pickNextCompatibleCase() {
      const compatRes = getCompatibleCasesResult();
      let pool = compatRes.cases;
      if (!pool || pool.length === 0) return;
      if (pool.length > 1 && state.currentCase) {
        pool = pool.filter(c => c.id !== state.currentCase.id);
      }
      const randomCase = pool[Math.floor(Math.random() * pool.length)];
      if (randomCase) {
        loadCase(randomCase);
        resetFormAndFeedback({ generateNewSet: false });
        renderCaseList();
        smoothScrollToTop();
      }
    }

    document.getElementById('btnPickRandomCase').addEventListener('click', pickNextCompatibleCase);

    document.getElementById('btnGenerateAICase')?.addEventListener('click', handleGenerateAICase);
    document.getElementById('btnResetAnswers').addEventListener('click', () => {
      resetFormAndFeedback({ generateNewSet: false });
    });
    clinicalAnswersForm.addEventListener('submit', handleSubmitEvaluation);

    document.getElementById('btnSendChat').addEventListener('click', handleSendFollowUpChat);
    document.getElementById('tutorChatInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSendFollowUpChat();
      }
    });

    // Event listener delegato sul contenitore del feedback per i bottoni "📚 Ripassa in Teoria ↗" (.kb-review-btn[data-kb-ref])
    const feedbackDelegationRoot = document.getElementById('correctionsSection') || feedbackSection || dynamicFeedbackGrid;
    if (feedbackDelegationRoot) {
      feedbackDelegationRoot.addEventListener('click', (e) => {
        const kbBtn = e.target.closest('.kb-review-btn[data-kb-ref]');
        if (!kbBtn) return;
        e.preventDefault();
        e.stopPropagation();
        const refId = (kbBtn.getAttribute('data-kb-ref') || '').trim();
        if (refId) {
          openKbCardFromFlashTooltip(refId);
        }
      });
    }

    // Pulsanti di navigazione tra Cartella Clinica e Correzioni
    function handleRivediCartellaClick() {
      const simCaseView = document.getElementById('simulatorCaseView');
      if (simCaseView?.classList.contains('corrections-beside-mode')) {
        setSimulatorViewMode('corrections');
      } else {
        setSimulatorViewMode('corrections_beside_patient');
      }
    }
    document.getElementById('btnReturnToNeutralFromFeedback')?.addEventListener('click', handleRivediCartellaClick);
    document.getElementById('btnBottomReturnToNeutral')?.addEventListener('click', handleRivediCartellaClick);
    document.getElementById('btnNextCaseFromFeedback')?.addEventListener('click', pickNextCompatibleCase);
    document.getElementById('btnBottomNextCase')?.addEventListener('click', pickNextCompatibleCase);
    const triggerNewQuestionsAttempt = () => {
      if (!state.currentCase) return;
      const tierKey = normalizeUnifiedDifficultyLabel(state.currentCase.difficulty || state.questionTierMode || state.selectedDifficulty).toLowerCase();
      retryCaseWithNewQuestions(state.currentCase, tierKey);
    };
    document.getElementById('btnRetryCaseWithNewQuestions')?.addEventListener('click', triggerNewQuestionsAttempt);
    document.getElementById('btnBottomRetryNewQuestions')?.addEventListener('click', triggerNewQuestionsAttempt);

    // Theme switcher rimosso: interfaccia allineata con la palette clinica di SimuLab
    const themeBtn = document.getElementById('btnThemeToggle');
    if (themeBtn) themeBtn.remove();

    // =========================================================================
    // CASSETTO BEDSIDE & SIDEBAR RESPONSIVA (ISPIRATA A SIMULAB v2.0)
    // =========================================================================
    const sidebarPanel = document.getElementById('sidebarPanel');
    const sidebarBackdrop = document.getElementById('sidebarBackdrop');
    const btnToggleSidebar = document.getElementById('btnToggleSidebar');
    const btnCloseSidebar = document.getElementById('btnCloseSidebar');
    const simulatorContainer = document.getElementById('simulatorMainView');

    function setSidebarDrawerState(isOpen) {
      if (window.innerWidth <= 1100) {
        if (isOpen) {
          sidebarPanel?.classList.add('drawer-open');
          sidebarBackdrop?.classList.add('active');
          document.body.classList.add('sidebar-drawer-active');
        } else {
          sidebarPanel?.classList.remove('drawer-open');
          sidebarBackdrop?.classList.remove('active');
          document.body.classList.remove('sidebar-drawer-active');
        }
      } else {
        // Su desktop (> 1100px), alterna la modalità focus a tutto schermo
        if (simulatorContainer) {
          const isCollapsed = simulatorContainer.classList.toggle('sidebar-collapsed');
          if (btnToggleSidebar) {
            const label = btnToggleSidebar.querySelector('.sidebar-btn-label');
            if (label) label.textContent = isCollapsed ? 'Mostra Casi' : 'Casi';
          }
        }
      }
    }

    // Esponi funzione per poterla richiamare dal click sui casi
    window._setSidebarDrawerState = setSidebarDrawerState;

    btnToggleSidebar?.addEventListener('click', () => {
      const statsView = document.getElementById('statsFullscreenView');
      const repoView = document.getElementById('repositoryFullscreenView');
      if ((statsView && statsView.classList.contains('active')) || (repoView && repoView.classList.contains('active'))) {
        // Nelle statistiche e nella repository il pulsante non ha alcun effetto
        return;
      }
      if (window.innerWidth <= 1100) {
        const isOpen = sidebarPanel?.classList.contains('drawer-open');
        setSidebarDrawerState(!isOpen);
      } else {
        setSidebarDrawerState(true);
      }
    });

    btnCloseSidebar?.addEventListener('click', () => setSidebarDrawerState(false));

    sidebarBackdrop?.addEventListener('click', () => setSidebarDrawerState(false));

    // Estrazione Casuale di un Nuovo Paziente Clinico compatibile col livello selezionato
    function pickRandomPatient() {
      pickNextCompatibleCase();
    }

    const btnConfigSession = document.getElementById('btnConfigSession');
    btnConfigSession?.addEventListener('click', () => {
      state.currentCase = null;
      state.simulatorSubView = 'setup';
      try {
        sessionStorage.removeItem('logosim_active_case_id');
        sessionStorage.removeItem('logosim_active_stats_case_id');
        sessionStorage.setItem('logosim_sim_subview', 'setup');
        sessionStorage.setItem('logosim_sim_view_mode', 'neutral');
      } catch (e) {}
      renderEmptyCasePlaceholder();
      setSimulatorSubView('setup');
      smoothScrollToTop();
    });

    btnBackToTopTag?.addEventListener('click', () => {
      smoothScrollToTop(700);
    });

    window.addEventListener('scroll', updateBackToTopTag, { passive: true });
    window.addEventListener('wheel', cancelSmoothScroll, { passive: true });
    window.addEventListener('touchstart', cancelSmoothScroll, { passive: true });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebarPanel?.classList.contains('drawer-open')) {
        setSidebarDrawerState(false);
      }
    });

    // Resize Handler Reattivo con Debounce (per rotazione schermo o resize finestra)
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth > 1100) {
          sidebarPanel?.classList.remove('drawer-open');
          sidebarBackdrop?.classList.remove('active');
          document.body.classList.remove('sidebar-drawer-active');
        }
        // Se la vista statistiche è attiva, ricalcola i grafici per le nuove dimensioni
        const statsView = document.getElementById('statsFullscreenView');
        if (statsView && statsView.classList.contains('active')) {
          renderStatsDashboard();
        }
      }, 150);
    });

    // Modal Segnalazione Problema (Richiesto dallo Studente)
    const reportIssueModal = document.getElementById('reportIssueModal');
    const btnOpenReportIssue = document.getElementById('btnOpenReportIssueModal');
    const btnOpenReportIssueHome = document.getElementById('btnOpenReportIssueModalHome');
    const btnCloseReportIssue = document.getElementById('btnCloseReportIssueModal');
    const btnCancelReportIssue = document.getElementById('btnCancelReportIssue');
    const reportIssueForm = document.getElementById('reportIssueForm');
    const issueTitleInput = document.getElementById('issueTitleInput');
    const issueTopicInput = document.getElementById('issueTopicInput');
    const issueDescriptionInput = document.getElementById('issueDescriptionInput');
    const reportIssueFeedback = document.getElementById('reportIssueFeedback');

    function openReportIssueModal() {
      const modal = document.getElementById('reportIssueModal') || reportIssueModal;
      if (!modal) return;
      const feedback = document.getElementById('reportIssueFeedback') || reportIssueFeedback;
      if (feedback) {
        feedback.style.display = 'none';
        feedback.innerHTML = '';
      }
      const form = document.getElementById('reportIssueForm') || reportIssueForm;
      if (form) form.reset();
      const topicInp = document.getElementById('issueTopicInput') || issueTopicInput;
      if (topicInp) {
        topicInp.value = '';
        topicInp.placeholder = "Es. Materia, ambito clinico, interfaccia o funzionalità...";
      }
      modal.classList.add('open');
      modal.style.display = 'flex';
    }

    function closeReportIssueModal() {
      const modal = document.getElementById('reportIssueModal') || reportIssueModal;
      if (!modal) return;
      modal.classList.remove('open');
      modal.style.display = '';
    }

    function buildAutomaticReportContext() {
      let activeViewLabel = 'Home';
      try {
        const storedView = sessionStorage.getItem('logosim_active_view') || 'home';
        if (storedView === 'simulator') {
          const sub = state.simulatorSubView || sessionStorage.getItem('logosim_sim_subview') || 'setup';
          if (sub === 'case') {
            const vMode = sessionStorage.getItem('logosim_sim_view_mode') || 'neutral';
            activeViewLabel = vMode.includes('corrections')
              ? 'Simulatore (Correzione / Debriefing)'
              : 'Simulatore (Cartella Clinica & Domande)';
          } else {
            activeViewLabel = 'Simulatore (Configura la Sessione)';
          }
        } else if (storedView === 'stats') {
          activeViewLabel = 'Statistiche & Analytics';
        } else if (storedView === 'repository') {
          activeViewLabel = 'Repository / Quaderno Clinico';
        }
      } catch (e) {}

      const activeCase = (window.state && window.state.currentCase)
        ? window.state.currentCase
        : (state ? state.currentCase : null);
      const activeCaseCode = activeCase
        ? `${getCaseDisplayCode(activeCase)} (${activeCase.id})`
        : 'Nessun caso attivo';

      return `Vista: ${activeViewLabel} | Caso: ${activeCaseCode} | Versione: ${APP_VERSION}`;
    }

    function handleReportIssueSubmit(e) {
      if (e) e.preventDefault();
      const titleInput = document.getElementById('issueTitleInput') || issueTitleInput;
      const topicInput = document.getElementById('issueTopicInput') || issueTopicInput;
      const descInput = document.getElementById('issueDescriptionInput') || issueDescriptionInput;
      const feedback = document.getElementById('reportIssueFeedback') || reportIssueFeedback;

      const title = titleInput?.value?.trim() || '';
      const topic = topicInput?.value?.trim() || '';
      const description = descInput?.value?.trim() || '';

      if (!title || !description) {
        if (feedback) {
          feedback.style.display = 'block';
          feedback.style.background = 'rgba(239, 68, 68, 0.15)';
          feedback.style.color = '#f87171';
          feedback.style.border = '1px solid rgba(239, 68, 68, 0.35)';
          feedback.innerHTML = '⚠️ Per favore compila tutti i campi obbligatori (Titolo e Descrizione).';
        }
        return;
      }

      try {
        const now = new Date();
        const contextStr = buildAutomaticReportContext();
        const activeCase = (window.state && window.state.currentCase)
          ? window.state.currentCase
          : (state ? state.currentCase : null);

        let existing = [];
        try {
          existing = JSON.parse(localStorage.getItem('logosim_issue_reports') || '[]');
        } catch (storageErr) {
          existing = [];
        }
        const newReport = {
          id: 'report_' + Date.now(),
          timestamp: now.toISOString(),
          caseId: activeCase ? activeCase.id : null,
          caseDisplayCode: activeCase ? getCaseDisplayCode(activeCase) : null,
          caseTitle: activeCase ? activeCase.title : null,
          title: title,
          topic: topic,
          description: description,
          context: contextStr,
          version: APP_VERSION
        };
        existing.unshift(newReport);
        try {
          localStorage.setItem('logosim_issue_reports', JSON.stringify(existing));
        } catch (storageErr) {
          console.warn('localStorage non disponibile o quota superata:', storageErr);
        }

        const cfg = window.REPORT_FORM_CONFIG || REPORT_FORM_CONFIG;
        const baseUrl = String(cfg?.formBaseUrl || '').trim();
        const isGoogleFormConfigured =
          Boolean(baseUrl) &&
          baseUrl !== 'INSERISCI_QUI_URL_GOOGLE_FORM' &&
          /^https?:\/\//i.test(baseUrl);

        if (isGoogleFormConfigured) {
          const entries = cfg.entries || {};
          const params = new URLSearchParams();
          params.set('usp', 'pp_url');
          if (entries.title) params.set(entries.title, title);
          if (entries.topic) params.set(entries.topic, topic || 'Non specificato');
          if (entries.description) params.set(entries.description, description);
          if (entries.context) params.set(entries.context, contextStr);

          const sep = baseUrl.includes('?') ? '&' : '?';
          const prefilledUrl = `${baseUrl}${sep}${params.toString()}`;
          window.open(prefilledUrl, '_blank', 'noopener');

          if (feedback) {
            feedback.style.display = 'none';
            feedback.innerHTML = '';
          }
          const form = document.getElementById('reportIssueForm') || reportIssueForm;
          if (form) form.reset();
          closeReportIssueModal();
          return;
        }

        // Fallback se formBaseUrl contiene ancora il placeholder: copia negli appunti (nessun download .txt)
        const pad2 = function(n) { return String(n).padStart(2, '0'); };
        const shortYear = String(now.getFullYear()).slice(-2);
        const displayDate = pad2(now.getDate()) + '/' + pad2(now.getMonth() + 1) + '/' + shortYear + ' ' + pad2(now.getHours()) + ':' + pad2(now.getMinutes());
        const summaryText = [
          'SEGNALAZIONE PROBLEMA - LOGOSIM (' + APP_VERSION + ')',
          '==================================================',
          'Titolo:              ' + title,
          'Materia / Argomento: ' + (topic || 'Non specificato'),
          'Contesto Automatico: ' + contextStr,
          'Data di creazione:   ' + displayDate,
          '--------------------------------------------------',
          'DESCRIZIONE:',
          description
        ].join('\n');

        const showClipboardNotice = () => {
          if (feedback) {
            feedback.style.display = 'block';
            feedback.style.background = 'rgba(56, 189, 248, 0.14)';
            feedback.style.color = '#38bdf8';
            feedback.style.border = '1px solid rgba(56, 189, 248, 0.38)';
            feedback.innerHTML = '📋 <strong>Segnalazione copiata negli appunti — Google Form non ancora configurato</strong>';
          }
          setTimeout(function() {
            const form = document.getElementById('reportIssueForm') || reportIssueForm;
            if (form) form.reset();
            closeReportIssueModal();
          }, 2200);
        };

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(summaryText).then(showClipboardNotice).catch(() => {
            showClipboardNotice();
          });
        } else {
          const tempTa = document.createElement('textarea');
          tempTa.value = summaryText;
          tempTa.style.position = 'fixed';
          tempTa.style.opacity = '0';
          document.body.appendChild(tempTa);
          tempTa.select();
          try { document.execCommand('copy'); } catch (copyErr) {}
          tempTa.remove();
          showClipboardNotice();
        }
      } catch (err) {
        console.error('Errore nella gestione della segnalazione:', err);
      }
    }

    // Esponi globalmente le funzioni per click handler inline e fallback immediati
    window.openReportIssueModal = openReportIssueModal;
    window.closeReportIssueModal = closeReportIssueModal;
    window.handleReportIssueSubmit = handleReportIssueSubmit;

    btnOpenReportIssue?.addEventListener('click', openReportIssueModal);
    btnOpenReportIssueHome?.addEventListener('click', openReportIssueModal);
    btnCloseReportIssue?.addEventListener('click', closeReportIssueModal);
    btnCancelReportIssue?.addEventListener('click', closeReportIssueModal);
    reportIssueForm?.addEventListener('submit', handleReportIssueSubmit);

    // Chiusura accessibile tramite tasto Escape
    window.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        const m = document.getElementById('reportIssueModal');
        if (m && m.classList.contains('open')) {
          closeReportIssueModal();
        }
      }
    });

    const btnToggleEnvHeader = document.getElementById('btnToggleEnvHeader');
    if (btnToggleEnvHeader) {
      btnToggleEnvHeader.addEventListener('click', () => {
        if (!window.DEV_MODE) return;
        setDemoMode(!state.useDemoStats);
      });
    }

    // Gestione Modalità Sviluppo (DEV_MODE): attiva e visibile SOLO su localhost
    function applyDevModeUI() {
      if (!isStrictLocalDevHost()) {
        window.DEV_MODE = false;
        try {
          localStorage.removeItem(DEV_STORAGE_KEY);
          localStorage.removeItem('logosim_dev_mode');
          localStorage.setItem('logosim_demo_mode', '0');
          sessionStorage.removeItem('logosim_dev_mode');
          sessionStorage.removeItem(DEV_STORAGE_KEY);
        } catch (e) {}
      }
      const isDev = Boolean(window.DEV_MODE) && isStrictLocalDevHost();
      document.documentElement.setAttribute('data-dev-mode', isDev ? 'true' : 'false');
      const devElementIds = [
        'btnToggleEnvHeader',
        'btnToggleDemoSetup',
        'btnToggleDemoStats',
        'btnToggleDemoRepo',
        'statsSourceBadge',
        'repoSourceBadge',
        'btnResetStats',
        'btnBackToSimulator'
      ];
      devElementIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          if (!isDev) {
            el.hidden = true;
            el.style.setProperty('display', 'none', 'important');
          } else {
            el.hidden = false;
            el.removeAttribute('hidden');
            el.style.removeProperty('display');
          }
        }
      });
      document.querySelectorAll('.tutor-chat-box').forEach(chatBoxEl => {
        if (!isDev) {
          chatBoxEl.style.setProperty('display', 'none', 'important');
        } else {
          chatBoxEl.style.removeProperty('display');
        }
      });
      const watermarkEl = document.getElementById('appVersionWatermark');
      if (watermarkEl) {
        watermarkEl.textContent = isDev
          ? `LogoSim • Versione 0.9.1 [DEV_MODE]`
          : `LogoSim • Versione 0.9.1`;
      }
      if (!isDev && state.useDemoStats) {
        setDemoMode(false);
      }
    }
    window.applyDevModeUI = applyDevModeUI;
    applyDevModeUI();

    // Cattura lo stato della sessione PRIMA di qualsiasi modifica a sessionStorage
    let initialView = 'home';
    let initialSubView = 'setup';
    let savedViewMode = 'neutral';
    let savedCaseId = null;
    let savedStatsCaseId = null;
    let savedCustomCase = null;
    try {
      const savedSessionView = sessionStorage.getItem('logosim_active_view');
      if (savedSessionView && ['home', 'simulator', 'stats', 'repository'].includes(savedSessionView)) {
        initialView = savedSessionView;
      }
      const savedSub = sessionStorage.getItem('logosim_sim_subview');
      savedCaseId = sessionStorage.getItem('logosim_active_case_id');
      savedStatsCaseId = sessionStorage.getItem('logosim_active_stats_case_id');

      if (savedSub === 'setup') {
        initialSubView = 'setup';
        savedCaseId = null;
        savedStatsCaseId = null;
        sessionStorage.removeItem('logosim_active_case_id');
        sessionStorage.removeItem('logosim_active_stats_case_id');
      } else if (savedSub === 'case' && savedCaseId) {
        initialSubView = 'case';
      } else if (savedCaseId) {
        initialSubView = 'case';
      } else {
        initialSubView = 'setup';
      }

      const savedMode = sessionStorage.getItem('logosim_sim_view_mode');
      if (initialSubView === 'case' && (savedMode === 'corrections' || savedMode === 'corrections_beside_patient')) {
        savedViewMode = savedMode;
      } else {
        savedViewMode = 'neutral';
      }

      setUnifiedDifficulty('Tutto', { skipRenderList: true, skipPersist: true });
      try {
        const customJson = sessionStorage.getItem('logosim_active_custom_case');
        if (customJson && initialSubView === 'case') {
          const parsedCustom = JSON.parse(customJson);
          if (parsedCustom && typeof parsedCustom === 'object' && parsedCustom.id) {
            savedCustomCase = parsedCustom;
          } else {
            sessionStorage.removeItem('logosim_active_custom_case');
          }
        }
      } catch (customErr) {
        savedCustomCase = null;
        try { sessionStorage.removeItem('logosim_active_custom_case'); } catch (_) {}
      }
    } catch (e) {}

    function isViewCurrentlyActive(viewName) {
      const attrView = document.documentElement.getAttribute('data-active-view')
        || document.documentElement.getAttribute('data-initial-view');
      if (attrView === viewName) return true;
      try {
        if (sessionStorage.getItem('logosim_active_view') === viewName) return true;
      } catch (e) {}
      if (viewName === 'repository') {
        const repoEl = document.getElementById('repositoryFullscreenView');
        return Boolean(repoEl && repoEl.classList.contains('active'));
      }
      if (viewName === 'stats') {
        const statsEl = document.getElementById('statsFullscreenView');
        return Boolean(statsEl && statsEl.classList.contains('active'));
      }
      return false;
    }

    if (!state.useDemoStats) {
      loadRealPubMedCasesFromBackend().then((realCases) => {
        if (!state.useDemoStats && realCases.length > 0) {
          window.CLINICAL_CASES_DB = realCases;
          const activeMainViewNow = (() => {
            try {
              return sessionStorage.getItem('logosim_active_view') || initialView || 'home';
            } catch (e) {
              return initialView || 'home';
            }
          })();
          if (savedCaseId && initialSubView === 'case') {
            const matchedReal = realCases.find(c => c.id === savedCaseId);
            if (matchedReal) {
              state.currentCase = matchedReal;
              state.simulatorSubView = 'case';
              if (activeMainViewNow === 'simulator') {
                restoreOpenedCaseAndCorrections(matchedReal, 'case', savedViewMode, savedStatsCaseId);
              }
            } else if (state.currentCase && !realCases.some(c => c.id === state.currentCase.id)) {
              state.currentCase = null;
              renderEmptyCasePlaceholder();
              if (activeMainViewNow === 'simulator') {
                setSimulatorSubView('setup', { skipScroll: true });
              }
            }
          } else if (state.currentCase && !realCases.some(c => c.id === state.currentCase.id)) {
            state.currentCase = null;
            renderEmptyCasePlaceholder();
            if (activeMainViewNow === 'simulator') {
              setSimulatorSubView('setup', { skipScroll: true });
            }
          }
          renderCaseList();
          updateDemoSourceUI('btnToggleDemoSetup', null, getActiveHistory().length);
          // Fix race condition al ricaricamento: se la vista attiva è Repository o Statistiche, mantienila attiva e scatena subito il re-render
          if (activeMainViewNow === 'repository' || isViewCurrentlyActive('repository')) {
            switchMainView('repository', { instantScroll: true, isInitialLoad: true, preserveRepoFilters: true });
          } else if (activeMainViewNow === 'stats' || isViewCurrentlyActive('stats')) {
            switchMainView('stats', { instantScroll: true, isInitialLoad: true });
          }
        }
      });
    }

    // Caricamento plug-and-play della Knowledge Base da data/kb-manifest.json
    loadKnowledgeBaseFromManifest().then(() => {
      if (isViewCurrentlyActive('repository')) {
        renderRepositoryView();
      }
    });

    // Caricamento asincrono del dizionario Definizioni Lampo da data/flash_definitions.json
    loadFlashDefinitionsFromBackend().then(() => {
      if (state.currentCase && state.simulatorSubView === 'case') {
        updatePatientFolderContent(state.currentCase);
        if (state.activeInstrumentalTag) {
          renderInstrumentalTagView(state.activeInstrumentalTag);
        }
      }
      if (isViewCurrentlyActive('repository') && state.repoActiveSubTab === 'flashcards') {
        renderFlashcardsView({ reshuffle: true });
      }
    });

    // Full-screen View Switcher (Home vs Simulatore vs Statistiche vs Repository)
    const navBtnHome = document.getElementById('navBtnHome');
    const navBtnSimulator = document.getElementById('navBtnSimulator');
    const navBtnStats = document.getElementById('navBtnStats');
    const navBtnRepository = document.getElementById('navBtnRepository');
    const btnBackToSimulator = document.getElementById('btnBackToSimulator');
    const btnStartSimulationFromHome = document.getElementById('btnStartSimulationFromHome');
    const btnToggleDemoStats = document.getElementById('btnToggleDemoStats');
    const btnToggleDemoRepo = document.getElementById('btnToggleDemoRepo');
    const btnToggleDemoSetup = document.getElementById('btnToggleDemoSetup');
    const btnResetStats = document.getElementById('btnResetStats');

    navBtnHome?.addEventListener('click', () => switchMainView('home'));
        navBtnSimulator?.addEventListener('click', () => switchMainView('simulator'));
    navBtnStats?.addEventListener('click', () => switchMainView('stats'));
    navBtnRepository?.addEventListener('click', () => switchMainView('repository'));
    
    function startSimulationFromHome() {
      state.currentCase = null;
      state.simulatorSubView = 'setup';
      try {
        sessionStorage.removeItem('logosim_active_case_id');
        sessionStorage.removeItem('logosim_active_stats_case_id');
        sessionStorage.setItem('logosim_active_view', 'simulator');
        sessionStorage.setItem('logosim_sim_subview', 'setup');
        sessionStorage.setItem('logosim_sim_view_mode', 'neutral');
      } catch (e) {}

      renderEmptyCasePlaceholder();
      switchMainView('simulator', { instantScroll: true });
      setSimulatorSubView('setup', { skipScroll: true });
      renderCaseList();

      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
    }
    window.startSimulationFromHome = startSimulationFromHome;
    btnStartSimulationFromHome?.addEventListener('click', startSimulationFromHome);
    btnBackToSimulator?.addEventListener('click', () => switchMainView('simulator'));
    document.getElementById('btnGoToConfigFromSubjects')?.addEventListener('click', () => {
      switchMainView('simulator');
      setSimulatorSubView('setup');
      smoothScrollToTop();
    });
    document.getElementById('btnGoToSolvedHistoryFromAdvice')?.addEventListener('click', () => {
      setRepositorySubTab('quaderno');
      switchMainView('repository');
      requestAnimationFrame(() => {
        document.getElementById('repositorySolvedHistoryCard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Sotto-schede Repository (Definizioni Lampo & Storico vs Teoria vs Flashcards)
    const btnRepoTabQuaderno = document.getElementById('btnRepoTabQuaderno');
    const btnRepoTabKB = document.getElementById('btnRepoTabKB');
    const btnRepoTabFlashcards = document.getElementById('btnRepoTabFlashcards');
    btnRepoTabQuaderno?.addEventListener('click', () => {
      setRepositorySubTab('quaderno');
    });
    btnRepoTabKB?.addEventListener('click', () => {
      setRepositorySubTab('kb');
    });
    btnRepoTabFlashcards?.addEventListener('click', () => {
      setRepositorySubTab('flashcards');
    });

    initFlashcardsControls();

    // Tendina Mobile Sotto-schede Repository (<= 1100px)
    const repoMobileSubtabWrap = document.getElementById('repoMobileSubtabSelector');
    const btnRepoMobileDropdown = document.getElementById('btnRepoMobileSubtabDropdown');
    const repoMobileMenuItems = document.querySelectorAll('#repoMobileSubtabDropdownMenu .mobile-nav-item');

    if (btnRepoMobileDropdown && repoMobileSubtabWrap) {
      btnRepoMobileDropdown.addEventListener('click', (e) => {
        e.stopPropagation();
        repoMobileSubtabWrap.classList.toggle('open');
      });

      document.addEventListener('click', (e) => {
        if (!repoMobileSubtabWrap.contains(e.target)) {
          repoMobileSubtabWrap.classList.remove('open');
        }
      });

      repoMobileMenuItems.forEach(item => {
        item.addEventListener('click', () => {
          const targetTab = item.dataset.repotab || 'quaderno';
          repoMobileSubtabWrap.classList.remove('open');
          setRepositorySubTab(targetTab);
        });
      });
    }

    // Controlli Sezione Teoria (Ricerca istantanea globale con pulsante ×, Navigazione Master-Detail e Cronologia Correlati)
    const kbSearchInput = document.getElementById('kbSearchInput');
    const btnClearKbSearch = document.getElementById('btnClearKbSearch');

    if (kbSearchInput) {
      kbSearchInput.addEventListener('input', (e) => {
        state.kbSearchQuery = e.target.value;
        state.kbMobileViewMode = 'tree';
        renderKnowledgeBaseMasterDetail({ resetReaderScroll: false });
      });
    }

    if (btnClearKbSearch) {
      btnClearKbSearch.addEventListener('click', () => {
        state.kbSearchQuery = '';
        if (kbSearchInput) {
          kbSearchInput.value = '';
          kbSearchInput.focus();
        }
        // Svuotando la ricerca si torna subito alla materia selezionata
        ensureKbActiveSubjectAndDefaultSelection();
        renderKnowledgeBaseMasterDetail({ resetReaderScroll: false });
      });
    }

    const btnKbNavBack = document.getElementById('btnKbNavBack');
    if (btnKbNavBack) {
      btnKbNavBack.addEventListener('click', () => {
        navigateBackInKbHistory();
      });
    }

    const btnKbMobileBackToTree = document.getElementById('btnKbMobileBackToTree');
    if (btnKbMobileBackToTree) {
      btnKbMobileBackToTree.addEventListener('click', () => {
        state.kbMobileViewMode = 'tree';
        const layoutEl = document.getElementById('kbMasterDetailLayout');
        if (layoutEl) layoutEl.classList.remove('kb-mobile-reading');
      });
    }

    if (btnToggleDemoStats) {
      btnToggleDemoStats.addEventListener('click', () => {
        setDemoMode(!state.useDemoStats);
      });
    }
    if (btnToggleDemoRepo) {
      btnToggleDemoRepo.addEventListener('click', () => {
        setDemoMode(!state.useDemoStats);
      });
    }
    if (btnToggleDemoSetup) {
      btnToggleDemoSetup.addEventListener('click', () => {
        setDemoMode(!state.useDemoStats);
      });
    }
    if (btnResetStats) {
      btnResetStats.addEventListener('click', () => {
        state.stats = { completed: 0, totalScore: 0, trapsSeen: 0, trapsCaught: 0, history: [] };
        localStorage.setItem('logosim_stats', JSON.stringify(state.stats));
        setDemoMode(false);
      });
    }

    document.getElementById('btnChartZoomIn')?.addEventListener('click', () => {
      state.chartZoomLevel = Math.min(3, +(state.chartZoomLevel + 0.5).toFixed(1));
      renderStatsDashboard();
    });
    document.getElementById('btnChartZoomOut')?.addEventListener('click', () => {
      state.chartZoomLevel = Math.max(1, +(state.chartZoomLevel - 0.5).toFixed(1));
      renderStatsDashboard();
    });

    // Progressive Repository category filter & search (Selezione Multipla cumulativa)
    const repoCatBtns = document.querySelectorAll('#repoCategoryFilterGroup .kpi-subj-btn');
    repoCatBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.repocat || 'ALL';
        if (cat === 'ALL' || state.repoCategoryFilter === cat) {
          state.repoCategoryFilters = [];
          state.repoCategoryFilter = 'ALL';
        } else {
          state.repoCategoryFilters = [cat];
          state.repoCategoryFilter = cat;
        }
        repoCatBtns.forEach(b => {
          b.classList.toggle('active', b.dataset.repocat === (state.repoCategoryFilter || 'ALL'));
        });
        renderRepositoryView();
      });
    });

    const repoSearchInput = document.getElementById('repoSearchInput');
    if (repoSearchInput) {
      repoSearchInput.addEventListener('input', (e) => {
        state.repoSearchQuery = e.target.value.trim().toLowerCase();
        renderRepositoryView();
      });
    }

    const trapsSearchInput = document.getElementById('trapsSearchInput');
    if (trapsSearchInput) {
      trapsSearchInput.addEventListener('input', (e) => {
        state.trapsSearchQuery = e.target.value.trim().toLowerCase();
        renderTrapsEncounteredList();
      });
    }

    const trapsSubjBtns = document.querySelectorAll('#trapsSubjectFilterGroup .kpi-subj-btn');
    trapsSubjBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        trapsSubjBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.trapsSubjectFilter = btn.dataset.trapsubj || 'Tutti';
        renderTrapsEncounteredList();
      });
    });

    const historySearchInput = document.getElementById('historySearchInput');
    if (historySearchInput) {
      historySearchInput.addEventListener('input', (e) => {
        state.historySearchQuery = e.target.value.trim().toLowerCase();
        renderCompletedCasesHistory();
      });
    }

    const historySubjBtns = document.querySelectorAll('#historySubjectFilterGroup .kpi-subj-btn');
    historySubjBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.histsubj || 'Tutte';
        if (val === 'Tutte' || state.historySubjectFilter === val) {
          state.historySubjectFilters = [];
          state.historySubjectFilter = 'Tutte';
        } else {
          state.historySubjectFilters = [val];
          state.historySubjectFilter = val;
        }
        historySubjBtns.forEach(b => {
          b.classList.toggle('active', b.dataset.histsubj === (state.historySubjectFilter || 'Tutte'));
        });
        renderCompletedCasesHistory();
      });
    });

    // Impedisci al browser di ripristinare la vecchia posizione di scroll al ricaricamento (F5)
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Gestione vista iniziale:
    // - Se non è mai stato selezionato alcun caso (o si era in configurazione/setup), NON precarica né apre il primo caso del DB.
    // - Se invece l'utente aveva aperto un caso clinico e fa refresh (F5), riapre esattamente quel caso clinico e/o la rispettiva pagina di correzione.
    let caseToRestore = null;
    if (savedCaseId && initialSubView === 'case') {
      const dbCase = (window.CLINICAL_CASES_DB || []).find(c => c.id === savedCaseId);
      if (dbCase) {
        caseToRestore = dbCase;
      } else if (savedCustomCase && savedCustomCase.id === savedCaseId) {
        caseToRestore = savedCustomCase;
      }
      // Fallback: se il caso era presente in DEMO_CLINICAL_CASES_DB (es. da storico), recuperalo
      if (!caseToRestore && Array.isArray(window.DEMO_CLINICAL_CASES_DB)) {
        caseToRestore = window.DEMO_CLINICAL_CASES_DB.find(c => c.id === savedCaseId) || null;
      }
    }

    renderCaseList();
    updateDemoSourceUI('btnToggleDemoSetup', null, getActiveHistory().length);

    if (caseToRestore && initialSubView === 'case') {
      // Imposta PRIMA state.currentCase; se la vista attiva salvata non è 'simulator' (es. 'repository' o 'stats'), non forzare l'apertura del simulatore
      state.currentCase = caseToRestore;
      state.simulatorSubView = 'case';
      if (initialView === 'simulator') {
        restoreOpenedCaseAndCorrections(caseToRestore, 'case', savedViewMode, savedStatsCaseId);
      }
      switchMainView(initialView, { instantScroll: true, isInitialLoad: true, preserveRepoFilters: true });
    } else if (savedCaseId && initialSubView === 'case' && !state.useDemoStats) {
      // In modalità Reale, se il fetch di real-test-cases.json è ancora in corso, non sovrascrivere sessionStorage a 'setup'
      state.simulatorSubView = 'case';
      switchMainView(initialView, { instantScroll: true, isInitialLoad: true, preserveRepoFilters: true });
    } else {
      state.currentCase = null;
      state.simulatorSubView = 'setup';
      try {
        sessionStorage.setItem('logosim_sim_subview', 'setup');
        sessionStorage.setItem('logosim_sim_view_mode', 'neutral');
      } catch (e) {}
      renderEmptyCasePlaceholder();
      switchMainView(initialView, { instantScroll: true, isInitialLoad: true, preserveRepoFilters: true });
    }

    // Rende visibile l'interfaccia SOLO dopo aver letto lo stato salvato e attivato la vista corretta (Fix FOUC v0.7)
    requestAnimationFrame(() => {
      document.documentElement.classList.add('app-ready');
      if (document.body) document.body.classList.add('app-ready');
      window.scrollTo(0, 0);
      updateBackToTopTag();
    });
    setTimeout(() => {
      document.documentElement.classList.add('app-ready');
      if (document.body) document.body.classList.add('app-ready');
      window.scrollTo(0, 0);
      updateBackToTopTag();
    }, 40);
  }

  function restoreOpenedCaseAndCorrections(caseToRestore, subView, viewMode, savedStatsCaseId) {
    if (!caseToRestore) return;
    if (viewMode === 'corrections' || viewMode === 'corrections_beside_patient') {
      if (savedStatsCaseId) {
        openCaseFromStats(savedStatsCaseId, viewMode);
        return;
      }
      loadCase(caseToRestore, false, { keepViewMode: true });
      setSimulatorSubView('case', { skipScroll: true });
      const caseAttempts = getActiveHistory().filter(h => h.caseId === caseToRestore.id);
      let activeAtt = null;
      try {
        const savedIdx = sessionStorage.getItem('logosim_active_attempt_' + caseToRestore.id);
        if (savedIdx !== null && caseAttempts[parseInt(savedIdx, 10)]) {
          activeAtt = caseAttempts[parseInt(savedIdx, 10)];
        }
      } catch (e) {}
      if (!activeAtt && caseAttempts.length > 0) {
        activeAtt = caseAttempts[caseAttempts.length - 1];
      }
      renderSolvedCaseCorrections(caseToRestore, activeAtt);
      setSimulatorViewMode(viewMode);
    } else {
      loadCase(caseToRestore, false);
      setSimulatorSubView('case', { skipScroll: true });
      setSimulatorViewMode('neutral');
    }
  }

  function renderEmptyCasePlaceholder() {
    const metaPillsEl = document.getElementById('caseMetaPills');
    if (metaPillsEl) metaPillsEl.innerHTML = '';
    const titleEl = document.getElementById('caseTitle');
    if (titleEl) titleEl.textContent = '';
    const quickbarEl = document.getElementById('patientQuickbar');
    if (quickbarEl) quickbarEl.innerHTML = '';
    const ptHistEl = document.getElementById('ptHistoryText');
    if (ptHistEl) ptHistEl.innerHTML = '';
    const ptSymEl = document.getElementById('ptSymptomsText');
    if (ptSymEl) ptSymEl.innerHTML = '';
    const anamnesiListEl = document.getElementById('anamnesiList');
    if (anamnesiListEl) anamnesiListEl.innerHTML = '';
    const bedsideListEl = document.getElementById('bedsideList');
    if (bedsideListEl) bedsideListEl.innerHTML = '';
    const stageEl = document.getElementById('svgVisualizerStage');
    if (stageEl) stageEl.innerHTML = '';
    if (dynamicQuestionsContainer) dynamicQuestionsContainer.innerHTML = '';
    if (feedbackSection) feedbackSection.classList.remove('visible');
    const chatBox = document.getElementById('tutorChatMessages');
    if (chatBox) chatBox.innerHTML = '';
    const caseView = document.getElementById('simulatorCaseView');
    const clinicalCol = document.getElementById('clinicalColumn');
    const questionsCol = document.getElementById('questionsColumn');
    const correctionsSec = document.getElementById('correctionsSection');
    if (caseView) {
      caseView.classList.remove('corrections-mode', 'corrections-beside-mode');
      caseView.style.setProperty('display', 'none', 'important');
    }
    if (clinicalCol) clinicalCol.style.setProperty('display', 'none', 'important');
    if (questionsCol) questionsCol.style.setProperty('display', 'none', 'important');
    if (correctionsSec) correctionsSec.style.setProperty('display', 'none', 'important');
  }

  function setSimulatorSubView(subView, options = {}) {
    if (subView === 'case' && !state.currentCase) {
      let hasPendingSavedCase = false;
      try {
        hasPendingSavedCase = Boolean(sessionStorage.getItem('logosim_active_case_id'));
      } catch (e) {}
      if (!hasPendingSavedCase) {
        subView = 'setup';
      }
    }
    state.simulatorSubView = subView; // 'setup' | 'case'
    document.documentElement.setAttribute('data-subview', subView);
    try {
      sessionStorage.setItem('logosim_sim_subview', subView);
      if (subView === 'setup') {
        sessionStorage.removeItem('logosim_active_case_id');
        sessionStorage.removeItem('logosim_active_stats_case_id');
        sessionStorage.setItem('logosim_sim_view_mode', 'neutral');
      }
    } catch (e) {}

    const setupView = document.getElementById('simulatorSetupView');
    const caseView = document.getElementById('simulatorCaseView');
    const clinicalCol = document.getElementById('clinicalColumn');
    const questionsCol = document.getElementById('questionsColumn');
    const correctionsSec = document.getElementById('correctionsSection');
    const btnConfigSession = document.getElementById('btnConfigSession');

    let activeView = 'home';
    try {
      activeView = sessionStorage.getItem('logosim_active_view') || document.documentElement.getAttribute('data-active-view') || 'home';
    } catch (e) {}
    const isSimulatorActive = activeView === 'simulator';

    if (subView === 'setup') {
      if (setupView) {
        if (isSimulatorActive) {
          setupView.style.removeProperty('display');
          setupView.style.display = 'block';
          triggerViewTransition(setupView, 'view-entering');
        } else {
          setupView.style.setProperty('display', 'none', 'important');
        }
      }
      if (caseView) {
        caseView.classList.remove('corrections-mode', 'corrections-beside-mode');
        caseView.style.setProperty('display', 'none', 'important');
      }
      if (clinicalCol) clinicalCol.style.setProperty('display', 'none', 'important');
      if (questionsCol) questionsCol.style.setProperty('display', 'none', 'important');
      if (correctionsSec) correctionsSec.style.setProperty('display', 'none', 'important');
      if (btnConfigSession) btnConfigSession.style.display = 'none';
      renderCaseList();
    } else {
      // 'case'
      if (setupView) {
        setupView.style.setProperty('display', 'none', 'important');
        setupView.classList.remove('active');
      }
      if (caseView) {
        if (isSimulatorActive) {
          caseView.style.removeProperty('display');
          caseView.style.display = 'grid';
          // Rimuovi animazione isolata sulla singola scheda così si aggiorna visivamente l'intera pagina del caso
          tabPanes.forEach(p => p.classList.remove('pane-entering'));
          triggerViewTransition(caseView, 'view-entering');
        } else {
          caseView.style.setProperty('display', 'none', 'important');
        }
      }
      if (isSimulatorActive) {
        if (btnConfigSession) btnConfigSession.style.display = 'inline-flex';
      } else {
        if (btnConfigSession) btnConfigSession.style.display = 'none';
      }

      let savedMode = 'neutral';
      try {
        savedMode = sessionStorage.getItem('logosim_sim_view_mode') || 'neutral';
      } catch(e) {}
      setSimulatorViewMode(savedMode);
    }
    if (!options.skipScroll && isSimulatorActive) {
      smoothScrollToTop();
    }
    updateBackToTopTag();
  }

  function switchMainView(viewName, options = {}) {
    const validViews = ['home', 'simulator', 'stats', 'repository'];
    if (!validViews.includes(viewName)) {
      try {
        const stored = sessionStorage.getItem('logosim_active_view');
        viewName = validViews.includes(stored) ? stored : 'home';
      } catch (e) {
        viewName = 'home';
      }
    }
    if (typeof updateMobileNavLabel === 'function') updateMobileNavLabel(viewName);
    if (document.documentElement && typeof document.documentElement.removeAttribute === 'function') {
      document.documentElement.removeAttribute('data-initial-view');
      document.documentElement.removeAttribute('data-initial-subview');
      document.documentElement.removeAttribute('data-initial-viewmode');
    }
    document.documentElement.classList.remove('preload-active-app');
    const homeView = document.getElementById('homeMainView');
    const simView = document.getElementById('simulatorMainView');
    const setupView = document.getElementById('simulatorSetupView');
    const caseView = document.getElementById('simulatorCaseView');
    const statsView = document.getElementById('statsFullscreenView');
    const repoView = document.getElementById('repositoryFullscreenView');
    const appHeader = document.querySelector('.app-header');
    const navHome = document.getElementById('navBtnHome');
    const navSim = document.getElementById('navBtnSimulator');
    const navStats = document.getElementById('navBtnStats');
    const navRepo = document.getElementById('navBtnRepository');
    const btnConfigSession = document.getElementById('btnConfigSession');

    // Memorizza la vista nella sessione della scheda (sopravvive al refresh F5, ma si resetta alla chiusura)
    try {
      sessionStorage.setItem('logosim_active_view', viewName);
    } catch (e) {}

    cancelSmoothScroll();
    window.scrollTo(0, 0);

    navHome?.classList.remove('active');
    navSim?.classList.remove('active');
    navStats?.classList.remove('active');
    navRepo?.classList.remove('active');

    document.body.classList.toggle('view-home', viewName === 'home');
    document.documentElement.setAttribute('data-active-view', viewName);

    const hideAllMainViews = () => {
      if (homeView) {
        homeView.style.setProperty('display', 'none', 'important');
        homeView.classList.remove('active');
      }
      if (simView) {
        simView.style.setProperty('display', 'none', 'important');
        simView.classList.remove('active');
      }
      if (setupView) {
        setupView.style.setProperty('display', 'none', 'important');
        setupView.classList.remove('active');
      }
      if (caseView) {
        caseView.style.setProperty('display', 'none', 'important');
      }
      if (statsView) {
        statsView.style.setProperty('display', 'none', 'important');
        statsView.classList.remove('active');
      }
      if (repoView) {
        repoView.style.setProperty('display', 'none', 'important');
        repoView.classList.remove('active');
      }
      if (btnConfigSession) {
        btnConfigSession.style.display = 'none';
      }
    };

    hideAllMainViews();

    if (viewName === 'home') {
      if (homeView) {
        homeView.style.removeProperty('display');
        homeView.style.display = 'block';
        homeView.classList.add('active');
        if (!options.isInitialLoad) {
          triggerViewTransition(homeView, 'view-entering');
        }
      }
      if (appHeader) appHeader.style.setProperty('display', 'none', 'important');
      navHome?.classList.add('active');
    } else if (viewName === 'stats') {
      if (statsView) {
        statsView.style.removeProperty('display');
        statsView.style.display = 'flex';
        statsView.classList.add('active');
        triggerViewTransition(statsView, 'view-entering');
      }
      if (appHeader) appHeader.style.removeProperty('display');
      navStats?.classList.add('active');

      renderStatsDashboard();
    } else if (viewName === 'repository') {
      if (repoView) {
        repoView.style.removeProperty('display');
        repoView.style.display = 'flex';
        repoView.classList.add('active');
        triggerViewTransition(repoView, 'view-entering');
      }
      if (appHeader) appHeader.style.removeProperty('display');
      navRepo?.classList.add('active');

      // Reset automatico dei filtri e della ricerca della repository al ritorno da altre pagine
      if (!options.preserveRepoFilters) {
        state.repoCategoryFilters = [];
        state.repoCategoryFilter = 'ALL';
        state.repoSearchQuery = '';
        const rSearch = document.getElementById('repoSearchInput');
        if (rSearch) rSearch.value = '';
        const rCatBtns = document.querySelectorAll('#repoCategoryFilterGroup .kpi-subj-btn');
        rCatBtns.forEach(b => {
          b.classList.toggle('active', (b.dataset.repocat || 'ALL') === 'ALL');
        });
      }
      renderRepositoryView();
    } else {
      // Simulator view (default per simulazione)
      if (simView) {
        simView.style.removeProperty('display');
        simView.style.display = 'block';
        simView.classList.add('active');
      }
      if (appHeader) appHeader.style.removeProperty('display');
      navSim?.classList.add('active');

      // Ripristina o imposta la sub-view (setup o caso clinico)
      let currentSub = state.simulatorSubView;
      if (!currentSub) {
        try {
          currentSub = sessionStorage.getItem('logosim_sim_subview');
        } catch (e) {}
      }
      if (!currentSub || (currentSub !== 'setup' && currentSub !== 'case')) {
        currentSub = 'setup';
      }
      setSimulatorSubView(currentSub, { skipScroll: true });

      const clinicalCol = document.getElementById('clinicalColumn');
      const questionsCol = document.getElementById('questionsColumn');
      if (clinicalCol) clinicalCol.scrollTop = 0;
      if (questionsCol) questionsCol.scrollTop = 0;
    }
    updateBackToTopTag();
  }

  function setSimulatorViewMode(mode) {
    try {
      sessionStorage.setItem('logosim_sim_view_mode', mode);
    } catch (e) {}
    const simCaseContainer = document.getElementById('simulatorCaseView') || document.getElementById('simulatorMainView');
    const clinicalCol = document.getElementById('clinicalColumn');
    const questionsCol = document.getElementById('questionsColumn');
    const correctionsSec = document.getElementById('correctionsSection');

    // Se ci troviamo nella schermata "Configura la Sessione" ('setup'), mantieni nascoste tutte le colonne del caso e delle correzioni
    if (state.simulatorSubView === 'setup') {
      simCaseContainer?.classList.remove('corrections-mode', 'corrections-beside-mode');
      if (clinicalCol) clinicalCol.style.setProperty('display', 'none', 'important');
      if (questionsCol) questionsCol.style.setProperty('display', 'none', 'important');
      if (correctionsSec) correctionsSec.style.setProperty('display', 'none', 'important');
      return;
    }

    if (clinicalCol) clinicalCol.style.removeProperty('display');
    if (questionsCol) questionsCol.style.removeProperty('display');
    if (correctionsSec) correctionsSec.style.removeProperty('display');

    const btnTopReview = document.getElementById('btnReturnToNeutralFromFeedback');
    const btnBottomReview = document.getElementById('btnBottomReturnToNeutral');
    const isDesktopViewport = window.innerWidth >= 1024;

    if (mode === 'corrections') {
      const wasBesideMode = Boolean(simCaseContainer?.classList.contains('corrections-beside-mode'));
      simCaseContainer?.classList.remove('corrections-beside-mode');

      if (wasBesideMode && isDesktopViewport && clinicalCol) {
        simCaseContainer?.classList.add('corrections-closing-folder');
        simCaseContainer?.classList.add('corrections-mode');
        clinicalCol.classList.remove('folder-slide-in');
        clinicalCol.classList.add('folder-slide-out');
        setTimeout(() => {
          if (!simCaseContainer?.classList.contains('corrections-beside-mode')) {
            clinicalCol.style.display = 'none';
          }
          clinicalCol.classList.remove('folder-slide-out');
          simCaseContainer?.classList.remove('corrections-closing-folder');
        }, 280);
      } else {
        simCaseContainer?.classList.remove('corrections-closing-folder');
        simCaseContainer?.classList.add('corrections-mode');
        if (clinicalCol) {
          clinicalCol.classList.remove('folder-slide-in', 'folder-slide-out');
          clinicalCol.style.display = 'none';
        }
      }

      if (questionsCol) questionsCol.style.display = 'none';
      if (btnTopReview) btnTopReview.innerHTML = '📋 Rivedi Cartella Clinica del Paziente';
      if (btnBottomReview) btnBottomReview.innerHTML = '← Rivedi Cartella Clinica del Paziente';
      if (correctionsSec) {
        correctionsSec.style.display = 'flex';
        if (!wasBesideMode) {
          triggerViewTransition(correctionsSec, 'view-entering');
          smoothScrollToTop();
        }
      }
    } else if (mode === 'corrections_beside_patient') {
      // Collegamento diretto dallo storico o toggle in correzione: Cartella Clinica a sinistra e Correzioni a destra
      const wasCorrectionsOnly = Boolean(simCaseContainer?.classList.contains('corrections-mode'));
      simCaseContainer?.classList.remove('corrections-mode', 'corrections-closing-folder');
      simCaseContainer?.classList.add('corrections-beside-mode');
      if (clinicalCol) {
        clinicalCol.classList.remove('folder-slide-out');
        clinicalCol.style.display = 'flex';
        if (isDesktopViewport) {
          triggerViewTransition(clinicalCol, 'folder-slide-in');
        } else {
          clinicalCol.classList.remove('folder-slide-in');
        }
      }
      if (questionsCol) questionsCol.style.display = 'none'; // Domande nascoste
      if (btnTopReview) btnTopReview.innerHTML = '✕ Chiudi Cartella Clinica del Paziente';
      if (btnBottomReview) btnBottomReview.innerHTML = '✕ Chiudi Cartella Clinica del Paziente';

      // Apri sempre la cartella sulla prima scheda ("Dati Paziente & Anamnesi")
      folderTabs.forEach(t => t.classList.toggle('active', t.dataset.pane === 'pane-anamnesi'));
      tabPanes.forEach(p => {
        p.classList.remove('pane-entering');
        p.classList.toggle('active', p.id === 'pane-anamnesi');
      });

      if (correctionsSec) {
        correctionsSec.style.display = 'flex'; // Correzioni al posto delle domande
        if (!wasCorrectionsOnly) {
          triggerViewTransition(correctionsSec, 'view-entering');
          smoothScrollToTop();
        }
      }
    } else {
      // 'neutral': Cartella Clinica con Dati Paziente al Centro e Domande a Destra
      simCaseContainer?.classList.remove('corrections-mode', 'corrections-beside-mode', 'corrections-closing-folder');
      if (clinicalCol) {
        clinicalCol.classList.remove('folder-slide-in', 'folder-slide-out');
        clinicalCol.style.display = 'flex';
      }
      if (questionsCol) questionsCol.style.display = 'flex';
      if (correctionsSec) correctionsSec.style.display = 'none';
    }
  }

  function getDraftAnswersMap() {
    if (!state.draftAnswersByCaseTier) {
      state.draftAnswersByCaseTier = {};
    }
    return state.draftAnswersByCaseTier;
  }

  function saveDraftAnswersForCurrentTier(clinicalCase) {
    if (!clinicalCase || !dynamicQuestionsContainer) return;
    const mode = state.questionTierMode || state.questionCountMode || 'auto';
    const tierKey = window.getCaseTierKey ? window.getCaseTierKey(clinicalCase, mode) : (mode === 'intermedio' ? 'intermedio' : mode === 'avanzato' ? 'avanzato' : 'base');
    const key = `${clinicalCase.id}__${tierKey}`;
    const drafts = {};
    const textareas = dynamicQuestionsContainer.querySelectorAll('textarea[id^="answerQ"]');
    textareas.forEach(ta => {
      drafts[ta.id] = ta.value;
    });
    getDraftAnswersMap()[key] = drafts;
  }

  function clearDraftAnswersForCase(caseId, tierKey = null) {
    if (!caseId) return;
    const map = getDraftAnswersMap();
    if (tierKey) {
      const normTier = String(tierKey).toLowerCase();
      delete map[`${caseId}__${normTier}`];
    } else {
      ['base', 'intermedio', 'avanzato'].forEach(t => {
        delete map[`${caseId}__${t}`];
      });
    }
  }

  function getQuestionsCacheMap() {
    if (!state.questionsCacheByCaseTier) {
      state.questionsCacheByCaseTier = {};
    }
    return state.questionsCacheByCaseTier;
  }

  function clearQuestionsCacheForCaseState(caseId, tierKey = null) {
    const cache = getQuestionsCacheMap();
    if (!caseId) {
      Object.keys(cache).forEach(k => delete cache[k]);
    } else if (tierKey) {
      const normTier = String(tierKey).toLowerCase();
      delete cache[`${caseId}__${normTier}`];
    } else {
      ['base', 'intermedio', 'avanzato'].forEach(t => {
        delete cache[`${caseId}__${t}`];
      });
    }
    if (window.AITutorClient && typeof window.AITutorClient.clearQuestionsCacheForCase === 'function') {
      window.AITutorClient.clearQuestionsCacheForCase(caseId, tierKey);
    }
    if (typeof window.clearPersistedTierQuestions === 'function') {
      window.clearPersistedTierQuestions(caseId, tierKey);
    }
  }

  function getActiveTierData(clinicalCase) {
    if (!clinicalCase) return null;
    const activeDiffs = Array.isArray(state.selectedDifficulties) ? state.selectedDifficulties : [];
    const targetDiffSource = activeDiffs.length === 1
      ? activeDiffs[0]
      : (clinicalCase.difficulty || 'Base');
    const activeUnifiedTier = normalizeUnifiedDifficultyLabel(targetDiffSource).toLowerCase();
    const tierKey = (activeUnifiedTier === 'intermedio' || activeUnifiedTier === 'avanzato') ? activeUnifiedTier : 'base';
    const expectedCount = tierKey === 'avanzato' ? 5 : tierKey === 'intermedio' ? 4 : 3;
    const cacheKey = `${clinicalCase.id}__${tierKey}`;
    const stateCache = getQuestionsCacheMap();

    // 1. Recupera immediatamente dalla cache di stato se già presente per questa difficoltà (0 chiamate API)
    if (stateCache[cacheKey] && Array.isArray(stateCache[cacheKey].questions) && stateCache[cacheKey].questions.length === expectedCount) {
      return stateCache[cacheKey];
    }

    // 1-bis. Controlla sessionStorage prima di ricaricare i tier di default (mantiene l'ultimo set attivo dopo F5)
    try {
      const ssRaw = sessionStorage.getItem(`logosim_tier_questions_${cacheKey}`);
      if (ssRaw) {
        let ssParsed = JSON.parse(ssRaw);
        if (ssParsed && Array.isArray(ssParsed.questions) && ssParsed.questions.length === expectedCount) {
          if (typeof window.remapTierSlotsToLevelSchema === 'function' && !ssParsed._remappedSchemaV2) {
            ssParsed = window.remapTierSlotsToLevelSchema(ssParsed, tierKey, clinicalCase);
          }
          stateCache[cacheKey] = ssParsed;
          if (window.AITutorClient && typeof window.AITutorClient.setCachedQuestions === 'function') {
            window.AITutorClient.setCachedQuestions(clinicalCase.id, tierKey, ssParsed.questions);
          }
          if (typeof window.savePersistedTierQuestions === 'function') {
            window.savePersistedTierQuestions(clinicalCase.id, tierKey, ssParsed);
          }
          return ssParsed;
        }
        sessionStorage.removeItem(`logosim_tier_questions_${cacheKey}`);
      }
    } catch (e) {
      try { sessionStorage.removeItem(`logosim_tier_questions_${cacheKey}`); } catch (_) {}
    }

    // 2. Verifica se AITutorClient ha già in memoria il set per questa difficoltà
    if (window.AITutorClient && typeof window.AITutorClient.getCachedQuestions === 'function') {
      const aiCachedQuestions = window.AITutorClient.getCachedQuestions(clinicalCase.id, tierKey);
      if (aiCachedQuestions && aiCachedQuestions.length > 0) {
        const baseTier = (window.getOriginalCaseTierData && window.getOriginalCaseTierData(clinicalCase, tierKey)) || {};
        const built = {
          tierKey: tierKey,
          difficulty: tierKey === 'base' ? 'Base' : tierKey === 'intermedio' ? 'Intermedio' : 'Avanzato',
          count: aiCachedQuestions.length,
          title: baseTier.title || (tierKey === 'base' ? 'Livello Base — 3 Domande' : tierKey === 'intermedio' ? 'Livello Intermedio — 4 Domande' : 'Livello Avanzato — 5 Domande'),
          questions: aiCachedQuestions,
          rubric: baseTier.rubric || clinicalCase.rubric || {},
          isCustomGenerated: true
        };
        stateCache[cacheKey] = built;
        return built;
      }
    }

    // 3. Inizializza e salva in cache il set per (caseId, tierKey) per tutta la durata del caso
    if (window.getCaseTierData) {
      const lockedSet = window.getCaseTierData(clinicalCase, tierKey);
      if (lockedSet && Array.isArray(lockedSet.questions) && lockedSet.questions.length > 0) {
        stateCache[cacheKey] = lockedSet;
        if (window.AITutorClient && typeof window.AITutorClient.setCachedQuestions === 'function') {
          window.AITutorClient.setCachedQuestions(clinicalCase.id, tierKey, lockedSet.questions);
        }
        return lockedSet;
      }
    }

    const fallbackSet = (window.getOriginalCaseTierData && window.getOriginalCaseTierData(clinicalCase, tierKey))
      || {
        tierKey: tierKey,
        difficulty: tierKey === 'base' ? 'Base' : tierKey === 'intermedio' ? 'Intermedio' : 'Avanzato',
        count: tierKey === 'base' ? 3 : tierKey === 'intermedio' ? 4 : 5,
        title: tierKey === 'base' ? 'Livello Base — 3 Domande (Semplici)' : tierKey === 'intermedio' ? 'Livello Intermedio — 4 Domande (Medie)' : 'Livello Avanzato — 5 Domande (Complesse)',
        questions: (clinicalCase.questions || []).slice(0, tierKey === 'base' ? 3 : tierKey === 'intermedio' ? 4 : 5),
        rubric: clinicalCase.rubric || {}
      };
    stateCache[cacheKey] = fallbackSet;
    return fallbackSet;
  }

  function getActiveQuestionCount(clinicalCase) {
    const t = getActiveTierData(clinicalCase);
    return t ? t.count : 3;
  }

  function isCaseCompatibleWithDifficulty(c, targetDiff) {
    if (!c) return false;
    const rawTarget = String(targetDiff || '').trim().toLowerCase();
    if (!rawTarget || rawTarget === 'tutto' || rawTarget === 'tutti' || rawTarget === 'all') return true;
    const normTarget = normalizeUnifiedDifficultyLabel(targetDiff);
    const caseDiff = normalizeUnifiedDifficultyLabel(c.difficulty || 'Base');
    if (normTarget === 'Base') {
      // Nel livello Base escludi tassativamente casi Avanzati o emergenze complesse multi-comorbilità
      if (caseDiff !== 'Base') return false;
      if (c.isTrap && Array.isArray(c.patient?.comorbidities) && c.patient.comorbidities.length >= 3) return false;
      return true;
    }
    return caseDiff === normTarget;
  }

  function doesCaseMatchSecondaryFilters(c, options = {}) {
    const activeSubjs = state.selectedSubjects || [];
    const activeTags = state.selectedExamTags || [];
    const activeAges = state.selectedAgeGroups || [];

    const matchSubj = options.ignoreSubject || activeSubjs.length === 0 || activeSubjs.includes('Tutte') || activeSubjs.includes(c.subject);

    const caseExams = (c.examTags || []).concat(Object.keys(c.instrumentalReports || {}));
    const matchTag = options.ignoreExam || activeTags.length === 0 || activeTags.includes('ALL') ||
      activeTags.some(t => {
        if (caseExams.includes(t)) return true;
        if (t === 'Analisi Acustica della Voce') {
          return caseExams.some(e => e.toLowerCase().includes('acustic') || e.toLowerCase().includes('voce') || e === 'Stroboscopia');
        }
        if (t === 'pH-metria') {
          return caseExams.some(e => e.toLowerCase().includes('ph') || e.toLowerCase().includes('impedenz'));
        }
        if (t === 'sEMG') {
          return caseExams.some(e => e.toLowerCase().includes('emg') || e.toLowerCase().includes('manometria'));
        }
        if (t === 'Nasometria') {
          return caseExams.some(e => e.toLowerCase().includes('naso') || e.toLowerCase().includes('velophar'));
        }
        if (t === 'OAE') {
          return caseExams.some(e => e.toLowerCase().includes('oae') || e.toLowerCase().includes('audiometria'));
        }
        if (t === 'ABR') {
          return caseExams.some(e => e.toLowerCase().includes('abr') || e.toLowerCase().includes('audiometria'));
        }
        if (t === 'EGG') {
          return caseExams.some(e => e.toLowerCase().includes('egg') || e === 'Stroboscopia');
        }
        if (t === 'TC') {
          return caseExams.some(e => e.toLowerCase() === 'tc' || e.toLowerCase().includes('angio-tc') || e.toLowerCase().includes('tomografia'));
        }
        if (t === 'Bilancio Articolatorio') {
          return caseExams.some(e => e.toLowerCase().includes('articolatorio') || e.toLowerCase().includes('robertson'));
        }
        return false;
      });

    const matchAge = options.ignoreAge || activeAges.length === 0 || activeAges.includes('ALL') || activeAges.includes(c.ageGroup);
    const matchGoal = options.ignoreGoal || state.selectedTherapeuticGoal === 'ALL' || c.therapeuticCategory === state.selectedTherapeuticGoal;

    const dispCodeLower = getCaseDisplayCode(c).toLowerCase();
    const matchTopic = options.ignoreTopic || !state.topicQuery ||
      dispCodeLower.includes(state.topicQuery) ||
      (c.id || '').toLowerCase().includes(state.topicQuery) ||
      c.topic.toLowerCase().includes(state.topicQuery) ||
      c.title.toLowerCase().includes(state.topicQuery) ||
      (c.therapeuticGoalShort || '').toLowerCase().includes(state.topicQuery) ||
      (c.ageBadge || '').toLowerCase().includes(state.topicQuery);

    return matchSubj && matchTag && matchAge && matchGoal && matchTopic;
  }

  function matchesSelectedDifficulties(c) {
    const activeDiffs = Array.isArray(state.selectedDifficulties) ? state.selectedDifficulties : [];
    if (activeDiffs.length === 0) return true;
    return activeDiffs.some(d => isCaseCompatibleWithDifficulty(c, d));
  }

  function getFilteredCases() {
    const db = Array.isArray(window.CLINICAL_CASES_DB) ? window.CLINICAL_CASES_DB : [];
    return db.filter(c => matchesSelectedDifficulties(c) && doesCaseMatchSecondaryFilters(c));
  }

  /**
   * Restituisce il bacino di casi compatibili col livello scelto, gestendo un fallback pulito senza blocchi
   * se i filtri secondari restringono troppo il bacino (senza mai forzare casi complessi/Avanzati nel livello Base).
   */
  function getCompatibleCasesResult() {
    const db = Array.isArray(window.CLINICAL_CASES_DB) ? window.CLINICAL_CASES_DB : [];
    const activeDiffs = Array.isArray(state.selectedDifficulties) ? state.selectedDifficulties : [];
    const targetDiffLabel = activeDiffs.length === 0 ? 'Tutto' : activeDiffs.join(', ');
    const exact = getFilteredCases();
    if (exact.length > 0) {
      return { cases: exact, usedFallback: false, fallbackNote: '' };
    }

    // Fallback 1: mantieni livello scelto + materia scelta, rilassando filtri secondari (età, esame, ambito, ricerca)
    const sameDiffAndSubj = db.filter(c =>
      matchesSelectedDifficulties(c) &&
      doesCaseMatchSecondaryFilters(c, { ignoreExam: true, ignoreAge: true, ignoreGoal: true, ignoreTopic: true })
    );
    if (sameDiffAndSubj.length > 0) {
      return {
        cases: sameDiffAndSubj,
        usedFallback: true,
        fallbackNote: `Nessun caso per tutti i filtri secondari combinati: mostrati i casi compatibili (${targetDiffLabel}) per la materia selezionata.`
      };
    }

    // Fallback 2: tutti i casi compatibili con i livelli scelti
    const allSameDiff = db.filter(c => matchesSelectedDifficulties(c));
    if (allSameDiff.length > 0) {
      return {
        cases: allSameDiff,
        usedFallback: true,
        fallbackNote: `Nessun caso per la combinazione ristretta: mostrati i casi compatibili (${targetDiffLabel}).`
      };
    }

    // Fallback 3 (solo se un DB custom fosse privo di quel livello, evitando comunque casi Avanzati nel Base)
    const safeAdjacent = (activeDiffs.length === 1 && activeDiffs[0] === 'Base')
      ? db.filter(c => normalizeUnifiedDifficultyLabel(c.difficulty) !== 'Avanzato' && !c.isTrap)
      : db;
    const finalPool = safeAdjacent.length > 0 ? safeAdjacent : db;
    return {
      cases: finalPool,
      usedFallback: true,
      fallbackNote: `Bacino ristretto (${targetDiffLabel}): mostrati i casi clinici compatibili disponibili.`
    };
  }

  function sortCasesForDisplay(cases) {
    const subjRank = {
      'Deglutologia': 1,
      'Audiologia': 2,
      'Otorinolaringoiatria': 3,
      'Diagnostica per Immagini': 4
    };
    const parseCodeNum = (c) => {
      const code = String(getCaseDisplayCode(c) || c?.id || '');
      const m = code.match(/(\d+)/);
      return m ? parseInt(m[1], 10) : 9999;
    };
    return [...(cases || [])].sort((a, b) => {
      const sa = subjRank[a?.subject] || 99;
      const sb = subjRank[b?.subject] || 99;
      if (sa !== sb) return sa - sb;
      const na = parseCodeNum(a);
      const nb = parseCodeNum(b);
      if (na !== nb) return na - nb;
      return String(getCaseDisplayCode(a)).localeCompare(String(getCaseDisplayCode(b)), 'it');
    });
  }

  function renderCaseList() {
    const compatResult = getCompatibleCasesResult();
    const filtered = sortCasesForDisplay(compatResult.cases);
    filteredCasesCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'caso' : 'casi'}`;

    const badgeSidebar = document.getElementById('badgeSidebarCount');
    if (badgeSidebar) badgeSidebar.textContent = filtered.length;
    const drawerCasesCount = document.getElementById('drawerCasesCount');
    if (drawerCasesCount) drawerCasesCount.textContent = `${filtered.length} Casi`;

    const hasActiveFilter =
      (state.selectedSubjects && state.selectedSubjects.length > 0) ||
      (state.selectedExamTags && state.selectedExamTags.length > 0) ||
      (state.selectedAgeGroups && state.selectedAgeGroups.length > 0) ||
      state.selectedTherapeuticGoal !== 'ALL' ||
      Boolean(state.topicQuery);

    if (btnResetAllFilters) {
      btnResetAllFilters.style.display = hasActiveFilter ? 'inline-flex' : 'none';
    }

    if (filtered.length === 0) {
      caseListContainer.innerHTML = `
        <div style="font-size:0.82rem;color:var(--text-muted);padding:0.75rem;">
          Nessun caso clinico disponibile in archivio. Clicca su <strong>↺ Reset Filtri</strong> per ripartire.
        </div>
      `;
      return;
    }

    const fallbackBannerHtml = compatResult.usedFallback && compatResult.fallbackNote
      ? `<div style="grid-column:1/-1;font-size:0.8rem;color:#cbd5e1;background:rgba(148,163,184,0.12);border:1px solid rgba(148,163,184,0.35);border-radius:6px;padding:0.55rem 0.8rem;margin-bottom:0.45rem;">
           ℹ️ ${compatResult.fallbackNote}
         </div>`
      : '';

    caseListContainer.innerHTML = fallbackBannerHtml + filtered.map(c => {
      const isActive = state.simulatorSubView !== 'setup' && state.currentCase && state.currentCase.id === c.id;
      const qCount = c.defaultQuestionCount || (c.difficulty === 'Base' ? 3 : c.difficulty === 'Intermedio' ? 4 : 5);
      const tagsBadges = (c.examTags || [])
        .map(t => `<span style="font-size:0.68rem;color:#38bdf8;font-family:var(--font-mono);">#${t}</span>`)
        .join(' ');
      const ageClass = c.ageGroup === 'Età Evolutiva'
        ? 'evolutiva'
        : c.ageGroup === 'Adulto'
          ? 'adulto'
          : 'anziano';
      const ageBadgeText = c.ageBadge || `${c.patient.age} anni • ${c.patient.sex} (${c.ageGroup || 'Adulto'})`;
      const neutralDomainText = c.therapeuticCategory || 'Fase Oro-Faringea & Protezione Vie Aeree';
      const caseAttempts = getActiveHistory().filter(h => h.caseId === c.id);
      const bestScoresByDiff = {};
      caseAttempts.forEach(att => {
        const d = att.difficulty || 'Base';
        const sc = Number(att.score) || 0;
        if (bestScoresByDiff[d] == null || sc > bestScoresByDiff[d]) {
          bestScoresByDiff[d] = sc;
        }
      });
      const doneBadgesHtml = ['Base', 'Intermedio', 'Avanzato']
        .filter(d => bestScoresByDiff[d] != null)
        .map(d => `<span class="case-status-badge diff-tag-${d}" title="Miglior punteggio ${d}: ${bestScoresByDiff[d]}/100">${bestScoresByDiff[d]}/100</span>`)
        .join(' ');

      const subjectClass = c.subject === 'Deglutologia'
        ? 'subj-deglutologia'
        : c.subject === 'Audiologia'
          ? 'subj-audiologia'
          : c.subject === 'Otorinolaringoiatria'
            ? 'subj-orl'
            : 'subj-diagnostica';
      const subjectLabel = c.subject === 'Otorinolaringoiatria' ? 'ORL & Voce' : c.subject;
      const dispCode = getCaseDisplayCode(c);

      return `
        <div class="case-list-item ${subjectClass} ${isActive ? 'active' : ''}" data-id="${c.id}">
          <div class="case-item-top">
            <span class="case-item-code" style="display:inline-flex;align-items:center;gap:0.35rem;flex-wrap:wrap;">
              <span class="subj-pill ${subjectClass}">${dispCode} • ${subjectLabel}</span>
            </span>
            <span class="case-item-diff diff-tag-${c.difficulty}" title="Complessità clinica del caso">${c.difficulty}</span>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;flex-wrap:wrap;margin:0.25rem 0;">
            <span class="case-patient-pill ${ageClass}">${ageBadgeText}</span>
            <div style="display:inline-flex;align-items:center;gap:0.3rem;flex-wrap:wrap;">${doneBadgesHtml}</div>
          </div>
          <div class="case-item-title">${c.title}</div>
          <div class="case-goal-pill" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.3rem;">
            <span>🧭 Ambito: ${neutralDomainText}</span>
          </div>
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.35rem;">${tagsBadges}</div>
        </div>
      `;
    }).join('');

    caseListContainer.querySelectorAll('.case-list-item').forEach(item => {
      item.addEventListener('click', () => {
        const found = window.CLINICAL_CASES_DB.find(c => c.id === item.dataset.id);
        if (found) {
          loadCase(found);
          // Su mobile/tablet o se il cassetto è aperto, chiudi il cassetto
          if (typeof window._setSidebarDrawerState === 'function') {
            window._setSidebarDrawerState(false);
          }
          // Scorri sempre ad inizio pagina con transizione dolce
          smoothScrollToTop();
        }
      });
    });
  }

  function stripEnglishParentheticalSubtitles(text) {
    if (!text) return '';
    return String(text)
      .replace(/\s*\((?:[^()]*\b(?:and|of|the|in|with|from|after|case|report|disease|syndrome|ulcer|myringitis|granuloma|schwannoma|nonagenarian|dysphagia|voice|sounds|different|slurring|speech|exuberant|refractory|uncommon|weight|loss)\b[^()]*)\)/gi, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function updatePatientFolderContent(clinicalCase) {
    if (!clinicalCase) return;
    const fmtMd = (str) => {
      const cleaned = stripEnglishParentheticalSubtitles(str);
      const base = window.ClinicalEvaluator?.formatMarkdown
        ? window.ClinicalEvaluator.formatMarkdown(cleaned)
        : String(cleaned || '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
      return String(base).replace(/\*\*/g, '');
    };
    const isSimplified = state.patientViewMode === 'simplified';
    // In Vista Semplificata (Studio / Guidata) attiva i tooltip Definizioni Lampo; in Vista Completa (Cartella Reale) testo clinico essenziale senza tooltip
    const decorate = (str) => isSimplified ? decorateWithFlashDefinitions(fmtMd(str), clinicalCase) : fmtMd(str);
    const discursive = (window.DISCURSIVE_CASES_DATA && window.DISCURSIVE_CASES_DATA[clinicalCase.id]) || clinicalCase.simplified;

    const histText = (isSimplified && discursive?.history) ? discursive.history : (clinicalCase.patient?.history || clinicalCase.patientSummary || '');
    const symText = (isSimplified && discursive?.symptoms) ? discursive.symptoms : (clinicalCase.patient?.symptoms || '');

    const modeBannerColor = isSimplified ? '#10b981' : '#38bdf8';

    const normalizeCompare = (s) => stripEnglishParentheticalSubtitles(s)
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/[^a-zA-Z0-9À-ÖØ-öø-ÿ]+/g, ' ')
      .toLowerCase()
      .trim();

    const normHist = normalizeCompare(histText);
    const normSym = normalizeCompare(symText);

    const parseLabeledItem = (rawStr, idx, sectionType) => {
      const str = String(rawStr || '').trim();
      const boldLabelMatch = str.match(/^\s*\*\*([^*]+?)\*\*\s*:?\s*(.*)$/s);
      let label = '';
      let body = str;
      if (boldLabelMatch && boldLabelMatch[1].length < 85 && (boldLabelMatch[1].includes(':') || str.indexOf(':') < 90)) {
        label = boldLabelMatch[1].replace(/:$/, '').replace(/\*\*/g, '').trim();
        body = boldLabelMatch[2].replace(/^:\s*/, '').replace(/\*\*/g, '').trim();
      } else {
        const colonIdx = str.indexOf(':');
        if (colonIdx > 0 && colonIdx < 80) {
          label = str.slice(0, colonIdx).replace(/\*\*/g, '').trim();
          body = str.slice(colonIdx + 1).replace(/^\*\*+\s*/, '').replace(/\*\*/g, '').trim();
        } else {
          const defaultLabels = sectionType === 'anamnesi'
            ? (isSimplified
                ? ['Contesto e Quotidiano', 'Osservazioni Riferite', 'Obiettivi e Aspettative del Colloquio', 'Quesito Funzionale']
                : ['Anamnesi Patologica Remota (APR)', 'Decorso e Contesto Clinico', 'Terapia e Stile di Vita', 'Inquadramento Anamnestico'])
            : ['Stato di Vigilanza e Postura', 'Esame Obiettivo / Nervi Cranici', 'Prove Funzionali al Letto (Bedside)', 'Osservazione Clinica'];
          label = defaultLabels[idx % defaultLabels.length];
          body = str.replace(/\*\*/g, '').trim();
        }
      }
      return { label, body };
    };

    const ptName = clinicalCase.patient?.name || `${getCaseDisplayCode(clinicalCase)}`;
    const ptAge = clinicalCase.patient?.age === 1 ? '8 mesi' : `${clinicalCase.patient?.age || ''} anni`;
    const ptOccupation = clinicalCase.patient?.occupation ? ` • <strong>Professione/Contesto:</strong> ${clinicalCase.patient.occupation}` : '';
    const referralVal = clinicalCase.patient?.referralSource || clinicalCase.patient?.referral || '';
    const ptReferral = referralVal ? ` • <strong>Inviante:</strong> ${referralVal}` : '';

    // Aggiorna i titoli delle card per differenziare nettamente Vista Semplificata (Studio/Guidata) e Vista Completa (Cartella Ospedaliera)
    const ptHistHeading = document.querySelector('#ptHistoryText')?.previousElementSibling;
    if (ptHistHeading && ptHistHeading.tagName === 'H3') {
      ptHistHeading.innerHTML = isSimplified
        ? '🗣️ Racconto del Paziente / Caregiver'
        : '🧑‍⚕️ Inquadramento &amp; Anamnesi Patologica Prossima (APP)';
    }
    const ptSymHeading = document.querySelector('#ptSymptomsText')?.previousElementSibling;
    if (ptSymHeading && ptSymHeading.tagName === 'H3') {
      ptSymHeading.innerHTML = isSimplified
        ? '🏠 Impatto sulla Vita Quotidiana &amp; Sintomi Percepiti'
        : '🩺 Sintomatologia Riferita';
    }
    const anamnesiHeading = document.querySelector('#anamnesiList')?.previousElementSibling;
    if (anamnesiHeading && anamnesiHeading.tagName === 'H3') {
      anamnesiHeading.innerHTML = isSimplified
        ? '🎯 Obiettivi del Colloquio &amp; Aspettative del Paziente'
        : '📋 Anamnesi Patologica Remota, Comorbidità &amp; Terapia in Atto';
    }

    const ptHistEl = document.getElementById('ptHistoryText');
    if (ptHistEl) {
      ptHistEl.innerHTML = `
        <div style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:0.5rem;padding-bottom:0.45rem;border-bottom:1px dashed var(--border-subtle);">
          👤 <strong>Paziente:</strong> ${ptName} (${ptAge}, ${clinicalCase.patient?.sex || 'N/D'})${ptOccupation}${ptReferral}
        </div>
        <div style="line-height:1.65;">${decorate(histText)}</div>
      `;
    }

    // In Vista Completa NON duplica Comorbidità e Terapia Farmacologica dentro il box Sintomatologia Riferita
    const ptSymEl = document.getElementById('ptSymptomsText');
    if (ptSymEl) {
      ptSymEl.innerHTML = `<div style="line-height:1.65;">${decorate(symText)}</div>`;
    }

    const anamnesiListEl = document.getElementById('anamnesiList');
    const seenAnamnesiBodies = new Set();
    if (anamnesiListEl) {
      let arr = (isSimplified && discursive?.anamnesi) ? [...discursive.anamnesi] : [...(clinicalCase.anamnesi || [])];
      if (!Array.isArray(arr)) arr = [arr];

      // In Vista Completa, assicura che Comorbidità e Terapia in Atto siano presenti nei box dedicati (senza duplicazioni)
      if (!isSimplified) {
        const hasComorbInArr = arr.some(x => /comorb[i]?lit/i.test(String(x)));
        if (!hasComorbInArr && Array.isArray(clinicalCase.patient?.comorbidities) && clinicalCase.patient.comorbidities.length > 0) {
          arr.push(`**Comorbidità Rilevanti:** ${clinicalCase.patient.comorbidities.join(' • ')}`);
        }
        const hasMedsInArr = arr.some(x => /terapia\s+farmacologic|farmac/i.test(String(x)));
        if (!hasMedsInArr && Array.isArray(clinicalCase.patient?.medications) && clinicalCase.patient.medications.length > 0) {
          arr.push(`**Terapia Farmacologica / Medica in Atto:** ${clinicalCase.patient.medications.join(' • ')}`);
        }
      }

      // Filtra qualsiasi elemento che duplichi Inquadramento/Storia (histText) o Sintomatologia/Impatto (symText)
      const deduplicatedAnamnesi = arr
        .map((item, idx) => parseLabeledItem(item, idx, 'anamnesi'))
        .filter(parsed => {
          const normBody = normalizeCompare(parsed.body);
          const normLabel = parsed.label.toLowerCase();
          if (!normBody) return false;
          if (normBody === normHist || normBody === normSym) return false;
          if (isSimplified && (normLabel.includes('storia riferita') || normLabel.includes('impatto sulla vita'))) return false;
          if (!isSimplified && normLabel.includes('anamnesi patologica prossima') && normHist.includes(normBody)) return false;
          if (seenAnamnesiBodies.has(normBody)) return false;
          seenAnamnesiBodies.add(normBody);
          return true;
        });

      anamnesiListEl.innerHTML = deduplicatedAnamnesi.map(parsed => `
        <div class="clinical-record-item" style="background:rgba(15,23,42,0.55);border:1px solid var(--border-subtle);border-left:3px solid ${modeBannerColor};border-radius:6px;padding:0.75rem 0.9rem;margin-bottom:0.55rem;">
          <div style="font-size:0.73rem;font-family:var(--font-mono);text-transform:uppercase;letter-spacing:0.04em;color:${modeBannerColor};font-weight:700;margin-bottom:0.25rem;">
            ${parsed.label}
          </div>
          <div class="clinical-narrative-p" style="margin:0;font-size:0.88rem;line-height:1.6;color:var(--text-primary);">
            ${decorate(parsed.body)}
          </div>
        </div>
      `).join('');
    }

    const bedsideListEl = document.getElementById('bedsideList');
    if (bedsideListEl) {
      let arr = (isSimplified && discursive?.bedside) ? [...discursive.bedside] : [...(clinicalCase.bedsideEvaluation || clinicalCase.bedside || [])];
      if (!Array.isArray(arr)) arr = [arr];

      const deduplicatedBedside = arr
        .map((item, idx) => parseLabeledItem(item, idx, 'bedside'))
        .filter(parsed => {
          const normBody = normalizeCompare(parsed.body);
          const normLabel = parsed.label.toLowerCase();
          if (!normBody) return false;
          // Evita di copiare una seconda volta gli Obiettivi/Preoccupazioni o il Contesto Inviante/Quotidiano già mostrati in Anamnesi
          if (normLabel.includes('domande chiave del colloquio')) return false;
          if (normLabel.includes('contesto inviante') || normLabel.includes('inquadramento inviante')) return false;
          if (seenAnamnesiBodies.has(normBody)) return false;
          return true;
        });

      bedsideListEl.innerHTML = deduplicatedBedside.map(parsed => `
        <div class="clinical-record-item" style="background:rgba(15,23,42,0.55);border:1px solid var(--border-subtle);border-left:3px solid ${isSimplified ? '#10b981' : '#8b5cf6'};border-radius:6px;padding:0.75rem 0.9rem;margin-bottom:0.55rem;">
          <div style="font-size:0.73rem;font-family:var(--font-mono);text-transform:uppercase;letter-spacing:0.04em;color:${isSimplified ? '#34d399' : '#c084fc'};font-weight:700;margin-bottom:0.25rem;">
            ${parsed.label}
          </div>
          <div class="clinical-narrative-p" style="margin:0;font-size:0.88rem;line-height:1.6;color:var(--text-primary);">
            ${decorate(parsed.body)}
          </div>
        </div>
      `).join('');
    }
  }

  function setPatientViewMode(mode) {
    if (mode !== 'official' && mode !== 'simplified') return;
    state.patientViewMode = mode;
    try {
      sessionStorage.setItem('logosim_patient_view_mode', mode);
    } catch (e) {}
    applyPatientViewMode();
  }

  function applyPatientViewMode() {
    const mModeSelect = document.getElementById('mobileFolderViewModeSelect');
    if (mModeSelect) mModeSelect.value = state.patientViewMode;
    document.querySelectorAll('.patient-view-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.ptview === state.patientViewMode);
    });
    if (state.currentCase) {
      updatePatientFolderContent(state.currentCase);
      const availableTags = state.currentCase.examTags || Object.keys(state.currentCase.instrumentalReports || {});
      const activeTag = state.activeInstrumentalTag && availableTags.includes(state.activeInstrumentalTag)
        ? state.activeInstrumentalTag
        : (state.selectedExamTagFilter !== 'ALL' && availableTags.includes(state.selectedExamTagFilter) ? state.selectedExamTagFilter : (state.currentCase.defaultExamTag || availableTags[0]));
      if (activeTag) {
        renderInstrumentalTagView(activeTag);
      }
    }
  }

  function formatQuestionBadge(qObj, idx, tierData, clinicalCase) {
    const rawBadge = (qObj && (qObj.argomento || qObj.badge || qObj.topic)) || '';
    const promptText = (qObj && (qObj.domanda || qObj.prompt || qObj.text)) || '';
    const qCount = (tierData && tierData.count) || 3;
    const tierKey = (tierData && tierData.tierKey) || (qCount >= 5 ? 'avanzato' : qCount === 4 ? 'intermedio' : 'base');

    let clean = '';
    if (typeof window.sanitizeAntiSpoilerTopic === 'function') {
      clean = window.sanitizeAntiSpoilerTopic(rawBadge, idx, qCount, promptText, tierKey);
    } else {
      clean = String(rawBadge).replace(/[\[\]]/g, '').trim();
      clean = clean.replace(/^(?:Domanda\s*\d+|Variante\s*\d+\/\d+)\s*[•·\-:]\s*/i, '').trim();
    }

    let diff = (tierData && (tierData.difficulty || (tierData.tierKey ? tierData.tierKey.charAt(0).toUpperCase() + tierData.tierKey.slice(1) : null)))
      || state.selectedDifficulty
      || (clinicalCase && clinicalCase.difficulty)
      || 'Base';
    diff = normalizeUnifiedDifficultyLabel(diff);

    if (!clean) {
      clean = typeof window.getLevelTopicForSlot === 'function'
        ? window.getLevelTopicForSlot(tierKey, idx, qCount)
        : 'Inquadramento clinico-funzionale';
    }
    return `${diff} • ${clean}`;
  }

  function loadCase(clinicalCase, shouldSwitchView = true, options = {}) {
    if (!clinicalCase) return;
    state.currentCase = clinicalCase;
    try {
      sessionStorage.setItem('logosim_active_case_id', clinicalCase.id);
      if (!options.keepStatsCaseId) {
        sessionStorage.removeItem('logosim_active_stats_case_id');
      }
      if (!options.keepViewMode) {
        sessionStorage.setItem('logosim_sim_view_mode', 'neutral');
      }
    } catch (e) {}

    renderCaseList();

    if (shouldSwitchView) {
      setSimulatorSubView('case');
    }
    if (!options.keepViewMode) {
      setSimulatorViewMode('neutral');
    }

    const qCount = getActiveQuestionCount(clinicalCase);
    const tagPills = (clinicalCase.examTags || [])
      .map(t => `<span class="meta-pill" style="border-color:rgba(56,189,248,0.4);color:#38bdf8;">#${t}</span>`)
      .join('');

    const metaPillsEl = document.getElementById('caseMetaPills');
    if (metaPillsEl) {
      const dispCode = getCaseDisplayCode(clinicalCase);
      metaPillsEl.innerHTML = `
        <span class="meta-pill">${dispCode}</span>
        <span class="meta-pill">${clinicalCase.subject}</span>
        <span class="meta-pill" style="border-color:rgba(125,211,252,0.4);color:#7dd3fc;">${clinicalCase.ageBadge || (clinicalCase.patient.age + ' anni • ' + clinicalCase.patient.sex)}</span>
        <span class="meta-pill diff-tag-${clinicalCase.difficulty}">${clinicalCase.difficulty}</span>
        ${tagPills}
      `;
    }

    const titleEl = document.getElementById('caseTitle');
    if (titleEl) titleEl.textContent = clinicalCase.title;

    const quickbarEl = document.getElementById('patientQuickbar');
    if (quickbarEl) {
      quickbarEl.innerHTML = `
        <span><strong>Paziente:</strong> ${clinicalCase.patient.age === 1 ? '8 mesi' : clinicalCase.patient.age + ' anni'} (${clinicalCase.patient.sex} • ${clinicalCase.ageGroup || 'Adulto'})</span>
        <span><strong>Ambito:</strong> ${clinicalCase.therapeuticCategory || clinicalCase.topic}</span>
      `;
    }

    updatePatientFolderContent(clinicalCase);

    const availableTags = clinicalCase.examTags || Object.keys(clinicalCase.instrumentalReports || {});
    const defaultTag = (state.selectedExamTagFilter !== 'ALL' && availableTags.includes(state.selectedExamTagFilter))
      ? state.selectedExamTagFilter
      : (clinicalCase.defaultExamTag || availableTags[0]);

    renderInstrumentalTagView(defaultTag);
    if (dynamicQuestionsContainer) dynamicQuestionsContainer.innerHTML = '';
    renderScalableQuestions(clinicalCase);
    feedbackSection.classList.remove('visible');
    const chatBox = document.getElementById('tutorChatMessages');
    if (chatBox) chatBox.innerHTML = '';
  }

  function renderScalableQuestions(clinicalCase) {
    if (!clinicalCase) return;
    const activeDiffs = Array.isArray(state.selectedDifficulties) ? state.selectedDifficulties : [];
    const activeUnifiedTier = normalizeUnifiedDifficultyLabel(activeDiffs.length === 1 ? activeDiffs[0] : (clinicalCase.difficulty || 'Base')).toLowerCase();
    state.questionTierMode = activeUnifiedTier;
    state.questionCountMode = activeUnifiedTier;

    const tierData = getActiveTierData(clinicalCase);
    const tierKey = tierData?.tierKey || activeUnifiedTier;
    const qCount = tierData ? tierData.count : (tierKey === 'avanzato' ? 5 : tierKey === 'intermedio' ? 4 : 3);
    const titleEl = document.getElementById('questionsSectionTitle');
    if (titleEl) {
      titleEl.textContent = '❓ Domande';
    }

    if (questionCountSelect && tierKey) {
      questionCountSelect.value = tierKey;
    }
    updateUnifiedDifficultyBadgeUI(tierData?.difficulty || state.selectedDifficulty || 'Base');

    const questionsList = ((tierData && tierData.questions) || (clinicalCase.questions || [])).slice(0, qCount);
    if (dynamicQuestionsContainer) {
      dynamicQuestionsContainer.innerHTML = '';

      const draftKey = `${clinicalCase.id}__${tierKey}`;
      const savedDrafts = getDraftAnswersMap()[draftKey] || {};

      dynamicQuestionsContainer.innerHTML = questionsList.map((qObj, idx) => {
        const qNum = idx + 1;
        const hintHtml = tierKey === 'avanzato' ? '' : buildQuestionHint(clinicalCase, qNum, tierData, qObj);
        const isGuided = tierKey !== 'avanzato' && state.caseReadMode === 'guided';
        const badgeLabel = formatQuestionBadge(qObj, idx, tierData, clinicalCase);
        const qPromptText = qObj.domanda || qObj.prompt || qObj.text || '';
        return `
          <div class="question-card" data-tier="${tierKey}" data-qnum="${qNum}">
            <div class="q-badge-row">
              <span class="q-number">${badgeLabel}</span>
            </div>
            <div class="q-prompt">${qPromptText}</div>
            ${hintHtml ? `
              <div class="question-hint-wrapper" style="${isGuided ? 'display:block;' : 'display:none;'}">
                <button type="button" class="hint-reveal-btn" data-hintbox="hintBoxQ${qNum}">
                  💡 Vuoi uno spunto di ragionamento? Clicca per scoprire l'indizio
                </button>
                <div id="hintBoxQ${qNum}" class="hint-reveal-box">
                  💡 <strong>Suggerimento Didattico:</strong> ${hintHtml}
                </div>
              </div>
            ` : ''}
            <textarea
              id="answerQ${qNum}"
              class="form-textarea"
              rows="3"
              placeholder="Scrivi qui la tua risposta (o lascia vuoto per saltare)..."
            ></textarea>
          </div>
        `;
      }).join('');

      questionsList.forEach((_, idx) => {
        const qId = `answerQ${idx + 1}`;
        const ta = document.getElementById(qId);
        if (ta) {
          if (typeof savedDrafts[qId] === 'string') {
            ta.value = savedDrafts[qId];
          }
          ta.addEventListener('input', () => {
            const map = getDraftAnswersMap();
            if (!map[draftKey]) map[draftKey] = {};
            map[draftKey][qId] = ta.value;
          });
        }
      });

      dynamicQuestionsContainer.querySelectorAll('.hint-reveal-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const box = document.getElementById(btn.dataset.hintbox);
          if (!box) return;
          const isOpen = box.classList.toggle('open');
          btn.innerHTML = isOpen
            ? '🙈 Nascondi indizio del Tutor'
            : '💡 Vuoi uno spunto di ragionamento? Clicca per scoprire l\'indizio';
        });
      });
    }
  }

  async function retryCaseWithNewQuestions(clinicalCase, tierKey) {
    if (!clinicalCase) return;
    const activeUnifiedDiff = normalizeUnifiedDifficultyLabel(tierKey || state.selectedDifficulty || state.questionTierMode || 'Base');
    const mode = activeUnifiedDiff.toLowerCase();
    setUnifiedDifficulty(activeUnifiedDiff, { skipRenderList: true });

    if (dynamicQuestionsContainer) dynamicQuestionsContainer.innerHTML = '';
    state.questionsCacheByCaseTier = {};
    state.draftAnswersByCaseTier = {};
    clearDraftAnswersForCase(clinicalCase.id);
    clearQuestionsCacheForCaseState(clinicalCase.id);
    try {
      ['base', 'intermedio', 'avanzato'].forEach(t => {
        sessionStorage.removeItem(`logosim_tier_questions_${clinicalCase.id}__${t}`);
      });
    } catch (e) {}

    // Rigenera SEMPRE un nuovo set di domande coerente con il livello di difficoltà attualmente selezionato
    let newTierData = null;
    if (window.generateVariantQuestionsForTier) {
      newTierData = window.generateVariantQuestionsForTier(clinicalCase, mode);
    }

    if (newTierData) {
      const cacheKey = `${clinicalCase.id}__${mode}`;
      getQuestionsCacheMap()[cacheKey] = newTierData;
      try {
        sessionStorage.setItem(`logosim_tier_questions_${cacheKey}`, JSON.stringify(newTierData));
      } catch (e) {}
    }

    resetFormAndFeedback({ generateNewSet: false });
    setSimulatorViewMode('neutral');
    renderScalableQuestions(clinicalCase);
    smoothScrollToTop();
  }

  async function loadFlashDefinitionsFromBackend() {
    if (Array.isArray(window.FLASH_DEFINITIONS_DICT) && window.FLASH_DEFINITIONS_DICT.length > 0) {
      return window.FLASH_DEFINITIONS_DICT;
    }
    try {
      const resp = await fetch('data/flash_definitions.json');
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const rawDefs = await resp.json();
      const sanitizeFn = typeof window.sanitizeUiTriageText === 'function'
        ? window.sanitizeUiTriageText
        : (s => String(s || ''));
      const entries = Array.isArray(rawDefs)
        ? rawDefs.map(item => ({
            ...item,
            label: sanitizeFn(item.label || ''),
            def: sanitizeFn(item.def || '')
          }))
        : [];
      window.FLASH_DEFINITIONS_DICT = entries;
      return entries;
    } catch (err) {
      console.error('Errore caricamento data/flash_definitions.json via fetch (fallback a []):', err);
      window.FLASH_DEFINITIONS_DICT = window.FLASH_DEFINITIONS_DICT || [];
      return window.FLASH_DEFINITIONS_DICT;
    }
  }

  function openKbCardFromFlashTooltip(kbRefId) {
    if (!kbRefId) return;
    const tooltip = document.getElementById('globalFlashDefTooltip');
    if (tooltip) {
      tooltip.style.display = 'none';
    }
    switchMainView('repository');
    setRepositorySubTab('kb');
    selectKbCard(kbRefId, {
      scrollTreeToActive: true,
      openMobileReader: true
    });
  }
  window.openKbCardFromFlashTooltip = openKbCardFromFlashTooltip;

  function ensureGlobalFlashDefTooltip() {
    let tooltip = document.getElementById('globalFlashDefTooltip');
    if (!tooltip) {
      tooltip = document.createElement('div');
      tooltip.id = 'globalFlashDefTooltip';
      document.body.appendChild(tooltip);

      let hideTimer = null;
      const clearHideTimer = () => {
        if (hideTimer) {
          clearTimeout(hideTimer);
          hideTimer = null;
        }
      };
      const scheduleHideTooltip = () => {
        clearHideTimer();
        hideTimer = setTimeout(() => {
          tooltip.style.display = 'none';
        }, 220);
      };

      const positionTooltipNearRect = (rect) => {
        if (!rect) return;
        const tooltipWidth = 305;
        let left = rect.left;
        let top = rect.bottom + 6;
        if (left + tooltipWidth > window.innerWidth - 12) {
          left = Math.max(10, window.innerWidth - tooltipWidth - 12);
        }
        if (top + 170 > window.innerHeight) {
          top = Math.max(10, rect.top - 160);
        }
        tooltip.style.left = `${Math.round(left)}px`;
        tooltip.style.top = `${Math.round(top)}px`;
      };

      const renderTooltipContent = (termEl) => {
        const label = termEl.getAttribute('data-flashtitle') || '';
        const def = termEl.getAttribute('data-flashdef') || '';
        const kbRef = termEl.getAttribute('data-flashkb') || '';
        const kbMap = window.KNOWLEDGE_BASE_MAP instanceof Map ? window.KNOWLEDGE_BASE_MAP : null;
        const hasValidKb = Boolean(kbRef && (!kbMap || kbMap.size === 0 || kbMap.has(kbRef)));

        tooltip.innerHTML = `
          <div class="flash-def-popover-header">
            <span>⚡ Definizione Lampo</span>
          </div>
          <strong style="color:#f8fafc;display:block;margin-bottom:3px;">${label}</strong>
          <span style="display:block;">${def}</span>
          ${hasValidKb ? `
            <div class="flash-def-kb-footer">
              <button type="button" class="flash-def-kb-link" data-kbref="${escapeHtmlText(kbRef)}">
                <span>📚 Approfondisci in Teoria</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          ` : ''}
        `;
      };

      tooltip.addEventListener('mouseenter', () => {
        clearHideTimer();
      });

      tooltip.addEventListener('mouseleave', () => {
        scheduleHideTooltip();
      });

      tooltip.addEventListener('click', (e) => {
        const kbBtn = e.target.closest('.flash-def-kb-link');
        if (kbBtn) {
          e.preventDefault();
          e.stopPropagation();
          clearHideTimer();
          const refId = kbBtn.getAttribute('data-kbref');
          openKbCardFromFlashTooltip(refId);
        }
      });

      document.addEventListener('mouseover', (e) => {
        const termEl = e.target.closest('.flash-def-term');
        if (!termEl) return;
        clearHideTimer();
        renderTooltipContent(termEl);
        tooltip.style.display = 'block';
        positionTooltipNearRect(termEl.getBoundingClientRect());
      });

      document.addEventListener('mouseout', (e) => {
        const termEl = e.target.closest('.flash-def-term');
        if (termEl && !termEl.contains(e.relatedTarget)) {
          if (e.relatedTarget && tooltip.contains(e.relatedTarget)) {
            return;
          }
          scheduleHideTooltip();
        }
      });

      document.addEventListener('click', (e) => {
        if (tooltip.contains(e.target)) {
          return;
        }
        const termEl = e.target.closest('.flash-def-term');
        if (termEl) {
          clearHideTimer();
          renderTooltipContent(termEl);
          tooltip.style.display = 'block';
          positionTooltipNearRect(termEl.getBoundingClientRect());
        } else {
          clearHideTimer();
          tooltip.style.display = 'none';
        }
      });
    }
    return tooltip;
  }

  function decorateWithFlashDefinitions(htmlText, clinicalCase) {
    if (!htmlText) return htmlText;
    ensureGlobalFlashDefTooltip();

    const loadedDict = Array.isArray(window.FLASH_DEFINITIONS_DICT) ? window.FLASH_DEFINITIONS_DICT : [];
    const allTerms = [...loadedDict];

    // Le definizioni specifiche associate direttamente al caso clinico sono sempre attive e pertinenti
    if (clinicalCase && Array.isArray(clinicalCase.unlockedDefinitions)) {
      clinicalCase.unlockedDefinitions.forEach(d => {
        const cleanTerm = d.term.split('(')[0].trim();
        if (cleanTerm.length >= 3 && !allTerms.some(t => t.match.toLowerCase() === cleanTerm.toLowerCase())) {
          allTerms.push({
            match: cleanTerm,
            label: d.term,
            def: d.definition,
            kb_ref: d.kb_ref || ''
          });
        }
      });
    }

    // Ordina per lunghezza decrescente per dare priorità a frasi composte rispetto a singole parole
    allTerms.sort((a, b) => b.match.length - a.match.length);

    let out = htmlText;
    const replacements = [];
    const usedMatches = new Set();

    allTerms.forEach(item => {
      const key = item.match.toLowerCase();
      if (usedMatches.has(key)) return;

      const escaped = item.match.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const isAcronym = /^[A-Z0-9\s\-/]{2,5}$/.test(item.match) && !/\s[a-z]/.test(item.match);
      const flags = isAcronym ? '' : 'i';

      const regex = new RegExp(`(?<![A-Za-z0-9\\u00C0-\\u017F])(${escaped})(?![A-Za-z0-9\\u00C0-\\u017F])(?![^<]*>)`, flags);

      if (regex.test(out)) {
        usedMatches.add(key);
        const tokenIndex = replacements.length;
        const token = `@@FLASH_DEF_TOKEN_${tokenIndex}@@`;
        out = out.replace(regex, (matchedStr) => {
          const safeTitle = String(item.label || '').replace(/"/g, '&quot;');
          const safeDef = String(item.def || '').replace(/"/g, '&quot;');
          const safeKb = String(item.kb_ref || '').replace(/"/g, '&quot;');
          const kbAttr = safeKb ? ` data-flashkb="${safeKb}"` : '';
          replacements.push({
            token,
            html: `<span class="flash-def-term" data-flashtitle="${safeTitle}" data-flashdef="${safeDef}"${kbAttr}>${matchedStr}</span>`
          });
          return token;
        });
      }
    });

    replacements.forEach(r => {
      out = out.replace(r.token, r.html);
    });

    return out;
  }

  function buildQuestionHint(clinicalCase, qNum, tierData, qObj = null) {
    const tData = tierData || getActiveTierData(clinicalCase);
    const diff = (tData ? tData.difficulty : clinicalCase?.difficulty) || 'Base';

    // Se l'oggetto domanda contiene già il campo "suggerimento" (o "hint") dal JSON strutturato, usalo direttamente
    const customHint = qObj && (qObj.suggerimento || qObj.hint);
    if (customHint && String(customHint).trim().length > 0) {
      return String(customHint).trim();
    }

    if (typeof window.buildCalibratedHintFallback === 'function') {
      return window.buildCalibratedHintFallback(clinicalCase, qNum - 1, diff);
    }

    const exams = (clinicalCase?.examTags || Object.keys(clinicalCase?.instrumentalReports || {})).join(' / ') || 'referto strumentale';

    if (diff === 'Base') {
      if (qNum === 1) {
        return `Ripassa il concetto anatomico e fisiologico di base relativo alle strutture e ai nervi cranici che governano il distretto descritto in anamnesi.`;
      }
      if (qNum === 2) {
        return `Ripassa la definizione teorica dei parametri principali misurati nell'esame (${exams}) e i relativi valori di riferimento fisiologici.`;
      }
      return `Rifletti sui criteri teorici di base che definiscono la competenza professionale logopedica e le misure generali di messa in sicurezza del paziente.`;
    }

    if (diff === 'Intermedio') {
      if (qNum === 1) {
        return `Confronta il sintomo principale riferito in anamnesi con il rilievo oggettivo emerso durante la valutazione funzionale al <em>bedside</em>.`;
      }
      if (qNum === 2) {
        return `Confronta il sintomo clinico riportato in anamnesi con il risultato quantitativo emerso nel referto di ${exams}.`;
      }
      if (qNum === 3) {
        return `Confronta l'entità delle alterazioni nel referto (${exams}) con i segni clinici del paziente per stabilire il triage e la condotta immediata.`;
      }
      return `Confronta il deficit biomeccanico documentato negli esami (${exams}) con il bersaglio funzionale specifico delle diverse opzioni di intervento.`;
    }

    // Livello Avanzato: dubbio metodologico o esclusione di una patologia simile per stimolare il ragionamento deduttivo (mai diretto)
    if (qNum === 1) {
      return `Quale dettaglio semeiologico della cartella ti permette di escludere una patologia mimetica o una lesione a carico di un livello anatomico adiacente?`;
    }
    if (qNum === 2) {
      return `Osservando i tracciati di ${exams}, quale possibile dissociazione o diagnosi alternativa devi escludere prima di confermare l'ipotesi principale?`;
    }
    if (qNum === 3) {
      return `Chiediti quale rischio metodologico o clinico comporterebbe un trattamento diretto senza aver prima escluso eventuali condizioni prioritarie sottostanti.`;
    }
    if (qNum === 4) {
      return `Quale meccanismo fisiopatologico renderebbe inefficace o controproducente una tecnica usata in patologie simili? Ragiona per esclusione deduttiva.`;
    }
    return `Quale indicatore oggettivo a distanza ti segnalerebbe la necessità di rivedere l'ipotesi iniziale o rimodulare la pianificazione terapeutica?`;
  }
  function cleanInstrumentalReportBody(rawText) {
    if (!rawText) return { cleanText: '', extractedNormRef: '' };
    let text = String(rawText).trim();
    let extractedNormRef = '';

    // Rimuove eventuale prefisso "**In sintesi semplice (...):**"
    text = text.replace(/^\s*(?:\*\*|<strong>)?\s*In\s+sintesi\s+semplice\s*(?:\([^)]*\))?\s*:?\s*(?:\*\*|<\/strong>)?\s*:?\s*/i, '');

    // Estrae e rimuove eventuale blocco in coda "— **Valori Normativi di Riferimento:** *...*."
    const normTailMatch = text.match(/\s*[—–\-]\s*(?:\*\*|<strong>)?\s*Valori\s+Normativi\s+di\s+Riferimento\s*:?\s*(?:\*\*|<\/strong>)?\s*:?\s*(?:\*|<em>)?([^*\n<]+)(?:\*|<\/em>)?\.?\s*$/i);
    if (normTailMatch && normTailMatch[1]) {
      extractedNormRef = normTailMatch[1].replace(/\.$/, '').trim();
      text = text.slice(0, normTailMatch.index).trim();
    }

    // Estrae e rimuove eventuale frase fissa "Confronta il tracciato grafico interattivo qui sotto con il range di normalità (...)."
    const compareTailMatch = text.match(/\s*Confronta\s+il\s+tracciato\s+grafico\s+interattivo\s+qui\s+sotto\s+con\s+il\s+range\s+di\s+normalit[àa]\s*\(\s*(?:\*|<em>)?([^)*\n<]+)(?:\*|<\/em>)?\s*\)\.?\s*$/i);
    if (compareTailMatch) {
      if (!extractedNormRef && compareTailMatch[1] && !/standard\s+clinico/i.test(compareTailMatch[1])) {
        extractedNormRef = compareTailMatch[1].replace(/\.$/, '').trim();
      }
      text = text.slice(0, compareTailMatch.index).trim();
    } else {
      text = text.replace(/\s*Confronta\s+il\s+tracciato\s+grafico\s+interattivo\s+qui\s+sotto[^.]*\.\s*$/i, '').trim();
    }

    // Rimuove eventuali spoiler diagnostici espliciti residui nel testo del referto
    text = text
      .replace(/,\s*(?:quadro\s+)?(?:patognomonico|compatibile\s+con)\s+di?\s+\*\*?Acalasia[^.]*\*\*?/gi, '')
      .replace(/,\s*patognomonico\s+di\s+Acalasia/gi, '')
      .replace(/\s*\(\*\*?Laringomalacia\s+moderata\*\*?\)/gi, '')
      .trim();

    return { cleanText: text, extractedNormRef };
  }

  function getDefaultNormativeReferenceForTag(tagKey, viz = {}) {
    const t = String(tagKey || '').toLowerCase();
    if (t.includes('audiometr')) return 'Soglia normoacusica ≤ 20 dB HL (125–8000 Hz); Gap aereo-osseo ≤ 10 dB; Intelligibilità vocale 100%';
    if (t.includes('impedenz')) return 'Timpanogramma Tipo A (picco tra -50 e +50 daPa, compliance 0.3–1.6 ml); Riflessi stapediali presenti a 70–90 dB HL';
    if (t.includes('abr')) return 'Onda V @ 80 dB nHL < 5.8 ms; Intervallo interpicco I–V ≤ 4.2 ms (differenza interaurale IT5 < 0.2–0.3 ms)';
    if (t.includes('oae')) return 'Rapporto Segnale/Rumore (SNR) > 6 dB e Riproducibilità > 70% sulle bande esplorate; THI < 16/100';
    if (t.includes('manometr') || t.includes('hrm')) return 'Chiusura velofaringea > 120 mmHg; Propulsione base lingua > 100 mmHg; Picco ipofaringeo > 90 mmHg; Pressione residua UES (IRP) < 12 mmHg (LES IRP < 15 mmHg)';
    if (t.includes('fees') || t.includes('vfs')) return 'Penetration-Aspiration Scale (PAS): Grado 1 (assenza di ingresso nelle vie aeree); Yale Pharyngeal Residue Scale: Grado 1 (assenza di ristagno in vallecole e seni piriformi)';
    if (t.includes('stroboscop')) return 'Corde vocali normomobili e simmetriche; chiusura glottica completa; onda mucosa regolare e simmetrica per ampiezza e fase';
    if (t.includes('acustic') || t.includes('voce')) return 'Jitter < 1.04%; Shimmer < 3.81%; Harmonics-to-Noise Ratio (HNR) > 20 dB; TMF > 15 s';
    if (t.includes('egg')) return 'Quoziente di Contatto Glottico (CQ) fisiologico: 45% – 55% con periodicità ciclica conservata';
    if (t.includes('nasometr')) return 'Nasalance su frasi puramente orali < 15% (assenza di fuga aerea nasale); su frasi nasali ~55–65%';
    if (t.includes('semg')) return 'Latenza di innesco sopraioideo < 1.0 s; attivazione bilaterale simmetrica con picco contrattile > 100 µV';
    if (t.includes('ph')) return 'Indice di DeMeester < 14.7; assenza di stasi alimentare intra-esofagea prolungata; PIF inspiratorio > 80% del predetto';
    return 'Parametri morfologici e funzionali entro i limiti fisiologici standardizzati per età';
  }

  function formatTextualExamReport(tagKey, reportObj, displayReportText = null, isSimplified = false) {
    const viz = reportObj?.vizData || {};
    const c = state.currentCase;
    const allTags = c ? (c.examTags || Object.keys(c.instrumentalReports || {})) : [tagKey];

    const rawSourceText = displayReportText || reportObj.reportText || '';
    const { cleanText, extractedNormRef } = cleanInstrumentalReportBody(rawSourceText);
    const normativeRefText = (
      reportObj.normativeReference ||
      viz.normativeReference ||
      extractedNormRef ||
      getDefaultNormativeReferenceForTag(tagKey, viz)
    ).trim();

    const graphicalChartHtml = reportObj.graphicalData
      ? window.DiagnosticVisualizers.renderFromGraphicalData(reportObj.graphicalData, reportObj, { tagKey, isSimplified })
      : (window.DiagnosticVisualizers ? window.DiagnosticVisualizers.renderByTag(tagKey, viz, reportObj, { tagKey, isSimplified }) : '');

    const fmtMd = (str) => {
      const cleaned = typeof stripEnglishParentheticalSubtitles === 'function' ? stripEnglishParentheticalSubtitles(str) : String(str || '');
      const base = window.ClinicalEvaluator?.formatMarkdown
        ? window.ClinicalEvaluator.formatMarkdown(cleaned)
        : cleaned.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
      return String(base).replace(/\*\*/g, '');
    };

    // In Vista Semplificata (Modalità Studio) attiva i tooltip Definizioni Lampo; in Vista Completa (Modalità Esame) testo clinico secco senza tooltip
    const formattedReportHtml = isSimplified
      ? decorateWithFlashDefinitions(fmtMd(cleanText), c)
      : fmtMd(cleanText);

    const formattedNormRefHtml = isSimplified
      ? decorateWithFlashDefinitions(fmtMd(normativeRefText), c)
      : fmtMd(normativeRefText);

    // Evita di mostrare il riquadro inferiore "Valori di Riferimento Normativi" quando per l'esame è già presente la tabella "Prospetto Quantitativo" con la colonna dei range di riferimento
    const hasStructuredParamsTable = Boolean(graphicalChartHtml && graphicalChartHtml.includes('clinical-params-table'));

    const referenceBlockHtml = normativeRefText
      ? (isSimplified
          ? (hasStructuredParamsTable
              ? ''
              : `
                <div class="exam-normative-ref-box" style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.32);border-left:3.5px solid #10b981;border-radius:6px;padding:0.75rem 0.95rem;">
                  <strong style="color:#34d399;display:block;margin-bottom:0.25rem;font-size:0.78rem;text-transform:uppercase;letter-spacing:0.04em;font-family:var(--font-mono);">
                    📏 Valori di Riferimento Normativi
                  </strong>
                  <div style="font-size:0.84rem;color:var(--text-primary);line-height:1.55;">
                    ${formattedNormRefHtml}
                  </div>
                </div>
              `)
          : `
            <div class="exam-normative-ref-collapsible" style="margin-top:0.15rem;">
              <button type="button" class="btn btn-secondary btn-sm btn-toggle-normative-ref" aria-expanded="false" style="font-size:0.76rem;padding:0.3rem 0.7rem;color:var(--text-secondary);border-color:var(--border-subtle);background:rgba(15,23,42,0.5);">
                📏 Mostra valori di riferimento
              </button>
              ${hasStructuredParamsTable ? '' : `
                <div class="normative-ref-drawer" style="display:none;margin-top:0.5rem;background:rgba(15,23,42,0.65);border:1px solid var(--border-subtle);border-left:3px solid #38bdf8;border-radius:6px;padding:0.7rem 0.9rem;">
                  <strong style="color:#38bdf8;display:block;margin-bottom:0.22rem;font-size:0.75rem;text-transform:uppercase;letter-spacing:0.04em;font-family:var(--font-mono);">
                    Valori di Riferimento Normativi
                  </strong>
                  <div style="font-size:0.83rem;color:var(--text-secondary);line-height:1.55;">
                    ${formattedNormRefHtml}
                  </div>
                </div>
              `}
            </div>
          `)
      : '';

    return `
      <div class="textual-exam-container" style="padding:1.15rem;height:100%;overflow-y:auto;display:flex;flex-direction:column;gap:0.9rem;background:var(--bg-input);border-radius:var(--radius-sm);">
        <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border-subtle);padding-bottom:0.55rem;flex-wrap:wrap;gap:0.4rem;">
          <div style="display:flex;align-items:center;gap:0.45rem;">
            <span style="font-size:1.1rem;">📊</span>
            <strong style="color:var(--text-primary);font-size:0.95rem;">${reportObj.title || ('Referto ' + tagKey)}</strong>
          </div>
          <span style="font-size:0.72rem;background:rgba(56,189,248,0.12);color:#38bdf8;border:1px solid rgba(56,189,248,0.3);padding:0.2rem 0.55rem;border-radius:4px;font-family:var(--font-mono);">
            Esame ${allTags.indexOf(tagKey) + 1} di ${allTags.length} • #${tagKey}
          </span>
        </div>

        <!-- Blocco A: Area di Visualizzazione Strumentale (Data-Driven Stage) -->
        ${graphicalChartHtml ? `
          <div class="graphical-visualizer-box" data-exam-tag="${tagKey}">
            ${graphicalChartHtml}
          </div>
        ` : ''}

        <!-- Blocco B: Referto Strumentale Unificato per l'Esame Selezionato -->
        <div class="single-exam-report-box" style="font-size:0.87rem;color:var(--text-primary);background:rgba(255,255,255,0.03);border:1px solid var(--border-subtle);border-left:3.5px solid ${isSimplified ? '#10b981' : '#38bdf8'};border-radius:6px;padding:0.9rem 1rem;line-height:1.65;">
          <strong style="color:${isSimplified ? '#34d399' : '#38bdf8'};display:block;margin-bottom:0.35rem;font-size:0.78rem;text-transform:uppercase;letter-spacing:0.04em;font-family:var(--font-mono);">
            ${isSimplified ? '📋 Referto Strumentale (Modalità Studio)' : '📄 Referto Strumentale Ufficiale'}
          </strong>
          <div>${formattedReportHtml}</div>
        </div>

        ${referenceBlockHtml}
      </div>
    `;
  }

  function renderInstrumentalTagView(tagKey) {
    const c = state.currentCase;
    if (!c) return;
    state.activeInstrumentalTag = tagKey;

    const availableTags = c.examTags || Object.keys(c.instrumentalReports || {});
    const switcher = document.getElementById('caseExamTagSwitcher');
    if (switcher) {
      switcher.innerHTML = availableTags.map((tag, idx) => `
        <button
          type="button"
          class="btn ${tag === tagKey ? 'btn-primary' : 'btn-secondary'} btn-sm"
          data-examtag="${tag}"
        >
          📊 Esame ${idx + 1}: #${tag}
        </button>
      `).join('');

      switcher.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          renderInstrumentalTagView(btn.dataset.examtag);
          triggerViewTransition(document.querySelector('#pane-strumentale .visualizer-container'), 'pane-entering');
        });
      });
    }

    const reportObj = (c.instrumentalReports && c.instrumentalReports[tagKey]) || Object.values(c.instrumentalReports || {})[0] || {
      title: `Referto ${tagKey}`,
      reportText: 'Referto disponibile.',
      vizData: {}
    };

    const isSimplified = state.patientViewMode === 'simplified';
    const discursive = (window.DISCURSIVE_CASES_DATA && window.DISCURSIVE_CASES_DATA[c.id]) || c.simplified;
    const repText = (isSimplified && discursive?.instrumentalReports && discursive.instrumentalReports[tagKey])
      ? discursive.instrumentalReports[tagKey]
      : reportObj.reportText;

    // Nasconde e svuota l'elenco testuale multi-esame ridondante sopra al grafico
    const topReportListEl = document.getElementById('instrumentalReportText');
    if (topReportListEl) {
      topReportListEl.innerHTML = '';
      topReportListEl.style.display = 'none';
    }

    const visTitleEl = document.getElementById('visualizerExamTitle');
    if (visTitleEl) visTitleEl.textContent = (reportObj.title || `Referto ${tagKey}`).toUpperCase();
    const visBadgeEl = document.getElementById('visualizerExamBadge');
    if (visBadgeEl) visBadgeEl.textContent = isSimplified ? `Modalità Studio • #${tagKey}` : `Modalità Esame • #${tagKey}`;

    const stageEl = document.getElementById('svgVisualizerStage');
    if (stageEl) {
      stageEl.innerHTML = formatTextualExamReport(tagKey, reportObj, repText, isSimplified);
      const toggleRefBtn = stageEl.querySelector('.btn-toggle-normative-ref');
      const refDrawer = stageEl.querySelector('.normative-ref-drawer');
      if (toggleRefBtn) {
        toggleRefBtn.addEventListener('click', () => {
          const isExpanded = toggleRefBtn.getAttribute('aria-expanded') === 'true';
          const shouldShow = !isExpanded;
          if (refDrawer) {
            refDrawer.style.display = shouldShow ? 'block' : 'none';
          }
          stageEl.querySelectorAll('.col-normative-ref').forEach(cell => {
            cell.style.display = shouldShow ? 'table-cell' : 'none';
          });
          stageEl.querySelectorAll('.chart-normative-overlay').forEach(overlay => {
            overlay.style.display = shouldShow ? 'block' : 'none';
          });
          toggleRefBtn.setAttribute('aria-expanded', shouldShow ? 'true' : 'false');
          toggleRefBtn.innerHTML = shouldShow
            ? '🙈 Nascondi valori di riferimento'
            : '📏 Mostra valori di riferimento';
        });
      }
    }
  }

  function resetFormAndFeedback(options = {}) {
    setSimulatorViewMode('neutral');
    if (state.currentCase) {
      const mode = normalizeUnifiedDifficultyLabel(state.selectedDifficulty || state.questionTierMode || 'Base').toLowerCase();
      clearDraftAnswersForCase(state.currentCase.id, mode);
      if (options && options.generateNewSet && window.generateVariantQuestionsForTier) {
        const generated = window.generateVariantQuestionsForTier(state.currentCase, mode);
        if (generated) {
          getQuestionsCacheMap()[`${state.currentCase.id}__${mode}`] = generated;
        }
      }
      renderScalableQuestions(state.currentCase);
    }
    const speechRadio = document.querySelector('input[name="competenceChoice"][value="speech_therapy"]');
    const medicalRadio = document.querySelector('input[name="competenceChoice"][value="medical_only"]');
    if (medicalRadio) medicalRadio.checked = false;
    if (speechRadio) {
      speechRadio.checked = true;
      labelChoiceSpeech?.classList.add('active', 'selected-rehab');
      labelChoiceMedical?.classList.remove('active', 'selected-medical');
    }
    feedbackSection.classList.remove('visible');
    document.getElementById('tutorChatMessages').innerHTML = '';
  }

  function fillDemoAnswers(clinicalCase, profileType) {
    const tierData = getActiveTierData(clinicalCase);
    const qCount = tierData ? tierData.count : getActiveQuestionCount(clinicalCase);
    const sol = (tierData && tierData.rubric && tierData.rubric.tutorSolution) || clinicalCase.rubric.tutorSolution || {};

    if (profileType === 'expert') {
      const targetVal = clinicalCase.isTrap ? 'medical_only' : 'speech_therapy';
      const radio = document.querySelector(`input[name="competenceChoice"][value="${targetVal}"]`);
      if (radio) {
        radio.checked = true;
        radio.dispatchEvent(new Event('change'));
      }
      for (let i = 1; i <= qCount; i++) {
        const el = document.getElementById(`answerQ${i}`);
        if (el) el.value = (sol[`q${i}`] || '').replace(/\*\*/g, '');
      }
      return;
    }

    if (profileType === 'colloquial') {
      const targetVal = clinicalCase.isTrap ? 'medical_only' : 'speech_therapy';
      const radio = document.querySelector(`input[name="competenceChoice"][value="${targetVal}"]`);
      if (radio) {
        radio.checked = true;
        radio.dispatchEvent(new Event('change'));
      }
      const colloqBySubj = {
        'Deglutologia': [
          "Il problema dipende dal vago / nucleo ambiguo o dall'innesco lento: la valvola sopra l'esofago non si apre bene o il liquido cade prima di ingoiare.",
          "Dagli esami si vede che il cibo rimane fermo in gola nelle sacche laterali e va di traverso entrando nelle vie respiratorie (PAS alto).",
          "Mantengo il sondino o addenso i liquidi, faccio girare la testa a sinistra oppure abbassare il mento verso il petto.",
          "Gli insegno a tenere su il pomo d'Adamo per qualche secondo quando manda giù e ad alzare la testa da sdraiato guardando le dita dei piedi.",
          "Controllo con la FEES se migliora e se non risponde si valuta con il medico il botulino o la dilatazione."
        ],
        'Audiologia': [
          "Il paziente ha un danno alla coclea sugli acuti oppure al nervo acustico (VIII), e i suoni forti danno fastidio e rimbombano.",
          "All'audiometria c'è una perdita sulle alte frequenze, il riflesso parte troppo presto (Metz) oppure più alzo il volume meno capisce le parole.",
          "Se è cocleare facciamo regolare la protesi dall'audioprotesista; se è un caso sospetto sul nervo lo mando subito dal medico per una risonanza.",
          "Facciamo un allenamento uditivo percettivo con coppie minime di consonanti e ascolto nel rumore.",
          "Valuto i miglioramenti con i test vocali in campo libero nel rumore."
        ],
        'Otorinolaringoiatria': [
          "C'è un danno al nervo ricorrente dopo la tiroidectomia oppure un trauma da sforzo vocale a metà corda vocale (spazio di Reinke).",
          "Alla stroboscopia la corda è ferma a sinistra con fessura che fa passare aria, oppure non vibra se c'è una lesione profonda.",
          "Se è benigno o paralisi monolaterale faccio fare igiene vocale, girare la testa a sinistra e fare le bolle nell'acqua col tubicino.",
          "Uso esercizi col tubicino nell'acqua e trilli per creare un cuscinetto d'aria e non far sbattere forte le corde.",
          "Se non recupera dopo mesi si valuta con l'ORL l'infiltrazione sulla corda vocale."
        ],
        'Diagnostica per Immagini': [
          "La base della lingua (ipoglosso XII) o i costrittori faringei spingono poco e il cibo resta incollato in gola nelle vallecole o nei seni piriformi.",
          "Con la VFS si vede il momento in cui ingoia (che nella FEES è coperto dal white-out) e la manometria mostra pressioni basse (52 o 38 mmHg).",
          "Gli faccio ingoiare spingendo forte con la lingua sul palato e alternando bocconi solidi e liquidi.",
          "A secco gli faccio tenere la punta della lingua tra i denti quando deglutisce la saliva, evitando di affaticarlo se ha una miopatia.",
          "Seguo nel tempo il paziente per evitare la fibrosi da radioterapia o le complicanze respiratorie."
        ]
      };
      const arr = colloqBySubj[clinicalCase.subject] || colloqBySubj['Deglutologia'];
      for (let i = 1; i <= qCount; i++) {
        const el = document.getElementById(`answerQ${i}`);
        if (el) el.value = arr[i - 1] || arr[0];
      }
      return;
    }

    if (profileType === 'mistake') {
      const radio = document.querySelector('input[name="competenceChoice"][value="speech_therapy"]');
      if (radio) {
        radio.checked = true;
        radio.dispatchEvent(new Event('change'));
      }
      const mistakes = [
        "Ritengo che il deficit dipenda da una lesione del XII nervo cranico (Ipoglosso) o del nervo laringeo superiore, con danno puramente cocleare.",
        "Il tracciato mostra un'alterazione moderata dei parametri strumentali con ristagno faringeo.",
        "Prendo subito in carico il paziente per 10 sedute di logopedia: propongo rotazione a destra (lato sano), manovra di Mendelsohn, Shaker intensivo ed esercizi di adduzione e spinta glottica.",
        "Imposto un rinforzo muscolare massimale ad alto carico per tutti i distretti.",
        "Ripeto la valutazione logopedica a distanza di un mese."
      ];
      for (let i = 1; i <= qCount; i++) {
        const el = document.getElementById(`answerQ${i}`);
        if (el) el.value = mistakes[i - 1] || mistakes[0];
      }
    }
  }

  let generatedCounter = 1;

  function synthesizeLocalClinicalCase({ subject, difficulty, ageGroup, therapeuticGoal, customTopic, qCount }) {
    const filteredPool = window.CLINICAL_CASES_DB.filter(c => {
      if (subject !== 'Tutte' && c.subject !== subject) return false;
      return true;
    });
    const baseTemplate = filteredPool[Math.floor(Math.random() * filteredPool.length)] || window.CLINICAL_CASES_DB[0];
    const clone = JSON.parse(JSON.stringify(baseTemplate));

    const newId = `GEN-0${generatedCounter++}`;
    clone.id = newId;
    clone.displayCode = `${getSubjectPrefixCode(clone.subject)}-0${90 + generatedCounter}`;
    if (difficulty && difficulty !== 'Tutti') {
      clone.difficulty = difficulty;
    }
    clone.defaultQuestionCount = qCount;

    const targetAgeGroup = (ageGroup && ageGroup !== 'ALL') ? ageGroup : clone.ageGroup;
    clone.ageGroup = targetAgeGroup;
    if (targetAgeGroup === 'Età Evolutiva' && clone.patient.age >= 18) {
      clone.patient.age = Math.floor(Math.random() * 9) + 4;
    } else if (targetAgeGroup === 'Adulto' && (clone.patient.age < 18 || clone.patient.age >= 65)) {
      clone.patient.age = Math.floor(Math.random() * 35) + 25;
    } else if (targetAgeGroup === 'Anziano' && clone.patient.age < 65) {
      clone.patient.age = Math.floor(Math.random() * 18) + 67;
    }
    clone.patient.sex = Math.random() > 0.5 ? 'F' : 'M';
    const ageIcon = targetAgeGroup === 'Età Evolutiva' ? '👶' : targetAgeGroup === 'Adulto' ? '🧑' : '🧓';
    clone.ageBadge = `${ageIcon} ${clone.patient.age} anni • ${clone.patient.sex} (${targetAgeGroup})`;

    if (therapeuticGoal && therapeuticGoal !== 'ALL') {
      clone.therapeuticCategory = therapeuticGoal;
    }

    if (customTopic) {
      clone.title = `${clone.title} — Focus: ${customTopic}`;
      clone.topic = customTopic;
    } else {
      clone.title = `[Caso Inedito ${newId}] ${clone.title}`;
    }
    return clone;
  }

  async function handleGenerateAICase() {
    const btn = document.getElementById('btnGenerateAICase');
    const origText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner"></span> Generazione Caso Clinico con AI Tutor...`;

    try {
      const subject = state.selectedSubject === 'Tutte' ? 'Deglutologia' : state.selectedSubject;
      const difficulty = normalizeUnifiedDifficultyLabel(state.selectedDifficulty || 'Base');
      const qCount = difficulty === 'Base' ? 3 : difficulty === 'Intermedio' ? 4 : 5;

      if (!window.AITutorClient.hasApiKey()) {
        const synthCase = synthesizeLocalClinicalCase({
          subject: state.selectedSubject,
          difficulty,
          ageGroup: state.selectedAgeGroup,
          therapeuticGoal: state.selectedTherapeuticGoal,
          customTopic: topicInput.value.trim(),
          qCount
        });
        window.CLINICAL_CASES_DB.unshift(synthCase);
        loadCase(synthCase);
        return;
      }

      const aiTopicParts = [topicInput.value.trim()];
      if (state.selectedAgeGroup !== 'ALL') {
        aiTopicParts.push(`Paziente in fascia: ${state.selectedAgeGroup}`);
      }
      if (state.selectedTherapeuticGoal !== 'ALL') {
        aiTopicParts.push(`Obiettivo terapeutico: ${state.selectedTherapeuticGoal}`);
      }

      const aiCase = await window.AITutorClient.generateClinicalCase({
        subject,
        topic: aiTopicParts.filter(Boolean).join(' • '),
        difficulty,
        questionCount: qCount,
        selectedExamTags,
        ageGroup: state.selectedAgeGroup,
        therapeuticGoal: state.selectedTherapeuticGoal
      });

      const ageVal = aiCase.patient?.age ?? (state.selectedAgeGroup === 'Età Evolutiva' ? 7 : 55);
      aiCase.ageGroup = ageVal < 18 ? 'Età Evolutiva' : ageVal < 65 ? 'Adulto' : 'Anziano';
      aiCase.ageBadge = `${aiCase.ageGroup === 'Età Evolutiva' ? '👶' : aiCase.ageGroup === 'Adulto' ? '🧑' : '🧓'} ${ageVal} anni • ${aiCase.patient?.sex || 'M'} (${aiCase.ageGroup})`;
      aiCase.therapeuticCategory = state.selectedTherapeuticGoal !== 'ALL'
        ? state.selectedTherapeuticGoal
        : (aiCase.therapeuticCategory || 'Fase Oro-Faringea & Protezione Vie Aeree');
      aiCase.therapeuticGoalShort = aiCase.topic || aiCase.therapeuticCategory;

      if (aiCase.pubmedSource) {
        state.showOfficialRawReport = true;
      }

      window.CLINICAL_CASES_DB.unshift(aiCase);
      assignDeterministicDisplayCodes(window.CLINICAL_CASES_DB);
      loadCase(aiCase);
    } catch (err) {
      alert(`Impossibile generare il caso con AI: ${err.message}`);
    } finally {
      btn.disabled = false;
      btn.innerHTML = origText;
    }
  }

  async function handleSubmitEvaluation(e) {
    e.preventDefault();
    if (!state.currentCase) return;

    const tierData = getActiveTierData(state.currentCase);
    const qCount = tierData ? tierData.count : getActiveQuestionCount(state.currentCase);
    const tierKey = tierData ? tierData.tierKey : 'base';
    const studentAnswers = {
      competenceChoice: document.querySelector('input[name="competenceChoice"]:checked')?.value || 'speech_therapy'
    };
    for (let i = 1; i <= qCount; i++) {
      const el = document.getElementById(`answerQ${i}`);
      const val = el ? el.value.trim() : '';
      studentAnswers[`q${i}`] = val;
    }
    state.lastStudentAnswers = studentAnswers;
    state.chatHistory = [];

    const btn = document.getElementById('btnSubmitEvaluation');
    const origHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner"></span> Il Tutor sta valutando le risposte...`;

    try {
      // Valutazione locale istantanea, rigorosa e deterministica (sblocca sempre il debriefing anche su "Non svolta")
      const localEval = window.ClinicalEvaluator.evaluateSubmission(state.currentCase, studentAnswers, qCount, tierKey);
      renderFeedbackUI(localEval, studentAnswers, qCount, `Livello ${tierData?.difficulty || normalizeUnifiedDifficultyLabel(state.selectedDifficulty)}`);
    } catch (err) {
      console.error('Errore durante la valutazione:', err);
      try {
        const fallbackEval = window.ClinicalEvaluator.evaluateSubmission(state.currentCase, studentAnswers, qCount, tierKey);
        renderFeedbackUI(fallbackEval, studentAnswers, qCount, 'Valutatore Clinico');
      } catch (fatalErr) {
        alert('Si è verificato un errore imprevisto nella valutazione.');
      }
    } finally {
      btn.disabled = false;
      btn.innerHTML = origHtml;
    }
  }

  function renderFeedbackUI(evalData, studentAnswers, qCount, modeLabel) {
    const clinicalCase = state.currentCase;
    if (!clinicalCase) return;
    const banner = document.getElementById('verdictBanner');
    const modeTagEl = document.getElementById('verdictEvalModeTag');
    const scoreCircleEl = document.getElementById('verdictScoreValue');

    const tierData = getActiveTierData(state.currentCase);
    const tierDiff = tierData ? tierData.difficulty : (qCount === 4 ? 'Intermedio' : qCount === 5 ? 'Avanzato' : 'Base');
    const tierKey = tierData?.tierKey || tierDiff.toLowerCase();
    const tierProfile = (window.ClinicalEvaluator && typeof window.ClinicalEvaluator.getTierProfile === 'function')
      ? window.ClinicalEvaluator.getTierProfile(tierKey)
      : { passScore: tierKey === 'base' ? 60 : tierKey === 'avanzato' ? 78 : 70, warnScore: tierKey === 'base' ? 40 : tierKey === 'avanzato' ? 58 : 50 };

    const s = Number(evalData.score ?? 0);
    const isAllUnanswered = Boolean(evalData.allUnanswered || evalData.verdictClass === 'verdict-neutral');
    const isTriageFail = evalData.verdictClass === 'verdict-fail' && s < tierProfile.warnScore;

    const scoreColor = isAllUnanswered
      ? '#94a3b8'
      : ((typeof getScoreEvaluationColor === 'function')
          ? getScoreEvaluationColor(s, tierDiff)
          : (s >= tierProfile.passScore ? '#34d399' : (s >= tierProfile.warnScore ? '#fbbf24' : '#f87171')));
    const diffColor = (typeof getDifficultyColor === 'function')
      ? getDifficultyColor(tierDiff)
      : (tierDiff === 'Intermedio' ? '#cbd5e1' : (tierDiff === 'Avanzato' ? '#fbbf24' : '#cd7f32'));

    const verdictClass = isAllUnanswered
      ? 'verdict-neutral'
      : (evalData.verdictClass || (s >= tierProfile.passScore ? 'verdict-pass' : (s >= tierProfile.warnScore && !isTriageFail ? 'verdict-warn' : 'verdict-fail')));
    const verdictBg = isAllUnanswered
      ? 'rgba(148, 163, 184, 0.12)'
      : (verdictClass === 'verdict-pass' ? 'rgba(16, 185, 129, 0.12)' : (verdictClass === 'verdict-warn' ? 'rgba(245, 158, 11, 0.12)' : 'rgba(239, 68, 68, 0.12)'));
    const verdictBorder = isAllUnanswered
      ? 'rgba(148, 163, 184, 0.45)'
      : (verdictClass === 'verdict-pass' ? 'rgba(52, 211, 153, 0.45)' : (verdictClass === 'verdict-warn' ? 'rgba(251, 191, 36, 0.45)' : 'rgba(248, 113, 113, 0.45)'));
    const scoreCircleBg = isAllUnanswered
      ? 'rgba(148, 163, 184, 0.18)'
      : (verdictClass === 'verdict-pass' ? 'rgba(16, 185, 129, 0.18)' : (verdictClass === 'verdict-warn' ? 'rgba(245, 158, 11, 0.18)' : 'rgba(239, 68, 68, 0.18)'));

    banner.className = `feedback-verdict-banner ${verdictClass}`;
    banner.style.background = verdictBg;
    banner.style.border = `1px solid ${verdictBorder}`;
    banner.style.borderLeft = `5px solid ${scoreColor}`;

    if (modeTagEl) {
      modeTagEl.style.display = 'inline-flex';
      modeTagEl.textContent = modeLabel;
      const diffBg = tierDiff === 'Intermedio' ? 'rgba(148, 163, 184, 0.18)' : (tierDiff === 'Avanzato' ? 'rgba(245, 158, 11, 0.18)' : 'rgba(205, 127, 50, 0.18)');
      const diffBorder = tierDiff === 'Intermedio' ? 'rgba(148, 163, 184, 0.45)' : (tierDiff === 'Avanzato' ? 'rgba(245, 158, 11, 0.45)' : 'rgba(205, 127, 50, 0.45)');
      modeTagEl.style.background = diffBg;
      modeTagEl.style.color = diffColor;
      modeTagEl.style.border = `1px solid ${diffBorder}`;
    }

    scoreCircleEl.textContent = `${s}/100`;
    scoreCircleEl.style.background = scoreCircleBg;
    scoreCircleEl.style.color = scoreColor;
    scoreCircleEl.style.border = `1.5px solid ${scoreColor}`;
    scoreCircleEl.style.boxShadow = `0 0 16px ${verdictBg}`;

    const fmtMd = (str) => window.ClinicalEvaluator?.formatMarkdown ? window.ClinicalEvaluator.formatMarkdown(str) : String(str || '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');

    document.getElementById('verdictTitleText').innerHTML = fmtMd(evalData.verdictTitle);
    document.getElementById('verdictTrapSummary').innerHTML = fmtMd(evalData.trapExplanation || '');

    // Scheda Valutazione Inquadramento Deontologico & Limiti di Competenza
    const compCard = document.getElementById('competenceFeedbackCard');
    if (compCard && evalData.competenceEvaluation) {
      compCard.style.display = 'block';
      const ce = evalData.competenceEvaluation;
      compCard.className = `competence-feedback-card ${ce.isCorrectChoice ? 'triage-success' : 'triage-fail'}`;
      compCard.innerHTML = `
        <div class="comp-fb-header">
          <span class="comp-fb-tag">${ce.isCorrectChoice ? '✓ INQUADRAMENTO DEONTOLOGICO CORRETTO' : '⚠️ ERRORE LIMITI DI COMPETENZA'}</span>
          <span class="comp-fb-type">${ce.isTrap ? 'ESCLUSIVA PERTINENZA MEDICA / CHIRURGICA' : 'CASO DI EFFETTIVA PERTINENZA LOGOPEDICA'}</span>
        </div>
        <h4 class="comp-fb-title">${fmtMd(ce.studentVerdictTitle)}</h4>
        <div class="comp-fb-nature">
          <strong>Natura reale del quadro clinico:</strong> ${fmtMd(ce.actualRelevanceTitle)}
        </div>
        <p class="comp-fb-desc">${fmtMd(ce.explanation)}</p>
      `;
    }

    const questionsList = (tierData && tierData.questions) || (state.currentCase.questions || []).slice(0, qCount);
    dynamicFeedbackGrid.innerHTML = questionsList.map((qObj, idx) => {
      const qNum = idx + 1;
      const qKey = `q${qNum}`;
      const qEv = evalData.evalsByQ[`q${qNum}`] || { hits: [], misses: [], critique: '', isUnanswered: false, status: 'partial', statusLabel: 'Valutata', score: 0 };
      const isUnansweredQ = Boolean(qEv.isUnanswered || qEv.status === 'unanswered');
      const qScoreNum = isUnansweredQ ? 0 : (qEv.score ?? Math.round((qEv.ratio || 0) * 100));
      const statusBadgeHtml = isUnansweredQ
        ? `<span class="q-eval-status-badge status-unanswered">Non svolta • 0 pt</span>`
        : `<span class="q-eval-status-badge status-${qEv.status || (qScoreNum >= tierProfile.passScore ? 'pass' : qScoreNum >= tierProfile.warnScore ? 'partial' : 'error')}">${qEv.statusLabel || (qScoreNum >= tierProfile.passScore ? 'Corretta' : qScoreNum >= tierProfile.warnScore ? 'Parziale' : 'Da rivedere')} • ${qScoreNum}/100</span>`;

      const conceptTagsHtml = isUnansweredQ
        ? (qEv.misses || []).map(t => `<span class="concept-tag expected-neutral">○ Concetto atteso: ${t}</span>`).join('')
        : (
            (qEv.hits || []).map(t => `<span class="concept-tag hit">✓ ${t}</span>`).join('') +
            (qEv.misses || []).map(t => `<span class="concept-tag miss">○ Da integrare: ${t}</span>`).join('')
          );

      const studentAnsText = String(studentAnswers[qKey] || '').trim();
      const promptText = qObj.domanda || qObj.prompt || qObj.text || '';

      return `
        <div class="feedback-item">
          <h4 style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
            <span>${formatQuestionBadge(qObj, idx, tierData, clinicalCase)}</span>
            ${statusBadgeHtml}
          </h4>
          <p style="font-size:0.82rem;color:var(--text-muted);margin:0.2rem 0 0.45rem 0;">${promptText}</p>
          <div class="student-answer-review-box" style="${isUnansweredQ ? 'border-color:rgba(148,163,184,0.3);background:rgba(30,41,59,0.45);' : ''}">
            <div class="student-answer-label">✍️ La tua Risposta Inviata:</div>
            <div class="student-answer-text" style="${isUnansweredQ ? 'color:#94a3b8;font-style:italic;' : ''}">${isUnansweredQ ? (studentAnsText ? `"${escapeHtmlText(studentAnsText)}" — (Non valutabile / Non svolta — 0 pt)` : '— (Risposta non svolta — 0 pt)') : `"${escapeHtmlText(studentAnsText)}"`}</div>
          </div>
          <div style="font-size:0.9rem;color:var(--text-secondary);line-height:1.65;margin-bottom:0.45rem;">
            <strong style="color:var(--text-primary);display:block;margin-bottom:0.25rem;">💡 Correzione & Analisi del Tutor:</strong>
            ${fmtMd(String(qEv.critique || '').replace(/\[Variante\s+Didattica(?:\s+Avanzata)?\]\s*/gi, ''))}
          </div>
          <div class="concept-tags">${conceptTagsHtml}</div>
        </div>
      `;
    }).join('');

    // Tasti rigenera nuove domande e prossimo caso sempre attivi anche con risposte "Non svolta"
    const bindRetryHandler = (el) => {
      if (!el) return;
      el.disabled = false;
      el.onclick = () => {
        const activeTier = normalizeUnifiedDifficultyLabel(tierDiff || clinicalCase.difficulty || state.selectedDifficulty).toLowerCase();
        retryCaseWithNewQuestions(clinicalCase, activeTier);
      };
    };
    bindRetryHandler(document.getElementById('btnRetryCaseWithNewQuestions'));
    bindRetryHandler(document.getElementById('btnBottomRetryNewQuestions'));
    const nextCaseBtn = document.getElementById('btnNextRandomCase');
    if (nextCaseBtn) nextCaseBtn.disabled = false;

    // Definizioni e Concetti Chiave sempre visibili
    const wasAlreadyInHistory = getActiveHistory().some(h => h.caseId === state.currentCase.id);
    const caseDefs = Array.isArray(state.currentCase.unlockedDefinitions) ? state.currentCase.unlockedDefinitions : [];
    const newDefsBox = document.getElementById('newDefinitionsUnlockBox');

    if (newDefsBox) {
      newDefsBox.style.display = '';
      if (caseDefs.length > 0) {
        newDefsBox.innerHTML = `
          <div style="background:rgba(14,165,233,0.08);border:1px solid rgba(56,189,248,0.38);border-left:4px solid #0ea5e9;border-radius:10px;padding:1rem 1.15rem;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.65rem;">
              <div>
                <span class="q-number" style="background:rgba(16,185,129,0.2);border-color:rgba(16,185,129,0.45);color:#34d399;">
                  📖 ${wasAlreadyInHistory ? 'Concetti Chiave & Definizioni' : 'Nuove Definizioni Incontrate'}
                </span>
              </div>
              <button type="button" class="btn btn-secondary btn-sm btn-go-to-repository" style="font-size:0.78rem;padding:0.35rem 0.75rem;border-color:rgba(56,189,248,0.45);color:#38bdf8;">
                📖 Vai alla Repository →
              </button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.75rem;">
              ${caseDefs.map(def => {
                const catColor = (typeof getRepoCategoryColor === 'function' ? getRepoCategoryColor(def.category) : (def.category === 'Manovre & Posture' ? '#06b6d4' : def.category === 'Segni Strumentali & Scale' ? '#8b5cf6' : '#e11d48'));
                return `
                  <div style="background:rgba(15,23,42,0.65);border:1px solid rgba(255,255,255,0.09);border-top:3.5px solid ${catColor};border-radius:8px;padding:0.75rem 0.9rem;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;margin-bottom:0.35rem;flex-wrap:wrap;">
                      <strong style="font-size:0.88rem;color:#f8fafc;">${def.term}</strong>
                      <span style="font-size:0.68rem;font-weight:700;padding:0.15rem 0.45rem;border-radius:4px;background:rgba(255,255,255,0.06);color:${catColor};border:1px solid ${catColor}40;">${def.category}</span>
                    </div>
                    <p style="font-size:0.82rem;color:var(--text-secondary);line-height:1.5;margin:0;">
                      ${def.definition}
                    </p>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
        newDefsBox.querySelector('.btn-go-to-repository')?.addEventListener('click', () => {
          switchMainView('repository');
        });
      } else {
        newDefsBox.innerHTML = '';
      }
    }

    // Calcolo storico e persistenza
    const isTrapCase = Boolean(state.currentCase.isTrap);
    const trapWasCaught = Boolean(evalData.competenceEvaluation ? evalData.competenceEvaluation.isCorrectChoice : evalData.trapRecognized);
    const lexTotal = (evalData.lexicalTranslations || []).length;

    const activeHistory = getActiveHistory();
    const previousCaseAttempts = (activeHistory || []).filter(h => h.caseId === state.currentCase.id);
    const attemptNumber = previousCaseAttempts.length + 1;
    const totalQuestions = qCount;
    const correctQuestions = Math.round(((evalData.score / 100) * totalQuestions) * 10) / 10;
    const nowDate = formatHistoryDate(new Date());

    const historyRecord = {
      caseId: state.currentCase.id,
      subject: state.currentCase.subject,
      difficulty: tierDiff,
      score: evalData.score,
      q1: Math.round(((evalData.evalsByQ?.q1?.ratio) ?? (evalData.score / 100)) * 100),
      q2: Math.round(((evalData.evalsByQ?.q2?.ratio) ?? (evalData.score / 100)) * 100),
      q3: Math.round(((evalData.evalsByQ?.q3?.ratio) ?? (evalData.score / 100)) * 100),
      q4: evalData.evalsByQ?.q4 ? Math.round((evalData.evalsByQ.q4.ratio ?? (evalData.score / 100)) * 100) : undefined,
      q5: evalData.evalsByQ?.q5 ? Math.round((evalData.evalsByQ.q5.ratio ?? (evalData.score / 100)) * 100) : undefined,
      lexCount: lexTotal,
      mistakes: (evalData.specificMistakes && evalData.specificMistakes.length) || 0,
      isTrap: isTrapCase,
      trapCaught: trapWasCaught,
      shortSummary: isAllUnanswered
        ? `Domande non svolte (0/100): soluzioni ufficiali e riferimenti teorici consultati.`
        : (evalData.score < tierProfile.warnScore
            ? `Valutazione insufficiente (${evalData.score}/100): risposte da approfondire sui concetti chiave.`
            : evalData.score < tierProfile.passScore
              ? `Inquadramento parziale (${evalData.score}/100): concetti fisiopatologici solo in parte individuati.`
              : `Buona prova (${evalData.score}/100): inquadramento corretto e concetti argomentati con chiarezza.`),
      coachNote: evalData.coachNote,
      studentAnswers: { ...studentAnswers },
      evalData: evalData,
      id: state.currentCase.id + '-att-' + attemptNumber + '-' + Date.now(),
      attemptNumber: attemptNumber,
      date: nowDate,
      timestamp: Date.now(),
      totalQuestions: totalQuestions,
      correctQuestions: correctQuestions,
      questionTier: tierData?.tierKey || (tierDiff.toLowerCase()),
      questions: questionsList,
      tierData: tierData
    };

    if (state.useDemoStats) {
      DEMO_HISTORY_DATA.push(historyRecord);
    } else {
      state.stats.history.push(historyRecord);
      const distinctSolved = new Set(state.stats.history.map(h => h.caseId)).size;
      state.stats.completed = distinctSolved;
      if (isTrapCase && !previousCaseAttempts.some(h => h.isTrap)) {
        state.stats.trapsSeen += 1;
      }
      if (isTrapCase && trapWasCaught) {
        state.stats.trapsCaught = state.stats.history.filter(h => h.isTrap && h.trapCaught).length;
      }
      state.stats.totalScore = state.stats.history.reduce((sum, h) => sum + h.score, 0);

      localStorage.setItem('logosim_stats', JSON.stringify(state.stats));
    }

    updateStatsUI();
    renderCaseList();
    renderRepositoryView();
    renderStatsDashboard();

    // Aggiorna le tab dei tentativi e salva l'indice dell'ultimo tentativo in sessionStorage
    const currentCaseAttempts = getActiveHistory().filter(h => h.caseId === state.currentCase.id);
    const activeAttemptIdx = Math.max(0, currentCaseAttempts.length - 1);
    try {
      sessionStorage.setItem('logosim_active_attempt_' + state.currentCase.id, activeAttemptIdx);
    } catch(e) {}
    renderCorrectionsAttemptsTabs(state.currentCase, historyRecord);

    // Saluto del tutor calibrato sulla difficoltà scelta
    let diffFeedbackNote = '';
    if (tierDiff === 'Base') {
      diffFeedbackNote = 'Hai affrontato il set di livello <strong>Base</strong> (3 quesiti fondamentali): ottimo per consolidare le basi anatomo-funzionali e il primo triage.';
    } else if (tierDiff === 'Intermedio') {
      diffFeedbackNote = 'Hai completato il livello <strong>Intermedio</strong> (4 quesiti clinici): continua ad affinare il collegamento tra valori strumentali e biomeccanica dei compensi.';
    } else {
      diffFeedbackNote = 'Hai superato la prova di livello <strong>Avanzato</strong> (5 quesiti ad alta complessità): un\'eccellente palestra per la diagnosi differenziale, il triage critico e la prognosi a lungo termine.';
    }

    let tutorGreeting = '';
    const dispCaseCode = getCaseDisplayCode(state.currentCase);
    if (isAllUnanswered) {
      tutorGreeting = `Le domande di livello <strong>${tierDiff}</strong> sul caso <em>${dispCaseCode}</em> sono state registrate come <strong>Non svolte (0/100)</strong>. Qui sopra trovi sbloccate tutte le <strong>Formulazioni Cliniche Ufficiali</strong>, i concetti chiave, gli errori da evitare e i link alla Teoria; quando vuoi, clicca su <strong>🔄 Genera Nuove Domande</strong> o passa a un altro caso.`;
    } else if (evalData.score < tierProfile.warnScore) {
      tutorGreeting = `Ho valutato il tuo tentativo a livello <strong>${tierDiff}</strong> sul caso <em>${dispCaseCode}</em> (${evalData.score}/100). ${diffFeedbackNote} Puoi consultare le correzioni dettagliate qui sopra o chiedermi chiarimenti su una specifica domanda.`;
    } else if (evalData.score < tierProfile.passScore) {
      tutorGreeting = `Ho esaminato le tue risposte di livello <strong>${tierDiff}</strong> sul caso <em>${dispCaseCode}</em> (${evalData.score}/100). Hai centrato i punti essenziali; ${diffFeedbackNote} Su quale aspetto vorresti fare un approfondimento?`;
    } else {
      tutorGreeting = `Ottima prova sul livello <strong>${tierDiff}</strong> del caso <em>${dispCaseCode}</em> (${evalData.score}/100)! ${diffFeedbackNote} Se desideri chiarire qualche dettaglio clinico, sono a tua disposizione qui sotto.`;
    }

    const chatBox = document.getElementById('tutorChatMessages');
    if (chatBox) {
      chatBox.innerHTML = `
        <div class="chat-msg tutor">
          <strong>Tutor Clinico (${tierDiff}):</strong> ${tutorGreeting}
        </div>
      `;
    }

    // Sostituisce la sezione dei dati del paziente e quella delle risposte con la sezione delle correzioni
    setSimulatorViewMode('corrections');
  }
  function buildSmartLocalTutorReply(msg, clinicalCase) {
    const lower = msg.toLowerCase();
    const sol = clinicalCase.rubric?.tutorSolution || {};
    const fmt = (s) => window.ClinicalEvaluator?.formatMarkdown ? window.ClinicalEvaluator.formatMarkdown(s || '') : (s || '');

    if (/domanda\s*1|\bq1\b|nerv|anatom|fisiopatol|causa|lesion|nucleo|vago|ipoglosso|ricorrente|facciale|coclea/i.test(lower)) {
      return `Riguardo all'<strong>inquadramento anatomo-fisiopatologico (Domanda 1)</strong> di <em>${getCaseDisplayCode(clinicalCase)}</em>: ${fmt(sol.q1)}<br/><span style="font-size:0.79rem;color:var(--text-muted);">💡 Consiglio d'esame: collega sempre il segno clinico osservato al letto del paziente con lo specifico nervo cranico o struttura anatomica coinvolta.</span>`;
    }
    if (/domanda\s*2|\bq2\b|strument|refert|fees|vfs|manometr|audiometr|impedenz|stroboscop|pas\b|irp\b|valori|tracciat/i.test(lower)) {
      return `Sul <strong>quadro strumentale (Domanda 2)</strong>: ${fmt(sol.q2)}<br/><span style="font-size:0.79rem;color:var(--text-muted);">💡 Consiglio: cita sempre il parametro quantitativo del referto (es. grado PAS, pressione in mmHg, dB HL o onda mucosa) per giustificare la tua conclusione funzionale.</span>`;
    }
    if (/domanda\s*3|\bq3\b|postur|compens|triage|trabocchett|medic|chirurg|competenz|consistenz|iddsi|sicurezz|testa|mento/i.test(lower)) {
      return `Per il <strong>Triage e il compenso immediato (Domanda 3)</strong>: ${fmt(sol.q3)}<br/>Inoltre, sul piano dei limiti di competenza: ${fmt(clinicalCase.rubric?.trapExplanation || '')}`;
    }
    if (/domanda\s*4|\bq4\b|manovr|mendelsohn|shaker|masako|sovt|eserciz|riabilit|terap|allenament|attivo/i.test(lower)) {
      return `Sulla <strong>riabilitazione attiva / diagnosi differenziale (Domanda 4)</strong>: ${fmt(sol.q4 || sol.q3)}<br/><span style="font-size:0.79rem;color:var(--text-muted);">💡 Ricorda la differenza tra compenso passivo (che modifica il transito senza chiedere fatica muscolare) ed esercizio attivo (che allena un bersaglio fisiologico specifico).</span>`;
    }
    if (/domanda\s*5|\bq5\b|follow|controll|evoluz|prognos|dopo| Rivalut/i.test(lower)) {
      return `Sul <strong>follow-up e scenario evolutivo (Domanda 5)</strong>: ${fmt(sol.q5 || sol.q4)}`;
    }
    if (/lessic|parol|formulazion|cartell|esam|scriv|termin/i.test(lower)) {
      return `Per esprimerti con <strong>linguaggio clinico da esame e cartella</strong> in questo caso, ecco i punti cardine:<br/>• <strong>Fisiopatologia:</strong> ${fmt(sol.q1)}<br/>• <strong>Gestione:</strong> ${fmt(sol.q3)}`;
    }

    // Risposta articolata generale se la domanda è aperta
    return `Sul caso <strong>${getCaseDisplayCode(clinicalCase)} (${clinicalCase.title})</strong>, tieni presenti questi 3 pilastri per rispondere al tuo dubbio:<br/>` +
      `1. <strong>Meccanismo Fisiopatologico:</strong> ${fmt(sol.q1)}<br/>` +
      `2. <strong>Evidenza Strumentale:</strong> ${fmt(sol.q2)}<br/>` +
      `3. <strong>Condotta Clinica & Triage:</strong> ${fmt(sol.q3)}`;
  }

  async function handleSendFollowUpChat() {
    const input = document.getElementById('tutorChatInput');
    const msg = input.value.trim();
    if (!msg || !state.currentCase) return;

    const chatBox = document.getElementById('tutorChatMessages');
    chatBox.innerHTML += `<div class="chat-msg student"><strong>Studente:</strong> ${msg}</div>`;
    input.value = '';
    chatBox.scrollTop = chatBox.scrollHeight;

    state.chatHistory = state.chatHistory || [];
    state.chatHistory.push({ role: 'Studente', text: msg });

    if (window.AITutorClient.hasApiKey()) {
      const loadingId = `tutorLoad_${Date.now()}`;
      chatBox.innerHTML += `<div class="chat-msg tutor" id="${loadingId}"><strong>Tutor Clinico AI:</strong> <span class="spinner"></span> <em>Sto elaborando la risposta...</em></div>`;
      chatBox.scrollTop = chatBox.scrollHeight;
      try {
        const historyStr = state.chatHistory.map(m => `${m.role}: ${m.text}`).join('\n');
        const studentAnsStr = state.lastStudentAnswers ? JSON.stringify(state.lastStudentAnswers) : 'Non ancora inviate';
        const reply = await window.AITutorClient.callLLM(
          window.OFFICIAL_TUTOR_PROMPT,
          `CASO CLINICO ATTUALE: ${state.currentCase.id} — ${state.currentCase.title} (${state.currentCase.subject}).\n` +
          `Paziente: ${state.currentCase.patient?.history} ${state.currentCase.patient?.symptoms}\n` +
          `Soluzione di riferimento del caso: ${JSON.stringify(state.currentCase.rubric?.tutorSolution)}\n` +
          `Risposte date dallo studente nel form: ${studentAnsStr}\n\n` +
          `CRONOLOGIA CHAT:\n${historyStr}\n\n` +
          `Rispondi direttamente all'ultimo messaggio dello studente ("${msg}") in modo discorsivo, incoraggiante, rigoroso sul piano anatomo-fisiologico e aperto alle alternative riabilitative biomeccanicamente valide.`
        );
        const fmtReply = window.ClinicalEvaluator?.formatMarkdown ? window.ClinicalEvaluator.formatMarkdown(reply) : reply;
        state.chatHistory.push({ role: 'Tutor Clinico', text: reply });
        const loadEl = document.getElementById(loadingId);
        if (loadEl) {
          loadEl.innerHTML = `<strong>Tutor Clinico AI:</strong> ${fmtReply}`;
        }
      } catch (err) {
        const loadEl = document.getElementById(loadingId);
        if (loadEl) {
          loadEl.innerHTML = `<strong>Tutor Clinico:</strong> Servizio AI non disponibile (${err.message}).`;
        }
      }
    } else {
      const smartReply = buildSmartLocalTutorReply(msg, state.currentCase);
      chatBox.innerHTML += `
        <div class="chat-msg tutor">
          <strong>Tutor Clinico:</strong> ${smartReply}
        </div>
      `;
    }
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function getActiveHistory() {
    return state.useDemoStats ? DEMO_HISTORY_DATA : (state.stats.history || []);
  }
  window.getActiveHistory = getActiveHistory;

  function hasCompletedTierForCase(caseId, modeOrTierKey) {
    if (!caseId) return false;
    const history = getActiveHistory();
    const caseHistory = (history || []).filter(h => h.caseId === caseId);
    if (!caseHistory || caseHistory.length === 0) return false;

    let targetTier = 'base';
    if (typeof modeOrTierKey === 'string') {
      const s = modeOrTierKey.toLowerCase();
      if (s.includes('intermed') || s === '4') targetTier = 'intermedio';
      else if (s.includes('avanzat') || s === '5') targetTier = 'avanzato';
      else targetTier = 'base';
    } else if (typeof modeOrTierKey === 'number') {
      if (modeOrTierKey === 4) targetTier = 'intermedio';
      else if (modeOrTierKey >= 5) targetTier = 'avanzato';
      else targetTier = 'base';
    }

    return caseHistory.some(h => {
      if (h.questionTier && h.questionTier.toLowerCase() === targetTier) return true;
      if (h.difficulty) {
        const d = h.difficulty.toLowerCase();
        if (d === targetTier) return true;
        if (targetTier === 'base' && d.includes('base')) return true;
        if (targetTier === 'intermedio' && d.includes('intermed')) return true;
        if (targetTier === 'avanzato' && d.includes('avanzat')) return true;
      }
      if (targetTier === 'base' && (h.totalQuestions === 3 || (!h.totalQuestions && !h.q4 && !h.q5))) return true;
      if (targetTier === 'intermedio' && (h.totalQuestions === 4 || (!h.totalQuestions && h.q4 && !h.q5))) return true;
      if (targetTier === 'avanzato' && (h.totalQuestions === 5 || (!h.totalQuestions && h.q5))) return true;
      return false;
    });
  }
  window.hasCompletedTierForCase = hasCompletedTierForCase;

  async function setDemoMode(enabled) {
    state.useDemoStats = window.DEV_MODE ? Boolean(enabled) : false;
    try {
      localStorage.setItem('logosim_demo_mode', state.useDemoStats ? '1' : '0');
    } catch (e) {}

    if (state.useDemoStats) {
      window.CLINICAL_CASES_DB = window.DEMO_CLINICAL_CASES_DB;
    } else {
      const realCases = await loadRealPubMedCasesFromBackend();
      if (realCases && realCases.length > 0) {
        window.CLINICAL_CASES_DB = realCases;
      }
    }

    if (window.CLINICAL_CASES_DB && window.CLINICAL_CASES_DB.length > 0) {
      const stillExists = state.currentCase && window.CLINICAL_CASES_DB.some(c => c.id === state.currentCase.id);
      if (!stillExists) {
        state.currentCase = null;
        renderEmptyCasePlaceholder();
        if (state.simulatorSubView === 'case') {
          setSimulatorSubView('setup', { skipScroll: true });
        }
      }
    }

    updateStatsUI();
    renderCaseList();
    updateDemoSourceUI('btnToggleDemoSetup', null, getActiveHistory().length);
    renderStatsDashboard();
    renderRepositoryView();
  }

  function updateStatsUI() {
    const history = getActiveHistory();
    const completed = new Set(history.map(h => h.caseId)).size;
    const avgScore = calculateWeightedAverage(history);
    const trapsSeen = history.filter(h => h.isTrap).length;
    const trapsCaught = history.filter(h => h.isTrap && h.trapCaught).length;
    const elCompleted = document.getElementById('statCompleted');
    const elAvgScore = document.getElementById('statAvgScore');
    const elTraps = document.getElementById('statTraps');
    if (elCompleted) elCompleted.textContent = completed;
    if (elAvgScore) elAvgScore.textContent = history.length > 0
      ? `${avgScore}/100`
      : '-';
    if (elTraps) elTraps.textContent = `${trapsCaught}/${trapsSeen}`;
  }

  function renderCorrectionsAttemptsTabs(clinicalCase, currentAttempt) {
    const tabsWrap = document.getElementById('correctionsAttemptsTabsWrap');
    if (!tabsWrap || !clinicalCase) return;

    const caseAttempts = getActiveHistory().filter(h => h.caseId === clinicalCase.id);
    if (!caseAttempts || caseAttempts.length === 0) {
      tabsWrap.style.display = 'none';
      tabsWrap.innerHTML = '';
      return;
    }

    tabsWrap.style.display = 'block';
    tabsWrap.innerHTML = `
      <div class="corrections-attempts-tabs-header">
        <span class="attempts-tabs-label">📁 Tentativi del Caso (${caseAttempts.length}):</span>
        <div class="attempts-tabs-list">
          ${caseAttempts.map((att, idx) => {
            const attNum = att.attemptNumber || (idx + 1);
            const isSelected = currentAttempt && (currentAttempt.id ? currentAttempt.id === att.id : (currentAttempt === att || (currentAttempt.attemptNumber && currentAttempt.attemptNumber === att.attemptNumber)));
            const diffClass = `diff-tag-${att.difficulty || 'Base'}`;
            return `
              <button type="button" class="attempt-tab-btn ${isSelected ? 'active' : ''}" data-attempt-idx="${idx}" title="Rivedi la correzione del tentativo ${attNum}">
                <span class="attempt-tab-num">📁 Tentativo ${attNum}${isSelected ? ' (Attuale)' : ''}</span>
                <span class="attempt-tab-diff ${diffClass}">${att.difficulty || 'Base'}</span>
                <span class="attempt-tab-score">${att.score}/100</span>
                <span class="attempt-tab-date">${att.date || ''}</span>
              </button>
            `;
          }).join('')}
          <button type="button" class="attempt-tab-btn btn-new-attempt-tab" id="btnTabNewAttempt" style="background:rgba(14,165,233,0.12);border:1px dashed #38bdf8;color:#38bdf8;font-weight:700;" title="Riesegui il caso con nuove domande mirate">
            <span>+ Nuovo Tentativo</span>
          </button>
        </div>
      </div>
    `;

    const btnNewAtt = tabsWrap.querySelector('#btnTabNewAttempt');
    if (btnNewAtt) {
      btnNewAtt.onclick = () => {
        const tierKey = normalizeUnifiedDifficultyLabel(currentAttempt?.difficulty || clinicalCase.difficulty || state.selectedDifficulty || 'Base').toLowerCase();
        retryCaseWithNewQuestions(clinicalCase, tierKey);
      };
    }

    tabsWrap.querySelectorAll('.attempt-tab-btn[data-attempt-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.attemptIdx, 10);
        const selectedAttempt = caseAttempts[idx];
        if (selectedAttempt) {
          try {
            sessionStorage.setItem('logosim_active_attempt_' + clinicalCase.id, idx);
          } catch(e) {}
          renderSolvedCaseCorrections(clinicalCase, selectedAttempt);
        }
      });
    });
  }

  window.DEMO_STUDENT_ANSWERS = {
  "DEG-01_1": {
    "q1": "Il paziente presenta una disfagia orofaringea dovuta al danno neurologico post-ictus ischemico sinistro, con ridotta propulsione linguale e ritardo nell'innesco del riflesso deglutitorio.",
    "q2": "Alla FEES si osserva ristagno nelle vallecole glosso-epiglottiche e nei seni piriformi, con una penetrazione laringea fino alle corde vocali ma senza passaggio sottoglottico (PAS 3).",
    "q3": "Consiglio addensamento dei liquidi a consistenza sciroppo/crema, deglutizioni multiple per ripulire i ristagni e postura del capo flesso in avanti (chin-tuck) durante l'atto deglutitorio.",
    "competenceChoice": "speech_therapy"
  },
  "DEG-01_2": {
    "q1": "Disfagia orofaringea neurogena post-stroke con deficit selettivo della fase faringea, ipovalidità della peristalsi faringea e ritardo di apertura dello sfintere esofageo superiore.",
    "q2": "L'esame FEES evidenzia abbattimento incompleto dell'epiglottide con ristagno vallecolare significativo; la penetrazione laringea è transitoria ed efficacemente espulsa con colpo di tosse volontario.",
    "q3": "Adattamento reologico con dieta a consistenza semisolida omogenea (IDDSI livello 4); manovra di Mendelsohn per facilitare l'apertura dello UES e capo flesso in avanti.",
    "q4": "Programma di riabilitazione neuromuscolare attiva: manovra di Masako per la parete faringea posteriore, deglutizione a sforzo e monitoraggio della saturazione.",
    "competenceChoice": "speech_therapy"
  },
  "ORL-01_1": {
    "q1": "Disfonia da sovraccarico vocale in insegnante, dovuta a sforzo e ipertono dei muscoli perilaringei con formazione di noduli cordali bilaterali al terzo medio.",
    "q2": "La videolaringostroboscopia mostra onde mucose ridotte e una tipica chiusura glottica incompleta a clessidra, con lesioni simmetriche al bordo libero delle corde vocali vere.",
    "q3": "Terapia logopedica basata su igiene vocale, idratazione ed esercizi a tratto vocale semi-occluso (SOVTE con cannuccia in acqua) per ridurre l'impatto cordale.",
    "competenceChoice": "speech_therapy"
  },
  "AUD-01_1": {
    "q1": "Ipoacusia trasmissiva bilaterale in età pediatrica causata da otite media effusiva (OME) con accumulo di liquido endotimpanico non infetto.",
    "q2": "L'esame impedenzometrico mostra un timpanogramma piatto di Tipo B bilateralmente, con compliance assente e riflessi stapediali non evocabili.",
    "q3": "Monitoraggio audiologico a 3 mesi, igiene delle alte vie aeree con lavaggi nasali e insufflazioni tubariche con Otovent, con rivalutazione ORL per eventuale drenaggio transtimpanico.",
    "competenceChoice": "speech_therapy"
  },
  "DIAG-01_1": {
    "q1": "Valutazione strumentale della sicurezza e dell'efficacia deglutitoria in paziente con sospetta aspirazione silente post-trauma cranico.",
    "q2": "La videofluoroscopia (VFS) evidenzia aspirazione tracheale massiva pre-deglutitoria con scala PAS 7, correlata al ristagno abbondante documentato in FEES (Yale grado 4).",
    "q3": "Sospensione transitoria dell'alimentazione per os, posizionamento di SNG per nutrizione enterale sicura e presa in carico logopedica per stimolazione termo-tattile e riattivazione del riflesso.",
    "competenceChoice": "speech_therapy"
  },
  "DEG-03_1": {
    "q1": "Paziente con disfagia ingravescente sia per i solidi che per i liquidi con rigurgito notturno non acido.",
    "q2": "La manometria HRM mostra assenza di peristalsi esofagea e mancato rilasciamento dello sfintere esofageo inferiore con IRP elevato.",
    "q3": "Propongo esercizi di deglutizione a sforzo e manovre posturali per favorire la discesa del bolo.",
    "competenceChoice": "speech_therapy"
  },
  "AUD-02_1": {
    "q1": "Ipoacusia trasmissiva bilaterale asimmetrica progressiva in giovane donna con anamnesi familiare positiva, riconducibile a otosclerosi stapedio-ovalare.",
    "q2": "L'audiometria tonale liminare evidenzia gap osseo-aereo con caratteristica tacca di Carhart a 2000 Hz; timpanogramma As con riflesso stapediale on-off.",
    "q3": "Informazione del paziente sulla natura della patologia, consulenza per eventuale protesizzazione acustica o rinvio all'otorinolaringoiatra per stapedotomia chirurgica.",
    "competenceChoice": "speech_therapy"
  },
  "ORL-02_1": {
    "q1": "Disfonia severa ipofonica con voce soffiata comparsa immediatamente dopo intervento di tiroidectomia totale, per lesione del nervo laringeo ricorrente sinistro.",
    "q2": "La laringoscopia evidenzia corda vocale sinistra fissa in posizione paramediana con fuga d'aria glottica e compenso disfunzionale delle false corde.",
    "q3": "Riabilitazione logopedica tempestiva con suoni occlusivi sordi, fonazione inspiratoria e spinta per stimolare l'adduzione della corda sana e il compenso sovraglottico.",
    "competenceChoice": "speech_therapy"
  },
  "ORL-02_2": {
    "q1": "Paralisi monolaterale della corda vocale sinistra in posizione paramediana post-tiroidectomia, con deficit glottico da mancata adduzione e ipoestesia del piano glottico.",
    "q2": "All'esame stroboscopico si osserva asimmetria di vibrazione, onda mucosa ridotta a sinistra e ampio gap glottico longitudinale posteriore.",
    "q3": "Terapia logopedica precoce intensiva: esercizi di pushing controllato, fonazione glissata e monitoraggio della fatica vocale per prevenire compensi scorretti con le bande ventricolari.",
    "q4": "Protocollo riabilitativo avanzato con biofeedback acustico ed elettromiografico di superficie; valutazione dei parametri VHI a 3 e 6 mesi.",
    "q5": "Se a 9-12 mesi persiste gap glottico significativo e disfonia invalidante, indicazione al consulto foniatrico/ORL per iniezione cordale (tiroplastica mediatizzante).",
    "competenceChoice": "speech_therapy"
  },
  "DEG-02_1": {
    "q1": "Sindrome di Wallenberg (infarto bulbare laterale sinistro) con disfagia orofaringea severa da mancata apertura e rilasciamento dello sfintere esofageo superiore (UES).",
    "q2": "La manometria HRM evidenzia fallimento del rilasciamento cricofaringeo con picco pressorio residuo elevato e marcato ristagno ipofaringeo nei seni piriformi.",
    "q3": "Manovra posturale di rotazione del capo verso il lato leso (sinistro) per escludere il seno piriforme paretico e favorire il passaggio del bolo sul lato destro sano.",
    "q4": "Esercizi di rinforzo e trazione laringea (manovra di Mendelsohn ed esercizio di Shaker/CTAR) per facilitare l'apertura meccanica dello UES mantenendo nutrizione via SNG.",
    "competenceChoice": "speech_therapy"
  },
  "DIAG-02_1": {
    "q1": "Disfagia orofaringea nell'anziano caratterizzata da ipocinesia e debolezza propulsiva dei muscoli costrittori faringei senza stenosi meccaniche.",
    "q2": "La manometria HRM e la VFS mostrano caduta dell'indice di contrazione faringea con abbondante residuo simmetrico nei seni piriformi dopo la deglutizione.",
    "q3": "Addensamento dei liquidi, frazionamento dei boli in piccole porzioni e deglutizioni a sforzo (effortful swallow) per ripulire i residui faringei.",
    "q4": "Programma di rinforzo propulsivo con manovra di Masako e deglutizioni sovraglottiche, evitando affaticamento muscolare eccessivo.",
    "competenceChoice": "speech_therapy"
  },
  "AUD-03_1": {
    "q1": "Paziente con ipoacusia neurosensoriale unilaterale destra progressiva con acufene continuo ad alta frequenza.",
    "q2": "L'audiometria vocale evidenzia un marcato fenomeno di Roll-Over (caduta della discriminazione alle alte intensità) e decadimento del riflesso stapediale (Reflex Decay).",
    "q3": "I reperti indicano una chiara lesione retrococleare (sospetto schwannoma vestibolare o neurinoma dell'VIII nervo cranico).",
    "q4": "La riabilitazione logopedica o audiologica è controindicata in questa fase. È indispensabile l'invio immediato al medico specialista ORL/Neuroradiologo per RM encefalo e rocche petrose con gadolinio.",
    "q5": "Counseling informativo spiegando la necessità dell'inquadramento diagnostico strumentale prioritario prima di qualsiasi supporto protesico.",
    "competenceChoice": "medical_only"
  },
  "ORL-03_1": {
    "q1": "Disfonia cronica ingravescente da oltre 7 settimane in paziente adulto con forte tabagismo, associata a otalgia riflessa omolaterale.",
    "q2": "La videolaringostroboscopia mostra lesione infiltrante cordale con totale assenza di onda mucosa (silenzio stroboscopico) e ridotta motilità dell'aritenoide.",
    "q3": "Presenza di Red Flags cliniche d'allarme che pongono il forte sospetto di neoplasia laringea maligna (carcinoma a cellule squamose).",
    "q4": "È assolutamente controindicata qualsiasi presa in carico logopedica. Invio urgente in Otorinolaringoiatria per laringoscopia a fibre ottiche con biopsia chirurgica in narcosi.",
    "q5": "Comunicazione al paziente dell'urgenza dell'approfondimento specialistico medico senza allarmismi ingiustificati ma garantendo tempestività.",
    "competenceChoice": "medical_only"
  },
  "DIAG-03_1": {
    "q1": "Quadro di stridore laringeo inspiratorio acuto e dispnea ingravescente a riposo comparsi dopo chirurgia tiroidea/cervicale recente.",
    "q2": "L'esame laringoscopico evidenzia corde vocali fisse in adduzione sulla linea mediana per paralisi bilaterale dei muscoli abduttori laringei (nervi ricorrenti bilaterali).",
    "q3": "Grave compromissione dello spazio respiratorio glottico (< 3 mm) che configura un'emergenza medica e rianimatoria con rischio imminente di asfissia.",
    "q4": "Intervento logopedico totalmente controindicato: è richiesta l'attivazione immediata del medico di guardia/ORL per intubazione protetta o tracheostomia d'urgenza.",
    "q5": "Posticipare qualsiasi valutazione funzionale fonatoria e deglutitoria a quando la via aerea sarà chirurgicamente stabilizzata.",
    "competenceChoice": "medical_only"
  },
  "DEG-04_1": {
    "q1": "Disfagia pediatrica con selettività alimentare per i cibi solidi e tosse occasionale in bambino di 6 anni con anamnesi di nascita pretermine.",
    "q2": "La valutazione strumentale (FEES e VFS) documenta incoordinazione tra contrazione faringea e apertura dello UES con transitorio ristagno piriforme.",
    "q3": "Impostazione di consistenze modificate IDDSI livello 4-5 (purè omogenei, consistenza morbida sminuzzata) con introduzione graduale di diverse texture.",
    "q4": "Terapia logopedica miofunzionale e di desensibilizzazione orale, associata a counseling per i genitori sulle corrette posture a tavola.",
    "competenceChoice": "speech_therapy"
  },
  "AUD-04_1": {
    "q1": "Ipoacusia trasmissiva bilaterale in bambina di 5 anni secondaria a otite media effusiva persistente da oltre 4 mesi, con ricaduta fonologica sui suoni continui.",
    "q2": "L'impedenzometria documenta timpanogramma piatto di Tipo B bilateralmente con assenza dei riflessi stapediali; audiometria condizionata (CPA) con gap di 30 dB.",
    "q3": "Presa in carico logopedica per stimolazione fonologica e discriminazione percettiva, in sinergia con lavaggi nasali e rivalutazione ORL per drenaggio transtimpanico.",
    "competenceChoice": "speech_therapy"
  },
  "ORL-04_1": {
    "q1": "Disfonia infantile ipercinetica cronica in bambino di 9 anni con voce rauca, sforzo vocale marcato e malmenage durante le attività scolastiche e sportive.",
    "q2": "La stroboscopia evidenzia noduli vocali bilaterali 'a specchio' al terzo medio delle corde vocali con gap a clessidra e onda mucosa conservata.",
    "q3": "Trattamento logopedico comportamentale basato su igiene vocale, tecniche a tratto vocale semioccluso (SOVTE con cannuccia) e coinvolgimento di genitori e insegnanti, escludendo l'indicazione chirurgica.",
    "competenceChoice": "speech_therapy"
  },
  "DIAG-04_1": {
    "q1": "Stridore inspiratorio intermittente che peggiora in posizione supina e durante il pianto/alimentazione in lattante di 2 mesi.",
    "q2": "L'esame fibrolaringoscopico/FEES dinamico rivela collasso delle aritenoidi ed epiglottide allungata a forma di omega (laringomalacia congenita di grado moderato).",
    "q3": "Nessuna penetrazione laringea franca alla FEES, ma affaticamento respiratorio con tosse di compenso nei liquidi a flusso rapido.",
    "q4": "Counseling posturale durante la poppata: mantenere posizione semiseduta (45°), pause frequenti (pacing), uso di tettarella a flusso controllato e monitoraggio ponderale.",
    "q5": "Monitoraggio logopedico e pediatrico dell'accrescimento, riservando il consulto chirurgico (sopraglottoplastica) solo in caso di arresto di crescita o dispnea severa.",
    "competenceChoice": "speech_therapy"
  },
  "TRP-01_1": {
    "q1": "Quadro acuto caratterizzato da otalgia violenta pulsante, febbre a 38.8°C e ipoacusia unilaterale a rapida insorgenza.",
    "q2": "L'otoscopia mostra membrana timpanica iperemica, estroflessa e opacata con scomparsa dei repere anatomici normali, tipica di otite media acuta batterica purulenta.",
    "q3": "Non vi è alcuna indicazione all'intervento logopedico. Rinvio urgente al pediatra o all'otorinolaringoiatra per terapia antibiotica e analgesica sistemica.",
    "competenceChoice": "medical_only"
  },
  "TRP-02_1": {
    "q1": "Disfagia cervicale con rigurgiti di cibo indigerito a distanza di ore dal pasto e borborigmi al collo.",
    "q2": "L'esame radiologico con bario evidenzia una sacca da pulsione della parete faringea posteriore sopra lo sfintere cricofaringeo (diverticolo di Zenker).",
    "q3": "Consiglio masticazione prolungata e manovre di deglutizione a testa ruotata.",
    "competenceChoice": "speech_therapy"
  },
  "TRP-03_1": {
    "q1": "Disfonia cronica ingravescente in forte fumatrice con dispnea da sforzo e comparsa di stridore laringeo inspiratorio a riposo.",
    "q2": "L'endoscopia mostra edema gelatinoso bilaterale massivo delle corde vocali (edema di Reinke grado IV) con stenosi critica dello spazio respiratorio glottico (< 4 mm).",
    "q3": "Il quadro presenta una compromissione delle vie aeree respiratorie. È controindicato qualsiasi tentativo riabilitativo logopedico primario: invio d'urgenza in ORL per decannulazione/debulking chirurgico.",
    "competenceChoice": "medical_only"
  },
  "TRP-04_1": {
    "q1": "Dispnea inspiratoria con stridore laringo-tracheale insorta 3 settimane dopo prolungata intubazione orotracheale in terapia intensiva.",
    "q2": "La laringoscopia e la TC collo evidenziano una stenosi cicatriziale concentrica sottoglottica con restringimento del lume tracheale a oltre il 70% (grado III Cotton-Myer).",
    "q3": "Quadro di emergenza respiratoria di esclusiva pertinenza chirurgica toracica/ORL (possibile dilatazione con palloncino o resezione-anastomosi crico-tracheale). Intervento logopedico controindicato.",
    "competenceChoice": "medical_only"
  }
};

  function renderSolvedCaseCorrections(clinicalCase, histItem) {
    const caseAttempts = getActiveHistory().filter(h => h.caseId === clinicalCase.id);
    
    // Ripristino dell'ultima tab di correzioni aperta salvata in sessionStorage
    let activeAttempt = histItem;
    if (!activeAttempt && caseAttempts.length > 0) {
      try {
        const savedIdx = sessionStorage.getItem('logosim_active_attempt_' + clinicalCase.id);
        if (savedIdx !== null && caseAttempts[parseInt(savedIdx, 10)]) {
          activeAttempt = caseAttempts[parseInt(savedIdx, 10)];
        } else {
          activeAttempt = caseAttempts[caseAttempts.length - 1];
        }
      } catch(e) {
        activeAttempt = caseAttempts[caseAttempts.length - 1];
      }
    }

    if (activeAttempt) {
      const curIdx = caseAttempts.indexOf(activeAttempt);
      if (curIdx >= 0) {
        try {
          sessionStorage.setItem('logosim_active_attempt_' + clinicalCase.id, curIdx);
        } catch(e) {}
      }
    }

    const score = activeAttempt?.score ?? (clinicalCase.isTrap ? 100 : 85);
    const attDiff = activeAttempt?.difficulty || clinicalCase.difficulty || 'Base';

    // Inizializza subito tierData, questionsList, sol, demoKey e studentAns PRIMA di compCard!
    const targetTierKey = window.getCaseTierKey ? window.getCaseTierKey(clinicalCase, activeAttempt?.questionTier || attDiff.toLowerCase()) : (attDiff.toLowerCase());
    let tierData = null;
    if (activeAttempt?.tierData && Array.isArray(activeAttempt.tierData.questions)) {
      tierData = activeAttempt.tierData;
    } else if (activeAttempt?.questions && Array.isArray(activeAttempt.questions)) {
      tierData = {
        tierKey: targetTierKey,
        difficulty: activeAttempt.difficulty || (targetTierKey === 'base' ? 'Base' : targetTierKey === 'intermedio' ? 'Intermedio' : 'Avanzato'),
        count: activeAttempt.questions.length,
        questions: activeAttempt.questions,
        rubric: activeAttempt.evalData?.rubric || clinicalCase.rubric || {}
      };
    } else {
      tierData = (window.getOriginalCaseTierData && window.getOriginalCaseTierData(clinicalCase, targetTierKey))
        || (window.getCaseTierData && window.getCaseTierData(clinicalCase, targetTierKey));
    }
    const qCount = tierData ? tierData.count : (activeAttempt?.totalQuestions || (targetTierKey === 'base' ? 3 : targetTierKey === 'intermedio' ? 4 : 5));
    const questionsList = (tierData && tierData.questions) || (clinicalCase.questions || []).slice(0, qCount);
    const sol = tierData?.rubric?.tutorSolution || clinicalCase.rubric?.tutorSolution || {};
    const demoKey = (clinicalCase.id || '') + '_' + (activeAttempt?.attemptNumber || 1);
    const studentAns = (activeAttempt && activeAttempt.studentAnswers && Object.keys(activeAttempt.studentAnswers).length > 0)
      ? activeAttempt.studentAnswers
      : ((window.DEMO_STUDENT_ANSWERS && window.DEMO_STUDENT_ANSWERS[demoKey]) || {});

    // Se l'activeAttempt non ha ancora evalData (es. i tentativi pregressi della demo),
    // genera evalData al volo per popolare i frame con hits, misses e la correzione dettagliata del Tutor
    if (!activeAttempt.evalData && window.ClinicalEvaluator) {
      try {
        const tierKey = activeAttempt?.questionTier || attDiff.toLowerCase();
        activeAttempt.evalData = window.ClinicalEvaluator.evaluateSubmission(clinicalCase, studentAns, qCount, tierKey);
      } catch (evalErr) {
        console.warn('Generazione evalData demo:', evalErr);
      }
    }

    const tierProfile = (window.ClinicalEvaluator && typeof window.ClinicalEvaluator.getTierProfile === 'function')
      ? window.ClinicalEvaluator.getTierProfile(targetTierKey)
      : { passScore: targetTierKey === 'base' ? 60 : targetTierKey === 'avanzato' ? 78 : 70, warnScore: targetTierKey === 'base' ? 40 : targetTierKey === 'avanzato' ? 58 : 50 };

    // Garantisce che punteggio, verdetto e semaforo clinico siano SEMPRE matematicamente sincronizzati
    if (activeAttempt.evalData && activeAttempt.score !== undefined && activeAttempt.score !== null) {
      activeAttempt.evalData.score = activeAttempt.score;
      const sVal = Number(activeAttempt.score);
      const isTrap = Boolean(clinicalCase.isTrap);
      const trapCaught = Boolean(activeAttempt.trapCaught);
      const isAllUnansweredAttempt = Boolean(activeAttempt.evalData.allUnanswered || activeAttempt.evalData.verdictClass === 'verdict-neutral');

      if (isAllUnansweredAttempt) {
        activeAttempt.evalData.verdictClass = 'verdict-neutral';
      } else if (isTrap && !trapCaught) {
        activeAttempt.evalData.verdictClass = 'verdict-fail';
        activeAttempt.evalData.verdictTitle = 'Errore Critico di Triage — Mancato Riconoscimento delle Red Flags Medico-Chirurgiche';
      } else if (sVal >= Math.min(92, tierProfile.passScore + 15)) {
        activeAttempt.evalData.verdictClass = 'verdict-pass';
        activeAttempt.evalData.verdictTitle = 'Ottima Prova Clinica — Padronanza Fisiopatologica e Lessicale Piena';
      } else if (sVal >= tierProfile.passScore) {
        activeAttempt.evalData.verdictClass = 'verdict-pass';
        activeAttempt.evalData.verdictTitle = 'Buona Risoluzione Clinica — Concetti Chiave Riconosciuti';
      } else if (sVal >= tierProfile.warnScore) {
        activeAttempt.evalData.verdictClass = 'verdict-warn';
        activeAttempt.evalData.verdictTitle = 'Inquadramento Parziale — Concetti Raggiunti in Modo Incompleto';
      } else if (sVal >= 25) {
        activeAttempt.evalData.verdictClass = 'verdict-fail';
        activeAttempt.evalData.verdictTitle = 'Inquadramento Insufficiente — Mancano Concetti Fisiopatologici e Strumentali Base';
      } else {
        activeAttempt.evalData.verdictClass = 'verdict-fail';
        activeAttempt.evalData.verdictTitle = 'Valutazione Insufficiente — Concetti Clinici da Approfondire';
      }
    }

    renderCorrectionsAttemptsTabs(clinicalCase, activeAttempt);
    const banner = document.getElementById('verdictBanner');
    const modeTagEl = document.getElementById('verdictEvalModeTag');
    const scoreCircleEl = document.getElementById('verdictScoreValue');
    const verdictTitleEl = document.getElementById('verdictTitleText');
    const verdictTrapEl = document.getElementById('verdictTrapSummary');
    const compCard = document.getElementById('competenceFeedbackCard');
    const grid = document.getElementById('dynamicFeedbackGrid');
    const newDefsBox = document.getElementById('newDefinitionsUnlockBox');

    const s = Number(score ?? 0);
    const isAllUnanswered = Boolean(activeAttempt?.evalData?.allUnanswered || activeAttempt?.evalData?.verdictClass === 'verdict-neutral');
    const scoreColor = isAllUnanswered
      ? '#94a3b8'
      : ((typeof getScoreEvaluationColor === 'function')
          ? getScoreEvaluationColor(s, attDiff)
          : (s >= tierProfile.passScore ? '#34d399' : (s >= tierProfile.warnScore ? '#fbbf24' : '#f87171')));
    const diffColor = (typeof getDifficultyColor === 'function') ? getDifficultyColor(attDiff) : (attDiff === 'Intermedio' ? '#cbd5e1' : (attDiff === 'Avanzato' ? '#fbbf24' : '#cd7f32'));

    const verdictClass = isAllUnanswered
      ? 'verdict-neutral'
      : (activeAttempt?.evalData?.verdictClass || (s >= tierProfile.passScore ? 'verdict-pass' : (s >= tierProfile.warnScore ? 'verdict-warn' : 'verdict-fail')));
    const verdictBg = isAllUnanswered
      ? 'rgba(148, 163, 184, 0.12)'
      : (verdictClass === 'verdict-pass' ? 'rgba(16, 185, 129, 0.12)' : (verdictClass === 'verdict-warn' ? 'rgba(245, 158, 11, 0.12)' : 'rgba(239, 68, 68, 0.12)'));
    const verdictBorder = isAllUnanswered
      ? 'rgba(148, 163, 184, 0.45)'
      : (verdictClass === 'verdict-pass' ? 'rgba(52, 211, 153, 0.45)' : (verdictClass === 'verdict-warn' ? 'rgba(251, 191, 36, 0.45)' : 'rgba(248, 113, 113, 0.45)'));
    const scoreCircleBg = isAllUnanswered
      ? 'rgba(148, 163, 184, 0.18)'
      : (verdictClass === 'verdict-pass' ? 'rgba(16, 185, 129, 0.18)' : (verdictClass === 'verdict-warn' ? 'rgba(245, 158, 11, 0.18)' : 'rgba(239, 68, 68, 0.18)'));

    if (banner) {
      banner.className = `feedback-verdict-banner ${verdictClass}`;
      banner.style.background = verdictBg;
      banner.style.border = `1px solid ${verdictBorder}`;
      banner.style.borderLeft = `5px solid ${scoreColor}`;
    }

    if (modeTagEl) {
      modeTagEl.style.display = 'inline-flex';
      modeTagEl.textContent = activeAttempt?.evalData?.modeLabel || `Livello ${attDiff}`;
      const diffBg = attDiff === 'Intermedio' ? 'rgba(148, 163, 184, 0.18)' : (attDiff === 'Avanzato' ? 'rgba(245, 158, 11, 0.18)' : 'rgba(205, 127, 50, 0.18)');
      const diffBorder = attDiff === 'Intermedio' ? 'rgba(148, 163, 184, 0.45)' : (attDiff === 'Avanzato' ? 'rgba(245, 158, 11, 0.45)' : 'rgba(205, 127, 50, 0.45)');
      modeTagEl.style.background = diffBg;
      modeTagEl.style.color = diffColor;
      modeTagEl.style.border = `1px solid ${diffBorder}`;
    }

    if (scoreCircleEl) {
      scoreCircleEl.textContent = `${score}/100`;
      scoreCircleEl.style.background = scoreCircleBg;
      scoreCircleEl.style.color = scoreColor;
      scoreCircleEl.style.border = `1.5px solid ${scoreColor}`;
      scoreCircleEl.style.boxShadow = `0 0 16px ${verdictBg}`;
    }

    const fmtMd = (str) => window.ClinicalEvaluator?.formatMarkdown
      ? window.ClinicalEvaluator.formatMarkdown(str)
      : String(str || '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');

    if (verdictTitleEl) {
      const attNumText = activeAttempt?.attemptNumber ? ` • Tentativo ${activeAttempt.attemptNumber}` : '';
      verdictTitleEl.innerHTML = activeAttempt?.evalData?.verdictTitle
        ? fmtMd(activeAttempt.evalData.verdictTitle)
        : `Esito Prova: Caso ${getCaseDisplayCode(clinicalCase)} (${attDiff}${attNumText})`;
    }

    const isTrap = Boolean(clinicalCase.isTrap);
    const trapNote = clinicalCase.rubric?.trapExplanation || '';
    if (verdictTrapEl) {
      verdictTrapEl.innerHTML = activeAttempt?.evalData?.trapExplanation
        ? fmtMd(activeAttempt.evalData.trapExplanation)
        : (isTrap
            ? `🩺 <strong>Esclusiva Pertinenza Medica / Chirurgica:</strong> ${fmtMd(trapNote)}`
            : `📋 <strong>Sintesi del Tutor (${attDiff}):</strong> ${fmtMd(activeAttempt?.shortSummary || activeAttempt?.coachNote || 'Caso clinico esaminato con referti ed elementi fisiopatologici discussi.')}`);
    }

    // Scheda Valutazione Inquadramento Deontologico (identica struttura e classi a renderFeedbackUI)
    if (compCard) {
      compCard.style.display = 'block';
      if (activeAttempt?.evalData?.competenceEvaluation) {
        const ce = activeAttempt.evalData.competenceEvaluation;
        compCard.className = `competence-feedback-card ${ce.isCorrectChoice ? 'triage-success' : 'triage-fail'}`;
        compCard.innerHTML = `
          <div class="comp-fb-header">
            <span class="comp-fb-tag">${ce.isCorrectChoice ? '✓ INQUADRAMENTO DEONTOLOGICO CORRETTO' : '⚠️ ERRORE LIMITI DI COMPETENZA'}</span>
            <span class="comp-fb-type">${ce.isTrap ? 'ESCLUSIVA PERTINENZA MEDICA / CHIRURGICA' : 'CASO DI EFFETTIVA PERTINENZA LOGOPEDICA'}</span>
          </div>
          <h4 class="comp-fb-title">${fmtMd(ce.studentVerdictTitle)}</h4>
          <div class="comp-fb-nature">
            <strong>Natura reale del quadro clinico:</strong> ${fmtMd(ce.actualRelevanceTitle)}
          </div>
          <p class="comp-fb-desc">${fmtMd(ce.explanation)}</p>
        `;
      } else {
        const studentChoice = studentAns.competenceChoice || (activeAttempt?.isTrap ? (activeAttempt.trapCaught ? 'medical_only' : 'speech_therapy') : 'speech_therapy');
        const isChoiceMedical = studentChoice === 'medical_only';
        const isTrapCase = Boolean(clinicalCase.isTrap);
        const isCorrect = isTrapCase ? isChoiceMedical : !isChoiceMedical;
        const choiceTitle = isChoiceMedical
          ? 'Hai indicato: Esclusiva Pertinenza Medica / Chirurgica'
          : 'Hai indicato: Presa in carico logopedica diretta';
        const actualTitle = isTrapCase
          ? 'Quadro di esclusiva pertinenza medica o chirurgica (invio specialistico prioritario)'
          : 'Quadro di effettiva pertinenza logopedica riabilitativa';
        const explanation = isTrapCase
          ? (clinicalCase.rubric?.trapExplanation || 'Caso di esclusiva pertinenza medica o chirurgica con invio specialistico prioritario.')
          : 'Quadro di pertinenza riabilitativa logopedica con presa in carico diretta o multidisciplinare.';

        compCard.className = `competence-feedback-card ${isCorrect ? 'triage-success' : 'triage-fail'}`;
        compCard.innerHTML = `
          <div class="comp-fb-header">
            <span class="comp-fb-tag">${isCorrect ? '✓ INQUADRAMENTO DEONTOLOGICO CORRETTO' : '⚠️ ERRORE LIMITI DI COMPETENZA'}</span>
            <span class="comp-fb-type">${isTrapCase ? 'ESCLUSIVA PERTINENZA MEDICA / CHIRURGICA' : 'CASO DI EFFETTIVA PERTINENZA LOGOPEDICA'}</span>
          </div>
          <h4 class="comp-fb-title">${choiceTitle}</h4>
          <div class="comp-fb-nature">
            <strong>Natura reale del quadro clinico:</strong> ${actualTitle}
          </div>
          <p class="comp-fb-desc">${fmtMd(explanation)}</p>
        `;
      }
    }

    // Domande e Correzioni (formattazione, badge stato e frame identici a renderFeedbackUI)
    if (grid) {
      grid.innerHTML = questionsList.map((qObj, idx) => {
        const qNum = idx + 1;
        const qKey = `q${qNum}`;
        const qEv = activeAttempt?.evalData?.evalsByQ?.[qKey] || null;
        const tutorAnswer = (sol[qKey] || sol[`q${qNum}`] || 'Valutazione e razionale discussi nella rubrica clinica del caso.').replace(/^\[Variante\s+Didattica(?:\s+Avanzata)?\]\s*/i, '');
        const critiqueText = qEv?.critique || tutorAnswer;
        const studentAnsText = String(studentAns[qKey] || '').trim();
        const isUnansweredQ = Boolean(qEv?.isUnanswered || qEv?.status === 'unanswered' || (!studentAnsText && qEv && (qEv.score === 0 || qEv.ratio === 0)));
        const qScoreNum = isUnansweredQ ? 0 : (qEv?.score ?? Math.round((qEv?.ratio ?? (score / 100)) * 100));
        const statusBadgeHtml = isUnansweredQ
          ? `<span class="q-eval-status-badge status-unanswered">Non svolta • 0 pt</span>`
          : `<span class="q-eval-status-badge status-${qEv?.status || (qScoreNum >= tierProfile.passScore ? 'pass' : qScoreNum >= tierProfile.warnScore ? 'partial' : 'error')}">${qEv?.statusLabel || (qScoreNum >= tierProfile.passScore ? 'Corretta' : qScoreNum >= tierProfile.warnScore ? 'Parziale' : 'Da rivedere')} • ${qScoreNum}/100</span>`;

        const conceptTagsHtml = isUnansweredQ
          ? (qEv?.misses || []).map(t => `<span class="concept-tag expected-neutral">○ Concetto atteso: ${t}</span>`).join('')
          : (
              (qEv?.hits || []).map(t => `<span class="concept-tag hit">✓ ${t}</span>`).join('') +
              (qEv?.misses || []).map(t => `<span class="concept-tag miss">○ Da integrare: ${t}</span>`).join('')
            );

        const promptText = qObj.domanda || qObj.prompt || qObj.text || '';

        return `
          <div class="feedback-item">
            <h4 style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
              <span>${formatQuestionBadge(qObj, idx, tierData, clinicalCase)}</span>
              ${statusBadgeHtml}
            </h4>
            <p style="font-size:0.82rem;color:var(--text-muted);margin:0.2rem 0 0.45rem 0;">${promptText}</p>

            <div class="student-answer-review-box" style="${isUnansweredQ ? 'border-color:rgba(148,163,184,0.3);background:rgba(30,41,59,0.45);' : ''}">
              <div class="student-answer-label">✍️ La tua Risposta Inviata:</div>
              <div class="student-answer-text" style="${isUnansweredQ ? 'color:#94a3b8;font-style:italic;' : ''}">${isUnansweredQ ? (studentAnsText ? `"${escapeHtmlText(studentAnsText)}" — (Non valutabile / Non svolta — 0 pt)` : '— (Risposta non svolta — 0 pt)') : `"${escapeHtmlText(studentAnsText)}"`}</div>
            </div>

            <div style="font-size:0.9rem;color:var(--text-secondary);line-height:1.65;margin-bottom:0.45rem;">
              <strong style="color:var(--text-primary);display:block;margin-bottom:0.25rem;">💡 Correzione & Analisi del Tutor:</strong>
              ${fmtMd(critiqueText)}
            </div>
            <div class="concept-tags">${conceptTagsHtml}</div>
          </div>
        `;
      }).join('');
    }

    // Tasti rigenera nuove domande e prossimo caso sempre attivi
    const bindSolvedRetry = (el) => {
      if (!el) return;
      el.disabled = false;
      el.onclick = () => {
        const tierKey = normalizeUnifiedDifficultyLabel(attDiff || clinicalCase.difficulty || state.selectedDifficulty).toLowerCase();
        retryCaseWithNewQuestions(clinicalCase, tierKey);
      };
    };
    bindSolvedRetry(document.getElementById('btnRetryCaseWithNewQuestions'));
    bindSolvedRetry(document.getElementById('btnBottomRetryNewQuestions'));
    const nextCaseBtn = document.getElementById('btnNextRandomCase');
    if (nextCaseBtn) nextCaseBtn.disabled = false;

    // Definizioni e Concetti Chiave (bordo superiore colorato in base alla categoria come nella repository)
    const caseDefs = Array.isArray(clinicalCase.unlockedDefinitions) ? clinicalCase.unlockedDefinitions : [];
    if (newDefsBox) {
      if (caseDefs.length > 0) {
        newDefsBox.innerHTML = `
          <div style="background:rgba(14,165,233,0.08);border:1px solid rgba(56,189,248,0.38);border-left:4px solid #0ea5e9;border-radius:10px;padding:1rem 1.15rem;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.65rem;">
              <div>
                <span class="q-number" style="background:rgba(16,185,129,0.2);border-color:rgba(16,185,129,0.45);color:#34d399;">
                  📖 Concetti Chiave & Definizioni
                </span>
              </div>
              <button type="button" class="btn btn-secondary btn-sm btn-go-to-repository" style="font-size:0.78rem;padding:0.35rem 0.75rem;border-color:rgba(56,189,248,0.45);color:#38bdf8;">
                📖 Vai alla Repository →
              </button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.75rem;">
              ${caseDefs.map(def => {
                const catColor = (typeof getRepoCategoryColor === 'function' ? getRepoCategoryColor(def.category) : (def.category === 'Manovre & Posture' ? '#06b6d4' : def.category === 'Segni Strumentali & Scale' ? '#8b5cf6' : '#e11d48'));
                return `
                  <div style="background:rgba(15,23,42,0.65);border:1px solid rgba(255,255,255,0.09);border-top:3.5px solid ${catColor};border-radius:8px;padding:0.75rem 0.9rem;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;margin-bottom:0.35rem;flex-wrap:wrap;">
                      <strong style="font-size:0.88rem;color:#f8fafc;">${def.term}</strong>
                      <span style="font-size:0.68rem;font-weight:700;padding:0.15rem 0.45rem;border-radius:4px;background:rgba(255,255,255,0.06);color:${catColor};border:1px solid ${catColor}40;">${def.category}</span>
                    </div>
                    <p style="font-size:0.82rem;color:var(--text-secondary);line-height:1.5;margin:0;">
                      ${def.definition}
                    </p>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
        newDefsBox.querySelector('.btn-go-to-repository')?.addEventListener('click', () => {
          switchMainView('repository');
        });
      } else {
        newDefsBox.innerHTML = '';
      }
    }

    // Messaggio del Tutor nel box chat di approfondimento
    const chatBox = document.getElementById('tutorChatMessages');
    const scoreVal = activeAttempt?.score ?? (clinicalCase.isTrap ? 100 : 85);
    const attNumLabel = activeAttempt?.attemptNumber ? ` (Tentativo ${activeAttempt.attemptNumber})` : '';
    if (chatBox) {
      chatBox.innerHTML = `
        <div class="chat-msg tutor">
          <strong>Tutor Clinico (${attDiff}):</strong> Stai riesaminando la correzione del caso svolto <em>${getCaseDisplayCode(clinicalCase)}: ${clinicalCase.title}</em> a livello <strong>${attDiff}</strong>${attNumLabel} con punteggio <strong>${scoreVal}/100</strong>. Puoi consultare i referti della cartella a sinistra e approfondire qualsiasi dubbio qui sotto.
        </div>
      `;
    }
  }

  function openCaseFromStats(caseId, targetViewMode = 'corrections', targetAttempt = null) {
    let found = (window.CLINICAL_CASES_DB || []).find(c => c.id === caseId)
      || (window.REAL_PUBMED_CASES_DB || []).find(c => c.id === caseId)
      || (window.DEMO_CLINICAL_CASES_DB || []).find(c => c.id === caseId);
    const demoEntry = !found ? DEMO_HISTORY_DATA.find(d => d.caseId === caseId) : null;
    if (!found && demoEntry?.fallbackCaseId) {
      found = (window.CLINICAL_CASES_DB || []).find(c => c.id === demoEntry.fallbackCaseId)
        || (window.DEMO_CLINICAL_CASES_DB || []).find(c => c.id === demoEntry.fallbackCaseId);
    }
    if (!found) return;

    // 1. Sincronizza SUBITO lo stato in memoria e sessionStorage PRIMA di cambiare vista:
    //    in questo modo switchMainView('simulator') e setSimulatorSubView('case') trovano già
    //    state.currentCase valorizzato e non ripiegano sulla schermata "Configura la Sessione" ('setup').
    state.currentCase = found;
    state.simulatorSubView = 'case';
    try {
      sessionStorage.setItem('logosim_active_case_id', found.id);
      sessionStorage.setItem('logosim_active_stats_case_id', caseId);
      sessionStorage.setItem('logosim_sim_subview', 'case');
      sessionStorage.setItem('logosim_sim_view_mode', targetViewMode);
    } catch (e) {}

    // 2. Passa alla vista simulatore e mostra la sottovista del caso
    switchMainView('simulator', { instantScroll: true });
    setSimulatorSubView('case', { skipScroll: true });
    renderCaseList();

    // 3. Imposta i meta pills e la quickbar del paziente
    const qCount = getActiveQuestionCount(found);
    const tagPills = (found.examTags || [])
      .map(t => `<span class="meta-pill" style="border-color:rgba(56,189,248,0.4);color:#38bdf8;">#${t}</span>`)
      .join('');

    const metaPillsEl = document.getElementById('caseMetaPills');
    if (metaPillsEl) {
      const dispCode = getCaseDisplayCode(found);
      metaPillsEl.innerHTML = `
        <span class="meta-pill">${dispCode}</span>
        <span class="meta-pill">${found.subject}</span>
        <span class="meta-pill" style="border-color:rgba(125,211,252,0.4);color:#7dd3fc;">${found.ageBadge || (found.patient.age + ' anni • ' + found.patient.sex)}</span>
        <span class="meta-pill diff-tag-${found.difficulty}">${found.difficulty}</span>
        ${tagPills}
      `;
    }

    const titleEl = document.getElementById('caseTitle');
    if (titleEl) titleEl.textContent = demoEntry?.demoTitle || found.title;

    const quickbarEl = document.getElementById('patientQuickbar');
    if (quickbarEl) {
      quickbarEl.innerHTML = `
        <span><strong>Paziente:</strong> ${found.patient.age === 1 ? '8 mesi' : found.patient.age + ' anni'} (${found.patient.sex} • ${found.ageGroup || 'Adulto'})</span>
        <span><strong>Ambito:</strong> ${found.therapeuticCategory || found.topic}</span>
      `;
    }

    // 4. Aggiorna la cartella clinica del paziente (supporta sia Semplificata che Completa)
    updatePatientFolderContent(found);

    // 5. Seleziona il tag strumentale predefinito
    const availableTags = found.examTags || Object.keys(found.instrumentalReports || {});
    const defaultTag = (state.selectedExamTagFilter !== 'ALL' && availableTags.includes(state.selectedExamTagFilter))
      ? state.selectedExamTagFilter
      : (found.defaultExamTag || availableTags[0]);
    renderInstrumentalTagView(defaultTag);

    // 6. Recupera la valutazione salvata del Tutor per questo specifico tentativo
    const caseAttempts = getActiveHistory().filter(h => h.caseId === caseId);
    let histItem = null;
    let targetAttemptIdx = -1;

    if (targetAttempt !== null && targetAttempt !== undefined) {
      if (typeof targetAttempt === 'object' && targetAttempt !== null) {
        targetAttemptIdx = caseAttempts.findIndex(h =>
          h === targetAttempt ||
          (targetAttempt.id && h.id === targetAttempt.id) ||
          (targetAttempt.attemptNumber && h.attemptNumber === targetAttempt.attemptNumber && h.difficulty === targetAttempt.difficulty && h.date === targetAttempt.date) ||
          (targetAttempt.attemptNumber && h.attemptNumber === targetAttempt.attemptNumber && h.score === targetAttempt.score) ||
          (targetAttempt.attemptNumber && h.attemptNumber === targetAttempt.attemptNumber)
        );
      } else {
        targetAttemptIdx = caseAttempts.findIndex(h =>
          (h.id && h.id === targetAttempt) ||
          h.attemptNumber === targetAttempt ||
          String(h.attemptNumber) === String(targetAttempt) ||
          (h.timestamp && (h.timestamp === targetAttempt || String(h.timestamp) === String(targetAttempt)))
        );
      }
      if (targetAttemptIdx >= 0) {
        histItem = caseAttempts[targetAttemptIdx];
      }
    }

    // Se non specificato esplicitamente, controlla se c'è una tab salvata in sessionStorage, altrimenti l'ultimo tentativo
    if (!histItem && caseAttempts.length > 0) {
      try {
        const savedIdx = sessionStorage.getItem('logosim_active_attempt_' + found.id);
        if (savedIdx !== null && caseAttempts[parseInt(savedIdx, 10)]) {
          targetAttemptIdx = parseInt(savedIdx, 10);
          histItem = caseAttempts[targetAttemptIdx];
        }
      } catch(e) {}

      if (!histItem) {
        targetAttemptIdx = caseAttempts.length - 1;
        histItem = caseAttempts[targetAttemptIdx];
      }
    }

    if (targetAttemptIdx >= 0) {
      try {
        sessionStorage.setItem('logosim_active_attempt_' + found.id, targetAttemptIdx);
      } catch(e) {}
    }

    renderSolvedCaseCorrections(found, histItem);

    // 7. Messaggio del Tutor nel box chat di approfondimento
    const chatBox = document.getElementById('tutorChatMessages');
    const scoreVal = histItem?.score ?? (found.isTrap ? 100 : 85);
    const attNumText = histItem?.attemptNumber ? ` (Tentativo ${histItem.attemptNumber} - ${histItem.difficulty || 'Base'})` : '';
    if (chatBox) {
      chatBox.innerHTML = `
        <div class="chat-msg tutor">
          <strong>Tutor Clinico:</strong> Stai riesaminando la correzione del caso svolto <em>${getCaseDisplayCode(found)}: ${found.title}</em>${attNumText} (punteggio: <strong>${scoreVal}/100</strong>). Puoi consultare i referti della cartella a sinistra e approfondire qualsiasi dubbio qui sotto.
        </div>
      `;
    }

    // 8. Mostra la schermata unica completa con le risposte date e le correzioni del tutor
    setSimulatorViewMode(targetViewMode);
    smoothScrollToTop();
  }

  function renderTrapsEncounteredList() {
    const data = getActiveHistory();
    const allTraps = data.filter(d => d.isTrap);
    const subjFilter = state.trapsSubjectFilter || 'Tutti';
    const bySubj = (subjFilter === 'Tutti' || subjFilter === 'Tutte')
      ? allTraps
      : allTraps.filter(t => t.subject === subjFilter);
    const query = (state.trapsSearchQuery || '').trim().toLowerCase();
    const filteredTraps = query
      ? bySubj.filter(t => {
          const dbCase = window.CLINICAL_CASES_DB.find(c => c.id === t.caseId);
          const dispCode = getCaseDisplayCode(dbCase || t.caseId, t.subject).toLowerCase();
          const title = (dbCase ? dbCase.title : (t.demoTitle || dispCode)).toLowerCase();
          const subj = (t.subject === 'Otorinolaringoiatria' ? 'ORL & Voce' : t.subject).toLowerCase();
          return t.caseId.toLowerCase().includes(query) || dispCode.includes(query) || title.includes(query) || subj.includes(query);
        })
      : bySubj;

    const trapsCountPill = document.getElementById('trapsListCountPill');
    const trapsListContainer = document.getElementById('trapsEncounteredList');
    if (trapsCountPill) {
      trapsCountPill.textContent = `${filteredTraps.length} ${filteredTraps.length === 1 ? 'caso' : 'casi'}`;
    }
    if (trapsListContainer) {
      if (filteredTraps.length === 0) {
        trapsListContainer.innerHTML = `
          <div style="padding:1.5rem;text-align:center;color:var(--text-muted);font-size:0.84rem;">
            ${allTraps.length === 0
              ? 'Nessun caso di esclusiva pertinenza medica ancora incontrato. Quando ne affronterai uno, apparirà qui.'
              : 'Nessun caso di esclusiva pertinenza medica corrisponde alla ricerca inserita.'}
          </div>
        `;
      } else {
        trapsListContainer.innerHTML = filteredTraps.slice().reverse().map(t => {
          const dbCase = window.CLINICAL_CASES_DB.find(c => c.id === t.caseId);
          const dispCode = getCaseDisplayCode(dbCase || t.caseId, t.subject);
          const ok = Boolean(t.trapCaught);
          const subjLabel = t.subject === 'Otorinolaringoiatria' ? 'ORL & Voce' : t.subject;
          return `
            <div class="trap-list-item-card" data-caseid="${t.caseId}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;flex-wrap:wrap;">
                <span style="font-family:var(--font-mono);font-size:0.74rem;font-weight:700;color:#a3e635;">
                  ${dispCode} • ${subjLabel}
                </span>
                <span style="font-size:0.72rem;font-weight:700;color:${ok ? '#34d399' : '#fbbf24'};">
                  ${ok ? '✓ Riconosciuto' : '⚠️ Non riconosciuto'} (${t.score}/100)
                </span>
              </div>
              <div style="font-size:0.81rem;font-weight:600;color:var(--text-primary);line-height:1.35;">
                ${dbCase ? dbCase.title : (t.demoTitle || dispCode)}
              </div>
            </div>
          `;
        }).join('');
        trapsListContainer.querySelectorAll('.trap-list-item-card').forEach(card => {
          card.addEventListener('click', () => openCaseFromStats(card.dataset.caseid));
        });
      }
    }
  }

  function renderCompletedCasesHistory() {
    const data = getActiveHistory();
    // Deduplica i casi mostrando solo l'ultimo tentativo effettuato per ciascun caso clinico
    const latestByCase = {};
    data.forEach(item => {
      latestByCase[item.caseId] = item;
    });
    const deduplicatedHistory = Object.values(latestByCase);

    const activeSubjs = state.historySubjectFilters || [];
    const activeDiffs = state.historyDifficultyFilters || [];
    const subjFilter = state.historySubjectFilter || (activeSubjs.length === 0 ? 'Tutte' : activeSubjs.join(', '));
    const diffFilter = state.historyDifficultyFilter || (activeDiffs.length === 0 ? 'Tutti' : activeDiffs.join(', '));
    const query = (state.historySearchQuery || '').trim().toLowerCase();

    const filteredHistory = deduplicatedHistory.filter(entry => {
      const dbCase = window.CLINICAL_CASES_DB.find(c => c.id === entry.caseId);
      const caseDiff = dbCase?.difficulty || entry.difficulty || 'Base';
      const matchDiff = activeDiffs.length === 0 || activeDiffs.includes(caseDiff);
      const matchSubj = activeSubjs.length === 0 || activeSubjs.includes(entry.subject);
      if (!matchDiff || !matchSubj) return false;

      if (!query) return true;
      const dispCode = getCaseDisplayCode(dbCase || entry.caseId, entry.subject).toLowerCase();
      const title = (dbCase ? dbCase.title : (entry.demoTitle || dispCode)).toLowerCase();
      const subj = (entry.subject === 'Otorinolaringoiatria' ? 'ORL & Voce' : entry.subject).toLowerCase();
      const goal = (dbCase?.unlockedTherapeuticGoal || '').toLowerCase();
      return entry.caseId.toLowerCase().includes(query) || dispCode.includes(query) || title.includes(query) || subj.includes(query) || goal.includes(query);
    });

    // Aggiorna bottoni filtro difficoltà storico (Selezione Singola)
    const histDiffGroup = document.getElementById('historyDiffFilterGroup');
    if (histDiffGroup) {
      const curDiff = (state.historyDifficultyFilters && state.historyDifficultyFilters.length > 0) ? state.historyDifficultyFilters[0] : (state.historyDifficultyFilter || 'Tutti');
      histDiffGroup.querySelectorAll('.history-diff-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.histdiff === curDiff || (curDiff === 'Tutti' && btn.dataset.histdiff === 'Tutti'));
        btn.onclick = () => {
          const val = btn.dataset.histdiff || 'Tutti';
          if (val === 'Tutti' || state.historyDifficultyFilter === val) {
            state.historyDifficultyFilters = [];
            state.historyDifficultyFilter = 'Tutti';
          } else {
            state.historyDifficultyFilters = [val];
            state.historyDifficultyFilter = val;
          }
          renderCompletedCasesHistory();
        };
      });
    }
    const historyGrid = document.getElementById('completedCasesHistoryGrid');
    const historyCountPill = document.getElementById('solvedHistoryCountPill');
    if (historyCountPill) {
      const diffSubtitle = diffFilter === 'Tutti' ? '' : ` • ${diffFilter}`;
      historyCountPill.textContent = `${filteredHistory.length} ${filteredHistory.length === 1 ? 'caso risolto' : 'casi risolti'} (${subjFilter === 'Tutte' ? 'Tutte le materie' : (subjFilter === 'Otorinolaringoiatria' ? 'ORL & Voce' : subjFilter)}${diffSubtitle})`;
    }
    if (historyGrid) {
      if (filteredHistory.length === 0) {
        historyGrid.innerHTML = `
          <div style="grid-column:1/-1;padding:2rem;text-align:center;color:var(--text-muted);font-size:0.88rem;">
            ${data.length === 0
              ? 'Nessun caso clinico ancora completato. Seleziona un caso dalla barra laterale per iniziare la tua prima simulazione!'
              : 'Nessun caso nello storico corrisponde ai filtri selezionati (Materia: <strong>' + subjFilter + '</strong>, Difficoltà: <strong>' + diffFilter + '</strong>).'}
          </div>
        `;
      } else {
        historyGrid.innerHTML = filteredHistory.map(entry => {
          const dbCase = window.CLINICAL_CASES_DB.find(c => c.id === entry.caseId);
          const dispCode = getCaseDisplayCode(dbCase || entry.caseId, entry.subject);
          const title = dbCase ? dbCase.title : (entry.demoTitle || dispCode);
          const caseDiff = dbCase?.difficulty || entry.difficulty || 'Base';
          const entryDiff = entry.difficulty || 'Base';
          const isTrap = Boolean(entry.isTrap);

          const subjectClass = (entry.subject === 'Deglutologia')
            ? 'subj-deglutologia'
            : (entry.subject === 'Audiologia')
              ? 'subj-audiologia'
              : (entry.subject === 'Otorinolaringoiatria' || entry.subject === 'ORL & Voce')
                ? 'subj-orl'
                : 'subj-diagnostica';
          const subjectLabel = entry.subject === 'Otorinolaringoiatria' ? 'ORL & Voce' : entry.subject;

          const ageGroup = dbCase?.ageGroup || (dbCase?.ageBadge?.includes('Evolutiva') ? 'Età Evolutiva' : (dbCase?.ageBadge?.includes('Anziano') ? 'Anziano' : 'Adulto'));
          const ageClass = ageGroup === 'Età Evolutiva'
            ? 'evolutiva'
            : (ageGroup === 'Adulto' ? 'adulto' : 'anziano');
          const ageBadgeText = dbCase?.ageBadge || (dbCase?.patient ? `${dbCase.patient.age} anni • ${dbCase.patient.sex} (${ageGroup})` : 'Paziente');

          const tagsBadges = (dbCase?.examTags || [])
            .map(t => `<span style="font-size:0.68rem;color:#38bdf8;font-family:var(--font-mono);">#${t}</span>`)
            .join(' ');

          const unlockedGoal = dbCase?.unlockedTherapeuticGoal || 'Inquadramento e gestione riabilitativa completati';

          // Calcola il punteggio massimo per ciascuna difficoltà svolta per questo caso
          const caseAttempts = data.filter(h => h.caseId === entry.caseId);
          const bestScoresByDiff = {};
          caseAttempts.forEach(att => {
            const d = att.difficulty || 'Base';
            const sc = Number(att.score) || 0;
            if (bestScoresByDiff[d] == null || sc > bestScoresByDiff[d]) {
              bestScoresByDiff[d] = sc;
            }
          });

          const scoreBadgesHtml = ['Base', 'Intermedio', 'Avanzato']
            .filter(d => bestScoresByDiff[d] != null)
            .map(d => `<span class="case-item-diff diff-tag-${d}" style="font-family:var(--font-mono);font-weight:800;font-size:0.86rem;padding:0.22rem 0.65rem;" title="Miglior punteggio ${d}: ${bestScoresByDiff[d]}/100">${bestScoresByDiff[d]}/100</span>`)
            .join(' ');

          return `
            <div class="solved-case-card ${subjectClass}">
              <div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.45rem;">
                  <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
                    <span class="subj-pill ${subjectClass}">${dispCode} • ${subjectLabel}</span>
                    <span class="case-patient-pill ${ageClass}">${ageBadgeText}</span>
                    <span class="case-item-diff diff-tag-${caseDiff}" title="Difficoltà consigliata del caso">${caseDiff}</span>
                  </div>
                  <div style="display:inline-flex;align-items:center;gap:0.35rem;flex-wrap:wrap;">
                    ${scoreBadgesHtml}
                  </div>
                </div>
                <strong style="font-size:0.92rem;color:var(--text-primary);display:block;margin-bottom:0.35rem;">${title}</strong>
                ${tagsBadges ? `<div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.45rem;">${tagsBadges}</div>` : ''}
                <div class="unlocked-goal-box" style="${isTrap ? 'background:rgba(245,158,11,0.1);border-color:rgba(245,158,11,0.4);' : ''}">
                  <div style="font-size:0.72rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:${isTrap ? '#fbbf24' : '#34d399'};margin-bottom:0.15rem;">
                    🔓 Obiettivo Terapeutico / Triage Sbloccato:
                  </div>
                  <div>${unlockedGoal}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-top:0.35rem;">
                <span style="font-size:0.76rem;color:var(--text-muted);">
                  💡 ${entry.shortSummary || entry.coachNote || 'Caso completato e archiviato nello storico personale.'}
                </span>
                <button type="button" class="btn btn-secondary btn-sm btn-reopen-solved" data-caseid="${entry.caseId}" data-attempt-id="${entry.id || ''}" style="white-space:nowrap;">
                  📋 Rileggi correzioni →
                </button>
              </div>
            </div>
          `;
        }).join('');

        historyGrid.querySelectorAll('.btn-reopen-solved').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const matchingEntry = filteredHistory.find(h => (btn.dataset.attemptId && h.id === btn.dataset.attemptId) || h.caseId === btn.dataset.caseid);
            openCaseFromStats(btn.dataset.caseid, 'corrections', matchingEntry || null);
          });
        });

        historyGrid.querySelectorAll('.solved-case-card').forEach(card => {
          card.style.cursor = 'pointer';
          card.addEventListener('click', () => {
            const btn = card.querySelector('.btn-reopen-solved');
            if (btn && btn.dataset.caseid) {
              const matchingEntry = filteredHistory.find(h => (btn.dataset.attemptId && h.id === btn.dataset.attemptId) || h.caseId === btn.dataset.caseid);
              openCaseFromStats(btn.dataset.caseid, 'corrections', matchingEntry || null);
            }
          });
        });
      }
    }
  }

  function renderStatsDashboard() {
    const data = getActiveHistory();
    if (!Array.isArray(state.statsDifficultyFilters)) state.statsDifficultyFilters = [];
    if (!Array.isArray(state.statsSubjectFilters)) state.statsSubjectFilters = [];

    const activeDiffFilters = state.statsDifficultyFilters;
    const activeSubjFilters = state.statsSubjectFilters;

    updateDemoSourceUI('btnToggleDemoStats', 'statsSourceBadge', data.length);

    // 1. Dati filtrati per Difficoltà o Trabocchetti (OR logico tra i filtri attivi)
    let diffFilteredData = data;
    if (activeDiffFilters.length > 0) {
      diffFilteredData = data.filter(d => {
        return activeDiffFilters.some(df => {
          if (df === 'Base') return (d.difficulty || 'Base') === 'Base';
          if (df === 'Intermedio') return d.difficulty === 'Intermedio';
          if (df === 'Avanzato') return d.difficulty === 'Avanzato';
          if (df === 'Trabocchetti') return Boolean(d.isTrap);
          return true;
        });
      });
    }

    // 2. Dati per il grafico della curva (filtrati per materia con OR logico)
    let chartData = diffFilteredData;
    if (activeSubjFilters.length > 0) {
      chartData = chartData.filter(d => activeSubjFilters.includes(d.subject));
    }

    // Ripristina l'ultimo caso/tentativo cliccato dallo studente salvato in sessionStorage
    if (!state.selectedChartCaseId) {
      try {
        const savedStatsCase = sessionStorage.getItem('logosim_stats_selected_case_id');
        const savedStatsAttId = sessionStorage.getItem('logosim_stats_selected_attempt_id');
        const savedStatsAttNum = sessionStorage.getItem('logosim_stats_selected_attempt_num');
        if (savedStatsCase) state.selectedChartCaseId = savedStatsCase;
        if (savedStatsAttId) state.selectedChartAttemptId = savedStatsAttId;
        if (savedStatsAttNum) state.selectedChartAttemptNumber = parseInt(savedStatsAttNum, 10);
      } catch (e) {}
    }

    // Seleziona un caso attivo valido nel grafico: priorità assoluta all'ultimo cliccato, altrimenti all'ultimo tentativo cronologico nel grafico (NON il punteggio più basso!)
    if (chartData.length > 0) {
      const hasSelectedAttempt = state.selectedChartAttemptId && chartData.some(d => d.id === state.selectedChartAttemptId);
      const hasSelectedCase = state.selectedChartCaseId && chartData.some(d => d.caseId === state.selectedChartCaseId);
      if (!hasSelectedAttempt && !hasSelectedCase) {
        const lastAttempt = chartData[chartData.length - 1];
        state.selectedChartCaseId = lastAttempt.caseId;
        state.selectedChartAttemptId = lastAttempt.id || null;
        state.selectedChartAttemptNumber = lastAttempt.attemptNumber || null;
      }
    } else {
      state.selectedChartCaseId = null;
      state.selectedChartAttemptId = null;
      state.selectedChartAttemptNumber = null;
    }

    const totalCases = diffFilteredData.length;
    // Calcolo Media Complessiva Ponderata (reagisce dinamicamente ai filtri di difficoltà)
    const avgScore = calculateWeightedAverage(diffFilteredData);

    // Trend calculation su chartData
    const chartHalf = Math.max(1, Math.floor(chartData.length / 2));
    const firstAvg = chartData.length > 0
      ? calculateWeightedAverage(chartData.slice(0, chartHalf))
      : 0;
    const secondAvg = chartData.length > 0
      ? calculateWeightedAverage(chartData.slice(-chartHalf))
      : 0;
    const trendDiff = secondAvg - firstAvg;
    const trendSign = trendDiff >= 0 ? `+${trendDiff}` : `${trendDiff}`;

    const trapsList = diffFilteredData.filter(d => d.isTrap);
    const trapsCaughtCount = trapsList.filter(d => d.trapCaught).length;
    const trapRate = trapsList.length > 0 ? Math.round((trapsCaughtCount / trapsList.length) * 100) : 0;
    const missedTraps = trapsList.length - trapsCaughtCount;

    // Group by subject con Medie Ponderate per Materia (reagiscono dinamicamente ai filtri di difficoltà)
    const subjectsList = ['Deglutologia', 'Audiologia', 'Otorinolaringoiatria', 'Diagnostica per Immagini'];
    const subjMetrics = {};
    subjectsList.forEach(subj => {
      const items = diffFilteredData.filter(d => d.subject === subj);
      const count = items.length;
      const avg = calculateWeightedAverage(items);
      const q1Avg = count > 0 ? Math.round(items.reduce((s, i) => s + (i.q1 ?? i.score), 0) / count) : 0;
      const q2Avg = count > 0 ? Math.round(items.reduce((s, i) => s + (i.q2 ?? i.score), 0) / count) : 0;
      const q3Avg = count > 0 ? Math.round(items.reduce((s, i) => s + (i.q3 ?? i.score), 0) / count) : 0;
      const lexTotal = items.reduce((s, i) => s + (i.lexCount || 0), 0);
      subjMetrics[subj] = { count, avg, q1Avg, q2Avg, q3Avg, lexTotal };
    });

    const activeSubjects = subjectsList.filter(s => subjMetrics[s].count > 0);
    const allSubjectsAttempted = activeSubjects.length === 4;
    let bestSubject = null;
    let weakestSubject = null;
    if (activeSubjects.length >= 2) {
      const maxAvg = Math.max(...activeSubjects.map(s => subjMetrics[s].avg));
      const minAvg = Math.min(...activeSubjects.map(s => subjMetrics[s].avg));
      if (maxAvg > minAvg) {
        const bestCandidates = activeSubjects.filter(s => subjMetrics[s].avg === maxAvg);
        const weakCandidates = activeSubjects.filter(s => subjMetrics[s].avg === minAvg);
        if (bestCandidates.length === 1) bestSubject = bestCandidates[0];
        if (weakCandidates.length === 1) weakestSubject = weakCandidates[0];
      }
    }
    const fallbackWeakest = weakestSubject || (activeSubjects.length > 0 ? activeSubjects[0] : 'Deglutologia');

    const totalLexUpgrades = diffFilteredData.reduce((s, d) => s + (d.lexCount || 0), 0);

    const subjectButtonsData = [
      { value: 'Tutte', label: 'Tutte le Materie', dotColor: '#38bdf8', isAll: true },
      { value: 'Deglutologia', label: 'Deglutologia', dotColor: '#2dd4bf' },
      { value: 'Audiologia', label: 'Audiologia', dotColor: '#c084fc' },
      { value: 'Otorinolaringoiatria', label: 'ORL & Voce', dotColor: '#fb923c' },
      { value: 'Diagnostica per Immagini', label: 'Diagnostica Immagini', dotColor: '#f472b6' }
    ];

    const totalCount = data.length;
    const baseCount = data.filter(d => (d.difficulty || 'Base') === 'Base').length;
    const intermCount = data.filter(d => d.difficulty === 'Intermedio').length;
    const avanzCount = data.filter(d => d.difficulty === 'Avanzato').length;
    const trapCount = data.filter(d => Boolean(d.isTrap)).length;

    // Card laterale destra: Counter Casi, Medie per Materia & Filtri Difficoltà integrati con Counter
    const formatStatsDiffFilterLabel = (df) => df === 'Trabocchetti' ? 'Esclusiva Pertinenza Medica' : df;
    const casesCounterEl = document.getElementById('statsCasesCounterCard');
    if (casesCounterEl) {
      let mediaSubtitle = '';
      if (activeDiffFilters.length > 0) {
        mediaSubtitle = ' (' + activeDiffFilters.map(df => {
          const col = df === 'Trabocchetti'
            ? '#f59e0b'
            : ((typeof getDifficultyOptionBColor === 'function') ? getDifficultyOptionBColor(df) : (df === 'Intermedio' ? '#cbd5e1' : (df === 'Avanzato' ? '#fbbf24' : '#cd7f32')));
          return `<span style="color:${col};font-weight:700;">${formatStatsDiffFilterLabel(df)}</span>`;
        }).join(', ') + ')';
      }

      // Media ponderata specifica della combinazione attiva di Difficoltà E Materie
      const activeCombinationAvg = calculateWeightedAverage(chartData.length > 0 ? chartData : diffFilteredData);

      casesCounterEl.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.85rem;align-items:start;">
          <div style="display:flex;flex-direction:column;gap:0.3rem;">
            <span class="kpi-label">Tentativi Svolti</span>
            <div class="kpi-value" style="color:#38bdf8;font-size:2.15rem;line-height:1.08;">${activeSubjFilters.length === 0 ? totalCases : `${chartData.length} / ${totalCases}`}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.3rem;border-left:1px solid var(--border-subtle);padding-left:0.85rem;">
            <span class="kpi-label">Media Ponderata${mediaSubtitle}</span>
            <div class="kpi-value" style="color:#38bdf8;font-size:2.15rem;line-height:1.08;">${(chartData.length > 0 || totalCases > 0) ? `${activeCombinationAvg}/100` : '—'}</div>
          </div>
        </div>

        <div style="border-top:1px solid var(--border-subtle);padding-top:0.75rem;margin-top:0.4rem;">
          <span style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--text-muted);display:block;margin-bottom:0.45rem;">
            Medie per Materia &amp; Filtri Grafico
          </span>
          <div class="kpi-subjects-grid" id="kpiSubjectFilterGroup">
            ${subjectButtonsData.map(sb => {
              const m = sb.value === 'Tutte' ? null : subjMetrics[sb.value];
              const isAll = sb.value === 'Tutte';
              const isActive = isAll ? activeSubjFilters.length === 0 : activeSubjFilters.includes(sb.value);
              const isBest = sb.value !== 'Tutte' && bestSubject === sb.value;
              const isWeak = sb.value !== 'Tutte' && weakestSubject === sb.value;
              const statusIcon = isBest ? '<span title="Materia migliore">⭐</span>' : (isWeak ? '<span title="Materia da ripassare">⚠️</span>' : '');
              const avgLabel = m && m.count > 0 ? `<span style="font-family:var(--font-mono);font-size:0.72rem;opacity:0.85;margin-left:auto;">${m.avg}/100</span>` : '';
              return `
                <button type="button" class="kpi-subj-btn ${sb.isAll ? 'kpi-subj-all' : ''} ${isActive ? 'active' : ''}" data-statssubj="${sb.value}">
                  <span style="width:7px;height:7px;border-radius:999px;background:${sb.dotColor};display:inline-block;flex-shrink:0;"></span>
                  <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${sb.label}</span>
                  ${statusIcon}
                  ${avgLabel}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div style="border-top:1px solid var(--border-subtle);padding-top:0.75rem;margin-top:0.4rem;">
          <span style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--text-muted);display:block;margin-bottom:0.45rem;">
            Filtri Difficoltà &amp; Tipologia
          </span>
          <div class="kpi-diff-grid" id="kpiDiffFilterGroup">
            <button type="button" class="kpi-diff-pill kpi-diff-all ${activeDiffFilters.length === 0 ? 'active' : ''}" data-diff="Tutto" title="Filtra Tutto" style="justify-content:center;text-align:center;">
              <span style="width:7px;height:7px;border-radius:999px;background:#38bdf8;display:inline-block;flex-shrink:0;margin-right:6px;"></span>
              <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center;">Tutto</span>
            </button>
            <button type="button" class="kpi-diff-pill ${activeDiffFilters.includes('Base') ? 'active' : ''}" data-diff="Base" title="Filtra Base">
              <span style="width:7px;height:7px;border-radius:999px;background:#cd7f32;display:inline-block;flex-shrink:0;"></span>
              <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Base</span>
              <span style="font-family:var(--font-mono);font-size:0.72rem;opacity:0.85;margin-left:auto;">${baseCount}</span>
            </button>
            <button type="button" class="kpi-diff-pill ${activeDiffFilters.includes('Intermedio') ? 'active' : ''}" data-diff="Intermedio" title="Filtra Intermedio">
              <span style="width:7px;height:7px;border-radius:999px;background:#cbd5e1;display:inline-block;flex-shrink:0;"></span>
              <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Intermedio</span>
              <span style="font-family:var(--font-mono);font-size:0.72rem;opacity:0.85;margin-left:auto;">${intermCount}</span>
            </button>
            <button type="button" class="kpi-diff-pill ${activeDiffFilters.includes('Avanzato') ? 'active' : ''}" data-diff="Avanzato" title="Filtra Avanzato">
              <span style="width:7px;height:7px;border-radius:999px;background:#fbbf24;display:inline-block;flex-shrink:0;"></span>
              <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Avanzato</span>
              <span style="font-family:var(--font-mono);font-size:0.72rem;opacity:0.85;margin-left:auto;">${avanzCount}</span>
            </button>
            <button type="button" class="kpi-diff-pill ${activeDiffFilters.includes('Trabocchetti') ? 'active' : ''}" data-diff="Trabocchetti" title="Filtra Casi di Esclusiva Pertinenza Medica">
              <span style="width:7px;height:7px;border-radius:999px;background:#f59e0b;display:inline-block;flex-shrink:0;"></span>
              <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Pertinenza Medica</span>
              <span style="font-family:var(--font-mono);font-size:0.72rem;opacity:0.85;margin-left:auto;">${trapCount}</span>
            </button>
          </div>
        </div>
      `;

      casesCounterEl.querySelectorAll('#kpiSubjectFilterGroup .kpi-subj-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.statssubj || 'Tutte';
          if (val === 'Tutte' || state.statsSubjectFilter === val) {
            state.statsSubjectFilters = [];
            state.statsSubjectFilter = 'Tutte';
          } else {
            state.statsSubjectFilters = [val];
            state.statsSubjectFilter = val;
          }
          state.chartDotConfirmedId = null;
          renderStatsDashboard();
        });
      });

      casesCounterEl.querySelectorAll('.kpi-diff-grid .kpi-diff-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.diff || 'Tutto';
          if (val === 'Tutti' || val === 'Tutto' || state.statsDifficultyFilter === val) {
            state.statsDifficultyFilters = [];
            state.statsDifficultyFilter = 'Tutto';
          } else {
            state.statsDifficultyFilters = [val];
            state.statsDifficultyFilter = val;
          }
          state.chartDotConfirmedId = null;
          renderStatsDashboard();
        });
      });
    }

    const trendTitle = document.getElementById('trendChartTitle');
    if (trendTitle) {
      const diffLabel = activeDiffFilters.length > 0 ? activeDiffFilters.map(formatStatsDiffFilterLabel).join(', ') : 'Tutte le Difficoltà';
      trendTitle.textContent = activeSubjFilters.length === 0
        ? `📈 Curva di Miglioramento (${diffLabel})`
        : `📈 Curva: ${activeSubjFilters.join(', ')} (${diffLabel})`;
    }

    const trendSub = document.getElementById('trendChartSubtitle');
    if (trendSub) {
      trendSub.textContent = `Mostrati ${chartData.length} tentativi nel tempo • Nodi colorati per Difficoltà • Passa con il mouse per il dettaglio`;
    }

    const trendPill = document.getElementById('trendImprovementPill');
    if (trendPill) {
      trendPill.textContent = `Evoluzione: ${trendSign} pt`;
      trendPill.style.color = trendDiff >= 0 ? '#34d399' : '#fbbf24';
    }

    // Rendering Grafico SVG con Fixed Left Y-Axis e Scrollable Plot Area
    const trendContainerEl = document.getElementById('generalTrendChartContainer');
    const zoom = state.chartZoomLevel || 1;
    const zoomLabelEl = document.getElementById('chartZoomLabel');
    const btnZoomOut = document.getElementById('btnChartZoomOut');
    const btnZoomIn = document.getElementById('btnChartZoomIn');
    if (zoomLabelEl) zoomLabelEl.textContent = `${Math.round(zoom * 100)}%`;
    if (btnZoomOut) btnZoomOut.disabled = zoom <= 1;
    if (btnZoomIn) btnZoomIn.disabled = zoom >= 3;

    const existingPlotScroll = document.getElementById('trendChartPlotScroll');
    const prevScrollRatio = existingPlotScroll && (existingPlotScroll.scrollWidth - existingPlotScroll.clientWidth) > 10
      ? existingPlotScroll.scrollLeft / (existingPlotScroll.scrollWidth - existingPlotScroll.clientWidth)
      : null;

    const yAxisW = 48;
    const containerW = trendContainerEl && trendContainerEl.clientWidth > 140 ? Math.round(trendContainerEl.clientWidth - yAxisW) : 720;
    const isMobile = window.innerWidth <= 768;
    const pointSpacing = isMobile ? 58 : 64;
    const minSpacingThreshold = isMobile ? 4 : 10;
    const minSpacingW = chartData.length > minSpacingThreshold ? chartData.length * pointSpacing : 0;
    const baseW = Math.max(containerW, minSpacingW);
    const chartW = Math.round(baseW * zoom);
    const chartH = 240;
    const padL = 16;
    const padR = 24;
    const padT = 22;
    const padB = 44; // Spazio per Nome Caso e Data "GG/MM/AA"
    const plotW = chartW - padL - padR;
    const plotH = chartH - padT - padB;

    if (chartData.length === 0) {
      document.getElementById('generalTrendChartContainer').innerHTML = `
        <div style="width:100%;padding:2.5rem;text-align:center;color:var(--text-muted);font-size:0.88rem;">
          Nessun tentativo registrato per i filtri attivi (Materie: <strong>${activeSubjFilters.length > 0 ? activeSubjFilters.join(', ') : 'Tutte'}</strong>, Difficoltà: <strong>${activeDiffFilters.length > 0 ? activeDiffFilters.map(formatStatsDiffFilterLabel).join(', ') : 'Tutte'}</strong>).
        </div>
      `;

      } else {
      // Quando c'è 1 solo caso svolto nel grafico, farlo partire sempre dall'asse delle Y (x = padL)
      const coords = chartData.map((d, idx) => {
        const x = chartData.length === 1 ? padL : padL + (idx / (chartData.length - 1)) * plotW;
        const y = padT + plotH - (Math.max(0, Math.min(100, d.score)) / 100) * plotH;
        return { x, y, d };
      });

      const polylinePoints = coords.map(c => `${c.x},${c.y}`).join(' ');
      const areaPoints = coords.length === 1
        ? `${padL},${padT + plotH} ${padL},${coords[0].y} ${padL + 25},${padT + plotH}`
        : `${coords[0].x},${padT + plotH} ${polylinePoints} ${coords[coords.length - 1].x},${padT + plotH}`;

      const trendY1 = padT + plotH - (firstAvg / 100) * plotH;
      const trendY2 = padT + plotH - (secondAvg / 100) * plotH;

      document.getElementById('generalTrendChartContainer').innerHTML = `
        <svg class="trend-chart-yaxis" viewBox="0 0 ${yAxisW} ${chartH}" width="${yAxisW}" height="${chartH}" preserveAspectRatio="none">
          <rect x="0" y="0" width="${yAxisW}" height="${chartH}" fill="var(--bg-card)"/>
          <line x1="${yAxisW - 1}" y1="${padT}" x2="${yAxisW - 1}" y2="${padT + plotH}" stroke="#334155" stroke-width="1"/>
          ${[0, 25, 50, 75, 100].map(val => {
            const y = padT + plotH - (val / 100) * plotH;
            return `<text x="38" y="${y + 4}" text-anchor="end" fill="#64748b" font-size="11" font-family="monospace">${val}</text>`;
          }).join('')}
        </svg>
        <div class="trend-chart-plot-scroll" id="trendChartPlotScroll">
          <svg viewBox="0 0 ${chartW} ${chartH}" width="${chartW}" height="${chartH}" preserveAspectRatio="xMinYMid meet" style="width:${chartW}px;height:${chartH}px;display:block;flex-shrink:0;">
            <defs>
              <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.35"/>
                <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0.02"/>
              </linearGradient>
            </defs>
            ${[0, 25, 50, 75, 100].map(val => {
              const y = padT + plotH - (val / 100) * plotH;
              return `<line x1="${padL}" y1="${y}" x2="${chartW - padR}" y2="${y}" stroke="#1e293b" stroke-dasharray="${val === 75 ? '4,3' : 'none'}"/>`;
            }).join('')}

            <!-- Area & Linea di Evoluzione -->
            <polygon points="${areaPoints}" fill="url(#scoreAreaGrad)"/>
            ${coords.length > 1 ? `<line x1="${coords[0].x}" y1="${trendY1}" x2="${coords[coords.length - 1].x}" y2="${trendY2}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="5,4"/>` : ''}
            ${coords.length > 1 ? `<polyline points="${polylinePoints}" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` : ''}

            <!-- Nodi del grafico colorati RIGOROSAMENTE in base alla difficoltà del singolo tentativo -->
            ${coords.map((c, idx) => {
              const isSelected = (state.selectedChartAttemptId && c.d.id === state.selectedChartAttemptId)
                || (state.selectedChartCaseId && c.d.caseId === state.selectedChartCaseId && state.selectedChartAttemptNumber && c.d.attemptNumber === state.selectedChartAttemptNumber)
                || (!state.selectedChartAttemptNumber && !state.selectedChartAttemptId && state.selectedChartCaseId && c.d.caseId === state.selectedChartCaseId);
              const nodeDiff = c.d.difficulty || 'Base';
              // Colore basato sulla difficoltà
              const dotColor = (typeof getDifficultyOptionBColor === 'function') ? getDifficultyOptionBColor(nodeDiff) : (nodeDiff === 'Intermedio' ? '#cbd5e1' : (nodeDiff === 'Avanzato' ? '#fbbf24' : '#cd7f32'));
              const isFirst = coords.length > 1 && idx === 0;
              const isLast = coords.length > 1 && idx === coords.length - 1;
              const labelAnchor = isFirst || coords.length === 1 ? 'start' : (isLast ? 'end' : 'middle');
              const labelX = isFirst || coords.length === 1 ? padL : (isLast ? c.x + 4 : c.x);
              const nodeDispCode = getCaseDisplayCode(c.d.caseId, c.d.subject);

              return `
                <g class="chart-point-node" data-caseid="${c.d.caseId}" data-node-idx="${idx}" data-attempt-id="${c.d.id || ''}" data-attempt-num="${c.d.attemptNumber || ''}">
                  <circle cx="${c.x}" cy="${c.y}" r="15" fill="transparent"/>
                  ${isSelected ? `<circle cx="${c.x}" cy="${c.y}" r="12" fill="none" stroke="${dotColor}" stroke-width="2.2" stroke-dasharray="3,2"/>` : ''}
                  <circle class="point-ring" cx="${c.x}" cy="${c.y}" r="${isSelected ? '7' : '5.5'}" fill="${dotColor}" stroke="#0f172a" stroke-width="2"/>
                  <!-- Punteggio sopra al nodo in centesimi -->
                  <text x="${labelX}" y="${c.y - 12}" text-anchor="${labelAnchor}" fill="${isSelected ? '#ffffff' : '#e2e8f0'}" font-size="10" font-weight="bold" font-family="monospace">${c.d.score}</text>
                  <!-- Nome del caso clinico -->
                  <text x="${labelX}" y="${chartH - 20}" text-anchor="${labelAnchor}" fill="${isSelected ? '#38bdf8' : '#94a3b8'}" font-size="10" font-weight="${isSelected ? 'bold' : 'normal'}" font-family="monospace">${nodeDispCode}</text>
                  <!-- Data del tentativo nel formato GG/MM/AA -->
                  <text x="${labelX}" y="${chartH - 6}" text-anchor="${labelAnchor}" fill="#64748b" font-size="9" font-family="monospace">${c.d.date || '—'}</text>
                </g>
              `;
            }).join('')}
          </svg>
        </div>
      `;

      // Abilita Drag-to-Scroll orizzontale su mouse e touch per navigazione fluida
      const plotScrollEl = document.getElementById('trendChartPlotScroll');
      if (plotScrollEl) {
        // Ripristina proporzionalmente la posizione di scorrimento se si è zoomato
        if (prevScrollRatio !== null && (plotScrollEl.scrollWidth - plotScrollEl.clientWidth) > 10) {
          plotScrollEl.scrollLeft = Math.round(prevScrollRatio * (plotScrollEl.scrollWidth - plotScrollEl.clientWidth));
        }

        let isDown = false;
        let startX = 0;
        let scrollLeft = 0;

        plotScrollEl.addEventListener('mousedown', (e) => {
          isDown = true;
          plotScrollEl.style.cursor = 'grabbing';
          startX = e.pageX - plotScrollEl.offsetLeft;
          scrollLeft = plotScrollEl.scrollLeft;
        });

        plotScrollEl.addEventListener('mouseleave', () => {
          isDown = false;
          plotScrollEl.style.cursor = '';
        });

        plotScrollEl.addEventListener('mouseup', () => {
          isDown = false;
          plotScrollEl.style.cursor = '';
        });

        plotScrollEl.addEventListener('mousemove', (e) => {
          if (!isDown) return;
          e.preventDefault();
          const x = e.pageX - plotScrollEl.offsetLeft;
          const walk = (x - startX) * 1.5;
          plotScrollEl.scrollLeft = scrollLeft - walk;
        });

        // Gestione Pinch-to-Zoom a 2 dita su touchscreen mobile
        let initialPinchDist = 0;
        let pinchStartZoom = 1;

        plotScrollEl.addEventListener('touchstart', (e) => {
          if (e.touches.length === 2) {
            initialPinchDist = Math.hypot(
              e.touches[0].pageX - e.touches[1].pageX,
              e.touches[0].pageY - e.touches[1].pageY
            );
            pinchStartZoom = state.chartZoomLevel || 1;
          }
        }, { passive: true });

        plotScrollEl.addEventListener('touchmove', (e) => {
          if (e.touches.length === 2 && initialPinchDist > 10) {
            const currentDist = Math.hypot(
              e.touches[0].pageX - e.touches[1].pageX,
              e.touches[0].pageY - e.touches[1].pageY
            );
            const scale = currentDist / initialPinchDist;
            let targetZoom = pinchStartZoom;
            if (scale > 1.35) targetZoom = Math.min(3, +(pinchStartZoom + 0.5).toFixed(1));
            else if (scale < 0.75) targetZoom = Math.max(1, +(pinchStartZoom - 0.5).toFixed(1));

            if (targetZoom !== state.chartZoomLevel) {
              state.chartZoomLevel = targetZoom;
              initialPinchDist = currentDist;
              pinchStartZoom = targetZoom;
              renderStatsDashboard();
            }
          }
        }, { passive: true });

        plotScrollEl.addEventListener('touchend', (e) => {
          if (e.touches.length < 2) {
            initialPinchDist = 0;
          }
        }, { passive: true });
      }

      // Gestione Tooltip e Click sui nodi del grafico
      const tooltipEl = document.getElementById('chartNodeTooltip');
      const updateTooltipPos = (e) => {
        if (!tooltipEl) return;
        const pad = 12;
        let left = e.clientX + pad;
        let top = e.clientY + pad;
        if (left + 290 > window.innerWidth) left = e.clientX - 290 - pad;
        if (top + 160 > window.innerHeight) top = e.clientY - 160 - pad;
        tooltipEl.style.left = `${Math.max(10, left)}px`;
        tooltipEl.style.top = `${Math.max(10, top)}px`;
      };

      document.querySelectorAll('#generalTrendChartContainer .chart-point-node').forEach((node) => {
        node.style.cursor = 'pointer';
        const nodeIdx = parseInt(node.dataset.nodeIdx, 10);
        const item = chartData[nodeIdx];
        if (!item) return;

        const dbCase = window.CLINICAL_CASES_DB?.find(c => c.id === item.caseId);
        const itemDispCode = getCaseDisplayCode(dbCase || item.caseId, item.subject);
        const titleText = dbCase ? dbCase.title : (item.demoTitle || itemDispCode);
        const attNum = item.attemptNumber || 1;
        const diffLabel = item.difficulty || 'Base';
        const diffColor = (typeof getDifficultyOptionBColor === 'function') ? getDifficultyOptionBColor(diffLabel) : (diffLabel === 'Intermedio' ? '#cbd5e1' : (diffLabel === 'Avanzato' ? '#fbbf24' : '#cd7f32'));
        const scoreColor = (typeof getScoreEvaluationColor === 'function') ? getScoreEvaluationColor(item.score, diffLabel) : (item.score >= 70 ? '#34d399' : (item.score >= 50 ? '#fbbf24' : '#f87171'));

        node.addEventListener('mouseenter', (e) => {
          if (!tooltipEl) return;
          tooltipEl.style.display = 'block';
          tooltipEl.innerHTML = `
            <span class="chart-node-tooltip-title">${itemDispCode}: ${titleText}</span>
            <div class="chart-node-tooltip-row">
              <span style="color:var(--text-muted);">Punteggio:</span>
              <strong style="color:${scoreColor};">${item.score}/100</strong>
            </div>
            <div class="chart-node-tooltip-row">
              <span style="color:var(--text-muted);">Difficoltà:</span>
              <strong style="color:${diffColor};">${diffLabel}</strong>
            </div>
            <div class="chart-node-tooltip-row">
              <span style="color:var(--text-muted);">Tentativo:</span>
              <strong>Tentativo ${attNum}</strong>
            </div>
            <div class="chart-node-tooltip-row">
              <span style="color:var(--text-muted);">Data:</span>
              <strong style="color:#94a3b8;">${item.date || '—'}</strong>
            </div>
            <div style="margin-top:0.35rem;padding-top:0.35rem;border-top:1px solid rgba(255,255,255,0.08);font-size:0.72rem;color:#38bdf8;text-align:right;">
              👆 Clicca per selezionare • Doppio clic per aprire il Tentativo ${attNum} →
            </div>
          `;
          updateTooltipPos(e);
        });

        node.addEventListener('mousemove', updateTooltipPos);

        node.addEventListener('mouseleave', () => {
          if (tooltipEl) tooltipEl.style.display = 'none';
        });

        node.addEventListener('click', (e) => {
          e.stopPropagation();
          if (tooltipEl) tooltipEl.style.display = 'none';
          const scrollEl = document.getElementById('trendChartPlotScroll');
          const curScroll = scrollEl ? scrollEl.scrollLeft : 0;
          state.selectedChartCaseId = item.caseId;
          state.selectedChartAttemptId = item.id || null;
          state.selectedChartAttemptNumber = item.attemptNumber || null;
          try {
            sessionStorage.setItem('logosim_stats_selected_case_id', item.caseId);
            sessionStorage.setItem('logosim_stats_selected_attempt_id', item.id || '');
            if (item.attemptNumber) sessionStorage.setItem('logosim_stats_selected_attempt_num', item.attemptNumber);
          } catch (err) {}
          renderStatsDashboard();
          const newScrollEl = document.getElementById('trendChartPlotScroll');
          if (newScrollEl && curScroll > 0) newScrollEl.scrollLeft = curScroll;
        });

        node.addEventListener('dblclick', (e) => {
          e.stopPropagation();
          if (tooltipEl) tooltipEl.style.display = 'none';
          state.selectedChartCaseId = item.caseId;
          state.selectedChartAttemptId = item.id || null;
          state.selectedChartAttemptNumber = item.attemptNumber || null;
          openCaseFromStats(item.caseId, 'corrections', item);
        });
      });
    }

    // Render Selected Case Quick-Review Bar below the chart (colorato con la difficoltà)
    const selectedCaseBar = document.getElementById('selectedChartCaseBar');
    if (selectedCaseBar) {
      let selEntry = null;
      if (state.selectedChartAttemptId) {
        selEntry = chartData.find(d => d.id === state.selectedChartAttemptId);
      }
      if (!selEntry && state.selectedChartCaseId && state.selectedChartAttemptNumber) {
        selEntry = chartData.find(d => d.caseId === state.selectedChartCaseId && d.attemptNumber === state.selectedChartAttemptNumber);
      }
      if (!selEntry && state.selectedChartCaseId) {
        selEntry = chartData.find(d => d.caseId === state.selectedChartCaseId);
      }
      if (!selEntry) {
        selEntry = chartData[chartData.length - 1] || chartData[0];
      }
      const dbCase = selEntry ? window.CLINICAL_CASES_DB.find(c => c.id === selEntry.caseId) : null;
      const selDispCode = selEntry ? getCaseDisplayCode(dbCase || selEntry.caseId, selEntry.subject) : '';
      const selTitle = dbCase ? dbCase.title : (selEntry?.demoTitle || selDispCode || '');
      if (selEntry && selTitle) {
        const selDiff = selEntry.difficulty || 'Base';
        const diffColor = (typeof getDifficultyOptionBColor === 'function') ? getDifficultyOptionBColor(selDiff) : (selDiff === 'Intermedio' ? '#cbd5e1' : (selDiff === 'Avanzato' ? '#fbbf24' : '#cd7f32'));
        const scoreColor = (typeof getScoreEvaluationColor === 'function') ? getScoreEvaluationColor(selEntry.score, selDiff) : (selEntry.score >= 70 ? '#34d399' : (selEntry.score >= 50 ? '#fbbf24' : '#f87171'));
        
        // Calcola nota dinamica del tutor con andamento cumulativo fino a questo punto
        const entryIdx = chartData.findIndex(d => 
          (selEntry.id && d.id === selEntry.id) || 
          (d.caseId === selEntry.caseId && d.attemptNumber === selEntry.attemptNumber && d.date === selEntry.date)
        );
        const currentIdx = entryIdx !== -1 ? entryIdx : chartData.length - 1;
        const historyUpToNow = chartData.slice(0, currentIdx + 1);
        const curAvg = Math.round(historyUpToNow.reduce((s, d) => s + (Number(d.score) || 0), 0) / historyUpToNow.length);

        let trendPrefix = '';
        if (currentIdx === 0) {
          trendPrefix = `<strong style="color:#38bdf8;">📌 Caso iniziale</strong> (media di partenza: <strong>${selEntry.score}/100</strong>)`;
        } else {
          const prevHistory = chartData.slice(0, currentIdx);
          const prevAvg = Math.round(prevHistory.reduce((s, d) => s + (Number(d.score) || 0), 0) / prevHistory.length);
          const delta = curAvg - prevAvg;

          const prevSameCase = prevHistory.filter(d => d.caseId === selEntry.caseId);
          let retestNote = '';
          if (prevSameCase.length > 0) {
            const lastSame = prevSameCase[prevSameCase.length - 1];
            const diffSame = selEntry.score - lastSame.score;
            if (diffSame > 0) {
              retestNote = `; +${diffSame} pt rispetto al tentativo precedente`;
            } else if (diffSame < 0) {
              retestNote = `; ${diffSame} pt rispetto al tentativo precedente`;
            }
          }

          if (delta > 0) {
            trendPrefix = `<strong style="color:#34d399;">📈 Ha alzato la media a ${curAvg}/100</strong> (+${delta} pt${retestNote})`;
          } else if (delta < 0) {
            trendPrefix = `<strong style="color:#f87171;">📉 Ha abbassato la media a ${curAvg}/100</strong> (${delta} pt${retestNote})`;
          } else {
            trendPrefix = `<strong style="color:#fbbf24;">📊 Mantiene la media a ${curAvg}/100</strong> (stabile${retestNote})`;
          }
        }

        let clinicalContent = selEntry.coachNote || selEntry.shortSummary || '';
        if (typeof window.sanitizeUiTriageText === 'function') {
          clinicalContent = window.sanitizeUiTriageText(clinicalContent);
        }
        clinicalContent = clinicalContent
          .replace(/^(?:Caso\s+di\s+Esclusiva\s+Pertinenza\s+Medica|Quadro\s+di\s+Esclusiva\s+Pertinenza\s+Medica)\s+che\s+ha\s+abbassato\s+temporaneamente\s+la\s+media:\s*/i, '')
          .replace(/^Questo caso ha abbassato leggermente la media ma rappresenta un ottimo spunto di crescita:\s*/i, '')
          .replace(/^Notevole progresso al secondo tentativo!\s*/i, 'Progresso notevole al secondo tentativo: ');

        if (clinicalContent.length > 0) {
          clinicalContent = clinicalContent.charAt(0).toUpperCase() + clinicalContent.slice(1);
        } else {
          clinicalContent = selEntry.score >= 75
            ? 'Ottima prova clinica! Puoi riaprire questo caso in qualsiasi momento per ripassare i referti strumentali e la formulazione tecnica.'
            : 'Questo caso rappresenta un ottimo spunto di crescita: riaprilo nel simulatore per rivedere con calma i passaggi chiave col Tutor.';
        }

        const dynamicNoteText = `${trendPrefix} — ${clinicalContent}`;

        selectedCaseBar.innerHTML = `
          <div style="flex:1;min-width:0;">
            <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:nowrap;margin-bottom:0.32rem;overflow:hidden;">
              <span class="q-number" style="background:rgba(14,165,233,0.18);border-color:rgba(14,165,233,0.4);color:#38bdf8;flex-shrink:0;">Caso: ${selDispCode}${selEntry.attemptNumber ? ` (Tentativo ${selEntry.attemptNumber})` : ''}</span>
              <span class="meta-pill diff-tag-${selDiff}">${selDiff}</span>
              <strong style="font-size:0.94rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${selTitle}</strong>
              <span style="font-family:var(--font-mono);font-size:0.86rem;font-weight:700;color:${scoreColor};flex-shrink:0;">(${selEntry.score}/100)</span>
            </div>
            <p style="font-size:0.86rem;color:var(--text-secondary);line-height:1.5;margin:0;">
              💡 <strong>Nota del Tutor:</strong> ${dynamicNoteText}
            </p>
          </div>
          <button type="button" id="btnOpenSelectedChartCase" class="btn btn-primary btn-sm" style="white-space:nowrap;flex-shrink:0;">
            📋 Rileggi correzioni →
          </button>
        `;
        const openBtn = document.getElementById('btnOpenSelectedChartCase');
        if (openBtn) {
          openBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openCaseFromStats(selEntry.caseId, 'corrections', selEntry);
          });
        }
        selectedCaseBar.style.cursor = 'pointer';
        selectedCaseBar.title = 'Clicca per aprire la correzione del caso selezionato';
        selectedCaseBar.onclick = (e) => {
          if (selEntry) {
            openCaseFromStats(selEntry.caseId, 'corrections', selEntry);
          }
        };
      } else {
        selectedCaseBar.innerHTML = '';
      }
    }

    // 3. Render Traps Donut Gauge & Competenze Trasversali (#trapsDonutChartContainer)
    const trapsChartContainer = document.getElementById('trapsDonutChartContainer');
    const radius = 40;
    const circum = 2 * Math.PI * radius;
    const caughtDash = totalCases > 0 ? (trapRate / 100) * circum : 0;
    const avgQ1All = totalCases > 0 ? Math.round(diffFilteredData.reduce((s, d) => s + (d.q1 ?? d.score), 0) / totalCases) : 0;
    const avgQ2All = totalCases > 0 ? Math.round(diffFilteredData.reduce((s, d) => s + (d.q2 ?? d.score), 0) / totalCases) : 0;
    const avgQ3All = totalCases > 0 ? Math.round(diffFilteredData.reduce((s, d) => s + (d.q3 ?? d.score), 0) / totalCases) : 0;

    const trapCasePool = (window.CLINICAL_CASES_DB || []).filter(c => c.isTrap);
    const trapTargetCodes = trapCasePool.length > 0
      ? trapCasePool.map(c => c.id)
      : ['DEG-03', 'ORL-03', 'AUD-03', 'DIAG-03'];
    const trapPillsHtml = trapTargetCodes.map(code => {
      const tItem = data.find(d => d.caseId === code);
      const dispCode = getCaseDisplayCode(code);
      const caught = tItem ? tItem.trapCaught : null;
      const isEncountered = Boolean(tItem);
      const bg = !isEncountered ? '#1e293b' : (caught ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)');
      const border = !isEncountered ? '#334155' : (caught ? '#10b981' : '#ef4444');
      const color = !isEncountered ? '#94a3b8' : (caught ? '#34d399' : '#f87171');
      const icon = !isEncountered ? '○' : (caught ? '✓' : '⚠️');
      return `<span style="display:inline-flex;align-items:center;gap:0.25rem;font-size:0.7rem;font-family:var(--font-mono);padding:0.2rem 0.45rem;border-radius:4px;background:${bg};border:1px solid ${border};color:${color};white-space:nowrap;">
        ${icon} ${dispCode}
      </span>`;
    }).join('');

    if (trapsChartContainer) {
      trapsChartContainer.innerHTML = `
        <!-- PIANO SUPERIORE: Grafico Percentuale Esclusiva Pertinenza Medica & Riepilogo Triage -->
        <div class="traps-overview-box">
          <svg viewBox="0 0 115 115" class="traps-donut-gauge" style="width:98px;height:98px;flex-shrink:0;">
            <circle cx="57.5" cy="57.5" r="${radius}" fill="none" stroke="#f59e0b" stroke-width="12" opacity="0.28"/>
            <circle cx="57.5" cy="57.5" r="${radius}" fill="none" stroke="#10b981" stroke-width="12"
              stroke-dasharray="${caughtDash} ${circum}" transform="rotate(-90 57.5 57.5)" stroke-linecap="round"/>
            <text x="57.5" y="64" text-anchor="middle" fill="#f8fafc" font-size="20" font-weight="bold" font-family="monospace">${trapRate}%</text>
          </svg>
          <div class="traps-overview-content" style="flex:1;min-width:0;">
            <div class="traps-overview-header" style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;margin-bottom:0.2rem;">
              <strong style="font-size:0.86rem;color:var(--text-primary);">🩺 Triage & Limiti di Competenza</strong>
              <span style="font-family:var(--font-mono);font-size:0.78rem;font-weight:700;color:#34d399;white-space:nowrap;flex-shrink:0;">${trapsCaughtCount}/${trapsList.length} individuati</span>
            </div>
            <p style="font-size:0.76rem;color:var(--text-secondary);line-height:1.35;margin:0 0 0.4rem 0;">
              Prontezza nel fermarsi davanti a Red Flags mediche/chirurgiche ed evitare manovre improprie:
            </p>
            <div class="traps-pills-row" style="display:flex;gap:0.35rem;flex-wrap:nowrap;overflow-x:auto;">${trapPillsHtml}</div>
          </div>
        </div>

        <!-- PIANO INFERIORE: Competenze Cliniche Trasversali -->
        <div class="traps-competencies-box">
          <div class="traps-competencies-header" style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;">
            <strong style="font-size:0.86rem;color:var(--text-primary);">🧠 Competenze Cliniche Trasversali (Media Pilastri)</strong>
            <span style="font-size:0.72rem;color:var(--text-muted);font-family:var(--font-mono);flex-shrink:0;">Su tutti i casi</span>
          </div>

          <div class="traps-competency-item">
            <div class="traps-competency-item-header" style="display:flex;justify-content:space-between;gap:0.4rem;font-size:0.76rem;margin-bottom:0.18rem;">
              <span style="color:var(--text-secondary);">1. Fisiopatologia, Anatomia & Nervi Cranici</span>
              <strong style="font-family:var(--font-mono);color:#38bdf8;flex-shrink:0;">${avgQ1All}/100</strong>
            </div>
            <div style="width:100%;height:8px;background:#1e293b;border-radius:999px;overflow:hidden;">
              <div style="width:${avgQ1All}%;height:100%;background:linear-gradient(90deg,#0284c7,#38bdf8);border-radius:999px;"></div>
            </div>
          </div>

          <div class="traps-competency-item">
            <div class="traps-competency-item-header" style="display:flex;justify-content:space-between;gap:0.4rem;font-size:0.76rem;margin-bottom:0.18rem;">
              <span style="color:var(--text-secondary);">2. Lettura Strumentale & Parametri Quantitativi</span>
              <strong style="font-family:var(--font-mono);color:#818cf8;flex-shrink:0;">${avgQ2All}/100</strong>
            </div>
            <div style="width:100%;height:8px;background:#1e293b;border-radius:999px;overflow:hidden;">
              <div style="width:${avgQ2All}%;height:100%;background:linear-gradient(90deg,#6366f1,#818cf8);border-radius:999px;"></div>
            </div>
          </div>

          <div class="traps-competency-item">
            <div class="traps-competency-item-header" style="display:flex;justify-content:space-between;gap:0.4rem;font-size:0.76rem;margin-bottom:0.18rem;">
              <span style="color:var(--text-secondary);">3. Piano Riabilitativo & Triage di Sicurezza</span>
              <strong style="font-family:var(--font-mono);color:#34d399;flex-shrink:0;">${avgQ3All}/100</strong>
            </div>
            <div style="width:100%;height:8px;background:#1e293b;border-radius:999px;overflow:hidden;">
              <div style="width:${avgQ3All}%;height:100%;background:linear-gradient(90deg,#059669,#34d399);border-radius:999px;"></div>
            </div>
          </div>
        </div>
      `;
    }

    // 4. Render Elenco Trabocchetti sulla destra
    renderTrapsEncounteredList();

    // 5. Render Analisi Dettagliata per Singola Materia (#subjectsStatsGrid)
    const subjectsGridEl = document.getElementById('subjectsStatsGrid');
    if (subjectsGridEl) {
      subjectsGridEl.innerHTML = subjectsList.map(subj => {
        const m = subjMetrics[subj];
        const isBest = bestSubject === subj;
        const isWeak = weakestSubject === subj;
        const statusPill = isBest
          ? `<span class="meta-pill" style="border-color:rgba(234,179,8,0.5);color:#fde047;background:rgba(234,179,8,0.12);font-size:0.72rem;padding:0.2rem 0.5rem;">⭐ Migliore Materia</span>`
          : (isWeak ? `<span class="meta-pill" style="border-color:rgba(239,68,68,0.5);color:#fca5a5;background:rgba(239,68,68,0.12);font-size:0.72rem;padding:0.2rem 0.5rem;">⚠️ Da Ripassare</span>` : '');
        return `
          <div class="subject-stat-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
                <strong style="font-size:0.95rem;">${subj}</strong>
                ${statusPill}
              </div>
              <span style="font-family:var(--font-mono);font-weight:800;font-size:0.95rem;color:#38bdf8;">${m.count > 0 ? `${m.avg}/100` : 'N/D'}</span>
            </div>
            <div style="font-size:0.78rem;color:var(--text-muted);">
              Casi svolti: <strong>${m.count}</strong> • Spunti lessicali: <strong>${m.lexTotal}</strong>
            </div>

            <svg viewBox="0 0 240 105" style="width:100%;height:auto;background:#0b1324;border-radius:6px;padding:6px;">
              <text x="8" y="24" fill="#94a3b8" font-size="10" font-family="monospace">Nervi/Fisiop.</text>
              <rect x="88" y="14" width="120" height="11" rx="3" fill="#1e293b"/>
              <rect x="88" y="14" width="${(m.q1Avg / 100) * 120}" height="11" rx="3" fill="#38bdf8"/>
              <text x="212" y="23" fill="#cbd5e1" font-size="10" font-family="monospace">${m.q1Avg}</text>

              <text x="8" y="56" fill="#94a3b8" font-size="10" font-family="monospace">Strumentale</text>
              <rect x="88" y="46" width="120" height="11" rx="3" fill="#1e293b"/>
              <rect x="88" y="46" width="${(m.q2Avg / 100) * 120}" height="11" rx="3" fill="#818cf8"/>
              <text x="212" y="55" fill="#cbd5e1" font-size="10" font-family="monospace">${m.q2Avg}</text>

              <text x="8" y="88" fill="#94a3b8" font-size="10" font-family="monospace">Riabilitativo</text>
              <rect x="88" y="78" width="120" height="11" rx="3" fill="#1e293b"/>
              <rect x="88" y="78" width="${(m.q3Avg / 100) * 120}" height="11" rx="3" fill="#34d399"/>
              <text x="212" y="87" fill="#cbd5e1" font-size="10" font-family="monospace">${m.q3Avg}</text>
            </svg>

            <button type="button" class="btn btn-secondary btn-sm btn-practice-subject" data-subj="${subj}" style="width:100%;margin-top:0.65rem;display:inline-flex;align-items:center;justify-content:center;gap:0.4rem;font-size:0.78rem;">
              <span>⚙️ Configura sessione per ${subj} →</span>
            </button>
          </div>
        `;
      }).join('');

      subjectsGridEl.querySelectorAll('.btn-practice-subject').forEach(btn => {
        btn.addEventListener('click', () => {
          const targetSubj = btn.dataset.subj;
          if (targetSubj) {
            state.selectedSubjects = [targetSubj];
            state.selectedSubject = targetSubj;
            subjectBtns.forEach(b => {
              b.classList.toggle('active', b.dataset.subject === targetSubj);
            });
            renderCaseList();
          }
          switchMainView('simulator');
          setSimulatorSubView('setup');
          smoothScrollToTop();
        });
      });
    }

        function formatSubjectHighlight(subj) {
      if (!subj || subj === 'N/D') return subj || '';
      const s = String(subj).trim();
      if (s === 'Deglutologia') {
        return `<span class="stat-highlight-badge subj-deglutologia" style="display:inline-block;padding:0.06rem 0.42rem;border-radius:4px;font-weight:700;font-size:0.86em;background:rgba(20,184,166,0.16);color:#2dd4bf;border:1px solid rgba(45,212,191,0.35);">Deglutologia</span>`;
      }
      if (s === 'Audiologia') {
        return `<span class="stat-highlight-badge subj-audiologia" style="display:inline-block;padding:0.06rem 0.42rem;border-radius:4px;font-weight:700;font-size:0.86em;background:rgba(168,85,247,0.16);color:#c084fc;border:1px solid rgba(192,132,252,0.35);">Audiologia</span>`;
      }
      if (s === 'Otorinolaringoiatria' || s === 'ORL & Voce' || s === 'ORL') {
        return `<span class="stat-highlight-badge subj-orl" style="display:inline-block;padding:0.06rem 0.42rem;border-radius:4px;font-weight:700;font-size:0.86em;background:rgba(249,115,22,0.16);color:#fb923c;border:1px solid rgba(251,146,60,0.35);">${s}</span>`;
      }
      if (s === 'Diagnostica per Immagini') {
        return `<span class="stat-highlight-badge subj-diagnostica" style="display:inline-block;padding:0.06rem 0.42rem;border-radius:4px;font-weight:700;font-size:0.86em;background:rgba(236,72,153,0.16);color:#f472b6;border:1px solid rgba(244,114,182,0.35);">Diagnostica per Immagini</span>`;
      }
      return `<strong style="color:var(--text-primary);">${s}</strong>`;
    }

    function formatDifficultyHighlight(diff) {
      if (!diff) return '';
      const d = String(diff).replace(/['"]/g, '').trim();
      if (d === 'Base') {
        return `<span class="stat-highlight-badge diff-tag-Base" style="display:inline-block;padding:0.06rem 0.42rem;border-radius:4px;font-weight:700;font-size:0.86em;background:rgba(205,127,50,0.15);color:#cd7f32;border:1px solid rgba(205,127,50,0.4);">Base</span>`;
      }
      if (d === 'Intermedio') {
        return `<span class="stat-highlight-badge diff-tag-Intermedio" style="display:inline-block;padding:0.06rem 0.42rem;border-radius:4px;font-weight:700;font-size:0.86em;background:rgba(148,163,184,0.15);color:#cbd5e1;border:1px solid rgba(148,163,184,0.4);">Intermedio</span>`;
      }
      if (d === 'Avanzato') {
        return `<span class="stat-highlight-badge diff-tag-Avanzato" style="display:inline-block;padding:0.06rem 0.42rem;border-radius:4px;font-weight:700;font-size:0.86em;background:rgba(245,158,11,0.15);color:#fbbf24;border:1px solid rgba(245,158,11,0.4);">Avanzato</span>`;
      }
      return `<strong style="color:var(--text-primary);">${d}</strong>`;
    }

    // 6. Render Consigli del Tutor Clinico (#tutorAdviceGrid)
    const adviceGridEl = document.getElementById('tutorAdviceGrid');
    if (adviceGridEl) {
      let subjAdviceTitle = '';
      let subjAdviceBody = '';
      let subjBorder = '#38bdf8';

      const weakSubjBadge = formatSubjectHighlight(fallbackWeakest);
      const baseDiffBadge = formatDifficultyHighlight('Base');
      const medDiffBadge = formatDifficultyHighlight('Intermedio');
      const advDiffBadge = formatDifficultyHighlight('Avanzato');

      const attemptsLabel = totalCases === 1 ? '1 tentativo' : `${totalCases} tentativi`;

      if (totalCases === 0) {
        subjBorder = '#38bdf8';
        subjAdviceTitle = 'Benvenuto nel Percorso Clinico';
        subjAdviceBody = 'Nessun caso ancora completato. Avvia la tua prima simulazione per ricevere consigli personalizzati su materie, lessico e triage.';
      } else if (avgScore < 50) {
        subjBorder = '#ef4444';
        subjAdviceTitle = `Priorità Didattica: Consolidare le Basi in ${weakSubjBadge}`;
        subjAdviceBody = `La media attuale è di <strong>${avgScore}/100</strong> su ${attemptsLabel}. Dobbiamo irrobustire il ragionamento anatomo-funzionale: ti consiglio di ripartire dagli scenari a livello ${baseDiffBadge} di ${weakSubjBadge}. Prima di impostare il piano di gestione, individua con rigore i segni clinici e i valori patologici nei referti.`;
      } else if (avgScore < 75) {
        subjBorder = '#f59e0b';
        subjAdviceTitle = `Crescita Metodologica: Precisione in ${weakSubjBadge}`;
        subjAdviceBody = `Media di <strong>${avgScore}/100</strong> su ${attemptsLabel}: l'impostazione clinica è promettente, ma serve maggiore incisività nell'analisi quantitativa. Nei prossimi casi di livello ${medDiffBadge}, correla sistematicamente il dato strumentale oggettivo (soglie, parametri acustici o gradienti) al razionale dell'intervento.`;
      } else {
        subjBorder = '#10b981';
        const bestSubjBadge = formatSubjectHighlight(bestSubject);
        subjAdviceTitle = allSubjectsAttempted && bestSubject ? `Eccellenza Clinica in ${bestSubjBadge}` : `Progressione Disciplinare Solida (${activeSubjects.length}/4 Materie)`;
        subjAdviceBody = `Media solida di <strong>${avgScore}/100</strong> su ${attemptsLabel}: dimostri lucidità diagnostica e ottimo rigore logico-argomentativo. Per consolidare la gestione dei quadri complessi e delle comorbilità, affronta ora le simulazioni a livello ${advDiffBadge}.`;
      }

      let lexAdviceTitle = '';
      let lexAdviceBody = '';
      if (totalCases === 0 || avgScore < 50 || totalLexUpgrades === 0) {
        lexAdviceTitle = 'Terminologia Clinica e Rigore Descrittivo';
        lexAdviceBody = 'In reparto e all\'esame il lessico è sostanza: sostituisci le formule generiche con le scale validate (PAS, Yale, parametri HRM) e gli eponimi ufficiali. Rileggi sempre con attenzione la formulazione del Tutor ad ogni debriefing.';
      } else {
        lexAdviceTitle = 'Padronanza Terminologica in Crescita';
        lexAdviceBody = `Hai integrato con successo <strong>${totalLexUpgrades} termini specialistici</strong> ed eponimi clinici nelle tue risposte. Consulta regolarmente il Quaderno Clinico per consolidare il linguaggio formale della documentazione sanitaria ospedaliera.`;
      }

      let trapAdviceTitle = '';
      let trapAdviceBody = '';
      let trapBorder = '#10b981';
      if (trapsList.length === 0) {
        trapAdviceTitle = 'Triage Deontologico: In attesa di Red Flags';
        trapAdviceBody = 'Non hai ancora affrontato casi con priorità medica o chirurgica. Ricorda la regola aurea: riconoscere tempestivamente i propri limiti di competenza e inviare allo specialista è il primo atto di tutela del paziente.';
      } else if (missedTraps > 0) {
        trapBorder = '#ef4444';
        trapAdviceTitle = `Attenzione al Triage: ${missedTraps} Red Flags Mancate (${trapsCaughtCount}/${trapsList.length})`;
        trapAdviceBody = `Hai mancato ${missedTraps} quadri di esclusiva competenza medica o chirurgica su ${trapsList.length}. Davanti a segnali critici (silenzio stroboscopico o acalasia idiopatica), la condotta più rigorosa è sospendere la riabilitazione e redigere subito l'invio specialistico.`;
      } else {
        trapAdviceTitle = `Lucidità Deontologica Impeccabile (${trapsCaughtCount}/${trapsList.length})`;
        trapAdviceBody = 'Ottima sensibilità di triage: hai distinto con lucidità quando avviare la riabilitazione logopedica e quando la priorità assoluta spettava all\'otorinolaringoiatra o al chirurgo.';
      }

      const advices = [
        {
          borderColor: subjBorder,
          badge: totalCases === 0 ? 'Andamento Disciplinare (In Attesa)' : `Andamento Disciplinare (${avgScore}/100)`,
          title: subjAdviceTitle,
          body: subjAdviceBody,
          actionSubj: fallbackWeakest !== 'N/D' ? fallbackWeakest : 'Deglutologia'
        },
        {
          borderColor: avgScore >= 70 ? '#818cf8' : '#f59e0b',
          badge: 'Evoluzione del Lessico Clinico',
          title: lexAdviceTitle,
          body: lexAdviceBody,
          actionSubj: 'Diagnostica per Immagini'
        },
        {
          borderColor: trapBorder,
          badge: `Occhio Clinico & Triage (${trapsCaughtCount}/${trapsList.length} individuati)`,
          title: trapAdviceTitle,
          body: trapAdviceBody,
          actionSubj: 'Deglutologia'
        }
      ];

      adviceGridEl.innerHTML = advices.map(a => `
        <div class="advice-card" style="border-left-color:${a.borderColor};">
          <div>
            <span class="q-number" style="margin-bottom:0.45rem;display:inline-block;">${a.badge}</span>
            <h4 style="font-size:0.96rem;margin-bottom:0.45rem;color:var(--text-primary);display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">${a.title}</h4>
            <p style="font-size:0.90rem;color:var(--text-secondary);line-height:1.55;margin:0;">${a.body}</p>
          </div>
        </div>
      `).join('');
    }

    // 7. Render Report Clinico-Didattico del Tutor (#tutorNarrativeReportContainer)
    const reportContainer = document.getElementById('tutorNarrativeReportContainer');
    if (reportContainer) {
      if (totalCases === 0) {
        reportContainer.innerHTML = `
          <div class="report-paragraph-card">
            <h4>👋 Diario Clinico — In attesa della prima sessione</h4>
            <p style="margin:0;font-size:0.90rem;line-height:1.6;color:var(--text-secondary);">
              Non hai ancora completato alcuna simulazione. Non appena invierai la tua prima valutazione, redigerò qui il bilancio analitico del tuo metodo: dal ragionamento anamnestico alla lettura strumentale, fino al triage di sicurezza e al lessico professionale.
            </p>
          </div>
        `;
      } else {
        let narrativeEval = '';
        if (avgScore < 50) {
          narrativeEval = `Nei <strong>${totalCases} casi affrontati</strong> mantieni una media di <strong>${avgScore}/100</strong>. Il percorso richiede una revisione metodologica: dedica più tempo all'anamnesi e ai test bedside per cogliere i nessi fisiopatologici prima di impostare la risposta.`;
        } else if (avgScore < 75) {
          narrativeEval = `Nei <strong>${totalCases} casi affrontati</strong> registri una media di <strong>${avgScore}/100</strong> (progressione recente: <strong style="color:#34d399;">${trendSign} punti</strong>). L'inquadramento clinico è solido; per salire di livello affina la quantificazione dei reperti strumentali e la coerenza del piano d'intervento.`;
        } else {
          narrativeEval = `Nei <strong>${totalCases} casi affrontati</strong> hai consolidato una media eccellente di <strong>${avgScore}/100</strong> (progressione recente: <strong style="color:#34d399;">${trendSign} punti</strong>). Dimostri una notevole maturità nell'integrare i dati anamnestici, l'esame obiettivo dei nervi cranici e la strategia terapeutica.`;
        }

        const weakSubjBadge = formatSubjectHighlight(fallbackWeakest);
        const bestSubjBadge = formatSubjectHighlight(bestSubject);

        let instrumentalReportText = '';
        if (avgScore < 50) {
          instrumentalReportText = `L'area disciplinare su cui concentrare il ripasso è ${weakSubjBadge} (media: <strong>${subjMetrics[fallbackWeakest]?.avg || 0}/100</strong>), con una lettura strumentale ferma a <strong>${avgQ2All}/100</strong>. Soffermati sul confronto sistematico tra valori patologici e intervalli fisiologici prima di scegliere il trattamento.`;
        } else if (allSubjectsAttempted && bestSubject) {
          instrumentalReportText = `La tua materia di punta è ${bestSubjBadge} (<strong>${subjMetrics[bestSubject]?.avg || 0}/100</strong>), con un'interpretazione strumentale solida del <strong>${avgQ2All}/100</strong>. Per un profilo clinico bilanciato, indirizza i prossimi casi su ${weakSubjBadge} (<strong>${subjMetrics[fallbackWeakest]?.avg || 0}/100</strong>).`;
        } else {
          instrumentalReportText = `Hai completato casi in <strong>${activeSubjects.length} delle 4 discipline</strong> con una media strumentale del <strong>${avgQ2All}/100</strong>. Svolgi almeno un caso in ciascuna materia per completare il quadro diagnostico e individuare la tua area di eccellenza.`;
        }

        const trapReportText = trapsList.length === 0
          ? 'Non hai ancora affrontato scenari con priorità medica o chirurgica urgente. Affronta nuovi casi per mettere alla prova il tuo occhio clinico sul triage.'
          : `Hai gestito <strong>${trapsList.length} scenari con Red Flags (${trapsCaughtCount} gestiti con successo, ${trapRate}%)</strong>. ${
              missedTraps > 0
                ? 'Ricorda che la deontologia precede la riabilitazione: di fronte a campanelli d\'allarme medici o chirurgici, l\'atto corretto non è riabilitare, ma disporre l\'invio specialistico immediato.'
                : 'Lucidità deontologica impeccabile: hai saputo tracciare con rigore il confine tra presa in carico logopedica e urgenza medica o chirurgica.'
            }`;

        const lexReportText = `Il Tutor ha rilevato <strong>${totalLexUpgrades} arricchimenti terminologici</strong> verso la <em>Formulazione Clinica Ufficiale</em>. Continua a consultare il tuo <strong>Quaderno Clinico</strong>: padroneggiare scale validate (PAS, Yale, HRM, SOVTE) ed eponimi è essenziale per redigere referti autorevoli e comunicare con l\'équipe medica.`;

        reportContainer.innerHTML = `
          <div class="report-paragraph-card" style="border-left-color:#38bdf8;">
            <h4>📈 Evoluzione del Rendimento Clinico</h4>
            <p style="margin:0;font-size:0.90rem;line-height:1.6;color:var(--text-secondary);">
              ${narrativeEval}
            </p>
          </div>
          <div class="report-paragraph-card" style="border-left-color:#818cf8;">
            <h4>🔬 Correlazione Strumentale & Bilancio Disciplinare</h4>
            <p style="margin:0;font-size:0.90rem;line-height:1.6;color:var(--text-secondary);">
              ${instrumentalReportText}
            </p>
          </div>
          <div class="report-paragraph-card" style="border-left-color:#f59e0b;">
            <h4>🩺 Maturità nel Triage e Invio Specialistico</h4>
            <p style="margin:0;font-size:0.90rem;line-height:1.6;color:var(--text-secondary);">
              ${trapReportText}
            </p>
          </div>
          <div class="report-paragraph-card" style="border-left-color:#34d399;">
            <h4>🗣️ Padronanza del Lessico Tecnico-Ufficiale</h4>
            <p style="margin:0;font-size:0.90rem;line-height:1.6;color:var(--text-secondary);">
              ${lexReportText}
            </p>
          </div>
        `;
      }
    }
  }

  function updateDemoSourceUI(toggleBtnId, badgeId, casesCount) {
    if (!window.DEV_MODE) {
      const toggleBtn = document.getElementById(toggleBtnId);
      if (toggleBtn) toggleBtn.style.setProperty('display', 'none', 'important');
      const headerBtn = document.getElementById('btnToggleEnvHeader');
      if (headerBtn) headerBtn.style.setProperty('display', 'none', 'important');
      const sourceBadge = document.getElementById(badgeId);
      if (sourceBadge) sourceBadge.style.setProperty('display', 'none', 'important');
      return;
    }
    const isDemo = state.useDemoStats;
    const toggleBtn = document.getElementById(toggleBtnId);
    if (toggleBtn) {
      toggleBtn.textContent = isDemo ? '🧬 Passa a Modalità Reale (PubMed)' : '👁️ Passa a Modalità Demo';
      toggleBtn.style.borderColor = isDemo ? '#38bdf8' : '#34d399';
      toggleBtn.style.color = isDemo ? '#38bdf8' : '#34d399';
    }
    const headerBtn = document.getElementById('btnToggleEnvHeader');
    const headerDot = document.getElementById('envHeaderStatusDot');
    const headerLbl = document.getElementById('envHeaderLabel');
    if (headerBtn && headerDot && headerLbl) {
      headerDot.style.background = isDemo ? '#fbbf24' : '#34d399';
      headerLbl.textContent = isDemo ? 'Modalità: Demo (16 Casi)' : 'Modalità: Reale (PubMed)';
      headerBtn.style.borderColor = isDemo ? 'rgba(251, 191, 36, 0.45)' : 'rgba(52, 211, 153, 0.45)';
    }
    const sourceBadge = document.getElementById(badgeId);
    if (sourceBadge) {
      sourceBadge.textContent = isDemo
        ? `Modalità Dati Demo (${casesCount} Casi Simulati)`
        : `Dati Reali PubMed (${casesCount} Casi Svolti)`;
      sourceBadge.style.color = isDemo ? '#fbbf24' : '#34d399';
    }
  }

  
  function getScoreEvaluationColor(score, diffLabel = null) {
    const s = Number(score ?? 0);
    const d = String(diffLabel || '').trim().toLowerCase();
    const passThresh = d.includes('base') ? 60 : d.includes('avanz') ? 78 : 70;
    const warnThresh = d.includes('base') ? 40 : d.includes('avanz') ? 58 : 50;
    if (s >= passThresh) return '#34d399'; // Verde: Ottimo / Superato
    if (s >= warnThresh) return '#fbbf24'; // Ambra: Sufficiente / Da consolidare
    return '#f87171'; // Rosso: Insufficiente
  }

  function getDifficultyColor(diff) {
    const d = String(diff || '').trim().toLowerCase();
    if (d === 'intermedio') return '#cbd5e1'; // Argento Tecnico
    if (d === 'avanzato') return '#fbbf24'; // Oro Brillante
    return '#cd7f32'; // Base: Bronzo Classico
  }

  function getDifficultyOptionBColor(diff) {
    return getDifficultyColor(diff);
  }

  function getRepoCategoryColor(category) {
    if (category === 'Manovre & Posture') return '#06b6d4';
    if (category === 'Segni Strumentali & Scale') return '#8b5cf6';
    return '#e11d48';
  }

  function escapeHtmlText(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Mappatura centralizzata ed esclusiva dei colori per Materia (Zero Sovrapposizioni)
  const SUBJECT_COLOR_PALETTE = {
    'Anatomia': {
      key: 'Anatomia',
      cssClass: 'kb-subj-anatomia',
      hex: '#f43f5e',
      rgb: '244, 63, 94'
    },
    'Fisiologia': {
      key: 'Fisiologia',
      cssClass: 'kb-subj-fisiologia',
      hex: '#a3e635',
      rgb: '163, 230, 53'
    },
    'Audiologia': {
      key: 'Audiologia',
      cssClass: 'kb-subj-audiologia',
      hex: '#c084fc',
      rgb: '192, 132, 252'
    },
    'Deglutologia': {
      key: 'Deglutologia',
      cssClass: 'kb-subj-deglutologia',
      hex: '#2dd4bf',
      rgb: '45, 212, 191'
    },
    'Otorinolaringoiatria': {
      key: 'Otorinolaringoiatria',
      cssClass: 'kb-subj-orl',
      hex: '#fb923c',
      rgb: '251, 146, 60'
    },
    'Diagnostica per Immagini': {
      key: 'Diagnostica per Immagini',
      cssClass: 'kb-subj-diagnostica',
      hex: '#f472b6',
      rgb: '244, 114, 182'
    },
    'Glottologia': {
      key: 'Glottologia',
      cssClass: 'kb-subj-glottologia',
      hex: '#eab308',
      rgb: '234, 179, 8'
    },
    'Generale': {
      key: 'Generale',
      cssClass: 'kb-subj-generale',
      hex: '#38bdf8',
      rgb: '56, 189, 248'
    }
  };

  function getKbSubjectMeta(materia) {
    const m = String(materia || '').trim();
    if (SUBJECT_COLOR_PALETTE[m]) {
      const p = SUBJECT_COLOR_PALETTE[m];
      return { key: p.key, cssClass: p.cssClass, dotColor: p.hex, rgb: p.rgb };
    }
    const lower = m.toLowerCase();
    if (lower.includes('anatom')) {
      const p = SUBJECT_COLOR_PALETTE['Anatomia'];
      return { key: p.key, cssClass: p.cssClass, dotColor: p.hex, rgb: p.rgb };
    }
    if (lower.includes('fisiol')) {
      const p = SUBJECT_COLOR_PALETTE['Fisiologia'];
      return { key: p.key, cssClass: p.cssClass, dotColor: p.hex, rgb: p.rgb };
    }
    if (lower.includes('audio')) {
      const p = SUBJECT_COLOR_PALETTE['Audiologia'];
      return { key: p.key, cssClass: p.cssClass, dotColor: p.hex, rgb: p.rgb };
    }
    if (lower.includes('deglut')) {
      const p = SUBJECT_COLOR_PALETTE['Deglutologia'];
      return { key: p.key, cssClass: p.cssClass, dotColor: p.hex, rgb: p.rgb };
    }
    if (lower.includes('otorino') || lower.includes('orl') || lower.includes('voce') || lower.includes('foniatr')) {
      const p = SUBJECT_COLOR_PALETTE['Otorinolaringoiatria'];
      return { key: p.key, cssClass: p.cssClass, dotColor: p.hex, rgb: p.rgb };
    }
    if (lower.includes('diagnost')) {
      const p = SUBJECT_COLOR_PALETTE['Diagnostica per Immagini'];
      return { key: p.key, cssClass: p.cssClass, dotColor: p.hex, rgb: p.rgb };
    }
    if (lower.includes('glottol') || lower.includes('linguist')) {
      const p = SUBJECT_COLOR_PALETTE['Glottologia'];
      return { key: p.key, cssClass: p.cssClass, dotColor: p.hex, rgb: p.rgb };
    }
    if (lower.includes('general') || lower === 'tutte') {
      const p = SUBJECT_COLOR_PALETTE['Generale'];
      return { key: p.key, cssClass: p.cssClass, dotColor: p.hex, rgb: p.rgb };
    }
    const fallback = SUBJECT_COLOR_PALETTE['Anatomia'];
    return { key: m || fallback.key, cssClass: fallback.cssClass, dotColor: fallback.hex, rgb: fallback.rgb };
  }

  function setRepositorySubTab(tabName) {
    const normalized = (tabName === 'kb' || tabName === 'flashcards') ? tabName : 'quaderno';
    const wasDifferent = state.repoActiveSubTab !== normalized;
    state.repoActiveSubTab = normalized;
    try {
      sessionStorage.setItem('logosim_repo_subtab', normalized);
    } catch (e) {}

    const btnQuaderno = document.getElementById('btnRepoTabQuaderno');
    const btnKB = document.getElementById('btnRepoTabKB');
    const btnFlashcards = document.getElementById('btnRepoTabFlashcards');
    const paneQuaderno = document.getElementById('repoTabPaneQuaderno');
    const paneKB = document.getElementById('repoTabPaneKB');
    const paneFlashcards = document.getElementById('repoTabPaneFlashcards');

    if (btnQuaderno) {
      btnQuaderno.classList.toggle('active', normalized === 'quaderno');
      btnQuaderno.setAttribute('aria-selected', normalized === 'quaderno' ? 'true' : 'false');
    }
    if (btnKB) {
      btnKB.classList.toggle('active', normalized === 'kb');
      btnKB.setAttribute('aria-selected', normalized === 'kb' ? 'true' : 'false');
    }
    if (btnFlashcards) {
      btnFlashcards.classList.toggle('active', normalized === 'flashcards');
      btnFlashcards.setAttribute('aria-selected', normalized === 'flashcards' ? 'true' : 'false');
    }
    if (paneQuaderno) {
      paneQuaderno.style.display = normalized === 'quaderno' ? 'block' : 'none';
      paneQuaderno.classList.toggle('active', normalized === 'quaderno');
    }
    if (paneKB) {
      paneKB.style.display = normalized === 'kb' ? 'block' : 'none';
      paneKB.classList.toggle('active', normalized === 'kb');
    }
    if (paneFlashcards) {
      paneFlashcards.style.display = normalized === 'flashcards' ? 'block' : 'none';
      paneFlashcards.classList.toggle('active', normalized === 'flashcards');
    }

    // Sincronizza l'etichetta e lo stato del menu a tendina mobile della Repository
    const mobileIcon = document.getElementById('repoMobileSubtabActiveIcon');
    const mobileLabel = document.getElementById('repoMobileSubtabActiveLabel');
    const mobileItems = document.querySelectorAll('#repoMobileSubtabDropdownMenu .mobile-nav-item');
    mobileItems.forEach(item => {
      item.classList.toggle('active', item.dataset.repotab === normalized);
    });
    if (mobileIcon && mobileLabel) {
      if (normalized === 'kb') {
        mobileIcon.textContent = '📚';
        mobileLabel.textContent = 'Teoria';
      } else if (normalized === 'flashcards') {
        mobileIcon.textContent = '🗂️';
        mobileLabel.textContent = 'Flashcards';
      } else {
        mobileIcon.textContent = '⚡';
        mobileLabel.textContent = 'Storico';
      }
    }

    if (normalized === 'kb') {
      renderKnowledgeBaseView();
    } else if (normalized === 'flashcards') {
      renderFlashcardsView({ reshuffle: wasDifferent || !Array.isArray(state.fcShuffledDeck) || state.fcShuffledDeck.length === 0 });
    }

    // Assicura che il cambio sotto-tab mantenga sempre visibile la Repository e nascosto il Simulatore
    const repoViewEl = document.getElementById('repositoryFullscreenView');
    const simViewEl = document.getElementById('simulatorMainView');
    const simSetupEl = document.getElementById('simulatorSetupView');
    const simCaseEl = document.getElementById('simulatorCaseView');
    if (repoViewEl && repoViewEl.classList.contains('active')) {
      repoViewEl.style.removeProperty('display');
      repoViewEl.style.display = 'flex';
      if (simViewEl) {
        simViewEl.style.setProperty('display', 'none', 'important');
        simViewEl.classList.remove('active');
      }
      if (simSetupEl) {
        simSetupEl.style.setProperty('display', 'none', 'important');
        simSetupEl.classList.remove('active');
      }
      if (simCaseEl) {
        simCaseEl.style.setProperty('display', 'none', 'important');
      }
    }
  }

  function getOrderedKbSubjects() {
    const allCards = Array.isArray(window.KNOWLEDGE_BASE_CARDS) ? window.KNOWLEDGE_BASE_CARDS : [];
    const seen = new Set();
    const subjects = [];
    allCards.forEach(c => {
      const subj = String(c.materia || '').trim();
      if (subj && !seen.has(subj)) {
        seen.add(subj);
        subjects.push(subj);
      }
    });
    return subjects;
  }

  function makeKbChapterKey(materia, macroArea) {
    return `${String(materia || '').trim()}:::${String(macroArea || '').trim()}`;
  }

  function ensureKbActiveSubjectAndDefaultSelection() {
    const allCards = Array.isArray(window.KNOWLEDGE_BASE_CARDS) ? window.KNOWLEDGE_BASE_CARDS : [];
    if (allCards.length === 0) return;

    const subjects = getOrderedKbSubjects();
    if (!state.kbSubjectFilter || !subjects.includes(state.kbSubjectFilter)) {
      state.kbSubjectFilter = subjects[0] || 'Anatomia';
    }

    const kbMap = window.KNOWLEDGE_BASE_MAP instanceof Map ? window.KNOWLEDGE_BASE_MAP : new Map();
    const subjectCards = allCards.filter(c => String(c.materia || '').trim() === state.kbSubjectFilter);
    const firstSubjectCard = subjectCards[0] || allCards[0];

    let selectedCard = state.kbSelectedCardId ? kbMap.get(state.kbSelectedCardId) : null;
    const isSearching = Boolean(String(state.kbSearchQuery || '').trim());

    if (!selectedCard || (!isSearching && String(selectedCard.materia || '').trim() !== state.kbSubjectFilter)) {
      selectedCard = firstSubjectCard;
      state.kbSelectedCardId = selectedCard ? selectedCard.id : null;
    }

    // In navigazione normale mantieni aperto un solo capitolo alla volta (accordion esclusivo)
    if (!(state.kbOpenChapters instanceof Set)) {
      state.kbOpenChapters = new Set();
    }
    if (!isSearching) {
      const openForCurrentSubj = Array.from(state.kbOpenChapters).filter(k => k.startsWith(`${state.kbSubjectFilter}:::`));
      if (openForCurrentSubj.length === 0) {
        const defaultTarget = selectedCard || firstSubjectCard;
        if (defaultTarget) {
          state.kbOpenChapters = new Set([makeKbChapterKey(defaultTarget.materia, defaultTarget.macro_area)]);
        }
      } else if (openForCurrentSubj.length > 1) {
        const activeKey = selectedCard
          ? makeKbChapterKey(selectedCard.materia, selectedCard.macro_area)
          : openForCurrentSubj[0];
        state.kbOpenChapters = new Set([openForCurrentSubj.includes(activeKey) ? activeKey : openForCurrentSubj[0]]);
      }
    }
  }

  function populateKbSubjectPills() {
    const container = document.getElementById('kbSubjectFilterGroup');
    if (!container) return;
    const subjects = getOrderedKbSubjects();
    if (subjects.length === 0) {
      container.innerHTML = '';
      return;
    }

    if (!state.kbSubjectFilter || !subjects.includes(state.kbSubjectFilter)) {
      state.kbSubjectFilter = subjects[0];
    }

    const activeSubj = state.kbSubjectFilter;
    const isSearching = Boolean(String(state.kbSearchQuery || '').trim());

    container.innerHTML = subjects.map(subj => {
      const meta = getKbSubjectMeta(subj);
      const isActive = !isSearching && activeSubj === subj;
      return `
        <button
          type="button"
          class="kpi-subj-btn ${meta.cssClass} ${isActive ? 'active' : ''}"
          data-kbsubj="${escapeHtmlText(subj)}"
          data-materia="${escapeHtmlText(meta.key)}"
          style="--subject-color:${meta.dotColor};--subject-color-rgb:${meta.rgb};"
        >
          <span class="kb-subj-dot"></span>
          <span>${escapeHtmlText(subj)}</span>
        </button>
      `;
    }).join('');

    container.querySelectorAll('.kpi-subj-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const selected = btn.dataset.kbsubj;
        if (!selected) return;
        state.kbSubjectFilter = selected;
        // Se era attiva una ricerca, cambiar materia riporta alla navigazione ordinata per materia
        if (state.kbSearchQuery) {
          state.kbSearchQuery = '';
          const searchInp = document.getElementById('kbSearchInput');
          if (searchInp) searchInp.value = '';
        }

        const allCards = Array.isArray(window.KNOWLEDGE_BASE_CARDS) ? window.KNOWLEDGE_BASE_CARDS : [];
        const subjCards = allCards.filter(c => String(c.materia || '').trim() === selected);
        const firstCard = subjCards[0] || null;

        state.kbOpenChapters = new Set();
        if (firstCard) {
          state.kbSelectedCardId = firstCard.id;
          state.kbOpenChapters.add(makeKbChapterKey(firstCard.materia, firstCard.macro_area));
        }
        state.kbMobileViewMode = 'tree';

        populateKbSubjectPills();
        renderKnowledgeBaseMasterDetail({ resetReaderScroll: true });
      });
    });
  }

  function doesKbCardMatchSearchQuery(card, rawQuery) {
    if (!card) return false;
    if (!rawQuery) return true;
    const q = rawQuery.toLowerCase();
    const matchTitolo = String(card.titolo || '').toLowerCase().includes(q);
    const matchMacro = String(card.macro_area || '').toLowerCase().includes(q);
    const matchTerminologia = Array.isArray(card.terminologia) && card.terminologia.some(t => String(t || '').toLowerCase().includes(q));
    const matchConcetti = Array.isArray(card.concetti_chiave) && card.concetti_chiave.some(c => String(c || '').toLowerCase().includes(q));
    return matchTitolo || matchMacro || matchTerminologia || matchConcetti;
  }

  function selectKbCard(cardId, options = {}) {
    if (!cardId) return;
    const kbMap = window.KNOWLEDGE_BASE_MAP instanceof Map ? window.KNOWLEDGE_BASE_MAP : new Map();
    const targetCard = kbMap.get(cardId);
    if (!targetCard) return;

    if (options.pushHistoryFrom && options.pushHistoryFrom !== cardId) {
      if (!Array.isArray(state.kbNavHistory)) state.kbNavHistory = [];
      if (state.kbNavHistory[state.kbNavHistory.length - 1] !== options.pushHistoryFrom) {
        state.kbNavHistory.push(options.pushHistoryFrom);
        if (state.kbNavHistory.length > 20) {
          state.kbNavHistory.shift();
        }
      }
    }

    const targetSubj = String(targetCard.materia || '').trim();
    const isSearching = Boolean(String(state.kbSearchQuery || '').trim());

    // Se non siamo in ricerca (o se la scheda cercata non combacia col filtro testuale), sincronizza la materia e apri il capitolo corrispondente
    if (isSearching && !doesKbCardMatchSearchQuery(targetCard, String(state.kbSearchQuery || '').trim())) {
      state.kbSearchQuery = '';
      const searchInp = document.getElementById('kbSearchInput');
      if (searchInp) searchInp.value = '';
    }

    if (targetSubj && state.kbSubjectFilter !== targetSubj) {
      state.kbSubjectFilter = targetSubj;
    }

    // Chiudi il capitolo precedente e apri esclusivamente il capitolo di destinazione
    state.kbOpenChapters = new Set([makeKbChapterKey(targetCard.materia, targetCard.macro_area)]);
    state.kbSelectedCardId = cardId;

    if (options.openMobileReader) {
      state.kbMobileViewMode = 'reader';
    }

    populateKbSubjectPills();
    renderKnowledgeBaseMasterDetail({
      resetReaderScroll: true,
      scrollTreeToActive: Boolean(options.scrollTreeToActive)
    });
  }

  function navigateBackInKbHistory() {
    if (!Array.isArray(state.kbNavHistory) || state.kbNavHistory.length === 0) return;
    const prevId = state.kbNavHistory.pop();
    selectKbCard(prevId, {
      scrollTreeToActive: true,
      openMobileReader: state.kbMobileViewMode === 'reader'
    });
  }

  function renderKnowledgeBaseDetailPane(card) {
    const detailContainer = document.getElementById('kbDetailContent');
    const detailReaderEl = document.getElementById('kbDetailReader');
    const breadcrumbEl = document.getElementById('kbReaderBreadcrumb');
    const backBtn = document.getElementById('btnKbNavBack');
    const mobileTreeBtn = document.getElementById('btnKbMobileBackToTree');
    if (!detailContainer) return;

    const kbMap = window.KNOWLEDGE_BASE_MAP instanceof Map ? window.KNOWLEDGE_BASE_MAP : new Map();
    const termFreqMap = window.KNOWLEDGE_BASE_TERM_FREQ instanceof Map ? window.KNOWLEDGE_BASE_TERM_FREQ : new Map();

    const activeMeta = getKbSubjectMeta(card ? card.materia : state.kbSubjectFilter);
    if (detailReaderEl) {
      detailReaderEl.setAttribute('data-materia', activeMeta.key);
      detailReaderEl.style.setProperty('--subject-color', activeMeta.dotColor);
      detailReaderEl.style.setProperty('--subject-color-rgb', activeMeta.rgb);
    }

    if (mobileTreeBtn) {
      mobileTreeBtn.innerHTML = `<span class="kb-nav-arrow-icon">←</span> <span>Indice</span>`;
    }

    // Aggiorna pulsante <- Indietro (freccia colorata con --subject-color della materia attiva)
    const historyStack = Array.isArray(state.kbNavHistory) ? state.kbNavHistory : [];
    if (backBtn) {
      if (historyStack.length > 0) {
        const lastId = historyStack[historyStack.length - 1];
        const prevCard = kbMap.get(lastId);
        const prevTitle = prevCard ? prevCard.titolo : lastId;
        backBtn.style.display = 'inline-flex';
        backBtn.title = `Torna a: ${prevTitle}`;
        const shortPrev = prevTitle.length > 34 ? `${prevTitle.slice(0, 32)}…` : prevTitle;
        backBtn.innerHTML = `<span class="kb-nav-arrow-icon">←</span> <span>Indietro (${escapeHtmlText(shortPrev)})</span>`;
      } else {
        backBtn.style.display = 'none';
      }
    }

    if (!card) {
      if (breadcrumbEl) breadcrumbEl.innerHTML = '';
      detailContainer.innerHTML = `
        <div style="padding:2.5rem 1.5rem;text-align:center;color:var(--text-muted);font-size:0.9rem;">
          Seleziona un argomento dall'indice a sinistra per visualizzarne i concetti chiave e i collegamenti.
        </div>
      `;
      return;
    }

    if (breadcrumbEl) {
      breadcrumbEl.innerHTML = `
        <strong>${escapeHtmlText(card.materia)}</strong>
        <span class="kb-breadcrumb-sep" aria-hidden="true">›</span>
        <span>${escapeHtmlText(card.macro_area)}</span>
      `;
    }

    const concepts = Array.isArray(card.concetti_chiave) ? card.concetti_chiave : [];
    const esamiReperti = Array.isArray(card.esami_e_reperti) ? card.esami_e_reperti : [];
    const valoriSoglia = Array.isArray(card.valori_soglia) ? card.valori_soglia : [];
    const terms = Array.isArray(card.terminologia) ? card.terminologia : [];
    const correlatiIds = Array.isArray(card.correlati) ? card.correlati : [];

    // Helper di formattazione sicura (escape HTML PRIMA di iniettare tag <span>):
    // - evidenzia frecce logiche → con colore materia
    // - trasforma sotto-elenchi numerati inline "1) ... 2) ... 3) ..." in mini-lista indentata
    function formatKbRichBody(rawBodyText) {
      let safe = escapeHtmlText(rawBodyText);
      safe = safe.replace(/→/g, '<span class="kb-logic-arrow">→</span>');

      if (/(?:^|\s)1\)\s/.test(safe) && /\s2\)\s/.test(safe)) {
        const parts = safe.split(/(?=(?:^|\s)\d+\)\s)/);
        let introHtml = '';
        const itemsHtml = [];

        parts.forEach(part => {
          const trimmed = part.trim();
          const numMatch = trimmed.match(/^(\d+\))\s+([\s\S]*)$/);
          if (numMatch) {
            itemsHtml.push(`
              <div class="kb-inline-num-item">
                <span class="kb-inline-num-badge">${numMatch[1]}</span>
                <span class="kb-inline-num-text">${numMatch[2]}</span>
              </div>
            `);
          } else if (trimmed) {
            introHtml += (introHtml ? ' ' : '') + trimmed;
          }
        });

        if (itemsHtml.length >= 2) {
          return `
            ${introHtml ? `<span class="kb-concept-body">${introHtml}</span>` : ''}
            <div class="kb-inline-num-list">${itemsHtml.join('')}</div>
          `;
        }
      }
      return `<span class="kb-concept-body">${safe}</span>`;
    }

    function formatKbLeadAndBody(rawStr) {
      const str = String(rawStr || '').trim();
      const colonIdx = str.indexOf(':');
      if (colonIdx > 0 && colonIdx <= 80) {
        const leadPart = escapeHtmlText(str.slice(0, colonIdx + 1)).replace(/→/g, '<span class="kb-logic-arrow">→</span>');
        const bodyPart = str.slice(colonIdx + 1).trim();
        return `<span class="concept-lead">${leadPart}</span> ${formatKbRichBody(bodyPart)}`;
      }
      return formatKbRichBody(str);
    }

    const conceptsHtml = concepts.map(c => `
      <div class="kb-concept-card">
        ${formatKbLeadAndBody(c)}
      </div>
    `).join('');

    const sogliaHtml = valoriSoglia.map(v => `
      <div class="kb-threshold-card">
        ${formatKbLeadAndBody(v)}
      </div>
    `).join('');

    const esamiHtml = esamiReperti.map(e => `
      <div class="kb-exam-item">
        ${formatKbLeadAndBody(e)}
      </div>
    `).join('');

    // Tag di terminologia intelligenti:
    // - freq >= 2: chip cliccabile con conteggio discreto (es. "laringe · 4") che attiva la ricerca
    // - freq == 1: etichetta di glossario non cliccabile (nessun filtro a vuoto)
    const termsHtml = terms.map(t => {
      const rawTerm = String(t || '').trim();
      const normKey = rawTerm.toLowerCase();
      const freq = termFreqMap.get(normKey) || 1;
      if (freq >= 2) {
        return `
          <button type="button" class="kb-term-chip-clickable" data-kbterm="${escapeHtmlText(rawTerm)}" title="Cerca le ${freq} schede che trattano '${escapeHtmlText(rawTerm)}'">
            <span>${escapeHtmlText(rawTerm)}</span>
            <span class="kb-term-freq">· ${freq}</span>
          </button>
        `;
      }
      return `
        <span class="kb-term-chip-static" title="Termine specifico di questa scheda">
          ${escapeHtmlText(rawTerm)}
        </span>
      `;
    }).join('');

    const correlatiHtml = correlatiIds.map(refId => {
      const refCard = kbMap.get(refId);
      const refTitle = refCard ? refCard.titolo : refId;
      let refSubj = '';
      if (refCard && refCard.materia && refCard.materia !== card.materia) {
        const refMeta = getKbSubjectMeta(refCard.materia);
        refSubj = `<span class="kb-correlato-subj-tag ${refMeta.cssClass}" data-materia="${escapeHtmlText(refMeta.key)}" style="--subject-color:${refMeta.dotColor};--subject-color-rgb:${refMeta.rgb};">${escapeHtmlText(refCard.materia)}</span>`;
      }
      return `
        <button type="button" class="kb-correlato-btn" data-kbref="${escapeHtmlText(refId)}" data-kbfrom="${escapeHtmlText(card.id)}" title="Vai a scheda correlata: ${escapeHtmlText(refTitle)}">
          ${refSubj}
          <span class="kb-correlato-title">${escapeHtmlText(refTitle)}</span>
          <span class="kb-correlato-arrow" aria-hidden="true">↗</span>
        </button>
      `;
    }).join('');

    // NOTA: Il campo `fonte` NON viene renderizzato in UI (vincolo v0.8.2)
    detailContainer.innerHTML = `
      <div class="kb-reader-inner">
        <header class="kb-reader-header">
          <h3 class="kb-reader-title">${escapeHtmlText(card.titolo)}</h3>
        </header>

        <section class="kb-reader-section">
          <div class="kb-section-title">📌 Concetti Chiave</div>
          <div class="kb-concepts-list">${conceptsHtml}</div>
        </section>

        ${valoriSoglia.length > 0 ? `
          <section class="kb-reader-section">
            <div class="kb-section-title kb-section-title-thresholds">📊 Valori Soglia &amp; Cut-off</div>
            <div class="kb-thresholds-grid">${sogliaHtml}</div>
          </section>
        ` : ''}

        ${esamiReperti.length > 0 ? `
          <section class="kb-reader-section">
            <div class="kb-section-title kb-section-title-exams">🩺 Esami &amp; Reperti Clinici</div>
            <div class="kb-exams-callout">${esamiHtml}</div>
          </section>
        ` : ''}

        ${terms.length > 0 ? `
          <section class="kb-reader-section">
            <div class="kb-section-title">🏷️ Terminologia &amp; Glossario</div>
            <div class="kb-terms-wrap">${termsHtml}</div>
          </section>
        ` : ''}

        ${correlatiIds.length > 0 ? `
          <section class="kb-reader-section">
            <div class="kb-section-title">🔗 Argomenti Correlati</div>
            <div class="kb-correlati-wrap">${correlatiHtml}</div>
          </section>
        ` : ''}
      </div>
    `;

    // Click su chip terminologico cliccabile (freq >= 2) -> attiva ricerca globale su quel termine
    detailContainer.querySelectorAll('.kb-term-chip-clickable').forEach(chipEl => {
      chipEl.addEventListener('click', () => {
        const term = chipEl.dataset.kbterm || '';
        state.kbSearchQuery = term;
        const searchInp = document.getElementById('kbSearchInput');
        if (searchInp) searchInp.value = term;
        state.kbMobileViewMode = 'tree';
        populateKbSubjectPills();
        renderKnowledgeBaseMasterDetail({ resetReaderScroll: false });
      });
    });

    // Click su correlato -> aggiorna pannello di destra, riporta a 0 solo lo scroll interno del pannello e sincronizza l'albero a sinistra
    detailContainer.querySelectorAll('.kb-correlato-btn').forEach(btnEl => {
      btnEl.addEventListener('click', () => {
        const targetId = btnEl.dataset.kbref;
        const fromId = btnEl.dataset.kbfrom;
        selectKbCard(targetId, {
          pushHistoryFrom: fromId,
          scrollTreeToActive: true,
          openMobileReader: true
        });
      });
    });
  }

  function renderKnowledgeBaseMasterDetail(options = {}) {
    const treeContainer = document.getElementById('kbTreeContainer');
    const detailContainer = document.getElementById('kbDetailContent');
    const layoutEl = document.getElementById('kbMasterDetailLayout');
    const clearBtn = document.getElementById('btnClearKbSearch');
    const searchCountEl = document.getElementById('kbSearchActiveCount');
    if (!treeContainer || !detailContainer) return;

    const allCards = Array.isArray(window.KNOWLEDGE_BASE_CARDS) ? window.KNOWLEDGE_BASE_CARDS : [];
    const kbMap = window.KNOWLEDGE_BASE_MAP instanceof Map ? window.KNOWLEDGE_BASE_MAP : new Map();

    const rawQuery = String(state.kbSearchQuery || '').trim();
    const isSearching = Boolean(rawQuery);

    if (clearBtn) {
      clearBtn.style.display = isSearching ? 'inline-flex' : 'none';
    }

    if (layoutEl) {
      layoutEl.classList.toggle('kb-mobile-reading', state.kbMobileViewMode === 'reader');
    }

    if (state.kbLoading && allCards.length === 0) {
      if (searchCountEl) searchCountEl.style.display = 'none';
      treeContainer.innerHTML = `
        <div style="padding:1.5rem 1rem;text-align:center;color:var(--text-muted);font-size:0.86rem;">
          ⏳ Caricamento capitoli in corso...
        </div>
      `;
      detailContainer.innerHTML = `
        <div style="padding:2rem 1.5rem;text-align:center;color:var(--text-muted);font-size:0.9rem;">
          ⏳ Caricamento della sezione Teoria da <code>data/kb-manifest.json</code>...
        </div>
      `;
      return;
    }

    if (state.kbError && allCards.length === 0) {
      if (searchCountEl) searchCountEl.style.display = 'none';
      treeContainer.innerHTML = `
        <div style="padding:1rem;color:#f87171;font-size:0.82rem;">
          ⚠️ Impossibile caricare l'indice dei capitoli.
        </div>
      `;
      detailContainer.innerHTML = `
        <div style="font-size:0.86rem;color:#f87171;background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.35);border-radius:8px;padding:1rem;">
          <strong>⚠️ Errore caricamento Teoria (<code>data/kb-manifest.json</code>)</strong><br/>
          ${escapeHtmlText(state.kbError)}<br/>
          Assicurati di avviare LogoSim tramite un <strong>server HTTP locale</strong> (es. <code>python -m http.server</code> o Live Server).
        </div>
      `;
      return;
    }

    ensureKbActiveSubjectAndDefaultSelection();
    populateKbSubjectPills();

    // Se la ricerca è attiva, cerca su TUTTE le materie; altrimenti mostra solo la materia attiva
    const visibleCards = isSearching
      ? allCards.filter(c => doesKbCardMatchSearchQuery(c, rawQuery))
      : allCards.filter(c => String(c.materia || '').trim() === state.kbSubjectFilter);

    if (searchCountEl) {
      if (isSearching) {
        searchCountEl.style.display = 'inline-block';
        searchCountEl.textContent = `${visibleCards.length} ${visibleCards.length === 1 ? 'risultato' : 'risultati'}`;
      } else {
        searchCountEl.style.display = 'none';
        searchCountEl.textContent = '';
      }
    }

    if (visibleCards.length === 0) {
      treeContainer.innerHTML = `
        <div style="padding:1.5rem 1rem;text-align:center;color:var(--text-muted);font-size:0.84rem;">
          Nessun argomento trovato per <strong>"${escapeHtmlText(rawQuery)}"</strong>.
        </div>
      `;
      renderKnowledgeBaseDetailPane(state.kbSelectedCardId ? kbMap.get(state.kbSelectedCardId) : null);
      return;
    }

    // Se la scheda selezionata non è tra quelle visibili durante la ricerca, seleziona il primo risultato
    let activeCard = state.kbSelectedCardId ? kbMap.get(state.kbSelectedCardId) : null;
    if (!activeCard || !visibleCards.some(c => c.id === activeCard.id)) {
      activeCard = visibleCards[0];
      state.kbSelectedCardId = activeCard.id;
    }

    // Raggruppa le schede per capitolo (materia + macro_area)
    const chapterMap = new Map();
    const chapterList = [];
    visibleCards.forEach(c => {
      const subj = String(c.materia || '').trim();
      const macro = String(c.macro_area || 'Generale').trim();
      const key = makeKbChapterKey(subj, macro);
      if (!chapterMap.has(key)) {
        const group = { key, materia: subj, macroArea: macro, cards: [] };
        chapterMap.set(key, group);
        chapterList.push(group);
      }
      chapterMap.get(key).cards.push(c);
    });

    // In navigazione normale assicurati che al massimo 1 capitolo sia in kbOpenChapters
    if (!isSearching && state.kbOpenChapters.size > 1) {
      const activeKey = activeCard ? makeKbChapterKey(activeCard.materia, activeCard.macro_area) : null;
      const firstOpen = Array.from(state.kbOpenChapters)[0];
      state.kbOpenChapters = new Set([activeKey && state.kbOpenChapters.has(activeKey) ? activeKey : firstOpen]);
    }

    treeContainer.innerHTML = chapterList.map((ch) => {
      const chMeta = getKbSubjectMeta(ch.materia);
      const isOpen = isSearching || state.kbOpenChapters.has(ch.key);

      const subjTagHtml = isSearching
        ? `<span class="kb-chapter-subj-tag">${escapeHtmlText(ch.materia)}</span>`
        : '';

      const itemsHtml = ch.cards.map(c => {
        const isCurrent = c.id === state.kbSelectedCardId;
        return `
          <button type="button" class="kb-tree-item-btn ${isCurrent ? 'active' : ''}" data-kbcardid="${escapeHtmlText(c.id)}">
            <span>${escapeHtmlText(c.titolo)}</span>
          </button>
        `;
      }).join('');

      return `
        <div
          class="kb-chapter-group ${chMeta.cssClass} ${isOpen ? 'open' : ''}"
          data-kbchapter="${escapeHtmlText(ch.key)}"
          data-materia="${escapeHtmlText(chMeta.key)}"
          style="--subject-color:${chMeta.dotColor};--subject-color-rgb:${chMeta.rgb};"
        >
          <button type="button" class="kb-chapter-header" aria-expanded="${isOpen ? 'true' : 'false'}">
            <div class="kb-chapter-title-wrap">
              <span class="kb-chapter-arrow" aria-hidden="true">▸</span>
              ${subjTagHtml}
              <span class="kb-chapter-name">${escapeHtmlText(ch.macroArea)}</span>
            </div>
            <span class="kb-chapter-count">${ch.cards.length}</span>
          </button>
          <div class="kb-chapter-items">
            ${itemsHtml}
          </div>
        </div>
      `;
    }).join('');

    // Toggle apertura/chiusura capitolo nell'albero:
    // - In navigazione normale (barra di ricerca vuota): accordion esclusivo (apre solo il capitolo cliccato e chiude tutti gli altri; se già aperto lo richiude).
    // - Durante ricerca testuale attiva: permette il toggle indipendente dei capitoli con risultati.
    treeContainer.querySelectorAll('.kb-chapter-header').forEach(headerBtn => {
      headerBtn.addEventListener('click', () => {
        const groupEl = headerBtn.closest('.kb-chapter-group');
        if (!groupEl) return;
        const chKey = groupEl.dataset.kbchapter;
        const willOpen = !groupEl.classList.contains('open');

        if (!isSearching) {
          treeContainer.querySelectorAll('.kb-chapter-group').forEach(otherGroup => {
            if (otherGroup !== groupEl) {
              otherGroup.classList.remove('open');
              const otherHdr = otherGroup.querySelector('.kb-chapter-header');
              if (otherHdr) otherHdr.setAttribute('aria-expanded', 'false');
            }
          });
          groupEl.classList.toggle('open', willOpen);
          headerBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
          state.kbOpenChapters = willOpen && chKey ? new Set([chKey]) : new Set();
        } else {
          groupEl.classList.toggle('open', willOpen);
          headerBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
          if (chKey) {
            if (willOpen) {
              state.kbOpenChapters.add(chKey);
            } else {
              state.kbOpenChapters.delete(chKey);
            }
          }
        }
      });
    });

    // Click su una scheda nell'albero a sinistra -> aggiorna subito il pannello a destra senza salti di pagina
    treeContainer.querySelectorAll('.kb-tree-item-btn').forEach(itemBtn => {
      itemBtn.addEventListener('click', () => {
        const targetId = itemBtn.dataset.kbcardid;
        if (!targetId) return;
        state.kbSelectedCardId = targetId;
        state.kbMobileViewMode = 'reader';

        treeContainer.querySelectorAll('.kb-tree-item-btn').forEach(b => {
          b.classList.toggle('active', b.dataset.kbcardid === targetId);
        });
        if (layoutEl) {
          layoutEl.classList.add('kb-mobile-reading');
        }

        const selectedObj = kbMap.get(targetId);
        renderKnowledgeBaseDetailPane(selectedObj);
        detailContainer.scrollTop = 0;
      });
    });

    // Renderizza la scheda selezionata nel pannello di destra
    renderKnowledgeBaseDetailPane(activeCard);

    if (options.resetReaderScroll) {
      detailContainer.scrollTop = 0;
    }

    if (options.scrollTreeToActive && state.kbSelectedCardId) {
      requestAnimationFrame(() => {
        const activeTreeBtn = treeContainer.querySelector(`.kb-tree-item-btn[data-kbcardid="${CSS.escape(state.kbSelectedCardId)}"]`);
        if (activeTreeBtn) {
          activeTreeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    }
  }

  function renderKnowledgeBaseView() {
    ensureKbActiveSubjectAndDefaultSelection();
    const searchInp = document.getElementById('kbSearchInput');
    if (searchInp && searchInp.value !== (state.kbSearchQuery || '')) {
      searchInp.value = state.kbSearchQuery || '';
    }
    renderKnowledgeBaseMasterDetail({ resetReaderScroll: false });
  }

  // =========================================================================
  // SOTTO-SEZIONE 3 REPOSITORY: ALLENAMENTO INTERATTIVO FLASHCARDS
  // =========================================================================
  function getFlashcardKey(item) {
    if (!item) return '';
    return String(item.match || item.label || '').trim();
  }

  function getFlashcardSubject(item) {
    if (!item) return 'Generale';
    const kbRef = String(item.kb_ref || '').trim();
    const kbMap = window.KNOWLEDGE_BASE_MAP instanceof Map ? window.KNOWLEDGE_BASE_MAP : null;
    if (kbRef && kbMap && kbMap.has(kbRef)) {
      const kbCard = kbMap.get(kbRef);
      const subj = String(kbCard?.materia || '').trim();
      if (subj) return subj;
    }
    return 'Generale';
  }

  function getEnrichedFlashcardsList() {
    const rawDict = Array.isArray(window.FLASH_DEFINITIONS_DICT) ? window.FLASH_DEFINITIONS_DICT : [];
    const seenKeys = new Set();
    const list = [];
    rawDict.forEach(item => {
      if (!item || typeof item !== 'object') return;
      const key = getFlashcardKey(item);
      if (!key || seenKeys.has(key)) return;
      seenKeys.add(key);
      list.push({
        key,
        match: String(item.match || key).trim(),
        label: String(item.label || item.match || key).trim(),
        def: String(item.def || '').trim(),
        kb_ref: String(item.kb_ref || '').trim(),
        materia: getFlashcardSubject(item)
      });
    });
    return list;
  }

  function getOrderedFlashcardSubjects(allCards) {
    const cards = Array.isArray(allCards) ? allCards : getEnrichedFlashcardsList();
    const present = new Set(cards.map(c => c.materia));
    const ordered = [];
    const preferredOrder = [
      'Anatomia',
      'Fisiologia',
      'Audiologia',
      'Deglutologia',
      'Otorinolaringoiatria',
      'Diagnostica per Immagini',
      'Glottologia',
      'Generale'
    ];
    preferredOrder.forEach(s => {
      if (present.has(s)) {
        ordered.push(s);
        present.delete(s);
      }
    });
    Array.from(present).sort((a, b) => a.localeCompare(b, 'it')).forEach(s => ordered.push(s));
    return ordered;
  }

  function saveFlashcardsProgressToStorage() {
    try {
      localStorage.setItem('logosim_flash_progress', JSON.stringify(state.fcProgress || {}));
    } catch (e) {
      console.warn('Impossibile salvare logosim_flash_progress in localStorage:', e);
    }
  }

  function shuffleFlashcardsArray(arr) {
    const copy = Array.isArray(arr) ? [...arr] : [];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function buildFilteredFlashcardsDeck() {
    const allCards = getEnrichedFlashcardsList();
    const subjFilter = state.fcSubjectFilter || 'Tutte';
    const deckMode = state.fcDeckMode || 'all';
    const progMap = (state.fcProgress && typeof state.fcProgress === 'object') ? state.fcProgress : {};

    return allCards.filter(card => {
      if (subjFilter !== 'Tutte' && card.materia !== subjFilter) {
        return false;
      }
      const rec = progMap[card.key];
      if (deckMode === 'review') {
        return Boolean(rec && rec.status === 'review');
      }
      if (deckMode === 'unseen') {
        return !rec || !rec.seen || rec.seen === 0;
      }
      return true;
    });
  }

  function populateFlashcardSubjectPills(allCards) {
    const container = document.getElementById('fcSubjectFilterGroup');
    if (!container) return;
    const subjects = getOrderedFlashcardSubjects(allCards);
    if (state.fcSubjectFilter !== 'Tutte' && !subjects.includes(state.fcSubjectFilter)) {
      state.fcSubjectFilter = 'Tutte';
    }

    const allPills = ['Tutte', ...subjects];
    container.innerHTML = allPills.map(subj => {
      const isAll = subj === 'Tutte';
      const meta = getKbSubjectMeta(isAll ? 'Generale' : subj);
      const isActive = state.fcSubjectFilter === subj;
      return `
        <button
          type="button"
          class="kpi-subj-btn ${meta.cssClass} ${isActive ? 'active' : ''}"
          data-fcsubj="${escapeHtmlText(subj)}"
          data-materia="${escapeHtmlText(meta.key)}"
          style="--subject-color:${meta.dotColor};--subject-color-rgb:${meta.rgb};"
        >
          <span class="kb-subj-dot"></span>
          <span>${escapeHtmlText(subj)}</span>
        </button>
      `;
    }).join('');

    container.querySelectorAll('.kpi-subj-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const selected = btn.dataset.fcsubj || 'Tutte';
        state.fcSubjectFilter = selected;
        renderFlashcardsView({ reshuffle: true });
      });
    });
  }

  function updateFlashcardCountersUI(allCards) {
    const cards = Array.isArray(allCards) ? allCards : getEnrichedFlashcardsList();
    const subjFilter = state.fcSubjectFilter || 'Tutte';
    const subjScopedCards = subjFilter === 'Tutte'
      ? cards
      : cards.filter(c => c.materia === subjFilter);
    const progMap = (state.fcProgress && typeof state.fcProgress === 'object') ? state.fcProgress : {};

    let masteredCount = 0;
    let reviewCount = 0;
    subjScopedCards.forEach(c => {
      const rec = progMap[c.key];
      if (rec && rec.status === 'mastered') masteredCount++;
      else if (rec && rec.status === 'review') reviewCount++;
    });

    const deckLen = Array.isArray(state.fcShuffledDeck) ? state.fcShuffledDeck.length : 0;
    const posIdx = deckLen > 0 ? Math.min(deckLen, Math.max(1, state.fcCurrentIndex + 1)) : 0;

    const posEl = document.getElementById('fcDeckPositionPill');
    const mastEl = document.getElementById('fcMasteredCountPill');
    const revEl = document.getElementById('fcReviewCountPill');

    if (posEl) posEl.textContent = `Carta ${posIdx} di ${deckLen}`;
    if (mastEl) mastEl.textContent = `✅ Padroneggiate: ${masteredCount}`;
    if (revEl) revEl.textContent = `❌ Da ripassare: ${reviewCount}`;
  }

  function flipCurrentFlashcard() {
    const deck = Array.isArray(state.fcShuffledDeck) ? state.fcShuffledDeck : [];
    if (deck.length === 0) return;
    state.fcIsFlipped = !state.fcIsFlipped;
    renderFlashcardsStage();
  }

  function recordFlashcardSelfEvaluation(status) {
    if (status !== 'review' && status !== 'mastered') return;
    const deck = Array.isArray(state.fcShuffledDeck) ? state.fcShuffledDeck : [];
    if (deck.length === 0) return;
    const currentCard = deck[state.fcCurrentIndex];
    if (!currentCard) return;

    if (!state.fcProgress || typeof state.fcProgress !== 'object') {
      state.fcProgress = {};
    }
    const prev = state.fcProgress[currentCard.key] || { seen: 0 };
    state.fcProgress[currentCard.key] = {
      status,
      seen: (Number(prev.seen) || 0) + 1,
      lastSeen: Date.now()
    };
    saveFlashcardsProgressToStorage();

    state.fcIsFlipped = false;

    // Avanza subito alla carta successiva
    if (state.fcCurrentIndex + 1 < deck.length) {
      state.fcCurrentIndex += 1;
      updateFlashcardCountersUI();
      renderFlashcardsStage();
    } else {
      // Fine giro del mazzo corrente: ricostruisce e rimescola in base al filtro attivo
      renderFlashcardsView({ reshuffle: true });
    }
  }

  function renderFlashcardsStage() {
    const stageEl = document.getElementById('flashcardsStageWrap');
    if (!stageEl) return;

    const allCards = getEnrichedFlashcardsList();
    updateFlashcardCountersUI(allCards);

    const deck = Array.isArray(state.fcShuffledDeck) ? state.fcShuffledDeck : [];
    if (deck.length === 0) {
      const modeLabel = state.fcDeckMode === 'review'
        ? 'Da ripassare'
        : state.fcDeckMode === 'unseen'
          ? 'Non ancora viste'
          : 'Tutte';
      const subjLabel = state.fcSubjectFilter || 'Tutte';
      stageEl.innerHTML = `
        <div class="flashcard-empty-state">
          <div style="font-size:2rem;">🎉</div>
          <h3 style="font-size:1.1rem;font-weight:800;color:var(--text-primary);margin:0;">
            Nessuna carta nel mazzo "${escapeHtmlText(modeLabel)}"
          </h3>
          <p style="font-size:0.88rem;color:var(--text-secondary);max-width:460px;margin:0;line-height:1.55;">
            Non ci sono carte da mostrare per la combinazione selezionata (Materia: <strong>${escapeHtmlText(subjLabel)}</strong> • Mazzo: <strong>${escapeHtmlText(modeLabel)}</strong>).
          </p>
          <button type="button" class="btn btn-primary btn-sm" id="btnFcBackToAllDeck">
            🗂️ Torna a Tutte le carte
          </button>
        </div>
      `;
      const btnBackAll = document.getElementById('btnFcBackToAllDeck');
      if (btnBackAll) {
        btnBackAll.addEventListener('click', () => {
          state.fcDeckMode = 'all';
          renderFlashcardsView({ reshuffle: true });
        });
      }
      return;
    }

    if (state.fcCurrentIndex < 0 || state.fcCurrentIndex >= deck.length) {
      state.fcCurrentIndex = 0;
    }

    const card = deck[state.fcCurrentIndex];
    const meta = getKbSubjectMeta(card.materia);
    const isFlipped = Boolean(state.fcIsFlipped);
    const kbMap = window.KNOWLEDGE_BASE_MAP instanceof Map ? window.KNOWLEDGE_BASE_MAP : null;
    const hasValidKb = Boolean(card.kb_ref && (!kbMap || kbMap.size === 0 || kbMap.has(card.kb_ref)));

    stageEl.innerHTML = `
      <div
        class="flashcard-interactive-box ${meta.cssClass} ${isFlipped ? 'is-flipped' : ''}"
        id="activeFlashcardBox"
        data-materia="${escapeHtmlText(meta.key)}"
        style="--subject-color:${meta.dotColor};--subject-color-rgb:${meta.rgb};"
        role="region"
        aria-label="Flashcard clinica: ${escapeHtmlText(card.label)}"
      >
        <div class="flashcard-top-bar">
          <span class="flashcard-subject-badge">
            <span class="flashcard-subject-dot"></span>
            <span>${escapeHtmlText(card.materia)}</span>
          </span>
          <span class="flashcard-side-tag">${isFlipped ? 'RETRO • DEFINIZIONE' : 'FRONTE • TERMINE'}</span>
        </div>

        <div class="flashcard-body-center">
          <h3 class="flashcard-term-title">${escapeHtmlText(card.label)}</h3>
          ${isFlipped ? `
            <div class="flashcard-definition-box">
              ${escapeHtmlText(card.def)}
            </div>
          ` : ''}
        </div>

        <div class="flashcard-footer-actions">
          ${!isFlipped ? `
            <button type="button" class="btn btn-fc-show-def" id="btnFcShowDefinition">
              👁️ Mostra definizione
            </button>
          ` : `
            ${hasValidKb ? `
              <button type="button" class="btn-fc-kb-link" id="btnFcOpenKbCard" data-kbref="${escapeHtmlText(card.kb_ref)}">
                <span>📚 Approfondisci in Teoria</span>
                <span aria-hidden="true">↗</span>
              </button>
            ` : ''}
            <div class="flashcard-eval-buttons">
              <button type="button" class="btn btn-fc-eval btn-fc-review" id="btnFcMarkReview" title="Scorciatoia: Freccia Sinistra (←)">
                ❌ Da ripassare (←)
              </button>
              <button type="button" class="btn btn-fc-eval btn-fc-mastered" id="btnFcMarkMastered" title="Scorciatoia: Freccia Destra (→)">
                ✅ La so (→)
              </button>
            </div>
          `}
        </div>
      </div>
    `;

    const cardBox = document.getElementById('activeFlashcardBox');
    const btnShowDef = document.getElementById('btnFcShowDefinition');
    const btnOpenKb = document.getElementById('btnFcOpenKbCard');
    const btnReview = document.getElementById('btnFcMarkReview');
    const btnMastered = document.getElementById('btnFcMarkMastered');

    if (btnShowDef) {
      btnShowDef.addEventListener('click', (e) => {
        e.stopPropagation();
        state.fcIsFlipped = true;
        renderFlashcardsStage();
      });
    }

    if (btnOpenKb) {
      btnOpenKb.addEventListener('click', (e) => {
        e.stopPropagation();
        const refId = btnOpenKb.getAttribute('data-kbref');
        if (refId) {
          openKbCardFromFlashTooltip(refId);
        }
      });
    }

    if (btnReview) {
      btnReview.addEventListener('click', (e) => {
        e.stopPropagation();
        recordFlashcardSelfEvaluation('review');
      });
    }

    if (btnMastered) {
      btnMastered.addEventListener('click', (e) => {
        e.stopPropagation();
        recordFlashcardSelfEvaluation('mastered');
      });
    }

    if (cardBox) {
      cardBox.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        const sel = window.getSelection ? String(window.getSelection()) : '';
        if (sel && sel.length > 0) return;
        flipCurrentFlashcard();
      });
    }
  }

  function renderFlashcardsView(options = {}) {
    const allCards = getEnrichedFlashcardsList();
    populateFlashcardSubjectPills(allCards);

    const deckModeBtns = document.querySelectorAll('#fcDeckModeFilterGroup .kpi-subj-btn');
    deckModeBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.fcdeck === (state.fcDeckMode || 'all'));
    });

    if (options.reshuffle || !Array.isArray(state.fcShuffledDeck)) {
      const filtered = buildFilteredFlashcardsDeck();
      state.fcShuffledDeck = shuffleFlashcardsArray(filtered);
      state.fcCurrentIndex = 0;
      state.fcIsFlipped = false;
    }

    renderFlashcardsStage();
  }

  function isFlashcardsTabVisibleAndActive() {
    const repoView = document.getElementById('repositoryFullscreenView');
    const fcPane = document.getElementById('repoTabPaneFlashcards');
    if (!repoView || !fcPane) return false;
    const isRepoActive = repoView.classList.contains('active') && getComputedStyle(repoView).display !== 'none';
    const isFcActive = state.repoActiveSubTab === 'flashcards' && getComputedStyle(fcPane).display !== 'none';
    return isRepoActive && isFcActive;
  }

  function initFlashcardsControls() {
    const deckModeBtns = document.querySelectorAll('#fcDeckModeFilterGroup .kpi-subj-btn');
    deckModeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.fcdeck || 'all';
        state.fcDeckMode = mode;
        renderFlashcardsView({ reshuffle: true });
      });
    });

    const btnResetProgress = document.getElementById('btnResetFlashcardsProgress');
    if (btnResetProgress) {
      btnResetProgress.addEventListener('click', () => {
        const ok = window.confirm('Vuoi davvero azzerare tutti i progressi delle Flashcards (Padroneggiate e Da ripassare)?');
        if (!ok) return;
        state.fcProgress = {};
        try {
          localStorage.removeItem('logosim_flash_progress');
        } catch (e) {}
        renderFlashcardsView({ reshuffle: true });
      });
    }

    window.addEventListener('keydown', (e) => {
      if (!isFlashcardsTabVisibleAndActive()) return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      const activeEl = document.activeElement;
      if (activeEl) {
        const tag = (activeEl.tagName || '').toUpperCase();
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || activeEl.isContentEditable) {
          return;
        }
      }

      const reportModal = document.getElementById('reportIssueModal');
      if (reportModal && reportModal.classList.contains('open')) return;

      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        flipCurrentFlashcard();
      } else if (e.key === 'ArrowLeft') {
        if (state.fcIsFlipped) {
          e.preventDefault();
          recordFlashcardSelfEvaluation('review');
        }
      } else if (e.key === 'ArrowRight') {
        if (state.fcIsFlipped) {
          e.preventDefault();
          recordFlashcardSelfEvaluation('mastered');
        }
      }
    });
  }

  function renderRepositoryView() {
    const data = getActiveHistory();
    updateDemoSourceUI('btnToggleDemoRepo', 'repoSourceBadge', data.length);
    setRepositorySubTab(state.repoActiveSubTab || 'quaderno');
    renderKnowledgeBaseView();
    renderCompletedCasesHistory();
    // Render Progressive Repository of Clinical Definitions & Maneuvers (#unlockedRepositoryGrid)
    const repoGrid = document.getElementById('unlockedRepositoryGrid');
    const repoCountPill = document.getElementById('repositoryCountPill');
    if (repoGrid) {
      const solvedCaseIds = new Set(data.map(d => d.caseId));
      const encounteredDefs = [];
      const seenDefIds = new Set();

      // Includi SOLO le definizioni cliniche appartenenti ai casi effettivamente completati dallo studente
      (window.CLINICAL_CASES_DB || []).forEach(c => {
        if (solvedCaseIds.has(c.id) && Array.isArray(c.unlockedDefinitions)) {
          c.unlockedDefinitions.forEach(def => {
            if (!seenDefIds.has(def.id)) {
              seenDefIds.add(def.id);
              encounteredDefs.push({
                ...def,
                caseId: def.caseId || c.id,
                isSolved: true,
                caseTitle: c.title,
                subject: c.subject
              });
            }
          });
        }
      });

      // Ordina sempre in rigoroso ordine alfabetico (A -> Z)
      encounteredDefs.sort((a, b) => a.term.localeCompare(b.term, 'it', { sensitivity: 'base' }));

      if (repoCountPill) {
        repoCountPill.textContent = `📖 ${encounteredDefs.length} Definizioni Sbloccate (${solvedCaseIds.size} casi risolti)`;
      }

      if (encounteredDefs.length === 0) {
        repoGrid.innerHTML = `
          <div style="grid-column:1/-1;padding:2rem 1.5rem;text-align:center;color:var(--text-muted);font-size:0.9rem;background:rgba(15,23,42,0.45);border:1px dashed rgba(148,163,184,0.3);border-radius:10px;">
            Nessuna voce ancora presente in <strong>Definizioni Sbloccate</strong>. Completa il primo caso nel simulatore per iniziare a sbloccare definizioni, scale e manovre.
          </div>
        `;
        return;
      }

      const filteredDefs = encounteredDefs.filter(def => {
        const activeCats = state.repoCategoryFilters || [];
        const matchCat = activeCats.length === 0 || activeCats.includes('ALL') || activeCats.includes(def.category);
        const dispCode = getCaseDisplayCode(def.caseId, def.subject).toLowerCase();
        const matchQuery = !state.repoSearchQuery ||
          def.term.toLowerCase().includes(state.repoSearchQuery) ||
          def.definition.toLowerCase().includes(state.repoSearchQuery) ||
          def.caseId.toLowerCase().includes(state.repoSearchQuery) ||
          dispCode.includes(state.repoSearchQuery) ||
          (def.subject && def.subject.toLowerCase().includes(state.repoSearchQuery));
        return matchCat && matchQuery;
      });

      if (filteredDefs.length === 0) {
        repoGrid.innerHTML = `
          <div style="grid-column:1/-1;padding:1.5rem;text-align:center;color:var(--text-muted);font-size:0.86rem;">
            Nessuna voce tra le <strong>Definizioni Sbloccate</strong> corrisponde al filtro selezionato. Prova a modificare la categoria o il testo cercato.
          </div>
        `;
      } else {
        repoGrid.innerHTML = filteredDefs.map(def => {
          const catColor = getRepoCategoryColor(def.category);
          const dispCode = getCaseDisplayCode(def.caseId, def.subject);
          const statusBadge = `<span style="font-size:0.68rem;background:rgba(16,185,129,0.14);color:#34d399;border:1px solid rgba(16,185,129,0.35);padding:0.12rem 0.45rem;border-radius:4px;font-family:var(--font-mono);">✅ Sbloccata (${dispCode})</span>`;
          return `
            <div class="repo-def-card" style="border-top-color:${catColor};display:flex;flex-direction:column;justify-content:space-between;gap:0.75rem;">
              <div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.35rem;">
                  <span style="font-size:0.7rem;font-family:var(--font-mono);font-weight:700;color:${catColor};text-transform:uppercase;">
                    ${def.category} ${def.subject ? `• ${def.subject}` : ''}
                  </span>
                  ${statusBadge}
                </div>
                <h4 style="margin-bottom:0.4rem;color:#f8fafc;">${def.term}</h4>
                <p style="line-height:1.6;color:var(--text-secondary);font-size:0.85rem;">${def.definition}</p>
                ${def.caseTitle ? `<div style="margin-top:0.45rem;font-size:0.75rem;color:var(--text-muted);">📋 <strong>Contesto Clinico:</strong> ${def.caseTitle}</div>` : ''}
              </div>
              <button type="button" class="btn btn-secondary btn-sm btn-repo-open-case" data-caseid="${def.caseId}" style="align-self:flex-start;">
                🔍 Apri e Studia nel Caso ${dispCode} →
              </button>
            </div>
          `;
        }).join('');

        repoGrid.querySelectorAll('.btn-repo-open-case').forEach(btn => {
          btn.addEventListener('click', () => openCaseFromStats(btn.dataset.caseid));
        });
      }
    }
  }

  function updateAIStatusUI() {
    // Disabilitato: il pannello impostazioni AI è stato rimosso per sicurezza e cablato dietro le quinte
  }

  // Esponi funzioni centrali su window per accessibilità globale sicura
    // --- GESTIONE NAVIGAZIONE MOBILE A TENDINA & SELETTORI CARTELLA ---
  function initMobileControls() {
    const navDropdownWrap = document.getElementById('mobileNavSelector');
    const btnToggle = document.getElementById('btnMobileNavDropdown');
    // Seleziona ESCLUSIVAMENTE le voci della navbar principale (#mobileNavDropdownMenu),
    // evitando di intercettare le sotto-tab mobile della Repository (#repoMobileSubtabDropdownMenu)
    const menuItems = document.querySelectorAll('#mobileNavDropdownMenu .mobile-nav-item[data-view]');

    if (btnToggle && navDropdownWrap) {
      btnToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navDropdownWrap.classList.toggle('open');
      });

      document.addEventListener('click', (e) => {
        if (!navDropdownWrap.contains(e.target)) {
          navDropdownWrap.classList.remove('open');
        }
      });

      menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
          e.stopPropagation();
          const view = item.dataset.view;
          navDropdownWrap.classList.remove('open');
          if (view) {
            switchMainView(view);
          }
        });
      });
    }

    // Selettori a elenco cartella clinica su mobile
    const mModeSelect = document.getElementById('mobileFolderViewModeSelect');
    if (mModeSelect) {
      mModeSelect.addEventListener('change', () => {
        setPatientViewMode(mModeSelect.value);
      });
    }

    const mPaneSelect = document.getElementById('mobileFolderPaneSelect');
    if (mPaneSelect) {
      mPaneSelect.addEventListener('change', () => {
        const paneId = mPaneSelect.value;
        document.querySelectorAll('.folder-tab').forEach(t => t.classList.toggle('active', t.dataset.pane === paneId));
        document.querySelectorAll('.tab-pane').forEach(p => {
          p.classList.toggle('active', p.id === paneId);
          if (p.id === paneId && typeof triggerViewTransition === 'function') {
            triggerViewTransition(p, 'pane-entering');
          }
        });
      });
    }
  }

  function updateMobileNavLabel(viewName) {
    const iconEl = document.getElementById('mobileNavActiveIcon');
    const labelEl = document.getElementById('mobileNavActiveLabel');
    const items = document.querySelectorAll('#mobileNavDropdownMenu .mobile-nav-item[data-view]');
    items.forEach(it => it.classList.toggle('active', it.dataset.view === viewName));

    if (!iconEl || !labelEl) return;
    switch(viewName) {
      case 'simulator':
        iconEl.textContent = '🩺'; labelEl.textContent = 'Simulatore'; break;
      case 'stats':
        iconEl.textContent = '📊'; labelEl.textContent = 'Statistiche'; break;
      case 'repository':
        iconEl.textContent = '📖'; labelEl.textContent = 'Repository'; break;
      default:
        iconEl.textContent = '🩺'; labelEl.textContent = 'Simulatore'; break;
    }
  }

  window.switchMainView = switchMainView;
  window.setSimulatorSubView = setSimulatorSubView;
  window.setSimulatorViewMode = setSimulatorViewMode;
  window.setPatientViewMode = setPatientViewMode;
  window.openCaseFromStats = openCaseFromStats;
  window.renderSolvedCaseCorrections = renderSolvedCaseCorrections;
  window.renderCaseList = renderCaseList;
  window.updateAIStatusUI = updateAIStatusUI;

  /**
   * Override di renderOptionalImageSlot, Lightbox Modale e 3 Renderer SVG Dinamici (ABR, HRM, VOICE_ACOUSTICS)
   */
  if (window.DiagnosticVisualizers) {
    window.DiagnosticVisualizers.renderOptionalImageSlot = function (finding = {}, graphicalData = {}) {
      const rawUrl =
        graphicalData?.imageUrl ||
        finding?.graphicalData?.imageUrl ||
        finding?.imageUrl ||
        finding?.vizData?.imageUrl ||
        '';
      const imageUrl = String(rawUrl || '').trim();
      if (!imageUrl) return '';

      const rawCaption =
        graphicalData?.imageCaption ||
        finding?.graphicalData?.imageCaption ||
        finding?.imageCaption ||
        finding?.vizData?.imageCaption ||
        '';

      const rawAlt =
        graphicalData?.imageAlt ||
        finding?.graphicalData?.imageAlt ||
        finding?.imageAlt ||
        finding?.vizData?.imageAlt ||
        rawCaption ||
        finding?.title ||
        finding?.examName ||
        'Immagine Clinica Strumentale';

      const rawCredit =
        graphicalData?.imageCredit ||
        finding?.graphicalData?.imageCredit ||
        finding?.imageCredit ||
        finding?.vizData?.imageCredit ||
        '';

      const safeUrl = imageUrl.replace(/"/g, '&quot;');
      const safeCaption = String(rawCaption || rawAlt).replace(/"/g, '&quot;');
      const safeAlt = String(rawAlt).replace(/"/g, '&quot;');
      const safeCredit = String(rawCredit || '').trim().replace(/"/g, '&quot;');

      return `
        <figure class="clinical-real-image-slot">
          <div
            class="clinical-real-image-frame"
            data-lightbox-src="${safeUrl}"
            data-lightbox-caption="${safeCaption}"
            data-lightbox-alt="${safeAlt}"
            data-lightbox-credit="${safeCredit}"
            role="button"
            tabindex="0"
            aria-label="Ingrandisci immagine clinica: ${safeAlt}"
            title="Clicca per ingrandire l'immagine clinica"
          >
            <img
              src="${safeUrl}"
              alt="${safeAlt}"
              class="clinical-real-image-el"
              loading="lazy"
              onerror="this.style.display='none';this.parentElement.classList.add('is-broken');var fb=this.parentElement.querySelector('.clinical-real-image-fallback');if(fb){fb.style.display='flex';}"
            />
            <div class="clinical-real-image-fallback" style="display:none;" aria-live="polite">
              <span class="clinical-real-image-fallback-icon">🖼️</span>
              <span class="clinical-real-image-fallback-text">Immagine strumentale non disponibile sul percorso locale</span>
            </div>
            <div class="clinical-real-image-toolbar">
              <span class="clinical-real-image-zoom-hint">🔍 Clicca per ingrandire</span>
            </div>
          </div>
          ${(rawCaption || safeCredit) ? `
            <figcaption class="clinical-real-image-footer">
              ${rawCaption ? `<div class="clinical-real-image-caption">${rawCaption}</div>` : ''}
              ${safeCredit ? `<div class="clinical-real-image-credit">${rawCredit}</div>` : ''}
            </figcaption>
          ` : ''}
        </figure>
      `;
    };

    /**
     * 1. RENDERER SVG DINAMICO ABR (Potenziali Evocati Acustici del Tronco Encefalico)
     * Asse X: Latenza 0–10 ms | Asse Y: Ampiezza (µV) per Orecchio Destro (OD, rosso) e Sinistro (OS, blu)
     * Marca i picchi delle Onde I, III, V e l'intervallo interpicco I–V con fascia di normalità (<= 4.2 ms).
     */
    window.DiagnosticVisualizers.renderDynamicABRChart = function (gData = {}, finding = {}, isSimplified = false) {
      const rRow = (Array.isArray(gData.rightEar) && gData.rightEar[0]) || {
        intensityDbNHL: 80, waveI_ms: 1.65, waveIII_ms: 3.80, waveV_ms: 5.70, interpeakI_V_ms: 4.05
      };
      const lRow = (Array.isArray(gData.leftEar) && gData.leftEar[0]) || {
        intensityDbNHL: 80, waveI_ms: 1.58, waveIII_ms: 3.72, waveV_ms: 5.58, interpeakI_V_ms: 4.00
      };

      const W = 780;
      const H = 320;
      const padL = 68;
      const padR = 28;
      const padT = 32;
      const padB = 46;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      const xForMs = (ms) => padL + (Math.max(0, Math.min(10, Number(ms))) / 10) * plotW;

      // Sintetizza una forma d'onda ABR realistica con picchi esatti in tI, tIII, tV
      const buildAbrWavePath = (row, baseY, ampScale = 34) => {
        const t1 = Number(row.waveI_ms || 1.65);
        const t3 = Number(row.waveIII_ms || 3.80);
        const t5 = Number(row.waveV_ms || 5.70);
        const t2 = t1 + (t3 - t1) * 0.46;
        const t4 = t3 + (t5 - t3) * 0.56;
        const pts = [];
        const steps = 200;
        const gauss = (t, mu, sigma) => Math.exp(-0.5 * Math.pow((t - mu) / sigma, 2));

        for (let i = 0; i <= steps; i++) {
          const t = (i / steps) * 10;
          let uV = 0;
          // Onda I + avvallamento I'
          uV += 0.58 * gauss(t, t1, 0.14) - 0.30 * gauss(t, t1 + 0.30, 0.16);
          // Onda II
          uV += 0.24 * gauss(t, t2, 0.15) - 0.15 * gauss(t, t2 + 0.25, 0.15);
          // Onda III + avvallamento III'
          uV += 0.72 * gauss(t, t3, 0.16) - 0.38 * gauss(t, t3 + 0.34, 0.18);
          // Onda IV + Onda V + marcata deflessione negativa V' (SN10)
          uV += 0.36 * gauss(t, t4, 0.16);
          uV += 1.00 * gauss(t, t5, 0.18) - 0.72 * gauss(t, t5 + 0.52, 0.28);

          const x = xForMs(t).toFixed(1);
          const y = (baseY - uV * ampScale).toFixed(1);
          pts.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
        }

        const peakY = (tPeak) => {
          let uV = 0;
          uV += 0.58 * gauss(tPeak, t1, 0.14) - 0.30 * gauss(tPeak, t1 + 0.30, 0.16);
          uV += 0.24 * gauss(tPeak, t2, 0.15) - 0.15 * gauss(tPeak, t2 + 0.25, 0.15);
          uV += 0.72 * gauss(tPeak, t3, 0.16) - 0.38 * gauss(tPeak, t3 + 0.34, 0.18);
          uV += 0.36 * gauss(tPeak, t4, 0.16);
          uV += 1.00 * gauss(tPeak, t5, 0.18) - 0.72 * gauss(tPeak, t5 + 0.52, 0.28);
          return baseY - uV * ampScale;
        };

        return {
          path: pts.join(' '),
          peaks: [
            { label: 'I', ms: t1, x: xForMs(t1), y: peakY(t1) },
            { label: 'III', ms: t3, x: xForMs(t3), y: peakY(t3) },
            { label: 'V', ms: t5, x: xForMs(t5), y: peakY(t5) }
          ]
        };
      };

      const baseY_OD = padT + plotH * 0.33;
      const baseY_OS = padT + plotH * 0.77;
      const odWave = buildAbrWavePath(rRow, baseY_OD, 32);
      const osWave = buildAbrWavePath(lRow, baseY_OS, 32);

      // Fascia di normalità latenza Onda V a 80 dB nHL (5.1 – 5.85 ms)
      const normVStart = xForMs(5.1);
      const normVWidth = xForMs(5.85) - normVStart;

      // Griglia verticale ogni 1 ms (0..10 ms)
      let gridSvg = '';
      for (let ms = 0; ms <= 10; ms++) {
        const gx = xForMs(ms).toFixed(1);
        gridSvg += `
          <line x1="${gx}" y1="${padT}" x2="${gx}" y2="${padT + plotH}" stroke="rgba(148,163,184,0.14)" stroke-width="1" stroke-dasharray="${ms % 2 === 0 ? 'none' : '3,3'}" />
          <text x="${gx}" y="${padT + plotH + 18}" fill="#94a3b8" font-family="monospace" font-size="10.5" text-anchor="middle">${ms}.0</text>
        `;
      }

      const renderPeakMarkers = (peaks, color, prefix) =>
        peaks.map(p => `
          <line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${(p.y - 12).toFixed(1)}" stroke="${color}" stroke-width="1.4" />
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.8" fill="#0f172a" stroke="${color}" stroke-width="2.2" />
          <rect x="${(p.x - 24).toFixed(1)}" y="${(p.y - 29).toFixed(1)}" width="48" height="16" rx="3" fill="#0f172a" stroke="${color}" stroke-width="1" />
          <text x="${p.x.toFixed(1)}" y="${(p.y - 18).toFixed(1)}" fill="#f8fafc" font-family="monospace" font-size="9.5" font-weight="bold" text-anchor="middle">${p.label}: ${p.ms.toFixed(2)}</text>
        `).join('');

      const odI_x = odWave.peaks[0].x;
      const odV_x = odWave.peaks[2].x;
      const odIV_ms = Number(rRow.interpeakI_V_ms || (rRow.waveV_ms - rRow.waveI_ms)).toFixed(2);
      const odIV_altered = Number(odIV_ms) > 4.25;
      const brkY_OD = baseY_OD + 24;

      const osI_x = osWave.peaks[0].x;
      const osV_x = osWave.peaks[2].x;
      const osIV_ms = Number(lRow.interpeakI_V_ms || (lRow.waveV_ms - lRow.waveI_ms)).toFixed(2);
      const osIV_altered = Number(osIV_ms) > 4.25;
      const brkY_OS = baseY_OS + 24;

      return `
        <div class="clinical-chart-card dynamic-svg-chart-card">
          <div class="clinical-chart-header">
            <span class="clinical-chart-title">TRACCIATO POTENZIALI EVOCATI ACUSTICI (ABR — CLICK ${rRow.intensityDbNHL || 80} dB nHL)</span>
            <span class="clinical-chart-std">Onde I, III, V • Interpicco I–V (v.n. ≤ 4.20 ms)</span>
          </div>
          <svg viewBox="0 0 ${W} ${H}" class="clinical-svg-chart abr-dynamic-svg" role="img" aria-label="Tracciato ABR Orecchio Destro e Sinistro con Onde I, III, V">
            <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" rx="6" fill="#040916" stroke="rgba(148,163,184,0.25)" stroke-width="1" />

            <!-- Fascia discreta di normalità Latenza Assoluta Onda V (5.10–5.85 ms) -->
            <rect x="${normVStart.toFixed(1)}" y="${padT + 1}" width="${normVWidth.toFixed(1)}" height="${plotH - 2}" fill="rgba(16, 185, 129, 0.08)" />
            <text x="${(normVStart + normVWidth / 2).toFixed(1)}" y="${padT + 13}" fill="#34d399" font-family="monospace" font-size="9" text-anchor="middle" opacity="0.85">Range Onda V</text>

            ${gridSvg}

            <!-- Linee isoelettriche 0 µV per OD e OS -->
            <line x1="${padL}" y1="${baseY_OD.toFixed(1)}" x2="${padL + plotW}" y2="${baseY_OD.toFixed(1)}" stroke="rgba(239,68,68,0.25)" stroke-width="1" stroke-dasharray="4,4" />
            <line x1="${padL}" y1="${baseY_OS.toFixed(1)}" x2="${padL + plotW}" y2="${baseY_OS.toFixed(1)}" stroke="rgba(59,130,246,0.25)" stroke-width="1" stroke-dasharray="4,4" />

            <!-- Etichette Asse Y (Canali OD e OS + scala µV) -->
            <text x="${padL - 10}" y="${(baseY_OD - 4).toFixed(1)}" fill="#f87171" font-family="monospace" font-size="11" font-weight="bold" text-anchor="end">OD (${rRow.intensityDbNHL || 80}dB)</text>
            <text x="${padL - 10}" y="${(baseY_OD + 10).toFixed(1)}" fill="#94a3b8" font-family="monospace" font-size="9.5" text-anchor="end">±0.5 µV</text>

            <text x="${padL - 10}" y="${(baseY_OS - 4).toFixed(1)}" fill="#60a5fa" font-family="monospace" font-size="11" font-weight="bold" text-anchor="end">OS (${lRow.intensityDbNHL || 80}dB)</text>
            <text x="${padL - 10}" y="${(baseY_OS + 10).toFixed(1)}" fill="#94a3b8" font-family="monospace" font-size="9.5" text-anchor="end">±0.5 µV</text>

            <!-- Curva ABR OD (Rosso) e Marker I, III, V -->
            <path d="${odWave.path}" fill="none" stroke="#ef4444" stroke-width="2.3" stroke-linecap="round" />
            ${renderPeakMarkers(odWave.peaks, '#ef4444', 'OD')}

            <!-- Parentesi Interpicco I-V OD -->
            <line x1="${odI_x.toFixed(1)}" y1="${(brkY_OD - 4).toFixed(1)}" x2="${odI_x.toFixed(1)}" y2="${(brkY_OD + 2).toFixed(1)}" stroke="#fca5a5" stroke-width="1.3" />
            <line x1="${odV_x.toFixed(1)}" y1="${(brkY_OD - 4).toFixed(1)}" x2="${odV_x.toFixed(1)}" y2="${(brkY_OD + 2).toFixed(1)}" stroke="#fca5a5" stroke-width="1.3" />
            <line x1="${odI_x.toFixed(1)}" y1="${brkY_OD.toFixed(1)}" x2="${odV_x.toFixed(1)}" y2="${brkY_OD.toFixed(1)}" stroke="#fca5a5" stroke-width="1.3" stroke-dasharray="3,2" />
            <text x="${((odI_x + odV_x) / 2).toFixed(1)}" y="${(brkY_OD + 12).toFixed(1)}" fill="${odIV_altered ? '#fbbf24' : '#fca5a5'}" font-family="monospace" font-size="9.5" font-weight="bold" text-anchor="middle">
              Δ I–V OD: ${odIV_ms} ms ${odIV_altered ? '(>4.20)' : '(v.n.≤4.20)'}
            </text>

            <!-- Curva ABR OS (Blu) e Marker I, III, V -->
            <path d="${osWave.path}" fill="none" stroke="#3b82f6" stroke-width="2.3" stroke-linecap="round" />
            ${renderPeakMarkers(osWave.peaks, '#3b82f6', 'OS')}

            <!-- Parentesi Interpicco I-V OS -->
            <line x1="${osI_x.toFixed(1)}" y1="${(brkY_OS - 4).toFixed(1)}" x2="${osI_x.toFixed(1)}" y2="${(brkY_OS + 2).toFixed(1)}" stroke="#93c5fd" stroke-width="1.3" />
            <line x1="${osV_x.toFixed(1)}" y1="${(brkY_OS - 4).toFixed(1)}" x2="${osV_x.toFixed(1)}" y2="${(brkY_OS + 2).toFixed(1)}" stroke="#93c5fd" stroke-width="1.3" />
            <line x1="${osI_x.toFixed(1)}" y1="${brkY_OS.toFixed(1)}" x2="${osV_x.toFixed(1)}" y2="${brkY_OS.toFixed(1)}" stroke="#93c5fd" stroke-width="1.3" stroke-dasharray="3,2" />
            <text x="${((osI_x + osV_x) / 2).toFixed(1)}" y="${(brkY_OS + 12).toFixed(1)}" fill="${osIV_altered ? '#fbbf24' : '#93c5fd'}" font-family="monospace" font-size="9.5" font-weight="bold" text-anchor="middle">
              Δ I–V OS: ${osIV_ms} ms ${osIV_altered ? '(>4.20)' : '(v.n.≤4.20)'}
            </text>

            <!-- Titolo Asse X -->
            <text x="${padL + plotW / 2}" y="${H - 8}" fill="#cbd5e1" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">
              Latenza Post-Stimolo (ms) — Scala 0.0 – 10.0 ms
            </text>
          </svg>
          <div class="clinical-chart-legend">
            <span class="legend-item"><span class="legend-symbol legend-od-air">●―</span> Orecchio Destro (OD) — Onde I, III, V</span>
            <span class="legend-item"><span class="legend-symbol legend-os-air">●―</span> Orecchio Sinistro (OS) — Onde I, III, V</span>
            <span class="legend-item" style="color:#34d399;">▮ Fascia Latenza Onda V fisiologica (5.10–5.85 ms @ 80 dB nHL)</span>
          </div>
        </div>
      `;
    };

    /**
     * 2. RENDERER SVG DINAMICO HRM — VERO CLOUSE PLOT (Mappa Spazio-Temporale Topografica a Colori)
     * Asse X: Tempo deglutitorio (0–800 ms coerente con pressureTrace)
     * Asse Y: Distretti anatomici dall'alto verso il basso (Velofaringe, Mesofaringe, Sfintere UES, Esofago prossimale)
     * Scala cromatica (Colorbar a destra): 0 -> 160+ mmHg (blu scuro -> azzurro/ciano -> verde -> giallo -> rosso/magenta).
     */
    window.DiagnosticVisualizers.renderDynamicHRMChart = function (gData = {}, finding = {}, isSimplified = false) {
      const trace = Array.isArray(gData.pressureTrace) && gData.pressureTrace.length > 0
        ? gData.pressureTrace
        : [
            { timeMs: 0, velopharyngealPressureMmHg: 12, mesopharyngealPressureMmHg: 10, uesPressureMmHg: 68 },
            { timeMs: 200, velopharyngealPressureMmHg: 135, mesopharyngealPressureMmHg: 45, uesPressureMmHg: 40 },
            { timeMs: 400, velopharyngealPressureMmHg: 80, mesopharyngealPressureMmHg: 115, uesPressureMmHg: 14.2 },
            { timeMs: 600, velopharyngealPressureMmHg: 25, mesopharyngealPressureMmHg: 60, uesPressureMmHg: 52 },
            { timeMs: 800, velopharyngealPressureMmHg: 15, mesopharyngealPressureMmHg: 18, uesPressureMmHg: 72 }
          ];
      const ues = gData.uesMetrics || {};
      const bolus = String(gData.bolusConsistency || 'IDDSI 0').replace('_', ' ');
      const repLower = String(finding?.reportText || finding?.clinicalInterpretation || '').toLowerCase();

      const W = 780;
      const H = 330;
      const padL = 138;
      const padT = 30;
      const padB = 46;
      const plotW = 532;
      const plotH = H - padT - padB; // 254

      const times = trace.map(p => Number(p.timeMs || 0));
      const minT = Math.min(...times, 0);
      const maxT = Math.max(...times, 800);

      // Rileva condizioni specifiche dell'esofago prossimale/corpo esofageo dal caso
      const hasAorticBand = repLower.includes('banda di alta pressione') || repLower.includes('impronta pulsatile');
      const hasAperistalsis = repLower.includes('aperistalsi');

      // Costruisce la quarta riga anatomica (Esofago prossimale) coerente con i dati del caso
      const enrichedTrace = trace.map((p, idx) => {
        const t = Number(p.timeMs || idx * 200);
        let esoP = 8;
        if (hasAorticBand) {
          esoP = t >= 350 && t <= 650 ? Number(ues.residualPressureMmHg || 24.5) : 14;
        } else if (hasAperistalsis) {
          esoP = t >= 350 && t <= 700 ? 18 : 10;
        } else {
          if (t === 0) esoP = 6;
          else if (t <= 200) esoP = 8;
          else if (t <= 400) esoP = 14;
          else if (t <= 600) esoP = 58;
          else esoP = 42;
        }
        return {
          t,
          velo: Number(p.velopharyngealPressureMmHg || 0),
          meso: Number(p.mesopharyngealPressureMmHg || 0),
          ues: Number(p.uesPressureMmHg || 0),
          eso: esoP
        };
      });

      // Funzione di mappatura pressione (0..160+ mmHg) -> Colore Clouse Plot
      const clouseStops = [
        { p: 0, rgb: [8, 20, 72] },       // Blu notte profondo (0 mmHg)
        { p: 12, rgb: [14, 116, 190] },   // Azzurro/Ciano (soglia rilasciamento UES < 12 mmHg)
        { p: 32, rgb: [16, 185, 129] },   // Verde smeraldo (20-35 mmHg)
        { p: 65, rgb: [250, 204, 21] },   // Giallo intenso (tono basale UES ~65 mmHg)
        { p: 105, rgb: [249, 115, 22] },  // Arancio vivo (spinta faringea > 100 mmHg)
        { p: 135, rgb: [225, 29, 72] },   // Rosso cremisi (picco contrattile 135 mmHg)
        { p: 160, rgb: [168, 28, 175] }   // Magenta alta pressione (160+ mmHg)
      ];

      const pressureToRgb = (val) => {
        const p = Math.max(0, Math.min(160, Number(val) || 0));
        for (let i = 0; i < clouseStops.length - 1; i++) {
          const s0 = clouseStops[i];
          const s1 = clouseStops[i + 1];
          if (p >= s0.p && p <= s1.p) {
            const ratio = (p - s0.p) / Math.max(0.001, s1.p - s0.p);
            const r = Math.round(s0.rgb[0] + (s1.rgb[0] - s0.rgb[0]) * ratio);
            const g = Math.round(s0.rgb[1] + (s1.rgb[1] - s0.rgb[1]) * ratio);
            const b = Math.round(s0.rgb[2] + (s1.rgb[2] - s0.rgb[2]) * ratio);
            return `rgb(${r},${g},${b})`;
          }
        }
        const last = clouseStops[clouseStops.length - 1].rgb;
        return `rgb(${last[0]},${last[1]},${last[2]})`;
      };

      // Interpolazione coseno morbida tra punti temporali e livelli anatomici Y (0=Velo, 1=Meso, 2=UES, 3=Eso)
      const smoothStep = (mu) => (1 - Math.cos(mu * Math.PI)) * 0.5;

      const sampleTraceAtTime = (tMs) => {
        if (tMs <= enrichedTrace[0].t) return enrichedTrace[0];
        const last = enrichedTrace[enrichedTrace.length - 1];
        if (tMs >= last.t) return last;
        for (let i = 0; i < enrichedTrace.length - 1; i++) {
          const a = enrichedTrace[i];
          const b = enrichedTrace[i + 1];
          if (tMs >= a.t && tMs <= b.t) {
            const mu = smoothStep((tMs - a.t) / Math.max(1, b.t - a.t));
            return {
              t: tMs,
              velo: a.velo + (b.velo - a.velo) * mu,
              meso: a.meso + (b.meso - a.meso) * mu,
              ues: a.ues + (b.ues - a.ues) * mu,
              eso: a.eso + (b.eso - a.eso) * mu
            };
          }
        }
        return last;
      };

      // Posizioni verticali normalizzate (0..1) dei 4 distretti anatomici
      const zoneCenters = [0.13, 0.38, 0.64, 0.88];

      const samplePressureAt = (tMs, yNorm) => {
        const s = sampleTraceAtTime(tMs);
        const vals = [s.velo, s.meso, s.ues, s.eso];
        if (yNorm <= zoneCenters[0]) return vals[0];
        if (yNorm >= zoneCenters[3]) return vals[3];
        for (let i = 0; i < zoneCenters.length - 1; i++) {
          if (yNorm >= zoneCenters[i] && yNorm <= zoneCenters[i + 1]) {
            const mu = smoothStep((yNorm - zoneCenters[i]) / (zoneCenters[i + 1] - zoneCenters[i]));
            return vals[i] + (vals[i + 1] - vals[i]) * mu;
          }
        }
        return vals[2];
      };

      // Costruzione griglia SVG topografica ad alta risoluzione (56 colonne x 28 righe)
      const cols = 56;
      const rows = 28;
      const cellW = plotW / cols;
      const cellH = plotH / rows;
      let heatmapCellsSvg = '';

      for (let r = 0; r < rows; r++) {
        const yNorm = (r + 0.5) / rows;
        const cy = (padT + r * cellH).toFixed(1);
        for (let c = 0; c < cols; c++) {
          const tNorm = (c + 0.5) / cols;
          const tMs = minT + tNorm * (maxT - minT);
          const pVal = samplePressureAt(tMs, yNorm);
          const fillCol = pressureToRgb(pVal);
          const cx = (padL + c * cellW).toFixed(1);
          heatmapCellsSvg += `<rect x="${cx}" y="${cy}" width="${(cellW + 0.65).toFixed(1)}" height="${(cellH + 0.65).toFixed(1)}" fill="${fillCol}" />`;
        }
      }

      const xForT = (t) => padL + ((Number(t) - minT) / Math.max(1, maxT - minT)) * plotW;
      const yForZone = (idx) => padT + zoneCenters[idx] * plotH;

      // Riferimenti dei punti chiave sul Clouse Plot
      const peakVelo = enrichedTrace.reduce((m, c) => (c.velo > m.velo ? c : m), enrichedTrace[0]);
      const peakMeso = enrichedTrace.reduce((m, c) => (c.meso > m.meso ? c : m), enrichedTrace[0]);
      const nadirUes = enrichedTrace.reduce((m, c) => (c.ues < m.ues ? c : m), enrichedTrace[0]);
      const uesResidual = Number(ues.residualPressureMmHg ?? nadirUes.ues);
      const uesRelaxMs = Number(ues.relaxationDurationMs ?? 480);

      // Griglia temporale verticale e tacche asse X
      let vGridSvg = '';
      enrichedTrace.forEach(pt => {
        const gx = xForT(pt.t).toFixed(1);
        vGridSvg += `
          <line x1="${gx}" y1="${padT}" x2="${gx}" y2="${padT + plotH}" stroke="rgba(255,255,255,0.16)" stroke-width="1" stroke-dasharray="3,4" />
          <text x="${gx}" y="${padT + plotH + 18}" fill="#94a3b8" font-family="monospace" font-size="10.5" text-anchor="middle">${pt.t} ms</text>
        `;
      });

      // Linee divisorie orizzontali ed etichette distretti anatomici (Asse Y a sinistra)
      const zonesMeta = [
        { title: 'Velofaringe', sub: 'Chiusura velare', y: yForZone(0) },
        { title: 'Mesofaringe', sub: 'Base lingua / Costrittori', y: yForZone(1) },
        { title: 'Sfintere UES', sub: 'M. Cricofaringeo', y: yForZone(2) },
        { title: 'Esofago pross.', sub: hasAorticBand ? 'Impronta vascolare' : (hasAperistalsis ? 'Aperistalsi' : 'Onda primaria'), y: yForZone(3) }
      ];

      let zonesLabelsSvg = '';
      zonesMeta.forEach((z, idx) => {
        if (idx > 0) {
          const sepY = ((zonesMeta[idx - 1].y + z.y) / 2).toFixed(1);
          zonesLabelsSvg += `<line x1="${padL}" y1="${sepY}" x2="${padL + plotW}" y2="${sepY}" stroke="rgba(255,255,255,0.18)" stroke-width="1" stroke-dasharray="4,4" />`;
        }
        zonesLabelsSvg += `
          <text x="${padL - 10}" y="${(z.y - 3).toFixed(1)}" fill="#f1f5f9" font-family="sans-serif" font-size="11.5" font-weight="bold" text-anchor="end">${z.title}</text>
          <text x="${padL - 10}" y="${(z.y + 11).toFixed(1)}" fill="#94a3b8" font-family="monospace" font-size="9.5" text-anchor="end">${z.sub}</text>
        `;
      });

      // Finestra di rilasciamento UES centrata sul nadir (x = nadir.t)
      const uesY = yForZone(2);
      const winStartT = Math.max(minT + 40, nadirUes.t - uesRelaxMs / 2);
      const winEndT = Math.min(maxT - 40, nadirUes.t + uesRelaxMs / 2);
      const winX = xForT(winStartT);
      const winW = Math.max(40, xForT(winEndT) - winX);
      const isUesIncomplete = uesResidual > 12;

      // Posizioni prive di collisioni per i 3 callout (Picco Velo, Picco Meso, Finestra UES)
      const vx = Math.max(padL + 66, Math.min(padL + plotW - 66, xForT(peakVelo.t)));
      const vy = yForZone(0);

      const mx = Math.max(padL + 68, Math.min(padL + plotW - 68, xForT(peakMeso.t)));
      const my = yForZone(1);

      const ux = Math.max(padL + 84, Math.min(padL + plotW - 84, xForT(nadirUes.t)));

      // Colorbar verticale a destra (x = 688..704)
      const cbX = padL + plotW + 18;
      const cbW = 16;
      const cbTicks = [160, 120, 80, 40, 12, 0];
      const cbTicksSvg = cbTicks.map(pTick => {
        const ty = (padT + plotH - (pTick / 160) * plotH).toFixed(1);
        return `
          <line x1="${cbX + cbW}" y1="${ty}" x2="${cbX + cbW + 5}" y2="${ty}" stroke="#cbd5e1" stroke-width="1.2" />
          <text x="${cbX + cbW + 8}" y="${(Number(ty) + 3.5).toFixed(1)}" fill="${pTick === 12 ? '#38bdf8' : '#cbd5e1'}" font-family="monospace" font-size="9.5" font-weight="${pTick === 12 ? 'bold' : 'normal'}">${pTick === 160 ? '160+' : pTick}</text>
        `;
      }).join('');

      return `
        <div class="clinical-chart-card dynamic-svg-chart-card">
          <div class="clinical-chart-header">
            <span class="clinical-chart-title">TOPOGRAFIA PRESSORIA MANOMETRICA AD ALTA RISOLUZIONE (CLOUSE PLOT HRM — BOLO ${bolus})</span>
            <span class="clinical-chart-std">UES Riposo: ${ues.restingPressureMmHg ?? 68} mmHg • Residua: ${uesResidual} mmHg (${uesRelaxMs} ms)</span>
          </div>
          <svg viewBox="0 0 ${W} ${H}" class="clinical-svg-chart hrm-dynamic-svg" role="img" aria-label="Mappa topografica Clouse Plot Manometria HRM per Velofaringe, Mesofaringe, Sfintere UES ed Esofago prossimale">
            <defs>
              <clipPath id="clousePlotClip">
                <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" rx="6" />
              </clipPath>
              <linearGradient id="clouseColorbarGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stop-color="rgb(8,20,72)" />
                <stop offset="7.5%" stop-color="rgb(14,116,190)" />
                <stop offset="20%" stop-color="rgb(16,185,129)" />
                <stop offset="40.6%" stop-color="rgb(250,204,21)" />
                <stop offset="65.6%" stop-color="rgb(249,115,22)" />
                <stop offset="84.4%" stop-color="rgb(225,29,72)" />
                <stop offset="100%" stop-color="rgb(168,28,175)" />
              </linearGradient>
            </defs>

            <!-- Mappa Topografica Spazio-Temporale Interpolata -->
            <g clip-path="url(#clousePlotClip)">
              ${heatmapCellsSvg}
            </g>

            <!-- Bordo area topografica -->
            <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" rx="6" fill="none" stroke="rgba(148,163,184,0.38)" stroke-width="1.2" />

            ${vGridSvg}
            ${zonesLabelsSvg}

            <!-- Linea guida tratteggiata propagazione onda faringea (Velofaringe -> Mesofaringe) -->
            <line x1="${xForT(peakVelo.t).toFixed(1)}" y1="${vy.toFixed(1)}" x2="${xForT(peakMeso.t).toFixed(1)}" y2="${my.toFixed(1)}" stroke="rgba(255,255,255,0.75)" stroke-width="1.8" stroke-dasharray="4,3" />

            <!-- Marker Picco Velofaringeo -->
            <circle cx="${xForT(peakVelo.t).toFixed(1)}" cy="${vy.toFixed(1)}" r="4" fill="#0f172a" stroke="#ffffff" stroke-width="2" />
            <rect x="${(vx - 58).toFixed(1)}" y="${(vy - 24).toFixed(1)}" width="116" height="17" rx="4" fill="rgba(15,23,42,0.9)" stroke="#38bdf8" stroke-width="1.1" />
            <text x="${vx.toFixed(1)}" y="${(vy - 12).toFixed(1)}" fill="#e0f2fe" font-family="monospace" font-size="9.5" font-weight="bold" text-anchor="middle">Picco Velo: ${peakVelo.velo} mmHg</text>

            <!-- Marker Picco Mesofaringeo -->
            <circle cx="${xForT(peakMeso.t).toFixed(1)}" cy="${my.toFixed(1)}" r="4" fill="#0f172a" stroke="#ffffff" stroke-width="2" />
            <rect x="${(mx - 60).toFixed(1)}" y="${(my - 24).toFixed(1)}" width="120" height="17" rx="4" fill="rgba(15,23,42,0.9)" stroke="#fbbf24" stroke-width="1.1" />
            <text x="${mx.toFixed(1)}" y="${(my - 12).toFixed(1)}" fill="#fef3c7" font-family="monospace" font-size="9.5" font-weight="bold" text-anchor="middle">Picco Meso: ${peakMeso.meso} mmHg</text>

            <!-- Finestra Rilasciamento UES e Nadir -->
            <rect x="${winX.toFixed(1)}" y="${(uesY - 18).toFixed(1)}" width="${winW.toFixed(1)}" height="36" rx="5" fill="none" stroke="${isUesIncomplete ? '#fbbf24' : '#38bdf8'}" stroke-width="1.8" stroke-dasharray="5,3" />
            <circle cx="${xForT(nadirUes.t).toFixed(1)}" cy="${uesY.toFixed(1)}" r="4" fill="#0f172a" stroke="${isUesIncomplete ? '#fbbf24' : '#38bdf8'}" stroke-width="2" />
            <rect x="${(ux - 78).toFixed(1)}" y="${(uesY + 21).toFixed(1)}" width="156" height="17" rx="4" fill="rgba(15,23,42,0.92)" stroke="${isUesIncomplete ? '#fbbf24' : '#34d399'}" stroke-width="1.1" />
            <text x="${ux.toFixed(1)}" y="${(uesY + 33).toFixed(1)}" fill="${isUesIncomplete ? '#fde68a' : '#a7f3d0'}" font-family="monospace" font-size="9.5" font-weight="bold" text-anchor="middle">
              Nadir UES: ${uesResidual} mmHg (${uesRelaxMs}ms)
            </text>

            <!-- Colorbar Scala Pressoria (mmHg) a Destra -->
            <text x="${cbX + cbW / 2 + 10}" y="${padT - 8}" fill="#cbd5e1" font-family="monospace" font-size="9.5" font-weight="bold" text-anchor="middle">mmHg</text>
            <rect x="${cbX}" y="${padT}" width="${cbW}" height="${plotH}" rx="4" fill="url(#clouseColorbarGrad)" stroke="rgba(148,163,184,0.4)" stroke-width="1" />
            ${cbTicksSvg}

            <!-- Titolo Asse X -->
            <text x="${padL + plotW / 2}" y="${H - 8}" fill="#cbd5e1" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">
              Tempo Deglutitorio (ms) — Topografia Spazio-Temporale Faringo-UES
            </text>
          </svg>
          <div class="clinical-chart-legend">
            <span class="legend-item"><span class="legend-symbol" style="color:#e11d48;">▮</span> Alta Pressione Contrattile (&gt;100–160 mmHg: Rosso/Magenta)</span>
            <span class="legend-item"><span class="legend-symbol" style="color:#facc15;">▮</span> Tono Basale UES (~40–80 mmHg: Verde/Giallo)</span>
            <span class="legend-item"><span class="legend-symbol" style="color:#0ea5e9;">▮</span> Finestra Rilasciamento UES (&lt;12 mmHg: Blu/Ciano)</span>
          </div>
        </div>
      `;
    };

    /**
     * 3. RENDERER SVG DINAMICO VOICE_ACOUSTICS (Analisi Acustica Multidimensionale MDVP & Pitch Contour)
     * Sinistra: Curva temporale F0 (Hz) e Intensità (dB) da pitchContour
     * Destra: Pannello compatto con indicatori di range normativo per Jitter (<1.04%), Shimmer (<3.81%), HNR (>20 dB) e F1/F2/F3.
     */
    window.DiagnosticVisualizers.renderDynamicVoiceAcousticsChart = function (gData = {}, finding = {}, isSimplified = false) {
      const contour = Array.isArray(gData.pitchContour) && gData.pitchContour.length > 0
        ? gData.pitchContour
        : [
            { timeSec: 0, f0Hz: 162, intensityDb: 68 },
            { timeSec: 0.5, f0Hz: 158, intensityDb: 66 },
            { timeSec: 1.0, f0Hz: 171, intensityDb: 70 },
            { timeSec: 1.5, f0Hz: 149, intensityDb: 63 },
            { timeSec: 2.0, f0Hz: 165, intensityDb: 67 }
          ];

      const meanF0 = Number(gData.fundamentalFrequencyF0Hz || 160);
      const jitter = Number(gData.jitterPercent ?? 1.0);
      const shimmer = Number(gData.shimmerPercent ?? 3.5);
      const hnr = Number(gData.hnrDb ?? 21.0);
      const formants = gData.formantsHz || { f1: 500, f2: 1450, f3: 2500 };

      const W = 780;
      const H = 310;
      const padL = 58;
      const padT = 30;
      const padB = 46;
      const plotW = 420;
      const plotH = H - padT - padB;

      const times = contour.map(p => Number(p.timeSec || 0));
      const minT = Math.min(...times, 0);
      const maxT = Math.max(...times, 2.0);
      const f0Vals = contour.map(p => Number(p.f0Hz || meanF0));
      const minF0 = Math.max(60, Math.floor((Math.min(...f0Vals, meanF0) - 25) / 20) * 20);
      const maxF0 = Math.ceil((Math.max(...f0Vals, meanF0) + 25) / 20) * 20;

      // Margine interno orizzontale (24px per lato) per evitare che i punti a 0.0s e 2.0s tocchino i bordi o altre etichette
      const innerPadX = 24;
      const xForT = (t) => padL + innerPadX + ((Number(t) - minT) / Math.max(0.1, maxT - minT)) * (plotW - innerPadX * 2);
      const yForF0 = (f) => padT + plotH - ((Math.max(minF0, Math.min(maxF0, Number(f))) - minF0) / Math.max(10, maxF0 - minF0)) * plotH;

      const f0Pts = contour.map(p => ({
        x: xForT(p.timeSec),
        y: yForF0(p.f0Hz),
        f0: Number(p.f0Hz),
        db: Number(p.intensityDb || 65),
        t: Number(p.timeSec)
      }));

      const buildLinePath = (pts) =>
        pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

      let hGridSvg = '';
      const stepF0 = Math.max(10, Math.round((maxF0 - minF0) / 4 / 5) * 5);
      for (let fVal = minF0; fVal <= maxF0; fVal += stepF0) {
        const gy = yForF0(fVal).toFixed(1);
        hGridSvg += `
          <line x1="${padL}" y1="${gy}" x2="${padL + plotW}" y2="${gy}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
          <text x="${padL - 8}" y="${(Number(gy) + 4).toFixed(1)}" fill="#94a3b8" font-family="monospace" font-size="10" text-anchor="end">${fVal}</text>
        `;
      }

      let vGridSvg = '';
      f0Pts.forEach(pt => {
        const gx = pt.x.toFixed(1);
        vGridSvg += `
          <line x1="${gx}" y1="${padT}" x2="${gx}" y2="${padT + plotH}" stroke="rgba(148,163,184,0.12)" stroke-width="1" stroke-dasharray="3,3" />
          <text x="${gx}" y="${padT + plotH + 18}" fill="#94a3b8" font-family="monospace" font-size="10" text-anchor="middle">${pt.t.toFixed(1)}s</text>
        `;
      });

      const yMeanF0 = yForF0(meanF0);

      // Pannello destro (x = 496..762) con indicatori Jitter, Shimmer, HNR e Formanti
      const panelX = 496;
      const panelW = 266;
      const jAlt = jitter > 1.04;
      const sAlt = shimmer > 3.81;
      const hAlt = hnr < 20;

      const jBarW = Math.min(1, jitter / 4.0) * 230;
      const jThreshX = panelX + 18 + (1.04 / 4.0) * 230;

      const sBarW = Math.min(1, shimmer / 10.0) * 230;
      const sThreshX = panelX + 18 + (3.81 / 10.0) * 230;

      const hBarW = Math.min(1, hnr / 30.0) * 230;
      const hThreshX = panelX + 18 + (20.0 / 30.0) * 230;

      return `
        <div class="clinical-chart-card dynamic-svg-chart-card">
          <div class="clinical-chart-header">
            <span class="clinical-chart-title">TRACCIATO CONTOUR F0 &amp; INDICI DI PERTURBAZIONE ACUSTICA (MDVP)</span>
            <span class="clinical-chart-std">F0 Media: ${meanF0} Hz • Jitter: ${jitter}% • Shimmer: ${shimmer}% • HNR: ${hnr} dB</span>
          </div>
          <svg viewBox="0 0 ${W} ${H}" class="clinical-svg-chart voice-dynamic-svg" role="img" aria-label="Tracciato Pitch Contour F0 e indicatori MDVP Jitter, Shimmer, HNR">
            <!-- Quadrante Sinistro: Pitch Contour F0 nel tempo -->
            <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" rx="6" fill="#040916" stroke="rgba(148,163,184,0.25)" stroke-width="1" />

            ${hGridSvg}
            ${vGridSvg}

            <!-- Fascia ±5% attorno a F0 Media -->
            <rect x="${padL + 1}" y="${yForF0(meanF0 * 1.05).toFixed(1)}" width="${plotW - 2}" height="${Math.max(4, yForF0(meanF0 * 0.95) - yForF0(meanF0 * 1.05)).toFixed(1)}" fill="rgba(56, 189, 248, 0.08)" />
            <line x1="${padL}" y1="${yMeanF0.toFixed(1)}" x2="${padL + plotW}" y2="${yMeanF0.toFixed(1)}" stroke="rgba(56, 189, 248, 0.45)" stroke-width="1.2" stroke-dasharray="4,3" />

            <!-- Pill discreto in alto a destra dentro l'area del grafico per F0 Media (zero collisioni con i punti della curva) -->
            <rect x="${padL + plotW - 126}" y="${padT + 8}" width="118" height="19" rx="4" fill="rgba(15, 23, 42, 0.92)" stroke="rgba(56, 189, 248, 0.45)" stroke-width="1" />
            <text x="${padL + plotW - 67}" y="${padT + 21}" fill="#38bdf8" font-family="monospace" font-size="9.5" font-weight="bold" text-anchor="middle">F0 Media: ${meanF0} Hz</text>

            <!-- Curva Pitch Contour F0 -->
            <path d="${buildLinePath(f0Pts)}" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linejoin="round" />
            ${f0Pts.map(p => `
              <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2" />
              <text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" fill="#e0f2fe" font-family="monospace" font-size="9.5" font-weight="bold" text-anchor="middle">${p.f0}Hz</text>
              <text x="${p.x.toFixed(1)}" y="${(p.y + 16).toFixed(1)}" fill="#94a3b8" font-family="monospace" font-size="8.5" text-anchor="middle">${p.db}dB</text>
            `).join('')}

            <text x="16" y="${padT + plotH / 2}" fill="#94a3b8" font-family="monospace" font-size="10.5" text-anchor="middle" transform="rotate(-90 16 ${padT + plotH / 2})">Frequenza F0 (Hz)</text>
            <text x="${padL + plotW / 2}" y="${H - 8}" fill="#cbd5e1" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">
              Tempo Emissione Vocale (s)
            </text>

            <!-- Quadrante Destro: Pannello Indicatori Normativi MDVP -->
            <rect x="${panelX}" y="${padT}" width="${panelW}" height="${plotH}" rx="6" fill="#080f20" stroke="rgba(148,163,184,0.22)" stroke-width="1" />
            <text x="${panelX + 18}" y="${padT + 20}" fill="#38bdf8" font-family="monospace" font-size="10.5" font-weight="bold">INDICI DI PERTURBAZIONE MDVP</text>

            <!-- 1. Jitter (v.n. < 1.04%) -->
            <text x="${panelX + 18}" y="${padT + 46}" fill="#cbd5e1" font-family="sans-serif" font-size="10.5" font-weight="bold">Jitter (v.n. &lt; 1.04%)</text>
            <text x="${panelX + panelW - 18}" y="${padT + 46}" fill="${jAlt ? '#fbbf24' : '#34d399'}" font-family="monospace" font-size="11" font-weight="bold" text-anchor="end">${jitter}%</text>
            <rect x="${panelX + 18}" y="${padT + 53}" width="230" height="8" rx="4" fill="#1e293b" />
            <rect x="${panelX + 18}" y="${padT + 53}" width="${jBarW.toFixed(1)}" height="8" rx="4" fill="${jAlt ? '#f59e0b' : '#10b981'}" />
            <line x1="${jThreshX.toFixed(1)}" y1="${padT + 50}" x2="${jThreshX.toFixed(1)}" y2="${padT + 64}" stroke="#f8fafc" stroke-width="1.5" />

            <!-- 2. Shimmer (v.n. < 3.81%) -->
            <text x="${panelX + 18}" y="${padT + 92}" fill="#cbd5e1" font-family="sans-serif" font-size="10.5" font-weight="bold">Shimmer (v.n. &lt; 3.81%)</text>
            <text x="${panelX + panelW - 18}" y="${padT + 92}" fill="${sAlt ? '#fbbf24' : '#34d399'}" font-family="monospace" font-size="11" font-weight="bold" text-anchor="end">${shimmer}%</text>
            <rect x="${panelX + 18}" y="${padT + 99}" width="230" height="8" rx="4" fill="#1e293b" />
            <rect x="${panelX + 18}" y="${padT + 99}" width="${sBarW.toFixed(1)}" height="8" rx="4" fill="${sAlt ? '#f59e0b' : '#10b981'}" />
            <line x1="${sThreshX.toFixed(1)}" y1="${padT + 96}" x2="${sThreshX.toFixed(1)}" y2="${padT + 110}" stroke="#f8fafc" stroke-width="1.5" />

            <!-- 3. HNR (v.n. > 20 dB) -->
            <text x="${panelX + 18}" y="${padT + 138}" fill="#cbd5e1" font-family="sans-serif" font-size="10.5" font-weight="bold">HNR (v.n. &gt; 20 dB)</text>
            <text x="${panelX + panelW - 18}" y="${padT + 138}" fill="${hAlt ? '#f87171' : '#34d399'}" font-family="monospace" font-size="11" font-weight="bold" text-anchor="end">${hnr} dB</text>
            <rect x="${panelX + 18}" y="${padT + 145}" width="230" height="8" rx="4" fill="#1e293b" />
            <rect x="${panelX + 18}" y="${padT + 145}" width="${hBarW.toFixed(1)}" height="8" rx="4" fill="${hAlt ? '#ef4444' : '#10b981'}" />
            <line x1="${hThreshX.toFixed(1)}" y1="${padT + 142}" x2="${hThreshX.toFixed(1)}" y2="${padT + 156}" stroke="#f8fafc" stroke-width="1.5" />

            <!-- 4. Spettro Formantico F1 / F2 / F3 -->
            <rect x="${panelX + 16}" y="${padT + 174}" width="${panelW - 32}" height="48" rx="5" fill="#0f172a" stroke="rgba(56,189,248,0.25)" stroke-width="1" />
            <text x="${panelX + panelW / 2}" y="${padT + 191}" fill="#94a3b8" font-family="monospace" font-size="9.5" text-anchor="middle">SPETTRO FORMANTICO VOCALE</text>
            <text x="${panelX + panelW / 2}" y="${padT + 210}" fill="#e0f2fe" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">
              F1: ${formants.f1} Hz • F2: ${formants.f2} Hz • F3: ${formants.f3} Hz
            </text>
          </svg>
          <div class="clinical-chart-legend">
            <span class="legend-item"><span class="legend-symbol" style="color:#38bdf8;">●―</span> Pitch Contour F0 (Hz) &amp; Intensità (dB)</span>
            <span class="legend-item"><span class="legend-symbol" style="color:#f8fafc;">│</span> Tacca Bianca = Soglia Normativa MDVP (Jitter 1.04% • Shimmer 3.81% • HNR 20 dB)</span>
          </div>
        </div>
      `;
    };

    const origRenderFromGraphicalData = window.DiagnosticVisualizers.renderFromGraphicalData.bind(window.DiagnosticVisualizers);
    window.DiagnosticVisualizers.renderFromGraphicalData = function (graphicalData, finding = {}, options = {}) {
      if (!graphicalData || !graphicalData.type || graphicalData.type === 'AUDIOMETRY') {
        return origRenderFromGraphicalData(graphicalData, finding, options);
      }

      const tagKey = String(options.tagKey || '').trim();
      const isSimplified = Boolean(options.isSimplified);
      const imageSlotHtml = this.renderOptionalImageSlot(finding, graphicalData);
      let dynamicSvgHtml = '';

      // Per #Manometria-HRM e #FEES (o type === 'HRM') non renderizza mai il grafico procedurale di fallback:
      // mostra l'immagine reale se imageUrl è presente + la tabella dei parametri clinici.
      const isHrmOrFees =
        graphicalData.type === 'HRM' ||
        tagKey === 'Manometria-HRM' ||
        tagKey === 'FEES';

      if (!isHrmOrFees) {
        if (graphicalData.type === 'ABR') {
          dynamicSvgHtml = this.renderDynamicABRChart(graphicalData, finding, isSimplified);
        } else if (graphicalData.type === 'VOICE_ACOUSTICS') {
          dynamicSvgHtml = this.renderDynamicVoiceAcousticsChart(graphicalData, finding, isSimplified);
        }
      }

      return `
        <div class="clinical-viz-wrapper">
          ${imageSlotHtml}
          ${dynamicSvgHtml}
          ${this.renderStructuredParametersView(tagKey, finding, graphicalData, options)}
        </div>
      `;
    };
  }

  /**
   * Controller Interattivo Pan & Zoom per il Lightbox delle Immagini Cliniche:
   * - Zoom continuo da 1x (100%) a 3.5x (350%), step 0.25, tramite rotella del mouse (wheel) o mini-toolbar (-, +, Reset, %)
   * - Pan fluido con trascinamento mouse (mousedown / mousemove / mouseup) quando scale > 1 (cursor: grab / grabbing)
   * - Doppio clic sull'immagine per alternare tra 1x (centrata) e 2x
   * - Reset automatico di scale = 1 e translate = (0, 0) ad ogni apertura/chiusura
   */
  const lightboxPanZoomState = {
    scale: 1,
    minScale: 1,
    maxScale: 3.5,
    step: 0.25,
    translateX: 0,
    translateY: 0,
    isDragging: false,
    dragMoved: false,
    activePointerId: null,
    activePointers: new Map(),
    initialPinchDist: 0,
    initialPinchScale: 1,
    lastTapTime: 0,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    boundModal: null
  };

  function applyLightboxPanZoomTransform() {
    const modal = document.getElementById('clinicalImageLightboxModal');
    if (!modal) return;
    const stageEl = modal.querySelector('.clinical-image-lightbox-stage');
    const imgEl = modal.querySelector('.clinical-image-lightbox-img');
    const pctEl = modal.querySelector('.lightbox-zoom-pct');
    const btnMinus = modal.querySelector('[data-lb-action="zoom-out"]');
    const btnPlus = modal.querySelector('[data-lb-action="zoom-in"]');
    const btnReset = modal.querySelector('[data-lb-action="zoom-reset"]');

    if (lightboxPanZoomState.scale <= 1) {
      lightboxPanZoomState.scale = 1;
      lightboxPanZoomState.translateX = 0;
      lightboxPanZoomState.translateY = 0;
    }

    if (imgEl) {
      imgEl.setAttribute('draggable', 'false');
      imgEl.style.transform = `translate(${lightboxPanZoomState.translateX}px, ${lightboxPanZoomState.translateY}px) scale(${lightboxPanZoomState.scale})`;
    }
    if (stageEl) {
      stageEl.classList.toggle('is-zoomed', lightboxPanZoomState.scale > 1);
      stageEl.classList.toggle('is-dragging', lightboxPanZoomState.isDragging);
    }
    if (pctEl) {
      pctEl.textContent = `${Math.round(lightboxPanZoomState.scale * 100)}%`;
    }
    if (btnMinus) {
      btnMinus.disabled = lightboxPanZoomState.scale <= lightboxPanZoomState.minScale;
    }
    if (btnPlus) {
      btnPlus.disabled = lightboxPanZoomState.scale >= lightboxPanZoomState.maxScale;
    }
    if (btnReset) {
      btnReset.disabled =
        lightboxPanZoomState.scale === 1 &&
        lightboxPanZoomState.translateX === 0 &&
        lightboxPanZoomState.translateY === 0;
    }
  }

  function resetLightboxPanZoom() {
    lightboxPanZoomState.scale = 1;
    lightboxPanZoomState.translateX = 0;
    lightboxPanZoomState.translateY = 0;
    lightboxPanZoomState.isDragging = false;
    lightboxPanZoomState.dragMoved = false;
    lightboxPanZoomState.activePointerId = null;
    lightboxPanZoomState.activePointers.clear();
    lightboxPanZoomState.initialPinchDist = 0;
    applyLightboxPanZoomTransform();
  }

  function setLightboxScale(newScale) {
    const clamped = Math.max(
      lightboxPanZoomState.minScale,
      Math.min(lightboxPanZoomState.maxScale, Math.round(newScale * 100) / 100)
    );
    if (clamped <= 1) {
      resetLightboxPanZoom();
      return;
    }
    const prevScale = lightboxPanZoomState.scale;
    if (prevScale > 0 && clamped !== prevScale) {
      const ratio = clamped / prevScale;
      lightboxPanZoomState.translateX = Math.round(lightboxPanZoomState.translateX * ratio);
      lightboxPanZoomState.translateY = Math.round(lightboxPanZoomState.translateY * ratio);
    }
    lightboxPanZoomState.scale = clamped;
    applyLightboxPanZoomTransform();
  }

  function ensureLightboxPanZoomControls(modal) {
    if (!modal) return;
    const contentEl = modal.querySelector('.clinical-image-lightbox-content');
    const stageEl = modal.querySelector('.clinical-image-lightbox-stage');
    const imgEl = modal.querySelector('.clinical-image-lightbox-img');
    if (imgEl) {
      imgEl.setAttribute('draggable', 'false');
    }

    // Mini-toolbar discreta con -, %, +, Reset
    let toolbarEl = modal.querySelector('.clinical-image-lightbox-toolbar');
    if (!toolbarEl && contentEl) {
      toolbarEl = document.createElement('div');
      toolbarEl.className = 'clinical-image-lightbox-toolbar';
      toolbarEl.innerHTML = `
        <button type="button" class="lightbox-zoom-btn" data-lb-action="zoom-out" title="Riduci zoom (-25%)" aria-label="Riduci zoom">−</button>
        <span class="lightbox-zoom-pct" aria-live="polite">100%</span>
        <button type="button" class="lightbox-zoom-btn" data-lb-action="zoom-in" title="Aumenta zoom (+25%)" aria-label="Aumenta zoom">+</button>
        <button type="button" class="lightbox-zoom-btn lightbox-zoom-reset-btn" data-lb-action="zoom-reset" title="Ripristina vista 100%">Reset</button>
        <span class="lightbox-pan-hint">Zoom: +/− o Pinch • Trascina: Sposta • Doppio tocco/clic: 2x/1x</span>
      `;
      if (stageEl && stageEl.nextSibling) {
        contentEl.insertBefore(toolbarEl, stageEl.nextSibling);
      } else {
        contentEl.appendChild(toolbarEl);
      }
    }

    if (lightboxPanZoomState.boundModal === modal) return;
    lightboxPanZoomState.boundModal = modal;

    // Eventi mini-toolbar
    modal.addEventListener('click', (ev) => {
      const actionBtn = ev.target.closest('[data-lb-action]');
      if (actionBtn) {
        ev.stopPropagation();
        const act = actionBtn.getAttribute('data-lb-action');
        if (act === 'zoom-in') {
          setLightboxScale(lightboxPanZoomState.scale + lightboxPanZoomState.step);
        } else if (act === 'zoom-out') {
          setLightboxScale(lightboxPanZoomState.scale - lightboxPanZoomState.step);
        } else if (act === 'zoom-reset') {
          resetLightboxPanZoom();
        }
        return;
      }

      // Reset pan & zoom se il lightbox viene chiuso cliccando sullo sfondo o su ×
      if (ev.target === modal || ev.target.closest('.clinical-image-lightbox-close')) {
        resetLightboxPanZoom();
      }
    });

    if (stageEl) {
      stageEl.style.touchAction = 'none';

      // Zoom con rotella del mouse
      stageEl.addEventListener(
        'wheel',
        (ev) => {
          if (!modal.classList.contains('open')) return;
          ev.preventDefault();
          const dir = ev.deltaY < 0 ? 1 : -1;
          setLightboxScale(lightboxPanZoomState.scale + dir * lightboxPanZoomState.step);
        },
        { passive: false }
      );

      const toggleDoubleZoom = () => {
        if (lightboxPanZoomState.scale > 1) {
          resetLightboxPanZoom();
        } else {
          lightboxPanZoomState.scale = 2;
          lightboxPanZoomState.translateX = 0;
          lightboxPanZoomState.translateY = 0;
          applyLightboxPanZoomTransform();
        }
      };

      // Doppio clic sull'immagine: alterna tra 1x (centrata) e 2x
      stageEl.addEventListener('dblclick', (ev) => {
        if (!ev.target.closest('.clinical-image-lightbox-img')) return;
        ev.preventDefault();
        toggleDoubleZoom();
      });

      // Gestione unificata Mouse + Touch tramite PointerEvent (con setPointerCapture e Pinch-to-Zoom a 2 dita)
      stageEl.addEventListener('pointerdown', (ev) => {
        if (ev.pointerType === 'mouse' && ev.button !== 0) return;
        ev.preventDefault();
        try {
          stageEl.setPointerCapture(ev.pointerId);
        } catch (e) {}

        lightboxPanZoomState.activePointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });

        // Se ci sono 2 dita sullo schermo, avvia Pinch-to-Zoom
        if (lightboxPanZoomState.activePointers.size === 2) {
          lightboxPanZoomState.isDragging = false;
          const pts = Array.from(lightboxPanZoomState.activePointers.values());
          lightboxPanZoomState.initialPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          lightboxPanZoomState.initialPinchScale = lightboxPanZoomState.scale;
          return;
        }

        // Rilevamento doppio tap su touch per zoom rapido 2x/1x
        if (ev.pointerType === 'touch' && lightboxPanZoomState.activePointers.size === 1) {
          const now = Date.now();
          if (now - lightboxPanZoomState.lastTapTime < 280 && !lightboxPanZoomState.dragMoved) {
            lightboxPanZoomState.lastTapTime = 0;
            toggleDoubleZoom();
            return;
          }
          lightboxPanZoomState.lastTapTime = now;
        }

        if (lightboxPanZoomState.scale <= 1) return;

        lightboxPanZoomState.isDragging = true;
        lightboxPanZoomState.dragMoved = false;
        lightboxPanZoomState.activePointerId = ev.pointerId;
        lightboxPanZoomState.startX = ev.clientX;
        lightboxPanZoomState.startY = ev.clientY;
        lightboxPanZoomState.originX = lightboxPanZoomState.translateX;
        lightboxPanZoomState.originY = lightboxPanZoomState.translateY;
        applyLightboxPanZoomTransform();
      });

      stageEl.addEventListener('pointermove', (ev) => {
        if (lightboxPanZoomState.activePointers.has(ev.pointerId)) {
          lightboxPanZoomState.activePointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
        }

        // Gestione Pinch-to-Zoom a 2 dita
        if (lightboxPanZoomState.activePointers.size === 2 && lightboxPanZoomState.initialPinchDist > 10) {
          ev.preventDefault();
          const pts = Array.from(lightboxPanZoomState.activePointers.values());
          const curDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          const ratio = curDist / lightboxPanZoomState.initialPinchDist;
          setLightboxScale(lightboxPanZoomState.initialPinchScale * ratio);
          return;
        }

        if (!lightboxPanZoomState.isDragging) return;
        if (lightboxPanZoomState.activePointerId !== null && ev.pointerId !== lightboxPanZoomState.activePointerId) return;
        ev.preventDefault();
        const dx = ev.clientX - lightboxPanZoomState.startX;
        const dy = ev.clientY - lightboxPanZoomState.startY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
          lightboxPanZoomState.dragMoved = true;
        }
        lightboxPanZoomState.translateX = lightboxPanZoomState.originX + dx;
        lightboxPanZoomState.translateY = lightboxPanZoomState.originY + dy;
        applyLightboxPanZoomTransform();
      });

      const endPointerDrag = (ev) => {
        lightboxPanZoomState.activePointers.delete(ev.pointerId);
        try {
          if (stageEl.hasPointerCapture && stageEl.hasPointerCapture(ev.pointerId)) {
            stageEl.releasePointerCapture(ev.pointerId);
          }
        } catch (e) {}

        if (lightboxPanZoomState.activePointers.size < 2) {
          lightboxPanZoomState.initialPinchDist = 0;
        }

        if (lightboxPanZoomState.isDragging && (lightboxPanZoomState.activePointerId === null || ev.pointerId === lightboxPanZoomState.activePointerId)) {
          lightboxPanZoomState.isDragging = false;
          lightboxPanZoomState.activePointerId = null;
          applyLightboxPanZoomTransform();
        }
      };

      stageEl.addEventListener('pointerup', endPointerDrag);
      stageEl.addEventListener('pointercancel', endPointerDrag);
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      resetLightboxPanZoom();
    }
  });

  document.addEventListener('click', (e) => {
    const frame = e.target.closest('.clinical-real-image-frame');
    if (!frame || frame.classList.contains('is-broken')) return;
    const credit = frame.getAttribute('data-lightbox-credit') || '';
    requestAnimationFrame(() => {
      const modal = document.getElementById('clinicalImageLightboxModal');
      if (!modal) return;
      ensureLightboxPanZoomControls(modal);
      resetLightboxPanZoom();

      let creditEl = modal.querySelector('.clinical-image-lightbox-credit');
      if (!creditEl) {
        creditEl = document.createElement('div');
        creditEl.className = 'clinical-image-lightbox-credit';
        const contentEl = modal.querySelector('.clinical-image-lightbox-content');
        if (contentEl) contentEl.appendChild(creditEl);
      }
      creditEl.textContent = credit;
      creditEl.style.display = credit ? 'block' : 'none';
    });
  });

  try {
    init();
  } catch (initErr) {
    console.error('Errore durante inizializzazione LogoSim:', initErr);
  }
})();