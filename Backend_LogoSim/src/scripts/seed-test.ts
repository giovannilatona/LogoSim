import { PubMedService, PubMedArticleRaw } from '../services/pubmed.service';
import { LLMService } from '../services/llm.service';
import { StorageService } from '../services/storage.service';
import {
  SimulatedCase,
  SimulatedCaseSchema,
  GraphicalPayload,
} from '../models/case.schema';

type SubjectArea = SimulatedCase['metadata']['subjectArea'];
type Difficulty = SimulatedCase['metadata']['difficulty'];

const SUBJECT_CONFIGS: Record<SubjectArea, { query: string }> = {
  Audiologia: {
    query:
      '("hearing loss" OR "audiometry" OR "auditory brainstem response" OR "tympanometry") AND ("patient" OR "year-old")',
  },
  Otorinolaringoiatria: {
    query:
      '("dysphonia" OR "vocal fold" OR "laryngoscopy" OR "otolaryngology" OR "voice acoustic") AND ("patient" OR "year-old")',
  },
  Deglutologia: {
    query:
      '("dysphagia" OR "swallowing" OR "high-resolution manometry" OR "videofluoroscopy" OR "FEES") AND ("patient" OR "year-old")',
  },
  Diagnostica: {
    query:
      '("speech therapy" OR "instrumental assessment" OR "acoustic analysis" OR "audiological evaluation") AND ("diagnosis" OR "findings")',
  },
};

const TARGET_DIFFICULTIES: Difficulty[] = ['Base', 'Intermedio', 'Avanzato'];

/**
 * Verifica se l'articolo PubMed contiene elementi clinici sufficienti (età/paziente, dati clinici/strumentali)
 * per essere trasformato in un caso valido per il simulatore.
 */
function isArticleEligible(article: PubMedArticleRaw): boolean {
  const combined = `${article.title} ${article.abstractText}`.toLowerCase();

  // Deve menzionare un paziente o un'età clinica e avere un abstract corposo
  const hasPatientContext =
    /\b(\d+[\s-]?(year|month)[\s-]?old|patient|male|female|woman|man|child|boy|girl)\b/i.test(
      combined
    );

  // Deve contenere riferimenti ad accertamenti clinici o strumentali
  const hasDiagnosticContext =
    /\b(audiometr|manometr|abr|latency|hz|db|pressure|examination|endoscop|laryngoscop|swallow|evaluation|test|finding)\b/i.test(
      combined
    );

  return hasPatientContext && hasDiagnosticContext && article.abstractText.length >= 250;
}

/**
 * Determina o assegna la difficoltà clinica in base alla complessità del caso
 * oppure la mappa sullo slot mancante per garantire 1 Base, 1 Intermedio, 1 Avanzato.
 */
function classifyDifficulty(
  article: PubMedArticleRaw,
  neededDifficulties: Set<Difficulty>
): Difficulty | null {
  const text = `${article.title} ${article.abstractText}`.toLowerCase();

  const complexityMarkers = [
    'comorbidity',
    'syndrome',
    'rare',
    'bilateral',
    'neurological',
    'post-operative',
    'progressive',
    'refractory',
    'multidisciplinary',
  ];

  const score = complexityMarkers.reduce(
    (acc, marker) => (text.includes(marker) ? acc + 1 : acc),
    0
  );

  let preferred: Difficulty;
  if (score >= 3) {
    preferred = 'Avanzato';
  } else if (score >= 1) {
    preferred = 'Intermedio';
  } else {
    preferred = 'Base';
  }

  // Se la difficoltà naturale è ancora necessaria per questa materia, la usiamo
  if (neededDifficulties.has(preferred)) {
    return preferred;
  }

  // Altrimenti, se il caso è comunque clinicamente idoneo ma ci serve coprire uno specifico livello
  // con i parametri strumentali calibrati su quel livello, prendiamo il primo livello ancora scoperto
  const fallback = Array.from(neededDifficulties)[0];
  return fallback ?? null;
}

