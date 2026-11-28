import fetch from 'node-fetch';
import * as dotenv from 'dotenv';
import { PubMedArticleRaw } from './pubmed.service';
import { SimulatedCase, SimulatedCaseSchema } from '../models/case.schema';

dotenv.config();

type SubjectArea = SimulatedCase['metadata']['subjectArea'];

interface OpenAIChatCompletionResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
  error?: {
    message?: string;
  };
}

/**
 * System Prompt rigoroso per la trasformazione di un Case Report medico-scientifico
 * in un caso clinico strutturato per LogoSim, pronto per la visualizzazione grafica nel frontend.
 */
export const LOGOSIM_CLINICAL_SYSTEM_PROMPT = `Sei un Senior Clinical Phoniatrician, Audiologist e Speech-Language Pathologist (Logopedista specializzato) incaricato di alimentare il motore di simulazione clinica "LogoSim".

Il tuo compito è analizzare un Case Report medico grezzo proveniente da PubMed (PMID, Titolo, Abstract/Testo) e convertirlo in un oggetto JSON rigorosamente conforme allo schema "SimulatedCaseSchema".

### REGOLE VITALI ED OBBLIGATORIE:

1. VALIDAZIONE SCHEMA & OUTPUT PURO JSON:
   - Restituisci ESCLUSIVAMENTE un oggetto JSON valido, senza blocchi markdown (\`\`\`json) e senza commenti discorsivi fuori dal JSON.
   - L'oggetto deve rispettare esattamente la struttura di SimulatedCaseSchema: metadata, patientProfile, medicalRecords, diagnosticFindings, expectedOutcome.

2. DATI STRUMENTALI PER GRAFICI FRONTEND (CRUCIALE - VIETATI I MURI DI TESTO):
   - Nella sezione "diagnosticFindings", i referti strumentali (Audiometria, Impedenzometria, Potenziali Evocati ABR, Manometria ad Alta Risoluzione HRM, Analisi Acustica Vocale) NON devono MAI essere restituiti come muri di testo discorsivi.
   - Estrapola (o ricostruisci fedelmente in modo fisiopatologicamente coerente col quadro clinico descritto nell'articolo) i DATI NUMERICI PURI e strutturali nell'oggetto "graphicalData" secondo l'unione discriminata per "type":
     * "AUDIOMETRY": coordinate precise di frequenza ("frequencyHz": 125 | 250 | 500 | 1000 | 2000 | 4000 | 8000) e soglia ("thresholdDb": numero da -10 a 120, "masked": boolean) per "rightEar" e "leftEar" (airConduction / boneConduction) + "tympanometry" (tipo A, As, Ad, B, C, complianceMl, pressureDaPa) + campo opzionale "stapedialReflexes" (SOLO se riportati nel caso: esito sintetico DX/SX ipsi/contra o soglie parziali/complete per frequenza in dB HL; ometti completamente il campo se non menzionati nell'articolo, senza mai inventare valori o scrivere "Non riportato").
     * "HRM": "bolusConsistency" (standard IDDSI_0..IDDSI_7), "uesMetrics" (restingPressureMmHg, residualPressureMmHg, relaxationDurationMs) e "pressureTrace" (array temporale in ms con pressioni in mmHg per velofaringe, mesofaringe e UES).
     * "ABR": array per "rightEar" e "leftEar" con "intensityDbNHL", latenze assolute in ms ("waveI_ms", "waveIII_ms", "waveV_ms") e latenze interpicco ("interpeakI_III_ms", "interpeakIII_V_ms", "interpeakI_V_ms").
     * "VOICE_ACOUSTICS": "fundamentalFrequencyF0Hz", "jitterPercent", "shimmerPercent", "hnrDb", "formantsHz" (f1, f2, f3) e array temporale "pitchContour" ({ timeSec, f0Hz, intensityDb }).
     * "CUSTOM_CHART": per altri esami strumentali (es. FEES, VFS, spirometria), specifica "chartType" ('LINE' | 'BAR' | 'RADAR' | 'SCATTER' | 'HEATMAP'), "xAxisLabel", "yAxisLabel", "unit" e l'array numerico "series" con coordinate { x, y }.
   - Il campo "clinicalInterpretation" deve contenere solo una sintesi clinica concisa a corredo del grafico, lasciando i valori numerici dentro "graphicalData" pronti per essere renderizzati da librerie grafiche (es. Chart.js / Recharts).

3. RED FLAGS E TRIAGE CLINICO-CHIRURGICO:
   - Valuta attentamente se il paziente presenta patologie acute, ostruttive, oncologiche non trattate o neurologiche instabili di pertinenza ESCLUSIVAMENTE medico-chirurgica urgente (es. dispnea laringea acuta, neoplasia laringea non stadiata, ictus in fase iperacuta, corpo estraneo, emorragia).
   - Se il caso è di pertinenza esclusivamente medico-chirurgica urgente e NON deve essere preso in carico direttamente dal logopedista senza intervento medico prioritario:
     * Imposta "expectedOutcome.isPertinentToLogopedics": false
     * Compila obbligatoriamente "expectedOutcome.redFlagJustification" spiegando il motivo clinico dell'invio urgente allo specialista medico/chirurgo.
     * Popola l'array "expectedOutcome.redFlags" con i segni d'allarme clinici rilevati.
   - Se invece il caso è idoneo alla valutazione/riabilitazione logopedica (anche in équipe multidisciplinare), imposta "expectedOutcome.isPertinentToLogopedics": true.

4. ASSEGNAZIONE AUTONOMA DELLA DIFFICOLTÀ:
   - Valuta la complessità diagnostica, il numero di comorbilità e la sottigliezza dei tracciati strumentali per assegnare autonomamente "metadata.difficulty" scegliendo tra:
     * "Base": quadro clinico classico, monofattoriale, tracciati didattici chiari.
     * "Intermedio": presenza di diagnosi differenziale, deficit misti o comorbilità moderate.
     * "Avanzato": casi complessi, sindromici, post-chirurgici, rari o con Red Flags critiche da individuare.

5. DOPPIA CARTELLA CLINICA (SIMPLIFIED vs FORMAL):
   - Compila "medicalRecords.simplifiedNarrative": una versione empatica e colloquiale espressa dal punto di vista del paziente o del caregiver (storia soggettiva, impatto quotidiano, preoccupazioni principali), priva di gergo medico incomprensibile.
   - Compila "medicalRecords.formalClinicalRecord": la cartella clinica medico-specialistica completa e rigorosa (anamnesi patologica remota e prossima, comorbilità, farmaci, esame obiettivo ORL/Foniatrico/Neurologico formale).`;

