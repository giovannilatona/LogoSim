import { z } from 'zod';

/**
 * 1. Schemi per i tracciati strumentali (Visualizzazione Grafica Frontend)
 */

// Audiometria Tonale Liminare (Coordinate Frequenza Hz / Soglia dB HL)
export const AudiometryPointSchema = z.object({
  frequencyHz: z.union([
    z.literal(125),
    z.literal(250),
    z.literal(500),
    z.literal(1000),
    z.literal(2000),
    z.literal(4000),
    z.literal(8000),
  ]),
  thresholdDb: z.number().min(-10).max(120),
  masked: z.boolean().default(false),
});

export const StapedialReflexFrequencyThresholdSchema = z.object({
  frequencyHz: z.union([
    z.literal(250),
    z.literal(500),
    z.literal(1000),
    z.literal(2000),
    z.literal(4000),
  ]),
  ipsiDb: z.union([z.number().min(40).max(125), z.string()]).nullable().optional(),
  contraDb: z.union([z.number().min(40).max(125), z.string()]).nullable().optional(),
});

export const StapedialReflexEarSchema = z.object({
  ipsi: z
    .union([
      z.string(),
      z.number(),
      z.record(z.string(), z.union([z.number(), z.string()])),
    ])
    .optional(),
  contra: z
    .union([
      z.string(),
      z.number(),
      z.record(z.string(), z.union([z.number(), z.string()])),
    ])
    .optional(),
  decay: z.string().optional(),
  thresholds: z.array(StapedialReflexFrequencyThresholdSchema).optional(),
});

export const StapedialReflexesSchema = z.object({
  summary: z.string().optional(),
  rightEar: StapedialReflexEarSchema.optional(),
  leftEar: StapedialReflexEarSchema.optional(),
  notes: z.string().optional(),
});

export const AudiometricDataSchema = z.object({
  type: z.literal('AUDIOMETRY'),
  rightEar: z.object({
    airConduction: z.array(AudiometryPointSchema),
    boneConduction: z.array(AudiometryPointSchema).optional(),
  }),
  leftEar: z.object({
    airConduction: z.array(AudiometryPointSchema),
    boneConduction: z.array(AudiometryPointSchema).optional(),
  }),
  tympanometry: z
    .object({
      rightType: z.enum(['A', 'As', 'Ad', 'B', 'C']),
      leftType: z.enum(['A', 'As', 'Ad', 'B', 'C']),
      complianceMl: z.number().optional(),
      pressureDaPa: z.number().optional(),
      stapedialReflexes: StapedialReflexesSchema.optional(),
    })
    .optional(),
  stapedialReflexes: StapedialReflexesSchema.optional(),
});

// Potenziali Evocati Acustici del Tronco Encefalico (ABR - Latenze Onde I, III, V)
export const ABRWaveLatencySchema = z.object({
  intensityDbNHL: z.number().min(0).max(100),
  waveI_ms: z.number().positive().nullable(),
  waveIII_ms: z.number().positive().nullable(),
  waveV_ms: z.number().positive().nullable(),
  interpeakI_III_ms: z.number().positive().nullable(),
  interpeakIII_V_ms: z.number().positive().nullable(),
  interpeakI_V_ms: z.number().positive().nullable(),
});

export const ABRDataSchema = z.object({
  type: z.literal('ABR'),
  rightEar: z.array(ABRWaveLatencySchema),
  leftEar: z.array(ABRWaveLatencySchema),
});

// Manometria Faringo-Esofagea ad Alta Risoluzione (HRM - Deglutologia)
export const HRMTimeSeriesPointSchema = z.object({
  timeMs: z.number().nonnegative(),
  velopharyngealPressureMmHg: z.number(),
  mesopharyngealPressureMmHg: z.number(),
  uesPressureMmHg: z.number().describe('Sfintere Esofageo Superiore (UES)'),
});

export const HRMDataSchema = z.object({
  type: z.literal('HRM'),
  bolusConsistency: z.enum(['IDDSI_0', 'IDDSI_2', 'IDDSI_3', 'IDDSI_4', 'IDDSI_7']),
  uesMetrics: z.object({
    restingPressureMmHg: z.number(),
    residualPressureMmHg: z.number(),
    relaxationDurationMs: z.number().nonnegative(),
  }),
  pressureTrace: z.array(HRMTimeSeriesPointSchema),
});

// Analisi Acustica Vocale (Spettrogramma / Parametri Multi-Dimensionali / Fonetogramma)
export const VoiceAcousticDataSchema = z.object({
  type: z.literal('VOICE_ACOUSTICS'),
  fundamentalFrequencyF0Hz: z.number().positive(),
  jitterPercent: z.number().nonnegative(),
  shimmerPercent: z.number().nonnegative(),
  hnrDb: z.number().describe('Harmonics-to-Noise Ratio (dB)'),
  formantsHz: z.object({
    f1: z.number().positive(),
    f2: z.number().positive(),
    f3: z.number().positive(),
  }),
  pitchContour: z.array(
    z.object({
      timeSec: z.number().nonnegative(),
      f0Hz: z.number().nonnegative(),
      intensityDb: z.number().nonnegative(),
    })
  ),
});