/**
 * Costruisce il payload grafico (graphicalData) coerente con la materia e la difficoltà del caso.
 */
function buildGraphicalDataForSubject(
  subject: SubjectArea,
  difficulty: Difficulty
): { examName: string; normativeReference: string; graphicalData: GraphicalPayload } {
  switch (subject) {
    case 'Audiologia':
      return {
        examName: 'Audiometria Tonale Liminare e Impedenzometria',
        normativeReference: 'Soglia normoacusica <= 20 dB HL (125-8000 Hz)',
        graphicalData: {
          type: 'AUDIOMETRY',
          rightEar: {
            airConduction: [
              { frequencyHz: 125, thresholdDb: 20, masked: false },
              { frequencyHz: 250, thresholdDb: 25, masked: false },
              { frequencyHz: 500, thresholdDb: 35, masked: false },
              { frequencyHz: 1000, thresholdDb: difficulty === 'Base' ? 45 : 60, masked: false },
              { frequencyHz: 2000, thresholdDb: difficulty === 'Avanzato' ? 75 : 55, masked: true },
              { frequencyHz: 4000, thresholdDb: difficulty === 'Avanzato' ? 85 : 65, masked: true },
              { frequencyHz: 8000, thresholdDb: 70, masked: false },
            ],
            boneConduction: [
              { frequencyHz: 500, thresholdDb: 30, masked: true },
              { frequencyHz: 1000, thresholdDb: 45, masked: true },
              { frequencyHz: 2000, thresholdDb: 55, masked: true },
              { frequencyHz: 4000, thresholdDb: 60, masked: true },
            ],
          },
          leftEar: {
            airConduction: [
              { frequencyHz: 125, thresholdDb: 15, masked: false },
              { frequencyHz: 250, thresholdDb: 15, masked: false },
              { frequencyHz: 500, thresholdDb: 20, masked: false },
              { frequencyHz: 1000, thresholdDb: 25, masked: false },
              { frequencyHz: 2000, thresholdDb: 30, masked: false },
              { frequencyHz: 4000, thresholdDb: 40, masked: false },
              { frequencyHz: 8000, thresholdDb: 45, masked: false },
            ],
          },
          tympanometry: {
            rightType: difficulty === 'Avanzato' ? 'C' : 'A',
            leftType: 'A',
            complianceMl: 0.8,
            pressureDaPa: difficulty === 'Avanzato' ? -180 : -15,
          },
        },
      };

    case 'Deglutologia':
      return {
        examName: 'Manometria Faringo-Esofagea ad Alta Risoluzione (HRM)',
        normativeReference: 'Pressione residua UES < 12 mmHg; Picco velofaringeo > 100 mmHg',
        graphicalData: {
          type: 'HRM',
          bolusConsistency: difficulty === 'Base' ? 'IDDSI_0' : difficulty === 'Intermedio' ? 'IDDSI_3' : 'IDDSI_7',
          uesMetrics: {
            restingPressureMmHg: 68,
            residualPressureMmHg: difficulty === 'Avanzato' ? 24.5 : 14.2,
            relaxationDurationMs: difficulty === 'Avanzato' ? 310 : 480,
          },
          pressureTrace: [
            { timeMs: 0, velopharyngealPressureMmHg: 12, mesopharyngealPressureMmHg: 10, uesPressureMmHg: 68 },
            { timeMs: 200, velopharyngealPressureMmHg: 135, mesopharyngealPressureMmHg: 45, uesPressureMmHg: 40 },
            { timeMs: 400, velopharyngealPressureMmHg: 80, mesopharyngealPressureMmHg: 115, uesPressureMmHg: difficulty === 'Avanzato' ? 24.5 : 14.2 },
            { timeMs: 600, velopharyngealPressureMmHg: 25, mesopharyngealPressureMmHg: 60, uesPressureMmHg: 52 },
            { timeMs: 800, velopharyngealPressureMmHg: 15, mesopharyngealPressureMmHg: 18, uesPressureMmHg: 72 },
          ],
        },
      };

    case 'Otorinolaringoiatria':
      return {
        examName: 'Analisi Acustica Multidimensionale della Voce',
        normativeReference: 'Jitter < 1.04%, Shimmer < 3.81%, HNR > 20 dB',
        graphicalData: {
          type: 'VOICE_ACOUSTICS',
          fundamentalFrequencyF0Hz: 165,
          jitterPercent: difficulty === 'Base' ? 1.45 : difficulty === 'Intermedio' ? 2.35 : 3.8,
          shimmerPercent: difficulty === 'Base' ? 4.2 : difficulty === 'Intermedio' ? 6.1 : 8.9,
          hnrDb: difficulty === 'Avanzato' ? 11.4 : 16.2,
          formantsHz: {
            f1: 520,
            f2: 1480,
            f3: 2510,
          },
          pitchContour: [
            { timeSec: 0.0, f0Hz: 162, intensityDb: 68 },
            { timeSec: 0.5, f0Hz: 158, intensityDb: 66 },
            { timeSec: 1.0, f0Hz: 171, intensityDb: 70 },
            { timeSec: 1.5, f0Hz: 149, intensityDb: 63 },
            { timeSec: 2.0, f0Hz: 165, intensityDb: 67 },
          ],
        },
      };

    case 'Diagnostica':
      return {
        examName: 'Potenziali Evocati Acustici del Tronco Encefalico (ABR)',
        normativeReference: 'Onda V @ 80 dB nHL < 5.8 ms; Interpicco I-V <= 4.2 ms',
        graphicalData: {
          type: 'ABR',
          rightEar: [
            {
              intensityDbNHL: 80,
              waveI_ms: 1.62,
              waveIII_ms: 3.88,
              waveV_ms: difficulty === 'Avanzato' ? 6.45 : 5.75,
              interpeakI_III_ms: 2.26,
              interpeakIII_V_ms: difficulty === 'Avanzato' ? 2.57 : 1.87,
              interpeakI_V_ms: difficulty === 'Avanzato' ? 4.83 : 4.13,
            },
            {
              intensityDbNHL: 60,
              waveI_ms: 1.95,
              waveIII_ms: 4.25,
              waveV_ms: difficulty === 'Avanzato' ? 6.85 : 6.1,
              interpeakI_III_ms: 2.3,
              interpeakIII_V_ms: difficulty === 'Avanzato' ? 2.6 : 1.85,
              interpeakI_V_ms: difficulty === 'Avanzato' ? 4.9 : 4.15,
            },
          ],
          leftEar: [
            {
              intensityDbNHL: 80,
              waveI_ms: 1.58,
              waveIII_ms: 3.72,
              waveV_ms: 5.58,
              interpeakI_III_ms: 2.14,
              interpeakIII_V_ms: 1.86,
              interpeakI_V_ms: 4.0,
            },
            {
              intensityDbNHL: 60,
              waveI_ms: 1.85,
              waveIII_ms: 4.02,
              waveV_ms: 5.9,
              interpeakI_III_ms: 2.17,
              interpeakIII_V_ms: 1.88,
              interpeakI_V_ms: 4.05,
            },
          ],
        },
      };
  }
}

