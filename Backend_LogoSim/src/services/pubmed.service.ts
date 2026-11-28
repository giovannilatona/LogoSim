import fetch from 'node-fetch';
import * as dotenv from 'dotenv';

dotenv.config();

export interface PubMedArticleRaw {
  pmid: string;
  title: string;
  abstractText: string;
  journal?: string;
  pubYear?: string;
}

interface ESearchResponse {
  esearchresult?: {
    idlist?: string[];
    count?: string;
    ERROR?: string;
  };
}

/**
 * Servizio per l'interrogazione di NCBI E-Utilities (esearch + efetch).
 * Rispetta rigorosamente il rate-limiting NCBI:
 * - Senza API Key: max 3 richieste/secondo (~350ms min, impostiamo 400ms di sicurezza)
 * - Con API Key: max 10 richieste/secondo (~150ms di sicurezza)
 */
export class PubMedService {
  private readonly baseUrl = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils';
  private readonly apiKey = process.env.NCBI_API_KEY;
  private readonly rateLimitDelayMs: number;
  private lastRequestTimestamp = 0;

  constructor() {
    this.rateLimitDelayMs = this.apiKey ? 150 : 400;
  }

  /**
   * Applica il rate limiting obbligatorio prima di ogni chiamata HTTP verso NCBI.
   */
  private async enforceRateLimit(): Promise<void> {
    const now = Date.now();
    const elapsed = now - this.lastRequestTimestamp;

    if (elapsed < this.rateLimitDelayMs) {
      const waitTime = this.rateLimitDelayMs - elapsed;
      await new Promise((resolve) => setTimeout(resolve, waitTime));
    }

    this.lastRequestTimestamp = Date.now();
  }

  /**
   * Costruisce l'URL con eventuali parametri API key di NCBI.
   */
  private buildUrl(endpoint: string, params: Record<string, string>): string {
    const searchParams = new URLSearchParams(params);
    if (this.apiKey) {
      searchParams.set('api_key', this.apiKey);
    }
    return `${this.baseUrl}/${endpoint}?${searchParams.toString()}`;
  }

  /**
   * Cerca PMID su PubMed filtrando rigorosamente per:
   * - "Case Reports"[Publication Type]
   * - "loattrfree full text"[Filter] (Free full text)
   * - Lingua inglese e presenza di abstract
   */
  async searchCaseReportPmids(queryTerm: string, retmax = 30, retstart = 0): Promise<string[]> {
    await this.enforceRateLimit();

    const fullQuery = `(${queryTerm}) AND "Case Reports"[Publication Type] AND "loattrfree full text"[Filter] AND hasabstract[text] AND english[lang]`;

    const url = this.buildUrl('esearch.fcgi', {
      db: 'pubmed',
      term: fullQuery,
      retmode: 'json',
      retmax: String(retmax),
      retstart: String(retstart),
      sort: 'relevance',
    });

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'LogoSim-Backend/1.0 (Clinical Simulator)',
      },
    });

    if (!response.ok) {
      throw new Error(`Errore HTTP esearch NCBI: ${response.status} ${response.statusText}`);
    }

    const data = (await response.json()) as ESearchResponse;

    if (data.esearchresult?.ERROR) {
      throw new Error(`Errore logico esearch NCBI: ${data.esearchresult.ERROR}`);
    }

    return data.esearchresult?.idlist ?? [];
  }

  /**
   * Scarica i dettagli (Titolo, Abstract, Metadata) di un singolo PMID tramite efetch XML.
   */
  async fetchArticleDetails(pmid: string): Promise<PubMedArticleRaw | null> {
    await this.enforceRateLimit();

    const url = this.buildUrl('efetch.fcgi', {
      db: 'pubmed',
      id: pmid,
      retmode: 'xml',
    });

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'LogoSim-Backend/1.0 (Clinical Simulator)',
      },
    });

    if (!response.ok) {
      throw new Error(`Errore HTTP efetch NCBI per PMID ${pmid}: ${response.status}`);
    }

    const xml = await response.text();
    return this.parsePubMedXml(pmid, xml);
  }

  /**
   * Estrae titolo e abstract completi dal payload XML di PubMed.
   */
  private parsePubMedXml(pmid: string, xml: string): PubMedArticleRaw | null {
    const titleMatch = xml.match(/<ArticleTitle[^>]*>([\s\S]*?)<\/ArticleTitle>/i);
    const abstractMatches = [...xml.matchAll(/<AbstractText[^>]*>([\s\S]*?)<\/AbstractText>/gi)];

    if (!titleMatch || abstractMatches.length === 0) {
      return null;
    }

    const cleanXmlTags = (str: string): string =>
      str
        .replace(/<[^>]+>/g, ' ')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/\s+/g, ' ')
        .trim();

    const title = cleanXmlTags(titleMatch[1]);
    const abstractText = abstractMatches
      .map((match) => cleanXmlTags(match[1]))
      .filter(Boolean)
      .join('\n\n');

    if (abstractText.length < 150) {
      // Scarta abstract troppo corti o incompleti per generare un caso clinico
      return null;
    }

    const journalMatch = xml.match(/<Title>([\s\S]*?)<\/Title>/i);
    const yearMatch = xml.match(/<PubDate>[\s\S]*?<Year>(\d{4})<\/Year>/i);

    return {
      pmid,
      title,
      abstractText,
      journal: journalMatch ? cleanXmlTags(journalMatch[1]) : undefined,
      pubYear: yearMatch ? yearMatch[1] : undefined,
    };
  }
}
