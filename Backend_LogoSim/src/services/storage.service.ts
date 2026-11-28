import * as fs from 'fs/promises';
import * as path from 'path';
import { SimulatedCase, SimulatedCaseSchema } from '../models/case.schema';

/**
 * Struttura del file JSON dedicato all'ambiente isolato "Test/Dati Reali".
 * Mantiene le statistiche inizializzate a zero e separate dall'ambiente Demo.
 */
export interface RealTestCasesDatabase {
  environment: 'REAL_TEST_DATA';
  updatedAt: string;
  totalCases: number;
  statistics: {
    completedCases: number;
    averageScore: number | null;
    history: Array<Record<string, unknown>>;
  };
  cases: SimulatedCase[];
}

export interface SaveCaseResult {
  saved: boolean;
  reason?: 'DUPLICATE_PMID';
  totalCases: number;
}

/**
 * Servizio di persistenza che opera ESCLUSIVAMENTE su data/real-test-cases.json,
 * garantendo totale isolamento dal database Demo del frontend e prevenendo duplicati per PMID.
 */
export class StorageService {
  private readonly filePath: string;

  constructor() {
    // Punta categoricamente ed esclusivamente a data/real-test-cases.json
    this.filePath = path.resolve(process.cwd(), 'data', 'real-test-cases.json');
  }

  /**
   * Restituisce il percorso assoluto del file database Test/Dati Reali.
   */
  public getTargetFilePath(): string {
    return this.filePath;
  }

  /**
   * Legge il contenuto attuale di data/real-test-cases.json.
   * Se il file non esiste ancora, restituisce una struttura vuota isolata con statistiche azzerate.
   */
  public async readDatabase(): Promise<RealTestCasesDatabase> {
    try {
      const rawContent = await fs.readFile(this.filePath, 'utf-8');
      const parsed = JSON.parse(rawContent) as Partial<RealTestCasesDatabase> | SimulatedCase[];

      // Gestisce sia il formato con wrapper RealTestCasesDatabase sia un eventuale array piatto
      if (Array.isArray(parsed)) {
        return {
          environment: 'REAL_TEST_DATA',
          updatedAt: new Date().toISOString(),
          totalCases: parsed.length,
          statistics: {
            completedCases: 0,
            averageScore: null,
            history: [],
          },
          cases: parsed,
        };
      }

      const cases = Array.isArray(parsed.cases) ? parsed.cases : [];
      return {
        environment: 'REAL_TEST_DATA',
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
        totalCases: cases.length,
        statistics: parsed.statistics ?? {
          completedCases: 0,
          averageScore: null,
          history: [],
        },
        cases,
      };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        return this.createEmptyDatabase();
      }
      throw new Error(
        `Errore durante la lettura di ${this.filePath}: ${
          error instanceof Error ? error.message : String(error)
        }`
      );
    }
  }

  /**
   * Verifica se un PMID è già presente nel file data/real-test-cases.json.
   */
  public async hasPmid(pmid: string): Promise<boolean> {
    const db = await this.readDatabase();
    return db.cases.some((existingCase) => existingCase.metadata.pmid === pmid);
  }

  /**
   * Valida e salva un singolo caso clinico in data/real-test-cases.json.
   * Controlla preventivamente che il PMID non sia già presente per evitare qualsiasi duplicato.
   */
  public async saveCase(clinicalCase: SimulatedCase): Promise<SaveCaseResult> {
    // 1. Validazione di sicurezza contro lo schema Zod prima di scrivere su disco
    const validatedCase = SimulatedCaseSchema.parse(clinicalCase);
    const targetPmid = validatedCase.metadata.pmid;

    // 2. Lettura dello stato attuale del file data/real-test-cases.json
    const db = await this.readDatabase();

    // 3. Controllo rigoroso anti-duplicato sul PMID
    const alreadyExists = db.cases.some(
      (existingCase) => existingCase.metadata.pmid === targetPmid
    );

    if (alreadyExists) {
      return {
        saved: false,
        reason: 'DUPLICATE_PMID',
        totalCases: db.cases.length,
      };
    }

    // 4. Aggiunta del nuovo caso e aggiornamento metadati del database
    db.cases.push(validatedCase);
    db.totalCases = db.cases.length;
    db.updatedAt = new Date().toISOString();

    await this.writeDatabase(db);

    return {
      saved: true,
      totalCases: db.totalCases,
    };
  }

  /**
   * Salva un lotto di casi clinici filtrando automaticamente eventuali PMID duplicati
   * sia interni al batch sia già presenti in data/real-test-cases.json.
   */
  public async saveCasesBatch(cases: SimulatedCase[]): Promise<{
    addedCount: number;
    skippedDuplicatesCount: number;
    totalCases: number;
  }> {
    const db = await this.readDatabase();
    const existingPmids = new Set(db.cases.map((c) => c.metadata.pmid));

    let addedCount = 0;
    let skippedDuplicatesCount = 0;

    for (const item of cases) {
      const validated = SimulatedCaseSchema.parse(item);
      if (existingPmids.has(validated.metadata.pmid)) {
        skippedDuplicatesCount++;
        continue;
      }

      existingPmids.add(validated.metadata.pmid);
      db.cases.push(validated);
      addedCount++;
    }

    db.totalCases = db.cases.length;
    db.updatedAt = new Date().toISOString();

    await this.writeDatabase(db);

    return {
      addedCount,
      skippedDuplicatesCount,
      totalCases: db.totalCases,
    };
  }

  private createEmptyDatabase(): RealTestCasesDatabase {
    return {
      environment: 'REAL_TEST_DATA',
      updatedAt: new Date().toISOString(),
      totalCases: 0,
      statistics: {
        completedCases: 0,
        averageScore: null,
        history: [],
      },
      cases: [],
    };
  }

  private async writeDatabase(db: RealTestCasesDatabase): Promise<void> {
    const dir = path.dirname(this.filePath);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(this.filePath, JSON.stringify(db, null, 2), 'utf-8');
  }
}
