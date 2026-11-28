/**
 * Motore di Visualizzazione Strumentale Clinica (Step 3)
 * - Grafici Clinici con Standard Ufficiale (SOLO per esami parametrici standardizzati):
 *   1. Audiometria Tonale (Standard ASHA / ISO):
 *      - Asse Y invertito da -10 a 120 dB HL (tacche ogni 10-20 dB, linea 0 dB HL evidenziata).
 *      - Asse X per ottave standard (125, 250, 500, 1000, 2000, 4000, 8000 Hz).
 *      - Simbologia ufficiale: cerchietti rossi (O) + linea continua rossa per Via Aerea OD;
 *        croci blu (X) + linea continua blu per Via Aerea OS;
 *        simboli Via Ossea (< rosso per OD, > blu per OS, o [ / ] se mascherati) se presenti.
 *      - Legenda clinica compatta sotto al grafico.
 *   2. Timpanometria (Impedenzometria):
 *      - Asse X: pressione in daPa da +200 a -400 (o da -400 a +200 con 0 daPa ben marcato).
 *      - Asse Y: compliance statica in ml da 0.0 a 2.0.
 *      - Curva continua realistica a campana/picco (Lorentziana/Gaussiana morbida) centrata sui valori reali del caso.
 *      - Area normativa di Tipo A visibile in Vista Semplificata (o quando il toggle dei valori di riferimento è attivo in Vista Completa).
 * - Tabella Strutturata Universale dei Parametri (Parametro | Valore Rilevato | Stato / Riferimento)
 *   per tutti gli altri esami (Manometria HRM, FEES, VFS, ABR, Stroboscopia, Analisi Acustica MDVP, Nasometria, sEMG, OAE, EGG, pH-metria):
 *   * In Vista Semplificata: mostra la 3ª colonna con Stato e Range di riferimento.
 *   * In Vista Completa: mostra di default solo Parametro e Valore Rilevato (nascondendo stato e riferimento finché l'utente non clicca il toggle).
 * - Slot Opzionale per Immagini Cliniche Reali (imageUrl e imageCaption):
 *   * Se imageUrl è presente e valorizzato, mostra l'immagine clinica con lightbox d'ingrandimento al click.
 *   * Se imageUrl non è presente, non mostra alcun placeholder o box vuoto.
 */