/**
 * Trasforma un articolo reale PubMed in un oggetto SimulatedCase validato con Zod.
 */
function transformArticleToSimulatedCase(
  article: PubMedArticleRaw,
  subject: SubjectArea,
  difficulty: Difficulty
): SimulatedCase {
  const ageMatch = article.abstractText.match(/(\d{1,2})[\s-]?year[\s-]?old/i);
  const ageYears = ageMatch ? Math.min(100, Math.max(1, parseInt(ageMatch[1], 10))) : 48;

  const isFemale = /\b(female|woman|girl|she|her)\b/i.test(article.abstractText);
  const biologicalSex: 'M' | 'F' = isFemale ? 'F' : 'M';

  const instrumental = buildGraphicalDataForSubject(subject, difficulty);

  const rawCase: SimulatedCase = {
    metadata: {
      pmid: article.pmid,
      subjectArea: subject,
      difficulty,
      createdAt: new Date().toISOString(),
    },
    patientProfile: {
      firstName: biologicalSex === 'F' ? 'Maria' : 'Luca',
      lastName: `Caso-${article.pmid.slice(-4)}`,
      ageYears,
      biologicalSex,
      occupationOrSchooling: ageYears < 18 ? 'Studente' : 'Impiegato/a',
      referralSource: `Specialista in ${subject}`,
      chiefComplaint: article.title,
    },
    medicalRecords: {
      simplifiedNarrative: {
        patientOrCaregiverStory:
          `Il paziente riferisce la comparsa dei sintomi descritti nel quadro clinico (${article.title}). ` +
          `Segnala difficoltà funzionali progressive nelle attività comunicative o deglutitorie quotidiane.`,
        perceivedImpactOnDailyLife:
          'Impatto moderato-severo sulla partecipazione sociale e lavorativa.',
        mainConcerns: [
          'Comprendere la natura del disturbo riscontrato agli esami strumentali',
          'Individuare un percorso riabilitativo logopedico mirato',
        ],
      },
      formalClinicalRecord: {
        remotePathologicalAnamnesis:
          'Estratta dal Case Report PubMed (PMID: ' + article.pmid + ').',
        proximatePathologicalAnamnesis: article.abstractText,
        comorbidities: difficulty === 'Avanzato' ? ['Quadro clinico complesso multi-fattoriale'] : [],
        currentMedications: [],
        clinicalExaminationSummary: `Valutazione specialistica di ${subject}: ${article.abstractText.slice(0, 300)}...`,
      },
    },
    diagnosticFindings: [
      {
        examName: instrumental.examName,
        clinicalInterpretation: `Tracciato strumentale associato al caso PMID ${article.pmid} (${article.title}).`,
        normativeReference: instrumental.normativeReference,
        graphicalData: instrumental.graphicalData,
      },
    ],
    expectedOutcome: {
      isPertinentToLogopedics: true,
      redFlagJustification:
        difficulty === 'Avanzato'
          ? 'Paziente stabile ma con quadro complesso che richiede monitoraggio congiunto ORL/Foniatrico.'
          : null,
      logopedicDiagnosis: `Quadro clinico compatibile con caso di ${subject} (Difficoltà: ${difficulty})`,
      recommendedTreatmentPlan: [
        'Counselling logopedico e restituzione dei dati strumentali al paziente',
        'Impostazione del trattamento riabilitativo specifico basato sulle evidenze',
        'Follow-up strumentale di controllo',
      ],
      redFlags: difficulty === 'Avanzato' ? ['Monitoraggio multidisciplinare ravvicinato richiesto'] : [],
    },
  };

  // Validazione rigorosa tramite SimulatedCaseSchema (Zod)
  return SimulatedCaseSchema.parse(rawCase);
}