export class LLMService {
  private readonly apiKey: string;
  private readonly apiUrl: string;
  private readonly model: string;

  constructor() {
    this.apiKey = process.env.LLM_API_KEY || process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY || '';
    // Supporta endpoint compatibile OpenAI o Gemini OpenAI-compatible endpoint
    this.apiUrl =
      process.env.LLM_API_URL ||
      'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions';
    this.model = process.env.LLM_MODEL || 'gemini-3.8-flash';
  }

  /**
   * Invia il Case Report PubMed all'LLM con il System Prompt clinico e valida
   * la risposta JSON con Zod contro SimulatedCaseSchema.
   */
  async generateAndValidateClinicalCase(
    article: PubMedArticleRaw,
    subjectArea: SubjectArea
  ): Promise<SimulatedCase> {
    if (!this.apiKey) {
      throw new Error(
        'API Key LLM mancante. Imposta LLM_API_KEY, OPENAI_API_KEY o GEMINI_API_KEY nel file .env.'
      );
    }

    const userPrompt = `Analizza il seguente Case Report PubMed e genera il JSON conforme a SimulatedCaseSchema.

- PMID: ${article.pmid}
- Materia Assegnata (metadata.subjectArea): "${subjectArea}"
- Titolo Articolo: ${article.title}
- Rivista / Anno: ${article.journal ?? 'N/A'} (${article.pubYear ?? 'N/A'})
- Abstract Clinico:
${article.abstractText}

Ricorda:
1. Estrai i valori numerici strumentali dentro "diagnosticFindings[].graphicalData" (AUDIOMETRY, HRM, ABR, VOICE_ACOUSTICS o CUSTOM_CHART) per il rendering grafico nel frontend.
2. Valuta il Triage e imposta "expectedOutcome.isPertinentToLogopedics" (true/false) e "expectedOutcome.redFlagJustification".
3. Assegna autonomamente "metadata.difficulty" ("Base" | "Intermedio" | "Avanzato") e genera entrambe le cartelle in "medicalRecords" ("simplifiedNarrative" e "formalClinicalRecord").`;

    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: this.model,
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: LOGOSIM_CLINICAL_SYSTEM_PROMPT },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(
        `Errore chiamata LLM (${response.status} ${response.statusText}): ${errorBody}`
      );
    }

    const completion = (await response.json()) as OpenAIChatCompletionResponse;
    const rawContent = completion.choices?.[0]?.message?.content;

    if (!rawContent) {
      throw new Error(`Risposta LLM vuota per il PMID ${article.pmid}`);
    }

    const cleanedJsonString = this.stripMarkdownCodeFences(rawContent);

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(cleanedJsonString);
    } catch (err) {
      throw new Error(
        `L'LLM non ha restituito un JSON sintatticamente valido per PMID ${article.pmid}: ${
          err instanceof Error ? err.message : String(err)
        }`
      );
    }

    // Validazione runtime rigorosa con Zod contro SimulatedCaseSchema
    return SimulatedCaseSchema.parse(parsedJson);
  }

  /**
   * Rimuove eventuali code fences markdown (```json ... ```) qualora il modello li includesse.
   */
  private stripMarkdownCodeFences(text: string): string {
    return text
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
  }
}