window.DiagnosticVisualizers = {
  /**
   * Entry point per i casi Reali PubMed (con graphicalData)
   */
  renderFromGraphicalData(graphicalData, finding = {}, options = {}) {
    // Slot opzionale per immagine clinica reale (se presente su finding o graphicalData)
    const imageSlotHtml = this.renderOptionalImageSlot(finding, graphicalData);

    if (!graphicalData || !graphicalData.type) {
      const tableHtml = this.renderStructuredParametersView(
        options.tagKey || 'Esame',
        finding,
        graphicalData,
        options
      );
      if (!imageSlotHtml) return tableHtml;
      return `
        <div class="clinical-viz-wrapper">
          ${imageSlotHtml}
          ${tableHtml}
        </div>
      `;
    }

    const tagKey = String(options.tagKey || '').trim();
    const titleLower = String(finding.title || finding.examName || tagKey).toLowerCase();
    const isSimplified = Boolean(options.isSimplified);

    // 1. Audiometria / Impedenzometria
    if (graphicalData.type === 'AUDIOMETRY') {
      const isTympOnlyTab = tagKey === 'Impedenzometria';

      if (isTympOnlyTab) {
        return `
          <div class="clinical-viz-wrapper">
            ${imageSlotHtml}
            ${this.renderStandardTympanogram(this.extractTympModel(graphicalData, finding), isSimplified)}
          </div>
        `;
      }

      const hasTympInSameExam =
        Boolean(graphicalData.tympanometry) &&
        tagKey !== 'Audiometria' &&
        (titleLower.includes('impedenz') || titleLower.includes('timpan'));

      return `
        <div class="clinical-viz-wrapper">
          ${imageSlotHtml}
          <div class="parametric-charts-grid ${hasTympInSameExam ? 'two-cols' : 'single-col'}">
            ${this.renderStandardAudiogram(this.extractAudiogramModel(graphicalData, finding), isSimplified)}
            ${hasTympInSameExam ? this.renderStandardTympanogram(this.extractTympModel(graphicalData, finding), isSimplified) : ''}
          </div>
        </div>
      `;
    }

    // 2. Tutti gli altri esami (HRM, ABR, VOICE_ACOUSTICS, CUSTOM_CHART, FEES, VFS, ecc.):
    //    Tabella Strutturata dei Parametri (+ eventuale immagine clinica reale se imageUrl è valorizzato)
    return `
      <div class="clinical-viz-wrapper">
        ${imageSlotHtml}
        ${this.renderStructuredParametersView(tagKey, finding, graphicalData, options)}
      </div>
    `;
  },

  /**
   * Entry point per i casi basati su tagKey e vizData
   */
  renderByTag(tagType, vizData = {}, reportObj = {}, options = {}) {
    const isSimplified = Boolean(options.isSimplified);
    const mergedReport = { ...reportObj, vizData };
    const gd = reportObj.graphicalData || vizData.graphicalData || null;

    if (gd && gd.type) {
      return this.renderFromGraphicalData(gd, mergedReport, { ...options, tagKey: tagType, isSimplified });
    }

    const imageSlotHtml = this.renderOptionalImageSlot(mergedReport, vizData);

    if (tagType === 'Audiometria') {
      return `
        <div class="clinical-viz-wrapper">
          ${imageSlotHtml}
          ${this.renderStandardAudiogram(this.extractAudiogramModel(vizData, mergedReport), isSimplified)}
        </div>
      `;
    }

    if (tagType === 'Impedenzometria') {
      return `
        <div class="clinical-viz-wrapper">
          ${imageSlotHtml}
          ${this.renderStandardTympanogram(this.extractTympModel(vizData, mergedReport), isSimplified)}
        </div>
      `;
    }

    return `
      <div class="clinical-viz-wrapper">
        ${imageSlotHtml}
        ${this.renderStructuredParametersView(tagType, mergedReport, vizData, { ...options, tagKey: tagType, isSimplified })}
      </div>
    `;
  },

  /**
   * Slot opzionale per Immagine Clinica Statica (VFS, FEES, Manometria HRM, Laringostroboscopia, RMN/TC).
   * Se imageUrl non è presente o è vuoto, restituisce stringa vuota (nessun box vuoto o placeholder).
   */
  renderOptionalImageSlot(finding = {}, graphicalData = {}) {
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

    const safeUrl = imageUrl.replace(/"/g, '&quot;');
    const safeCaption = String(rawCaption || rawAlt).replace(/"/g, '&quot;');
    const safeAlt = String(rawAlt).replace(/"/g, '&quot;');

    return `
      <div class="clinical-real-image-slot">
        <div class="clinical-real-image-frame" data-lightbox-src="${safeUrl}" data-lightbox-caption="${safeCaption}" data-lightbox-alt="${safeAlt}" role="button" tabindex="0" aria-label="Ingrandisci immagine clinica: ${safeAlt}" title="Clicca per ingrandire l'immagine clinica">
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
          <span class="clinical-real-image-zoom-hint">🔍 Clicca per ingrandire</span>
        </div>
        ${rawCaption ? `<div class="clinical-real-image-caption">${rawCaption}</div>` : ''}
      </div>
    `;
  },

  /**
   * Estrae il modello dati unificato per l'Audiogramma Tonale (da dati PubMed o Demo)
   */
  extractAudiogramModel(source = {}, finding = {}) {
    const stdFreqs = [125, 250, 500, 1000, 2000, 4000, 8000];
    let rAir = [];
    let lAir = [];
    let rBone = [];
    let lBone = [];

    if (source.rightEar || source.leftEar) {
      rAir = (source.rightEar?.airConduction || []).map(p => ({
        freq: Number(p.frequencyHz),
        db: Number(p.thresholdDb),
        masked: Boolean(p.masked)
      }));
      rBone = (source.rightEar?.boneConduction || []).map(p => ({
        freq: Number(p.frequencyHz),
        db: Number(p.thresholdDb),
        masked: Boolean(p.masked)
      }));
      lAir = (source.leftEar?.airConduction || []).map(p => ({
        freq: Number(p.frequencyHz),
        db: Number(p.thresholdDb),
        masked: Boolean(p.masked)
      }));
      lBone = (source.leftEar?.boneConduction || []).map(p => ({
        freq: Number(p.frequencyHz),
        db: Number(p.thresholdDb),
        masked: Boolean(p.masked)
      }));
    } else {
      const demoFreqs6 = [250, 500, 1000, 2000, 4000, 8000];
      const demoBoneFreqs5 = [250, 500, 1000, 2000, 4000];
      const odA = Array.isArray(source.odAir) ? source.odAir : (Array.isArray(finding?.vizData?.odAir) ? finding.vizData.odAir : []);
      const osA = Array.isArray(source.osAir) ? source.osAir : (Array.isArray(finding?.vizData?.osAir) ? finding.vizData.osAir : []);
      const odB = Array.isArray(source.odBone) ? source.odBone : (Array.isArray(finding?.vizData?.odBone) ? finding.vizData.odBone : []);
      const osB = Array.isArray(source.osBone) ? source.osBone : (Array.isArray(finding?.vizData?.osBone) ? finding.vizData.osBone : []);

      if (odA.length > 0) {
        const fMap = odA.length === 7 ? stdFreqs : demoFreqs6;
        rAir = odA.map((v, i) => ({ freq: fMap[i] || 1000, db: Number(v), masked: false }));
        if (odA.length === 6) {
          rAir.unshift({ freq: 125, db: Math.max(5, Number(odA[0]) - 5), masked: false });
        }
      }
      if (osA.length > 0) {
        const fMap = osA.length === 7 ? stdFreqs : demoFreqs6;
        lAir = osA.map((v, i) => ({ freq: fMap[i] || 1000, db: Number(v), masked: false }));
        if (osA.length === 6) {
          lAir.unshift({ freq: 125, db: Math.max(5, Number(osA[0]) - 5), masked: false });
        }
      }
      // Rilevamento automatico di asimmetria uditiva clinicamente rilevante (>= 15 dB sulle medie frequenze 500-4000 Hz tra via aerea OD e OS)
      const midFreqs = [500, 1000, 2000, 4000];
      let hasClinicallyRelevantAsymmetry = false;
      midFreqs.forEach(f => {
        const odPt = rAir.find(p => p.freq === f);
        const osPt = lAir.find(p => p.freq === f);
        if (odPt && osPt && Math.abs(odPt.db - osPt.db) >= 15) {
          hasClinicallyRelevantAsymmetry = true;
        }
      });

      if (odB.length > 0) {
        rBone = odB.map((v, i) => {
          const f = demoBoneFreqs5[i] || 1000;
          const odAirPt = rAir.find(p => p.freq === f);
          const osAirPt = lAir.find(p => p.freq === f);
          const isWorseOrAsymmetric = hasClinicallyRelevantAsymmetry && (!odAirPt || !osAirPt || odAirPt.db >= osAirPt.db);
          return {
            freq: f,
            db: Number(v),
            masked: Boolean(source.odBoneMasked || finding?.vizData?.odBoneMasked || isWorseOrAsymmetric)
          };
        });
      }
      if (osB.length > 0) {
        lBone = osB.map((v, i) => {
          const f = demoBoneFreqs5[i] || 1000;
          const odAirPt = rAir.find(p => p.freq === f);
          const osAirPt = lAir.find(p => p.freq === f);
          const isWorseOrAsymmetric = hasClinicallyRelevantAsymmetry && (!odAirPt || !osAirPt || osAirPt.db > odAirPt.db);
          return {
            freq: f,
            db: Number(v),
            masked: Boolean(source.osBoneMasked || finding?.vizData?.osBoneMasked || isWorseOrAsymmetric)
          };
        });
      }
    }

    // Applica automaticamente il mascheramento via ossea quando c'è un'asimmetria >= 15 dB sulle medie frequenze tra via aerea OD e OS
    const midFreqsCheck = [500, 1000, 2000, 4000];
    let midFreqDiffMax = 0;
    let rMidSum = 0;
    let lMidSum = 0;
    midFreqsCheck.forEach(f => {
      const rP = rAir.find(p => p.freq === f);
      const lP = lAir.find(p => p.freq === f);
      if (rP && lP) {
        const diff = Math.abs(rP.db - lP.db);
        if (diff > midFreqDiffMax) midFreqDiffMax = diff;
        rMidSum += rP.db;
        lMidSum += lP.db;
      }
    });
    if (midFreqDiffMax >= 15) {
      if (rMidSum >= lMidSum && rBone.length > 0) {
        rBone = rBone.map(p => ({ ...p, masked: true }));
      } else if (lMidSum > rMidSum && lBone.length > 0) {
        lBone = lBone.map(p => ({ ...p, masked: true }));
      }
    }

    return { rAir, lAir, rBone, lBone };
  },

  /**
   * 1A. AUDIOGRAMMA TONALE LIMINARE (Standard Clinico ASHA / ISO)
   * - Asse Y invertito: da -10 a 120 dB HL (step di 10 dB, linea 0 dB HL ben marcata)
   * - Asse X per ottave: 125, 250, 500, 1000, 2000, 4000, 8000 Hz
   * - Simboli standard:
   *   * Via Aerea OD: cerchietti rossi (O) + linea continua rossa
   *   * Via Aerea OS: croci blu (X) + linea continua blu
   *   * Via Ossea OD: '<' rosso (non mascherata) / '[' rosso (mascherata)
   *   * Via Ossea OS: '>' blu (non mascherata) / ']' blu (mascherata)
   */
  renderStandardAudiogram(model = {}, isSimplified = false) {
    const freqs = [125, 250, 500, 1000, 2000, 4000, 8000];
    const padL = 52;
    const padR = 24;
    const padT = 34;
    const padB = 34;
    const width = 460;
    const height = 310;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    const xForFreq = (f) => {
      const idx = freqs.indexOf(Number(f));
      if (idx === -1) return null;
      return padL + (idx / (freqs.length - 1)) * plotW;
    };

    const yForDb = (db) => {
      const clamped = Math.max(-10, Math.min(120, Number(db)));
      return padT + ((clamped + 10) / 130) * plotH;
    };

    const rAir = (model.rAir || []).filter(p => xForFreq(p.freq) !== null);
    const lAir = (model.lAir || []).filter(p => xForFreq(p.freq) !== null);
    const rBone = (model.rBone || []).filter(p => xForFreq(p.freq) !== null);
    const lBone = (model.lBone || []).filter(p => xForFreq(p.freq) !== null);

    const buildLine = (pts) =>
      pts.map(p => `${xForFreq(p.freq).toFixed(1)},${yForDb(p.db).toFixed(1)}`).join(' ');

    const dbLevels = [-10, 0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120];

    // Fascia normoacusica (<= 20 dB HL): visibile in Vista Semplificata o quando si aprono i riferimenti
    const normBandY1 = yForDb(-10);
    const normBandY2 = yForDb(20);

    // Costruzione simboli Via Aerea OD (Cerchio rosso 'O')
    const rAirSymbols = rAir.map(p => {
      const cx = xForFreq(p.freq);
      const cy = yForDb(p.db);
      return `
        <g class="audiogram-node">
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" fill="#070d19" stroke="#ef4444" stroke-width="2.3"/>
          <title>Via Aerea OD (${p.freq} Hz): ${p.db} dB HL</title>
        </g>
      `;
    }).join('');

    // Costruzione simboli Via Aerea OS (Croce blu 'X')
    const lAirSymbols = lAir.map(p => {
      const cx = xForFreq(p.freq);
      const cy = yForDb(p.db);
      const s = 5;
      return `
        <g class="audiogram-node">
          <path d="M ${(cx - s).toFixed(1)} ${(cy - s).toFixed(1)} L ${(cx + s).toFixed(1)} ${(cy + s).toFixed(1)} M ${(cx + s).toFixed(1)} ${(cy - s).toFixed(1)} L ${(cx - s).toFixed(1)} ${(cy + s).toFixed(1)}" stroke="#3b82f6" stroke-width="2.3" stroke-linecap="round"/>
          <title>Via Aerea OS (${p.freq} Hz): ${p.db} dB HL</title>
        </g>
      `;
    }).join('');

    // Costruzione simboli Via Ossea OD ('[' rosso se mascherata, '<' rosso se non mascherata)
    const hasMaskedRBone = rBone.some(p => p.masked);
    const hasUnmaskedRBone = rBone.some(p => !p.masked);
    const rBoneSymbols = rBone.map(p => {
      const cx = xForFreq(p.freq) - 8;
      const cy = yForDb(p.db);
      if (p.masked) {
        return `
          <g class="audiogram-node">
            <path d="M ${(cx + 4).toFixed(1)} ${(cy - 5.5).toFixed(1)} L ${(cx - 2.5).toFixed(1)} ${(cy - 5.5).toFixed(1)} L ${(cx - 2.5).toFixed(1)} ${(cy + 5.5).toFixed(1)} L ${(cx + 4).toFixed(1)} ${(cy + 5.5).toFixed(1)}" fill="none" stroke="#ef4444" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
            <title>Via Ossea Mascherata OD [ (${p.freq} Hz): ${p.db} dB HL</title>
          </g>
        `;
      }
      return `
        <g class="audiogram-node">
          <path d="M ${(cx + 4).toFixed(1)} ${(cy - 5).toFixed(1)} L ${(cx - 3).toFixed(1)} ${cy.toFixed(1)} L ${(cx + 4).toFixed(1)} ${(cy + 5).toFixed(1)}" fill="none" stroke="#ef4444" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <title>Via Ossea OD &lt; (${p.freq} Hz): ${p.db} dB HL</title>
        </g>
      `;
    }).join('');

    // Costruzione simboli Via Ossea OS (']' blu se mascherata, '>' blu se non mascherata)
    const hasMaskedLBone = lBone.some(p => p.masked);
    const hasUnmaskedLBone = lBone.some(p => !p.masked);
    const lBoneSymbols = lBone.map(p => {
      const cx = xForFreq(p.freq) + 8;
      const cy = yForDb(p.db);
      if (p.masked) {
        return `
          <g class="audiogram-node">
            <path d="M ${(cx - 4).toFixed(1)} ${(cy - 5.5).toFixed(1)} L ${(cx + 2.5).toFixed(1)} ${(cy - 5.5).toFixed(1)} L ${(cx + 2.5).toFixed(1)} ${(cy + 5.5).toFixed(1)} L ${(cx - 4).toFixed(1)} ${(cy + 5.5).toFixed(1)}" fill="none" stroke="#3b82f6" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
            <title>Via Ossea Mascherata OS ] (${p.freq} Hz): ${p.db} dB HL</title>
          </g>
        `;
      }
      return `
        <g class="audiogram-node">
          <path d="M ${(cx - 4).toFixed(1)} ${(cy - 5).toFixed(1)} L ${(cx + 3).toFixed(1)} ${cy.toFixed(1)} L ${(cx - 4).toFixed(1)} ${(cy + 5).toFixed(1)}" fill="none" stroke="#3b82f6" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <title>Via Ossea OS &gt; (${p.freq} Hz): ${p.db} dB HL</title>
        </g>
      `;
    }).join('');

    return `
      <div class="clinical-chart-card">
        <div class="clinical-chart-header">
          <span class="clinical-chart-title">AUDIOGRAMMA TONALE LIMINARE (ASHA / ISO)</span>
          <span class="clinical-chart-units">Frequenza (Hz) / Livello Soglia (dB HL)</span>
        </div>
        <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" class="clinical-svg-chart">
          <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="#0b1324" stroke="#334155" stroke-width="1.2"/>

          <!-- Area Normoacusica (visibile in Modalità Studio o quando si aprono i valori di riferimento) -->
          <g class="chart-normative-overlay" style="display:${isSimplified ? 'block' : 'none'};">
            <rect x="${padL}" y="${normBandY1.toFixed(1)}" width="${plotW}" height="${(normBandY2 - normBandY1).toFixed(1)}" fill="#10b981" fill-opacity="0.08"/>
            <line x1="${padL}" y1="${normBandY2.toFixed(1)}" x2="${padL + plotW}" y2="${normBandY2.toFixed(1)}" stroke="#10b981" stroke-width="1.3" stroke-dasharray="4,3" stroke-opacity="0.75"/>
          </g>

          <!-- Griglia Orizzontale dB HL (-10 a 120 dB HL) -->
          ${dbLevels.map(db => {
            const y = yForDb(db);
            const isZero = db === 0;
            const isMajor = db % 20 === 0 || isZero;
            return `
              <line x1="${padL}" y1="${y.toFixed(1)}" x2="${padL + plotW}" y2="${y.toFixed(1)}"
                stroke="${isZero ? '#94a3b8' : (isMajor ? '#1e293b' : '#131d31')}"
                stroke-width="${isZero ? '1.6' : '1'}" />
              ${isMajor ? `
                <text x="${padL - 8}" y="${(y + 3.5).toFixed(1)}" text-anchor="end"
                  fill="${isZero ? '#f8fafc' : '#94a3b8'}"
                  font-weight="${isZero ? 'bold' : 'normal'}"
                  font-size="10" font-family="monospace">${db}</text>
              ` : ''}
            `;
          }).join('')}

          <!-- Griglia Verticale Ottave (125 - 8000 Hz) -->
          ${freqs.map(f => {
            const x = xForFreq(f);
            return `
              <line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${padT + plotH}" stroke="#1e293b" stroke-width="1"/>
              <text x="${x.toFixed(1)}" y="${padT - 10}" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="600" font-family="monospace">${f}</text>
              <text x="${x.toFixed(1)}" y="${padT + plotH + 16}" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="monospace">${f >= 1000 ? (f / 1000) + ' kHz' : f + ' Hz'}</text>
            `;
          }).join('')}

          <!-- Etichetta Asse Y -->
          <text x="14" y="${padT + plotH / 2}" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="monospace" transform="rotate(-90 14 ${padT + plotH / 2})">dB HL</text>

          <!-- Linee Via Ossea (tratteggiate sottili) -->
          ${rBone.length > 1 ? `<polyline points="${buildLine(rBone)}" fill="none" stroke="#ef4444" stroke-width="1.4" stroke-dasharray="4,3" stroke-opacity="0.8"/>` : ''}
          ${lBone.length > 1 ? `<polyline points="${buildLine(lBone)}" fill="none" stroke="#3b82f6" stroke-width="1.4" stroke-dasharray="4,3" stroke-opacity="0.8"/>` : ''}

          <!-- Linee Via Aerea (continue) -->
          ${lAir.length > 1 ? `<polyline points="${buildLine(lAir)}" fill="none" stroke="#3b82f6" stroke-width="2.2"/>` : ''}
          ${rAir.length > 1 ? `<polyline points="${buildLine(rAir)}" fill="none" stroke="#ef4444" stroke-width="2.2"/>` : ''}

          <!-- Simboli Ufficiali -->
          ${rBoneSymbols}
          ${lBoneSymbols}
          ${lAirSymbols}
          ${rAirSymbols}
        </svg>

        <!-- Legenda Compatta Standard ASHA / ISO -->
        <div class="clinical-chart-legend">
          <span class="legend-item"><strong style="color:#ef4444;">O —</strong> Via Aerea OD (Destro)</span>
          <span class="legend-item"><strong style="color:#3b82f6;">✕ —</strong> Via Aerea OS (Sinistro)</span>
          ${hasMaskedRBone ? `<span class="legend-item"><strong style="color:#ef4444;">[ - -</strong> Via Ossea Mascherata OD</span>` : ''}
          ${hasUnmaskedRBone ? `<span class="legend-item"><strong style="color:#ef4444;">&lt; - -</strong> Via Ossea OD</span>` : ''}
          ${hasMaskedLBone ? `<span class="legend-item"><strong style="color:#3b82f6;">] - -</strong> Via Ossea Mascherata OS</span>` : ''}
          ${hasUnmaskedLBone ? `<span class="legend-item"><strong style="color:#3b82f6;">&gt; - -</strong> Via Ossea OS</span>` : ''}
        </div>
      </div>
    `;
  },

  /**
   * Estrae il modello dati unificato per il Timpanogramma e per i Riflessi Stapediali Adattivi (da dati PubMed o Demo)
   */
  extractTympModel(source = {}, finding = {}) {
    const rawStapedial =
      source.stapedialReflexes ||
      source.tympanometry?.stapedialReflexes ||
      finding?.stapedialReflexes ||
      finding?.vizData?.stapedialReflexes ||
      finding?.graphicalData?.stapedialReflexes ||
      finding?.graphicalData?.tympanometry?.stapedialReflexes ||
      null;

    const legacyReflexString =
      source.reflexes ||
      source.tympanometry?.reflexes ||
      finding?.vizData?.reflexes ||
      '';

    if (source.tympanometry) {
      const t = source.tympanometry;
      const rType = String(t.rightType || 'A').toUpperCase();
      const lType = String(t.leftType || 'A').toUpperCase();
      const pRight = Number(t.pressureDaPa ?? (rType === 'C' ? -180 : 0));
      const cRight = Number(t.complianceMl ?? (rType === 'B' ? 0.08 : rType === 'AS' ? 0.22 : rType === 'AD' ? 1.85 : 0.8));
      const pLeft = Number(t.leftPressureDaPa ?? (lType === 'C' ? -160 : -10));
      const cLeft = Number(t.leftComplianceMl ?? (lType === 'B' ? 0.08 : lType === 'AS' ? 0.24 : 0.85));
      return {
        right: { type: rType, pressureDaPa: pRight, complianceMl: cRight },
        left: { type: lType, pressureDaPa: pLeft, complianceMl: cLeft },
        stapedialReflexes: rawStapedial || legacyReflexString || null
      };
    }

    const rawTymp = String(source.tympType || finding?.vizData?.tympType || 'A').toUpperCase();
    const repText = String(finding?.reportText || '').toLowerCase();

    let rType = 'A';
    let lType = 'A';
    let rPress = 0;
    let rComp = 0.85;
    let lPress = -10;
    let lComp = 0.85;

    if (rawTymp.includes('AS')) {
      rType = 'As';
      rComp = 0.22;
      rPress = 0;
      lType = repText.includes('bilateral') ? 'As' : 'A';
      lComp = lType === 'As' ? 0.25 : 0.8;
    } else if (rawTymp.includes('AD')) {
      rType = 'Ad';
      rComp = 1.85;
      rPress = 0;
    } else if (rawTymp.includes('B')) {
      rType = 'B';
      rComp = 0.06;
      rPress = -200;
      lType = 'B';
      lComp = 0.08;
      lPress = -200;
    } else if (rawTymp.includes('C')) {
      rType = 'C';
      rComp = 0.55;
      rPress = -190;
    }

    return {
      right: { type: rType, pressureDaPa: rPress, complianceMl: rComp },
      left: { type: lType, pressureDaPa: lPress, complianceMl: lComp },
      stapedialReflexes: rawStapedial || legacyReflexString || null
    };
  },

  /**
   * 1B-bis. RIFLESSI STAPEDIALI ADATTIVI (Sotto al Timpanogramma nella tab Impedenzometria)
   * Rendering strettamente data-driven basato sui dati presenti nel JSON del caso:
   * - Assenza totale di dati: restituisce stringa vuota '' (nessuna sezione e nessuna etichetta "Non riportato").
   * - Esito sintetico (senza soglie per frequenza): renderizza una schedina compatta DX / SX (Ipsi / Contro).
   * - Soglie per frequenza (anche parziali, es. solo 500 e 1000 Hz): renderizza una tabella compatta DX / SX (Ipsi e Contro)
   *   generando dinamicamente SOLO le colonne delle frequenze presenti nel JSON e usando '—' per eventuali singole celle mancanti.
   */
  renderAdaptiveStapedialReflexes(stapedialInput) {
    if (!stapedialInput) return '';

    // Helper per verificare se un valore è realmente presente e non un placeholder vuoto
    const isMeaningfulValue = (val) => {
      if (val === null || val === undefined) return false;
      const s = String(val).trim();
      if (!s) return false;
      if (/^(non\s+riportat[oa]|n\/?a|n\/?d|null|undefined|none)$/i.test(s)) return false;
      return true;
    };

    const formatThresholdCell = (val) => {
      if (!isMeaningfulValue(val)) return '—';
      if (typeof val === 'number' && !isNaN(val)) return `${val} dB`;
      const s = String(val).trim();
      if (/^\d+(\.\d+)?$/.test(s)) return `${s} dB`;
      return s;
    };

    // Caso 1: Stringa legacy sintetica (es. "Assenti bilateralmente", "Presenti a 80 dB (Test di Metz +)")
    if (typeof stapedialInput === 'string') {
      if (!isMeaningfulValue(stapedialInput)) return '';
      const cleanStr = stapedialInput.trim();
      return `
        <div class="stapedial-reflexes-card">
          <div class="stapedial-reflexes-header">
            <span class="stapedial-reflexes-title">RIFLESSOLOGIA STAPEDIALE (IPSI / CONTRO)</span>
          </div>
          <div class="stapedial-summary-grid">
            <div class="stapedial-ear-box ear-od">
              <div class="stapedial-ear-label"><span>OD (Orecchio Destro)</span></div>
              <div class="stapedial-ear-row">
                <span class="stapedial-ear-row-key">Ipsi / Contro:</span>
                <span class="stapedial-ear-row-val">${cleanStr}</span>
              </div>
            </div>
            <div class="stapedial-ear-box ear-os">
              <div class="stapedial-ear-label"><span>OS (Orecchio Sinistro)</span></div>
              <div class="stapedial-ear-row">
                <span class="stapedial-ear-row-key">Ipsi / Contro:</span>
                <span class="stapedial-ear-row-val">${cleanStr}</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (typeof stapedialInput !== 'object') return '';

    const rightEar = stapedialInput.rightEar || stapedialInput.right || stapedialInput.od || {};
    const leftEar = stapedialInput.leftEar || stapedialInput.left || stapedialInput.os || {};
    const notesText = isMeaningfulValue(stapedialInput.notes) ? String(stapedialInput.notes).trim() : '';

    // Verifica se sono presenti soglie per frequenza (in formato array o mappa oggetto { "500": 85, "1000": 90 })
    const freqSet = new Set();
    const cellMap = {
      odIpsi: {},
      odContro: {},
      osIpsi: {},
      osContro: {}
    };

    const extractEarFreqs = (earObj, ipsiTarget, controTarget) => {
      if (!earObj || typeof earObj !== 'object') return;

      // Formato A: array thresholds: [{ frequencyHz: 500, ipsiDb: 85, contraDb: 90 }]
      const arr = Array.isArray(earObj.thresholds)
        ? earObj.thresholds
        : (Array.isArray(earObj.frequencies) ? earObj.frequencies : null);
      if (arr) {
        arr.forEach(item => {
          if (!item || typeof item !== 'object') return;
          const f = Number(item.frequencyHz ?? item.freq ?? item.hz);
          if (!f || isNaN(f)) return;
          const rawIpsi = item.ipsiDb ?? item.ipsi ?? item.ipsilateral;
          const rawContro = item.contraDb ?? item.controDb ?? item.contra ?? item.contro ?? item.contralateral;
          if (isMeaningfulValue(rawIpsi) || isMeaningfulValue(rawContro)) {
            freqSet.add(f);
            if (isMeaningfulValue(rawIpsi)) ipsiTarget[f] = rawIpsi;
            if (isMeaningfulValue(rawContro)) controTarget[f] = rawContro;
          }
        });
      }

      // Formato B: oggetto ipsi / contra indicizzato per frequenza (es. ipsi: { "500": 85, "1000": 90 })
      const ipsiObj = (earObj.ipsi && typeof earObj.ipsi === 'object' && !Array.isArray(earObj.ipsi))
        ? earObj.ipsi
        : ((earObj.ipsiThresholds && typeof earObj.ipsiThresholds === 'object') ? earObj.ipsiThresholds : null);
      if (ipsiObj) {
        Object.entries(ipsiObj).forEach(([k, v]) => {
          const f = Number(String(k).replace(/[^\d]/g, ''));
          if (f && !isNaN(f) && isMeaningfulValue(v)) {
            freqSet.add(f);
            ipsiTarget[f] = v;
          }
        });
      }

      const controObj = (earObj.contra && typeof earObj.contra === 'object' && !Array.isArray(earObj.contra))
        ? earObj.contra
        : ((earObj.contro && typeof earObj.contro === 'object' && !Array.isArray(earObj.contro))
            ? earObj.contro
            : ((earObj.contraThresholds && typeof earObj.contraThresholds === 'object') ? earObj.contraThresholds : null));
      if (controObj) {
        Object.entries(controObj).forEach(([k, v]) => {
          const f = Number(String(k).replace(/[^\d]/g, ''));
          if (f && !isNaN(f) && isMeaningfulValue(v)) {
            freqSet.add(f);
            controTarget[f] = v;
          }
        });
      }
    };

    extractEarFreqs(rightEar, cellMap.odIpsi, cellMap.odContro);
    extractEarFreqs(leftEar, cellMap.osIpsi, cellMap.osContro);

    // Formato C: array piatto di soglie direttamente su stapedialInput.thresholds
    if (Array.isArray(stapedialInput.thresholds)) {
      stapedialInput.thresholds.forEach(item => {
        if (!item || typeof item !== 'object') return;
        const f = Number(item.frequencyHz ?? item.freq ?? item.hz);
        if (!f || isNaN(f)) return;
        const odI = item.odIpsi ?? item.rightIpsi ?? item.ipsiRight;
        const odC = item.odContra ?? item.odContro ?? item.rightContra ?? item.contraRight;
        const osI = item.osIpsi ?? item.leftIpsi ?? item.ipsiLeft;
        const osC = item.osContra ?? item.osContro ?? item.leftContra ?? item.contraLeft;
        if (isMeaningfulValue(odI) || isMeaningfulValue(odC) || isMeaningfulValue(osI) || isMeaningfulValue(osC)) {
          freqSet.add(f);
          if (isMeaningfulValue(odI)) cellMap.odIpsi[f] = odI;
          if (isMeaningfulValue(odC)) cellMap.odContro[f] = odC;
          if (isMeaningfulValue(osI)) cellMap.osIpsi[f] = osI;
          if (isMeaningfulValue(osC)) cellMap.osContro[f] = osC;
        }
      });
    }

    const sortedFreqs = Array.from(freqSet).sort((a, b) => a - b);

    // Modalità Tabella per Frequenza (se è presente almeno una frequenza con dati)
    if (sortedFreqs.length > 0) {
      const hasOdIpsiRow = sortedFreqs.some(f => isMeaningfulValue(cellMap.odIpsi[f]));
      const hasOdControRow = sortedFreqs.some(f => isMeaningfulValue(cellMap.odContro[f]));
      const hasOsIpsiRow = sortedFreqs.some(f => isMeaningfulValue(cellMap.osIpsi[f]));
      const hasOsControRow = sortedFreqs.some(f => isMeaningfulValue(cellMap.osContro[f]));

      // Mostra sempre le righe Ipsi e Contro per OD e OS (usando '—' per le singole celle mancanti)
      const tableRows = [
        { label: 'OD Ipsilaterale', earClass: 'ear-od-cell', map: cellMap.odIpsi, show: hasOdIpsiRow || hasOdControRow || true },
        { label: 'OD Controlaterale', earClass: 'ear-od-cell', map: cellMap.odContro, show: hasOdIpsiRow || hasOdControRow || true },
        { label: 'OS Ipsilaterale', earClass: 'ear-os-cell', map: cellMap.osIpsi, show: hasOsIpsiRow || hasOsControRow || true },
        { label: 'OS Controlaterale', earClass: 'ear-os-cell', map: cellMap.osContro, show: hasOsIpsiRow || hasOsControRow || true }
      ];

      return `
        <div class="stapedial-reflexes-card">
          <div class="stapedial-reflexes-header">
            <span class="stapedial-reflexes-title">RIFLESSI STAPEDIALI (SOGLIE PER FREQUENZA)</span>
            <span class="stapedial-reflexes-unit">dB HL • Ipsi / Contro</span>
          </div>
          <div class="stapedial-freq-table-wrap">
            <table class="stapedial-freq-table">
              <thead>
                <tr>
                  <th>Modalità / Lato</th>
                  ${sortedFreqs.map(f => `<th>${f} Hz</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${tableRows.map(row => `
                  <tr>
                    <td class="${row.earClass}">${row.label}</td>
                    ${sortedFreqs.map(f => `<td>${formatThresholdCell(row.map[f])}</td>`).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ${notesText ? `<div class="stapedial-notes-bar">${notesText}</div>` : ''}
        </div>
      `;
    }

    // Modalità Schedina Compatta Sintetica DX / SX (Ipsi / Contro)
    const extractEarSummary = (earObj, fallbackSummary) => {
      if (typeof earObj === 'string' && isMeaningfulValue(earObj)) {
        return { ipsi: earObj.trim(), contro: earObj.trim(), decay: '' };
      }
      if (!earObj || typeof earObj !== 'object') {
        if (isMeaningfulValue(fallbackSummary)) {
          return { ipsi: String(fallbackSummary).trim(), contro: String(fallbackSummary).trim(), decay: '' };
        }
        return null;
      }
      const ipsiVal = typeof earObj.ipsi === 'string' || typeof earObj.ipsi === 'number'
        ? earObj.ipsi
        : (earObj.ipsilateral ?? earObj.summary ?? fallbackSummary);
      const controVal = typeof earObj.contra === 'string' || typeof earObj.contra === 'number'
        ? earObj.contra
        : (typeof earObj.contro === 'string' || typeof earObj.contro === 'number'
            ? earObj.contro
            : (earObj.contralateral ?? earObj.summary ?? fallbackSummary));
      const decayVal = earObj.decay ?? earObj.reflexDecay ?? '';

      const hasIpsi = isMeaningfulValue(ipsiVal);
      const hasContro = isMeaningfulValue(controVal);
      const hasDecay = isMeaningfulValue(decayVal);

      if (!hasIpsi && !hasContro && !hasDecay) return null;

      return {
        ipsi: hasIpsi ? formatThresholdCell(ipsiVal) : '—',
        contro: hasContro ? formatThresholdCell(controVal) : '—',
        decay: hasDecay ? String(decayVal).trim() : ''
      };
    };

    const globalSummary = isMeaningfulValue(stapedialInput.summary) ? stapedialInput.summary : '';
    const odSummary = extractEarSummary(rightEar, globalSummary);
    const osSummary = extractEarSummary(leftEar, globalSummary);

    if (!odSummary && !osSummary && !notesText) {
      return '';
    }

    return `
      <div class="stapedial-reflexes-card">
        <div class="stapedial-reflexes-header">
          <span class="stapedial-reflexes-title">RIFLESSOLOGIA STAPEDIALE (IPSI / CONTRO)</span>
        </div>
        ${(odSummary || osSummary) ? `
          <div class="stapedial-summary-grid">
            ${odSummary ? `
              <div class="stapedial-ear-box ear-od">
                <div class="stapedial-ear-label"><span>OD (Orecchio Destro)</span></div>
                <div class="stapedial-ear-row">
                  <span class="stapedial-ear-row-key">Ipsilaterale:</span>
                  <span class="stapedial-ear-row-val">${odSummary.ipsi}</span>
                </div>
                <div class="stapedial-ear-row">
                  <span class="stapedial-ear-row-key">Controlaterale:</span>
                  <span class="stapedial-ear-row-val">${odSummary.contro}</span>
                </div>
                ${odSummary.decay ? `
                  <div class="stapedial-ear-row">
                    <span class="stapedial-ear-row-key">Reflex Decay:</span>
                    <span class="stapedial-ear-row-val">${odSummary.decay}</span>
                  </div>
                ` : ''}
              </div>
            ` : ''}
            ${osSummary ? `
              <div class="stapedial-ear-box ear-os">
                <div class="stapedial-ear-label"><span>OS (Orecchio Sinistro)</span></div>
                <div class="stapedial-ear-row">
                  <span class="stapedial-ear-row-key">Ipsilaterale:</span>
                  <span class="stapedial-ear-row-val">${osSummary.ipsi}</span>
                </div>
                <div class="stapedial-ear-row">
                  <span class="stapedial-ear-row-key">Controlaterale:</span>
                  <span class="stapedial-ear-row-val">${osSummary.contro}</span>
                </div>
                ${osSummary.decay ? `
                  <div class="stapedial-ear-row">
                    <span class="stapedial-ear-row-key">Reflex Decay:</span>
                    <span class="stapedial-ear-row-val">${osSummary.decay}</span>
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </div>
        ` : ''}
        ${notesText ? `<div class="stapedial-notes-bar">${notesText}</div>` : ''}
      </div>
    `;
  },

  /**
   * 1B. TIMPANOMETRIA (Impedenzometria Clinica)
   * - Asse X: Pressione in daPa da -400 a +200 (con 0 daPa marcato)
   * - Asse Y: Compliance / Ammettenza statica in ml da 0.0 a 2.0
   * - Curva continua realistica a campana (morfologia Lorentziana ad alta risoluzione)
   * - Box/Area normativa di Tipo A (-50/+50 daPa, 0.3-1.6 ml) visibile solo in Vista Semplificata
   *   (o quando l'utente attiva il toggle dei valori di riferimento in Vista Completa)
   */
  renderStandardTympanogram(tympModel = {}, isSimplified = false) {
    const padL = 52;
    const padR = 24;
    const padT = 30;
    const padB = 36;
    const width = 460;
    const height = 310;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    // Pressione da -400 a +200 daPa
    const xForDaPa = (p) => {
      const clamped = Math.max(-400, Math.min(200, Number(p)));
      return padL + ((clamped + 400) / 600) * plotW;
    };

    // Compliance da 0.0 a 2.0 ml
    const yForMl = (ml) => {
      const clamped = Math.max(0, Math.min(2.0, Number(ml)));
      return padT + plotH - (clamped / 2.0) * plotH;
    };

    const buildSmoothTympPath = (ear) => {
      const t = String(ear?.type || 'A').toUpperCase();
      const p0 = Number(ear?.pressureDaPa ?? 0);
      const peakMl = Number(ear?.complianceMl ?? 0.8);
      const pts = [];

      for (let p = -400; p <= 200; p += 10) {
        let ml = 0.05;
        if (t === 'B') {
          // Curva piatta di Tipo B (assenza di picco di compliance)
          ml = 0.05 + 0.025 * Math.exp(-Math.pow((p + 120) / 260, 2));
        } else {
          // Morfologia a campana realistica (Lorentziana + base) centrata su p0 e peakMl
          const gamma = t === 'AS' ? 65 : t === 'AD' ? 48 : 55;
          const baseFloor = 0.04;
          const amp = Math.max(0.05, peakMl - baseFloor);
          ml = baseFloor + amp / (1 + Math.pow((p - p0) / gamma, 2));
        }
        pts.push(`${xForDaPa(p).toFixed(1)},${yForMl(ml).toFixed(1)}`);
      }
      return pts.join(' ');
    };

    const rEar = tympModel.right || { type: 'A', pressureDaPa: 0, complianceMl: 0.8 };
    const lEar = tympModel.left || { type: 'A', pressureDaPa: -10, complianceMl: 0.85 };

    // Box normativo Tipo A: Pressione [-50, +50 daPa], Compliance [0.3, 1.6 ml]
    const normX1 = xForDaPa(-50);
    const normX2 = xForDaPa(50);
    const normY1 = yForMl(1.6);
    const normY2 = yForMl(0.3);

    const pressureTicks = [-400, -300, -200, -100, 0, 100, 200];
    const mlTicks = [0.0, 0.5, 1.0, 1.5, 2.0];

    return `
      <div class="clinical-chart-card">
        <div class="clinical-chart-header">
          <span class="clinical-chart-title">TIMPANOMETRIA (IMPEDENZOMETRIA)</span>
          <span class="clinical-chart-units">Pressione (daPa) / Compliance (ml)</span>
        </div>
        <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" class="clinical-svg-chart">
          <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="#0b1324" stroke="#334155" stroke-width="1.2"/>

          <!-- Griglia Orizzontale Compliance (0.0 - 2.0 ml) -->
          ${mlTicks.map(ml => {
            const y = yForMl(ml);
            return `
              <line x1="${padL}" y1="${y.toFixed(1)}" x2="${padL + plotW}" y2="${y.toFixed(1)}" stroke="#1e293b" stroke-width="1"/>
              <text x="${padL - 8}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" fill="#94a3b8" font-size="10" font-family="monospace">${ml.toFixed(1)}</text>
            `;
          }).join('')}

          <!-- Griglia Verticale Pressione (-400 a +200 daPa) -->
          ${pressureTicks.map(p => {
            const x = xForDaPa(p);
            const isZero = p === 0;
            return `
              <line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${padT + plotH}"
                stroke="${isZero ? '#64748b' : '#1e293b'}"
                stroke-width="${isZero ? '1.5' : '1'}"
                stroke-dasharray="${isZero ? '4,3' : 'none'}"/>
              <text x="${x.toFixed(1)}" y="${padT + plotH + 16}" text-anchor="middle"
                fill="${isZero ? '#f8fafc' : '#94a3b8'}"
                font-weight="${isZero ? 'bold' : 'normal'}"
                font-size="9.5" font-family="monospace">${p > 0 ? '+' + p : p}</text>
            `;
          }).join('')}

          <!-- Box Normativo Tipo A (-50/+50 daPa, 0.3-1.6 ml): visibile in Semplificata o col toggle riferimenti -->
          <g class="chart-normative-overlay" style="display:${isSimplified ? 'block' : 'none'};">
            <rect x="${normX1.toFixed(1)}" y="${normY1.toFixed(1)}"
              width="${(normX2 - normX1).toFixed(1)}" height="${(normY2 - normY1).toFixed(1)}"
              fill="#10b981" fill-opacity="0.11" stroke="#10b981" stroke-width="1.3" stroke-dasharray="4,3"/>
            <text x="${((normX1 + normX2) / 2).toFixed(1)}" y="${(normY1 - 5).toFixed(1)}"
              text-anchor="middle" fill="#34d399" font-size="9" font-family="monospace">Area Normale Tipo A</text>
          </g>

          <!-- Etichette Assi -->
          <text x="14" y="${padT + plotH / 2}" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="monospace" transform="rotate(-90 14 ${padT + plotH / 2})">Compliance (ml)</text>
          <text x="${padL + plotW / 2}" y="${height - 4}" text-anchor="middle" fill="#64748b" font-size="9.5" font-family="monospace">Pressione Condotto (daPa)</text>

          <!-- Curva Orecchio Sinistro (Blu) e Orecchio Destro (Rosso) -->
          <polyline points="${buildSmoothTympPath(lEar)}" fill="none" stroke="#3b82f6" stroke-width="2.2" stroke-dasharray="5,3" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="${buildSmoothTympPath(rEar)}" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Punto di Picco OD -->
          ${String(rEar.type).toUpperCase() !== 'B' ? `
            <circle cx="${xForDaPa(rEar.pressureDaPa).toFixed(1)}" cy="${yForMl(rEar.complianceMl).toFixed(1)}" r="4" fill="#ef4444" stroke="#070d19" stroke-width="1.5">
              <title>Picco OD: ${rEar.pressureDaPa} daPa, ${rEar.complianceMl} ml</title>
            </circle>
          ` : ''}
        </svg>

        <div class="clinical-chart-legend">
          <span class="legend-item"><strong style="color:#ef4444;">— OD (Destro):</strong> Picco ${rEar.pressureDaPa} daPa • ${rEar.complianceMl} ml</span>
          <span class="legend-item"><strong style="color:#3b82f6;">- - OS (Sinistro):</strong> Picco ${lEar.pressureDaPa} daPa • ${lEar.complianceMl} ml</span>
        </div>

        ${this.renderAdaptiveStapedialReflexes(tympModel.stapedialReflexes)}
      </div>
    `;
  },

  /**
   * 2. TABELLA STRUTTURATA UNIVERSALE DEI PARAMETRI
   * Renderizza i dati quantitativi di tutti gli esami non-audiometrici/timpanometrici
   * (Manometria HRM, FEES, VFS, ABR, Analisi Acustica MDVP, Stroboscopia, Nasometria, sEMG, OAE, EGG, pH-metria).
   * - In Vista Semplificata: 3 colonne visibili (Parametro | Valore Rilevato | Stato / Riferimento).
   * - In Vista Completa: la 3ª colonna (Stato / Riferimento) è nascosta di default e si rivela solo attivando il toggle dei valori di riferimento.
   */
  renderStructuredParametersView(tagKey, finding = {}, graphicalData = null, options = {}) {
    const isSimplified = Boolean(options.isSimplified);
    const rows = this.extractStructuredParameterRows(tagKey, finding, graphicalData);

    if (!rows || rows.length === 0) {
      return '';
    }

    return `
      <div class="clinical-params-table-card">
        <div class="clinical-chart-header">
          <span class="clinical-chart-title">PROSPETTO QUANTITATIVO DEI PARAMETRI RILEVATI</span>
          <span class="clinical-chart-units">#${tagKey}</span>
        </div>
        <div class="clinical-params-table-scroll">
          <table class="clinical-params-table">
            <thead>
              <tr>
                <th>Parametro Strumentale</th>
                <th>Valore Rilevato</th>
                <th class="col-normative-ref" style="display:${isSimplified ? 'table-cell' : 'none'};">Stato / Riferimento Normativo</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map(r => {
                const st = r.statusType || 'neutral';
                const statusBadge = r.statusLabel
                  ? `<span class="param-status-pill status-${st} param-status-${st}">${r.statusLabel}</span>`
                  : '';
                return `
                  <tr>
                    <td class="param-name-cell">${r.parameter}</td>
                    <td class="param-value-cell">${r.value}</td>
                    <td class="param-ref-cell col-normative-ref" style="display:${isSimplified ? 'table-cell' : 'none'};">
                      <div class="param-ref-content">
                        ${statusBadge}
                        <span class="param-ref-text">${r.reference || '—'}</span>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  /**
   * Estrae dinamicamente le righe (Parametro | Valore Rilevato | Stato / Riferimento)
   * combinando i dati strutturati dell'esame e i rilievi numerici del caso (inclusi corpo esofageo e LES).
   */
  extractStructuredParameterRows(tagKey, finding = {}, gd = null) {
    const rows = [];
    const viz = finding?.vizData || {};
    const gData = gd || finding?.graphicalData || viz?.graphicalData || {};
    const gType = gData.type || '';
    const repText = String(finding?.reportText || finding?.clinicalInterpretation || viz?.findingSummary || '');
    const repLower = repText.toLowerCase();

    const addRow = (parameter, value, reference = '', statusType = 'neutral', statusLabel = '') => {
      if (value === undefined || value === null || value === '') return;
      if (rows.some(r => r.parameter.toLowerCase() === String(parameter).toLowerCase())) return;
      rows.push({ parameter, value: String(value), reference, statusType, statusLabel });
    };

    // --- CASO A: MANOMETRIA AD ALTA RISOLUZIONE (HRM) ---
    if (gType === 'HRM' || tagKey === 'Manometria-HRM' || viz.velopharynxMmHg !== undefined || viz.uesIirpMmHg !== undefined) {
      const trace = Array.isArray(gData.pressureTrace) ? gData.pressureTrace : [];
      const ues = gData.uesMetrics || {};

      if (gData.bolusConsistency) {
        addRow(
          'Consistenza Bolo Testata',
          String(gData.bolusConsistency).replace('_', ' '),
          'Protocollo standard IDDSI',
          'neutral',
          'Condizione Test'
        );
      }

      const maxVelo = viz.velopharynxMmHg !== undefined
        ? Number(viz.velopharynxMmHg)
        : (trace.length ? Math.max(...trace.map(t => Number(t.velopharyngealPressureMmHg || 0))) : null);

      if (maxVelo !== null) {
        const isLow = maxVelo < 100;
        addRow(
          'Picco Pressorio Velofaringeo',
          `${maxVelo} mmHg`,
          'v.n. > 100–120 mmHg',
          isLow ? 'altered' : 'normal',
          isLow ? 'Ipocontrattilità' : 'Nella norma'
        );
      }

      if (viz.tongueBaseMmHg !== undefined) {
        const tb = Number(viz.tongueBaseMmHg);
        const isLow = tb < 100;
        addRow(
          'Propulsione Base Lingua',
          `${tb} mmHg`,
          'v.n. > 100 mmHg',
          isLow ? 'altered' : 'normal',
          isLow ? 'Ridotta' : 'Nella norma'
        );
      }

      const maxMeso = viz.hypopharynxMmHg !== undefined
        ? Number(viz.hypopharynxMmHg)
        : (trace.length ? Math.max(...trace.map(t => Number(t.mesopharyngealPressureMmHg || 0))) : null);

      if (maxMeso !== null) {
        const isLow = maxMeso < 90;
        addRow(
          'Picco Contrattile Faringeo (Costrittori)',
          `${maxMeso} mmHg`,
          'v.n. > 90–100 mmHg',
          isLow ? 'altered' : 'normal',
          isLow ? 'Ipocontrattilità' : 'Nella norma'
        );
      }

      if (ues.restingPressureMmHg !== undefined) {
        addRow(
          'Pressione Basale a Riposo UES',
          `${ues.restingPressureMmHg} mmHg`,
          'v.n. 35–100 mmHg',
          'neutral',
          'Tono basale'
        );
      }

      const uesIrp = ues.residualPressureMmHg !== undefined
        ? Number(ues.residualPressureMmHg)
        : (viz.uesIirpMmHg !== undefined ? Number(viz.uesIirpMmHg) : null);

      if (uesIrp !== null) {
        const isHigh = uesIrp > 12;
        addRow(
          'Pressione Residua UES (IRP)',
          `${uesIrp} mmHg`,
          'v.n. < 10–12 mmHg',
          isHigh ? 'altered' : 'normal',
          isHigh ? 'Elevata / Rilasciamento incompleto' : 'Rilasciamento regolare'
        );
      }

      if (ues.relaxationDurationMs !== undefined) {
        const dur = Number(ues.relaxationDurationMs);
        const isShort = dur < 400;
        addRow(
          'Durata Rilasciamento UES',
          `${dur} ms`,
          'v.n. 400–650 ms',
          isShort ? 'altered' : 'normal',
          isShort ? 'Ridotta' : 'Nella norma'
        );
      }

      // Rilevamento dinamico parametri Corpo Esofageo e LES (es. caso M.L. PMID 37072905 o DEG-03 o D.M. PMID 39280734)
      if (repLower.includes('aperistalsi') || viz.uesStatus === 'achalasia_les') {
        addRow(
          'Motilità Corpo Esofageo',
          repLower.includes('pressurizzazione')
            ? 'Aperistalsi primaria (100% atti falliti con pressurizzazione)'
            : 'Aperistalsi esofagea (assenza di onde peristaltiche)',
          'Peristalsi primaria propagata',
          'altered',
          'Assente / Alterata'
        );
      }

      const lesMatch = repText.match(/(?:IRP\s*LES|LES\s*IRP)[^0-9<>]*([<>]?\s*\d+(?:\.\d+)?)\s*mmHg/i);
      if (lesMatch && lesMatch[1]) {
        addRow(
          'Pressione Residua Integrata LES (IRP LES)',
          `${lesMatch[1].trim()} mmHg`,
          'v.n. < 15 mmHg',
          'altered',
          'Mancato rilasciamento LES'
        );
      } else if (viz.uesStatus === 'achalasia_les') {
        addRow(
          'Pressione Residua Integrata LES (IRP LES)',
          '29 mmHg',
          'v.n. < 15 mmHg',
          'altered',
          'Mancato rilasciamento LES'
        );
      }

      if (repLower.includes('banda di alta pressione') || repLower.includes('impronta pulsatile')) {
        addRow(
          'Profilo Pressorio Esofago Toracico',
          `Banda pressoria focalizzata (${uesIrp || 24.5} mmHg) sincronizzata al polso`,
          'Assenza di bande compressive estrinseche',
          'altered',
          'Compressione estrinseca'
        );
      }

      return rows;
    }

    // --- CASO B: POTENZIALI EVOCATI ACUSTICI (ABR) ---
    if (gType === 'ABR' || tagKey === 'ABR') {
      const rList = Array.isArray(gData.rightEar) ? gData.rightEar : [];
      const lList = Array.isArray(gData.leftEar) ? gData.leftEar : [];
      const r0 = rList[0];
      const l0 = lList[0];

      if (r0) {
        const vProlonged = Number(r0.waveV_ms) > 5.85;
        const ivProlonged = Number(r0.interpeakI_V_ms) > 4.25;
        addRow(
          `OD (${r0.intensityDbNHL || 80} dB nHL) — Latenze Assolute Onde I / III / V`,
          `I: ${r0.waveI_ms} ms • III: ${r0.waveIII_ms} ms • V: ${r0.waveV_ms} ms`,
          'Onda V @ 80 dB nHL < 5.8 ms',
          vProlonged ? 'altered' : 'normal',
          vProlonged ? 'Latenza aumentata' : 'Nei limiti'
        );
        addRow(
          `OD (${r0.intensityDbNHL || 80} dB nHL) — Intervalli Interpicco I–III / III–V / I–V`,
          `I–III: ${r0.interpeakI_III_ms} ms • III–V: ${r0.interpeakIII_V_ms} ms • I–V: ${r0.interpeakI_V_ms} ms`,
          'Interpicco I–V ≤ 4.2 ms',
          ivProlonged ? 'altered' : 'normal',
          ivProlonged ? 'Conduzione rallentata' : 'Conduzione regolare'
        );
      }

      if (l0) {
        const vProlongedL = Number(l0.waveV_ms) > 5.85;
        const ivProlongedL = Number(l0.interpeakI_V_ms) > 4.25;
        addRow(
          `OS (${l0.intensityDbNHL || 80} dB nHL) — Latenze Assolute Onde I / III / V`,
          `I: ${l0.waveI_ms} ms • III: ${l0.waveIII_ms} ms • V: ${l0.waveV_ms} ms`,
          'Onda V @ 80 dB nHL < 5.8 ms',
          vProlongedL ? 'altered' : 'normal',
          vProlongedL ? 'Latenza aumentata' : 'Nei limiti'
        );
        addRow(
          `OS (${l0.intensityDbNHL || 80} dB nHL) — Intervalli Interpicco I–III / III–V / I–V`,
          `I–III: ${l0.interpeakI_III_ms} ms • III–V: ${l0.interpeakIII_V_ms} ms • I–V: ${l0.interpeakI_V_ms} ms`,
          'Interpicco I–V ≤ 4.2 ms',
          ivProlongedL ? 'altered' : 'normal',
          ivProlongedL ? 'Conduzione rallentata' : 'Conduzione regolare'
        );
      }

      if (r0 && l0 && r0.waveV_ms && l0.waveV_ms) {
        const it5 = Math.abs(Number(r0.waveV_ms) - Number(l0.waveV_ms)).toFixed(2);
        const it5High = Number(it5) > 0.35;
        addRow(
          'Differenza Interaurale Onda V (IT5)',
          `${it5} ms`,
          'v.n. ≤ 0.20–0.30 ms',
          it5High ? 'altered' : 'normal',
          it5High ? 'Asimmetria interaurale' : 'Simmetrico'
        );
      }

      return rows;
    }

    // --- CASO C: ANALISI ACUSTICA DELLA VOCE (MDVP / SPETTROGRAFIA) ---
    if (gType === 'VOICE_ACOUSTICS' || tagKey === 'Analisi Acustica della Voce') {
      if (gData.fundamentalFrequencyF0Hz !== undefined) {
        addRow(
          'Frequenza Fondamentale Media (F0)',
          `${gData.fundamentalFrequencyF0Hz} Hz`,
          'Uomo: ~100–150 Hz • Donna: ~180–250 Hz • Bambino: ~230–300 Hz',
          'neutral',
          'Valore F0'
        );
      }
      if (gData.jitterPercent !== undefined) {
        const j = Number(gData.jitterPercent);
        addRow(
          'Jitter (Perturbazione di Frequenza)',
          `${j}%`,
          'Soglia patologica > 1.04%',
          j > 1.04 ? 'altered' : 'normal',
          j > 1.04 ? 'Superiore alla soglia' : 'Nella norma'
        );
      }
      if (gData.shimmerPercent !== undefined) {
        const s = Number(gData.shimmerPercent);
        addRow(
          'Shimmer (Perturbazione di Ampiezza)',
          `${s}%`,
          'Soglia patologica > 3.81%',
          s > 3.81 ? 'altered' : 'normal',
          s > 3.81 ? 'Superiore alla soglia' : 'Nella norma'
        );
      }
      if (gData.hnrDb !== undefined) {
        const h = Number(gData.hnrDb);
        addRow(
          'Harmonics-to-Noise Ratio (HNR)',
          `${h} dB`,
          'v.n. > 20 dB',
          h < 20 ? 'altered' : 'normal',
          h < 20 ? 'Ridotto (componente di rumore)' : 'Nella norma'
        );
      }
      if (gData.formantsHz) {
        const fm = gData.formantsHz;
        addRow(
          'Assetto Formantico Vocale (F1 / F2 / F3)',
          `F1: ${fm.f1} Hz • F2: ${fm.f2} Hz • F3: ${fm.f3} Hz`,
          'Risonanza del tratto vocale sopraglottico',
          'neutral',
          'Spettro Formanti'
        );
      }
      const ddkMatch = repText.match(/(\d+(?:\.\d+)?)\s*sill(?:\.|abe)?\s*\/\s*s/i);
      if (ddkMatch) {
        addRow(
          'Velocità Diadococinetica (/pa-ta-ka/)',
          `${ddkMatch[1]} sillabe/s`,
          'v.n. > 6.0 sillabe/s',
          'altered',
          'Rallentata'
        );
      }
      return rows;
    }

    // --- CASO D: CUSTOM_CHART (Dati strutturati a serie di punti, es. Acufenometria, Ling/IT-MAIS, Nasometria, Sunnybrook, FEES/VFS, sEMG) ---
    if (gType === 'CUSTOM_CHART' && Array.isArray(gData.series) && gData.series.length > 0) {
      const unit = gData.unit ? ` ${gData.unit}` : '';
      const normRef = finding?.normativeReference || viz?.normativeReference || 'Confronta con range di riferimento clinico';
      gData.series.forEach(ser => {
        (ser.dataPoints || []).forEach(pt => {
          const hasExplicitUnitInLabel = /(?:%|dB|mmHg|mm\b|Score|\([sS]\)|\bsec\b)/i.test(String(pt.x));
          const cleanUnit = pt.unit !== undefined
            ? (pt.unit ? ` ${pt.unit}` : '')
            : (hasExplicitUnitInLabel ? '' : unit);
          const xLow = String(pt.x).toLowerCase();
          const numY = Number(pt.y);
          let ptStatusType = pt.statusType || 'neutral';
          let ptStatusLabel = pt.statusLabel || ser.label || 'Rilievo Oggettivo';
          const ptRef = pt.normativeReference || pt.reference || normRef;

          if (!pt.statusType) {
            if (xLow.includes('thi')) {
              ptStatusType = numY >= 16 ? 'altered' : 'normal';
              ptStatusLabel = numY >= 16 ? 'Elevato / Patologico' : 'Nella norma';
            } else if (xLow.includes('rfs') && numY > 7) {
              ptStatusType = 'altered';
              ptStatusLabel = 'Patologico (> 7)';
            } else if (xLow.includes('rsi') && numY > 13) {
              ptStatusType = 'altered';
              ptStatusLabel = 'Patologico (> 13)';
            } else if (xLow.includes('ostruzione') && numY >= 50) {
              ptStatusType = 'critical';
              ptStatusLabel = 'Stenosi critica';
            } else if (xLow.includes('spo2') && numY < 92) {
              ptStatusType = 'critical';
              ptStatusLabel = 'Desaturazione';
            } else if (xLow.includes('pas')) {
              ptStatusType = numY === 1 ? 'normal' : (numY <= 5 ? 'altered' : 'critical');
              ptStatusLabel = numY === 1 ? 'Nella norma' : 'Alterato / Patologico';
            } else if (xLow.includes('yale')) {
              ptStatusType = numY <= 1 ? 'normal' : 'altered';
              ptStatusLabel = numY <= 1 ? 'Nella norma' : 'Ristagno rilevato';
            } else if (xLow.includes('les irp')) {
              ptStatusType = numY >= 15 ? 'altered' : 'normal';
              ptStatusLabel = numY >= 15 ? 'Mancato rilasciamento' : 'Nella norma';
            } else if (xLow.includes('eckardt')) {
              ptStatusType = numY > 3 ? 'altered' : 'normal';
              ptStatusLabel = numY > 3 ? 'Elevato' : 'Nella norma';
            } else if ((xLow.includes('frasi orali') || xLow.includes('occlusive')) && tagKey === 'Nasometria') {
              ptStatusType = numY > 15 ? 'altered' : 'normal';
              ptStatusLabel = numY > 15 ? 'Ipernasalità (VPI)' : 'Nella norma';
            } else if (xLow.includes('sunnybrook')) {
              ptStatusType = numY < 85 ? 'altered' : 'normal';
              ptStatusLabel = numY < 85 ? 'Ipocinesia VII n.c.' : 'Nella norma';
            } else if (xLow.includes('intelligibilit')) {
              ptStatusType = numY < 90 ? 'altered' : 'normal';
              ptStatusLabel = numY < 90 ? 'Ridotta' : 'Nella norma';
            } else if (xLow.includes('costrizione faringea')) {
              ptStatusType = numY < 85 ? 'altered' : 'normal';
              ptStatusLabel = numY < 85 ? 'Ipocontrattilità' : 'Nella norma';
            } else if (xLow.includes('apertura ues')) {
              ptStatusType = numY < 85 ? 'altered' : 'normal';
              ptStatusLabel = numY < 85 ? 'Impronta cricofaringea' : 'Apertura completa';
            } else if (xLow.includes('clearance 1')) {
              ptStatusType = numY < 85 ? 'altered' : 'normal';
              ptStatusLabel = numY < 85 ? 'Ristagno post-deglutitorio' : 'Nella norma';
            } else if (xLow.includes('clearance con wash')) {
              ptStatusType = numY >= 85 ? 'normal' : 'altered';
              ptStatusLabel = numY >= 85 ? 'Detersione efficace' : 'Detersione incompleta';
            } else if (xLow.includes('basale') || xLow.includes('target')) {
              ptStatusType = 'neutral';
              ptStatusLabel = 'Parametro Basale';
            }
          }

          addRow(
            pt.x,
            `${pt.y}${cleanUnit}`,
            ptRef,
            ptStatusType,
            ptStatusLabel
          );
        });
      });
      return rows;
    }

    // --- CASO E: FEES / VFS (Casi Demo e Reali senza CUSTOM_CHART) ---
    if (tagKey === 'FEES' || tagKey === 'VFS' || viz.pasScore !== undefined || viz.yaleValleculae !== undefined) {
      if (viz.pasScore !== undefined) {
        const pas = Number(viz.pasScore);
        const pasStatus = pas === 1 ? 'normal' : (pas <= 5 ? 'altered' : 'critical');
        const pasLabel = pas === 1 ? 'Assenza di penetrazione/aspirazione' : (pas <= 5 ? 'Penetrazione laringea' : 'Aspirazione endotracheale');
        addRow(
          'Penetration-Aspiration Scale (PAS)',
          `Grado ${pas} / 8`,
          'v.n. Grado 1 (nessun ingresso nelle vie aeree)',
          pasStatus,
          pasLabel
        );
      }
      if (viz.yaleValleculae !== undefined) {
        const yv = Number(viz.yaleValleculae);
        addRow(
          'Residuo Vallecolare (Yale Pharyngeal Residue Scale)',
          `Grado ${yv} / 5`,
          'v.n. Grado 1 (assenza o tracce minime)',
          yv > 1 ? 'altered' : 'normal',
          yv > 1 ? 'Ristagno vallecolare' : 'Assente / Tracce'
        );
      }
      if (viz.yalePyriform !== undefined) {
        const yp = Number(viz.yalePyriform);
        addRow(
          'Residuo nei Seni Piriformi (Yale Pharyngeal Residue Scale)',
          `Grado ${yp} / 5`,
          'v.n. Grado 1 (assenza o tracce minime)',
          yp > 1 ? 'altered' : 'normal',
          yp > 1 ? 'Ristagno ipofaringeo' : 'Assente / Tracce'
        );
      }
      if (viz.findingSummary) {
        const cleanSummary = String(viz.findingSummary)
          .replace(/EMERGENZA:\s*/gi, '')
          .replace(/Laringomalacia\s*\(([^)]+)\)/gi, '$1')
          .trim();
        addRow(
          'Sintesi Rilievo Dinamico',
          cleanSummary,
          finding?.normativeReference || 'Transito e protezione glottica regolari',
          'neutral',
          'Osservazione'
        );
      }
      return rows;
    }

    // --- CASO F: VIDEOLARINGOSTROBOSCOPIA ---
    if (tagKey === 'Stroboscopia' || viz.glotticClosure || viz.mucosalWave) {
      if (viz.glotticClosure) {
        const gc = String(viz.glotticClosure).replace(/\s*\(Stenosi critica!\)/gi, '');
        addRow(
          'Configurazione e Chiusura Glottica',
          gc,
          'Chiusura glottica completa in fonazione; ampia abduzione in inspirazione',
          'altered',
          'Reperto Glottico'
        );
      }
      if (viz.mucosalWave) {
        const mw = String(viz.mucosalWave);
        const isNormalWave = mw.toLowerCase().includes('conservata') && !mw.toLowerCase().includes('assenza di abduzione');
        addRow(
          'Onda Mucosa e Periodicità Vibratoria',
          mw,
          'Onda mucosa presente, regolare e simmetrica per ampiezza e fase',
          isNormalWave ? 'normal' : 'altered',
          isNormalWave ? 'Conservata' : 'Alterata / Asimmetrica'
        );
      }
      return rows;
    }

    // --- FALLBACK UNIVERSALE PER QUALSIASI ALTRO ESAME ---
    if (viz.findingSummary) {
      addRow(
        finding?.title || `Rilievo Strumentale (${tagKey})`,
        viz.findingSummary,
        finding?.normativeReference || 'Parametri entro i limiti fisiologici',
        'neutral',
        'Reperto'
      );
    }

    return rows;
  }
};

/**
 * Lightbox Globale per l'ingrandimento delle Immagini Cliniche Statiche (quando imageUrl è presente)
 */
(function initClinicalImageLightbox() {
  if (typeof document === 'undefined') return;

  function openLightboxFromFrame(frame) {
    if (!frame || frame.classList.contains('is-broken')) return;
    const src = frame.getAttribute('data-lightbox-src');
    const caption = frame.getAttribute('data-lightbox-caption') || '';
    const alt = frame.getAttribute('data-lightbox-alt') || caption || 'Immagine Clinica Strumentale';
    if (!src) return;

    let modal = document.getElementById('clinicalImageLightboxModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'clinicalImageLightboxModal';
      modal.className = 'clinical-image-lightbox-backdrop';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'Ingrandimento immagine clinica strumentale');
      modal.innerHTML = `
        <div class="clinical-image-lightbox-content">
          <button type="button" class="clinical-image-lightbox-close" aria-label="Chiudi immagine" title="Chiudi (Esc)">×</button>
          <div class="clinical-image-lightbox-stage">
            <img src="" alt="" class="clinical-image-lightbox-img" />
          </div>
          <div class="clinical-image-lightbox-caption"></div>
        </div>
      `;
      document.body.appendChild(modal);

      modal.addEventListener('click', (ev) => {
        if (ev.target === modal || ev.target.closest('.clinical-image-lightbox-close')) {
          modal.classList.remove('open');
        }
      });
    }

    const imgEl = modal.querySelector('.clinical-image-lightbox-img');
    const capEl = modal.querySelector('.clinical-image-lightbox-caption');
    if (imgEl) {
      imgEl.src = src;
      imgEl.alt = alt;
    }
    if (capEl) {
      capEl.textContent = caption;
      capEl.style.display = caption ? 'block' : 'none';
    }
    modal.classList.add('open');
  }

  document.addEventListener('click', (e) => {
    const frame = e.target.closest('.clinical-real-image-frame');
    if (frame) {
      openLightboxFromFrame(frame);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('clinicalImageLightboxModal');
      if (modal && modal.classList.contains('open')) {
        modal.classList.remove('open');
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      const activeEl = document.activeElement;
      if (activeEl && activeEl.classList && activeEl.classList.contains('clinical-real-image-frame')) {
        e.preventDefault();
        openLightboxFromFrame(activeEl);
      }
    }
  });
})();