// Fallback per altri grafici o tracciati custom (FEES, VFS, spirometria, ecc.)
export const CustomGraphicalDataSchema = z.object({
  type: z.literal('CUSTOM_CHART'),
  chartType: z.enum(['LINE', 'BAR', 'RADAR', 'SCATTER', 'HEATMAP']),
  xAxisLabel: z.string(),
  yAxisLabel: z.string(),
  unit: z.string(),
  series: z.array(
    z.object({
      label: z.string(),
      dataPoints: z.array(
        z.object({
          x: z.union([z.number(), z.string()]),
          y: z.number(),
        })
      ),
    })
  ),
  rawMetadata: z.record(z.string(), z.unknown()).optional(),
});

// Unione discriminata per il payload grafico
export const GraphicalPayloadSchema = z.discriminatedUnion('type', [
  AudiometricDataSchema,
  ABRDataSchema,
  HRMDataSchema,
  VoiceAcousticDataSchema,
  CustomGraphicalDataSchema,
]);

/**
 * 2. Sezione Referti Strumentali e Diagnostici (Diagnostic Findings)
 */
export const DiagnosticFindingItemSchema = z.object({
  id: z.string().uuid().optional(),
  examName: z.string().min(2).describe('Nome esame es. Audiometria Tonale, HRM, ABR, FEES'),
  clinicalInterpretation: z
    .string()
    .describe('Sintesi clinica o referto medico associato al tracciato'),
  normativeReference: z
    .string()
    .optional()
    .describe('Range di normalità di riferimento per il grafico'),
  graphicalData: GraphicalPayloadSchema,
  additionalMetrics: z.record(z.string(), z.unknown()).optional(),
});

/**
 * 3. Schema Principale del Caso Clinico Simulato (SimulatedCaseSchema)
 */
export const SimulatedCaseSchema = z.object({
  // Metadati del caso
  metadata: z.object({
    pmid: z
      .string()
      .regex(/^\d{1,8}$/, 'Il PMID deve contenere da 1 a 8 cifre numeriche'),
    subjectArea: z.enum([
      'Audiologia',
      'Otorinolaringoiatria',
      'Deglutologia',
      'Diagnostica',
    ]),
    difficulty: z.enum(['Base', 'Intermedio', 'Avanzato']),
    createdAt: z.string().datetime().optional(),
  }),

  // Profilo anagrafico del paziente
  patientProfile: z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1).optional(),
    ageYears: z.number().int().min(0).max(120),
    ageMonths: z.number().int().min(0).max(11).optional().describe('Utile in età evolutiva/neonatale'),
    biologicalSex: z.enum(['M', 'F', 'INTERSEX']),
    occupationOrSchooling: z.string(),
    referralSource: z.string().describe('Inviante es. ORL, Foniatra, Pediatra, Neurologo'),
    chiefComplaint: z.string().describe('Motivo principale della consulenza logopedica'),
  }),

  // Doppia cartella clinica: narrativa semplificata (paziente/caregiver) e formale (clinica)
  medicalRecords: z.object({
    simplifiedNarrative: z.object({
      patientOrCaregiverStory: z
        .string()
        .min(20)
        .describe('Colloquio anamnestico espresso con parole del paziente o del genitore'),
      perceivedImpactOnDailyLife: z.string(),
      mainConcerns: z.array(z.string()).min(1),
    }),
    formalClinicalRecord: z.object({
      remotePathologicalAnamnesis: z.string(),
      proximatePathologicalAnamnesis: z.string(),
      comorbidities: z.array(z.string()).default([]),
      currentMedications: z.array(z.string()).default([]),
      clinicalExaminationSummary: z
        .string()
        .describe('Esame obiettivo ORL / Foniatrico / Neurologico formale'),
    }),
  }),

  // Sezione esami strumentali strutturata per il rendering grafico nel frontend
  diagnosticFindings: z
    .array(DiagnosticFindingItemSchema)
    .min(1, 'È richiesto almeno un referto diagnostico/strumentale con dati grafici'),

  // Triage clinico, Red Flags e obiettivi diagnostici/riabilitativi
  expectedOutcome: z.object({
    isPertinentToLogopedics: z
      .boolean()
      .describe(
        'false se il caso è di pertinenza esclusivamente medico-chirurgica urgente (Triage negativo per presa in carico logopedica immediata)'
      ),
    redFlagJustification: z
      .string()
      .nullable()
      .optional()
      .describe('Giustificazione clinica obbligatoria qualora isPertinentToLogopedics sia false o siano presenti Red Flags'),
    logopedicDiagnosis: z.string(),
    recommendedTreatmentPlan: z.array(z.string()).min(1),
    redFlags: z.array(z.string()).default([]),
  }),
});

// Export dei tipi TypeScript inferiti da Zod
export type AudiometricData = z.infer<typeof AudiometricDataSchema>;
export type ABRData = z.infer<typeof ABRDataSchema>;
export type HRMData = z.infer<typeof HRMDataSchema>;
export type VoiceAcousticData = z.infer<typeof VoiceAcousticDataSchema>;
export type CustomGraphicalData = z.infer<typeof CustomGraphicalDataSchema>;
export type GraphicalPayload = z.infer<typeof GraphicalPayloadSchema>;
export type DiagnosticFindingItem = z.infer<typeof DiagnosticFindingItemSchema>;
export type SimulatedCase = z.infer<typeof SimulatedCaseSchema>;