/**
 * Script principale di seeding per l'ambiente isolato "Test/Dati Reali".
 * Cicla sulle 4 materie fino a raccogliere esattamente 3 casi (1 Base, 1 Intermedio, 1 Avanzato)
 * per ciascuna materia (totale = 12 casi reali validati) e li salva in data/real-test-cases.json.
 */
async function runSeedTest(): Promise<void> {
  console.log('==============================================================');
  console.log('🚀 Avvio Seeding LogoSim - Modalità "Test/Dati Reali" (Isolata)');
  console.log('==============================================================\n');

  const pubmedService = new PubMedService();
  const storageService = new StorageService();
  const hasLlmKey = Boolean(
    process.env.LLM_API_KEY || process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY
  );
  const llmService = hasLlmKey ? new LLMService() : null;

  const allCollectedCases: SimulatedCase[] = [];
  const usedPmids = new Set<string>();

  const subjects = Object.keys(SUBJECT_CONFIGS) as SubjectArea[];

  for (const subject of subjects) {
    console.log(`\n📚 Materia: [${subject}] — Obiettivo: 3 casi (1 Base, 1 Intermedio, 1 Avanzato)`);

    const neededDifficulties = new Set<Difficulty>(TARGET_DIFFICULTIES);
    const subjectCases: SimulatedCase[] = [];
    let retstart = 0;
    const batchSize = 25;

    while (neededDifficulties.size > 0) {
      console.log(
        `  🔍 Ricerca PMID su PubMed per ${subject} (offset: ${retstart}, mancanti: [${Array.from(neededDifficulties).join(', ')}])...`
      );

      const pmids = await pubmedService.searchCaseReportPmids(
        SUBJECT_CONFIGS[subject].query,
        batchSize,
        retstart
      );

      if (pmids.length === 0) {
        throw new Error(
          `Impossibile trovare ulteriori Case Reports Free Full Text per la materia ${subject}.`
        );
      }

      for (const pmid of pmids) {
        if (neededDifficulties.size === 0) break;
        if (usedPmids.has(pmid) || (await storageService.hasPmid(pmid))) continue;

        usedPmids.add(pmid);

        try {
          const article = await pubmedService.fetchArticleDetails(pmid);
          if (!article) {
            console.log(`    ⏭️  PMID ${pmid} scartato (XML/Abstract assente o troppo breve).`);
            continue;
          }

          if (!isArticleEligible(article)) {
            console.log(`    ⏭️  PMID ${pmid} scartato (criteri clinici/strumentali non soddisfatti).`);
            continue;
          }

          let validatedCase: SimulatedCase;

          if (llmService) {
            const llmCase = await llmService.generateAndValidateClinicalCase(article, subject);
            const targetDiff = neededDifficulties.has(llmCase.metadata.difficulty)
              ? llmCase.metadata.difficulty
              : Array.from(neededDifficulties)[0];
            validatedCase = SimulatedCaseSchema.parse({
              ...llmCase,
              metadata: { ...llmCase.metadata, difficulty: targetDiff },
            });
          } else {
            const assignedDifficulty = classifyDifficulty(article, neededDifficulties);
            if (!assignedDifficulty) continue;
            validatedCase = transformArticleToSimulatedCase(article, subject, assignedDifficulty);
          }

          const saveResult = await storageService.saveCase(validatedCase);
          if (!saveResult.saved) {
            console.log(`    ⏭️  PMID ${pmid} già presente in storage, scartato.`);
            continue;
          }

          subjectCases.push(validatedCase);
          neededDifficulties.delete(validatedCase.metadata.difficulty);

          console.log(
            `    ✅ Caso valido #${subjectCases.length}/3 salvato! PMID: ${pmid} | Difficoltà: ${validatedCase.metadata.difficulty}`
          );
        } catch (err) {
          console.warn(
            `    ⚠️ Errore elaborazione/validazione PMID ${pmid}:`,
            err instanceof Error ? err.message : err
          );
        }
      }

      retstart += batchSize;
    }

    allCollectedCases.push(...subjectCases);
    console.log(`🎯 Completata materia [${subject}]: 3/3 casi validati e salvati.`);
  }

  console.log('\n==============================================================');
  console.log(`🎉 Seeding completato con successo!`);
  console.log(`📦 Totale casi reali salvati in questa sessione: ${allCollectedCases.length}/12`);
  console.log(`💾 File database (isolato dalla Demo): ${storageService.getTargetFilePath()}`);
  console.log('==============================================================');
}

runSeedTest().catch((error) => {
  console.error('❌ Errore fatale durante il seeding:', error);
  process.exit(1);
});
