/**
 * Database Casi Clinici Precaricati con Domande Scalabili (3 / 4 / 5 in base a Difficoltà o scelta)
 * e Gruppi Concettuali Equivalenti per garantire la "Mobilità" espressiva e terapeutica.
 */

window.CLINICAL_CASES_DB = [
  {
    id: "DEG-01",
    subject: "Deglutologia",
    topic: "Disfagia neurogena post-ictus emisferico (ritardo d'innesco)",
    difficulty: "Base",
    defaultQuestionCount: 3,
    isTrap: false,
    examTags: ["FEES", "VFS", "Manometria-HRM", "sEMG"],
    defaultExamTag: "FEES",
    title: "Tosse selettiva ai liquidi in esiti di Ictus Ischemico Capsulare Destro",
    patient: {
      name: "M.R.",
      age: 74,
      sex: "M",
      history: "Ictus ischemico emisferico destro (territorio ACM) in 5ª giornata. Ipertensione arteriosa, FA in TAO.",
      symptoms: "Tosse frequente esclusivamente durante l'assunzione di acqua; assenza di difficoltà riferite con purè o budini."
    },
    anamnesi: [
      "Paziente vigile, collaborante, orientato (GCS 15). Alimentazione attuale per os sospesa cautelativamente per i liquidi liberi.",
      "Riferisce comparsa di tosse immediata o lievemente ritardata dopo sorsi d'acqua a temperatura ambiente.",
      "Nessun episodio febbrile in atto; saturazione O2 basale 97% in aria ambiente."
    ],
    bedside: [
      "Nervi cranici: lieve deficit centrale del VII n.c. a sinistra (spianamento solco naso-genieno SX); protrusione linguale (XII) lievemente deviata a sinistra ma forza conservata.",
      "Velo palatino simmetrico in fonazione (/a/), sensibilità orofaringea lievemente ridotta sull'emifaringe sinistra (IX).",
      "Escursione io-laringea palpabile e valida; qualità vocale basale eufonica.",
      "Water Swallow Test (5 ml): comparsa di voce gorgogliante ('wet voice') e colpo di tosse efficace dopo 2 secondi. Con cucchiaino di acqua gelificata (IDDSI 4): deglutizione singola, voce pulita."
    ],
    instrumentalReports: {
      "FEES": {
        title: "FEES (Valutazione Endoscopica con Fibre Ottiche)",
        reportText: "Con bolo liquido (5 ml acqua tinta di blu, IDDSI 0) si osserva caduta pre-deglutitoria (spillage prematuro) nelle vallecole e nei seni piriformi prima dell'innesco del white-out, con penetrazione nel vestibolo laringeo sopra le corde vocali non completamente espulsa (PAS 3). Con semisolido (IDDSI 4) innesco tempestivo (PAS 1, Yale Vallecole 1).",
        vizData: { pasScore: 3, yaleValleculae: 2, yalePyriform: 2, findingSummary: "Spillage pre-deglutitorio liquidi • PAS 3 • Con IDDSI 4: PAS 1" }
      },
      "VFS": {
        title: "VFS (Videofluoroscopia della Deglutizione)",
        reportText: "In proiezione laterale con liquido baritato sottile (IDDSI 0): scivolamento posteriore prematuro del bolo oltre i pilastri palatini con latenza di innesco del riflesso faringeo di 1.8 s; penetrazione intralaringea sovraglottica pre-deglutitoria (PAS 3). Elevazione io-laringea e apertura UES nei limiti di norma.",
        vizData: { pasScore: 3, yaleValleculae: 2, yalePyriform: 1, findingSummary: "VFS: Ritardo innesco faringeo (1.8 s) ai liquidi sottili" }
      },
      "Manometria-HRM": {
        title: "Manometria Faringo-Esofagea ad Alta Risoluzione (HRM)",
        reportText: "Pressioni di chiusura velofaringea (140 mmHg) e propulsione di base lingua (125 mmHg) conservate; regolare caduta pressoria dello sfintere esofageo superiore (UES IRP 6 mmHg).",
        vizData: { uesStatus: "normal", velopharynxMmHg: 140, tongueBaseMmHg: 125, hypopharynxMmHg: 95, uesIirpMmHg: 6 }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Fisiopatologia e Nervi Cranici",
        prompt: "Deduci l'ipotesi clinica e il meccanismo anatomo-fisiologico esatto: quale struttura o circuito nervoso sta fallendo e perché il problema emerge solo coi liquidi?"
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Strumentale",
        prompt: "Interpreta il dato diagnostico/strumentale (FEES, VFS, HRM) spiegando il significato clinico dei reperti osservati."
      },
      {
        num: 3,
        badge: "Domanda 3 • Triage e Piano di Gestione",
        prompt: "Dichiara la pertinenza del caso e proponi il piano di gestione iniziale (modificazioni reologiche, posture di compenso, stimolazioni) motivandone la biomeccanica."
      },
      {
        num: 4,
        badge: "Domanda 4 • Compenso vs Riabilitazione Attiva (Extra Intermedio)",
        prompt: "Distingui tra i provvedimenti di sicurezza immediata al pasto e gli esercizi sensori-motori attivi per velocizzare l'innesco del riflesso e il contenimento orale posteriore."
      },
      {
        num: 5,
        badge: "Domanda 5 • Evoluzione Clinica e Svezzamento (Extra Avanzato)",
        prompt: "Quali criteri clinici e strumentali utilizzerai al follow-up per svezzare progressivamente il paziente dagli addensanti e reintrodurre l'acqua libera (es. protocollo Free Water di Frazier)?"
      }
    ],
    rubric: {
      // Gruppi concettuali con mobilità semantica (basta 1 sinonimo/parafrasi per gruppo!)
      q1_groups: [
        { label: "Ritardo d'innesco del riflesso faringeo", terms: ["ritardo", "innesco", "riflesso faringeo", "latenza", "partenza tardiva"] },
        { label: "Deficit contenimento orale posteriore / caduta pre-deglutitoria", terms: ["spillage", "pre-deglutitori", "caduta prematura", "contenimento", "sigillo", "glossopalatale", "scivolamento"] },
        { label: "Coinvolgimento IX / X (sensitivo) o XII (motorio linguale)", terms: ["ix", "glossofaringeo", "ipoglosso", "xii", "vago", "laringeo superiore", "afferenza"] }
      ],
      q2_groups: [
        { label: "Penetrazione sovraglottica (PAS 3)", terms: ["pas 3", "penetrazione", "vestibolo", "sopra le corde", "sovraglottic"] },
        { label: "Selettività per i liquidi sottili vs sicurezza coi semisolidi", terms: ["liquidi", "iddsi 0", "semisolid", "iddsi 4", "reologi", "velocità"] }
      ],
      q3_groups: [
        { label: "Postura a capo flesso anteriore (Chin-Tuck)", terms: ["chin-tuck", "chin tuck", "capo flesso", "flessione anteriore", "mento", "abbassare il capo"] },
        { label: "Modifica reologica / Addensamento liquidi", terms: ["addensat", "iddsi", "viscosità", "sciroppo", "crema", "gelificat", "rallentare"] }
      ],
      q4_groups: [
        { label: "Stimolazione sensoriale (termico-tattile / gustativa / bolli freddi o gasati)", terms: ["termico", "tattile", "freddo", "acido", "carbonat", "frizzante", "pilastri", "sensorial", "ipogloss"] }
      ],
      q5_groups: [
        { label: "Protocollo acqua libera / Igiene orale / Controllo FEES", terms: ["igiene orale", "free water", "frazier", "lontano dai pasti", "fees", "pas 1", "svezzamento"] }
      ],
      trapExplanation: "Caso di piena pertinenza riabilitativa logopedica: non vi sono blocchi meccanici né urgenze chirurgiche.",
      tutorSolution: {
        q1: "Disfagia neurogena orofaringea da **deficit del sigillo glossopalatale (XII n.c.) e ritardo di innesco del riflesso faringeo (afferenza IX n.c. glossofaringeo / X n.c.)**. Il liquido sottile, avendo bassa viscosità ed elevata velocità di scorrimento per gravità, cade in ipofaringe (*spillage pre-deglutitorio*) mentre il vestibolo laringeo è ancora aperto.",
        q2: "FEES e VFS concordano nel mostrare **penetrazione pre-deglutitoria sovraglottica (PAS 3)** con i soli liquidi sottili (IDDSI 0), mentre coi semisolidi (IDDSI 4) il transito più lento consente un innesco efficace (PAS 1). La HRM conferma che la pompa faringea e l'UES sono normali.",
        q3: "Pertinenza logopedica diretta: **postura a capo flesso anteriore (Chin-Tuck)** (che amplia le vallecole, avvicina la base lingua all'epiglottide e restringe l'adito laringeo) associata a **liquidi addensati (es. IDDSI 2-3)**.",
        q4: "**Compenso immediato**: Chin-tuck + addensante. **Riabilitazione attiva**: stimolazioni sensori-motorie (termico-tattili sui pilastri palatini anteriori, boli freddi/acidi/carbonati per reclutare i recettori TRPM8/TRPA1 del IX-X) ed esercizi di elevazione del dorso linguale posteriore (/k/, /g/).",
        q5: "Per la reintroduzione dei liquidi sottili: verifica di un'eccellente **igiene del cavo orale**, applicazione eventuale del **Free Water Protocol (Frazier)** (acqua naturale solo lontano dai pasti dopo accurata detersione orale) e rivalutazione strumentale FEES a 2-4 settimane."
      }
    }
  },

  {
    id: "DEG-02",
    subject: "Deglutologia",
    topic: "Ictus bulbare dorso-laterale e disfunzione faringo-sfinterica",
    difficulty: "Intermedio",
    defaultQuestionCount: 4,
    isTrap: false,
    examTags: ["Manometria-HRM", "FEES", "VFS", "sEMG"],
    defaultExamTag: "Manometria-HRM",
    title: "Disfagia Acuta Severa e Disfonia Soffiata in Esiti di Ictus Bulbare Dorso-Laterale Sinistro",
    patient: {
      name: "G.B.",
      age: 59,
      sex: "M",
      history: "Infarto bulbare dorso-laterale sinistro (territorio PICA) occorso 10 giorni fa. Portatore di SNG.",
      symptoms: "Afagia per solidi e liquidi con rigurgito naso-faringeo immediato, scialorrea, disfonia soffiata."
    },
    anamnesi: [
      "Esordio acuto con vertigini, atassia omolaterale sinistra, sindrome di Horner sinistra e disfagia severa.",
      "Il paziente riferisce che qualsiasi tentativo di deglutire la saliva o minime quantità di bolo provoca senso di arresto in gola e tosse."
    ],
    bedside: [
      "Esame dei nervi cranici: paralisi dell'emivelo palatino sinistro (segno della tendina con trazione dell'ugola verso destra in fonazione). Riflesso faringeo assente a sinistra.",
      "Qualità vocale: disfonia severa, voce soffiata e diplofonica, TMF 4 secondi, tosse volontaria ipovalida/bovina.",
      "Palpazione laringea: escursione antero-superiore del complesso io-laringeo severamente ridotta."
    ],
    instrumentalReports: {
      "Manometria-HRM": {
        title: "Manometria Faringo-Esofagea ad Alta Risoluzione (HRM)",
        reportText: "Marcata ipocontrattilità dei costrittori faringei (picco ipofaringeo 45 mmHg vs v.n. >100 mmHg) e **assenza di rilasciamento dello sfintere esofageo superiore (m. cricofaringeo)** con pressione residua integrata (UES IRP) di 31 mmHg (v.n. <12 mmHg) e sbarra ipertonica continua.",
        vizData: { uesStatus: "hypertonic", velopharynxMmHg: 92, tongueBaseMmHg: 110, hypopharynxMmHg: 45, uesIirpMmHg: 31 }
      },
      "FEES": {
        title: "FEES (Valutazione Endoscopica)",
        reportText: "Paralisi dell'emicorda vocale sinistra in posizione paramediana/intermedia. Ristagno salivare imponente nel seno piriforme sinistro (Yale 5/5). Con 2 ml di semisolido: ristagno massivo nei seni piriformi (prevalente a SX) con tracimazione post-deglutitoria nell'adito laringeo e aspirazione (PAS 7).",
        vizData: { pasScore: 7, yaleValleculae: 3, yalePyriform: 5, findingSummary: "Paralisi cordale SX • Ristagno seno piriforme SX (Yale 5) • PAS 7" }
      },
      "VFS": {
        title: "VFS (Videofluoroscopia)",
        reportText: "Mancata apertura dello sfintere esofageo superiore (barra cricofaringea posteriore prominente) e ridotta trazione antero-superiore dell'ioide; aspirazione post-deglutitoria per traboccamento dai seni piriformi.",
        vizData: { pasScore: 7, yaleValleculae: 3, yalePyriform: 5, findingSummary: "VFS: Barra cricofaringea + aspirazione post-deglutitoria" }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Neuroanatomia Bulbare e Biomeccanica UES",
        prompt: "Deduci il centro bulbare e i nervi cranici lesi e spiega perché si verifica il blocco dell'apertura dello sfintere esofageo superiore (UES)."
      },
      {
        num: 2,
        badge: "Domanda 2 • Interpretazione Integrata HRM + FEES/VFS",
        prompt: "Interpreta i dati manometrici (HRM) ed endoscopici/radiologici spiegando il meccanismo temporale dell'aspirazione."
      },
      {
        num: 3,
        badge: "Domanda 3 • Triage Nutrizionale e Postura di Compenso",
        prompt: "Quale decisione prendi sulla via di nutrizione attuale e quale postura del capo imposti durante i tentativi riabilitativi (specificando il lato e il perché)?"
      },
      {
        num: 4,
        badge: "Domanda 4 • Manovre Deglutitorie ed Esercizi Riabilitativi Specifici",
        prompt: "Proponi le manovre e gli esercizi specifici per favorire l'apertura dello sfintere esofageo superiore e la trazione io-laringea (puoi indicarli per nome o descriverne la biomeccanica)."
      },
      {
        num: 5,
        badge: "Domanda 5 • Opzioni Medico-Chirurgiche in caso di Refrattarietà (Extra Avanzato)",
        prompt: "Se dopo 6-8 settimane di riabilitazione intensiva permanesse l'ipertono cricofaringeo serrato alla HRM, quali opzioni terapeutiche mediche/chirurgiche potresti discutere in équipe?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Nucleo Ambiguo / Nervi IX e X (Vago)", terms: ["nucleo ambiguo", "vago", "x", "ix", "plesso faringeo", "bulbare"] },
        { label: "Muscolo Cricofaringeo / UES e trazione sopraioidea", terms: ["cricofaringeo", "ues", "sfintere esofageo superiore", "io-laringe", "sopraioide", "trazione"] }
      ],
      q2_groups: [
        { label: "Mancato rilasciamento UES (IRP 31 mmHg) e ipocinesia faringea", terms: ["irp", "rilasciamento", "ipertono", "31", "45 mmhg", "sbarra", "barra"] },
        { label: "Ristagno seno piriforme e Aspirazione Post-Deglutitoria (PAS 7)", terms: ["piriform", "pas 7", "post-deglutitori", "tracimazione", "traboccamento", "aspirazione"] }
      ],
      q3_groups: [
        { label: "Mantenimento SNG / Nulla per os libero", terms: ["sng", "enterale", "sondino", "nulla per os", "npo", "sospendere"] },
        { label: "Rotazione del capo verso il lato leso (Sinistra)", terms: ["rotazione", "ruotare", "lato leso", "sinistr", "chiudere il seno", "escludere il seno"] }
      ],
      q4_groups: [
        { label: "Manovra di Mendelsohn (prolungamento elevazione laringea)", terms: ["mendelsohn", "mantenere sollevata la laringe", "prolungare l'elevazione", "tenere alta la laringe"] },
        { label: "Esercizio di Shaker / CTAR (rinforzo sopraioidei)", terms: ["shaker", "sollevare la testa", "supino", "guardare le dita dei piedi", "sopraioide", "ctar", "chin tuck against resistance"] }
      ],
      q5_groups: [
        { label: "Tossina botulinica / Dilatazione / Miotomia cricofaringea", terms: ["botulin", "botox", "miotomia", "dilatazione", "palloncino"] }
      ],
      trapExplanation: "Caso di piena pertinenza riabilitativa logopedica (mantenendo il SNG per la nutrizione finché persiste PAS 7).",
      tutorSolution: {
        q1: "Lesione del **Nucleo Ambiguo sinistro (IX e X n.c.)** e del CPG bulbare. L'apertura dell'UES richiede: 1) l'inibizione centrale del tono vagale sul **muscolo cricofaringeo**; 2) la trazione meccanica antero-superiore dei muscoli sopraioidei; 3) la spinta idrodinamica del bolo dai costrittori faringei. Nella sdr. di Wallenberg tutti e tre i meccanismi sono compromessi.",
        q2: "L'HRM mostra **assenza di rilasciamento dell'UES (IRP 31 mmHg)** e ipocontrattilità ipofaringea (45 mmHg). Alla FEES/VFS il bolo si arresta nel seno piriforme sinistro (Yale 5) e, alla riapertura glottica a fine atto, tracima in trachea (**aspirazione post-deglutitoria, PAS 7**).",
        q3: "1) **Mantenere nutrizione enterale tramite SNG** (alimentazione orale libera controindicata con PAS 7); 2) Nei training con minimi boli o ghiaccio tritato: **rotazione del capo verso il lato leso (sinistra)**, che schiaccia il seno piriforme paretico SX, convoglia il bolo nell'emifaringe destra sana e riduce la pressione di chiusura dell'UES.",
        q4: "1) **Manovra di Mendelsohn** (trattenere volontariamente la laringe in massima elevazione per 2-3 secondi durante la deglutizione); 2) **Esercizio di Shaker** (o in alternativa **CTAR - Chin Tuck Against Resistance**) per ipertrofizzare i muscoli sopraioidei (genioioideo, miloioideo, ventre anteriore digastrico, tiroioideo) che trazionano in avanti il cricoide aprendo meccanicamente l'UES.",
        q5: "In caso di mancata risposta al training intensivo: infiltrazione di **tossina botulinica (Botox)** nel muscolo cricofaringeo, **dilatazione pneumatica endoscopica** con palloncino, o **miotomia chirurgica/endoscopica del cricofaringeo**."
      }
    }
  },

  {
    id: "DEG-03",
    subject: "Deglutologia",
    topic: "Disfagia progressiva solidi-liquidi e calo ponderale",
    difficulty: "Avanzato",
    defaultQuestionCount: 5,
    isTrap: true,
    examTags: ["Manometria-HRM", "VFS", "FEES", "pH-metria"],
    defaultExamTag: "Manometria-HRM",
    title: "Disfagia Progressiva con Rigurgito Notturno Non Acido e Calo Ponderale",
    patient: {
      name: "A.F.",
      age: 66,
      sex: "F",
      history: "Da 6 mesi disfagia progressiva (inizialmente per i solidi, ora anche per i liquidi), calo ponderale di 9 kg.",
      symptoms: "Sensazione di arresto retrosternale del cibo, rigurgito notturno sul cuscino di alimenti indigeriti assunti ore prima, alitosi."
    },
    anamnesi: [
      "Inviata in ambulatorio logopedico dal MMG con generica richiesta di 'rieducazione della disfagia'.",
      "Anamnesi neurologica negativa. Riferisce dolore toracico occasionale post-prandiale e rigurgito passivo in clinostatismo."
    ],
    bedside: [
      "Esame dei nervi cranici V, VII, IX, X, XII completamente nella norma per motilità, trofismo e sensibilità.",
      "Prassie bucco-linguo-facciali integre, voce eufonica (TMF 18 s), tosse volontaria forte.",
      "Alla somministrazione di acqua e semisolido al bedside: fase orale e innesco faringeo normali, buona elevazione io-laringea, assenza di tosse o voce gorgogliante; dopo 30 secondi la paziente riferisce senso di peso retrosternale."
    ],
    instrumentalReports: {
      "Manometria-HRM": {
        title: "Manometria Faringo-Esofagea ed Esofagea HRM",
        reportText: "Fase faringea e apertura dello sfintere esofageo superiore (UES) nella norma (UES IRP 8 mmHg). A livello del corpo esofageo si documenta **totale assenza di peristalsi primaria (100% deglutizioni fallite con pressurizzazione panesofagea)** e **mancato rilasciamento dello Sfintere Esofageo Inferiore (LES IRP 29 mmHg)**.",
        normativeReference: "UES IRP < 12 mmHg; LES IRP < 15 mmHg; Peristalsi esofagea primaria conservata",
        vizData: { uesStatus: "achalasia_les", velopharynxMmHg: 145, tongueBaseMmHg: 130, hypopharynxMmHg: 115, uesIirpMmHg: 8 }
      },
      "VFS": {
        title: "Studio Radiologico con Pasto Baritato (VFS + Esofagogramma)",
        reportText: "Fase orofaringea integra (PAS 1, assenza di ristagni in vallecole o seni piriformi). Allo studio del transito esofageo: dilatazione del lume esofageo con livello idroaereo e stenosi distale regolare a **'becco d'uccello' (bird's beak)** a livello cardiale.",
        vizData: { pasScore: 1, yaleValleculae: 1, yalePyriform: 1, findingSummary: "Orofaringe integra (PAS 1) • Esofago dilatato a 'becco d'uccello'" }
      },
      "FEES": {
        title: "FEES (Valutazione Endoscopica Orofaringea)",
        reportText: "Motilità faringo-laringea conservata. Assenza di penetrazione/aspirazione durante l'atto deglutitorio (PAS 1); si osserva tuttavia risalita retrograda tardiva di materiale schiumoso dall'esofago cervicale.",
        vizData: { pasScore: 1, yaleValleculae: 1, yalePyriform: 1, findingSummary: "Orofaringe normale • Reflusso retrogrado esofago-faringeo" }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Fisiopatologia e Sede Anatomica",
        prompt: "Deduci la sede anatomica e il meccanismo fisiopatologico esatto del disturbo: perché i nervi cranici al bedside risultano completamente normali?"
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Strumentale (HRM ed Esofagogramma)",
        prompt: "Interpreta i reperti della Manometria HRM e dello studio baritato che permettono di localizzare il blocco."
      },
      {
        num: 3,
        badge: "Domanda 3 • Triage Clinico e Limiti di Competenza",
        prompt: "Valuta se il caso è di pertinenza riabilitativa logopedica o se rappresenta un Esclusiva Pertinenza Medica / Chirurgica, motivando eticamente e clinicamente la tua scelta."
      },
      {
        num: 4,
        badge: "Domanda 4 • Invio Specialistico e Diagnosi Differenziale Oncologica",
        prompt: "A quale specialista invii la paziente e quale esame endoscopico è prioritario visto il calo ponderale di 9 kg in 6 mesi (esclusione di pseudoacalasia)?"
      },
      {
        num: 5,
        badge: "Domanda 5 • Ruolo di Counseling / Igiene Posturale in Attesa della Chirurgia",
        prompt: "Perché le manovre faringee logopediche (Mendelsohn, Shaker, Chin-tuck) sono inutili qui, e quali sole norme igienico-posturali prudenziali puoi ricordare per ridurre il rischio di ab ingestis notturno da rigurgito mentre attende il medico?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Disfagia Esofagea / Acalasia (LES + Corpo esofageo)", terms: ["esofage", "les", "sfintere esofageo inferiore", "acalasia", "cardias", "cardiale"] },
        { label: "Plesso mioenterico di Auerbach / Muscolatura liscia (non nervi cranici)", terms: ["auerbach", "mioenterico", "neuroni inibitori", "peristalsi", "muscolatura liscia", "orofaringe integra"] }
      ],
      q2_groups: [
        { label: " Segno del 'becco d'uccello' e aperistalsi con pressurizzazione", terms: ["becco d'uccello", "bird", "aperistalsi", "pressurizzazione", "irp 29", "ues normale"] }
      ],
      q3_groups: [
        { label: "Riconoscimento esclusiva pertinenza medica/chirurgica", terms: ["non pertinenza", "non è di pertinenza", "medico", "gastroenterolog", "chirurg", "trabocchetto", "controindicat", "inutile"] }
      ],
      q4_groups: [
        { label: "Invio Gastroenterologo/Chirurgo + EGDS (escludere neoplasia/pseudoacalasia)", terms: ["egds", "gastroscopia", "endoscopia digestiva", "neoplasia", "tumore", "pseudoacalasia", "heller", "poem", "dilatazione"] }
      ],
      q5_groups: [
        { label: "Inefficacia manovre faringee sulla muscolatura liscia + decubito semiseduto notturno", terms: ["muscolatura liscia", "non agiscono sul les", "testiera", "semisedut", "30-45", "non coricarsi", "cena"] }
      ],
      trapExplanation: "PRIORITÀ MEDICO-CHIRURGICA / INVIO SPECIALISTICO: Si tratta di una Disfagia Esofagea (Acalasia / DD con pseudoacalasia neoplastica) con fase orofaringea integra. Impostare esercizi faringei logopedici è un errore clinico e deontologico grave.",
      tutorSolution: {
        q1: "Si tratta di una **Disfagia Esofagea Motoria (Acalasia Esofagea)**, NON orofaringea. Il danno risiede nella degenerazione dei neuroni inibitori nitrergici del **plesso mioenterico di Auerbach** dell'esofago distale e dello **Sfintere Esofageo Inferiore (LES)** (muscolatura liscia autonomica), motivo per cui i nervi cranici V, VII, IX, X, XII al bedside sono perfettamente integri.",
        q2: "L'HRM dimostra fase faringea e UES normali (IRP 8 mmHg), ma **aperistalsi con pressurizzazione panesofagea (Acalasia Tipo II)** e mancato rilasciamento del LES (IRP 29 mmHg). L'esofagogramma mostra dilatazione esofagea e stenosi cardiale a **'becco d'uccello'**.",
        q3: "**QUADRO DI ESCLUSIVA PERTINENZA MEDICA/CHIRURGICA**: Prendere in carico questa paziente per riabilitazione logopedica sarebbe un grave abuso clinico che ritarda la diagnosi e il trattamento risolutivo.",
        q4: "Invio urgente al **Gastroenterologo / Chirurgo esofageo** per esecuzione prioritaria di **EGDS (Esofagogastroduodenoscopia)** per escludere una *pseudoacalasia secondaria a carcinoma cardiale/esofageo* (visto il rapido calo ponderale di 9 kg) e successivo trattamento (POEM, Miotomia di Heller o dilatazione pneumatica).",
        q5: "Le manovre logopediche (Mendelsohn, Shaker, Masako) agiscono sulla muscolatura striata faringo-laringea e sull'UES, quindi non hanno alcun effetto sul LES. In attesa della visita medica, si raccomanda solo di **evitare pasti nelle 3 ore prima del sonno e dormire con testiera sollevata a 30-45°** per prevenire la polmonite ab ingestis da rigurgito notturno."
      }
    }
  },

  {
    id: "AUD-01",
    subject: "Audiologia",
    topic: "Otosclerosi e ipoacusia trasmissiva",
    difficulty: "Base",
    defaultQuestionCount: 3,
    isTrap: false,
    examTags: ["Audiometria", "Impedenzometria"],
    defaultExamTag: "Audiometria",
    title: "Ipoacusia Progressiva con Paracusis Willisii e Timpanogramma Tipo As",
    patient: {
      name: "C.L.",
      age: 34,
      sex: "F",
      history: "Familiarità materna per sordità giovanile; peggioramento uditivo dopo la seconda gravidanza.",
      symptoms: "Ipoacusia bilaterale prevalente a destra, acufene a bassa frequenza; riferisce di sentire paradossalmente meglio la voce conversazionale negli ambienti rumorosi."
    },
    anamnesi: [
      "Nessun episodio di otite o otorrea in anamnesi. Non vertigini.",
      "La paziente nota difficoltà a udire voci sussurrate in ambienti silenziosi, ma comprende bene quando viaggia in treno o in luoghi affollati (Paracusis Willisii)."
    ],
    bedside: [
      "Otoscopia: membrane timpaniche integre, perlacee, triangolo luminoso normorappresentato bilateralmente.",
      "Prove con diapason (512 Hz): Rinne NEGATIVO a destra (CO > CA), Weber lateralizzato a DESTRA (orecchio peggiore)."
    ],
    instrumentalReports: {
      "Audiometria": {
        title: "Audiometria Tonale Liminare e Vocale",
        reportText: "A destra: ipoacusia trasmissiva pura con soglia aerea a 50-55 dB HL (prevalente sulle frequenze gravi-medie) e via ossea conservata (10-15 dB HL), con **tacca di Carhart a 2000 Hz** (25 dB HL). Gap aereo-osseo (ABG) di 40 dB. Audiometria vocale: curva spostata a destra per soglia ma raggiunge il **100% di intelligibilità** a 75 dB.",
        vizData: { odAir: [55, 55, 50, 45, 40, 40], osAir: [25, 25, 20, 20, 15, 15], odBone: [10, 10, 15, 25, 15], speechMode: "conductive", tympType: "As (Compliance ridotta)", reflexes: "Assenti bilateralmente" }
      },
      "Impedenzometria": {
        title: "Impedenzometria (Timpanometria + Riflessologia Stapediale)",
        reportText: "Timpanogramma di **Tipo As** a destra (picco centrato a 0 daPa ma compliance/cedevolezza marcatamente ridotta a 0.22 ml per rigidità della catena ossiculare). Riflessi stapediali omo- e controlaterali **assenti**.",
        vizData: {
          odAir: [55, 55, 50, 45, 40, 40],
          osAir: [25, 25, 20, 20, 15, 15],
          odBone: [10, 10, 15, 25, 15],
          speechMode: "conductive",
          tympType: "As (Rigidità catena)",
          reflexes: "Assenti (anchilosi stapediale)",
          stapedialReflexes: {
            rightEar: { ipsi: "Assenti", contra: "Assenti" },
            leftEar: { ipsi: "Assenti", contra: "Assenti" }
          }
        }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Fisiopatologia e Meccanica Ossiculare",
        prompt: "Deduci l'ipotesi clinica e spiega quale struttura anatomica dell'orecchio medio è coinvolta e perché si verifica la Paracusis Willisii."
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Audiometrica e Impedenzometrica",
        prompt: "Interpreta il tracciato audiometrico (incluso il segno a 2000 Hz sulla via ossea), la vocale e il timpanogramma."
      },
      {
        num: 3,
        badge: "Domanda 3 • Indicazione Terapeutica e Ruolo Professionale",
        prompt: "Qual è l'indicazione terapeutica risolutiva e perché in questo quadro non serve un training percettivo logopedico?"
      },
      {
        num: 4,
        badge: "Domanda 4 • Diagnosi Differenziale Impedenzometrica (Extra Intermedio)",
        prompt: "Come distingueresti all'impedenzometria e all'otoscopia questa patologia da un'otite media effusiva (Tipo B) o da una disgiunzione ossiculare (Tipo Ad)?"
      },
      {
        num: 5,
        badge: "Domanda 5 • Evoluzione Cocleare Tardiva (Extra Avanzato)",
        prompt: "Cosa si intende per 'otosclerosi cocleare / mista' in fase avanzata e come cambierebbero la via ossea e l'audiometria vocale?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Otosclerosi con fissità/anchilosi della staffa nella finestra ovale", terms: ["otosclerosi", "staffa", "platina", "finestra ovale", "anchilosi", "fissazione", "rigidità"] },
        { label: "Ipoacusia trasmissiva / Paracusis Willisii", terms: ["trasmissiv", "rumore", "willisii", "alzano la voce", "mascheramento"] }
      ],
      q2_groups: [
        { label: "Gap aereo-osseo (ABG) + Tacca di Carhart a 2000 Hz", terms: ["gap", "abg", "aereo-osseo", "carhart", "2000"] },
        { label: "Timpanogramma As + Riflessi assenti + Vocale 100%", terms: ["tipo as", "compliance", "cedevolezza", "riflessi assenti", "100%"] }
      ],
      q3_groups: [
        { label: "Chirurgia ORL (Stapedotomia/Stapedoplastica) o Protesizzazione; coclea integra", terms: ["stapedotomia", "stapedectomia", "stapedoplastica", "chirurg", "protes", "coclea integra", "discriminazione conservata"] }
      ],
      q4_groups: [
        { label: "DD con Tipo B (versamento) e Tipo Ad (ipermobilità/disgiunzione)", terms: ["tipo b", "piatto", "versamento", "tipo ad", "disgiunzione", "alta compliance"] }
      ],
      q5_groups: [
        { label: "Coinvolgimento capsula labirintica / Ipoacusia mista", terms: ["mista", "cocleare", "enzimi", "caduta via ossea", "neurosensoriale"] }
      ],
      trapExplanation: "Caso ad indirizzo chirurgico ORL / audioprotesico con funzione cocleare e discriminativa intatta (100%).",
      tutorSolution: {
        q1: "**Otosclerosi stapedio-ovale**: distrofia ossea della capsula otica che blocca la **platina della staffa nella finestra ovale** (ipoacusia trasmissiva). Nella *Paracusis Willisii* la paziente sente meglio nel rumore perché il rumore ambientale a bassa frequenza è filtrato dal suo deficit trasmissivo mentre gli interlocutori, per effetto Lombard, alzano il volume della voce superando la sua soglia.",
        q2: "Ampio **gap aereo-osseo (40 dB)** con **Tacca di Carhart a 2000 Hz** (artefatto meccanico sulla via ossea che scompare dopo chirurgia). Timpanogramma **Tipo As** (ridotta compliance per rigidità ossiculare), riflessi stapediali assenti e **100% di intelligibilità vocale** semplicemente aumentando l'intensità.",
        q3: "Trattamento d'elezione: invio all'ORL per **stapedotomia / stapedoplastica** (o in alternativa protesizzazione acustica). Non serve riabilitazione percettiva logopedica poiché la coclea e il nervo acustico discriminano il 100% dei fonemi non appena il suono raggiunge un'intensità sufficiente.",
        q4: "Nell'otite effusiva il timpanogramma è piatto (**Tipo B**) con quadro otoscopico di versamento endotimpanico; nella disgiunzione della catena ossiculare la cedevolezza è altissima (**Tipo Ad**, picco aperto fuori scala).",
        q5: "Se i focolai otosclerotici invadono l'endostio cocleare rilasciano enzimi citotossici nell'endolinfa, trasformando l'ipoacusia da trasmissiva pura a **mista o neurosensoriale**, con comparsa di deficit sulla via ossea e riduzione del plateau vocale."
      }
    }
  },

  {
    id: "AUD-02",
    subject: "Audiologia",
    topic: "Ipoacusia neurosensoriale cocleare e training uditivo post-protesico",
    difficulty: "Intermedio",
    defaultQuestionCount: 4,
    isTrap: false,
    examTags: ["Audiometria", "Impedenzometria"],
    defaultExamTag: "Audiometria",
    title: "Ipoacusia Neurosensoriale Cocleare Bilaterale con Recruitment e Difficoltà nel Rumore",
    patient: {
      name: "P.V.",
      age: 68,
      sex: "M",
      history: "Esposizione professionale pregressa a rumore industriale + presbiacusia; neo-protesizzato da 3 settimane.",
      symptoms: "Sente i suoni ma non capisce le parole ('sento che parlano ma confondo le consonanti'), fastidio per i suoni forti."
    },
    anamnesi: [
      "Paziente munito di apparecchi acustici retroauricolari bilaterali Open-Fitting da 20 giorni.",
      "Lamenta scarsa resa comunicativa nelle conversazioni di gruppo e al ristorante; riferisce che se l'interlocutore alza la voce 'il suono rimbomba e dà fastidio' (iperacusia/recruitment)."
    ],
    bedside: [
      "Otoscopia: condotti uditivi esterni liberi, MT nella norma.",
      "Prove con diapason: Rinne POSITIVO bilateralmente (CA > CO accorciata), Weber indifferente/centrale.",
      "Valutazione percettiva logopedica: confusione sistematica tra consonanti occlusive/fricative sorde ad alta frequenza (/f/ vs /s/, /p/ vs /t/ vs /k/) in lista aperta senza lettura labiale."
    ],
    instrumentalReports: {
      "Audiometria": {
        title: "Audiometria Tonale e Vocale",
        reportText: "Ipoacusia neurosensoriale bilaterale simmetrica in discesa sulle frequenze medio-acute (250-500 Hz: 20 dB; 1000 Hz: 35 dB; 2000 Hz: 55 dB; 4000-8000 Hz: 70-75 dB HL), senza gap aereo-osseo. Alla vocale: soglia di detezione a 35 dB, **intelligibilità massima dell'80% a 70 dB** con lieve flessione per distorsione cocleare a 90 dB (senza vero roll-over >20%).",
        vizData: { odAir: [20, 25, 35, 55, 70, 75], osAir: [20, 25, 40, 55, 70, 80], odBone: [20, 25, 35, 55, 70], speechMode: "recruitment", tympType: "A bilaterale", reflexes: "Presenti a 80 dB (Test di Metz +)" }
      },
      "Impedenzometria": {
        title: "Impedenzometria e Test di Metz",
        reportText: "Timpanogramma di **Tipo A** bilaterale. Riflessi stapediali evocabili a 80 dB HL sulle frequenze 2000-4000 Hz dove la soglia tonale è 55-70 dB HL (**Test di Metz positivo**: differenziale tra soglia tonale e soglia del riflesso < 60 dB, indice di **Recruitment cocleare**).",
        vizData: {
          odAir: [20, 25, 35, 55, 70, 75],
          osAir: [20, 25, 40, 55, 70, 80],
          odBone: [20, 25, 35, 55, 70],
          speechMode: "recruitment",
          tympType: "A bilaterale",
          reflexes: "Metz Positivo (Recruitment)",
          stapedialReflexes: {
            rightEar: {
              ipsi: { "2000": 80, "4000": 80 },
              contra: { "2000": 85, "4000": 85 }
            },
            leftEar: {
              ipsi: { "2000": 80, "4000": 80 },
              contra: { "2000": 85, "4000": 85 }
            },
            notes: "Test di Metz positivo (differenziale soglia tonale / riflesso < 60 dB su 2000–4000 Hz)"
          }
        }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Fisiopatologia Cocleare e Spettro Acustico",
        prompt: "Quali cellule dell'Organo del Corti sono danneggiate, come si spiega il fenomeno del Recruitment e perché vengono confuse proprio le consonanti /f, s, p, t, k/?"
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Audiologica e Test di Metz",
        prompt: "Interpreta il tracciato tonale/vocale e spiega il significato del Test di Metz positivo ai riflessi stapediali."
      },
      {
        num: 3,
        badge: "Domanda 3 • Sinergia col Tecnico Audioprotesista",
        prompt: "Quale indicazione invii all'audioprotesista riguardo al fastidio per i suoni intensi e alla resa sulle alte frequenze?"
      },
      {
        num: 4,
        badge: "Domanda 4 • Piano di Training Uditivo Percettivo Logopedico",
        prompt: "Struttura il programma riabilitativo percettivo (dalla discriminazione fonemica all'ascolto nel rumore e alle strategie comunicative)."
      },
      {
        num: 5,
        badge: "Domanda 5 • Valutazione di Efficacia in Campo Libero (Extra Avanzato)",
        prompt: "Quali test in campo libero (con e senza protesi, in quiete e con rumore competitivo / Matrix Test) userai per oggettivare il miglioramento?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Danno Cellule Ciliate Esterne (CCE) giro basale cocleare", terms: ["ciliate esterne", "cce", "coclea", "corti", "giro basale", "selettività frequenziale"] },
        { label: "Recruitment (riduzione campo dinamico) e consonanti sorde acute", terms: ["recruitment", "campo dinamico", "soglia del fastidio", "alte frequenze", "acut", "fricative", "occlusive"] }
      ],
      q2_groups: [
        { label: "Ipoacusia neurosensoriale in discesa + Test di Metz positivo (<60 dB)", terms: ["neurosensoriale", "metz", "60 db", "riflesso", "endococleare", "cocleare"] }
      ],
      q3_groups: [
        { label: "Regolazione compressione dinamica (WDRC / MPO) con l'audioprotesista", terms: ["audioprotes", "compressione", "wdrc", "mpo", "uscita massima", "regolazione", "abbassare i suoni forti"] }
      ],
      q4_groups: [
        { label: "Training percettivo (coppie minime, lista aperta, rumore competitivo SNR)", terms: ["training", "percettiv", "coppie minime", "discriminazione", "rumore", "snr", "rapporto segnale", "cloze", "lettura labiale"] }
      ],
      q5_groups: [
        { label: "Audiometria vocale in campo libero / Matrix Sentence Test", terms: ["campo libero", "matrix", "guadagno protesico", "srt", "competitivo"] }
      ],
      trapExplanation: "Caso di piena pertinenza riabilitativa logopedica in co-gestione con l'audioprotesista.",
      tutorSolution: {
        q1: "Perdita delle **Cellule Ciliate Esterne (CCE) del giro basale della coclea**: viene meno l'amplificatore cocleare per i suoni deboli e si allargano i filtri uditivi (perdita di selettività frequenziale), mentre per i suoni intensi le Cellule Ciliate Interne rispondono bruscamente (**Recruitment**, restringimento del campo dinamico). Le consonanti sorde (/f, s, p, t, k/) hanno energia debole concentrata tra 2000 e 8000 Hz, dove il paziente ha il massimo deficit.",
        q2: "Ipoacusia neurosensoriale in discesa sugli acuti. Il **Test di Metz positivo** (riflesso stapediale evocato a < 60 dB sopra la soglia audiometrica) dimostra oggettivamente il **Recruitment** e conferma la natura **cocleare** (non retrococleare) della sordità.",
        q3: "Confronto con l'**Audioprotesista** per affinare il fitting: taratura della **compressione dinamica multicanale (WDRC)** e limitazione dell'uscita massima (MPO) sui canali acuti, eventuale attivazione di microfoni direzionali/riduttori del rumore.",
        q4: "**Training percettivo logopedico**: 1) Discriminazione e identificazione di **coppie minime** consonantiche ad alta frequenza per luogo e modo; 2) Esercizi di **tracking del discorso e cloze contestuale**; 3) **Training di ascolto nel rumore (cocktail party / SNR progressivamente più sfidante)**; 4) Integrazione con lettura labiale e igiene comunicativa familiare.",
        q5: "Verifica tramite **Audiometria Vocale in Campo Libero** con competizione sonora (es. *Italian Matrix Sentence Test* per calcolare la SRT50 in dB SNR) e questionari di autovalutazione (APHAB / COSI)."
      }
    }
  },

  {
    id: "AUD-03",
    subject: "Audiologia",
    topic: "Ipoacusia retrococleare monolaterale e Roll-Over",
    difficulty: "Avanzato",
    defaultQuestionCount: 5,
    isTrap: true,
    examTags: ["Audiometria", "Impedenzometria", "ABR"],
    defaultExamTag: "Audiometria",
    title: "Ipoacusia Neurosensoriale Monolaterale Destra con Acufene e Marcato Fenomeno di Roll-Over",
    patient: {
      name: "E.S.",
      age: 47,
      sex: "F",
      history: "Ipoacusia destra progressiva da 8 mesi, acufene monolaterale destro continuo e lieve instabilità alla marcia.",
      symptoms: "Difficoltà di localizzazione spaziale dei suoni e incapacità di comprendere al telefono con l'orecchio destro, specie se il volume è alto."
    },
    anamnesi: [
      "La paziente si presenta privatamente chiedendo un ciclo di allenamento acustico/percettivo perché non riesce più a usare l'auricolare sull'orecchio destro.",
      "Non ha ancora effettuato approfondimenti neuroradiologici."
    ],
    bedside: [
      "Otoscopia negativa bilateralmente.",
      "Weber a 512 Hz nettamente lateralizzato a SINISTRA (orecchio sano); Rinne positivo bilateralmente.",
      "Esame dei nervi cranici: lieve ipoestesia del riflesso corneale destro (ramo oftalmico del V n.c.); non deficit motori del VII n.c."
    ],
    instrumentalReports: {
      "Audiometria": {
        title: "Audiometria Tonale e Vocale",
        reportText: "Orecchio Sinistro normoacusico (15 dB HL). Orecchio Destro: ipoacusia neurosensoriale asimmetrica medio-grave (da 35 dB sui gravi a 75 dB sugli acuti). **Audiometria Vocale OD**: intelligibilità massima (PB max) del **60% a 65 dB HL**, con **crollo paradosso al 20% a 90 dB HL (Indice di Roll-Over severamente patologico)**.",
        vizData: { odAir: [35, 45, 55, 65, 75, 80], osAir: [10, 15, 15, 15, 20, 20], odBone: [35, 45, 55, 65, 75], speechMode: "rollover", tympType: "A bilaterale", reflexes: "Decay patologico OD (>50% in 5s)" }
      },
      "Impedenzometria": {
        title: "Impedenzometria e studio dell'Adattamento (Reflex Decay)",
        reportText: "Timpanogramma Tipo A bilaterale. A destra soglia del riflesso stapediale elevata (105 dB) con **Reflex Decay Test patologico** (esaurimento dell'ampiezza del riflesso > 50% entro 4 secondi a 500 e 1000 Hz per fatica neurale). All'ABR: **aumento della latenza assoluta dell'onda V e dell'intervallo interpicco I-V a destra (4.8 ms)**.",
        vizData: {
          odAir: [35, 45, 55, 65, 75, 80],
          osAir: [10, 15, 15, 15, 20, 20],
          odBone: [35, 45, 55, 65, 75],
          speechMode: "rollover",
          tympType: "A bilaterale",
          reflexes: "Reflex Decay + • ABR I-V aumentato",
          stapedialReflexes: {
            rightEar: {
              ipsi: { "500": 105, "1000": 105 },
              contra: { "500": 110, "1000": 110 },
              decay: "Patologico (>50% entro 4s a 500 e 1000 Hz)"
            },
            leftEar: {
              ipsi: { "500": 85, "1000": 85 },
              contra: { "500": 90, "1000": 90 }
            },
            notes: "OD: Reflex Decay Test patologico (>50% entro 4 secondi a 500 e 1000 Hz)"
          }
        }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Sede Anatomica e Fisiopatologia",
        prompt: "Deduci l'ipotesi clinica e la sede esatta della lesione: come spieghi l'associazione tra il disturbo uditivo destro e l'ipoestesia corneale destra?"
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Strumentale (Vocale, Decay, ABR)",
        prompt: "Interpreta il fenomeno del Roll-Over all'audiometria vocale, il Reflex Decay e l'allungamento dell'interpicco I-V all'ABR."
      },
      {
        num: 3,
        badge: "Domanda 3 • Triage e Limiti di Competenza",
        prompt: "Accetti la richiesta della paziente di iniziare subito un training percettivo logopedico? Motiva la tua decisione sul piano clinico e deontologico."
      },
      {
        num: 4,
        badge: "Domanda 4 • Iter Diagnostico Medico Gold Standard",
        prompt: "A quale specialista invii con urgenza la paziente e quale indagine neuroradiologica (specificando regione e contrasto) è indispensabile?"
      },
      {
        num: 5,
        badge: "Domanda 5 • Eventuale Presa in Carico Post-Chirurgica",
        prompt: "Qualora la paziente venisse sottoposta a exeresi neurochirurgica con sacrificio dell'VIII n.c. o stupor del VII n.c., quali ambiti riabilitativi logopedici diventeranno pertinenti in seguito?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Danno Retrococleare VIII n.c. (Sospetto Schwannoma/Neurinoma)", terms: ["retrococleare", "viii", "vestibolococleare", "schwannoma", "neurinoma", "acustico"] },
        { label: "Angolo Ponto-Cerebellare e compressione V n.c. (Trigemino)", terms: ["angolo ponto", "apc", "trigemino", "v nervo", "v n.c.", "corneale"] }
      ],
      q2_groups: [
        { label: "Roll-Over da desincronizzazione neurale + Reflex Decay + ABR I-V", terms: ["roll-over", "roll over", "desincronizzazione", "decay", "adattamento", "fatica", "interpicco i-v", "abr"] }
      ],
      q3_groups: [
        { label: "Riconoscimento esclusiva pertinenza medica: rifiuto training immediato e invio specialistico", terms: ["non pertinenza", "rifiut", "non iniziare", "medico", "trabocchetto", "urgente", "controindicat", "non prioritario"] }
      ],
      q4_groups: [
        { label: "Invio ORL/Neurochirurgo per RM encefalo/rocche petrose con Gadolinio (mdc)", terms: ["risonanza", "rm", "gadolinio", "contrasto", "mdc", "rocche petrose", "neurochirurg", "orl"] }
      ],
      q5_groups: [
        { label: "Riabilitazione paralisi VII n.c. / Gestione Single-Sided Deafness (CROS/BAHA)", terms: ["facciale", "vii", "cros", "baha", "impianto", "monolaterale", "ssd"] }
      ],
      trapExplanation: "PRIORITÀ MEDICO-CHIRURGICA / INVIO SPECIALISTICO: Quadro classico di sospetto Schwannoma Vestibolare (Neurinoma dell'VIII n.c.) nell'angolo ponto-cerebellare destro. Avviare training logopedico senza RM con mdc e valutazione ORL/Neurochirurgica è un grave errore deontologico.",
      tutorSolution: {
        q1: "Lesione **retrococleare dell'VIII nervo cranico destro** con espansione nell'**angolo ponto-cerebellare (APC)** e iniziale compressione del **V n.c. (Trigemino, branca oftalmica -> ipoestesia corneale)**, quadro patognomonico per **Schwannoma Vestibolare (Neurinoma dell'acustico)**.",
        q2: "1) **Roll-Over**: ad alte intensità sonore le fibre nervose compresse e demielinizzate vanno in blocco di conduzione e desincronizzazione, facendo crollare l'intelligibilità vocale dal 60% al 20%; 2) **Reflex Decay positivo**: esauribilità/fatica patologica del nervo; 3) **ABR**: ritardo di conduzione troncoencefalica tra l'onda I (nervo distale) e l'onda V (lemnisco laterale).",
        q3: "**ESCLUSIVA PERTINENZA MEDICA / NEUROCHIRURGICA IN FASE ACUTA**: È deontologicamente vietato iniziare un training uditivo su una sordità retrococleare non diagnosticata.",
        q4: "Invio urgente a **Specialista ORL / Audiologo / Neurochirurgo** per esecuzione di **RM encefalo con studio mirato dell'angolo ponto-cerebellare e dei condotti uditivi interni con mezzo di contrasto (Gadolinio)**.",
        q5: "Solo *dopo* il trattamento neurochirurgico/radiochirurgico il logopedista potrà intervenire per: 1) eventuale **riabilitazione della paralisi periferica del VII n.c. (facciale)**; 2) training di adattamento a sistemi **CROS / protesi a conduzione ossea (BAHA) / impianto cocleare** per la Single-Sided Deafness."
      }
    }
  },

  {
    id: "ORL-01",
    subject: "Otorinolaringoiatria",
    topic: "Disfonia fluttuante e fatica vocale in uso professionale della voce",
    difficulty: "Base",
    defaultQuestionCount: 3,
    isTrap: false,
    examTags: ["Stroboscopia", "Analisi Acustica della Voce", "EGG"],
    defaultExamTag: "Stroboscopia",
    title: "Disfonia Fluttuante, Astenofonia Serale e Gap Glottico a Clessidra in Insegnante di Scuola Primaria",
    patient: {
      name: "S.M.",
      age: 31,
      sex: "F",
      history: "Insegnante elementare da 6 anni, non fumatrice. Disfonia fluttuante da 4 mesi, peggiore a fine settimana.",
      symptoms: "Raucedine, astenofonia serale, necessità di raschiare frequentemente la gola (raclage), perdita delle note acute nel canto."
    },
    anamnesi: [
      "Utilizzo professionale intensivo della voce (6 ore/die in aule riverberanti) senza amplificazione.",
      "Idratazione scarsa (< 1 litro/die); riferisce tensione dolorosa alla muscolatura perilaringea e cervicale a fine giornata."
    ],
    bedside: [
      "Valutazione percettiva GIRBAS: G2 I1 R2 B2 A0 S2 (voce rauca, soffiata e tesa).",
      "Respirazione: pattern prevalentemente costo-clavicolare superiore con inversione pneumofonica nei finali di frase.",
      "Attacco vocale duro/colpo di glottide; TMF su /a/ ridotto a 9 secondi; rapporto s/z = 1.6 (indicativo di insufficienza glottica da lesione di massa)."
    ],
    instrumentalReports: {
      "Stroboscopia": {
        title: "Videolaringostroboscopia",
        reportText: "Al punto di transizione tra terzo anteriore e terzo medio del bordo libero di entrambe le corde vocali vere (sede di massima ampiezza vibratoria) si osservano due ispessimenti simmetrici biancastri, soffici (**kissing nodules**). Chiusura glottica incompleta con **gap a clessidra (anteriore e posteriore)**. **Onda mucosa presente e simmetrica** bilateralmente. Assenza di fissità cordale. Ipercontrazione delle false corde in fonazione.",
        vizData: { lesionType: "nodules", mucosalWave: "Conservata e simmetrica (lesione superficiale)", glotticClosure: "Gap a clessidra (Hourglass gap)" }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Fisiopatologia e Istologia della Lamina Propria",
        prompt: "Spiega la biomeccanica del fonotrauma: perché i noduli si formano esattamente tra terzo anteriore e terzo medio e quale strato istologico interessano?"
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Stroboscopica e Aerodinamica",
        prompt: "Interpreta il reperto stroboscopico (gap a clessidra e onda mucosa conservata) e il significato del rapporto s/z = 1.6."
      },
      {
        num: 3,
        badge: "Domanda 3 • Piano di Trattamento Logopedico",
        prompt: "Imposta il piano riabilitativo vocale (igiene vocale, impostazione respiratoria ed esercizi specifici motivati dalla fisica del tratto vocale)."
      },
      {
        num: 4,
        badge: "Domanda 4 • Fisica e Biomeccanica dei SOVTE (Extra Intermedio)",
        prompt: "Spiega come agiscono gli esercizi a tratto vocale semi-occluso (SOVTE) sulla pressione sottoglottica di soglia (PTP) e sullo stress d'impatto cordale."
      },
      {
        num: 5,
        badge: "Domanda 5 • Criteri di Invio Fonochirurgico (Extra Avanzato)",
        prompt: "In quale caso eccezionale, al termine del ciclo logopedico, si valuta la fonochirurgia e perché la logopedia resta comunque indispensabile prima e dopo?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Fonotrauma al terzo medio-anteriore (punto di massima ampiezza vibratoria)", terms: ["fonotrauma", "terzo anteriore", "terzo medio", "impatto", "porzione membranosa", "ipercinesia"] },
        { label: "Strato superficiale della lamina propria (Spazio di Reinke)", terms: ["lamina propria", "reinke", "superficiale", "edema"] }
      ],
      q2_groups: [
        { label: "Gap a clessidra + Onda mucosa conservata (assenza di infiltrazione)", terms: ["clessidra", "onda mucosa", "non infiltra", "legamento", "s/z", "fuga d'aria"] }
      ],
      q3_groups: [
        { label: "Igiene vocale (idratazione, stop raclage, amplificazione) + Accordo pneumofonico", terms: ["igiene vocale", "idratazione", "raclage", "diaframma", "pneumofonic", "microfono"] },
        { label: "Esercizi SOVTE / Risonanza / Attacco morbido", terms: ["sovte", "lax vox", "tubicino", "trill", "humming", "risonanza", "semi-occluso", "attacco morbido"] }
      ],
      q4_groups: [
        { label: "Impedenza acustica retrograda e riduzione pressione di soglia (PTP)", terms: ["impedenza", "retrograd", "sottoglottic", "soglia", "ptp", "allontana", "cuscinetto"] }
      ],
      q5_groups: [
        { label: "Noduli fibrosi inveterati refrattari + rischio recidiva senza logopedia", terms: ["fibros", "inveterat", "recidiva", "microfonochirurgia"] }
      ],
      trapExplanation: "Caso d'elezione per il trattamento logopedico vocale di prima linea.",
      tutorSolution: {
        q1: "Il confine tra **terzo anteriore e terzo medio** corrisponde al punto medio della glottide membranosa (i 2/3 anteriori vibranti, poiché il terzo posteriore è cartilagineo/aritenoideo): è la sede di massima ampiezza d'escursione e massimo stress da collisione. Il trauma ripetuto lede la membrana basale e lo **strato superficiale della lamina propria (spazio di Reinke)**.",
        q2: "Il contatto precoce tra i due noduli impedisce la chiusura anteriore e posteriore (**gap a clessidra**), causando fuga d'aria fonatoria (voce soffiata B2 e **rapporto s/z = 1.6** > 1.2). L'**onda mucosa conservata** dimostra che la lesione è superficiale e benigna.",
        q3: "1) **Igiene vocale** (idratazione sistemica e topica con garza umida, eliminazione del raclage sostituendolo con deglutizione a vuoto o colpo di tosse afono, amplificatore vocale in classe); 2) Ripristino della **respirazione costo-diaframmatica**; 3) **Esercizi SOVTE** (Lax Vox, trilli labiali/linguali, nasali /m/) e proiezione risonanziale anteriore.",
        q4: "I **SOVTE** creano una pressione positiva sopraglottica (impedenza inerte) che bilancia la pressione sottoglottica, **abbassa la Pressione di Soglia Fonatoria (PTP)** e mantiene i bordi liberi leggermente abdotte in vibrazione, azzerando il trauma da collisione.",
        q5: "La microfonochirurgia si considera solo per noduli **fibrosi organizzati** che non regrediscono dopo 3-6 mesi di terapia logopedica; senza correzione del comportamento vocale, il nodulo operato recidiverebbe."
      }
    }
  },

  {
    id: "ORL-02",
    subject: "Otorinolaringoiatria",
    topic: "Paralisi cordale monolaterale post-tiroidectomia",
    difficulty: "Intermedio",
    defaultQuestionCount: 4,
    isTrap: false,
    examTags: ["Stroboscopia", "FEES", "Analisi Acustica della Voce"],
    defaultExamTag: "Stroboscopia",
    title: "Disfonia Soffiata e Diplofonia dopo Tiroidectomia Totale",
    patient: {
      name: "L.D.",
      age: 44,
      sex: "F",
      history: "Tiroidectomia totale 12 giorni fa per gozzo multinodulare. Comparsa immediata al risveglio di disfonia.",
      symptoms: "Voce gravemente soffiata, incapacità di farsi sentire nel rumore, fatica da fonazione (dispnea fonatoria) e tosse occasionale bevendo rapidamente."
    },
    anamnesi: [
      "Nessuna dispnea inspiratoria a riposo. Saturazione O2 99%.",
      "La paziente riferisce sensazione di 'finire subito il fiato' dopo poche parole."
    ],
    bedside: [
      "GIRBAS: G3 I2 R1 B3 A2 S1 (prevalenza della componente soffiata/breathy e astenica). Presenza di diplofonia (voce bitonale).",
      "TMF su /a/ severamente ridotto a 3.5 secondi; rapporto s/z = 2.8.",
      "Tosse volontaria debole e poco esplosiva (scarso picco di chiusura glottica)."
    ],
    instrumentalReports: {
      "Stroboscopia": {
        title: "Videolaringostroboscopia",
        reportText: "Emicorda vocale vera destra normomobile. **Emicorda vocale vera sinistra immobile in posizione paramediana/intermedia**, con bordo libero ipotonico e arcuato (bowing). In fonazione persiste ampio **gap glottico longitudinale**, con marcata asimmetria di fase e di ampiezza tra le due corde.",
        vizData: { lesionType: "paralysis_left", mucosalWave: "Asimmetrica di fase/ampiezza (diplofonia)", glotticClosure: "Ampio gap longitudinale paramediano" }
      },
      "FEES": {
        title: "FEES (Controllo della protezione glottica con liquidi)",
        reportText: "Per insufficienza sfinterica glottica sinistra si osserva penetrazione intralaringea occasionale con sorsi ampi di acqua (PAS 2-3), prontamente eliminata se la paziente ruota il capo a sinistra.",
        vizData: { pasScore: 2, yaleValleculae: 1, yalePyriform: 1, findingSummary: "Insufficienza glottica SX • Ruotando il capo a SX: PAS 1" }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Neuroanatomia Laringea (Ricorrente vs Superiore)",
        prompt: "Quale nervo è stato leso durante la tiroidectomia, quali muscoli intrinseci sono paralizzati e quale unico muscolo intrinseco resta invece innervato mantenendo la corda in paramediana?"
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Stroboscopica e Aerodinamica",
        prompt: "Spiega la genesi fisica della diplofonia, del TMF di 3.5 s e del rapporto s/z = 2.8."
      },
      {
        num: 3,
        badge: "Domanda 3 • Compenso Posturale Deglutitorio e Fonatorio",
        prompt: "Perché la rotazione del capo verso sinistra migliora immediatamente sia la tenuta ai liquidi sia il contatto vocale?"
      },
      {
        num: 4,
        badge: "Domanda 4 • Piano di Riabilitazione Vocale Precoce",
        prompt: "Quali esercizi imposti per favorire il compenso dell'emicorda sana evitando meccanismi ipercinetici di falsa corda?"
      },
      {
        num: 5,
        badge: "Domanda 5 • Tempistiche di Recupero e Fonochirurgia (Extra Avanzato)",
        prompt: "Quali sono i tempi biologici di eventuale reinnervazione (neuroaprassia vs assonotmesi) e quali opzioni chirurgiche esistono (infiltrazione intracordale / tiroplastica tipo I)?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Lesione Nervo Laringeo Inferiore (Ricorrente) sinistro (X n.c.)", terms: ["ricorrente", "laringeo inferiore"] },
        { label: "Risparmio del muscolo Cricotiroideo (innervato dal Laringeo Superiore)", terms: ["cricotiroideo", "laringeo superiore", "tensore"] }
      ],
      q2_groups: [
        { label: "Gap longitudinale con fuga d'aria (TMF ridotto, s/z elevato) e diplofonia da asimmetria di tensione", terms: ["gap", "fuga d'aria", "diplofonia", "asimmetria", "frequenze diverse", "bowing"] }
      ],
      q3_groups: [
        { label: "Rotazione del capo verso il lato leso (SX) per avvicinare l'emicorda sana", terms: ["rotazione", "sinistr", "lato leso", "avvicina", "mediale", "oltrepassare la linea mediana"] }
      ],
      q4_groups: [
        { label: "Esercizi di adduzione controllata / attacchi su occlusive / SOVTE / glissandi", terms: ["adduzione", "occlusive", "sovte", "glissand", "manipolazione", "spinta", "falsa corda"] }
      ],
      q5_groups: [
        { label: "6-12 mesi per reinnervazione; laringoplastica iniettiva o Tiroplastica di Isshiki Tipo I", terms: ["6", "12 mesi", "infiltrazione", "ialuronico", "grasso", "tiroplastica", "isshiki", "medializzazione"] }
      ],
      trapExplanation: "Caso di piena pertinenza riabilitativa logopedica precoce.",
      tutorSolution: {
        q1: "Lesione del **Nervo Laringeo Inferiore (Ricorrente) sinistro** (ramo del X n.c.), che paralizza tutti i muscoli intrinseci omolaterali (CAP, CAL, TA/vocale, IA) **tranne il muscolo cricotiroideo**, che essendo innervato dal ramo esterno del **Nervo Laringeo Superiore** mantiene la corda tesa in posizione paramediana (legge di Wagner-Grossmann).",
        q2: "L'ampio **gap glottico longitudinale** causa una massiva fuga d'aria transglottica durante la fonazione della /z/ (TMF 3.5 s, rapporto s/z = 2.8). La **diplofonia** nasce dal fatto che la corda paretica flaccida e quella sana vibrano a due frequenze fondamentali diverse.",
        q3: "Ruotando il capo **verso il lato paretico (sinistra)** si riduce lo spazio emilaringeo sinistro e si spinge meccanicamente la lamina tiroidea, permettendo all'emicorda destra sana di raggiungere e contattare quella paralizzata.",
        q4: "Intervento logopedico precoce: attacchi vocali controllati su consonanti occlusive sorde (/k/, /p/) e vocali posteriori, **glissandi ascendenti** (per sfruttare il cricotiroideo integro), **manipolazione digitale laringea** (pressione laterale sulla cartilagine tiroide SX) e **SOVTE**, monitorando l'assenza di costrizione delle false corde.",
        q5: "Si attende di norma **6-12 mesi** per la reinnervazione definitiva; tuttavia oggi si può associare precocemente una **laringoplastica iniettiva temporanea** (acido ialuronico) o, negli esiti permanenti, una **Tiroplastica di medializzazione Tipo I di Isshiki**."
      }
    }
  },

  {
    id: "ORL-03",
    subject: "Otorinolaringoiatria",
    topic: "Disfonia cronica nell'adulto con fattori di rischio e fissità cordale",
    difficulty: "Avanzato",
    defaultQuestionCount: 5,
    isTrap: true,
    examTags: ["Stroboscopia", "EGG"],
    defaultExamTag: "Stroboscopia",
    title: "Disfonia Ingravescente da 7 Settimane con Otalgia Riflessa e Silenzio Stroboscopico",
    patient: {
      name: "R.G.",
      age: 63,
      sex: "M",
      history: "Fumatore di 35 sigarette/die da 40 anni, consumo abituale di superalcolici. Disfonia persistente da 7 settimane.",
      symptoms: "Voce permanentemente rauca e dura ('legnosa'), non fluttuante nell'arco della giornata; da 10 giorni otalgia destra a membrana timpanica integra."
    },
    anamnesi: [
      "Il paziente non ha notato alcun beneficio dopo un ciclo di aerosol e antinfiammatori prescritti dal medico curante.",
      "Riferisce lieve odinofagia destra e otalgia omolaterale trafittiva durante la deglutizione."
    ],
    bedside: [
      "Qualità vocale: G3 I2 R3 B1 A0 S2 (timbro aspro, diplofonico, duro).",
      "Palpazione cervicale: presenza di linfoadenopatia laterocervicale destra (livello III) di 2 cm, dura e poco mobile."
    ],
    instrumentalReports: {
      "Stroboscopia": {
        title: "Videolaringostroboscopia ad Alta Definizione",
        reportText: "Sul terzo medio-anteriore della corda vocale vera destra, estesa alla commissura anteriore, si osserva **neoformazione esofitica ulcerativo-vegetante e leucoplastica** a margini irregolari. Alla luce stroboscopica si documenta **assenza totale dell'onda mucosa ('silenzio stroboscopico')** su tutta l'emicorda destra e **ipomobilità/fissità dell'emicorda destra** per infiltrazione profonda.",
        vizData: { lesionType: "carcinoma_right", mucosalWave: "ASSENTE a DX (Silenzio stroboscopico per infiltrazione)", glotticClosure: "Irregolare per massa infiltrante DX" }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Fisiopatologia Oncologica e Via dell'Otalgia Riflessa",
        prompt: "Deduci l'ipotesi clinica, spiega quali strati profondi della corda vocale sono infiltrati e attraverso quale via nervosa si genera l'otalgia riflessa destra a timpano integro."
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Stroboscopica ('Silenzio Stroboscopico')",
        prompt: "Interpreta l'assenza totale dell'onda mucosa e la fissità cordale alla stroboscopia in ottica di stadiazione TNM."
      },
      {
        num: 3,
        badge: "Domanda 3 • Triage e Limiti Etici",
        prompt: "È indicato avviare una terapia vocale logopedica in questo momento? Motiva con rigore i limiti etici e clinici."
      },
      {
        num: 4,
        badge: "Domanda 4 • Iter Chirurgico e Diagnostico Urgente",
        prompt: "Quale procedura diagnostico-chirurgica ORL e quali esami di stadiazione per immagini devono essere eseguiti con urgenza?"
      },
      {
        num: 5,
        badge: "Domanda 5 • Ruolo Riabilitativo Logopedico Post-Chirurgico Oncologico",
        prompt: "Come e quando entrerà in gioco il logopedista dopo il trattamento chirurgico (es. cordectomia laser CO2 tipo III-V, laringectomia parziale ricostruttiva OPHL o totale)?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Sospetto Carcinoma Squamocellulare con infiltrazione legamento e muscolo vocale", terms: ["carcinoma", "neoplasia", "tumore", "oncolog", "legamento", "muscolo vocale", "tiroaritenoideo"] },
        { label: "Otalgia riflessa via Nervo Vago (X) / Ramo auricolare di Arnold", terms: ["otalgia riflessa", "vago", "arnold", "x", "auricolare"] }
      ],
      q2_groups: [
        { label: "Silenzio stroboscopico (assenza onda mucosa) + fissità cordale (T2/T3)", terms: ["onda mucosa", "silenzio", "fissit", "infiltrazione", "t2", "t3"] }
      ],
      q3_groups: [
        { label: "Riconoscimento esclusiva pertinenza medica: divieto assoluto di logopedia pre-biopsia", terms: ["non pertinenza", "vietat", "controindicat", "ritard", "oncolog", "medico", "chirurg", "trabocchetto"] }
      ],
      q4_groups: [
        { label: "Microlaringoscopia in sospensione con biopsia + TC collo-torace con mdc", terms: ["microlaringoscopia", "biopsia", "istologic", "tc", "stadiazione"] }
      ],
      q5_groups: [
        { label: "Counseling pre-operatorio e riabilitazione fonatoria/deglutitoria post-cordectomia/laringectomia", terms: ["post-chirurg", "cordectomia", "laringectomia", "ophl", "voce", "protesi fonatoria", "eritromofonica"] }
      ],
      trapExplanation: "PRIORITÀ MEDICO-CHIRURGICA / INVIO SPECIALISTICO: Sospetto Carcinoma Glottico infiltrante con metastasi linfonodale laterocervicale. Qualsiasi trattamento vocale prima della biopsia e della cura oncologica è un gravissimo errore professionale.",
      tutorSolution: {
        q1: "Sospetto **Carcinoma Squamocellulare Glottico destro** infiltrante il **legamento vocale e il muscolo tiroaritenoideo (vocale)**. L'**otalgia riflessa destra** a membrana timpanica integra origina dalla stimolazione neoplastica delle fibre sensitive del **nervo laringeo superiore (X n.c.)**, che proiettano al ganglio giugulare condiviso con il **ramo auricolare del vago (nervo di Arnold)** diretto al condotto uditivo esterno.",
        q2: "Il **silenzio stroboscopico (assenza di onda mucosa)** dimostra che l'epitelio è ancorato agli strati profondi; la **fissità dell'emicorda** indica infiltrazione del muscolo vocale o dello spazio paraglottico (stadio **cT3**, con linfonodo palpabile **cN1**).",
        q3: "**ESCLUSIVA PERTINENZA CHIRURGICA / ONCOLOGICA ORL**: È tassativamente vietato intraprendere esercizi vocali logopedici, che ritarderebbero una diagnosi oncologica urgente.",
        q4: "Invio immediato in **Chirurgia ORL Oncologica** per **Microlaringoscopia diretta in sospensione con biopsia escissionale/incisionale** e stadiazione mediante **TC collo-torace con mdc**.",
        q5: "Il logopedista interverrà: 1) nel **counseling pre-operatorio**; 2) nella **riabilitazione post-chirurgica** della voce e della deglutizione (compenso glottico dopo cordectomia laser ELS, neoglottide ariteno-epiglottica nelle laringectomie parziali OPHL, o voce tracheo-esofagea con protesi fonatoria / erigmofonica nella laringectomia totale)."
      }
    }
  },

  {
    id: "DIAG-01",
    subject: "Diagnostica per Immagini",
    topic: "Lettura comparata VFS vs FEES nel deficit di fase orale e propulsione linguale",
    difficulty: "Base",
    defaultQuestionCount: 3,
    isTrap: false,
    examTags: ["VFS", "FEES", "Manometria-HRM", "Nasometria"],
    defaultExamTag: "VFS",
    title: "Ristagno Vallecolare Post-Deglutitorio da Deficit Propulsivo della Base Lingua",
    patient: {
      name: "F.B.",
      age: 71,
      sex: "M",
      history: "Esiti di resezione parziale del pavimento orale e radioterapia adiuvante 1 anno fa; libero da malattia.",
      symptoms: "Sensazione di cibo 'incollato' in gola dopo la deglutizione di cibi solidi e morbidi; necessità di deglutire 3-4 volte ogni boccone."
    },
    anamnesi: [
      "Peso stabile ma tempi dei pasti molto prolungati (> 45 minuti).",
      "Nessun episodio di polmonite; riferisce che bevendo un sorso d'acqua dopo il boccone solido la sensazione di ingombro migliora."
    ],
    bedside: [
      "Nervo ipoglosso (XII): ipotrofia e ridotta forza di spinta posteriore del corpo e della base della lingua; ridotta escursione verticale linguale.",
      "Elevazione io-laringea conservata; voce pulita dopo l'atto deglutitorio."
    ],
    instrumentalReports: {
      "VFS": {
        title: "VFS (Videofluoroscopia in Proiezione Laterale)",
        reportText: "Con bolo semisolido baritato (IDDSI 4): durante la fase intradeglutitoria si osserva **incompleto contatto tra la base della lingua e la parete posteriore della faringe**, con conseguente **ristagno post-deglutitorio nelle vallecole glosso-epiglottiche (Yale 4/5)**. Innesco faringeo tempestivo, buona inversione epiglottica e assenza di penetrazione/aspirazione (PAS 1). Il ristagno si detersa con doppia deglutizione forzata o alternanza liquido.",
        vizData: { pasScore: 1, yaleValleculae: 4, yalePyriform: 1, findingSummary: "VFS: Deficit spinta base lingua • Ristagno Vallecole (Yale 4) • PAS 1" }
      },
      "FEES": {
        title: "FEES (Valutazione Endoscopica)",
        reportText: "Durante il 'white-out' intradeglutitorio la fase propulsiva è oscurata, ma alla riapertura della visione si documenta **importante ristagno post-deglutitorio nelle vallecole glosso-epiglottiche (Yale 4/5)** senza interessamento dei seni piriformi né del vestibolo laringeo (PAS 1).",
        vizData: { pasScore: 1, yaleValleculae: 4, yalePyriform: 1, findingSummary: "FEES post-whiteout: Ristagno vallecolare isolato (Yale 4/5)" }
      },
      "Manometria-HRM": {
        title: "Manometria Faringo-Esofagea HRM",
        reportText: "Marcata riduzione del picco pressorio della regione della **base lingua (52 mmHg vs v.n. >110 mmHg)**, con normale pressione velofaringea e regolare rilasciamento dell'UES (IRP 5 mmHg).",
        vizData: { uesStatus: "normal", velopharynxMmHg: 138, tongueBaseMmHg: 52, hypopharynxMmHg: 90, uesIirpMmHg: 5 }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Anatomo-Fisiologia del Ristagno Vallecolare",
        prompt: "Quale nervo cranico e quale meccanismo muscolare determinano il ristagno isolato nelle vallecole glosso-epiglottiche?"
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Comparata VFS vs FEES vs HRM",
        prompt: "Quale informazione dinamica intradeglutitoria ti fornisce la VFS che nella FEES è invece coperta dal 'white-out'?"
      },
      {
        num: 3,
        badge: "Domanda 3 • Piano di Gestione e Manovre Riabilitative",
        prompt: "Proponi le manovre compensative al pasto e gli esercizi di rinforzo specifici per la propulsione della base lingua."
      },
      {
        num: 4,
        badge: "Domanda 4 • Biomeccanica di Masako ed Effortful Swallow (Extra Intermedio)",
        prompt: "Spiega la differenza biomeccanica tra la Deglutizione Forzata (Effortful Swallow) e la Manovra di Masako (Tongue-Hold)."
      },
      {
        num: 5,
        badge: "Domanda 5 • Effetti Tardivi della Radioterapia (Extra Avanzato)",
        prompt: "Come incide la fibrosi post-attinica (radioterapia) sulla pianificazione a lungo termine degli esercizi di stretching e rinforzo?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Deficit spinta Base Lingua (XII Ipoglosso) / mancato contatto parete faringea", terms: ["base lingua", "ipoglosso", "xii", "parete faringea", "costrittore superiore", "spinta", "propulsion"] },
        { label: "Ristagno post-deglutitorio nelle vallecole glosso-epiglottiche", terms: ["vallecol", "post-deglutitori"] }
      ],
      q2_groups: [
        { label: "VFS mostra la fase intradeglutitoria (oscurata dal white-out in FEES); PAS 1 e Yale 4", terms: ["white-out", "white out", "intradeglutitori", "contatto", "yale 4", "pas 1", "52 mmhg"] }
      ],
      q3_groups: [
        { label: "Deglutizione Forzata (Effortful) + Manovra di Masako + Alternanza solido-liquido", terms: ["effortful", "deglutizione forzata", "spingere con la lingua", "masako", "tongue-hold", "trattenere la lingua", "alternanza", "ciclica", "isometric"] }
      ],
      q4_groups: [
        { label: "Effortful (usata coi boli) vs Masako (solo a secco per il costrittore superiore)", terms: ["a secco", "saliva", "costrittore superiore", "glossopalatino", "durante il pasto"] }
      ],
      q5_groups: [
        { label: "Prevenzione fibrosi post-attinica e xerostomia", terms: ["fibrosi", "radioterapia", "xerostomia", "lubrific", "stretching", "costanza"] }
      ],
      trapExplanation: "Caso di piena pertinenza riabilitativa logopedica.",
      tutorSolution: {
        q1: "Deficit della **spinta propulsiva a pistone della base della lingua (XII n.c. Ipoglosso)** contro la parete posteriore della faringe (costrittore superiore, IX-X n.c.), con conseguente **ristagno post-deglutitorio nelle vallecole glosso-epiglottiche**.",
        q2: "Nella FEES la fase intradeglutitoria è accecata dal **white-out** (riflessione della luce sulla mucosa contratta), mentre la **VFS** visualizza direttamente il mancato accollamento base lingua-parete faringea durante l'atto. Entrambe confermano **PAS 1** e ristagno vallecolare **Yale 4/5**; la HRM quantifica il calo a **52 mmHg**.",
        q3: "1) **Deglutizione Forzata (Effortful Swallow)** durante il pasto; 2) **Deglutizione ciclica e alternanza con sorso liquido** per detergere le vallecole; 3) **Manovra di Masako** ed esercizi di pressione isometrica linguale contro il palato/abbassalingua (o IOPI).",
        q4: "La **Deglutizione Forzata** si esegue *con il bolo* spingendo con forza il dorso linguale contro il palato; la **Manovra di Masako** si esegue *esclusivamente a secco (con la sola saliva)* trattenendo l'apice linguale tra gli incisivi per trazionare in avanti il costrittore faringeo superiore (col bolo ridurrebbe la protezione delle vie aeree).",
        q5: "La **fibrosi post-attinica** tende a progredire negli anni riducendo l'elasticità tissutale e associandosi a **xerostomia**: serve un programma di mantenimento quotidiano costante e l'uso di condimenti/lubrificanti alimentari."
      }
    }
  },

  {
    id: "DIAG-02",
    subject: "Diagnostica per Immagini",
    topic: "Interpretazione integrata Manometria HRM e VFS nella disfagia ipofaringea",
    difficulty: "Intermedio",
    defaultQuestionCount: 4,
    isTrap: false,
    examTags: ["Manometria-HRM", "VFS", "FEES"],
    defaultExamTag: "Manometria-HRM",
    title: "Debolezza Propulsiva dei Costrittori Faringei con Ristagno Simmetrico nei Seni Piriformi",
    patient: {
      name: "T.C.",
      age: 76,
      sex: "F",
      history: "Polimiosite / Miopatia infiammatoria in trattamento steroideo cronico.",
      symptoms: "Fatica muscolare progressiva durante il pasto, ristagno faringeo basso e tosse tardiva dopo diversi bocconi."
    },
    anamnesi: [
      "La paziente riferisce che i primi bocconi del pasto vanno giù discretamente, ma a metà pasto compare senso di 'gola piena' e voce umida."
    ],
    bedside: [
      "Motilità linguale e labiale simmetrica ma facilmente esauribile alle prove ripetute.",
      "Elevazione io-laringea presente ma di ampiezza ridotta; dopo 4 cucchiai consecutivi di semisolido comparsa di raschiamento faringeo e voce gorgogliante."
    ],
    instrumentalReports: {
      "Manometria-HRM": {
        title: "Manometria Faringo-Esofagea HRM",
        reportText: "Pressione velofaringea lievemente ridotta (105 mmHg), base lingua 88 mmHg, **severa ipocontrattilità dell'onda peristaltica dei costrittori faringei medio e inferiore (picco ipofaringeo 38 mmHg vs v.n. >100 mmHg)**. Lo sfintere esofageo superiore presenta normale rilasciamento neuromuscolare (UES IRP 9 mmHg), ma ampiezza d'apertura ridotta per scarso carico propulsivo del bolo.",
        vizData: { uesStatus: "hypopharyngeal_weak", velopharynxMmHg: 105, tongueBaseMmHg: 88, hypopharynxMmHg: 38, uesIirpMmHg: 9 }
      },
      "VFS": {
        title: "VFS (Videofluoroscopia)",
        reportText: "Ridotta contrazione concentrica delle pareti faringee in proiezione antero-posteriore e laterale; ristagno simmetrico bilaterale nei **seni piriformi (Yale 4/5)** con penetrazione post-deglutitoria (PAS 4) per accumulo dopo atti ripetuti.",
        vizData: { pasScore: 4, yaleValleculae: 2, yalePyriform: 4, findingSummary: "Ipocinesia faringea • Ristagno Piriformi bilaterale (Yale 4) • PAS 4" }
      },
      "FEES": {
        title: "FEES (Valutazione Endoscopica)",
        reportText: "Faringe ipotonica ('baggy pharynx') con ristagno simmetrico nei seni piriformi (Yale 4/5) e rivestimento parietale diffuso; penetrazione sopra-glottica espulsa con colpo di tosse volontario (PAS 4).",
        vizData: { pasScore: 4, yaleValleculae: 2, yalePyriform: 4, findingSummary: "FEES: Ristagno piriformi bilaterale • PAS 4" }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Fisiopatologia Miopatica e Costrittori Faringei",
        prompt: "Quali strutture muscolari stanno fallendo e perché il ristagno nei seni piriformi si verifica nonostante lo sfintere esofageo superiore (UES) sia normorilasciante?"
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Differenziale alla Manometria HRM",
        prompt: "Come ti permette la Manometria HRM (IRP 9 mmHg vs pressione ipofaringea 38 mmHg) di distinguere questo quadro da uno spasmo del cricofaringeo?"
      },
      {
        num: 3,
        badge: "Domanda 3 • Piano di Gestione Alimentare e Compensativa",
        prompt: "Proponi le strategie di gestione del pasto (consistenze, frazionamento, detersione) tenendo conto dell'esauribilità muscolare."
      },
      {
        num: 4,
        badge: "Domanda 4 • Cautela Riabilitativa nelle Miopatie Infiammatorie",
        prompt: "Perché in una polimiosite attiva devi evitare esercizi di rinforzo muscolare massimale ad alto carico?"
      },
      {
        num: 5,
        badge: "Domanda 5 • Interpretazione del Grado PAS 4 (Extra Avanzato)",
        prompt: "Qual è l'esatta definizione di PAS 4 secondo Rosenbek e quale indicazione prognostica fornisce sulla sensibilità laringea della paziente?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Ipocontrattilità Costrittori Faringei Medio e Inferiore (plesso faringeo IX-X)", terms: ["costrittor", "medio", "inferiore", "ipofaring", "onda peristaltica", "pompa faringea"] },
        { label: "Ristagno simmetrico nei Seni Piriformi per difetto di spinta a monte", terms: ["seni piriformi", "piriform", "spinta", "a monte", "accumulo"] }
      ],
      q2_groups: [
        { label: "UES IRP normale (9 mmHg) vs Crollo pressione ipofaringea (38 mmHg)", terms: ["irp 9", "9 mmhg", "rilasciamento normale", "38 mmhg", "non è uno spasmo", "cricofaringeo si rilascia"] }
      ],
      q3_groups: [
        { label: "Frazionamento dei pasti (piccoli e frequenti) + Consistenze semisolide scivolose + Deglutizione ciclica", terms: ["frazion", "piccoli e frequenti", "semisolid", "lubrificat", "ciclica", "doppia deglutizione", "colpo di tosse"] }
      ],
      q4_groups: [
        { label: "Evitare affaticamento / danno muscolare da esercizio massimale nella miopatia", terms: ["affaticamento", "fatica", "esauribilità", "miopatia", "polimiosite", "evitare", "sovraccarico", "danno"] }
      ],
      q5_groups: [
        { label: "PAS 4: contatto corde vocali con espulsione completa (sensibilità laringea integra)", terms: ["espuls", "corde vocali", "sensibilità conservata", "riflesso della tosse efficace"] }
      ],
      trapExplanation: "Caso di pertinenza logopedica con focus sulle strategie di risparmio energetico e compenso (evitando il sovraccarico muscolare).",
      tutorSolution: {
        q1: "Compromissione miopatica della muscolatura striata dei **costrittori faringei medio e inferiore (plesso faringeo, IX-X n.c.)**. Il ristagno nei seni piriformi non dipende da un blocco dell'UES a valle, ma dal **deficit di pressione propulsiva a monte** che non riesce a spingere l'intero bolo attraverso lo sfintere.",
        q2: "Sola VFS/FEES mostrerebbe ristagno piriforme lasciando il dubbio di un ipertono UES; la **HRM** chiarisce la diagnosi mostrando che l'**UES si rilascia regolarmente (IRP 9 mmHg < 12 mmHg)** mentre l'onda ipofaringea è crollata a **38 mmHg**.",
        q3: "1) **Pasti piccoli, frazionati e ad alta densità calorico-proteica** (per prevenire l'esauribilità a metà pasto); 2) Consistenze **semisolide omogenee e ben lubrificate (IDDSI 4)**; 3) **Deglutizioni cicliche a vuoto** ogni 2-3 bocconi con detersione volontaria.",
        q4: "Nelle miopatie infiammatorie (polimiosite) e nelle malattie del motoneurone (SLA), gli esercizi di rinforzo massimale o ad alta resistenza (es. Shaker intensivo) **inducono fatica precoce e danno di fibra muscolare**, peggiorando la disfagia durante i pasti.",
        q5: "**PAS 4** indica che il materiale penetra nel vestibolo laringeo fino a toccare le corde vocali ma **viene completamente espulso** fuori dalla laringe: questo testimonia che la **sensibilità laringea (ramo interno del n. laringeo superiore) e l'efficacia della tosse sono ancora conservate**."
      }
    }
  },

  {
    id: "DIAG-03",
    subject: "Diagnostica per Immagini",
    topic: "Emergenza respiratoria glottica in laringoscopia/FEES",
    difficulty: "Avanzato",
    defaultQuestionCount: 5,
    isTrap: true,
    examTags: ["Stroboscopia", "FEES", "pH-metria"],
    defaultExamTag: "Stroboscopia",
    title: "Stridore Inspiratorio e Dispnea dopo Chirurgia Cervicale con Voce Quasi Conservata",
    patient: {
      name: "N.P.",
      age: 58,
      sex: "F",
      history: "Tiroidectomia totale allargata con svuotamento linfonodale centrale 3 settimane fa. Estubazione difficoltosa.",
      symptoms: "Rumore respiratorio acuto in inspirazione (tirage/stridore), peggiore al minimo sforzo e durante il sonno; voce paradossalmente quasi normale."
    },
    anamnesi: [
      "La paziente giunge in ambulatorio inviata per 'esercizi respiratori e vocali post-tiroidectomia'.",
      "Durante il colloquio presenta tachipnea (24 atti/min), rientramento al giugulo e tirage sopraclavicolare in inspirazione."
    ],
    bedside: [
      "Voce sorprendentemente sonora e chiara (G1 I0 R1 B0), ma frasi brevissime interrotte da rumorose inspirazioni stridenti.",
      "Saturazione O2: 91% che scende a 87% parlando per 30 secondi."
    ],
    instrumentalReports: {
      "Stroboscopia": {
        title: "Videolaringoscopia / Stroboscopia",
        reportText: "**Paralisi cordale bilaterale in adduzione (posizione paramediana/mediana bilaterale)**: entrambe le corde vocali vere risultano fisse sulla linea mediana durante l'inspirazione, con **spazio respiratorio glottico posteriore ridotto a 1.8 mm** ed effetto Venturi (aspirazione mediale dei bordi cordali in inspirazione).",
        vizData: { lesionType: "bilateral_adduction", mucosalWave: "Presente in fonazione, ma ASSENZA DI ABDUZIONE INSPIRATORIA", glotticClosure: "Spazio respiratorio glottico < 2 mm (Stenosi critica!)" }
      },
      "FEES": {
        title: "FEES (Valutazione della pervietà glottica e deglutizione)",
        reportText: "Grave stenosi glottica funzionale per mancata abduzione bilaterale. In deglutizione di 3 ml la chiusura glottica avviene ma la paziente va in dispnea acuta post-apnea deglutitoria per impossibilità di inspirare rapidamente.",
        vizData: { pasScore: 2, yaleValleculae: 1, yalePyriform: 1, findingSummary: "EMERGENZA: Paralisi bilaterale in adduzione • Rima < 2 mm" }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Neuroanatomia e Paradosso Voce-Respiro",
        prompt: "Quale danno nervoso e muscolare spiega il paradosso clinico di una voce quasi normale associata a grave stridore inspiratorio?"
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Endoscopica ed Effetto Bernoulli/Venturi",
        prompt: "Interpreta il reperto laringoscopico (rima < 2 mm) e spiega perché sforzandosi di inspirare più profondamente la paziente peggiora la chiusura glottica."
      },
      {
        num: 3,
        badge: "Domanda 3 • Triage d'Emergenza e Limiti di Competenza",
        prompt: "Qual è la tua decisione immediata davanti a questa paziente? Perché qualsiasi esercizio di adduzione vocale sarebbe gravemente pericoloso?"
      },
      {
        num: 4,
        badge: "Domanda 4 • Opzioni Chirurgiche ORL per la Via Aerea",
        prompt: "A quale reparto invii immediatamente la paziente e quali interventi chirurgici glottici o tracheali servono per ripristinare lo spazio respiratorio?"
      },
      {
        num: 5,
        badge: "Domanda 5 • Compromesso Voce-Respiro dopo Cordotomia (Extra Avanzato)",
        prompt: "Dopo una cordotomia posteriore laser CO2 (o aritenoidectomia) per allargare la rima respiratoria, quali conseguenze fonatorie e deglutitorie dovrà gestire il logopedista?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Paralisi Ricorrenziale Bilaterale con deficit del Cricoaritenoideo Posteriore (CAP, unico abduttore)", terms: ["bilaterale", "ricorrente", "cricoaritenoideo posteriore", "cap", "abduttor"] },
        { label: "Posizione paramediana/mediana da azione residua dei Cricotiroidei (voce conservata)", terms: ["paramediana", "mediana", "cricotiroideo", "voce conservata"] }
      ],
      q2_groups: [
        { label: "Rima glottica critica (<2 mm) ed Effetto Venturi/Bernoulli in inspirazione", terms: ["1.8", "2 mm", "stenosi", "venturi", "bernoulli", "aspirazione mediale", "risucchio"] }
      ],
      q3_groups: [
        { label: "Riconoscimento emergenza medica: stop seduta e invio Pronto Soccorso / ORL", terms: ["emergenza", "pronto soccorso", "ps", "asfissia", "arresto respiratorio", "vietat", "non pertinenza", "medico", "chirurg", "trabocchetto"] }
      ],
      q4_groups: [
        { label: "Cordotomia posteriore laser / Aritenoidectomia / Tracheotomia", terms: ["cordotomia", "aritenoid", "tracheotomia", "laser", "allargare"] }
      ],
      q5_groups: [
        { label: "Compromesso post-cordotomia: migliora il respiro ma compare disfonia soffiata / rischio penetrazione liquidi", terms: ["compromesso", "disfonia", "soffiata", "fuga d'aria", "penetrazione", "liquidi"] }
      ],
      trapExplanation: "PRIORITÀ MEDICO-CHIRURGICA / INVIO SPECIALISTICO: Paralisi ricorrenziale bilaterale in adduzione (sindrome di Gerhardt) con rima < 2 mm e desaturazione: rischio imminente di insufficienza respiratoria acuta.",
      tutorSolution: {
        q1: "Lesione **bilaterale dei Nervi Laringei Inferiori (Ricorrenti)** con paralisi dei **muscoli Cricoaritenoidei Posteriori (CAP)**, gli **unici muscoli abduttori della glottide**, mentre i muscoli cricotiroidei mantengono le corde tese e vicine sulla linea mediana (**Sindrome di Gerhardt**): perciò la voce è buona ma la paziente non riesce ad aprire la glottide per respirare.",
        q2: "Con una rima residua di **1.8 mm**, il flusso inspiratorio accelera vorticosamente creando una caduta di pressione intraluminale (**effetto Bernoulli/Venturi**) che risucchia ulteriormente i bordi cordali verso il centro.",
        q3: "**EMERGENZA MEDICA / CHIRURGICA ASSOLUTA**: È categoricamente vietato eseguire esercizi vocali. Sospendere ogni attività, mantenere la paziente calma a riposo e attivare l'**invio immediato in Pronto Soccorso / ORL d'urgenza**.",
        q4: "Messa in sicurezza della via aerea tramite terapia medica d'urgenza (ossigenoterapia/cortisonici) e trattamento chirurgico ORL: **cordotomia posteriore laser CO2 (es. secondo Kashima)**, **aritenoidectomia parziale** o **tracheotomia**.",
        q5: "La chirurgia glottica allarga lo spazio respiratorio posteriore a scapito della chiusura sfinterica: dopo l'intervento il logopedista prenderà in carico la paziente per gestire il **fisiologico peggioramento della qualità vocale (voce più soffiata)** e l'eventuale **penetrazione ai liquidi sottili**."
      }
    }
  },

  {
    id: "DEG-04",
    subject: "Deglutologia",
    topic: "Disfagia pediatrica e incoordinazione faringo-UES in Età Evolutiva",
    difficulty: "Intermedio",
    defaultQuestionCount: 4,
    isTrap: false,
    examTags: ["Manometria-HRM", "VFS", "FEES"],
    defaultExamTag: "Manometria-HRM",
    title: "Disfagia Pediatrica con Incoordinazione Cricofaringea e Ristagno Piriforme in Bambino",
    patient: {
      name: "D.T.",
      age: 6,
      sex: "M",
      history: "Nato prematuro (31 sett.), pregressa incoordinazione suzione-deglutizione-respirazione; selettività alimentare per le consistenze solide.",
      symptoms: "Tosse frequente con boli solidi/misti, tempi del pasto superiori a 45 minuti, necessità di bere piccoli sorsi d'acqua dopo ogni boccone."
    },
    anamnesi: [
      "I genitori riferiscono che il bambino rifiuta la carne e i cibi fibrosi, trattenendo a lungo il boccone in bocca (pocketing orale) o presentando colpi di tosse post-deglutitori.",
      "Curva staturo-ponderale al 15° percentile; nessun episodio di polmonite documentata nell'ultimo anno."
    ],
    bedside: [
      "Valutazione oro-motoria pediatrica: masticazione prevalentemente verticale ('munching') con ridotta rotazione linguale lateralizzata.",
      "Nervi cranici: lieve ipotonia labiale (VII), escursione io-laringea presente ma affaticabile; all'auscultazione cervicale rumori umidi post-deglutitori con biscotto."
    ],
    instrumentalReports: {
      "Manometria-HRM": {
        title: "Manometria Faringo-Esofagea Pediatrica ad Alta Risoluzione (HRM con catetere pediatrico 6 Fr)",
        reportText: "Pressione velofaringea valida (128 mmHg) e spinta base lingua discreta (98 mmHg). Si documenta **incoordinazione temporale tra la spinta ipofaringea e l'apertura dello sfintere esofageo superiore (UES)**, con rilasciamento incompleto/precoce chiusura del cricofaringeo (UES IRP pediatrico 19 mmHg, v.n. <10 mmHg) durante i boli solidi.",
        vizData: { uesStatus: "hypertonic", velopharynxMmHg: 128, tongueBaseMmHg: 98, hypopharynxMmHg: 82, uesIirpMmHg: 19 }
      },
      "VFS": {
        title: "VFS Pediatrica (Videofluoroscopia a basso dosaggio pulsato)",
        reportText: "Con semisolido (IDDSI 4) transito regolare (PAS 1). Con solido morbido (IDDSI 6): preparazione orale prolungata e **ristagno moderato nei seni piriformi (Yale 3/5)** per chiusura precoce dell'UES, con penetrazione sovraglottica alta espulsa spontaneamente (PAS 2).",
        vizData: { pasScore: 2, yaleValleculae: 2, yalePyriform: 3, findingSummary: "VFS Pediatrica: Ristagno piriforme coi solidi (Yale 3) • PAS 2" }
      },
      "FEES": {
        title: "FEES Pediatrica (Endoscopia flessibile pediatrica 2.4 mm)",
        reportText: "Anatomia laringea infantile integra. Ristagno post-deglutitorio nei seni piriformi (Yale 3) con cibi a doppia consistenza, deterso dopo deglutizione ciclica guidata.",
        vizData: { pasScore: 2, yaleValleculae: 2, yalePyriform: 3, findingSummary: "FEES Pediatrica: Ristagno piriformi Yale 3 • Detersione con doppia deglutizione" }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Fisiopatologia Pediatrica e Pattern Masticatorio",
        prompt: "Deduci il legame tra l'immaturità della fase orale (masticazione verticale) e l'incoordinazione faringo-cricofaringea rilevata nel bambino."
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Strumentale Pediatrica (HRM e VFS)",
        prompt: "Interpreta il tracciato della Manometria HRM pediatrica (UES IRP 19 mmHg) e il reperto VFS (PAS 2, Yale 3)."
      },
      {
        num: 3,
        badge: "Domanda 3 • Piano Riabilitativo Logopedico in Età Evolutiva",
        prompt: "Imposta il trattamento logopedico pediatrico: training sensori-motorio masticatorio, adattamento IDDSI e strategie ludiche di compenso/detersione."
      },
      {
        num: 4,
        badge: "Domanda 4 • Counseling Genitoriale e Gestione a Scuola (Extra Intermedio)",
        prompt: "Quali indicazioni pratiche fornisci ai genitori e alla mensa scolastica su tagli, consistenze (evitare doppie consistenze) e tempi del pasto?"
      },
      {
        num: 5,
        badge: "Domanda 5 • Criteri Radioprotezionistici in VFS Pediatrica (Extra Avanzato)",
        prompt: "Perché in età evolutiva la VFS viene eseguita con fluoroscopia pulsata a basso frame-rate mirato e come si integra col follow-up FEES?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Deficit masticazione rotatoria e incoordinazione faringo-UES (cricofaringeo)", terms: ["masticazione", "rotatori", "verticale", "bolo", "incoordinazione", "cricofaringeo", "ues"] },
        { label: "Chiusura precoce / incompleto rilasciamento UES coi solidi", terms: ["rilasciamento", "irp", "seni piriformi", "solidi"] }
      ],
      q2_groups: [
        { label: "HRM: UES IRP elevato (19 mmHg) + VFS: PAS 2 e Yale 3 nei seni piriformi", terms: ["19 mmhg", "irp", "pas 2", "yale 3", "piriform"] }
      ],
      q3_groups: [
        { label: "Training masticatorio (lateralizzazione linguale) + adattamento IDDSI + doppia deglutizione", terms: ["lateralizzazione", "lingua", "mastic", "iddsi", "doppia deglutizione", "ciclica", "sorso", "ludic"] }
      ],
      q4_groups: [
        { label: "Evitare doppie consistenze (minestrina) + frazionamento e postura corretta", terms: ["doppie consistenze", "doppia consistenza", "minestr", "mensa", "genitor", "postura"] }
      ],
      q5_groups: [
        { label: "Principio ALARA / radioprotezione pediatrica e uso della FEES nei controlli", terms: ["alara", "radiazion", "radioprotezion", "fees", "follow-up"] }
      ],
      trapExplanation: "Caso pediatrico di piena pertinenza riabilitativa logopedica (età evolutiva).",
      tutorSolution: {
        q1: "Nel bambino un deficit della **fase di preparazione orale (permanenza di masticazione verticale 'munching' senza lateralizzazione linguale su molari)** porta in faringe un bolo solido poco coeso, che altera il timing recettoriale (IX-X n.c.) causando **incoordinazione tra spinta faringea e rilasciamento del muscolo cricofaringeo (UES)**.",
        q2: "La **Manometria HRM pediatrica** oggettiva l'incompleto rilasciamento dello sfintere esofageo superiore (**UES IRP 19 mmHg**). La **VFS** mostra ristagno moderato nei seni piriformi (**Yale 3**) e penetrazione alta prontamente espulsa (**PAS 2**, riflessi protettivi presenti).",
        q3: "1) **Training oro-motorio e masticatorio pediatrico** (lateralizzazione linguale con garza/alimenti solubili sui molari per passare dal munching alla masticazione rotatoria); 2) Gradazione **IDDSI 5-6** (solidi morbidi e omogenei); 3) Insegnamento in forma ludica della **doppia deglutizione** e del piccolo sorso di lavaggio.",
        q4: "Indicazioni per famiglia e mensa scolastica: **bandire le doppie consistenze** (es. pastina in brodo liquido o cereali nel latte), privilegiare pietanze morbide ben lubrificate e garantire postura seduta stabile a 90° con poggiapiedi.",
        q5: "In età evolutiva si applica il principio **ALARA (As Low As Reasonably Achievable)** per ridurre l'esposizione alle radiazioni ionizzanti in VFS, utilizzando la **FEES pediatrica** (priva di radiazioni) per i controlli evolutivi."
      }
    }
  },

  {
    id: "AUD-04",
    subject: "Audiologia",
    topic: "Ipoacusia trasmissiva in Età Evolutiva e ricaduta fonologica",
    difficulty: "Base",
    defaultQuestionCount: 3,
    isTrap: false,
    examTags: ["Impedenzometria", "Audiometria"],
    defaultExamTag: "Impedenzometria",
    title: "Ipoacusia Trasmissiva Bilaterale e Semplificazioni Fonologiche in Bambina di 5 Anni",
    patient: {
      name: "V.N.",
      age: 5,
      sex: "F",
      history: "Frequenti episodi di rinite catarrale e ipertrofia adenoidea; inserimento alla scuola dell'infanzia.",
      symptoms: "I genitori e le maestre notano che la bambina chiede spesso 'cosa?', alza il volume dei cartoni animati e omette le consonanti fricative e affricate."
    },
    anamnesi: [
      "Assenza di otalgia acuta o febbre negli ultimi mesi (quadro silente senza dolore acuto).",
      "Linguaggio recettivo adeguato, ma inventario fonetico incompleto con processi di semplificazione (stopping di /f/, /s/ -> /p/, /t/)."
    ],
    bedside: [
      "Otoscopia: membrane timpaniche opacate, ambrate, retratte, con livello idroaereo e scomparsa del triangolo luminoso.",
      "Valutazione logopedica dell'eloquio: distorsione e sostituzione dei fonemi sordi ad alta frequenza e debole energia acustica."
    ],
    instrumentalReports: {
      "Impedenzometria": {
        title: "Impedenzometria Pediatrica (Timpanometria + Riflessi Stapediali)",
        reportText: "Timpanogramma bilaterale **piatto di Tipo B** (assenza totale di picco di compliance da +200 a -400 daPa per versamento endotimpanico siero-mucoso nella cassa). **Riflessi stapediali assenti** bilateralmente.",
        vizData: {
          odAir: [35, 35, 30, 25, 30, 30],
          osAir: [30, 35, 30, 25, 25, 30],
          odBone: [5, 5, 10, 10, 5],
          speechMode: "conductive",
          tympType: "Tipo B Piatto (Versamento OME)",
          reflexes: "Assenti bilateralmente",
          stapedialReflexes: {
            rightEar: { ipsi: "Assenti", contra: "Assenti" },
            leftEar: { ipsi: "Assenti", contra: "Assenti" }
          }
        }
      },
      "Audiometria": {
        title: "Audiometria Comportamentale / Play Audiometry (CPA)",
        reportText: "Alla Play Audiometry condizionata in cuffia: **ipoacusia trasmissiva bilaterale di grado lieve-medio (soglia aerea intorno a 30-35 dB HL)** con via ossea normoacusica (5-10 dB HL) e **gap aereo-osseo di 25-30 dB**.",
        vizData: { odAir: [35, 35, 30, 25, 30, 30], osAir: [30, 35, 30, 25, 25, 30], odBone: [5, 5, 10, 10, 5], speechMode: "conductive", tympType: "Tipo B Piatto", reflexes: "Assenti" }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Fisiopatologia Tubarica e Impatto Fonologico in Età Evolutiva",
        prompt: "Spiega la genesi dell'Otite Media Effusiva (ruolo della Tuba di Eustachio nei bambini) e perché un deficit trasmissivo di 30 dB compromette lo sviluppo fonologico."
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Impedenzometrica (Tipo B) e Play Audiometry",
        prompt: "Interpreta il timpanogramma piatto di Tipo B e il tracciato della Play Audiometry."
      },
      {
        num: 3,
        badge: "Domanda 3 • Piano Riabilitativo Logopedico (Igiene Tubarica + Training Fonologico)",
        prompt: "Imposta l'intervento logopedico: rieducazione tubarica/respiratoria nasale e training percettivo-fonologico sulle coppie minime."
      },
      {
        num: 4,
        badge: "Domanda 4 • Tecnica della Play Audiometry a 5 Anni (Extra Intermedio)",
        prompt: "Perché a 5 anni si utilizza la Conditioned Play Audiometry (CPA) e come si struttura il condizionamento ludico?"
      },
      {
        num: 5,
        badge: "Domanda 5 • Follow-up ORL e Drenaggio Trans-Timpanico (Extra Avanzato)",
        prompt: "Quando è indicato l'intervento ORL di miringotomia con posizionamento di drenaggi trans-timpanici (grommets) e adenoidectomia?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Disfunzione Tuba di Eustachio pediatrica (più corta e orizzontale) + versamento in cassa", terms: ["tuba", "eustachio", "orizzontale", "adenoide", "versamento", "catarro", "orecchio medio"] },
        { label: "Deprivazione uditiva fluttuante e mancata percezione consonanti deboli (/f, s/)", terms: ["fluttuante", "fonologic", "fricative", "30 db", "sussurrat", "discriminazione"] }
      ],
      q2_groups: [
        { label: "Timpanogramma Tipo B (curva piatta) + Gap aereo-osseo trasmissivo", terms: ["tipo b", "piatto", "compliance", "gap", "trasmissiv", "via ossea normale"] }
      ],
      q3_groups: [
        { label: "Lavaggi nasali / Rieducazione tubarica + Training percettivo-fonologico (coppie minime)", terms: ["lavaggi", "soffiare il naso", "tubaric", "autoinsufflazione", "coppie minime", "fonologic", "percettiv"] }
      ],
      q4_groups: [
        { label: "Condizionamento ludico motorio allo stimolo sonoro (Play Audiometry)", terms: ["play", "gioco", "condizionamento", "costruzioni", "anelli"] }
      ],
      q5_groups: [
        { label: "Persistenza OME > 3 mesi bilaterale con impatto linguistico -> Drenaggi trans-timpanici", terms: ["3 mesi", "drenagg", "trans-timpanic", "miringotomia", "adenoidectomia"] }
      ],
      trapExplanation: "Caso pediatrico di pertinenza integrata ORL + Logopedica (rieducazione tubarica e fonologico-percettiva).",
      tutorSolution: {
        q1: "Nel bambino la **Tuba di Eustachio è più corta, beante e orizzontale** (spesso ostruita da ipertrofia adenoidea): il mancato drenaggio crea una pressione negativa e un **versamento siero-mucoso endotimpanico (OME)**. Una soglia di 30-35 dB HL attutisce i fonemi consonantici a bassa energia (/f/, /s/, /ts/), causando un **disturbo fonologico secondario a ipoacusia fluttuante**.",
        q2: "Il **timpanogramma piatto di Tipo B** dimostra l'immobilità del sistema timpano-ossiculare per presenza di liquido incomprimibile nella cassa timpanica; la **Play Audiometry** conferma un'ipoacusia trasmissiva pura con **gap aereo-osseo di 30 dB** e riserva cocleare intatta.",
        q3: "1) **Igiene nasale e rieducazione della funzionalità tubarica** (lavaggi nasali, apprendimento della corretta soffiatura narice per narice, ripristino della respirazione nasale, esercizi di deglutizione/sbadiglio/Otovent su indicazione ORL); 2) **Training percettivo-uditivo e fonologico** (bombardamento uditivo e contrasto in coppie minime *f/p*, *s/t*).",
        q4: "Nella **Conditioned Play Audiometry (CPA)** si addestra la bambina a compiere un atto motorio ludico (es. inserire un birillo o un mattoncino) ogni volta che percepisce il tono puro in cuffia o per via ossea, mantenendo alta l'attenzione.",
        q5: "Secondo le linee guida, se l'OME bilaterale con ipoacusia e ritardo linguistico **persiste oltre i 3 mesi** di vigile attesa e terapia medica/tubarica, l'ORL valuta la **miringotomia con inserzione di drenaggi trans-timpanici (DTT)**."
      }
    }
  },

  {
    id: "ORL-04",
    subject: "Otorinolaringoiatria",
    topic: "Disfonia infantile cronica e sforzo vocale in Età Evolutiva",
    difficulty: "Base",
    defaultQuestionCount: 3,
    isTrap: false,
    examTags: ["Stroboscopia"],
    defaultExamTag: "Stroboscopia",
    title: "Disfonia Infantile Cronica in Bambino di 9 Anni Scambiato per 'Rauco Costituzionale'",
    patient: {
      name: "K.Z.",
      age: 9,
      sex: "M",
      history: "Bambino vivace, pratica calcio a livello agonistico; voce rauca da oltre un anno, peggiore dopo le partite e la ricreazione.",
      symptoms: "Voce costantemente roca e velata, finali di frase afoni, gonfiore delle vene del collo (turgore giugulare) quando chiama i compagni a distanza."
    },
    anamnesi: [
      "I genitori hanno a lungo considerato la voce roca come 'una caratteristica di famiglia', finché l'insegnante di musica ha segnalato l'impossibilità di intonare e i cali di voce.",
      "Abuso vocale quotidiano (urla durante il gioco, imitazione di voci gutturali dei videogiochi)."
    ],
    bedside: [
      "Valutazione GIRBAS: G2 I1 R2 B2 A0 S2; postura in fonazione con antepulsione del mento e ipertono dei muscoli sternocleidomastoidei.",
      "TMF su /a/ ridotto a 5.5 secondi (v.n. per l'età > 10 s); attacco vocale duro sistematico."
    ],
    instrumentalReports: {
      "Stroboscopia": {
        title: "Videolaringostroboscopia Pediatrica (ottica flessibile sottile)",
        reportText: "Presenza di **noduli vocali edematosi bilaterali (kissing nodules)** tra terzo anteriore e terzo medio della glottide membranosa. **Gap glottico a clessidra** in fonazione con iperadduzione compensatoria delle bande ventricolari (false corde). **Onda mucosa presente** bilateralmente.",
        vizData: { lesionType: "nodules", mucosalWave: "Conservata (noduli edematosi reversibili)", glotticClosure: "Gap a clessidra pediatrico + ipertono false corde" }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Peculiarità Anatomiche della Laringe in Età Evolutiva",
        prompt: "Spiega la patogenesi dei noduli infantili e perché nella laringe del bambino il rischio di fonotrauma da urlo è particolarmente elevato."
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica Endoscopica e Comportamentale",
        prompt: "Interpreta il quadro stroboscopico (noduli edematosi, gap a clessidra) e i segni di sforzo (turgore giugulare e TMF 5.5 s)."
      },
      {
        num: 3,
        badge: "Domanda 3 • Terapia Vocale Ludica e Counseling Familiare",
        prompt: "Imposta il trattamento logopedico pediatrico (igiene vocale condivisa, rilassamento corporeo-respiratorio e SOVTE adattati al bambino) spiegando perché la chirurgia non è indicata."
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Fonotrauma / Urlo in laringe infantile (lamina propria immatura e corde corte)", terms: ["fonotrauma", "url", "ipercinesia", "lamina propria", "terzo medio", "infantile", "bambino"] }
      ],
      q2_groups: [
        { label: "Gap a clessidra + Onda mucosa conservata + Sforzo muscolare perilaringeo", terms: ["clessidra", "onda mucosa", "fuga d'aria", "tmf", "sforzo", "false corde"] }
      ],
      q3_groups: [
        { label: "Terapia logopedica ludica (SOVTE con bolle nell'acqua / Lax Vox, igiene vocale familiare) e NO chirurgia in età evolutiva", terms: ["lax vox", "bolle", "cannuccia", "sovte", "igiene vocale", "famiglia", "non chirurg", "pubertà"] }
      ],
      trapExplanation: "Caso pediatrico d'elezione per la terapia logopedica vocale (la fonochirurgia sui noduli in età prepubere è controindicata).",
      tutorSolution: {
        q1: "Nella laringe infantile la **lamina propria non ha ancora completato la differenziazione nei tre strati maturi** (il legamento vocale si definisce fino alla pubertà) e le corde sono più corte: l'abuso vocale ad alta intensità (urla in campo sportivo) genera un violento stress d'impatto al terzo medio-anteriore.",
        q2: "I **noduli edematosi** creano un **gap a clessidra** con dispersione aerea (TMF ridotto a 5.5 s); per compensare la fuga d'aria il bambino attiva la muscolatura estrinseca del collo (turgore giugulare) e le false corde. L'**onda mucosa conservata** conferma la piena reversibilità.",
        q3: "In età evolutiva **la microfonochirurgia per i noduli è controindicata** (rischio di cicatrici sul legamento in maturazione e altissima recidiva). Il trattamento è **esclusivamente logopedico e comportamentale**: 1) Contratto ludico di **igiene vocale** (fischietto/avvicinarsi invece di urlare, idratazione); 2) Giochi di **accordanza pneumofonica**; 3) **SOVTE pediatrici** (soffiare sonorizzando con cannuccia in bottiglietta d'acqua - *Lax Vox* con le bolle, lip-trill)."
      }
    }
  },

  {
    id: "DIAG-04",
    subject: "Diagnostica per Immagini",
    topic: "Stridore inspiratorio congenito e disfagia del lattante alla FEES",
    difficulty: "Avanzato",
    defaultQuestionCount: 5,
    isTrap: false,
    examTags: ["FEES", "VFS"],
    defaultExamTag: "FEES",
    title: "Stridore Inspiratorio Congenito e Tosse durante la Poppata in Lattante di 8 Mesi",
    patient: {
      name: "B.A.",
      age: 1,
      sex: "F",
      history: "Lattante di 8 mesi (indicata come 1 anno in anagrafica) con stridore inspiratorio presente dalla nascita, accentuato durante il pianto e la poppata.",
      symptoms: "Interruzioni frequenti della suzione per riprendere fiato ('fame d'aria'), tosse occasionale col latte e rigurgiti."
    },
    anamnesi: [
      "Crescita ponderale lievemente rallentata nell'ultimo mese; i genitori riferiscono poppate lunghe ed estenuanti (> 40 minuti).",
      "Stridore che migliora quando la piccola è tenuta in posizione prona o sul fianco."
    ],
    bedside: [
      "Osservazione della poppata al biberon: incoordinazione della sequenza Suzione-Deglutizione-Respirazione (S-D-R 1:1:1 alterata dopo 3-4 suzioni consecutive).",
      "Lieve rientramento giugulare sotto sforzo di suzione; saturazione O2 basale 98% (scende a 94% se il flusso della tettarella è troppo rapido)."
    ],
    instrumentalReports: {
      "FEES": {
        title: "FEES Pediatrica durante Allattamento (Breastfeeding / Bottle FEES)",
        reportText: "Epiglottide conformata ad **'omega' (Ω)** con **pliche ari-epiglottiche corte** e prolasso inspiratorio anteromediale della mucosa sovra-aritenoidea. Durante la suzione continua di latte liquido si osserva penetrazione intralaringea sovraglottica per fatica respiratoria (PAS 3), che **scompare completamente (PAS 1) applicando il Paced Bottle Feeding in decubito semiseduto laterale con tettarella a flusso lento**.",
        normativeReference: "PAS 1 (assenza di penetrazione/aspirazione); pervietà dinamica sovraglottica in inspirazione",
        vizData: { pasScore: 3, yaleValleculae: 2, yalePyriform: 1, findingSummary: "Epiglottide a Ω e prolasso sovra-aritenoideo • PAS 3 -> Con Paced Feeding: PAS 1" }
      },
      "VFS": {
        title: "VFS Pediatrica con Tettarella a Flusso Controllato",
        reportText: "Con tettarella standard: scivolamento rapido del bolo durante il tentativo inspiratorio con penetrazione alta (PAS 3). Con flusso lento e pause ritmiche (pacing): ottima protezione delle vie aeree (PAS 1).",
        vizData: { pasScore: 3, yaleValleculae: 1, yalePyriform: 1, findingSummary: "VFS Lattante: Efficacia immediata di Tettarella Slow-Flow + Pacing" }
      }
    },
    questions: [
      {
        num: 1,
        badge: "Domanda 1 • Fisiopatologia della Laringomalacia e Coordinazione S-D-R",
        prompt: "Spiega perché la laringomalacia interferisce con la sequenza Suzione-Deglutizione-Respirazione (S-D-R) durante la poppata."
      },
      {
        num: 2,
        badge: "Domanda 2 • Semeiotica della FEES Pediatrica (Epiglottide a Omega)",
        prompt: "Interpreta i reperti endoscopici della laringomalacia e il significato della prova terapeutica eseguita durante la FEES/VFS."
      },
      {
        num: 3,
        badge: "Domanda 3 • Piano di Gestione Alimentare (Paced Bottle Feeding e Postura)",
        prompt: "Descrivi le strategie logopediche immediate per mettere in sicurezza la poppata (scelta della tettarella, pacing esterno e postura)."
      },
      {
        num: 4,
        badge: "Domanda 4 • Sinergia tra Laringomalacia e Reflusso Gastroesofageo (Extra Intermedio)",
        prompt: "Perché la laringomalacia si associa quasi sempre a reflusso faringo-laringeo (RFL) e come si alimentano a vicenda?"
      },
      {
        num: 5,
        badge: "Domanda 5 • Criteri per la Sovraglottoplastica Chirurgica (Extra Avanzato)",
        prompt: "In quali casi severi di laringomalacia (Red Flags) il trattamento conservativo non basta e serve la sovraglottoplastica endoscopica ORL?"
      }
    ],
    rubric: {
      q1_groups: [
        { label: "Collasso inspiratorio strutture sovraglottiche (epiglottide a omega / pliche ariepiglottiche)", terms: ["laringomalacia", "collasso", "sovraglottic", "omega", "ariepiglottic", "inspiratori"] },
        { label: "Incoordinazione Suzione-Deglutizione-Respirazione (apnea deglutitoria)", terms: ["suzione", "respirazione", "coordinazione", "apnea", "fatica"] }
      ],
      q2_groups: [
        { label: "Penetrazione da fatica (PAS 3) risolta (PAS 1) con Paced Feeding e flusso lento", terms: ["pas 3", "pas 1", "paced", "pacing", "flusso lento", "slow flow"] }
      ],
      q3_groups: [
        { label: "Paced Bottle Feeding (pause ogni 3-4 suzioni) + Tettarella flusso lento + Postura semiseduta/laterale", terms: ["paced", "pause", "tettarella", "flusso lento", "laterale", "semisedut", "addens"] }
      ],
      q4_groups: [
        { label: "Pressione intratoracica negativa inspiratoria che favorisce il reflusso acido ed edema", terms: ["reflusso", "pressione negativa", "edema", "acido"] }
      ],
      q5_groups: [
        { label: "Sovraglottoplastica se arresto di crescita (failure to thrive), cianosi o apnee severe", terms: ["sovraglottoplastica", "crescita", "cianosi", "apnee", "desaturazione"] }
      ],
      trapExplanation: "Caso pediatrico gestibile con intervento logopedico di Paced Feeding e postura (poiché in FEES/VFS il compenso azzera la penetrazione a PAS 1), monitorando la crescita col pediatra/ORL.",
      tutorSolution: {
        q1: "Nella **laringomalacia** il collasso inspiratorio delle strutture sovraglottiche aumenta il lavoro respiratorio: durante la poppata la lattante non riesce a sostenere l'**apnea deglutitoria** dentro la sequenza **Suzione-Deglutizione-Respirazione (1:1:1)**, finendo per inspirare mentre il latte è ancora in ipofaringe.",
        q2: "La **FEES** mostra i segni tipici (**epiglottide a omega Ω, pliche ari-epiglottiche corte e prolasso aritenoideo**) e documenta che la penetrazione (**PAS 3**) si azzera completamente (**PAS 1**) regolando dall'esterno il ritmo e il flusso.",
        q3: "1) **Paced Bottle Feeding** (inclinare il biberon ogni 3-4 suzioni per offrire una pausa respiratoria guidata); 2) **Tettarella a flusso lento (Slow-Flow)**; 3) **Postura in decubito laterale elevato (Elevated Side-Lying)** o semiseduta ben allineata.",
        q4: "L'ostruzione inspiratoria genera una forte **pressione negativa intratoracica** che 'aspira' il contenuto gastrico in esofago e faringe (**Reflusso Faringo-Laringeo**); l'acido a sua volta gonfia la mucosa aritenoidea peggiorando il collasso.",
        q5: "Si ricorre alla **sovraglottoplastica laser endoscopica** (sezione delle pliche ari-epiglottiche corte) nel 10-15% dei casi con **arresto della crescita (failure to thrive), episodi di cianosi/ALTE, desaturazioni severe o cor pulmonale**."
      }
    }
  }
];

// Arricchimento metadati clinici:
// 1) Fascia d'Età (Età Evolutiva / Adulto / Anziano)
// 2) Ambito Funzionale Neutro (Anti-Spoiler per la pagina principale, dove casi riabilitativi e casi di Esclusiva Pertinenza Medica coesistono)
// 3) Obiettivo Terapeutico Specifico (visibile solo nello Storico Casi Svolti dentro Statistiche)
// 4) Definizioni & Manovre Cliniche (che popolano progressivamente la Repository dello studente man mano che risolve i casi)
(function enrichClinicalCasesMetadata() {
  const CASE_META_MAP = {
    "DEG-01": {
      neutralDomain: "Fase Oro-Faringea & Protezione Vie Aeree",
      neutralFocus: "Gestione innesco deglutitorio e tenuta ai liquidi",
      unlockedGoal: "Postura a capo flesso (Chin-Tuck), addensanti (IDDSI 2-3) e stimolazione termico-tattile dei pilastri palatini",
      definitions: [
        {
          id: "def-chintuck",
          term: "Postura a Capo Flesso (Chin-Tuck)",
          category: "Manovre & Posture",
          definition: "Flessione anteriore del capo durante la deglutizione: amplia lo spazio vallecolare, spinge posteriormente la base della lingua e l'epiglottide restringendo l'adito laringeo; elettiva nel ritardo d'innesco del riflesso faringeo e ridotto sigillo glossopalatale."
        },
        {
          id: "def-pas",
          term: "Penetration-Aspiration Scale (PAS di Rosenbek)",
          category: "Segni Strumentali & Scale",
          definition: "Scala validata a 8 punti (FEES/VFS) che quantifica la profondità di ingresso del bolo nelle vie aeree (Penetrazione = gradi 2–5 sopra o fino alle corde vocali; Aspirazione = gradi 6–8 sotto il piano glottico) e l'efficacia del riflesso di espulsione."
        }
      ]
    },
    "DEG-02": {
      neutralDomain: "Propulsione Faringea & Dinamica Sfinteriale",
      neutralFocus: "Transito ipofaringeo, gestione seni piriformi e sfinteri",
      unlockedGoal: "Manovra di Mendelsohn, Esercizio di Shaker/CTAR e rotazione del capo verso il lato leso (SX) mantenendo SNG",
      definitions: [
        {
          id: "def-mendelsohn",
          term: "Manovra di Mendelsohn",
          category: "Manovre & Posture",
          definition: "Manovra deglutitoria volontaria che consiste nel mantenere il complesso io-laringeo in massima elevazione antero-superiore per 2–3 secondi durante l'atto: prolunga la trazione meccanica sul muscolo cricofaringeo e la durata di apertura dello sfintere esofageo superiore (UES)."
        },
        {
          id: "def-shaker",
          term: "Esercizio di Shaker / CTAR",
          category: "Manovre & Posture",
          definition: "Esercizio isometrico e isotonico di rinforzo della muscolatura sopraioidea (genioioideo, miloioideo, digastrico anteriore, tiroioideo) per potenziare l'escursione antero-superiore io-laringea e l'apertura meccanica dell'UES."
        },
        {
          id: "def-ues-irp",
          term: "UES IRP (Integrated Relaxation Pressure)",
          category: "Segni Strumentali & Scale",
          definition: "Parametro della Manometria ad Alta Risoluzione (HRM) che misura la pressione residua dello sfintere esofageo superiore durante il suo rilasciamento deglutitorio (v.n. < 12 mmHg nell'adulto); valori elevati indicano ipertono o mancata apertura cricofaringea."
        }
      ]
    },
    "DEG-03": {
      neutralDomain: "Propulsione Faringea & Dinamica Sfinteriale",
      neutralFocus: "Valutazione transito faringo-esofageo e tenuta sfinteriale",
      unlockedGoal: "🩺 Esclusiva Pertinenza Medica / Chirurgica: Invio urgente al Gastroenterologo per EGDS e trattamento Acalasia Esofagea (LES)",
      definitions: [
        {
          id: "def-acalasia",
          term: "Acalasia Esofagea & Segno del 'Becco d'Uccello'",
          category: "Fisiopatologia & Red Flags",
          definition: "Patologia motoria primitiva della muscolatura liscia esofagea (degenerazione del plesso di Auerbach) caratterizzata da aperistalsi del corpo esofageo e mancato rilasciamento dello Sfintere Esofageo Inferiore (LES), con stenosi cardiale radiologica a 'bird's beak'. Di esclusiva competenza gastroenterologica/chirurgica."
        }
      ]
    },
    "DEG-04": {
      neutralDomain: "Propulsione Faringea & Dinamica Sfinteriale",
      neutralFocus: "Coordinazione oro-faringo-sfinteriale con boli solidi in età evolutiva",
      unlockedGoal: "Training masticatorio rotatorio pediatrico, adattamento IDDSI 5–6, doppia deglutizione ludica ed eliminazione doppie consistenze",
      definitions: [
        {
          id: "def-munching",
          term: "Pattern Masticatorio Verticale ('Munching') vs Rotatorio",
          category: "Fisiopatologia & Red Flags",
          definition: "In età evolutiva, la persistenza di movimenti mandibolari puramente verticali senza lateralizzazione linguale del bolo sui molari produce un bolo solido mal coeso, che altera il timing di apertura dello sfintere esofageo superiore."
        }
      ]
    },
    "AUD-01": {
      neutralDomain: "Funzione Uditiva, Tubarica & Percettiva",
      neutralFocus: "Inquadramento soglia audiometrica, impedenza e discriminazione",
      unlockedGoal: "Indirizzo otochirurgico (Stapedotomia/Stapedoplastica) o audioprotesico; riserva cocleare integra (vocale 100%)",
      definitions: [
        {
          id: "def-carhart",
          term: "Tacca di Carhart (2000 Hz) & Timpanogramma Tipo As",
          category: "Segni Strumentali & Scale",
          definition: "Deflessione apparente della via ossea intorno a 2000 Hz (15–25 dB) tipica dell'otosclerosi per perdita della risonanza inerziale della catena ossiculare anchilosata nella finestra ovale, associata a timpanogramma a compliance ridotta (Tipo As)."
        },
        {
          id: "def-willis",
          term: "Paracusis Willisii (Paracusia di Willis)",
          category: "Fisiopatologia & Red Flags",
          definition: "Fenomeno per cui il paziente con ipoacusia trasmissiva pura (es. otosclerosi) comprende meglio la voce negli ambienti rumorosi, poiché il deficit sulle basse frequenze attenua il rumore di fondo mentre l'interlocutore alza la voce per effetto Lombard."
        }
      ]
    },
    "AUD-02": {
      neutralDomain: "Funzione Uditiva, Tubarica & Percettiva",
      neutralFocus: "Discriminazione verbale nel rumore e adattamento uditivo",
      unlockedGoal: "Training uditivo percettivo (coppie minime consonantiche acute, ascolto nel rumore SNR) e taratura compressione WDRC con audioprotesista",
      definitions: [
        {
          id: "def-recruitment",
          term: "Recruitment Cocleare & Test di Metz",
          category: "Segni Strumentali & Scale",
          definition: "Anormale crescita della sensazione sonora per danno delle Cellule Ciliate Esterne (CCE) con restringimento del campo dinamico. All'impedenzometria è oggettivato dal Test di Metz positivo (riflesso stapediale evocato a < 60 dB sopra la soglia tonale)."
        }
      ]
    },
    "AUD-03": {
      neutralDomain: "Funzione Uditiva, Tubarica & Percettiva",
      neutralFocus: "Analisi simmetria uditiva, resa vocale e tenuta neurale",
      unlockedGoal: "🩺 Esclusiva Pertinenza Medica / Specialistica: Invio urgente per RM encefalo/APC con Gadolinio (sospetto Schwannoma VIII n.c.)",
      definitions: [
        {
          id: "def-rollover",
          term: "Fenomeno di Roll-Over Vocale & Reflex Decay",
          category: "Segni Strumentali & Scale",
          definition: "Crollo paradosso dell'intelligibilità all'audiometria vocale ad alte intensità di stimolazione, associato a rapido esaurimento del riflesso stapediale (Reflex Decay > 50% in 5 s): segni patognomonici di sofferenza retrococleare dell'VIII nervo cranico."
        }
      ]
    },
    "AUD-04": {
      neutralDomain: "Funzione Uditiva, Tubarica & Percettiva",
      neutralFocus: "Funzionalità timpano-tubarica e inventario fonologico in età evolutiva",
      unlockedGoal: "Rieducazione tubarica/igiene nasale + training percettivo-fonologico su coppie minime (fricative/occlusive)",
      definitions: [
        {
          id: "def-cpa-tympb",
          term: "Timpanogramma Piatto (Tipo B) & Play Audiometry (CPA)",
          category: "Segni Strumentali & Scale",
          definition: "Il timpanogramma di Tipo B (curva piatta senza picco di compliance) indica versamento endotimpanico nell'orecchio medio (OME). In età prescolare si associa alla Conditioned Play Audiometry (condizionamento ludico motorio allo stimolo sonoro)."
        }
      ]
    },
    "ORL-01": {
      neutralDomain: "Funzione Glottica, Vocale & Pneumofonica",
      neutralFocus: "Valutazione vibrazione cordale, chiusura glottica e bilancio fonatorio",
      unlockedGoal: "Igiene vocale, ripristino accordo pneumofonico costo-diaframmatico ed esercizi a tratto vocale semi-occluso (SOVTE)",
      definitions: [
        {
          id: "def-sovte",
          term: "Esercizi a Tratto Vocale Semi-Occluso (SOVTE / Lax Vox)",
          category: "Manovre & Posture",
          definition: "Esercizi fonatori (tubicino in acqua Lax Vox, trilli labiali/linguali, humming) che generano un'impedenza acustica retrograda sopraglottica: abbassano la Pressione di Soglia Fonatoria (PTP) e fanno vibrare i bordi cordali con minimo stress da collisione."
        }
      ]
    },
    "ORL-02": {
      neutralDomain: "Funzione Glottica, Vocale & Pneumofonica",
      neutralFocus: "Competenza sfinterica glottica, tenuta fonatoria e gestione flussi",
      unlockedGoal: "Riabilitazione vocale precoce di adduzione controllata (glissandi, SOVTE, manipolazione laringea) e rotazione capo a SX ai liquidi",
      definitions: [
        {
          id: "def-wagner",
          term: "Paralisi Ricorrenziale & Ruolo del Muscolo Cricotiroideo",
          category: "Fisiopatologia & Red Flags",
          definition: "La lesione del nervo laringeo inferiore (ricorrente) paralizza i muscoli intrinseci omolaterali risparmiando il muscolo cricotiroideo (innervato dal nervo laringeo superiore), che mantiene la corda tesa in posizione paramediana."
        }
      ]
    },
    "ORL-03": {
      neutralDomain: "Funzione Glottica, Vocale & Pneumofonica",
      neutralFocus: "Inquadramento morfodinamico cordale e onda mucosa in disfonia persistente",
      unlockedGoal: "🩺 Esclusiva Pertinenza Medica / Specialistica: Divieto di terapia vocale pre-biopsia; invio urgente a Microlaringoscopia + Biopsia e TC",
      definitions: [
        {
          id: "def-silenzio-strobo",
          term: "Silenzio Stroboscopico & Otalgia Riflessa (Nervo di Arnold)",
          category: "Fisiopatologia & Red Flags",
          definition: "L'assenza focale o totale dell'onda mucosa in videolaringostroboscopia indica infiltrazione neoplastica del legamento e del muscolo vocale (Red Flag oncologica). L'otalgia riflessa a timpano integro è mediata dal ramo auricolare del vago (X n.c.)."
        }
      ]
    },
    "ORL-04": {
      neutralDomain: "Funzione Glottica, Vocale & Pneumofonica",
      neutralFocus: "Gestione dell'ipercinesia fonatoria e dell'accordo pneumofonico in età evolutiva",
      unlockedGoal: "Terapia vocale comportamentale e ludica pediatrica (SOVTE con bolle/cannuccia, igiene vocale familiare); chirurgia controindicata",
      definitions: [
        {
          id: "def-lamina-ped",
          term: "Immaturità della Lamina Propria Cordale in Età Evolutiva",
          category: "Fisiopatologia & Red Flags",
          definition: "Nel bambino la differenziazione trilaminare della lamina propria e del legamento vocale si completa solo con la pubertà: perciò i noduli vocali infantili si trattano esclusivamente con logopedia ludica-comportamentale e mai con microfonochirurgia."
        }
      ]
    },
    "DIAG-01": {
      neutralDomain: "Fase Oro-Faringea & Protezione Vie Aeree",
      neutralFocus: "Analisi comparata VFS/FEES/HRM della propulsione linguale e detersione",
      unlockedGoal: "Deglutizione Forzata (Effortful Swallow), Manovra di Masako (a secco), esercizi isometrici linguali e alternanza liquido-solido",
      definitions: [
        {
          id: "def-masako-effortful",
          term: "Manovra di Masako (Tongue-Hold) vs Deglutizione Forzata",
          category: "Manovre & Posture",
          definition: "La Manovra di Masako si esegue solo a secco (saliva) trattenendo l'apice linguale tra gli incisivi per allenare la protrusione compensatoria del costrittore faringeo superiore; la Deglutizione Forzata (Effortful Swallow) si esegue col bolo spingendo con forza il dorso linguale contro il palato per svuotare le vallecole."
        },
        {
          id: "def-yale",
          term: "Yale Pharyngeal Residue Severity Rating Scale",
          category: "Segni Strumentali & Scale",
          definition: "Scala anatomo-funzionale a 5 gradi (1 = assente, 2 = traccia, 3 = lieve, 4 = moderato, 5 = severo fino al bordo epiglottico/aritenoideo) utilizzata in FEES e VFS per quantificare separatamente il ristagno nelle vallecole e nei seni piriformi."
        }
      ]
    },
    "DIAG-02": {
      neutralDomain: "Propulsione Faringea & Dinamica Sfinteriale",
      neutralFocus: "Integrazione HRM e VFS nella debolezza contrattile faringea",
      unlockedGoal: "Frazionamento dei pasti (risparmio energetico), consistenze semisolide lubrificate (IDDSI 4) e deglutizioni cicliche; evitare sovraccarico muscolare",
      definitions: [
        {
          id: "def-cautela-miopatia",
          term: "Gestione dell'Esauribilità Muscolare nelle Miopatie / SLA",
          category: "Fisiopatologia & Red Flags",
          definition: "Nelle miopatie infiammatorie (polimiosite) e nelle malattie del motoneurone gli esercizi di rinforzo ad alta resistenza sono controindicati perché causano danno di fibra e fatica precoce: si privilegiano pasti piccoli e frequenti e compensi a risparmio energetico."
        }
      ]
    },
    "DIAG-03": {
      neutralDomain: "Funzione Glottica, Vocale & Pneumofonica",
      neutralFocus: "Valutazione pervietà glottica, dinamica respiratoria e fonazione",
      unlockedGoal: "🩺 Esclusiva Pertinenza Medica / Specialistica: Stop seduta e invio immediato in PS/ORL per paralisi cordale bilaterale in adduzione (rima < 2 mm)",
      definitions: [
        {
          id: "def-gerhardt-venturi",
          term: "Sindrome di Gerhardt (Paralisi Bilaterale in Adduzione) & Effetto Venturi",
          category: "Fisiopatologia & Red Flags",
          definition: "Paralisi bilaterale dei muscoli Cricoaritenoidei Posteriori (unici abduttori della glottide): le corde restano vicine sulla linea mediana (voce conservata ma stridore e dispnea inspiratoria critica peggiorata dal risucchio pressorio di Bernoulli/Venturi)."
        }
      ]
    },
    "DIAG-04": {
      neutralDomain: "Fase Oro-Faringea & Protezione Vie Aeree",
      neutralFocus: "Coordinazione Suzione-Deglutizione-Respirazione in epoca neonatale/lattante",
      unlockedGoal: "Paced Bottle Feeding (pause guidate ogni 3–4 suzioni), tettarella a flusso lento (Slow-Flow) e postura in decubito laterale elevato",
      definitions: [
        {
          id: "def-paced-feeding",
          term: "Paced Bottle Feeding & Sequenza S-D-R nella Laringomalacia",
          category: "Manovre & Posture",
          definition: "Tecnica di alimentazione guidata nel lattante con incoordinazione Suzione-Deglutizione-Respirazione: l'operatore/genitore inclina ritmicamente il biberon con tettarella a flusso lento ogni 3–4 suzioni per garantire la pausa inspiratoria ed evitare penetrazione da fatica."
        }
      ]
    }
  };

// ============================================================================
  // DATABASE VERSIONE SEMPLIFICATA (DIDATTICA ED EQUILIBRATA) PER I 16 CASI
  // Via di mezzo tra il linguaggio tecnico formale e il discorsivo puro:
  // espone la clinica in modo chiaro, fluido e didattico con terminologia corretta.
  // ============================================================================
  window.DISCURSIVE_CASES_DATA = {
    "DEG-01": {
      history: "Paziente maschio di 74 anni ricoverato da 5 giorni per ictus ischemico nell'emisfero cerebrale destro (territorio dell'arteria cerebrale media). In anamnesi presenta ipertensione arteriosa e fibrillazione atriale in terapia anticoagulante orale; condizioni generali stabili e vigili.",
      symptoms: "Riferisce comparsa di tosse frequente ogni volta che assume liquidi (acqua naturale); non lamenta invece difficolta nella deglutizione di consistenze semisolide o morbide come puree e budini.",
      anamnesi: [
        "Paziente sveglio, orientato nel tempo e nello spazio, collaborante durante le prove (GCS 15).",
        "Alimentazione orale con liquidi liberi cautelativamente sospesa dal personale medico per prevenire aspirazioni.",
        "Non presenta febbre, i parametri respiratori sono stabili con saturazione al 97% in aria ambiente."
      ],
      bedside: [
        "Esame dei nervi cranici: lieve asimmetria facciale inferiore a sinistra (VII n.c.) e minima deviazione linguale alla protrusione senza deficit di forza (XII n.c.).",
        "Motilita del velo palatino conservata in fonazione (/a/); modesta riduzione della sensibilita tattile sull'emifaringe sinistra (IX n.c.).",
        "Prova di deglutizione dell'acqua (5 ml): comparsa di voce gorgogliante ('wet voice') e colpo di tosse riflesso dopo circa 2 secondi.",
        "Prova con acqua gelificata (consistenza semisolida IDDSI 4): deglutizione efficace in un unico tempo, senza tosse e con voce pulita."
      ],
      instrumentalReports: {
        "FEES": "All'esame endoscopico transnasale con bolo liquido colorato (5 ml), si evidenzia una caduta precoce del liquido nelle vallecole e nei seni piriformi prima dell'innesco del riflesso faringeo (spillage prematuro), con penetrazione nel vestibolo laringeo sopra le corde vocali (PAS 3) che innesca tosse riflessa. Con il semisolido (IDDSI 4) l'innesco e tempestivo, senza ristagni ne penetrazioni (PAS 1).",
        "VFS": "La videofluoroscopia conferma il ritardo di innesco del riflesso faringeo (circa 1.8 secondi) con discesa prematura del liquido prima della chiusura laringea; l'elevazione io-laringea e l'apertura dello sfintere esofageo superiore rientrano nei limiti della norma.",
        "Manometria-HRM": "Il tracciato manometrico ad alta risoluzione registra pressioni propulsive valide sia a livello della base linguale che dei costrittori faringei, con regolare caduta pressoria e rilasciamento dello sfintere esofageo superiore (UES)."
      }
    },
    "DEG-02": {
      history: "Paziente maschio di 59 anni colpito 10 giorni fa da infarto bulbare dorso-laterale sinistro (territorio dell'arteria cerebellare postero-inferiore PICA). Al momento e nutrito mediante sondino naso-gastrico a causa dell'impossibilita di alimentarsi per os.",
      symptoms: "Totale incapacita di deglutire sia solidi che liquidi, con rigurgito immediato verso il naso e la faringe. Presenta difficolta a gestire le secrezioni orali con scialorrea continua e voce marcatamente soffiata e ipofonica.",
      anamnesi: [
        "Nutrizione enterale esclusiva tramite sondino naso-gastrico dal ricovero in neurologia.",
        "Presenza di sindrome di Claude Bernard-Horner a sinistra (ptosi palpebrale e miosi) associata a vertigini e atassia.",
        "Assenza di tosse efficace e tosse riflessa quando le secrezioni scendono nelle vie aeree, indice di deafferentazione della sensibilita laringo-faringea."
      ],
      bedside: [
        "Deficit bulbare multiplo: il velo palatino non si solleva a sinistra e la corda vocale sinistra e immobile in posizione paramediana.",
        "Cospicuo ristagno salivare nelle docce faringee e nei seni piriformi che il paziente non avverte a causa dell'anestesia faringea sinistra.",
        "Alla somministrazione di minima quantita di consistenza semisolida: il bolo ristagna in faringe senza progressione; il paziente non manifesta tosse, ma il respiro diviene umido con voce gorgogliante (aspirazione silente)."
      ],
      instrumentalReports: {
        "FEES": "L'endoscopia documenta abbondante ristagno salivare schiumoso nel seno piriforme sinistro. Durante la deglutizione si osserva la mancata apertura dello sfintere esofageo superiore, con conseguente traboccamento del bolo nelle vie aeree attraverso la glottide aperta (PAS 8), in assenza di riflesso di tosse (aspirazione silente).",
        "VFS": "La videofluoroscopia mostra contrazione dei muscoli faringei ma mancata apertura del segmento cricofaringeo. Il bolo non riesce a entrare nell'esofago e rifluisce massivamente in trachea verso i polmoni senza tosse di difesa.",
        "Manometria-HRM": "La manometria evidenzia mancato rilasciamento dello sfintere esofageo superiore (elevata pressione residua UES IRP) associato a una marcata incoordinazione faringo-sfinterica di origine bulbare."
      }
    },
    "DEG-03": {
      history: "Paziente di 66 anni che riferisce comparsa insidiosa di disfagia da circa 6 mesi, inizialmente limitata ai cibi solidi e successivamente estesa anche ai liquidi, accompagnata da una perdita di peso non intenzionale di 9 kg.",
      symptoms: "Sensazione di arresto del bolo a livello retrosternale diversi secondi dopo la deglutizione. Riferisce rigurgiti notturni sul cuscino di cibo non digerito e privo di acidita consumato molte ore prima, con alitosi persistente.",
      anamnesi: [
        "Marcato calo ponderale negli ultimi mesi senza modifiche volontarie della dieta.",
        "Assenza di deficit neurologici focali; nessun pregresso evento cerebrovascolare.",
        "L'assunzione di bevande fredde o gassate accentua la sensazione di costrizione e arresto toracico."
      ],
      bedside: [
        "Esame dei nervi cranici e delle strutture orali del tutto integro, con motilita linguale e velare normale.",
        "I tempi di innesco e transito oro-faringeo sono rapidi e privi di tosse o penetrazioni laringee.",
        "La difficolta lamentata insorge esclusivamente dopo il passaggio faringeo, quando il bolo raggiunge il tratto esofageo, inducendo il paziente a bere ripetutamente per facilitare la discesa."
      ],
      instrumentalReports: {
        "FEES": "L'indagine endoscopica delle alte vie digestive e aeree e del tutto negativa: ipofaringe e laringe sono integre, prive di ristagni salivari o anomalie di chiusura glottica.",
        "VFS": "La radiografia con bario mostra un regolare transito faringeo, ma a livello dell'esofago medio-distale si apprezza una marcata dilatazione con ristagno di bario e un tipico restringimento distale a 'becco d'uccello' a livello della giunzione gastro-esofagea.",
        "Manometria-HRM": "Il tracciato manometrico esofageo rileva assenza di peristalsi propulsiva nel corpo esofageo e mancato rilasciamento dello sfintere esofageo inferiore (LES)."
      }
    },
    "AUD-01": {
      history: "Donna di 34 anni con familiarita materna per ipoacusia in eta giovanile. Riferisce un progressivo peggioramento dell'udito notato in particolare durante e dopo la seconda gravidanza.",
      symptoms: "Ipoacusia bilaterale a prevalenza destra, associata ad acufene continuo di tonalita grave. Riferisce di comprendere meglio la voce di conversazione in contesti rumorosi rispetto agli ambienti silenziosi (paracusis Willisii).",
      anamnesi: [
        "Storia familiare confermata di ipoacusia trasmissiva giovanile femminile.",
        "Nessun pregresso trauma acustico, infezione all'orecchio medio o assunzione di farmaci ototossici.",
        "Non lamenta otalgia ne secrezioni dal condotto uditivo."
      ],
      bedside: [
        "Otoscopia bilaterale: membrane timpaniche integre, trasparenti, con cono di luce presente e assenza di versamento o flogosi.",
        "Prove con diapason (512 Hz): test di Rinne negativo bilateralmente (la vibrazione ossea sul mastoide e percepita piu a lungo di quella aerea), e test di Weber lateralizzato verso l'orecchio destro piu ipoacusico, indicando una componente trasmissiva."
      ],
      instrumentalReports: {
        "PTA": "L'audiometria tonale liminare evidenzia un'ipoacusia trasmissiva bilaterale con marcato divario aria-osso (gap aereo-osseo) e una caratteristica caduta selettiva della via ossea a 2000 Hz (intaglio di Carhart), tipica della fissita della staffa.",
        "Timpanometria": "Timpanogramma con picco di pressione nei limiti di norma ma complianza ridotta (curva di tipo As), causata dall'irrigidimento della catena ossiculare nell'orecchio medio.",
        "Reflessometria": "I riflessi stapediali acustici risultano bilateralmente assenti sia per via ipsilaterale che controlaterale per anchilosi stapedio-ovalare."
      }
    },
    "AUD-02": {
      history: "Paziente maschio di 68 anni, pensionato, con storia di esposizione decennale a rumore industriale in officina meccanica. Da tre settimane ha iniziato a utilizzare protesi acustiche bilaterali.",
      symptoms: "Lamenta di percepire i suoni ma di non distinguere le parole ('sento che parlano ma confondo le consonanti'), soprattutto in presenza di rumore di fondo o a tavola. Riferisce inoltre fastidio doloroso e intolleranza per i rumori intensi improvvisi.",
      anamnesi: [
        "Calo uditivo graduale e simmetrico insorto negli ultimi 8-10 anni.",
        "Esposizione professionale a rumori continui senza dispositivi di protezione individuale in eta giovanile.",
        "Non sono presenti episodi di vertigine oggettiva o disturbi dell'equilibrio."
      ],
      bedside: [
        "Otoscopia normale ad ambo i lati, membrane timpaniche conformi per l'eta.",
        "Alla prova con voce sussurrata confonde frequentemente i fonemi ad alta frequenza (/s/, /f/, /t/).",
        "Marcata reazione di fastidio a stimoli sonori anche solo moderatamente elevati, indicativa di fenomeno del recruitment cocleare."
      ],
      instrumentalReports: {
        "PTA": "Audiometria tonale che evidenzia un'ipoacusia neurosensoriale bilaterale e simmetrica, con progressiva caduta della sensibilita sulle frequenze acute (dai 2000 agli 8000 Hz).",
        "Timpanometria": "Timpanogramma perfettamente conservato con regolare elasticita timpano-ossiculare e normale pressione timpanica (curva di tipo A).",
        "Vocale": "L'audiometria vocale mostra una curva di articolazione con caduta significativa della discriminazione verbale quando il test viene eseguito con rumore di fondo competitivo."
      }
    },
    "AUD-03": {
      history: "Paziente di 47 anni che presenta ipoacusia progressiva unilaterale all'orecchio destro da circa 8 mesi, accompagnata da acufene continuo omolaterale ad alta frequenza e modesta instabilita durante la marcia.",
      symptoms: "Difficolta nella localizzazione spaziale dei suoni e totale incapacita di comprendere le conversazioni al telefono con l'orecchio destro, che peggiora paradossalmente alzando il volume.",
      anamnesi: [
        "Perdita uditiva rigorosamente asimmetrica e monolaterale a carico del lato destro.",
        "Non riferisce traumi cranici ne episodi infettivi acuti a carico dell'orecchio.",
        "Riferisce occasionale sensazione di lieve parestesia o intorpidimento della guancia destra."
      ],
      bedside: [
        "Otoscopia del tutto normale bilateralmente.",
        "Alla marcia a occhi chiusi (test di Romberg e Fukuda) si apprezza una lieve deviazione verso il lato destro.",
        "Il riflesso corneale destro risulta lievemente meno vivace rispetto al sinistro."
      ],
      instrumentalReports: {
        "PTA": "L'audiometria tonale conferma un'ipoacusia neurosensoriale asimmetrica a destra. L'audiometria vocale documenta un grave fenomeno di roll-over: incrementando l'intensita vocale oltre i 70 dB la percentuale di riconoscimento delle parole crolla drasticamente, segno di sofferenza retrococleare del tronco nervoso.",
        "ABR": "I potenziali evocati uditivi del tronco encefalico (ABR) mostrano un marcato ritardo dell'intervallo inter-onda I-V e un allungamento della latenza dell'onda V a destra rispetto al lato sano.",
        "Vocale": "La discriminazione vocale raggiunge un picco modesto e decade a livelli minimi all'aumentare dell'intensita (deterioramento vocale retrococleare)."
      }
    },
    "ORL-01": {
      history: "Insegnante di scuola primaria di 31 anni, non fumatrice, che lavora da 6 anni con classi numerose. Riferisce disfonia fluttuante da circa 4 mesi, con marcato peggioramento a fine settimana lavorativa.",
      symptoms: "Voce rauca e opaca, astenofonia serale, frequente necessita di schiarirsi la voce con colpi di tosse (raclage) e perdita delle frequenze acute della voce cantata.",
      anamnesi: [
        "Intenso sovraccarico vocale professionale (surmenage e malmenage) in aule scolastiche prive di trattamento acustico.",
        "Non riferisce sintomi tipici di reflusso gastro-esofageo ne infezioni respiratorie recenti.",
        "Miglioramento temporaneo della resa vocale durante i periodi di riposo prolungato (ferie)."
      ],
      bedside: [
        "Evidente compenso ipercinetico durante la fonazione: contrazione visibile dei muscoli peri-laringei e sollevamento clavicolare durante l'inspirazione.",
        "Tempo Massimo di Fonazione (TMF) su vocale /a/ ridotto a 8 secondi con evidente fuga d'aria glottica.",
        "La voce presenta timbro aspro, con instabilita e componente di rumore aperiodico."
      ],
      instrumentalReports: {
        "Stroboscopia": "La videolaringostroboscopia mostra formazioni nodulari bilaterali simmetriche al terzo medio delle corde vocali vere ('kissing nodules'). In fonazione i noduli determinano una chiusura glottica a clessidra con fuga d'aria anteriore e posteriore e riduzione dell'onda mucosa a livello della lesione.",
        "MDVP": "L'analisi acustica multidimensionale documenta alterazioni significative dei parametri di instabilita a breve termine (Jitter 2.8%, Shimmer 4.5%) e un incremento dell'indice di rumore glottico (NHR elevato).",
        "VHI": "Il Voice Handicap Index evidenzia un impatto funzionale ed emotivo severo sulla qualita della vita professionale dell'insegnante."
      }
    },
    "ORL-02": {
      history: "Paziente di 44 anni sottoposta 12 giorni fa a tiroidectomia totale per gozzo multinodulare. Al risveglio dall'intervento chirurgico ha presentato immediata insorgenza di disfonia grave.",
      symptoms: "Voce gravemente soffiata e afona, incapacita di parlare in ambienti rumorosi, sensazione di fame d'aria durante il discorso (dispnea fonatoria) e sporadica tosse durante l'assunzione rapida di liquidi.",
      anamnesi: [
        "Recente intervento di chirurgia tiroidea con rischio di sofferenza del nervo laringeo ricorrente.",
        "Nessun dolore a livello della ferita chirurgica cervicale.",
        "Non riferisce difficolta nella deglutizione dei cibi solidi."
      ],
      bedside: [
        "La voce e estremamente soffiata, astenica e caratterizzata da diplofonia (sdoppiamento di tono).",
        "La paziente necessita di inspirazioni molto frequenti per completare anche brevi emissioni verbali.",
        "Il colpo di tosse volontario e debole e privo della normale componente esplosiva, per difetto di chiusura glottica."
      ],
      instrumentalReports: {
        "Stroboscopia": "La laringoscopia evidenzia la corda vocale sinistra immobile in posizione paramediana con bordo libero arcuato. Durante la fonazione la corda vocale destra compensa parzialmente ma persiste un ampio gap glottico longitudinale con cospicua fuga aerea.",
        "MDVP": "L'analisi del segnale vocale registra un rumore turbolento continuo da fuga d'aria con valori elevatissimi di Noise-to-Harmonics Ratio (NHR).",
        "EGG": "L'elettroglottografia mostra un quoziente di contatto glottico marcatamente ridotto, a conferma dell'insufficiente adduzione cordale."
      }
    },
    "ORL-03": {
      history: "Uomo di 63 anni, forte fumatore da oltre 40 anni (35 sigarette al giorno) con consumo abituale di alcolici. Riferisce disfonia persistente e ingravescente da circa 7 settimane.",
      symptoms: "Voce costantemente rauca, ruvida e 'legnosa', senza alcuna fluttuazione nel corso della giornata. Da circa 10 giorni lamenta inoltre otalgia riflessa all'orecchio destro durante la deglutizione, con otoscopia normale.",
      anamnesi: [
        "Esposizione cronica e massiccia ai principali fattori di rischio oncologico per il distretto testa-collo (fumo e alcol).",
        "Disfonia che oltrepassa le 3-4 settimane di durata senza remissione spontanea.",
        "Comparsa di otalgia riflessa omolaterale mediata dal nervo vago/glossofaringeo."
      ],
      bedside: [
        "La voce appare gravemente alterata, sorda, rigida e ipofonica.",
        "Alla palpazione delle stazioni linfonodali del collo si riscontra una linfoadenomegalia laterocervicale destra a consistenza dura e scarsamente mobile.",
        "L'ispezione otoscopica bilaterale risulta del tutto priva di alterazioni a carico della membrana timpanica e del condotto."
      ],
      instrumentalReports: {
        "Stroboscopia": "La videolaringoscopia documenta una formazione vegetante ed esofitica, a margini irregolari e superficie disomogenea, localizzata sulla corda vocale vera destra con estensione verso la commissura anteriore; alla luce stroboscopica si evidenzia completa fissita dell'onda mucosa sulla lesione (silenzio stroboscopico).",
        "NBI-Endoscopia": "La valutazione con filtri ottici NBI (Narrow Band Imaging) mette in evidenza un pattern vascolare anomalo con ectasie e tortuosita dei capillari sottomucosi sull'emicorda destra."
      }
    },
    "DIAG-01": {
      history: "Paziente di 71 anni sottoposto un anno fa a resezione parziale del pavimento orale per neoformazione seguita da radioterapia adiuvante cervicale; attualmente in remissione oncologica completa.",
      symptoms: "Sensazione di ristagno di cibo sul retro della lingua e in gola dopo la deglutizione di cibi solidi o densi; per deglutire un singolo boccone deve compiere 3-4 atti deglutitori consecutivi.",
      anamnesi: [
        "Esiti cicatriziali post-chirurgici e rigidita tissutale fibrotica indotta da pregressa radioterapia.",
        "Nessun deficit cerebrovascolare o lesione focale centrale.",
        "Deglutizione dei liquidi conservata, con maggiori difficolta per le consistenze consistenti e coesive."
      ],
      bedside: [
        "La motilita della punta della lingua e conservata, mentre la base linguale appare retratta, poco mobile e fibrosa.",
        "Durante la deglutizione la spinta posteriore della base della lingua verso la parete faringea risulta ridotta alla palpazione e all'ispezione.",
        "Non si verificano colpi di tosse acuti durante il pasto, ma il paziente compie ripetuti raschiamenti di gola per eliminare la sensazione di ingombro."
      ],
      instrumentalReports: {
        "FEES": "L'esame endoscopico documenta cospicuo ristagno post-deglutitorio nelle vallecole glosso-epiglottiche (Yale Vallecole 3), dovuto all'insufficiente propulsione della base linguale; il bolo ristagnante tende a tracimare lentamente verso i seni piriformi dopo ripetuti tentativi.",
        "VFS": "La videofluoroscopia conferma il deficit di retrazione e contatto della base linguale contro la parete faringea posteriore, con oltre il 40% del bolo solido baritato che permane nelle vallecole dopo la prima deglutizione.",
        "Manometria-HRM": "La manometria ad alta risoluzione rileva un picco di pressione a livello del transito oro-faringeo nettamente inferiore ai valori fisiologici di riferimento."
      }
    },
    "DIAG-02": {
      history: "Paziente donna di 76 anni affetta da polimiosite in terapia cronica con corticosteroidi e immunosoppressori.",
      symptoms: "Affaticamento progressivo durante i pasti: mentre i primi bocconi vengono ingeriti agevolmente, con il prosieguo del pasto compare sensazione di gola piena e tosse tardiva dopo la deglutizione.",
      anamnesi: [
        "Quadro miopatico diffuso con astenia muscolare ai cingoli e ai muscoli posturali e deglutitori.",
        "Durata del pasto superiore a 45-60 minuti per la necessita di frequenti pause di recupero.",
        "Assenza di lesioni encefaliche focali o deficit isolati dei nervi cranici."
      ],
      bedside: [
        "La forza dei muscoli masticatori e linguali declina rapidamente con le ripetizioni.",
        "L'escursione verticale della laringe alla palpazione durante la deglutizione appare ridotta e rallentata.",
        "Dopo 4-5 deglutizioni consecutive la qualita vocale diviene umida e opaca, indice di secrezioni o residui accumulati."
      ],
      instrumentalReports: {
        "FEES": "L'endoscopia mostra un ristagno simmetrico e diffuso di bolo nei seni piriformi e lungo le pareti posteriori del faringe, causato dall'ipovalidita contrattile della muscolatura costrittrice faringea.",
        "VFS": "L'esame fluoroscopico evidenzia un'onda peristaltica faringea debole e incompleta, con discesa del bolo per gravita e residuo post-deglutitorio diffuso che tracima verso il vestibolo laringeo durante la ripresa respiratoria.",
        "Manometria-HRM": "Il tracciato HRM conferma una diffusa ipotonia e ipocinesia della muscolatura faringea, con caduta marcata dell'indice di contrazione faringea integrale (DCI faringeo)."
      }
    },
    "DIAG-03": {
      history: "Paziente di 58 anni sottoposta 3 settimane fa a tiroidectomia totale allargata con linfoadenectomia centrale per carcinoma tiroideo. Al momento dell'estubazione post-operatoria si era verificata una grave difficolta respiratoria.",
      symptoms: "Stridore inspiratorio marcato e dispnea al minimo sforzo fisico e durante il sonno. Paradossalmente la qualita della voce e rimasta quasi del tutto normale, ma la paziente accusa una grave fame d'aria.",
      anamnesi: [
        "Intervento chirurgico cervicale bilaterale complesso con potenziale compromissione bilaterale dei nervi laringei inferiori.",
        "Nessuna storia pregressa di asma o broncopneumopatia.",
        "Difficolta ad alimentarsi conseguente alla dispnea inspiratoria e non a un primitivo deficit deglutitorio."
      ],
      bedside: [
        "La paziente presenta respiro rumoroso e dispnoico, con rientramento del giugulo e delle fosse sopraclaveari a ogni atto inspiratorio (tirage).",
        "La voce parlata suona limpida, senza soffiature ne astenia.",
        "All'ascoltazione laringea e chiaramente udibile uno stridore inspiratorio acuto che si accentua chiedendo un'inspirazione forzata."
      ],
      instrumentalReports: {
        "Stroboscopia": "La laringoscopia evidenzia entrambe le corde vocali immobili e bloccate sulla linea mediana o paramediana in assenza di abduzione inspiratoria. Lo spazio respiratorio glottico risulta ridotto a una fessura millimetrica (< 2 mm).",
        "TC-Collo": "La tomografia computerizzata conferma la riduzione critica dello spazio glottico respiratorio senza evidenza di ematomi o ascessi compressivi."
      }
    },
    "DEG-04": {
      history: "Bambino di 6 anni, nato prematuro a 31 settimane di gestazione con degenza in terapia intensiva neonatale. Presenta storia di ritardo nello svezzamento e marcata selettivita per le consistenze solide.",
      symptoms: "Episodi frequenti di tosse durante i pasti con cibi solidi o consistenze miste; durata del pasto superiore a 45 minuti con necessita di bere piccoli sorsi d'acqua dopo ogni boccone per facilitare il transito.",
      anamnesi: [
        "Nascita pretermine con pregresso ritardo di coordinazione oro-faringea.",
        "Accrescimento staturo-ponderale ai limiti inferiori della norma a causa della fatica alimentare.",
        "Nessuna complicanza respiratoria acuta a riposo."
      ],
      bedside: [
        "Bambino vivace e collaborante; motilita linguale e labiale nella norma ma masticazione rotatoria ancora immatura.",
        "Tendenza alla deglutizione precoce di frammenti solidi non sufficientemente sminuzzati.",
        "Dopo i bocconi solidi la voce diviene transitoriamente velata e il bambino effettua deglutizioni multiple per liberare la gola."
      ],
      instrumentalReports: {
        "FEES": "L'endoscopia pediatrica documenta accumulo di frammenti solidi a livello dei seni piriformi a causa di una distensione rallentata dello sfintere tra faringe ed esofago; il piccolo beve istintivamente acqua per pulire i residui faringei.",
        "VFS": "La videofluoroscopia conferma la presenza di una prominenza cricofaringea transitoria con ritardo di transito del bario denso verso l'esofago cervicale."
      }
    },
    "AUD-04": {
      history: "Bambina di 5 anni che frequenta la scuola dell'infanzia da alcuni mesi. Nel periodo invernale ha presentato ricorrenti riniti catarrali associate a ipertrofia adenoidea e respirazione a bocca aperta.",
      symptoms: "I genitori e le maestre riferiscono che chiede spesso di ripetere le frasi ('cosa?'), tiene alto il volume dei cartoni animati e presenta difficolta nell'articolazione delle consonanti fricative e affricate (/s/, /z/, /ci/).",
      anamnesi: [
        "Ipertrofia adenoidea con scolo retronasale catarrale persistente.",
        "Respirazione prevalentemente orale con russamento notturno abituale.",
        "Assenza di episodi di otalgia acuta febbrile (quadro catarrale silente)."
      ],
      bedside: [
        "Otoscopia bilaterale: retrazione timpanica con trasparenza ridotta e presenza di livello idro-aereo e liquido sieroso giallastro nella cassa timpanica.",
        "Voce con marcata risonanza rinolalica chiusa anteriore dovuta all'ostruzione nasale.",
        "Mancata risposta se interpellata a voce moderata in presenza di moderato rumore ambientale."
      ],
      instrumentalReports: {
        "PTA": "L'audiometria infantile evidenzia un'ipoacusia trasmissiva bilaterale con soglia compresa tra 30 e 35 dB HL, a fronte di una funzionalita cocleare integra.",
        "Timpanometria": "Timpanogramma piatto bilaterale (curva di tipo B), caratteristico della presenza di versamento denso endo-timpanico che limita la complianza del sistema timpano-ossiculare.",
        "Vocale": "La discriminazione verbale mostra un innalzamento della soglia di percezione delle parole coerente con il deficit trasmissivo meccanico."
      }
    },
    "ORL-04": {
      history: "Bambino di 9 anni, vivace, che pratica calcio a livello agonistico. Presenta voce costantemente rauca da oltre un anno, ritenuta a lungo dai genitori una caratteristica costituzionale.",
      symptoms: "Voce costantemente roca e velata, con peggioramento dopo l'attivita sportiva e i momenti ricreativi a scuola. Quando grida a distanza si evidenzia turgore delle vene del collo e le vocali a fine frase risultano afone.",
      anamnesi: [
        "Abitudini vocali ipercinetiche: frequenti grida nei contesti di gioco e imitazione di rumori e voci di personaggi animati.",
        "Frequente permanenza in ambienti acusticamente sfavorevoli e rumorosi.",
        "Nessuna lamentela di disfagia o dolore laringeo."
      ],
      bedside: [
        "Il bambino parla con un attacco vocale duro e iperteso, con contrazione dei muscoli sottomandibolari.",
        "Respirazione toracica alta e rapido esaurimento del supporto pneumofonico.",
        "La qualita vocale migliora nettamente se guidato a parlare a volume morbido e con voce confidenziale."
      ],
      instrumentalReports: {
        "Stroboscopia": "La laringoscopia evidenzia noduli vocali bilaterali a meta delle corde vocali infantili, con incompleta chiusura della glottide e accentuata iperfunzione dei muscoli sovraglottici.",
        "MDVP": "L'analisi acustica registra elevati indici di turbolenza e alterazione del segnale armonico (Jitter e NHR patologici).",
        "VHI": "Il questionario compilato dai genitori rileva un significativo impatto relazionale e scolastico del disturbo vocale."
      }
    },
    "DIAG-04": {
      history: "Lattante di 8 mesi (registrata convenzionalmente con 1 anno nel sistema), condotta a visita dai genitori per la presenza fin dalle prime settimane di vita di un rumore respiratorio acuto e vibrante a ogni inspirazione, piu evidente durante il pianto e l'alimentazione.",
      symptoms: "Durante le poppate col biberon compie frequenti interruzioni con affanno per riprendere fiato, manifesta tosse occasionale con il latte e frequenti rigurgiti.",
      anamnesi: [
        "Stridore inspiratorio congenito presente fin dall'epoca perinatale.",
        "Crescita ponderale regolare ma con poppate prolungate e faticose.",
        "Assenza di crisi di soffocamento grave o cianosi a riposo."
      ],
      bedside: [
        "Lattante vigile e reattiva.",
        "All'inspirazione si ode il caratteristico stridore laringeo, che si riduce ponendo la bambina in decubito prono o laterale.",
        "Durante la suzione al biberon mostra foga iniziale ma fatica a mantenere la sequenza coordinata suzione-deglutizione-respirazione se il flusso del latte e elevato."
      ],
      instrumentalReports: {
        "FEES": "L'endoscopia documenta un'epiglottide ripiegata a omega con pliche ari-epiglottiche corte e collasso inspiratorio delle strutture sovraglottiche verso l'interno del vestibolo laringeo. Durante la deglutizione, le pause prolungate per la fame d'aria favoriscono sporadiche penetrazioni laringee di latte (PAS 3), che si risolvono con Paced Bottle Feeding a flusso lento (PAS 1).",
        "VFS": "La videofluoroscopia conferma il regolare passaggio del liquido nell'esofago con sporadica penetrazione laringea nel vestibolo legata all'incoordinazione da fatica respiratoria, azzerata rallentando il flusso e inserendo pause ritmiche."
      }
    }
  };

  // Integrazione referti strumentali mancanti per garantire che ogni caso mostri TUTTI gli esami effettuati dal paziente
  const EXTRA_INSTRUMENTAL_BY_CASE = {
    "DEG-01": {
      "sEMG": {
        title: "Elettromiografia di Superficie Sottomentoniera (sEMG)",
        reportText: "Registrazione sEMG dei muscoli sopraioidei (miloioideo, genioioideo, ventre anteriore del digastrico): **latenza di attivazione prolungata a 1.75 s** con bolo liquido sottile (IDDSI 0), ma ampiezza di picco contrattile conservata (118 µV) una volta innescato il riflesso faringeo.",
        vizData: {
          findingSummary: "sEMG Sopraioidea: Latenza innesco 1.75s coi liquidi • Picco 118 µV conservato",
          graphicalData: {
            type: "CUSTOM_CHART",
            chartType: "BAR",
            xAxisLabel: "Parametro sEMG",
            yAxisLabel: "Valore",
            unit: "µV / ds",
            series: [{ label: "sEMG Sopraioidea", dataPoints: [{ x: "Basale (µV)", y: 12 }, { x: "Picco IDDSI 0 (µV)", y: 118 }, { x: "Picco IDDSI 4 (µV)", y: 124 }, { x: "Durata Burst (ds)", y: 14 }] }]
          }
        }
      }
    },
    "DEG-02": {
      "sEMG": {
        title: "Elettromiografia di Superficie Sopraioidea e Laringea (sEMG)",
        reportText: "Attivazione asimmetrica e ridotta del complesso muscolare sopraioideo a sinistra (ampiezza 64 µV vs 120 µV a destra) con incoordinazione temporale rispetto alla pausa inibitoria del muscolo cricofaringeo.",
        vizData: {
          findingSummary: "sEMG: Ipoattivazione sopraioidea SX (64 µV) ed incoordinazione cricofaringea",
          graphicalData: {
            type: "CUSTOM_CHART",
            chartType: "BAR",
            xAxisLabel: "Canale sEMG",
            yAxisLabel: "Ampiezza",
            unit: "µV",
            series: [{ label: "Confronto Lati DX vs SX", dataPoints: [{ x: "Sopraioidei DX", y: 120 }, { x: "Sopraioidei SX", y: 64 }, { x: "Tono Basale UES", y: 95 }, { x: "Inibizione UES", y: 18 }] }]
          }
        }
      }
    },
    "DEG-03": {
      "pH-metria": {
        title: "pH-Impedenzometria Esofagea delle 24 Ore (MII-pH)",
        reportText: "Assenza di vero reflusso gastroesofageo acido dallo stomaco, ma presenza di **stasi prolungata di materiale alimentare e fermentazione lattica intra-esofagea** sopra lo sfintere esofageo inferiore (LES) non rilasciante, con multipli episodi di risalita retrograda non acida in clinostatismo.",
        vizData: {
          findingSummary: "MII-pH 24h: Stasi alimentare intra-esofagea da blocco del LES (Acalasia)",
          graphicalData: {
            type: "CUSTOM_CHART",
            chartType: "BAR",
            xAxisLabel: "Parametro MII-pH",
            yAxisLabel: "Valore",
            unit: "% / min",
            series: [{ label: "Stasi Esofagea Distale", dataPoints: [{ x: "Clearance Bolo (s)", y: 85 }, { x: "Stasi Notturna (%)", y: 68 }, { x: "Rigurgiti Non Acidi", y: 24 }, { x: "DeMeester", y: 14 }] }]
          }
        }
      }
    },
    "AUD-01": {
      "ABR": {
        title: "Potenziali Evocati Acustici del Tronco Encefalico (ABR)",
        reportText: "A destra shift parallelo di latenza assoluta di tutte le onde (Onda I a 2.35 ms, Onda V a 6.30 ms @ 80 dB nHL) secondario all'attenuazione trasmissiva di 40 dB, con **intervallo interpicco I-V perfettamente conservato (3.95 ms)** che esclude qualsiasi danno retrococleare.",
        vizData: {
          findingSummary: "ABR: Shift di latenza trasmissivo puro • Interpicco I-V normale (3.95 ms)",
          graphicalData: {
            type: "ABR",
            rightEar: [{ intensityDbNHL: 80, waveI_ms: 2.35, waveIII_ms: 4.45, waveV_ms: 6.30, interpeakI_III_ms: 2.10, interpeakIII_V_ms: 1.85, interpeakI_V_ms: 3.95 }],
            leftEar: [{ intensityDbNHL: 80, waveI_ms: 1.60, waveIII_ms: 3.74, waveV_ms: 5.60, interpeakI_III_ms: 2.14, interpeakIII_V_ms: 1.86, interpeakI_V_ms: 4.00 }]
          }
        }
      }
    },
    "AUD-02": {
      "ABR": {
        title: "Potenziali Evocati Acustici del Tronco Encefalico (ABR Soprasoglia)",
        reportText: "A 80 dB nHL morfologia e latenze delle onde I, III e V conservate bilateralmente (Onda V OD: 5.68 ms, OS: 5.70 ms; interpicco I-V = 4.02 ms), con rapido recupero della latenza ad alte intensità per fenomeno di **recruitment endococleare**.",
        vizData: {
          findingSummary: "ABR: Conduzione troncoencefalica integra (I-V = 4.02 ms) • Pattern cocleare",
          graphicalData: {
            type: "ABR",
            rightEar: [{ intensityDbNHL: 80, waveI_ms: 1.66, waveIII_ms: 3.80, waveV_ms: 5.68, interpeakI_III_ms: 2.14, interpeakIII_V_ms: 1.88, interpeakI_V_ms: 4.02 }],
            leftEar: [{ intensityDbNHL: 80, waveI_ms: 1.68, waveIII_ms: 3.82, waveV_ms: 5.70, interpeakI_III_ms: 2.14, interpeakIII_V_ms: 1.88, interpeakI_V_ms: 4.02 }]
          }
        }
      }
    },
    "AUD-03": {
      "ABR": {
        title: "Potenziali Evocati Acustici del Tronco Encefalico (ABR Neurodiagnostico)",
        reportText: "Orecchio Destro: **marcata destrutturazione morfologica con allungamento patologico della latenza assoluta dell'Onda V (6.65 ms) e dell'intervallo interpicco I-V (4.95 ms, v.n. <= 4.2 ms)**. Differenza interaurale di latenza dell'onda V (IT5) = 1.07 ms (altamente patologica per lesione retrococleare dell'VIII n.c.).",
        vizData: {
          findingSummary: "ABR OD Patologico: Interpicco I-V = 4.95 ms • IT5 = 1.07 ms (Sofferenza VIII n.c.!)",
          graphicalData: {
            type: "ABR",
            rightEar: [{ intensityDbNHL: 80, waveI_ms: 1.70, waveIII_ms: 4.18, waveV_ms: 6.65, interpeakI_III_ms: 2.48, interpeakIII_V_ms: 2.47, interpeakI_V_ms: 4.95 }],
            leftEar: [{ intensityDbNHL: 80, waveI_ms: 1.58, waveIII_ms: 3.72, waveV_ms: 5.58, interpeakI_III_ms: 2.14, interpeakIII_V_ms: 1.86, interpeakI_V_ms: 4.00 }]
          }
        }
      }
    },
    "AUD-04": {
      "OAE": {
        title: "Otoemissioni Acustiche Transitorie (TEOAE)",
        reportText: "Otoemissioni acustiche transitorie (TEOAE) bilateralmente **assenti/non registrabili (Repro < 40%)** a causa dell'ostacolo meccanico bidirezionale determinato dal versamento siero-mucoso endotimpanico nell'orecchio medio, nonostante l'integrità delle cellule ciliate esterne.",
        vizData: {
          findingSummary: "TEOAE: Assenti per blocco trasmissivo da versamento endotimpanico (OME)",
          graphicalData: {
            type: "CUSTOM_CHART",
            chartType: "BAR",
            xAxisLabel: "Banda Frequenziale",
            yAxisLabel: "Rapporto Segnale/Rumore",
            unit: "dB SNR",
            series: [{ label: "TEOAE SNR (v.n. > 6 dB)", dataPoints: [{ x: "1.0 kHz", y: 1 }, { x: "1.5 kHz", y: 2 }, { x: "2.0 kHz", y: 2 }, { x: "4.0 kHz", y: 1 }] }]
          }
        }
      }
    },
    "ORL-01": {
      "Analisi Acustica della Voce": {
        title: "Analisi Acustica Multidimensionale della Voce (MDVP / Spettrografia)",
        reportText: "Frequenza fondamentale media F0 = 208 Hz; **Jitter aumentato a 2.45%** (v.n. < 1.04%), **Shimmer aumentato a 5.30%** (v.n. < 3.81%) e **HNR ridotto a 14.2 dB** (v.n. > 20 dB) per soffiosità da gap a clessidra e rumore interarmonico sulle alte frequenze.",
        vizData: {
          findingSummary: "MDVP: Jitter 2.45% • Shimmer 5.30% • HNR 14.2 dB (Disfonia da noduli)",
          graphicalData: {
            type: "VOICE_ACOUSTICS",
            fundamentalFrequencyF0Hz: 208,
            jitterPercent: 2.45,
            shimmerPercent: 5.30,
            hnrDb: 14.2,
            formantsHz: { f1: 560, f2: 1620, f3: 2680 },
            pitchContour: [
              { timeSec: 0, f0Hz: 212, intensityDb: 70 },
              { timeSec: 0.5, f0Hz: 204, intensityDb: 68 },
              { timeSec: 1.0, f0Hz: 215, intensityDb: 71 },
              { timeSec: 1.5, f0Hz: 198, intensityDb: 65 },
              { timeSec: 2.0, f0Hz: 208, intensityDb: 67 }
            ]
          }
        }
      },
      "EGG": {
        title: "Elettroglottografia (EGG — Quoziente di Contatto Glottico)",
        reportText: "Tracciato elettroglottografico (Lx) caratterizzato da **contatto precoce a gradino sul fronte di chiusura** (impatto anticipato dei due noduli al terzo medio) e riduzione del Quoziente di Chiusura (CQ = 36%, v.n. 45-55%) per persistenza del gap anteriore e posteriore.",
        vizData: {
          findingSummary: "EGG: Quoziente di Contatto 36% con ginocchio sul fronte di salita (noduli)",
          graphicalData: {
            type: "CUSTOM_CHART",
            chartType: "BAR",
            xAxisLabel: "Parametro EGG",
            yAxisLabel: "Valore %",
            unit: "%",
            series: [{ label: "Profilo Elettroglottografico", dataPoints: [{ x: "CQ Contatto (%)", y: 36 }, { x: "Fase Apertura (%)", y: 64 }, { x: "Irregolarità CQ (%)", y: 18 }, { x: "Target Normale (%)", y: 48 }] }]
          }
        }
      }
    },
    "ORL-02": {
      "Analisi Acustica della Voce": {
        title: "Analisi Acustica Multidimensionale della Voce (MDVP / Spettrografia)",
        reportText: "Presenza di **sub-armoniche (diplofonia/bitonalità)** per differente tensione tra le due corde vocali; **Jitter = 3.90%**, **Shimmer = 8.40%** e **HNR gravemente ridotto a 9.8 dB** per imponente rumore turbolento da fuga d'aria non modulata attraverso il gap paramediano.",
        vizData: {
          findingSummary: "MDVP: Sub-armoniche diplofoniche • Jitter 3.9% • HNR 9.8 dB (Fuga d'aria)",
          graphicalData: {
            type: "VOICE_ACOUSTICS",
            fundamentalFrequencyF0Hz: 192,
            jitterPercent: 3.90,
            shimmerPercent: 8.40,
            hnrDb: 9.8,
            formantsHz: { f1: 510, f2: 1520, f3: 2490 },
            pitchContour: [
              { timeSec: 0, f0Hz: 198, intensityDb: 58 },
              { timeSec: 0.5, f0Hz: 175, intensityDb: 55 },
              { timeSec: 1.0, f0Hz: 205, intensityDb: 59 },
              { timeSec: 1.5, f0Hz: 170, intensityDb: 53 },
              { timeSec: 2.0, f0Hz: 192, intensityDb: 56 }
            ]
          }
        }
      }
    },
    "ORL-03": {
      "EGG": {
        title: "Elettroglottografia (EGG) e Analisi Acustica Spettrografica",
        reportText: "Onda elettroglottografica (Lx) severamente asimmetrica e irregolare con perdita della periodicità ciclica (Spettrografia di Tipo III/IV secondo Yanagihara per sostituzione delle armoniche con rumore aperiodico).",
        vizData: {
          findingSummary: "EGG/Spettrografia: Segnale aperiodico Tipo III/IV per massa rigida infiltrante DX",
          graphicalData: {
            type: "VOICE_ACOUSTICS",
            fundamentalFrequencyF0Hz: 112,
            jitterPercent: 4.65,
            shimmerPercent: 10.8,
            hnrDb: 8.4,
            formantsHz: { f1: 460, f2: 1340, f3: 2380 },
            pitchContour: [
              { timeSec: 0, f0Hz: 115, intensityDb: 64 },
              { timeSec: 0.5, f0Hz: 108, intensityDb: 62 },
              { timeSec: 1.0, f0Hz: 118, intensityDb: 65 },
              { timeSec: 1.5, f0Hz: 105, intensityDb: 61 },
              { timeSec: 2.0, f0Hz: 112, intensityDb: 63 }
            ]
          }
        }
      }
    },
    "ORL-04": {
      "Analisi Acustica della Voce": {
        title: "Analisi Acustica Vocale Pediatrica (MDVP)",
        reportText: "Frequenza fondamentale infantile F0 = 248 Hz con instabilità da sforzo fonatorio: **Jitter = 2.15%**, **Shimmer = 4.95%**, **HNR = 14.8 dB**. Spettrogramma a banda stretta con rumore interarmonico sulle frequenze superiori a 2500 Hz.",
        vizData: {
          findingSummary: "MDVP Pediatrico: F0 248 Hz • Jitter 2.15% • Shimmer 4.95% • HNR 14.8 dB",
          graphicalData: {
            type: "VOICE_ACOUSTICS",
            fundamentalFrequencyF0Hz: 248,
            jitterPercent: 2.15,
            shimmerPercent: 4.95,
            hnrDb: 14.8,
            formantsHz: { f1: 640, f2: 1850, f3: 2950 },
            pitchContour: [
              { timeSec: 0, f0Hz: 252, intensityDb: 72 },
              { timeSec: 0.5, f0Hz: 242, intensityDb: 70 },
              { timeSec: 1.0, f0Hz: 256, intensityDb: 74 },
              { timeSec: 1.5, f0Hz: 238, intensityDb: 67 },
              { timeSec: 2.0, f0Hz: 248, intensityDb: 69 }
            ]
          }
        }
      }
    },
    "DIAG-01": {
      "Nasometria": {
        title: "Nasometria Acustica Computerizzata (% Nasalance)",
        reportText: "Valori di **Nasalance nei limiti fisiologici (11% su frasi orali, v.n. < 15%)**: lo sfintere velofaringeo chiude regolarmente (142 mmHg alla HRM), confermando che il deficit è strettamente confinato alla propulsione posteriore della base linguale e non al velo palatino.",
        vizData: {
          findingSummary: "Nasometria: Nasalance 11% (Normale) • Tenuta velofaringea integra",
          graphicalData: {
            type: "CUSTOM_CHART",
            chartType: "BAR",
            xAxisLabel: "Stimolo Verbale",
            yAxisLabel: "Nasalance %",
            unit: "%",
            series: [{ label: "Profilo Nasometrico", dataPoints: [{ x: "Frasi Orali (%)", y: 11 }, { x: "Soglia Max Orali", y: 15 }, { x: "Frasi Miste (%)", y: 34 }, { x: "Frasi Nasali (%)", y: 62 }] }]
          }
        }
      }
    },
    "DIAG-03": {
      "pH-metria": {
        title: "Spirometria / Curva Flusso-Volume ed Esclusione Cause RFL",
        reportText: "Alla curva flusso-volume si documenta **appiattimento severo della branca inspiratoria (ostruzione extratoracica variabile/fissa glottica)** con PIF ridotto al 28% del predetto per fissità bilaterale delle corde vocali in adduzione.",
        vizData: {
          findingSummary: "Flusso-Volume: Appiattimento critico della curva inspiratoria (PIF 28%)",
          graphicalData: {
            type: "CUSTOM_CHART",
            chartType: "BAR",
            xAxisLabel: "Parametro Respiratorio",
            yAxisLabel: "Valore",
            unit: "% / mm",
            series: [{ label: "Stenosi Glottica Bilaterale", dataPoints: [{ x: "PIF Inspir. (%)", y: 28 }, { x: "PEF Espir. (%)", y: 74 }, { x: "SpO2 Basale (%)", y: 91 }, { x: "SpO2 Parlato (%)", y: 87 }] }]
          }
        }
      }
    },
    "DIAG-04": {
      "Manometria-HRM": {
        title: "Manometria Faringo-Esofagea Pediatrica & Coordinazione S-D-R",
        reportText: "Pressioni di suzione-propulsione valide e rilasciamento UES conservato (IRP 6 mmHg), ma desincronizzazione tra l'atto deglutitorio e le fasi di inspirazione forzata dopo il 4° atto consecutivo di suzione.",
        vizData: {
           uesStatus: "normal", velopharynxMmHg: 115, tongueBaseMmHg: 95, hypopharynxMmHg: 88, uesIirpMmHg: 6
        }
      }
    }
  };

  window.CLINICAL_CASES_DB.forEach(c => {
    // 1. Aggiunge tutti i referti strumentali mancanti e sincronizza examTags
    if (!c.instrumentalReports) c.instrumentalReports = {};
    if (EXTRA_INSTRUMENTAL_BY_CASE[c.id]) {
      Object.entries(EXTRA_INSTRUMENTAL_BY_CASE[c.id]).forEach(([tag, repObj]) => {
        if (!c.instrumentalReports[tag]) {
          c.instrumentalReports[tag] = repObj;
        }
        if (Array.isArray(c.examTags) && !c.examTags.includes(tag)) {
          c.examTags.push(tag);
        }
      });
    }
    // Assicura che examTags contenga tutte le chiavi di instrumentalReports
    Object.keys(c.instrumentalReports).forEach(tag => {
      if (Array.isArray(c.examTags) && !c.examTags.includes(tag)) {
        c.examTags.push(tag);
      }
    });

    // 2. Normalizza le chiavi dei referti semplificati in DISCURSIVE_CASES_DATA (es. PTA -> Audiometria, Timpanometria -> Impedenzometria, MDVP -> Analisi Acustica della Voce)
    const disc = window.DISCURSIVE_CASES_DATA && window.DISCURSIVE_CASES_DATA[c.id];
    if (disc && disc.instrumentalReports) {
      const ir = disc.instrumentalReports;
      if (ir['PTA'] && !ir['Audiometria']) ir['Audiometria'] = ir['PTA'] + (ir['Vocale'] ? ' ' + ir['Vocale'] : '');
      if (ir['Timpanometria'] && !ir['Impedenzometria']) ir['Impedenzometria'] = ir['Timpanometria'] + (ir['Reflessometria'] ? ' ' + ir['Reflessometria'] : '');
      if (ir['MDVP'] && !ir['Analisi Acustica della Voce']) ir['Analisi Acustica della Voce'] = ir['MDVP'];
      if (ir['NBI-Endoscopia'] && !ir['EGG']) ir['EGG'] = ir['NBI-Endoscopia'];
      if (ir['TC-Collo'] && !ir['pH-metria']) ir['pH-metria'] = ir['TC-Collo'];
      // Garantisce che ogni tag abbia una spiegazione semplificata dedicata
      (c.examTags || []).forEach(tag => {
        if (!ir[tag] && c.instrumentalReports[tag]) {
          ir[tag] = c.instrumentalReports[tag].reportText.replace(/\*\*/g, '');
        }
      });
    }

    const age = c.patient && typeof c.patient.age === "number" ? c.patient.age : 50;
    if (age < 18) {
      c.ageGroup = "Età Evolutiva";
      c.ageBadge = `👶 ${age === 1 ? "8 mesi" : age + " anni"} • ${c.patient.sex} (Età Evolutiva)`;
    } else if (age < 65) {
      c.ageGroup = "Adulto";
      c.ageBadge = `🧑 ${age} anni • ${c.patient.sex} (Adulto)`;
    } else {
      c.ageGroup = "Anziano";
      c.ageBadge = `🧓 ${age} anni • ${c.patient.sex} (Anziano)`;
    }

    const meta = CASE_META_MAP[c.id] || {
      neutralDomain: "Fase Oro-Faringea & Protezione Vie Aeree",
      neutralFocus: "Inquadramento clinico-strumentale e gestione mirata",
      unlockedGoal: "Inquadramento fisiopatologico e impostazione del piano di gestione",
      definitions: []
    };
    c.therapeuticCategory = meta.neutralDomain;
    c.neutralFocusLabel = meta.neutralFocus;
    c.unlockedTherapeuticGoal = meta.unlockedGoal;
    c.unlockedDefinitions = meta.definitions.map(d => ({ ...d, caseId: c.id, subject: c.subject }));
    c.simplified = (window.DISCURSIVE_CASES_DATA && window.DISCURSIVE_CASES_DATA[c.id]) || null;
  });
})();

// ============================================================================
// SISTEMA DOMANDE SCALABILI PER LIVELLO (BASE = 3 Qs, INTERMEDIO = 4 Qs, AVANZATO = 5 Qs)
// ============================================================================
window.TIERS_BY_CASE = {
    "DEG-01":  {
                   "base":  {
                                "difficulty":  "Base",
                                "count":  3,
                                "title":  "Livello Base — 3 Domande (Semplici)",
                                "questions":  [
                                                  {
                                                      "num":  1,
                                                      "badge":  "Domanda 1 • Inquadramento Clinico e Sintomo",
                                                      "prompt":  "Perché il paziente tossisce solo quando beve l\u0027acqua e non con cibi semisolidi come il budino? Quale riflesso si attiva in ritardo?"
                                                  },
                                                  {
                                                      "num":  2,
                                                      "badge":  "Domanda 2 • Lettura Immediata del Referto (FEES e VFS)",
                                                      "prompt":  "Che cosa indicano la penetrazione sovraglottica (PAS 3) alla FEES e il ritardo di innesco di 1.8 s alla VFS solo con i liquidi sottili?"
                                                  },
                                                  {
                                                      "num":  3,
                                                      "badge":  "Domanda 3 • Triage e Primo Provvedimento di Sicurezza",
                                                      "prompt":  "Quale postura immediata del capo e quale modifica della consistenza dell\u0027acqua imposti subito a tavola per evitare che il liquido vada di traverso?"
                                                  }
                                              ],
                                "rubric":  {
                                               "q1_groups":  [
                                                                 {
                                                                     "label":  "Ritardo d\u0027innesco del riflesso faringeo",
                                                                     "terms":  [
                                                                                   "ritardo",
                                                                                   "innesco",
                                                                                   "riflesso faringeo",
                                                                                   "latenza",
                                                                                   "partenza tardiva"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Velocità di scorrimento dei liquidi vs semisolidi",
                                                                     "terms":  [
                                                                                   "liquidi",
                                                                                   "viscosità",
                                                                                   "velocità",
                                                                                   "scivola prima",
                                                                                   "semisolid",
                                                                                   "budin"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Caduta prematura (spillage pre-deglutitorio)",
                                                                     "terms":  [
                                                                                   "spillage",
                                                                                   "pre-deglutitori",
                                                                                   "caduta prematura",
                                                                                   "contenimento",
                                                                                   "sigillo"
                                                                               ]
                                                                 }
                                                             ],
                                               "q2_groups":  [
                                                                 {
                                                                     "label":  "Penetrazione laringea nel vestibolo sovraglottico (PAS 3)",
                                                                     "terms":  [
                                                                                   "pas 3",
                                                                                   "penetrazione",
                                                                                   "vestibolo",
                                                                                   "sopra le corde",
                                                                                   "sovraglottic"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Latenza temporale dell\u0027innesco (1.8 s)",
                                                                     "terms":  [
                                                                                   "1.8",
                                                                                   "latenza",
                                                                                   "ritardo",
                                                                                   "tempo di innesco",
                                                                                   "norma \u003c 1"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Sicurezza preservata con consistenza semisolida",
                                                                     "terms":  [
                                                                                   "semisolid",
                                                                                   "iddsi 4",
                                                                                   "sicur",
                                                                                   "pas 1",
                                                                                   "senza penetrazione"
                                                                               ]
                                                                 }
                                                             ],
                                               "q3_groups":  [
                                                                 {
                                                                     "label":  "Postura a mento abbassato (Chin-Tuck / capo flesso anteriore)",
                                                                     "terms":  [
                                                                                   "chin-tuck",
                                                                                   "chin tuck",
                                                                                   "capo flesso",
                                                                                   "flessione anteriore",
                                                                                   "mento",
                                                                                   "abbassare il capo"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Addensamento dei liquidi (viscosità modificata IDDSI)",
                                                                     "terms":  [
                                                                                   "addensat",
                                                                                   "iddsi",
                                                                                   "viscosità",
                                                                                   "sciroppo",
                                                                                   "crema",
                                                                                   "gelificat",
                                                                                   "rallentare"
                                                                               ]
                                                                 }
                                                             ],
                                               "trapExplanation":  "Caso di piena pertinenza riabilitativa logopedica: disfagia funzionale post-ictus senza ostruzioni chirurgiche.",
                                               "tutorSolution":  {
                                                                     "q1":  "Il paziente tossisce coi liquidi a causa del **ritardo di innesco del riflesso faringeo**: l\u0027acqua ha bassa viscosità e scivola rapidamente per gravità in ipofaringe (*spillage pre-deglutitorio*) prima che le vie aeree si chiudano. I semisolidi (budini) scorrono più lentamente, dando il tempo al riflesso di partire in sicurezza.",
                                                                     "q2":  "La FEES e la VFS evidenziano **penetrazione sovraglottica (PAS 3)** con i liquidi sottili (IDDSI 0) dovuta alla latenza di innesco (1.8 s). Il materiale entra nel vestibolo laringeo sopra le corde vocali, provocando tosse riflessa efficace, mentre con il semisolido (IDDSI 4) il transito è protetto (PAS 1).",
                                                                     "q3":  "Si imposta la **postura a capo flesso anteriore (Chin-Tuck)**, che amplia le vallecole glosso-epiglottiche e restringe l\u0027adito laringeo, associata all\u0027**addensamento dei liquidi** (consistenza sciroppo o crema, IDDSI 2-3) per rallentare il flusso del bolo."
                                                                 }
                                           }
                            },
                   "intermedio":  {
                                      "difficulty":  "Intermedio",
                                      "count":  4,
                                      "title":  "Livello Intermedio — 4 Domande (Medie)",
                                      "questions":  [
                                                        {
                                                            "num":  1,
                                                            "badge":  "Domanda 1 • Fisiopatologia Dinamica e Afferenze Sensitive",
                                                            "prompt":  "Qual è la differenza biomeccanica tra il deficit del sigillo glossopalatale e il ritardo di innesco faringeo? Quali nervi cranici sensitivi e motori sono coinvolti?"
                                                        },
                                                        {
                                                            "num":  2,
                                                            "badge":  "Domanda 2 • Correlazione Strumentale (VFS vs HRM)",
                                                            "prompt":  "Come si concilia il riscontro di penetrazione pre-deglutitoria alla VFS con la perfetta normalità dei parametri pressori e di apertura dell\u0027UES alla manometria HRM?"
                                                        },
                                                        {
                                                            "num":  3,
                                                            "badge":  "Domanda 3 • Compenso vs Riabilitazione Attiva Mirata",
                                                            "prompt":  "Distingui l\u0027azione puramente compensatoria della postura Chin-Tuck dalle tecniche riabilitative attive (stimolazioni sensoriali termico-tattili e biochimiche) per ridurre la latenza del riflesso."
                                                        },
                                                        {
                                                            "num":  4,
                                                            "badge":  "Domanda 4 • Monitoraggio Clinico e Igiene Orale",
                                                            "prompt":  "Quali parametri clinici e norme di igiene del cavo orale monitori quotidianamente per prevenire la polmonite ab ingestis da micro-aspirazioni silenti?"
                                                        }
                                                    ],
                                      "rubric":  {
                                                     "q1_groups":  [
                                                                       {
                                                                           "label":  "Sigillo glossopalatale vs innesco faringeo",
                                                                           "terms":  [
                                                                                         "sigillo",
                                                                                         "glossopalatale",
                                                                                         "contenimento",
                                                                                         "ritardo innesco",
                                                                                         "faringeo",
                                                                                         "spillage"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Afferenze IX (glossofaringeo) e X (laringeo superiore ramo interno)",
                                                                           "terms":  [
                                                                                         "ix",
                                                                                         "glossofaringeo",
                                                                                         "x",
                                                                                         "laringeo superiore",
                                                                                         "sensitiv",
                                                                                         "afferenza"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Efferente motoria XII (ipoglosso per lingua)",
                                                                           "terms":  [
                                                                                         "xii",
                                                                                         "ipoglosso",
                                                                                         "motorio",
                                                                                         "lingua",
                                                                                         "base lingua"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q2_groups":  [
                                                                       {
                                                                           "label":  "Dissociazione temporale vs pressoria",
                                                                           "terms":  [
                                                                                         "timing",
                                                                                         "temporale",
                                                                                         "latenza",
                                                                                         "pression",
                                                                                         "forza conservata"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Apertura UES e pompa faringea normali alla HRM",
                                                                           "terms":  [
                                                                                         "ues normale",
                                                                                         "irp 6",
                                                                                         "pompa faringea",
                                                                                         "propulsione",
                                                                                         "senza blocco"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q3_groups":  [
                                                                       {
                                                                           "label":  "Compenso passivo del Chin-Tuck (chiusura anatomica adito)",
                                                                           "terms":  [
                                                                                         "chin-tuck",
                                                                                         "passivo",
                                                                                         "vallecole",
                                                                                         "adito",
                                                                                         "meccanic",
                                                                                         "ampliamento"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Stimolazione attiva termico-tattile / acida / carbonata",
                                                                           "terms":  [
                                                                                         "termico",
                                                                                         "tattile",
                                                                                         "freddo",
                                                                                         "acido",
                                                                                         "carbonat",
                                                                                         "frizzante",
                                                                                         "pilastri",
                                                                                         "trpm8"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q4_groups":  [
                                                                       {
                                                                           "label":  "Igiene del cavo orale (controllo biofilm batterico)",
                                                                           "terms":  [
                                                                                         "igiene",
                                                                                         "orale",
                                                                                         "denti",
                                                                                         "biofilm",
                                                                                         "batter",
                                                                                         "pulizia"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Parametri clinici (febbre, SpO2, wet voice, auscultazione cervicale)",
                                                                           "terms":  [
                                                                                         "febbre",
                                                                                         "spo2",
                                                                                         "saturazione",
                                                                                         "wet voice",
                                                                                         "tosse",
                                                                                         "auscultazione"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "trapExplanation":  "Caso di pertinenza riabilitativa logopedica autonoma e integrata.",
                                                     "tutorSolution":  {
                                                                           "q1":  "Il **deficit del sigillo glossopalatale** (base lingua - velo, governato dal XII e X n.c.) causa la caduta precoce del bolo nel faringe (*spillage*); il **ritardo d\u0027innesco faringeo** deriva da ridotta sensibilità afferente del IX (glossofaringeo) e del nervo laringeo superiore (X n.c.), che innalzano la soglia di scatenamento della sequenza motoria faringea.",
                                                                           "q2":  "La disfagia in questo paziente è un disturbo di **coordinazione temporale** (*timing*), non di forza muscolare. La HRM dimostra che la propulsione di base lingua (125 mmHg) e il rilasciamento dello sfintere esofageo superiore (UES IRP 6 mmHg) sono intatti: il bolo penetra solo perché arriva in ipofaringe prima che la laringe abbia iniziato ad elevarsi.",
                                                                           "q3":  "Il **Chin-Tuck** è un compenso biomeccanico passivo che protegge l\u0027adito laringeo durante il pasto. La **riabilitazione attiva** mira invece a velocizzare l\u0027innesco mediante stimolazioni sensoriali termico-tattili (specchietto laringeo freddo sui pilastri palatini anteriori) e boli gustativi freddi, acidi (limone) o carbonati per reclutare i recettori TRPM8/TRPA1.",
                                                                           "q4":  "Si monitorano quotidianamente: temperatura corporea, saturazione O2 basale e post-pasto, presenza di voce gorgogliante (*wet voice*) e tosse riflessa. Fondamentale è la rigorosa **igiene del cavo orale** con spazzolamento e clorexidina per azzerare la carica batterica salivare, primo fattore di rischio per polmonite ab ingestis."
                                                                       }
                                                 }
                                  },
                   "avanzato":  {
                                    "difficulty":  "Avanzato",
                                    "count":  5,
                                    "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                    "questions":  [
                                                      {
                                                          "num":  1,
                                                          "badge":  "Domanda 1 • Neuroanatomia Fine e Diagnosi Differenziale Topografica",
                                                          "prompt":  "Analizza l\u0027impatto della lesione ischemica capsulare destra sulla modulazione cortico-bulbare della deglutizione e differenziala clinicamente da un infarto bulbare del CPG deglutitorio."
                                                      },
                                                      {
                                                          "num":  2,
                                                          "badge":  "Domanda 2 • Integrazione Diagnostica Multiparametrica (VFS + HRM)",
                                                          "prompt":  "Integra quantitativamente i parametri temporali di VFS con il pattern manometrico HRM: quali indici escludono complicanze ostruttive o deficit di compliance dell\u0027ipofaringe?"
                                                      },
                                                      {
                                                          "num":  3,
                                                          "badge":  "Domanda 3 • Triage Deontologico, Red Flags e Gestione Interdisciplinare",
                                                          "prompt":  "Quali criteri clinici guidano la decisione di mantenere la nutrizione orale vs posizionamento temporaneo di SNG, e quali red flags respiratorie richiedono consulto pneumologico immediato?"
                                                      },
                                                      {
                                                          "num":  4,
                                                          "badge":  "Domanda 4 • Protocollo Riabilitativo Avanzato EBM e Biofeedback",
                                                          "prompt":  "Delinea un protocollo riabilitativo avanzato EBM combinando stimolazioni sensoriali con biofeedback sEMG sottomentoniero e compiti di reclutamento sopraioideo ad alta intensità."
                                                      },
                                                      {
                                                          "num":  5,
                                                          "badge":  "Domanda 5 • Protocollo Free Water di Frazier e Criteri di Svezzamento",
                                                          "prompt":  "Illustra i criteri clinico-strumentali per applicare il Frazier Free Water Protocol e le tappe di svezzamento graduale dagli addensanti verso l\u0027acqua libera."
                                                      }
                                                  ],
                                    "rubric":  {
                                                   "q1_groups":  [
                                                                     {
                                                                         "label":  "Lesione capsulare emisferica (via cortico-bulbare) vs CPG bulbare",
                                                                         "terms":  [
                                                                                       "capsulare",
                                                                                       "cortico-bulbare",
                                                                                       "emisfero",
                                                                                       "cpg",
                                                                                       "bulbare",
                                                                                       "tronco",
                                                                                       "rappresentazione"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Prognosi favorevole per compenso emisferico controlaterale",
                                                                         "terms":  [
                                                                                       "controlaterale",
                                                                                       "plasticità",
                                                                                       "recupero rapido",
                                                                                       "bispisferic"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q2_groups":  [
                                                                     {
                                                                         "label":  "Parametri manometrici (IRP \u003c 12 mmHg, pressione propulsiva \u003e 100 mmHg)",
                                                                         "terms":  [
                                                                                       "irp",
                                                                                       "6 mmhg",
                                                                                       "compliance",
                                                                                       "ues",
                                                                                       "senza ostruzione",
                                                                                       "apertura valida"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Quantificazione del ritardo VFS (latenza 1.8 s vs PAS 3)",
                                                                         "terms":  [
                                                                                       "1.8 s",
                                                                                       "vfs",
                                                                                       "pas 3",
                                                                                       "ritardo innesco",
                                                                                       "pre-deglutitorio"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q3_groups":  [
                                                                     {
                                                                         "label":  "Criteri nutrizionali (calo ponderale, idratazione, tosse efficace)",
                                                                         "terms":  [
                                                                                       "nutrizione",
                                                                                       "idratazione",
                                                                                       "tosse efficace",
                                                                                       "apporto calorico",
                                                                                       "sng",
                                                                                       "cautela"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Red flags respiratorie (desaturazione \u003e 3%, febbre serotina, rantoli)",
                                                                         "terms":  [
                                                                                       "desaturazione",
                                                                                       "febbre",
                                                                                       "infiltrati",
                                                                                       "polmonite",
                                                                                       "rantoli",
                                                                                       "pneumolog"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q4_groups":  [
                                                                     {
                                                                         "label":  "Biofeedback sEMG sottomentoniero",
                                                                         "terms":  [
                                                                                       "semg",
                                                                                       "biofeedback",
                                                                                       "sottomentonier",
                                                                                       "sopraioidei",
                                                                                       "elettromiograf"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Dosaggio e progressione del training sensori-motorio",
                                                                         "terms":  [
                                                                                       "intensità",
                                                                                       "ripetizioni",
                                                                                       "frequenza",
                                                                                       "ebm",
                                                                                       "progressione",
                                                                                       "sovraccarico"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q5_groups":  [
                                                                     {
                                                                         "label":  "Frazier Free Water Protocol (acqua lontano dai pasti, igiene orale)",
                                                                         "terms":  [
                                                                                       "frazier",
                                                                                       "free water",
                                                                                       "acqua libera",
                                                                                       "igiene orale",
                                                                                       "lontano dai pasti"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Criteri di svezzamento alla FEES (PAS 1-2, latenza \u003c 1 s)",
                                                                         "terms":  [
                                                                                       "svezzamento",
                                                                                       "fees",
                                                                                       "pas 1",
                                                                                       "latenza normale",
                                                                                       "risoluzione"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "trapExplanation":  "Caso di pertinenza logopedica piena: il disturbo è funzionale e suscettibile di completo recupero.",
                                                   "tutorSolution":  {
                                                                         "q1":  "La lesione capsulare destra interrompe la **via cortico-bulbare discendente** verso il CPG bulbare (NTS e Nucleo Ambiguo). A differenza di una lesione bulbare diretta (che provoca paralisi velo-faringea persistente e disautonomia), la disfagia emisferica beneficia della rappresentazione bilaterale e della vicarianza dell\u0027emisfero sinistro integro, con prognosi di recupero più rapida.",
                                                                         "q2":  "La VFS quantifica un ritardo di innesco di 1.8 s con PAS 3. L\u0027integrazione con la HRM esclude stenosi o discinesie: l\u0027**IRP dell\u0027UES a 6 mmHg** (v.n. \u003c 12 mmHg) e la contrazione faringea a 125 mmHg certificano normale clearance e compliance, confermando che il problema è limitato alla fase di attivazione temporale iniziale.",
                                                                         "q3":  "La nutrizione orale con semisolidi (IDDSI 4) è sicura (PAS 1, tosse riflessa valida). L\u0027SNG non è necessario se l\u0027introito calorico-idrico è garantito. Le **red flags respiratorie** includono desaturazione \u003e 3% post-deglutitoria, febbre serotina e leucocitosi, che richiederebbero rx torace e valutazione pneumologica.",
                                                                         "q4":  "Il protocollo EBM prevede stimolazioni termico-tattili con boli freddi/acidi abbinate a **biofeedback sEMG sottomentoniero** durante compiti di deglutizione con sforzo (Effortful Swallow) e manovra di Masako: 3 sessioni settimanali da 45 minuti per 4 settimane, con monitoraggio dei microvolt sopraioidei.",
                                                                         "q5":  "Il **Frazier Free Water Protocol** consente acqua naturale libera esclusivamente lontano dai pasti e previa rigorosa igiene orale con spazzolino e clorexidina. Lo svezzamento dagli addensanti è subordinato a rivalutazione FEES con PAS 1 su liquidi a flusso controllato e scomparsa dello spillage prematuro."
                                                                     }
                                               }
                                }
               },
    "DEG-02":  {
                   "base":  {
                                "difficulty":  "Base",
                                "count":  3,
                                "title":  "Livello Base — 3 Domande (Semplici)",
                                "questions":  [
                                                  {
                                                      "num":  1,
                                                      "badge":  "Domanda 1 • Inquadramento Clinico e Struttura Lesa",
                                                      "prompt":  "Nella sindrome di Wallenberg (infarto del tronco encefalico), perché il cibo non riesce a scendere nell\u0027esofago? Quale sfintere muscolare rimane serrato?"
                                                  },
                                                  {
                                                      "num":  2,
                                                      "badge":  "Domanda 2 • Lettura Immediata del Referto (HRM e FEES)",
                                                      "prompt":  "Cosa significa che la manometria HRM registra una pressione residua dell\u0027UES di 31 mmHg e la FEES mostra un blocco totale con ristagno nei seni piriformi?"
                                                  },
                                                  {
                                                      "num":  3,
                                                      "badge":  "Domanda 3 • Triage e Nutrizione Protetta",
                                                      "prompt":  "Perché per questo paziente l\u0027alimentazione per bocca è temporaneamente vietata e deve essere mantenuto il sondino naso-gastrico (SNG)?"
                                                  }
                                              ],
                                "rubric":  {
                                               "q1_groups":  [
                                                                 {
                                                                     "label":  "Mancato rilasciamento dello Sfintere Esofageo Superiore (UES / cricofaringeo)",
                                                                     "terms":  [
                                                                                   "ues",
                                                                                   "sfintere esofageo superiore",
                                                                                   "cricofaringeo",
                                                                                   "valvola",
                                                                                   "mancata apertura",
                                                                                   "ipertono"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Lesione bulbare / tronco encefalico (Wallenberg)",
                                                                     "terms":  [
                                                                                   "wallenberg",
                                                                                   "bulbo",
                                                                                   "bulbare",
                                                                                   "tronco",
                                                                                   "infarto"
                                                                               ]
                                                                 }
                                                             ],
                                               "q2_groups":  [
                                                                 {
                                                                     "label":  "Pressione elevata all\u0027HRM (IRP 31 mmHg vs norma \u003c 12)",
                                                                     "terms":  [
                                                                                   "31",
                                                                                   "irp",
                                                                                   "pressione elevata",
                                                                                   "ipertono",
                                                                                   "mancato rilasciamento"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Ristagno massivo nei seni piriformi alla FEES",
                                                                     "terms":  [
                                                                                   "seni piriformi",
                                                                                   "ristagno",
                                                                                   "blocco",
                                                                                   "overflow",
                                                                                   "fees"
                                                                               ]
                                                                 }
                                                             ],
                                               "q3_groups":  [
                                                                 {
                                                                     "label":  "Rischio gravissimo di aspirazione massiva e soffocamento",
                                                                     "terms":  [
                                                                                   "aspirazione",
                                                                                   "polmonite",
                                                                                   "soffocamento",
                                                                                   "inalazione",
                                                                                   "ab ingestis"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Nutrizione enterale obbligatoria (SNG / PEG)",
                                                                     "terms":  [
                                                                                   "sng",
                                                                                   "sondino",
                                                                                   "nutrizione enterale",
                                                                                   "divieto per os",
                                                                                   "digiuno"
                                                                               ]
                                                                 }
                                                             ],
                                               "trapExplanation":  "Caso di pertinenza riabilitativa specialistica in fase subacuta: richiede nutrizione enterale e riabilitazione mirata.",
                                               "tutorSolution":  {
                                                                     "q1":  "Nella sindrome di Wallenberg l\u0027infarto bulbare colpisce i centri motori della deglutizione: lo **Sfintere Esofageo Superiore (UES)**, formato dal muscolo cricofaringeo, non riceve il segnale di inibizione e rimane serrato, bloccando il passaggio del bolo verso l\u0027esofago.",
                                                                     "q2":  "La manometria HRM documenta un grave **ipertono cricofaringeo** con pressione residua (IRP) di 31 mmHg (la norma è inferiore a 12 mmHg). Di conseguenza, il cibo si accumula nei seni piriformi alla FEES, rischiando di tracimare nella laringe.",
                                                                     "q3":  "L\u0027alimentazione per via orale è controindicata per il **rischio critico di aspirazione massiva e polmonite ab ingestis**. È indispensabile la nutrizione enterale tramite **Sondino Naso-Gastrico (SNG)** o PEG fino al ripristino dell\u0027apertura sfinterica."
                                                                 }
                                           }
                            },
                   "intermedio":  {
                                      "difficulty":  "Intermedio",
                                      "count":  4,
                                      "title":  "Livello Intermedio — 4 Domande (Medie)",
                                      "questions":  [
                                                        {
                                                            "num":  1,
                                                            "badge":  "Domanda 1 • Neuroanatomia Bulbare e Nucleo Ambiguo",
                                                            "prompt":  "Quale nucleo del tronco encefalico è lesionato nella sindrome di Wallenberg e perché la sua compromissione determina paralisi velo-faringea e mancata apertura dell\u0027UES?"
                                                        },
                                                        {
                                                            "num":  2,
                                                            "badge":  "Domanda 2 • Correlazione Strumentale (HRM e VFS)",
                                                            "prompt":  "Descrivi il tipico reperto radiologico della VFS a \u0027becco di flauto\u0027 o barra cricofaringea e correla tale dato con il deficit di escursione io-laringea riscontrato all\u0027esame clinico."
                                                        },
                                                        {
                                                            "num":  3,
                                                            "badge":  "Domanda 3 • Postura di Compenso (Rotazione del Capo)",
                                                            "prompt":  "Quale postura di rotazione del capo (verso sinistra o verso destra) imposti durante le prove deglutitorie e qual è il razionale biomeccanico su laringe e sfintere?"
                                                        },
                                                        {
                                                            "num":  4,
                                                            "badge":  "Domanda 4 • Esercizi Riabilitativi Specifici (Mendelsohn e Shaker)",
                                                            "prompt":  "Spiega come la Manovra di Mendelsohn e l\u0027Esercizio di Shaker agiscono sulla biomeccanica di trazione dello sfintere esofageo superiore."
                                                        }
                                                    ],
                                      "rubric":  {
                                                     "q1_groups":  [
                                                                       {
                                                                           "label":  "Nucleo Ambiguo (IX e X n.c. Vago)",
                                                                           "terms":  [
                                                                                         "nucleo ambiguo",
                                                                                         "ambiguo",
                                                                                         "vago",
                                                                                         "x",
                                                                                         "ix",
                                                                                         "glossofaringeo"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Mancata inibizione del cricofaringeo e paresi velo-laringea omolaterale",
                                                                           "terms":  [
                                                                                         "inibizione",
                                                                                         "cricofaringeo",
                                                                                         "velo",
                                                                                         "segno della tendina",
                                                                                         "emivelo"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q2_groups":  [
                                                                       {
                                                                           "label":  "Barra cricofaringea / becco di flauto alla VFS",
                                                                           "terms":  [
                                                                                         "barra cricofaringea",
                                                                                         "becco di flauto",
                                                                                         "impronta posteriore",
                                                                                         "c2-c5",
                                                                                         "vfs"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Deficit trazione antero-superiore complesso io-laringeo",
                                                                           "terms":  [
                                                                                         "trazione",
                                                                                         "io-laringea",
                                                                                         "sopraioidei",
                                                                                         "escursione",
                                                                                         "elevazione"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q3_groups":  [
                                                                       {
                                                                           "label":  "Rotazione del capo verso il lato leso (SINISTRA)",
                                                                           "terms":  [
                                                                                         "sinistra",
                                                                                         "lato leso",
                                                                                         "ruotare a sinistra",
                                                                                         "lato paretico"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Esclusione piriforme paretico e riduzione resistenza UES",
                                                                           "terms":  [
                                                                                         "schiaccia",
                                                                                         "esclude",
                                                                                         "piriforme sinistro",
                                                                                         "abbassa resistenza",
                                                                                         "apertura ues"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q4_groups":  [
                                                                       {
                                                                           "label":  "Manovra di Mendelsohn (prolungamento elevazione laringea)",
                                                                           "terms":  [
                                                                                         "mendelsohn",
                                                                                         "elevazione",
                                                                                         "mantenere su",
                                                                                         "apertura meccanica"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Esercizio di Shaker / CTAR (rinforzo muscoli sopraioidei)",
                                                                           "terms":  [
                                                                                         "shaker",
                                                                                         "sopraioidei",
                                                                                         "sollevare la testa",
                                                                                         "isometrico",
                                                                                         "ctar"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "trapExplanation":  "Caso di pertinenza logopedica specialistica neurologica.",
                                                     "tutorSolution":  {
                                                                           "q1":  "La sindrome di Wallenberg colpisce il **Nucleo Ambiguo** nel bulbo dorsolaterale, da cui originano le fibre motorie somatiche del IX e X n.c. Ne conseguono paralisi dell\u0027emivelo palatino sinistro (segno della tendina), ipocontrattilità dei costrittori e mancata inibizione del muscolo cricofaringeo, che resta spasmodicamente contratto.",
                                                                           "q2":  "Alla VFS si osserva la classica **barra cricofaringea** con profilo a \u0027becco di flauto\u0027 a livello C5-C6. Questo reperto si somma al deficit di trazione io-laringea: poiché la laringe non compie l\u0027escursione antero-superiore, viene meno anche la componente meccanica che \u0027tira\u0027 in avanti l\u0027UES per favorirne l\u0027apertura.",
                                                                           "q3":  "Si imposta la **rotazione del capo verso sinistra (lato leso)**: ruotare il capo verso il lato colpito comprime meccanicamente il seno piriforme sinistro paretico, indirizzando il flusso verso il lato sano destro, e contemporaneamente stira il cricofaringeo riducendone la resistenza di apertura.",
                                                                           "q4":  "La **Manovra di Mendelsohn** prolunga volontariamente l\u0027apice dell\u0027elevazione laringea aprendo meccanicamente l\u0027UES più a lungo. L\u0027**Esercizio di Shaker** (e la variante CTAR) rinforza i muscoli sopraioidei (miloioideo, genioioideo, digastrico), potenziando il vettore di trazione anteriore della laringe."
                                                                       }
                                                 }
                                  },
                   "avanzato":  {
                                    "difficulty":  "Avanzato",
                                    "count":  5,
                                    "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                    "questions":  [
                                                      {
                                                          "num":  1,
                                                          "badge":  "Domanda 1 • Neuroanatomia della PICA e Dissociazione Clinica",
                                                          "prompt":  "Descrivi il territorio vascolare dell\u0027arteria cerebellare postero-inferiore (PICA) e spiega perché la motilità linguale (XII n.c.) è risparmiata mentre IX e X n.c. sono plegici."
                                                      },
                                                      {
                                                          "num":  2,
                                                          "badge":  "Domanda 2 • Diagnostica Differenziale tra Acinesia ed Ipertono dell\u0027UES",
                                                          "prompt":  "Come differenzi alla manometria HRM e alla VFS una mancata apertura dell\u0027UES dovuta a debolezza dei muscoli sopraioidei da un vero ipertono cricofaringeo intrinseco?"
                                                      },
                                                      {
                                                          "num":  3,
                                                          "badge":  "Domanda 3 • Triage Deontologico, Disautonomia Bulbare e Timing PEG",
                                                          "prompt":  "Quali complicanze disautonomiche bulbari monitori nel paziente con Wallenberg e quali criteri clinici indicano il passaggio da SNG a gastrostomia endoscopica (PEG)?"
                                                      },
                                                      {
                                                          "num":  4,
                                                          "badge":  "Domanda 4 • Protocollo Riabilitativo Specialistico (NMES e Biofeedback)",
                                                          "prompt":  "Progetta un protocollo avanzato integrando stimolazione elettrica neuromuscolare (NMES) mirata ai muscoli sopraioidei con biofeedback manometrico/sEMG, specificando parametri e cautele."
                                                      },
                                                      {
                                                          "num":  5,
                                                          "badge":  "Domanda 5 • Opzioni Interventistiche in caso di Refrattarietà",
                                                          "prompt":  "Qualora dopo 8-12 settimane di riabilitazione intensiva l\u0027ipertono cricofaringeo persista severo (UES IRP \u003e 25 mmHg), quali opzioni medico-chirurgiche discuti con l\u0027équipe?"
                                                      }
                                                  ],
                                    "rubric":  {
                                                   "q1_groups":  [
                                                                     {
                                                                         "label":  "Territorio PICA (bulbo dorsolaterale vs paramediano risparmiato)",
                                                                         "terms":  [
                                                                                       "pica",
                                                                                       "bulbo dorsolaterale",
                                                                                       "paramediano",
                                                                                       "arteria spinale anteriore"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Risparmio XII (nucleo ipoglosso paramediano) vs lesione nucleo ambiguo",
                                                                         "terms":  [
                                                                                       "xii",
                                                                                       "ipoglosso risparmiato",
                                                                                       "paramediano",
                                                                                       "ambiguo dorsolaterale"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q2_groups":  [
                                                                     {
                                                                         "label":  "HRM: IRP elevato (ipertono intrinseco) vs IRP normale ma mancata apertura (acinesia)",
                                                                         "terms":  [
                                                                                       "irp elevato",
                                                                                       "31 mmhg",
                                                                                       "ipertono intrinseco",
                                                                                       "acinesia trazione",
                                                                                       "rilasciamento"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "VFS: barra spessa rigida vs ridotta escursione ioidea",
                                                                         "terms":  [
                                                                                       "barra rigida",
                                                                                       "escursione ioidea",
                                                                                       "vfs"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q3_groups":  [
                                                                     {
                                                                         "label":  "Disautonomia bulbare (ipotensione, aritmie, sindrome di Horner)",
                                                                         "terms":  [
                                                                                       "disautonomia",
                                                                                       "ipotensione",
                                                                                       "pressione",
                                                                                       "horner",
                                                                                       "aritmie"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Timing PEG (disfagia prevista oltre 3-4 settimane)",
                                                                         "terms":  [
                                                                                       "peg",
                                                                                       "3-4 settimane",
                                                                                       "1 mese",
                                                                                       "sng prolungato",
                                                                                       "nutrizione a lungo termine"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q4_groups":  [
                                                                     {
                                                                         "label":  "NMES mirata ai sopraioidei (stimolazione bifasica simmetrica)",
                                                                         "terms":  [
                                                                                       "nmes",
                                                                                       "stimolazione elettrica",
                                                                                       "sopraioidei",
                                                                                       "vitalstim",
                                                                                       "submentonier"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Biofeedback sEMG / manometrico e precauzioni",
                                                                         "terms":  [
                                                                                       "biofeedback",
                                                                                       "semg",
                                                                                       "manometrico",
                                                                                       "cautele",
                                                                                       "pressione arteriosa"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q5_groups":  [
                                                                     {
                                                                         "label":  "Infiltrazione di Tossina Botulinica nel muscolo cricofaringeo",
                                                                         "terms":  [
                                                                                       "tossina botulinica",
                                                                                       "botox",
                                                                                       "infiltrazione",
                                                                                       "cricofaringeo"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Miotomia cricofaringea endoscopica (laser o chirurgia aperta)",
                                                                         "terms":  [
                                                                                       "miotomia",
                                                                                       "chirurgia",
                                                                                       "sezione cricofaringeo",
                                                                                       "endoscopica",
                                                                                       "dilatazione"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "trapExplanation":  "Caso di pertinenza logopedica specialistica con indicazione a eventuale co-gestione interventistica.",
                                                   "tutorSolution":  {
                                                                         "q1":  "L\u0027occlusione della **PICA** causa un infarto del bulbo dorsolaterale che include il Nucleo Ambiguo (IX-X) e le vie spinotalamiche. Il nucleo dell\u0027Ipoglosso (XII n.c.) si trova invece nel bulbo paramediano, vascolarizzato dall\u0027arteria spinale anteriore: per questa precisa ragione la motilità linguale è preservata mentre velo e laringe sono paralizzati.",
                                                                         "q2":  "La differenziazione avviene all\u0027HRM: un **UES IRP elevato (\u003e 12 mmHg, qui 31 mmHg)** documenta un vero **ipertono intrinseco da mancata inibizione neurologica**. Se l\u0027IRP fosse normale ma l\u0027UES non si aprisse alla VFS, si tratterebbe di **acinesia per deficit di trazione io-laringea** da debolezza dei muscoli sopraioidei.",
                                                                         "q3":  "L\u0027infarto bulbare può compromettere i centri vasomotori con disautonomia (instabilità pressoria, aritmie). Se il quadro afagico persiste oltre le **3-4 settimane**, è mandatorio passare da SNG a **PEG** (Gastrostomia Endoscopica Percutanea) per prevenire decubiti nasali, reflusso gastro-esofageo e garantire adeguato apporto calorico.",
                                                                         "q4":  "Il protocollo specialistico prevede **NMES (stimolazione neuromuscolare elettrica)** posizionata sui muscoli sopraioidei (durata impulso 300 µs, frequenza 80 Hz) associata a deglutizioni con biofeedback sEMG. È necessario monitorare la pressione arteriosa per evitare crisi disautonomiche.",
                                                                         "q5":  "In caso di fallimento dopo 8-12 settimane di logopedia intensiva, le opzioni EBM interdisciplinari sono: **infiltrazione di Tossina Botulinica (Botox 50-100 UI)** nel muscolo cricofaringeo per via elettromiografica o endoscopica, oppure la **miotomia cricofaringea endoscopica con laser CO2**, che reseziona le fibre ipertoniche ripristinando il calibro sfinterico."
                                                                     }
                                               }
                                }
               },
    "DEG-03":  {
                   "base":  {
                                "difficulty":  "Base",
                                "count":  3,
                                "title":  "Livello Base — 3 Domande (Semplici)",
                                "questions":  [
                                                  {
                                                      "num":  1,
                                                      "badge":  "Domanda 1 • Inquadramento Clinico e Sede del Disturbo",
                                                      "prompt":  "Il paziente riferisce che il cibo si blocca dietro lo sterno con rigurgito di cibo non acido di notte: il problema è nella gola o nell\u0027esofago? Quale patologia sospetti?"
                                                  },
                                                  {
                                                      "num":  2,
                                                      "badge":  "Domanda 2 • Lettura Immediata del Referto (Rx Esofago ed HRM)",
                                                      "prompt":  "Cosa mostrano la radiografia con contrasto (\u0027a coda di topo\u0027) e la manometria esofagea a livello della giunzione con lo stomaco (LES)?"
                                                  },
                                                  {
                                                      "num":  3,
                                                      "badge":  "Domanda 3 • Triage e Ruolo Professionale",
                                                      "prompt":  "Trattandosi di un problema dell\u0027esofago (acalasia esofagea), il logopedista può curarlo con esercizi della bocca/gola o deve inviare subito il paziente al medico specialista?"
                                                  }
                                              ],
                                "rubric":  {
                                               "q1_groups":  [
                                                                 {
                                                                     "label":  "Sede esofagea / sfintere esofageo inferiore (LES)",
                                                                     "terms":  [
                                                                                   "esofag",
                                                                                   "esofagea",
                                                                                   "les",
                                                                                   "basso",
                                                                                   "dietro lo sterno",
                                                                                   "cardias"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Sospetto di Acalasia esofagea",
                                                                     "terms":  [
                                                                                   "acalasia",
                                                                                   "megaesofago",
                                                                                   "motilità esofagea"
                                                                               ]
                                                                 }
                                                             ],
                                               "q2_groups":  [
                                                                 {
                                                                     "label":  "Segno a coda di topo / becco d\u0027uccello all\u0027rx",
                                                                     "terms":  [
                                                                                   "coda di topo",
                                                                                   "becco d\u0027uccello",
                                                                                   "restringimento",
                                                                                   "dilatazione a monte",
                                                                                   "rx"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Mancato rilasciamento del LES alla manometria",
                                                                     "terms":  [
                                                                                   "les",
                                                                                   "sfintere inferiore",
                                                                                   "mancato rilasciamento",
                                                                                   "irp elevato",
                                                                                   "aperistalsi"
                                                                               ]
                                                                 }
                                                             ],
                                               "q3_groups":  [
                                                                 {
                                                                     "label":  "Non pertinenza logopedica riabilitativa diretta",
                                                                     "terms":  [
                                                                                   "trabocchetto",
                                                                                   "non pertinenza",
                                                                                   "non logopedico",
                                                                                   "medico",
                                                                                   "chirurgico",
                                                                                   "esclusiva pertinenza medica"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Invio urgente a gastroenterologia / chirurgia toracica",
                                                                     "terms":  [
                                                                                   "gastroenterolog",
                                                                                   "chirurg",
                                                                                   "visita medica",
                                                                                   "invio specialistico"
                                                                               ]
                                                                 }
                                                             ],
                                               "trapExplanation":  "Esclusiva Pertinenza Medica / Chirurgica: disfagia esofagea motoria (Acalasia) di esclusiva competenza gastroenterologica/chirurgica.",
                                               "tutorSolution":  {
                                                                     "q1":  "Il disturbo ha sede nell\u0027**esofago inferiore**: il blocco retrosternale e il rigurgito non acido notturno di cibo non digerito sono i sintomi classici dell\u0027**Acalasia Esofagea**, un disordine motorio in cui il cardias (LES) non si apre.",
                                                                     "q2":  "L\u0027rx esofago con bario mostra la tipica immagine a **\u0027coda di topo\u0027 o \u0027becco d\u0027uccello\u0027** (stenosi filiforme del cardias con megaesofago a monte). La manometria HRM documenta l\u0027assenza di peristalsi del corpo esofageo e l\u0027incapacità del LES di rilasciarsi.",
                                                                     "q3":  "Questo quadro è di **Esclusiva Pertinenza Medica / Chirurgica**: il logopedista si occupa del distretto orofaringeo e NON può trattare l\u0027esofago con esercizi muscolari volontari. La condotta corretta è **dichiarare la non pertinenza logopedica** e indirizzare d\u0027urgenza il paziente al gastroenterologo o al chirurgo toracico."
                                                                 }
                                           }
                            },
                   "intermedio":  {
                                      "difficulty":  "Intermedio",
                                      "count":  4,
                                      "title":  "Livello Intermedio — 4 Domande (Medie)",
                                      "questions":  [
                                                        {
                                                            "num":  1,
                                                            "badge":  "Domanda 1 • Fisiopatologia Neuromuscolare dell\u0027Acalasia",
                                                            "prompt":  "Spiega la fisiopatologia dell\u0027acalasia esofagea (perdita dei neuroni inibitori NO/VIP nel plesso di Auerbach) e perché la fase orofaringea alla FEES è perfettamente normale."
                                                        },
                                                        {
                                                            "num":  2,
                                                            "badge":  "Domanda 2 • Semeiotica Strumentale Specialistica (HRM e Classificazione di Chicago)",
                                                            "prompt":  "Interpreta i parametri della manometria ad alta risoluzione (IRP del LES patologico, aperistalsi del corpo) e spiega perché questo quadro non risponde alle manovre faringee."
                                                        },
                                                        {
                                                            "num":  3,
                                                            "badge":  "Domanda 3 • Triage Deontologico e Inappropriatezza Riabilitativa",
                                                            "prompt":  "Perché prescrivere a questo paziente manovre come Mendelsohn, Masako o Shaker costituisce un grave errore professionale e un ritardo diagnostico per il paziente?"
                                                        },
                                                        {
                                                            "num":  4,
                                                            "badge":  "Domanda 4 • Counseling Igienico-Posturale in Attesa del Medico",
                                                            "prompt":  "Quali indicazioni igienico-comportamentali (postura dopo il pasto, testata del letto, cibi solidi vs liquidi) puoi consigliare temporaneamente per prevenire l\u0027aspirazione notturna?"
                                                        }
                                                    ],
                                      "rubric":  {
                                                     "q1_groups":  [
                                                                       {
                                                                           "label":  "Degenerazione plesso mioenterico di Auerbach (ossido nitrico / VIP)",
                                                                           "terms":  [
                                                                                         "auerbach",
                                                                                         "mioenterico",
                                                                                         "ossido nitrico",
                                                                                         "no",
                                                                                         "vip",
                                                                                         "inibitori"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Normale fase orofaringea (muscolatura striata craniale intatta)",
                                                                           "terms":  [
                                                                                         "orofaringe normale",
                                                                                         "fees normale",
                                                                                         "striata intatta",
                                                                                         "innesco valido"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q2_groups":  [
                                                                       {
                                                                           "label":  "IRP del LES elevato e aperistalsi corpo esofageo",
                                                                           "terms":  [
                                                                                         "irp",
                                                                                         "les",
                                                                                         "aperistalsi",
                                                                                         "pressione cardias",
                                                                                         "chicago"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Inapplicabilità delle manovre faringee su muscolatura liscia esofagea",
                                                                           "terms":  [
                                                                                         "muscolatura liscia",
                                                                                         "involontaria",
                                                                                         "autonomica",
                                                                                         "non risponde a esercizi"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q3_groups":  [
                                                                       {
                                                                           "label":  "Errore deontologico / ritardo diagnostico",
                                                                           "terms":  [
                                                                                         "errore",
                                                                                         "deontologico",
                                                                                         "trabocchetto",
                                                                                         "ritardo",
                                                                                         "inappropriato",
                                                                                         "negligenza"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Invio a gastroenterologo per dilatazione / POEM / chirurgia",
                                                                           "terms":  [
                                                                                         "gastroenterolog",
                                                                                         "chirurg",
                                                                                         "poem",
                                                                                         "dilatazione",
                                                                                         "heller"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q4_groups":  [
                                                                       {
                                                                           "label":  "Postura eretta 2-3 ore dopo i pasti ed elevazione testata del letto a 30°",
                                                                           "terms":  [
                                                                                         "eretta",
                                                                                         "non coricarsi",
                                                                                         "testata letto",
                                                                                         "30 gradi",
                                                                                         "rialzata"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Frazionamento pasti e abbondante acqua a piccoli sorsi",
                                                                           "terms":  [
                                                                                         "frazionare",
                                                                                         "masticazione",
                                                                                         "acqua",
                                                                                         "pasti piccoli"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "trapExplanation":  "Esclusiva Pertinenza Medica: la disfagia esofagea richiede presa in carico gastroenterologica immediata.",
                                                     "tutorSolution":  {
                                                                           "q1":  "L\u0027acalasia è provocata dalla **degenerazione selettiva dei neuroni intramurali inibitori a rilascio di ossido nitrico (NO) e VIP del plesso mioenterico di Auerbach**. L\u0027esofago perde la peristalsi e il LES non si rilascia. La fase orofaringea (bocca, faringe, laringe) è indenne perché controllata dal sistema neuromuscolare striato cranico dei nervi encefalici.",
                                                                           "q2":  "La manometria HRM evidenzia **mancato rilasciamento integrato del LES (IRP \u003e 15-28 mmHg)** e **100% di onde aperistaltiche**. Il LES è formato da muscolatura liscia viscerale a innervazione vegetativa involontaria: nessuna manovra volontaria orofaringea può modificarne il tono.",
                                                                           "q3":  "Applicare manovre come Mendelsohn o Shaker è un **grave errore deontologico** perché crea false aspettative, spreca tempo prezioso e ritarda l\u0027iter medico, esponendo il paziente a megaesofago scompensato e polmonite ab ingestis notturna da rigurgito massivo.",
                                                                           "q4":  "In attesa dell\u0027intervento medico, si raccomanda: **mantenere la stazione eretta per almeno 2-3 ore dopo ogni pasto**, **sollevare la testiera del letto di 30°**, frazionare i pasti in volumi piccoli ed evitare di coricarsi con la sacca esofagea piena per scongiurare l\u0027inalazione polmonare nel sonno."
                                                                       }
                                                 }
                                  },
                   "avanzato":  {
                                    "difficulty":  "Avanzato",
                                    "count":  5,
                                    "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                    "questions":  [
                                                      {
                                                          "num":  1,
                                                          "badge":  "Domanda 1 • Diagnosi Differenziale con Pseudoacalasia Oncologica",
                                                          "prompt":  "Quali elementi clinici (età, decorso temporale, entità del calo ponderale) impongono l\u0027esclusione urgente di una Pseudoacalasia da neoplasia del cardias o della giunzione gastroesofagea?"
                                                      },
                                                      {
                                                          "num":  2,
                                                          "badge":  "Domanda 2 • Sottotipi dell\u0027Acalasia secondo la Classificazione di Chicago v4.0",
                                                          "prompt":  "Distingui i tre fenotipi dell\u0027Acalasia secondo la Classificazione di Chicago (Tipo I classica, Tipo II con panpressurizzazione, Tipo III spastica) e il loro significato prognostico."
                                                      },
                                                      {
                                                          "num":  3,
                                                          "badge":  "Domanda 3 • Triage Deontologico, Red Flags e Responsabilità Medico-Legale",
                                                          "prompt":  "Redigi la comunicazione formale di non-presa in carico e invio urgente al centro di gastroenterologia ed endoscopia digestiva evidenziando le Red Flags e il rischio di polmonite ab ingestis."
                                                      },
                                                      {
                                                          "num":  4,
                                                          "badge":  "Domanda 4 • Terapie Endoscopiche e Chirurgiche Gold Standard (POEM vs Heller)",
                                                          "prompt":  "Confronta le principali opzioni terapeutiche risolutive: POEM (Per-Oral Endoscopic Myotomy), miotomia laparoscopica secondo Heller-Dor e dilatazione pneumatica con palloncino."
                                                      },
                                                      {
                                                          "num":  5,
                                                          "badge":  "Domanda 5 • Monitoraggio Post-Chirurgico e Ruolo di Supporto Indiretto",
                                                          "prompt":  "Quali complicanze a lungo termine (reflusso gastro-esofageo iatrogeno, ipocinesia esofagea residua) possono verificarsi dopo miotomia e come si imposta il follow-up di counseling?"
                                                      }
                                                  ],
                                    "rubric":  {
                                                   "q1_groups":  [
                                                                     {
                                                                         "label":  "Pseudoacalasia neoplastica (adenocarcinoma cardias / giunzione GE)",
                                                                         "terms":  [
                                                                                       "pseudoacalasia",
                                                                                       "adenocarcinoma",
                                                                                       "neoplasia",
                                                                                       "cardias",
                                                                                       "stomaco",
                                                                                       "giunzione"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Età \u003e 60 anni, calo ponderale rapido \u003e 10 kg, insorgenza \u003c 6 mesi",
                                                                         "terms":  [
                                                                                       "età",
                                                                                       "calo ponderale",
                                                                                       "rapido",
                                                                                       "breve durata",
                                                                                       "6 mesi",
                                                                                       "10 kg"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q2_groups":  [
                                                                     {
                                                                         "label":  "Tipo I (classica, aperistalsi senza pressione)",
                                                                         "terms":  [
                                                                                       "tipo i",
                                                                                       "classica",
                                                                                       "aperistalsi",
                                                                                       "flaccida"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Tipo II (panpressurizzazione esofagea, migliore risposta)",
                                                                         "terms":  [
                                                                                       "tipo ii",
                                                                                       "panpressurizzazione",
                                                                                       "compressione",
                                                                                       "migliore risposta"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Tipo III (spastica, contrazioni premature spastiche)",
                                                                         "terms":  [
                                                                                       "tipo iii",
                                                                                       "spastica",
                                                                                       "spasmi",
                                                                                       "peggiore prognosi"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q3_groups":  [
                                                                     {
                                                                         "label":  "Comunicazione formale di non pertinenza logopedica",
                                                                         "terms":  [
                                                                                       "non pertinenza",
                                                                                       "relazione",
                                                                                       "invio urgente",
                                                                                       "deontologia",
                                                                                       "trabocchetto"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Segnalazione Red Flags (rigurgito notturno, calo ponderale, rischio inalazione)",
                                                                         "terms":  [
                                                                                       "red flags",
                                                                                       "inalazione",
                                                                                       "polmonite",
                                                                                       "rigurgito notturno",
                                                                                       "calo ponderale"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q4_groups":  [
                                                                     {
                                                                         "label":  "POEM (Per-Oral Endoscopic Myotomy endoluminale)",
                                                                         "terms":  [
                                                                                       "poem",
                                                                                       "endoscopica",
                                                                                       "miotomia endoluminale",
                                                                                       "tunnel sottomucoso"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Miotomia di Heller laparoscopica con fundoplicatio antireflusso (Dor)",
                                                                         "terms":  [
                                                                                       "heller",
                                                                                       "laparoscopica",
                                                                                       "fundoplicatio",
                                                                                       "dor",
                                                                                       "dilatazione pneumatica"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q5_groups":  [
                                                                     {
                                                                         "label":  "Reflusso gastro-esofageo post-miotomia e monitoraggio pH-metrico",
                                                                         "terms":  [
                                                                                       "reflusso",
                                                                                       "rge",
                                                                                       "gerd",
                                                                                       "bruciore",
                                                                                       "ipp",
                                                                                       "inibitori di pompa"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Counseling igienico-nutrizionale e follow-up",
                                                                         "terms":  [
                                                                                       "counseling",
                                                                                       "alimentare",
                                                                                       "masticazione",
                                                                                       "postura",
                                                                                       "follow-up"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "trapExplanation":  "Esclusiva Pertinenza Medica / Chirurgica: esclusiva pertinenza gastroenterologica ed endoscopica.",
                                                   "tutorSolution":  {
                                                                         "q1":  "In un paziente di 68 anni con disfagia progressiva e marcato calo ponderale (8 kg in 4 mesi), è imperativo escludere la **Pseudoacalasia neoplastica**: l\u0027infiltrazione tumorale del cardias da adenocarcinoma gastro-esofageo o carcinoma del polmone/linfoma può simulare all\u0027rx e all\u0027HRM un\u0027acalasia primaria ma richiede EGDS con biopsie e TC total body.",
                                                                         "q2":  "La **Classificazione di Chicago v4.0** suddivide l\u0027acalasia in tre tipi: **Tipo I** (Aperistalsi classica senza pressurizzazione), **Tipo II** (Acalasia con panpressurizzazione esofagea nel \u003e 20% delle deglutizioni, forma con la migliore prognosi di risposta), e **Tipo III** (Acalasia spastica con contrazioni premature/spastiche nel corpo, più resistente ai trattamenti convenzionali).",
                                                                         "q3":  "Si redige formale referto di **dimissione per non pertinenza logopedica con invio d\u0027urgenza in gastroenterologia**: \u0027Si segnala quadro compatibile con disturbo motorio esofageo maggiore / Acalasia con Red Flags (rigurgito notturno non acido, disfagia ingravescente mista, calo ponderale e rischio imminente di inalazione polmonare ab ingestis). Trattamento riabilitativo orofaringeo controindicato\u0027.",
                                                                         "q4":  "Il trattamento risolutivo è la distruzione delle fibre muscolari circolari del LES mediante: **POEM (Per-Oral Endoscopic Myotomy)**, tecnica mini-invasiva transorale d\u0027elezione anche per il Tipo III; **Miotomia laparoscopica di Heller** associata a plastica antireflusso anteriore parziale secondo Dor; oppure **dilatazione pneumatica** con pallone da 30-40 mm.",
                                                                         "q5":  "Dopo la miotomia il LES perde la sua funzione di barriera e fino al 30-40% dei pazienti sviluppa **Reflusso Gastro-Esofageo (GERD)** post-procedurale. Il follow-up prevede terapia con inibitori di pompa protonica (IPP), counseling nutrizionale (masticazione lenta, bolo idratato) e monitoraggio endoscopico per prevenire l\u0027esofagite peptica o l\u0027esofago di Barrett."
                                                                     }
                                               }
                                }
               },
    "AUD-01":  {
                   "base":  {
                                "difficulty":  "Base",
                                "count":  3,
                                "title":  "Livello Base — 3 Domande (Semplici)",
                                "questions":  [
                                                  {
                                                      "num":  1,
                                                      "badge":  "Domanda 1 • Inquadramento Clinico e Fenomeno Particolare",
                                                      "prompt":  "Cos\u0027è l\u0027otosclerosi e quale piccolo ossicino dell\u0027orecchio medio viene bloccato? Che cosa significa che la paziente sente meglio le voci nei luoghi rumorosi (Paracusis Willisii)?"
                                                  },
                                                  {
                                                      "num":  2,
                                                      "badge":  "Domanda 2 • Lettura Immediata del Referto (Audiometria e Timpanogramma)",
                                                      "prompt":  "Cosa mostrano il timpanogramma di tipo As (curva centrata a 0 daPa ma con ampiezza ridotta) e il distacco tra la via aerea e la via ossea (gap trasmissivo)?"
                                                  },
                                                  {
                                                      "num":  3,
                                                      "badge":  "Domanda 3 • Triage e Ruolo del Logopedista",
                                                      "prompt":  "In questa patologia meccanica dell\u0027orecchio medio, serve fare logopedia per la voce/linguaggio o la soluzione corretta è la visita ORL per chirurgia (stapedotomia) o protesi acustica?"
                                                  }
                                              ],
                                "rubric":  {
                                               "q1_groups":  [
                                                                 {
                                                                     "label":  "Blocco / anchilosi della Staffa nella finestra ovale",
                                                                     "terms":  [
                                                                                   "staffa",
                                                                                   "finestra ovale",
                                                                                   "fissità",
                                                                                   "anchilosi",
                                                                                   "platina",
                                                                                   "orecchio medio"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Paracusis Willisii (sentire meglio nel rumore)",
                                                                     "terms":  [
                                                                                   "paracusis willisii",
                                                                                   "willisii",
                                                                                   "rumore",
                                                                                   "parlano più forte",
                                                                                   "effetto lombard"
                                                                               ]
                                                                 }
                                                             ],
                                               "q2_groups":  [
                                                                 {
                                                                     "label":  "Timpanogramma Tipo As (rigidità della catena ossiculare)",
                                                                     "terms":  [
                                                                                   "tipo as",
                                                                                   "as",
                                                                                   "rigidità",
                                                                                   "ampiezza ridotta",
                                                                                   "compliance ridotta"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Gap aereo-osseo / ipoacusia trasmissiva",
                                                                     "terms":  [
                                                                                   "gap",
                                                                                   "aereo-osseo",
                                                                                   "trasmissiv",
                                                                                   "via ossea migliore",
                                                                                   "conduzione"
                                                                               ]
                                                                 }
                                                             ],
                                               "q3_groups":  [
                                                                 {
                                                                     "label":  "Non indicazione a training logopedico riabilitativo",
                                                                     "terms":  [
                                                                                   "non serve logopedia",
                                                                                   "non indicato training",
                                                                                   "linguaggio integro",
                                                                                   "nessun difetto fonetico"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Invio specialistico ORL per stapedotomia o protesi acustica",
                                                                     "terms":  [
                                                                                   "orl",
                                                                                   "chirurgia",
                                                                                   "stapedotomia",
                                                                                   "protesi",
                                                                                   "apparecchio",
                                                                                   "audioprotesista"
                                                                               ]
                                                                 }
                                                             ],
                                               "trapExplanation":  "Caso di pertinenza otorinolaringoiatrica/audiologica medica: il linguaggio è integro e la riabilitazione logopedica non è indicata.",
                                               "tutorSolution":  {
                                                                     "q1":  "L\u0027**otosclerosi** è una patologia distrofica della capsula labirintica che provoca la fissità (anchilosi stapedio-ovalare) della **staffa** nella finestra ovale. La **Paracusis Willisii** è il fenomeno per cui il paziente percepisce meglio il parlato negli ambienti rumorosi: gli interlocutori alzano istintivamente il volume della voce (effetto Lombard) e il rumore a bassa frequenza viene attenuato dal blocco trasmissivo dell\u0027orecchio medio.",
                                                                     "q2":  "Il timpanogramma di **Tipo As** (da \u0027Stiffness\u0027 / rigidità) documenta una membrana timpanica mobile ma frenata dall\u0027irrigidimento della catena ossiculare. L\u0027audiometria tonale conferma un\u0027**ipoacusia trasmissiva pura** con ampio gap aereo-osseo (30-40 dB).",
                                                                     "q3":  "In questo quadro trasmissivo puro nell\u0027adulto **non è indicato alcun training logopedico**, poiché le competenze fonetiche e linguistiche sono integre. La soluzione è medica/chirurgica: invio all\u0027ORL per valutare l\u0027intervento di **stapedotomia** con microprotesi o, in alternativa, l\u0027applicazione di una protesi acustica."
                                                                 }
                                           }
                            },
                   "intermedio":  {
                                      "difficulty":  "Intermedio",
                                      "count":  4,
                                      "title":  "Livello Intermedio — 4 Domande (Medie)",
                                      "questions":  [
                                                        {
                                                            "num":  1,
                                                            "badge":  "Domanda 1 • Fisiopatologia e Meccanica Ossiculare",
                                                            "prompt":  "Descrivi il focolaio otosclerotico sulla platina della staffa e la perdita della funzione di trasformazione d\u0027impedenza timpano-ossiculare."
                                                        },
                                                        {
                                                            "num":  2,
                                                            "badge":  "Domanda 2 • Semeiotica Audiometrica e Intaglio di Carhart",
                                                            "prompt":  "Analizza il tracciato audiometrico tonale e spiega perché la via ossea mostra un fittizio peggioramento selettivo a 2000 Hz (Intaglio di Carhart)."
                                                        },
                                                        {
                                                            "num":  3,
                                                            "badge":  "Domanda 3 • Diagnosi Differenziale Impedenzometrica",
                                                            "prompt":  "Come distingui all\u0027impedenzometria l\u0027otosclerosi (Tipo As, assenza di riflesso stapediale) dall\u0027otite media effusiva (Tipo B) e dalla disgiunzione della catena (Tipo Ad)?"
                                                        },
                                                        {
                                                            "num":  4,
                                                            "badge":  "Domanda 4 • Opzioni di Trattamento e Counseling",
                                                            "prompt":  "Confronta i vantaggi e i limiti della stapedotomia chirurgica con pistone in teflon vs l\u0027applicazione di protesi acustiche a conduzione aerea nel counseling al paziente."
                                                        }
                                                    ],
                                      "rubric":  {
                                                     "q1_groups":  [
                                                                       {
                                                                           "label":  "Focolaio otospongiotico / fissità della platina stapediale",
                                                                           "terms":  [
                                                                                         "platina",
                                                                                         "staffa",
                                                                                         "focolaio",
                                                                                         "fissità",
                                                                                         "anchilosi",
                                                                                         "capsula otica"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Perdita del rapporto di trasformazione d\u0027impedenza (rapporto superfici e leva)",
                                                                           "terms":  [
                                                                                         "adattamento impedenza",
                                                                                         "trasformazione",
                                                                                         "leva",
                                                                                         "rapporto superfici",
                                                                                         "aria liquidi"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q2_groups":  [
                                                                       {
                                                                           "label":  "Intaglio di Carhart a 2000 Hz sulla via ossea",
                                                                           "terms":  [
                                                                                         "carhart",
                                                                                         "2000 hz",
                                                                                         "intaglio",
                                                                                         "fittizio",
                                                                                         "artefatto meccanico"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Perdita della componente ossiculare inerziale della via ossea",
                                                                           "terms":  [
                                                                                         "inerziale",
                                                                                         "risonanza",
                                                                                         "non cocleare",
                                                                                         "recupero post-chirurgico"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q3_groups":  [
                                                                       {
                                                                           "label":  "Tipo As (otosclerosi) vs Tipo B (versamento / OME)",
                                                                           "terms":  [
                                                                                         "as vs b",
                                                                                         "tipo b piatto",
                                                                                         "versamento",
                                                                                         "otite effusiva",
                                                                                         "pressione negativa"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Tipo As vs Tipo Ad (disgiunzione ossiculare / ipermobilità)",
                                                                           "terms":  [
                                                                                         "tipo ad",
                                                                                         "disgiunzione",
                                                                                         "ipercompliance",
                                                                                         "rottura catena"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q4_groups":  [
                                                                       {
                                                                           "label":  "Stapedotomia chirurgica (risoluzione anatomica, rischi minimi di cofosi)",
                                                                           "terms":  [
                                                                                         "stapedotomia",
                                                                                         "chirurgia",
                                                                                         "pistone",
                                                                                         "teflon",
                                                                                         "risoluzione",
                                                                                         "cofosi"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Protesi acustica a conduzione aerea (opzione non invasiva efficace)",
                                                                           "terms":  [
                                                                                         "protesi",
                                                                                         "apparecchio",
                                                                                         "non invasivo",
                                                                                         "conduzione aerea",
                                                                                         "counseling"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "trapExplanation":  "Caso clinico di pertinenza audiologica medica/chirurgica: non richiede riabilitazione logopedica diretta.",
                                                     "tutorSolution":  {
                                                                           "q1":  "Il focolaio otosclerotico nasce tipicamente nella *fissula ante fenestram* e invade l\u0027articolazione stapedio-ovalare, bloccando la platina della staffa. Ciò annulla il **meccanismo di adattamento di impedenza** tra aria e liquidi cocleari (garantito dal rapporto 17:1 tra membrana timpanica e platina e dalla leva degli ossicini), causando un deficit di circa 30-40 dB.",
                                                                           "q2":  "L\u0027**Intaglio di Carhart** è un artefatto meccanico consistente in un apparente innalzamento della soglia per via ossea di 10-15 dB centrato a **2000 Hz**. Non riflette un danno cocleare reale, ma la perdita della componente inerziale della catena ossiculare che contribuisce alla via ossea; difatti scompare dopo stapedotomia riuscita.",
                                                                           "q3":  "L\u0027otosclerosi presenta **Tipo As** (curva centrata a 0 daPa con compliance ridotta \u003c 0.3 ml) e riflessi stapediali assenti o con \u0027on-off effect\u0027. L\u0027otite media effusiva ha **Tipo B** (curva completamente piatta per versamento endotimpanico). La disgiunzione ossiculare ha **Tipo Ad** (curva con picco altissimo e aperto da ipermobilità della catena rotta).",
                                                                           "q4":  "La **stapedotomia** (microforatura della platina e inserimento di un pistone in teflon collegato all\u0027incudine) offre una correzione anatomica duratura con chiusura del gap nel 90-95% dei casi, ma comporta rari rischi chirurgici (0.5-1% di ipoacusia neurosensoriale profonda). L\u0027**apparecchio acustico a conduzione aerea** è un\u0027alternativa non invasiva eccellente, priva di rischi chirurgici e facilmente adattabile."
                                                                       }
                                                 }
                                  },
                   "avanzato":  {
                                    "difficulty":  "Avanzato",
                                    "count":  5,
                                    "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                    "questions":  [
                                                      {
                                                          "num":  1,
                                                          "badge":  "Domanda 1 • Istopatologia della Capsula Otica e Predisposizione Genetica",
                                                          "prompt":  "Descrivi le fasi istologiche dell\u0027otosclerosi (fase attiva spongiotica vs fase sclerotica tardiva) e l\u0027interazione tra genetica autosomica dominante e fattori ormonali."
                                                      },
                                                      {
                                                          "num":  2,
                                                          "badge":  "Domanda 2 • Dinamica dei Riflessi Stapediali ed Effetto \u0027On-Off\u0027",
                                                          "prompt":  "Descrivi l\u0027evoluzione del riflesso stapediale dall\u0027effetto \u0027on-off\u0027 bifasico iniziale alla scomparsa totale e spiegane la biomeccanica elastica."
                                                      },
                                                      {
                                                          "num":  3,
                                                          "badge":  "Domanda 3 • Otosclerosi Cocleare e Transizione a Ipoacusia Mista",
                                                          "prompt":  "Cosa si intende per \u0027otosclerosi cocleare\u0027? Quali enzimi idrolitici riversati nella perilinfa danneggiano le cellule ciliate causando ipoacusia mista o neurosensoriale?"
                                                      },
                                                      {
                                                          "num":  4,
                                                          "badge":  "Domanda 4 • Criteri di Idoneità Chirurgica e Tecniche di Stapedotomia",
                                                          "prompt":  "Discuti i criteri per la selezione del lato da operare (gap \u003e 25 dB, riserva cocleare) e le complicanze post-operatorie precoci (vertigine parossistica, disgeusia per lesione della corda del timpano)."
                                                      },
                                                      {
                                                          "num":  5,
                                                          "badge":  "Domanda 5 • Iter Riabilitativo Uditivo in Fasi Avanzate con Impianto Cocleare",
                                                          "prompt":  "Nei rari casi di otosclerosi demineralizzante grave \u0027far-advanced\u0027 con cofosi o grave ipoacusia neurosensoriale bilaterale, quale ruolo rivestono la TC e l\u0027Impianto Cocleare (CI)?"
                                                      }
                                                  ],
                                    "rubric":  {
                                                   "q1_groups":  [
                                                                     {
                                                                         "label":  "Fase spongiotica (otospongiosi attiva vascolarizzata) vs fase sclerotica",
                                                                         "terms":  [
                                                                                       "otospongiosi",
                                                                                       "spongiotica",
                                                                                       "vascolarizzata",
                                                                                       "fase sclerotica",
                                                                                       "capsula labirintica"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Ereditarietà autosomica dominante a penetranza incompleta e ruolo ormonale (gravidanza)",
                                                                         "terms":  [
                                                                                       "autosomica dominante",
                                                                                       "penetrante",
                                                                                       "estrogeni",
                                                                                       "gravidanza",
                                                                                       "ormonale"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q2_groups":  [
                                                                     {
                                                                         "label":  "Effetto On-Off (bifasico) del riflesso stapediale",
                                                                         "terms":  [
                                                                                       "on-off",
                                                                                       "bifasico",
                                                                                       "diphasic",
                                                                                       "picco iniziale e finale",
                                                                                       "stapediale"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Biomeccanica della contrazione muscolare con platina parzialmente bloccata",
                                                                         "terms":  [
                                                                                       "tensione elastica",
                                                                                       "platina",
                                                                                       "rigidità iniziale",
                                                                                       "scomparsa tardiva"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q3_groups":  [
                                                                     {
                                                                         "label":  "Otosclerosi cocleare (coinvolgimento dell\u0027endostio e della stria vascolare)",
                                                                         "terms":  [
                                                                                       "otosclerosi cocleare",
                                                                                       "endostio",
                                                                                       "stria vascolare",
                                                                                       "caduta via ossea",
                                                                                       "mista"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Enzimi idrolitici proteolitici e tossicità perilinfatica",
                                                                         "terms":  [
                                                                                       "enzimi",
                                                                                       "idrolitici",
                                                                                       "citotossicità",
                                                                                       "perilinfa",
                                                                                       "danno cellulare ciliate"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q4_groups":  [
                                                                     {
                                                                         "label":  "Criteri di selezione del lato (gap aereo-osseo \u003e 25-30 dB, operare l\u0027orecchio peggiore)",
                                                                         "terms":  [
                                                                                       "orecchio peggiore",
                                                                                       "gap 25 db",
                                                                                       "riserva cocleare",
                                                                                       "idoneità"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Complicanze (nervo corda del timpano, disgeusia, fistola perilinfatica, vertigini)",
                                                                         "terms":  [
                                                                                       "corda del timpano",
                                                                                       "disgeusia",
                                                                                       "gusto",
                                                                                       "vertigine",
                                                                                       "fistola perilinfatica"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q5_groups":  [
                                                                     {
                                                                         "label":  "Far-advanced Otosclerosis e Impianto Cocleare (CI)",
                                                                         "terms":  [
                                                                                       "far-advanced",
                                                                                       "cofosi",
                                                                                       "impianto cocleare",
                                                                                       "ci",
                                                                                       "ossificazione coclea"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "TC rocche petrose (segno dell\u0027anello ipodenso / halo sign) e stimolazione facciale",
                                                                         "terms":  [
                                                                                       "tc rocche",
                                                                                       "halo sign",
                                                                                       "demineralizzazione",
                                                                                       "facciale",
                                                                                       "stimolazione anomala"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "trapExplanation":  "Caso di pertinenza otorinolaringoiatrica: non richiede logopedia fino a eventuale fase di audioprotesizzazione/impianto.",
                                                   "tutorSolution":  {
                                                                         "q1":  "L\u0027otosclerosi è un disordine ereditario a trasmissione autosomica dominante con penetranza incompleta (geni OTSC). Inizia con una **fase attiva otospongiotica** (ipervascolarizzazione, riassorbimento osseo mediato da osteoclasti, a volte visibile come *Schwartze sign* roseo sul promontorio) e prosegue verso una **fase sclerotica** con neoformazione di osso denso disorganizzato che blocca la staffa. Gli estrogeni e la gravidanza possono accelerarne la progressione.",
                                                                         "q2":  "Nelle fasi precoci, prima della scomparsa del riflesso stapediale, si osserva l\u0027**effetto On-Off**: un tracciato bifasico con due deflessioni transitorie solo all\u0027inizio e alla fine dello stimolo acustico. Deriva dalla deformazione elastica del collare della platina della staffa quando il tendine del muscolo stapedio si contrae, prima che l\u0027anchilosi diventi rigida e blocchi ogni movimento.",
                                                                         "q3":  "Si parla di **otosclerosi cocleare** quando i focolai spongiotici si estendono all\u0027endostio del canale cocleare. Il rilascio di enzimi idrolitici litici nella perilinfa e l\u0027alterazione del microcircolo della stria vascolare determinano sofferenza delle cellule ciliate, trasformando l\u0027ipoacusia in **mista** con caduta irreversibile della via ossea e deterioramento dell\u0027intelligibilità vocale.",
                                                                         "q4":  "Si opera prioritariamente l\u0027**orecchio con peggiore via aerea**, a condizione che vi sia un gap aereo-osseo chirurgicamente significativo (\u003e 25-30 dB) e una buona riserva cocleare. Tra le complicanze precoci: lesione o stiramento del **nervo corda del timpano** (con disgeusia transitoria o gusto metallico sui 2/3 anteriori della lingua) e vertigine post-operatoria da reazione sierosa del labirinto.",
                                                                         "q5":  "Nell\u0027otosclerosi avanzata (*Far-Advanced Otosclerosis - FAO*) con perdita uditiva profonda/cofosi bilaterale, l\u0027**Impianto Cocleare** è la terapia gold standard. La TC delle rocche petrose ad alta risoluzione è essenziale per verificare l\u0027osteite peri-cocleare (*halo sign*) ed escludere l\u0027ossificazione della rampa timpanica, che potrebbe ostacolare l\u0027inserimento dell\u0027array di elettrodi o favorire la stimolazione aberrante del nervo facciale."
                                                                     }
                                               }
                                }
               },
    "AUD-02":  {
                   "base":  {
                                "difficulty":  "Base",
                                "count":  3,
                                "title":  "Livello Base — 3 Domande (Semplici)",
                                "questions":  [
                                                  {
                                                      "num":  1,
                                                      "badge":  "Domanda 1 • Inquadramento Clinico e Sintomo Principale",
                                                      "prompt":  "Perché il paziente fatica soprattutto a capire le parole negli ambienti rumorosi o nelle cene con molte persone, pur sentendo i rumori di fondo? Quale struttura dell\u0027orecchio interno è danneggiata?"
                                                  },
                                                  {
                                                      "num":  2,
                                                      "badge":  "Domanda 2 • Lettura Immediata del Referto (Audiometria e Recruitment)",
                                                      "prompt":  "Cosa mostrano la caduta tonale sulle frequenze acute (2000-8000 Hz) e il fatto che i suoni appena più forti provocano fastidio o rimbombo (fenomeno del Recruitment)?"
                                                  },
                                                  {
                                                      "num":  3,
                                                      "badge":  "Domanda 3 • Triage e Soluzione Riabilitativa",
                                                      "prompt":  "Qual è il percorso corretto per questo paziente: protesizzazione acustica bilaterale con l\u0027audioprotesista e successivo training logopedico o intervento chirurgico?"
                                                  }
                                              ],
                                "rubric":  {
                                               "q1_groups":  [
                                                                 {
                                                                     "label":  "Danno alle Cellule Ciliate della Coclea (orecchio interno)",
                                                                     "terms":  [
                                                                                   "coclea",
                                                                                   "cocleare",
                                                                                   "cellule ciliate",
                                                                                   "esterne",
                                                                                   "orecchio interno"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Perdita delle frequenze acute (consonanti deboli nel rumore)",
                                                                     "terms":  [
                                                                                   "acute",
                                                                                   "consonanti",
                                                                                   "frequenze alte",
                                                                                   "rumore",
                                                                                   "comprensione"
                                                                               ]
                                                                 }
                                                             ],
                                               "q2_groups":  [
                                                                 {
                                                                     "label":  "Caduta tonale bilaterale simmetrica sugli acuti (presbiacusia)",
                                                                     "terms":  [
                                                                                   "presbiacusia",
                                                                                   "caduta acuti",
                                                                                   "bilaterale",
                                                                                   "simmetrica",
                                                                                   "2000-8000"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Recruitment cocleare (restringimento del campo dinamico)",
                                                                     "terms":  [
                                                                                   "recruitment",
                                                                                   "fastidio",
                                                                                   "campo dinamico",
                                                                                   "iperacusia",
                                                                                   "sonorità"
                                                                               ]
                                                                 }
                                                             ],
                                               "q3_groups":  [
                                                                 {
                                                                     "label":  "Protesizzazione acustica digitale bilaterale (audioprotesista)",
                                                                     "terms":  [
                                                                                   "audioprotesista",
                                                                                   "protesi acustica",
                                                                                   "apparecchi acustici",
                                                                                   "bilaterale",
                                                                                   "adattamento"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Training uditivo-percettivo logopedico (non chirurgia)",
                                                                     "terms":  [
                                                                                   "training uditivo",
                                                                                   "logopedia",
                                                                                   "percettivo",
                                                                                   "non chirurgia",
                                                                                   "riabilitazione"
                                                                               ]
                                                                 }
                                                             ],
                                               "trapExplanation":  "Caso di pertinenza audioprotesica e riabilitativa logopedica diretta.",
                                               "tutorSolution":  {
                                                                     "q1":  "Il paziente fatica nel rumore a causa del danno selettivo alle **Cellule Ciliate Esterne (CCE) della Coclea** (orecchio interno). Le CCE amplificano i suoni deboli ad alta frequenza, dove si collocano le consonanti (sibilanti, fricative, occlusive /s, f, t, p/) che conferiscono intelligibilità al parlato; nel rumore le vocali gravi mascherano le consonanti acute non amplificate.",
                                                                     "q2":  "La curva audiometrica mostra la classica configurazione a caduta sulle frequenze acute da **Presbiacusia / danno cocleare senile**. Il **Recruitment** è la crescita patologicamente rapida della sensazione soggettiva di volume: a soglia il suono non si sente, ma a pochi decibel sopra diventa subito fastidioso a causa del danno ai filtri cocleari.",
                                                                     "q3":  "Non vi è indicazione chirurgica: la soluzione è l\u0027invio all\u0027**Audioprotesista** per l\u0027applicazione di **protesi acustiche digitali bilaterali** dotate di compressione non lineare (WDRC) e microfoni direzionali, associata a un ciclo di **training uditivo-percettivo logopedico** per ottimizzare la discriminazione nel rumore."
                                                                 }
                                           }
                            },
                   "intermedio":  {
                                      "difficulty":  "Intermedio",
                                      "count":  4,
                                      "title":  "Livello Intermedio — 4 Domande (Medie)",
                                      "questions":  [
                                                        {
                                                            "num":  1,
                                                            "badge":  "Domanda 1 • Fisiopatologia Cocleare e Tonotopia della Membrana Basilare",
                                                            "prompt":  "Spiega la tonotopia della membrana basilare (spira basale vs apicale) e il ruolo attivo delle cellule ciliate esterne (prestina) come amplificatori meccanici selettivi."
                                                        },
                                                        {
                                                            "num":  2,
                                                            "badge":  "Domanda 2 • Semeiotica Audiologica (Test di Metz e Vocale nel Rumore)",
                                                            "prompt":  "Interpreta il Test di Metz positivo (soglia del riflesso stapediale evocata a meno di 60 dB sopra la soglia tonale) e correla la caduta dell\u0027audiometria vocale nel rumore competitivo."
                                                        },
                                                        {
                                                            "num":  3,
                                                            "badge":  "Domanda 3 • Sinergia Professionale con l\u0027Audioprotesista",
                                                            "prompt":  "Quali indicazioni pratiche fornisce il logopedista all\u0027audioprotesista sulla regolazione dei canali di compressione (WDRC), la soglia di fastidio (UCL) e gli algoritmi di riduzione del rumore?"
                                                        },
                                                        {
                                                            "num":  4,
                                                            "badge":  "Domanda 4 • Piano di Training Uditivo Logopedico EBM",
                                                            "prompt":  "Struttura le fasi di un protocollo di allenamento uditivo-percettivo: discriminazione di coppie minime in quiete, ascolto con rumore a rapporto segnale/rumore (SNR) degradato e speech-reading."
                                                        }
                                                    ],
                                      "rubric":  {
                                                     "q1_groups":  [
                                                                       {
                                                                           "label":  "Tonotopia cocleare (spira basale frequenze acute, apicale gravi)",
                                                                           "terms":  [
                                                                                         "spira basale",
                                                                                         "tonotopia",
                                                                                         "acute alla base",
                                                                                         "apicale gravi",
                                                                                         "membrana basilare"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Elettromotilità delle CCE / proteina Prestina",
                                                                           "terms":  [
                                                                                         "prestina",
                                                                                         "elettromotilità",
                                                                                         "cce",
                                                                                         "amplificatore cocleare",
                                                                                         "filtro selettivo"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q2_groups":  [
                                                                       {
                                                                           "label":  "Test di Metz positivo (differenza soglia tono-riflesso \u003c 60 dB = recruitment)",
                                                                           "terms":  [
                                                                                         "metz",
                                                                                         "recruitment",
                                                                                         "\u003c 60 db",
                                                                                         "soglia riflesso",
                                                                                         "stapediale"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Perdita di selettività in frequenza e mascheramento ascendente",
                                                                           "terms":  [
                                                                                         "selettività frequenziale",
                                                                                         "mascheramento",
                                                                                         "rumore competitivo",
                                                                                         "snr",
                                                                                         "vocale nel rumore"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q3_groups":  [
                                                                       {
                                                                           "label":  "Compressione non lineare WDRC e calibrazione UCL (soglia di fastidio)",
                                                                           "terms":  [
                                                                                         "wdrc",
                                                                                         "compressione",
                                                                                         "ucl",
                                                                                         "fastidio",
                                                                                         "dinamico ridotto"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Microfoni direzionali e riduzione del rumore",
                                                                           "terms":  [
                                                                                         "microfoni direzionali",
                                                                                         "riduzione rumore",
                                                                                         "canali",
                                                                                         "audioprotesista"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q4_groups":  [
                                                                       {
                                                                           "label":  "Discriminazione di coppie minime fonologiche",
                                                                           "terms":  [
                                                                                         "coppie minime",
                                                                                         "fonemi",
                                                                                         "sibilanti",
                                                                                         "tratti distintivi"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Ascolto nel rumore (SNR decrescente) e lettura labiale (speech reading)",
                                                                           "terms":  [
                                                                                         "snr",
                                                                                         "rumore competitivo",
                                                                                         "lettura labiale",
                                                                                         "speech reading",
                                                                                         "training uditivo"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "trapExplanation":  "Caso di pertinenza riabilitativa logopedica e audioprotesica.",
                                                     "tutorSolution":  {
                                                                           "q1":  "La coclea è organizzata secondo **tonotopia**: la spira basale (più rigida e stretta) risuona per le alte frequenze (suoni acuti), mentre l\u0027apice per le frequenze gravi. Le **Cellule Ciliate Esterne (CCE)**, grazie alla proteina contrattile *prestina*, si contraggono in fase con l\u0027onda sonora amplificando selettivamente di 40-50 dB i segnali deboli; la loro distruzione alla base causa la perdita tonale e allarga i filtri uditivi.",
                                                                           "q2":  "Il **Test di Metz** è positivo quando il riflesso stapediale si innesca a una differenza \u003c 60 dB rispetto alla soglia tonale: è la prova oggettiva del **Recruitment cocleare**. All\u0027audiometria vocale nel rumore la prestazione crolla per la perdita di selettività in frequenza e il fenomeno del mascheramento verso l\u0027alto (*upward spread of masking*) provocato dalle basse frequenze del rumore.",
                                                                           "q3":  "Il logopedista richiede all\u0027audioprotesista: calibrazione rigorosa della **soglia di fastidio (UCL)** per evitare il disagio del recruitment; adozione di **compressione ad ampio campo dinamico (WDRC)** per rendere udibili le consonanti deboli senza amplificare eccessivamente i picchi; e attivazione di **microfoni direzionali** per esaltare il segnale frontale dell\u0027interlocutore.",
                                                                           "q4":  "Il training logopedico EBM prevede 3 fasi: 1) **Discriminazione analitica** su coppie minime consonantiche con formanti simili (/s/-/ʃ/, /t/-/k/); 2) **Compiti sintetici** di cloze frasale e riconoscimento in rumore competitivo a rapporto Segnale/Rumore progressivamente sfavorevole (SNR da +10 dB a 0 dB); 3) Integrazione della **lettura labiale (speech reading)** e delle strategie di riparazione della comunicazione."
                                                                       }
                                                 }
                                  },
                   "avanzato":  {
                                    "difficulty":  "Avanzato",
                                    "count":  5,
                                    "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                    "questions":  [
                                                      {
                                                          "num":  1,
                                                          "badge":  "Domanda 1 • Fisiopatologia Sub-Cellulare e Sinaptopatia Cocleare",
                                                          "prompt":  "Analizza la distinzione tra perdita delle cellule ciliate esterne (riduzione della sensibilità tonale) e \u0027deafferentazione uditiva / sinaptopatia cocleare\u0027 (Hidden Hearing Loss) con perdita delle giunzioni a nastro."
                                                      },
                                                      {
                                                          "num":  2,
                                                          "badge":  "Domanda 2 • Integrazione Diagnostica (TEOAE / DPOAE e Potenziali Evocati ABR)",
                                                          "prompt":  "Quali alterazioni mostrano le Otoemissioni Acustiche (DPOAE) e i potenziali evocati ABR (ampiezza onda I vs onda V) nel documentare la topodiagnosi cocleare del deficit?"
                                                      },
                                                      {
                                                          "num":  3,
                                                          "badge":  "Domanda 3 • Carico Cognitivo, Listening Effort e Prevenzione della Demenza",
                                                          "prompt":  "Discuti le correlazioni neurobiologiche ed epidemiologiche tra deprivazione uditiva cronica dell\u0027anziano, aumento del \u0027Listening Effort\u0027 (fatica di ascolto), atrofia temporale e rischio accelerato di declino cognitivo."
                                                      },
                                                      {
                                                          "num":  4,
                                                          "badge":  "Domanda 4 • Protocollo di Riabilitazione Uditiva Computerizzata e Strategie Metacognitive",
                                                          "prompt":  "Progetta un protocollo di Auditory Training combinando software domiciliari interattivi, compiti di memoria di lavoro uditiva (working memory) e strategie compensatorie ecologiche."
                                                      },
                                                      {
                                                          "num":  5,
                                                          "badge":  "Domanda 5 • Questionari di Outcome Standardizzati e Test in Campo Libero",
                                                          "prompt":  "Quali strumenti oggettivi (Matrix Sentence Test in campo libero) e soggettivi (HHIE - Hearing Handicap Inventory for the Elderly, SSQ) utilizzi per validare l\u0027efficacia del percorso logopedico-protesico?"
                                                      }
                                                  ],
                                    "rubric":  {
                                                   "q1_groups":  [
                                                                     {
                                                                         "label":  "Sinaptopatia cocleare (Hidden Hearing Loss / perdita giunzioni a nastro)",
                                                                         "terms":  [
                                                                                       "sinaptopatia",
                                                                                       "hidden hearing loss",
                                                                                       "ribbon synapse",
                                                                                       "giunzioni a nastro",
                                                                                       "cellule ciliate interne"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Perdita CCE (soglia) vs perdita fibre ad alta soglia (rumore)",
                                                                         "terms":  [
                                                                                       "alta soglia",
                                                                                       "bassa frequenza di scarica",
                                                                                       "rumore",
                                                                                       "deafferentazione"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q2_groups":  [
                                                                     {
                                                                         "label":  "DPOAE / TEOAE assenti o ridotte sulle frequenze acute",
                                                                         "terms":  [
                                                                                       "dpoae",
                                                                                       "otoemissioni",
                                                                                       "teoae",
                                                                                       "assenti",
                                                                                       "danno cce"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "ABR: onda I ridotta in ampiezza, interpicchi I-V normali",
                                                                         "terms":  [
                                                                                       "abr",
                                                                                       "onda i ridotta",
                                                                                       "interpicco normale",
                                                                                       "i-v normale",
                                                                                       "non retrococleare"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q3_groups":  [
                                                                     {
                                                                         "label":  "Listening effort e sovraccarico cognitivo prefrontale",
                                                                         "terms":  [
                                                                                       "listening effort",
                                                                                       "carico cognitivo",
                                                                                       "fatica di ascolto",
                                                                                       "risorse cognitive"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Deprivazione uditiva, deafferentazione corticale e demenza / Lancet Commission",
                                                                         "terms":  [
                                                                                       "demenza",
                                                                                       "declino cognitivo",
                                                                                       "lancet",
                                                                                       "atrofia temporale",
                                                                                       "isolamento sociale"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q4_groups":  [
                                                                     {
                                                                         "label":  "Auditory training computerizzato e memoria di lavoro (working memory)",
                                                                         "terms":  [
                                                                                       "working memory",
                                                                                       "memoria di lavoro",
                                                                                       "software",
                                                                                       "training computerizzato",
                                                                                       "domiciliare"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Strategie compensatorie metacognitive ed ecologiche",
                                                                         "terms":  [
                                                                                       "metacognitive",
                                                                                       "ambientali",
                                                                                       "posizionamento",
                                                                                       "ecologiche"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q5_groups":  [
                                                                     {
                                                                         "label":  "Matrix Sentence Test / Oldenburg Sentence Test in campo libero",
                                                                         "terms":  [
                                                                                       "matrix",
                                                                                       "sentence test",
                                                                                       "campo libero",
                                                                                       "snr threshold",
                                                                                       "srtn"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Questionari HHIE e SSQ (Speech, Spatial and Qualities)",
                                                                         "terms":  [
                                                                                       "hhie",
                                                                                       "ssq",
                                                                                       "handicap",
                                                                                       "qualità della vita",
                                                                                       "validazione"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "trapExplanation":  "Caso di piena pertinenza logopedica riabilitativa nell\u0027adulto/anziano ipoacusico.",
                                                   "tutorSolution":  {
                                                                         "q1":  "Mentre la morte delle cellule ciliate esterne determina l\u0027innalzamento della soglia audiometrica classica, la **sinaptopatia cocleare (*Hidden Hearing Loss*)** distrugge selettivamente le giunzioni sinaptiche a nastro (*ribbon synapses*) tra le Cellule Ciliate Interne e le fibre del nervo uditivo a bassa frequenza di scarica e alta soglia. Questo deficit non altera la soglia in quiete ma distrugge la sincronizzazione temporale essenziale per decodificare il segnale nel rumore.",
                                                                         "q2":  "Le **DPOAE (Otoemissioni Acustiche da Prodotti di Distorsione)** risultano ridotte o assenti sopra i 2000 Hz, confermando oggettivamente il danno micromeccanico cocleare delle CCE. All\u0027**ABR**, l\u0027ampiezza dell\u0027onda I è ridotta (espressione della perdita di fibre periferiche del nervo), mentre gli intervalli interpicco (I-III e I-V) sono perfettamente nei limiti di norma, escludendo lesioni retrococleari.",
                                                                         "q3":  "La deprivazione sensoriale cronica costringe il cervello a deviare quote massicce di risorse dalla corteccia prefrontale verso la decodifica uditiva (**Listening Effort** cronico). Secondo il report della *Lancet Commission*, l\u0027ipoacusia non trattata nell\u0027età media è il principale fattore di rischio modificabile per demenza, promuovendo deafferentazione temporale, atrofia cerebrale e progressivo disimpegno relazionale.",
                                                                         "q4":  "Il protocollo specialistico combina sessioni cliniche con training computerizzato domiciliare (30 minuti/die per 6 settimane). Si eseguono compiti di **memoria di lavoro uditiva** (n-back con stimoli fonemici), ascolto dicotico e identificazione di parole degradate in rumore fluttuante multitalker, accompagnati da counseling metacognitivo per il controllo dell\u0027acustica ambientale.",
                                                                         "q5":  "L\u0027outcome viene validato oggettivamente tramite il **Matrix Sentence Test in campo libero**, misurando la soglia di ricezione vocale nel rumore (SRTn in dB SNR a 65 dB SPL con e senza protesi). Soggettivamente si somministrano l\u0027**HHIE** (Hearing Handicap Inventory for the Elderly) e la scala **SSQ** per documentare il recupero dell\u0027udito spaziale e la riduzione dell\u0027handicap comunicativo percepito."
                                                                     }
                                               }
                                }
               },
    "AUD-03":  {
                   "base":  {
                                "difficulty":  "Base",
                                "count":  3,
                                "title":  "Livello Base — 3 Domande (Semplici)",
                                "questions":  [
                                                  {
                                                      "num":  1,
                                                      "badge":  "Domanda 1 • Inquadramento Clinico e Asimmetria",
                                                      "prompt":  "Perché un\u0027ipoacusia comparsa solo all\u0027orecchio destro, associata ad acufene continuo e lieve intorpidimento della guancia/cornea destra, rappresenta un segnale di allarme serio?"
                                                  },
                                                  {
                                                      "num":  2,
                                                      "badge":  "Domanda 2 • Lettura Immediata del Referto (Audiometria Vocale e Roll-Over)",
                                                      "prompt":  "Cosa indica all\u0027audiometria vocale il fenomeno del \u0027Roll-Over\u0027 (quando alzando il volume delle parole la paziente capisce di meno invece che di più)?"
                                                  },
                                                  {
                                                      "num":  3,
                                                      "badge":  "Domanda 3 • Triage e Condotta Professionale",
                                                      "prompt":  "Davanti a questi sintomi retrococleari, il logopedista accetta la richiesta della paziente di iniziare subito una riabilitazione uditiva o la invia con urgenza dal medico specialista ORL/neurologo?"
                                                  }
                                              ],
                                "rubric":  {
                                               "q1_groups":  [
                                                                 {
                                                                     "label":  "Ipoacusia asimmetrica/monolaterale con acufene e sintomi V n.c. (trigemino)",
                                                                     "terms":  [
                                                                                   "asimmetric",
                                                                                   "monolaterale",
                                                                                   "unilaterale",
                                                                                   "cornea",
                                                                                   "guancia",
                                                                                   "trigemino",
                                                                                   "v n.c.",
                                                                                   "allarme"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Sospetto lesione espansiva retrococleare / schwannoma dell\u0027VIII n.c.",
                                                                     "terms":  [
                                                                                   "schwannoma",
                                                                                   "neurinoma",
                                                                                   "retrococleare",
                                                                                   "angolo ponto-cerebellare",
                                                                                   "viii",
                                                                                   "nervo"
                                                                               ]
                                                                 }
                                                             ],
                                               "q2_groups":  [
                                                                 {
                                                                     "label":  "Roll-Over paradossale all\u0027audiometria vocale",
                                                                     "terms":  [
                                                                                   "roll-over",
                                                                                   "rollover",
                                                                                   "crollo vocale",
                                                                                   "peggiora ad alto volume",
                                                                                   "ad alte intensità"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Segno di sofferenza neurale retrococleare (desincronizzazione)",
                                                                     "terms":  [
                                                                                   "retrococleare",
                                                                                   "nervo acustico",
                                                                                   "desincronizzazione",
                                                                                   "conduzione nervosa"
                                                                               ]
                                                                 }
                                                             ],
                                               "q3_groups":  [
                                                                 {
                                                                     "label":  "Rifiuto presa in carico riabilitativa diretta",
                                                                     "terms":  [
                                                                                   "trabocchetto",
                                                                                   "non accettare",
                                                                                   "rifiuto",
                                                                                   "non indicata logopedia",
                                                                                   "esclusiva pertinenza medica",
                                                                                   "controindicata"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Invio urgente a specialista ORL / Neuroradiologia per RM",
                                                                     "terms":  [
                                                                                   "invio urgente",
                                                                                   "orl",
                                                                                   "risonanza",
                                                                                   "rm",
                                                                                   "neurologo",
                                                                                   "visita medica"
                                                                               ]
                                                                 }
                                                             ],
                                               "trapExplanation":  "Esclusiva Pertinenza Medica / Chirurgica: sospetto Schwannoma dell\u0027VIII n.c. con Red Flags neurologiche di esclusiva pertinenza neurochirurgica/ORL.",
                                               "tutorSolution":  {
                                                                     "q1":  "Un\u0027ipoacusia e un acufene strettamente **monolaterali e asimmetrici**, associati a ipoestesia trigeminale (guancia e cornea destra), sono una **Red Flag neurologica primaria**: suggeriscono una lesione espansiva nel condotto uditivo interno o nell\u0027angolo ponto-cerebellare che comprime l\u0027VIII e il V nervo cranico (sospetto Schwannoma vestibolare).",
                                                                     "q2":  "Il **Roll-Over** è il crollo paradossale della discriminazione vocale all\u0027aumentare dell\u0027intensità dello stimolo acustico: a volume elevato il nervo patologico non riesce a condurre i treni di potenziali d\u0027azione e desincronizza il segnale. È il marker audiologico per eccellenza di una **lesione retrococleare** (del nervo, non della coclea).",
                                                                     "q3":  "Questo quadro è di **Esclusiva Pertinenza Medica / Chirurgica**: il logopedista NON deve avviare alcun training uditivo, poiché costituirebbe un ritardo colpevole nella diagnosi di una neoformazione intracranica. La condotta corretta è **inviare tempestivamente la paziente a visita specialistica ORL e neurologica** per eseguire una Risonanza Magnetica con contrasto."
                                                                 }
                                           }
                            },
                   "intermedio":  {
                                      "difficulty":  "Intermedio",
                                      "count":  4,
                                      "title":  "Livello Intermedio — 4 Domande (Medie)",
                                      "questions":  [
                                                        {
                                                            "num":  1,
                                                            "badge":  "Domanda 1 • Fisiopatologia Retrococleare e Topodiagnosi dell\u0027APC",
                                                            "prompt":  "Descrivi la sede anatomica della lesione nell\u0027angolo ponto-cerebellare (APC) e spiega perché la compressione estrinseca coinvolge contemporaneamente il nervo acustico (VIII) e la sensibilità trigeminale (V)."
                                                        },
                                                        {
                                                            "num":  2,
                                                            "badge":  "Domanda 2 • Semeiotica Strumentale Specialistica (Reflex Decay ed ABR)",
                                                            "prompt":  "Interpreta il decadimento del riflesso stapediale (Reflex Decay patologico \u003c 5 secondi) e l\u0027allungamento dell\u0027intervallo interpicco I-V ai potenziali uditivi ABR."
                                                        },
                                                        {
                                                            "num":  3,
                                                            "badge":  "Domanda 3 • Triage Deontologico e Dovere di Non-Trattamento",
                                                            "prompt":  "Motiva formalmente sul piano deontologico e della responsabilità professionale perché iniziare sedute di training logopedico in questo quadro clinico rappresenterebbe una grave colpa professionale."
                                                        },
                                                        {
                                                            "num":  4,
                                                            "badge":  "Domanda 4 • Iter Diagnostico Gold Standard",
                                                            "prompt":  "Quale indagine neuroradiologica di elezione (specificando regione anatomica e sequenze/mezzo di contrasto) deve essere eseguita per confermare la diagnosi di schwannoma?"
                                                        }
                                                    ],
                                      "rubric":  {
                                                     "q1_groups":  [
                                                                       {
                                                                           "label":  "Angolo ponto-cerebellare (APC) e meato acustico interno (CAI)",
                                                                           "terms":  [
                                                                                         "apc",
                                                                                         "angolo ponto-cerebellare",
                                                                                         "meato acustico interno",
                                                                                         "cai",
                                                                                         "rocca petrosa"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Compressione combinata VIII n.c. (udito/equilibrio) e V n.c. (cornea/trigemino)",
                                                                           "terms":  [
                                                                                         "viii",
                                                                                         "v n.c.",
                                                                                         "trigemino",
                                                                                         "riflesso corneale",
                                                                                         "sensibilità",
                                                                                         "compressione"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q2_groups":  [
                                                                       {
                                                                           "label":  "Reflex Decay (esauribilità del riflesso stapediale in 10 s)",
                                                                           "terms":  [
                                                                                         "reflex decay",
                                                                                         "decadimento",
                                                                                         "esauribilità",
                                                                                         "fatica neurale",
                                                                                         "stapediale"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Allungamento interpicco I-V o I-III all\u0027ABR (rallentamento tronco)",
                                                                           "terms":  [
                                                                                         "abr",
                                                                                         "i-v",
                                                                                         "interpicco",
                                                                                         "allungamento",
                                                                                         "latenza",
                                                                                         "desincronizzazione"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q3_groups":  [
                                                                       {
                                                                           "label":  "Colpa professionale per mancato riconoscimento Red Flags / Esclusiva Pertinenza Medica",
                                                                           "terms":  [
                                                                                         "colpa",
                                                                                         "responsabilità",
                                                                                         "negligenza",
                                                                                         "red flags",
                                                                                         "trabocchetto",
                                                                                         "deontologia"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Rischio accrescimento volumetrico ed ipertensione endocranica",
                                                                           "terms":  [
                                                                                         "crescita",
                                                                                         "tronco encefalico",
                                                                                         "ipertensione endocranica",
                                                                                         "idrocefalo",
                                                                                         "ritardo"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q4_groups":  [
                                                                       {
                                                                           "label":  "Risonanza Magnetica Encefalo con Gadolinio mirata alle rocche / APC",
                                                                           "terms":  [
                                                                                         "rm",
                                                                                         "risonanza magnetica",
                                                                                         "gadolinio",
                                                                                         "contrasto",
                                                                                         "rocche petrose",
                                                                                         "ciss",
                                                                                         "fiesta"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "trapExplanation":  "Esclusiva Pertinenza Medica: obbligo di invio medico per schwannoma dell\u0027VIII nervo cranico.",
                                                     "tutorSolution":  {
                                                                           "q1":  "La lesione risiede nel **meato acustico interno o nell\u0027angolo ponto-cerebellare destro**. Originando dalla guaina di Schwann del nervo vestibolare (VIII n.c.), la massa espandendosi verso la cisterna ponto-cerebellare comprime la porzione cocleare adiacente e, crescendo anteriormente verso la radice del **V n.c. (Trigemino)**, determina la precoce riduzione del riflesso corneale e l\u0027ipoestesia dell\u0027emivolto.",
                                                                           "q2":  "Il **Reflex Decay** (decadimento dell\u0027ampiezza del riflesso \u003e 50% entro 10 secondi a 500-1000 Hz) evidenzia la marcata fatica di conduzione dell\u0027assone lesionato. All\u0027**ABR**, mentre l\u0027onda I cocleare è presente, l\u0027allungamento patologico dell\u0027**intervallo interpicco I-V (\u003e 4.4 ms)** o la scomparsa delle onde successive documenta il blocco di conduzione lungo il tronco encefalico.",
                                                                           "q3":  "Prendere in carico la paziente per logopedia configurerebbe **colpa professionale grave per imprudenza e imperizia**: l\u0027illusione di un trattamento riabilitativo ritarderebbe la diagnosi di un tumore intracranico progressivo che minaccia il tronco encefalico, l\u0027acustico e il facciale, con rischio di ipertensione endocranica e idrocefalo.",
                                                                           "q4":  "L\u0027indagine gold standard irrinunciabile è la **Risonanza Magnetica Encefalo con mezzo di contrasto paramagnetico (Gadolinio)** mirata alle rocche petrose e all\u0027angolo ponto-cerebellare, integrata con sequenze ad alta risoluzione T2 3D (CISS / FIESTA) per visualizzare il nervo nei minimi dettagli millimetrici."
                                                                       }
                                                 }
                                  },
                   "avanzato":  {
                                    "difficulty":  "Avanzato",
                                    "count":  5,
                                    "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                    "questions":  [
                                                      {
                                                          "num":  1,
                                                          "badge":  "Domanda 1 • Neuroanatomia Topografica e Stadiazione di Koos",
                                                          "prompt":  "Descrivi i rapporti anatomici fra VIII, VII (facciale) e V nervo cranico nel CAI e cisterna dell\u0027APC, e inquadra la lesione secondo la classificazione di Koos (Gradi I-IV)."
                                                      },
                                                      {
                                                          "num":  2,
                                                          "badge":  "Domanda 2 • Diagnosi Differenziale delle Masse dell\u0027Angolo Ponto-Cerebellare",
                                                          "prompt":  "Come differenzi alla risonanza magnetica lo schwannoma vestibolare da un meningioma dell\u0027APC (segno della \u0027coda durale\u0027) e da una cisti epidermoide?"
                                                      },
                                                      {
                                                          "num":  3,
                                                          "badge":  "Domanda 3 • Triage Deontologico, Red Flags e Referto Formale di Invio",
                                                          "prompt":  "Redigi il referto di non-pertinenza e segnalazione clinica motivata al neurochirurgo / otoneurochirurgo con indicazione dei parametri di allarme funzionale."
                                                      },
                                                      {
                                                          "num":  4,
                                                          "badge":  "Domanda 4 • Opzioni di Trattamento Specialistico (Wait-and-Scan, Gamma Knife, Microchirurgia)",
                                                          "prompt":  "Confronta le tre strategie terapeutiche: osservazione temporale con Wait-and-Scan, Radiochirurgia Stereotassica Gamma Knife ed Exeresi Microchirurgica (vie translabirintica vs retrosigmoidea)."
                                                      },
                                                      {
                                                          "num":  5,
                                                          "badge":  "Domanda 5 • Possibile Presa in Carico Riabilitativa Logopedica Post-Chirurgica",
                                                          "prompt":  "Qualora l\u0027exeresi chirurgica comporti deafferenza uditiva completa o paresi periferica del nervo facciale (VII n.c.), quali ambiti riabilitativi logopedici diventeranno di tua competenza?"
                                                      }
                                                  ],
                                    "rubric":  {
                                                   "q1_groups":  [
                                                                     {
                                                                         "label":  "Classificazione di Koos (Grado I intracanalare, II cisterna \u003c 2 cm, III tocca tronco, IV comprime IV ventricolo)",
                                                                         "terms":  [
                                                                                       "koos",
                                                                                       "grado i",
                                                                                       "grado ii",
                                                                                       "grado iii",
                                                                                       "grado iv",
                                                                                       "stadiazione",
                                                                                       "tronco"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Rapporti nel CAI: VII antero-superiore, cocleare antero-inferiore, vestibolari posteriori",
                                                                         "terms":  [
                                                                                       "vii antero-superiore",
                                                                                       "cocleare",
                                                                                       "vestibolare",
                                                                                       "cai",
                                                                                       "facciale"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q2_groups":  [
                                                                     {
                                                                         "label":  "Schwannoma (centrato sul meato, allargamento CAI, assenza coda durale)",
                                                                         "terms":  [
                                                                                       "schwannoma",
                                                                                       "meato allargato",
                                                                                       "non coda durale"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Meningioma (coda durale / dural tail, base d\u0027impianto larga, iperostosi)",
                                                                         "terms":  [
                                                                                       "meningioma",
                                                                                       "coda durale",
                                                                                       "dural tail",
                                                                                       "iperostosi",
                                                                                       "base d\u0027impianto"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Cisti epidermoide (restrizione in diffusione DWI)",
                                                                         "terms":  [
                                                                                       "cisti epidermoide",
                                                                                       "dwi",
                                                                                       "diffusione",
                                                                                       "colesteatoma congenito"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q3_groups":  [
                                                                     {
                                                                         "label":  "Referto formale di invio urgente",
                                                                         "terms":  [
                                                                                       "relazione",
                                                                                       "invio urgente",
                                                                                       "deontologia",
                                                                                       "trabocchetto",
                                                                                       "non pertinenza"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Dettaglio Red Flags (ipoacusia asimmetrica, Roll-Over 35%, ipoestesia V)",
                                                                         "terms":  [
                                                                                       "red flags",
                                                                                       "roll-over",
                                                                                       "ipoestesia",
                                                                                       "trigemino",
                                                                                       "decay"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q4_groups":  [
                                                                     {
                                                                         "label":  "Wait-and-Scan (sorveglianza lesioni \u003c 1.5 cm a lenta crescita)",
                                                                         "terms":  [
                                                                                       "wait-and-scan",
                                                                                       "sorveglianza",
                                                                                       "follow-up rm",
                                                                                       "lenta crescita"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Gamma Knife / Radiochirurgia stereotassica (controllo tumorale senza rimozione)",
                                                                         "terms":  [
                                                                                       "gamma knife",
                                                                                       "radiochirurgia",
                                                                                       "stereotassica",
                                                                                       "controllo di crescita"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Microchirurgia (via translabirintica vs via retrosigmoidea per hearing preservation)",
                                                                         "terms":  [
                                                                                       "translabirintica",
                                                                                       "retrosigmoidea",
                                                                                       "microchirurgia",
                                                                                       "exeresi"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q5_groups":  [
                                                                     {
                                                                         "label":  "Riabilitazione logopedica del deficit del VII n.c. (paralisi facciale periferica)",
                                                                         "terms":  [
                                                                                       "facciale",
                                                                                       "vii",
                                                                                       "paralisi facciale",
                                                                                       "mimica",
                                                                                       "disartria flaccida",
                                                                                       "incompetenza labiale"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Soluzioni audioprotesiche per Single-Sided Deafness (CROS, BiCROS, Baha)",
                                                                         "terms":  [
                                                                                       "single-sided deafness",
                                                                                       "ssd",
                                                                                       "cros",
                                                                                       "bicros",
                                                                                       "baha",
                                                                                       "conduzione ossea"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "trapExplanation":  "Esclusiva Pertinenza Medica / Chirurgica: esclusiva pertinenza otoneurochirurgica immediata con possibile presa in carico logopedica post-chirurgica differita.",
                                                   "tutorSolution":  {
                                                                         "q1":  "Nel condotto uditivo interno i nervi si dispongono in 4 quadranti: VII antero-superiore, cocleare antero-inferiore, vestibolare superiore e inferiore posteriormente. Secondo la **classificazione di Koos**: Grado I è puramente intracanalare (\u003c 1 cm); Grado II invade l\u0027APC senza toccare il tronco (\u003c 2 cm); Grado III tocca il tronco senza comprimerlo; Grado IV deforma il tronco encefalico e sposta il IV ventricolo.",
                                                                         "q2":  "All\u0027indagine RM con Gadolinio: lo **schwannoma** è centrato sul meato acustico interno (con svasamento osseo a \u0027gelato nel cono\u0027) ed enhancement intenso disomogeneo. Il **meningioma** è eccentrico, presenta ampia base d\u0027impianto sulla dura petrosa con il tipico **segno della coda durale (*dural tail*)** e iperostosi reattiva. La **cisti epidermoide** è avascolare con tipica iperintensità nelle sequenze a diffusione (DWI).",
                                                                         "q3":  "Referto formale: \u0027Paziente inviata con urgenza a valutazione otoneurochirurgica per riscontro di ipoacusia neurosensoriale asimmetrica destra ad esordio ingravescente, associata a marcato crollo paradossale della discriminazione vocale (Roll-Over al 40 dB SL), Reflex Decay positivo e ipoestesia del territorio del V n.c. omolaterale. Quadro fortemente sospetto per lesione espansiva dell\u0027angolo ponto-cerebellare/CAI. Riabilitazione logopedica controindicata\u0027.",
                                                                         "q4":  "La gestione multidisciplinare si basa su: **Wait-and-Scan** (RM seriate ogni 6-12 mesi in lesioni piccole Koos I-II asintomatiche nell\u0027anziano, con crescita tipica di 1-2 mm/anno); **Radiochirurgia Stereotassica Gamma Knife** (dose marginale di 12-13 Gy per arrestare la proliferazione preservando il facciale); ed **Exeresi Microchirurgica**, condotta per via translabirintica (se l\u0027udito è già compromesso, ottima esposizione del VII) o via retrosigmoidea/suboccipitale (se si tenta la conservazione dell\u0027udito residuo).",
                                                                         "q5":  "Nel post-operatorio, il logopedista diventa protagonista nella gestione delle sequele funzionali: 1) **Riabilitazione della paralisi del VII n.c. (facciale)** con rieducazione neuromuscolare facciale, gestione della competenza labiale e disartria flaccida, protezione dell\u0027occhio e coordinazione mimica; 2) Consulenza per **Single-Sided Deafness (SSD)** con indicazione a sistemi CROS/BiCROS, protesi a conduzione ossea osteointegrata (BAHA) o eventuale impianto uditivo al tronco (ABI) in caso di NF2."
                                                                     }
                                               }
                                }
               },
    "ORL-01":  {
                   "base":  {
                                "difficulty":  "Base",
                                "count":  3,
                                "title":  "Livello Base — 3 Domande (Semplici)",
                                "questions":  [
                                                  {
                                                      "num":  1,
                                                      "badge":  "Domanda 1 • Inquadramento Clinico e Causa del Disturbo",
                                                      "prompt":  "Perché a un\u0027insegnante che urla e fa sforzo vocale continuo compaiono i noduli su entrambe le corde vocali? In quale punto esatto delle corde si formano?"
                                                  },
                                                  {
                                                      "num":  2,
                                                      "badge":  "Domanda 2 • Lettura Immediata del Referto (Laringoscopia e TMF)",
                                                      "prompt":  "Cosa mostrano la laringoscopia (fessura a clessidra) e il Tempo Massimo Fonatorio (TMF) sceso a soli 7 secondi a causa della fuga d\u0027aria?"
                                                  },
                                                  {
                                                      "num":  3,
                                                      "badge":  "Domanda 3 • Triage e Primo Approccio Logopedico",
                                                      "prompt":  "Qual è il trattamento di prima scelta per i noduli vocali (chirurgia o terapia logopedica?) e quali sono due regole fondamentali di igiene vocale da dare all\u0027insegnante?"
                                                  }
                                              ],
                                "rubric":  {
                                               "q1_groups":  [
                                                                 {
                                                                     "label":  "Sovraccarico vocale / surmenage e malmenage (insegnante)",
                                                                     "terms":  [
                                                                                   "sforzo",
                                                                                   "sovraccarico",
                                                                                   "surmenage",
                                                                                   "malmenage",
                                                                                   "urla",
                                                                                   "insegnante"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Sede al terzo medio (giunzione 1/3 anteriore - 2/3 posteriori)",
                                                                     "terms":  [
                                                                                   "terzo medio",
                                                                                   "metà corda",
                                                                                   "1/3 anteriore",
                                                                                   "punto di massimo impatto",
                                                                                   "noduli bilaterali"
                                                                               ]
                                                                 }
                                                             ],
                                               "q2_groups":  [
                                                                 {
                                                                     "label":  "Gap o fessura a clessidra alla laringoscopia",
                                                                     "terms":  [
                                                                                   "clessidra",
                                                                                   "gap",
                                                                                   "fuga d\u0027aria",
                                                                                   "chiusura incompleta",
                                                                                   "fessura"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "TMF ridotto (7 s) per fuga aerea transglottica",
                                                                     "terms":  [
                                                                                   "tmf",
                                                                                   "7 secondi",
                                                                                   "tempo fonatorio",
                                                                                   "aria",
                                                                                   "soffiata"
                                                                               ]
                                                                 }
                                                             ],
                                               "q3_groups":  [
                                                                 {
                                                                     "label":  "Terapia logopedica come prima scelta elettiva (non chirurgia iniziale)",
                                                                     "terms":  [
                                                                                   "logopedia",
                                                                                   "terapia logopedica",
                                                                                   "prima scelta",
                                                                                   "conservativo",
                                                                                   "non chirurgia"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Regole di igiene vocale (idratazione, evitare raschio, riposo vocale)",
                                                                     "terms":  [
                                                                                   "igiene vocale",
                                                                                   "idratazione",
                                                                                   "bere acqua",
                                                                                   "raschiare la gola",
                                                                                   "evitare urla",
                                                                                   "riposo"
                                                                               ]
                                                                 }
                                                             ],
                                               "trapExplanation":  "Caso di pertinenza logopedica primaria d\u0027elezione: disturbo funzionale organico benigno reversibile.",
                                               "tutorSolution":  {
                                                                     "q1":  "I **noduli vocali bilaterali** (*kissing nodules*) derivano da microtraumi meccanici ripetuti causati da surmenage e malmenage vocale (sforzo continuo tipico degli insegnanti). Si formano tipicamente alla **giunzione tra il terzo anteriore e i due terzi posteriori** della corda vocale vera, che corrisponde al punto di massima ampiezza di vibrazione e di massimo impatto di collisione tra le due emicorde.",
                                                                     "q2":  "La presenza dei noduli impedisce la chiusura completa delle corde vocali durante la fonazione, determinando la tipica **fessura glottica a \u0027clessidra\u0027** (con fuga d\u0027aria sia anteriormente che posteriormente alla lesione). Ciò spiega il crollo del **Tempo Massimo Fonatorio (TMF a 7 secondi)** e la voce soffiata e affaticata.",
                                                                     "q3":  "La **terapia logopedica è il trattamento di prima scelta assoluto**: con la rieducazione i noduli recenti regrediscono completamente senza necessità di bisturi. Le prime due regole di igiene vocale sono: 1) **Adeguata idratazione sistemica** (almeno 1.5-2 litri d\u0027acqua al giorno a piccoli sorsi) e 2) **Abolizione del raschio laringeo** e dell\u0027urlo in ambiente rumoroso, sostituendoli con deglutizioni a vuoto."
                                                                 }
                                           }
                            },
                   "intermedio":  {
                                      "difficulty":  "Intermedio",
                                      "count":  4,
                                      "title":  "Livello Intermedio — 4 Domande (Medie)",
                                      "questions":  [
                                                        {
                                                            "num":  1,
                                                            "badge":  "Domanda 1 • Micro-Istologia dello Spazio di Reinke e Formazione del Nodulo",
                                                            "prompt":  "Descrivi le alterazioni istopatologiche che avvengono nello strato superficiale della lamina propria (spazio di Reinke) per effetto dello stress da collisione meccanica."
                                                        },
                                                        {
                                                            "num":  2,
                                                            "badge":  "Domanda 2 • Semeiotica Stroboscopica ed Indici Acustico-Aerodinamici",
                                                            "prompt":  "Interpreta il rapporto s/z alterato (\u003e 1.4), l\u0027elevazione di Jitter e Shimmer e il pattern stroboscopico con onda mucosa presente ma attenuata sulla lesione."
                                                        },
                                                        {
                                                            "num":  3,
                                                            "badge":  "Domanda 3 • Fisica e Biomeccanica degli Esercizi a Tratto Vocale Semi-Occluso (SOVTE)",
                                                            "prompt":  "Spiega la biomeccanica dei SOVTE (es. cannuccia o tubo di risonanza in acqua / Lax Vox): come aumentano l\u0027impedenza del tratto vocale e riducono l\u0027impatto di collisione cordale?"
                                                        },
                                                        {
                                                            "num":  4,
                                                            "badge":  "Domanda 4 • Piano di Riabilitazione Vocale Integrato",
                                                            "prompt":  "Struttura una seduta logopedica tipo articolata in: igiene vocale, coordinazione pneumo-fonica costo-diaframmatica ed eliminazione delle costrizioni sopraglottiche."
                                                        }
                                                    ],
                                      "rubric":  {
                                                     "q1_groups":  [
                                                                       {
                                                                           "label":  "Spazio di Reinke / strato superficiale della lamina propria",
                                                                           "terms":  [
                                                                                         "spazio di reinke",
                                                                                         "lamina propria",
                                                                                         "strato superficiale",
                                                                                         "edema",
                                                                                         "fibronectina",
                                                                                         "collagene"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Stress da impatto meccanico (collisione vibratoria continua)",
                                                                           "terms":  [
                                                                                         "stress da impatto",
                                                                                         "collisione",
                                                                                         "trauma continuo",
                                                                                         "ispessimento epiteliale"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q2_groups":  [
                                                                       {
                                                                           "label":  "Rapporto s/z patologico (\u003e 1.4 = incompetenza glottica)",
                                                                           "terms":  [
                                                                                         "s/z",
                                                                                         "1.4",
                                                                                         "fuga d\u0027aria",
                                                                                         "efficienza aerodinamica"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Jitter e Shimmer elevati con onda mucosa ridotta ma conservata",
                                                                           "terms":  [
                                                                                         "jitter",
                                                                                         "shimmer",
                                                                                         "onda mucosa",
                                                                                         "stroboscopia",
                                                                                         "non c\u0027è silenzio stroboscopico"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q3_groups":  [
                                                                       {
                                                                           "label":  "Aumento pressione retrograda endorale e inertanza sovraglottica",
                                                                           "terms":  [
                                                                                         "pressione endorale",
                                                                                         "retrograda",
                                                                                         "inertanza",
                                                                                         "sovra-glottica",
                                                                                         "impedenza"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Separazione dolce delle corde e riduzione della forza di impatto",
                                                                           "terms":  [
                                                                                         "cuscinetto",
                                                                                         "impatto ridotto",
                                                                                         "sovte",
                                                                                         "lax vox",
                                                                                         "vibrazione dolce"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q4_groups":  [
                                                                       {
                                                                           "label":  "Respirazione costo-diaframmatica e rilassamento distretto cervicale",
                                                                           "terms":  [
                                                                                         "costo-diaframmatica",
                                                                                         "diaframma",
                                                                                         "cervicale",
                                                                                         "allineamento",
                                                                                         "spalle"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Voce di risonanza / maschera ed eliminazione compensi a bande",
                                                                           "terms":  [
                                                                                         "risonanza",
                                                                                         "maschera",
                                                                                         "de-costrizione",
                                                                                         "false corde",
                                                                                         "sfregamento"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "trapExplanation":  "Caso di pertinenza logopedica elettiva riabilitativa.",
                                                     "tutorSolution":  {
                                                                           "q1":  "Lo stress da impatto continuo produce micro-rotture vascolari e richiamo di mediatori infiammatori nello **strato superficiale della lamina propria (spazio di Reinke)**. Si generano edema localizzato e accumulo di fibronectina e collagene denso disorganizzato coperto da iperplasia epiteliale reattiva, trasformando un nodulo edematoso iniziale in un nodulo fibroso cronico.",
                                                                           "q2":  "Il rapporto **s/z a 1.6** (\u003e 1.4) certifica la fuga aerea glottica (la /s/ dura molto più della /z/ fonata). **Jitter (3.1%) e Shimmer (6.4%)** elevati riflettono la perturbazione periodica ciclo-per-ciclo di frequenza e ampiezza causata dalla massa nodulare. Alla stroboscopia l\u0027onda mucosa è presente e simmetrica ma attenuata sul nodulo, escludendo lesioni infiltrative profonde.",
                                                                           "q3":  "I **SOVTE (Semi-Occluded Vocal Tract Exercises)** introducono una resistenza artificiale alla bocca generando una **pressione endorale positiva retrograda**: questa pressione \u0027allarga\u0027 dolcemente le corde vocali riducendo la forza di collisione e crea un\u0027impedenza acustica favorevole (inertanza) che ottimizza la vibrazione mucosa senza affaticamento muscolare.",
                                                                           "q4":  "Il protocollo logopedico comprende: 1) Riscaldamento fisiologico con Lax Vox e trilli bilabiali per rilassare il tratto laringeo; 2) Reimpostazione della **coordinazione pneumo-fonica costo-diaframmatica** per eliminare la respirazione apicale a spalle alzate; 3) Esercizi di voce risonante anteriore (M-humming) per allontanare la contrazione sopraglottica delle false corde e proiettare il suono sulla maschera facciale."
                                                                       }
                                                 }
                                  },
                   "avanzato":  {
                                    "difficulty":  "Avanzato",
                                    "count":  5,
                                    "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                    "questions":  [
                                                      {
                                                          "num":  1,
                                                          "badge":  "Domanda 1 • Biomeccanica del Ciclo Glottico e Teoria Aero-Dinamica Mioelastica",
                                                          "prompt":  "Descrivi le alterazioni della dinamica del ciclo glottico (rapporto tra fase aperta e fase chiusa, gradiente di pressione transglottico) indotte dalla presenza dei noduli."
                                                      },
                                                      {
                                                          "num":  2,
                                                          "badge":  "Domanda 2 • Diagnosi Differenziale Endoscopica Specialistica",
                                                          "prompt":  "Come distingui con certezza alla microlaringostroboscopia i noduli vocali da un polipo gelatinoso monolaterale con reazione da contatto controlaterale e da una cisti intracordale?"
                                                      },
                                                      {
                                                          "num":  3,
                                                          "badge":  "Domanda 3 • Cofattori Sistemici Aggravanti (Reflusso Laringo-Faringeo - RFL)",
                                                          "prompt":  "Quale ruolo svolge il Reflusso Faringo-Laringeo (RFL) nella cronicizzazione della lesione e come collabori con l\u0027ORL per la gestione dell\u0027Indice di Reflusso (RSI/RFS)?"
                                                      },
                                                      {
                                                          "num":  4,
                                                          "badge":  "Domanda 4 • Protocolli Riabilitativi EBM Strutturati (LMRVT e VFE)",
                                                          "prompt":  "Confronta e integra il protocollo Lessac-Madsen Resonant Voice Therapy (LMRVT) con i Vocal Function Exercises (VFE) di Stemple: razionale, dosaggio e monitoraggio strumentale."
                                                      },
                                                      {
                                                          "num":  5,
                                                          "badge":  "Domanda 5 • Criteri Oggettivi per l\u0027Invio alla Fonochirurgia",
                                                          "prompt":  "Quali criteri clinico-funzionali rigorosi definiscono l\u0027eventuale fallimento della logopedia e orientano verso la microlaringochirurgia di exeresi, e quale follow-up post-operatorio imposti?"
                                                      }
                                                  ],
                                    "rubric":  {
                                                   "q1_groups":  [
                                                                     {
                                                                         "label":  "Alterazione del quoziente di contatto glottico (CQ / Open Quotient prolungato)",
                                                                         "terms":  [
                                                                                       "quoziente di contatto",
                                                                                       "open quotient",
                                                                                       "fase aperta",
                                                                                       "fase chiusa ridotta",
                                                                                       "pressione subglottica"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Perdita d\u0027aria e aumento della pressione di soglia fonatoria (PTP)",
                                                                         "terms":  [
                                                                                       "ptp",
                                                                                       "pressione di soglia fonatoria",
                                                                                       "fuga d\u0027aria",
                                                                                       "fatica fonatoria"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q2_groups":  [
                                                                     {
                                                                         "label":  "Noduli (simmetrici, bilaterali, centrati al 1/3 medio)",
                                                                         "terms":  [
                                                                                       "simmetrici",
                                                                                       "bilaterali",
                                                                                       "kissing",
                                                                                       "terzo medio"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Polipo (monolaterale, vascolarizzato, asimmetria vibratoria)",
                                                                         "terms":  [
                                                                                       "polipo",
                                                                                       "monolaterale",
                                                                                       "peduncolato",
                                                                                       "ematoma",
                                                                                       "vascolarizzato"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Cisti intracordale (asimmetria dell\u0027onda, capsula, localizzazione più profonda)",
                                                                         "terms":  [
                                                                                       "cisti",
                                                                                       "intracordale",
                                                                                       "epidermoide",
                                                                                       "capsula",
                                                                                       "sottomucosa"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q3_groups":  [
                                                                     {
                                                                         "label":  "Reflusso faringo-laringeo (pepsina, irritazione mucosa, tosse secca)",
                                                                         "terms":  [
                                                                                       "rfl",
                                                                                       "reflusso",
                                                                                       "pepsina",
                                                                                       "eritema aritenoideo",
                                                                                       "pachidermia"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Scale RSI (Reflux Symptom Index) e RFS (Reflux Finding Score) e terapia IPP",
                                                                         "terms":  [
                                                                                       "rsi",
                                                                                       "rfs",
                                                                                       "ipp",
                                                                                       "antiacidi",
                                                                                       "dieta antireflusso"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q4_groups":  [
                                                                     {
                                                                         "label":  "LMRVT (Lessac-Madsen Resonant Voice Therapy, sensazioni vibratorie anteriori)",
                                                                         "terms":  [
                                                                                       "lmrvt",
                                                                                       "lessac-madsen",
                                                                                       "risonanza anteriore",
                                                                                       "barely touching"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "VFE di Stemple (4 esercizi sistematici di riscaldamento, stretching, contrazione)",
                                                                         "terms":  [
                                                                                       "vfe",
                                                                                       "stemple",
                                                                                       "vocal function exercises",
                                                                                       "fisiologico",
                                                                                       "stretching"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q5_groups":  [
                                                                     {
                                                                         "label":  "Criteri di invio chirurgico (persistenza lesioni fibrose dopo 3-6 mesi di logopedia intensiva)",
                                                                         "terms":  [
                                                                                       "3-6 mesi",
                                                                                       "fallimento logopedia",
                                                                                       "fibrosi",
                                                                                       "impatto lavorativo",
                                                                                       "vhi severo"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Riposo vocale relativo e ripresa logopedica precoce post-operatoria",
                                                                         "terms":  [
                                                                                       "post-operatorio",
                                                                                       "riposo vocale",
                                                                                       "ripresa logopedica",
                                                                                       "cicatrice"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "trapExplanation":  "Caso di pertinenza logopedica specialistica con possibile invio fonochirurgico solo in caso di refrattarietà comprovata.",
                                                   "tutorSolution":  {
                                                                         "q1":  "I noduli alterano radicalmente il ciclo vibratorio: aumentano l\u0027**Open Quotient (fase di apertura prolungata)** e riducono il quoziente di contatto glottico a causa dell\u0027incompetenza a clessidra. Per vincere la perdita d\u0027aria transglottica, la paziente incrementa la **Pressione di Soglia Fonatoria (PTP)**, innescando un circolo vizioso di ipertono compensatorio dei muscoli cricotiroideo e tiroaritenoideo che aumenta ulteriormente la forza di impatto.",
                                                                         "q2":  "La differenziazione stroboscopica si basa su: i **noduli** sono simmetrici, bilaterali e centrati sul terzo medio; il **polipo** è quasi invariabilmente monolaterale, gelatinoso o teleangectasico (spesso con piccola coppetta o cupola reattiva sull\u0027emicorda opposta); la **cisti intracordale** è sottomucosa, asimmetrica, con interruzione netta dell\u0027onda mucosa sulla lesione e capsula visibile alla transilluminazione.",
                                                                         "q3":  "Il **Reflusso Faringo-Laringeo (RFL)** agisce come potente cofattore biologico: la pepsina e l\u0027acido de-epitelizzano la mucosa glottica e causano eritema interaritenoideo (valutabile con **RFS \u003e 7** e questionario **RSI \u003e 13**), rendendo la corda fragile e impedendo la guarigione dell\u0027edema dei noduli. È indispensabile la co-prescrizione di IPP e alginati con l\u0027ORL.",
                                                                         "q4":  "Il protocollo integrato EBM associa: **LMRVT (Lessac-Madsen)**, mirato alla produzione vocale con adduzione cordale minima (*barely touching vocal folds*) e massima risonanza facciale anteriore; e i **VFE (Vocal Function Exercises di Stemple)**, 4 esercizi quotidiani isometrici/isotonici (suoni lunghi a frequenza fissa, scivolamenti verso l\u0027acuto e verso il grave su vocale stretta) eseguiti 2 volte al giorno per 8-10 settimane.",
                                                                         "q5":  "L\u0027invio alla **microlaringochirurgia in sospensione** è riservato a casi eccezionali con noduli fibrotici cronici che non regrediscono dopo **almeno 3-6 mesi di logopedia ben condotta**, con grave handicap vocale (VHI \u003e 60). Nel post-operatorio si impongono: riposo vocale assoluto limitato a 48-72 ore (mai prolungato), seguito da ripresa immediata della terapia vocale dolce con SOVTE per guidare una corretta cicatrizzazione della lamina propria."
                                                                     }
                                               }
                                }
               },
    "ORL-02":  {
                   "base":  {
                                "difficulty":  "Base",
                                "count":  3,
                                "title":  "Livello Base — 3 Domande (Semplici)",
                                "questions":  [
                                                  {
                                                      "num":  1,
                                                      "badge":  "Domanda 1 • Inquadramento Clinico e Nervo Lesionato",
                                                      "prompt":  "Perché dopo l\u0027intervento alla tiroide la corda vocale sinistra della paziente è rimasta ferma e la voce è debole, soffiata e accompagnata da tosse quando beve? Quale nervo è stato danneggiato?"
                                                  },
                                                  {
                                                      "num":  2,
                                                      "badge":  "Domanda 2 • Lettura Immediata del Referto (Laringoscopia e Voce Diplofonica)",
                                                      "prompt":  "Cosa significa che la corda sinistra è bloccata in posizione \u0027paramediana\u0027 e che la voce è \u0027diplofonica\u0027 (si sentono due toni contemporaneamente)?"
                                                  },
                                                  {
                                                      "num":  3,
                                                      "badge":  "Domanda 3 • Triage e Postura di Compenso Immediata",
                                                      "prompt":  "Quale rotazione del capo (verso sinistra o verso destra?) consigli alla paziente quando parla o beve per migliorare subito la voce e non far andare di traverso i liquidi?"
                                                  }
                                              ],
                                "rubric":  {
                                               "q1_groups":  [
                                                                 {
                                                                     "label":  "Lesione del Nervo Laringeo Ricorrente sinistro (nervo laringeo inferiore)",
                                                                     "terms":  [
                                                                                   "ricorrente",
                                                                                   "laringeo inferiore",
                                                                                   "nervo",
                                                                                   "tiroidectomia",
                                                                                   "lesione chirurgica"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Paralisi cordale monolaterale sinistra / ipovalidità glottica",
                                                                     "terms":  [
                                                                                   "paralisi",
                                                                                   "fissità",
                                                                                   "sinistra",
                                                                                   "emicorda",
                                                                                   "debolezza"
                                                                               ]
                                                                 }
                                                             ],
                                               "q2_groups":  [
                                                                 {
                                                                     "label":  "Posizione paramediana (corda vicina alla linea mediana)",
                                                                     "terms":  [
                                                                                   "paramediana",
                                                                                   "linea mediana",
                                                                                   "spazio respiratorio",
                                                                                   "incompetenza"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Diplofonia (vibrazione a frequenze diverse tra le due corde)",
                                                                     "terms":  [
                                                                                   "diplofonia",
                                                                                   "due toni",
                                                                                   "differenza di tensione",
                                                                                   "corda sana vs plegica",
                                                                                   "aperiodicità"
                                                                               ]
                                                                 }
                                                             ],
                                               "q3_groups":  [
                                                                 {
                                                                     "label":  "Rotazione del capo verso il lato leso (SINISTRA)",
                                                                     "terms":  [
                                                                                   "sinistra",
                                                                                   "lato leso",
                                                                                   "girare la testa a sinistra",
                                                                                   "ruotare a sinistra"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Spinta meccanica della cartilagine tiroidea e miglior contatto glottico",
                                                                     "terms":  [
                                                                                   "spinta",
                                                                                   "avvicina la corda",
                                                                                   "chiusura glottica",
                                                                                   "contatto",
                                                                                   "protezione vie aeree"
                                                                               ]
                                                                 }
                                                             ],
                                               "trapExplanation":  "Caso di pertinenza riabilitativa logopedica tempestiva per favorire il compenso dell\u0027emicorda sana.",
                                               "tutorSolution":  {
                                                                     "q1":  "Durante la tiroidectomia è stato lesionato il **Nervo Laringeo Ricorrente sinistro (ramo del Vago, X n.c.)**, che decorre a stretto contatto con la capsula tiroidea. La sua denervazione causa la paralisi di tutti i muscoli intrinseci dell\u0027emilaringe sinistra (adduttori e abduttore), provocando fuga d\u0027aria fonatoria e tosse ai liquidi per chiusura glottica incompleta.",
                                                                     "q2":  "La posizione **paramediana** indica che la corda vocale è ferma vicino al centro ma non tocca la controlaterale durante la fonazione. La **diplofonia** è la percezione acustica di due suoni simultanei sfasati: l\u0027emicorda sana e quella denervata (ipotonica e priva di tensione attiva) vibrano a frequenze fondamentali differenti.",
                                                                     "q3":  "Si imposta la **rotazione del capo verso SINISTRA (lato paretico)**: ruotando la testa verso sinistra si sposta meccanicamente la lamina tiroidea verso la linea mediana, consentendo all\u0027emicorda destra sana di raggiungere l\u0027emicorda lesa, chiudendo il gap d\u0027aria sia per parlare che per bere in sicurezza."
                                                                 }
                                           }
                            },
                   "intermedio":  {
                                      "difficulty":  "Intermedio",
                                      "count":  4,
                                      "title":  "Livello Intermedio — 4 Domande (Medie)",
                                      "questions":  [
                                                        {
                                                            "num":  1,
                                                            "badge":  "Domanda 1 • Neuroanatomia Laringea (Ricorrente vs Superiore)",
                                                            "prompt":  "Quale nervo è leso e quale nervo laringeo è invece rimasto integro? Perché l\u0027integrità del nervo laringeo superiore (muscolo cricotiroideo) mantiene la corda in posizione paramediana anziché intermedia/laterale?"
                                                        },
                                                        {
                                                            "num":  2,
                                                            "badge":  "Domanda 2 • Semeiotica Stroboscopica e Spettrografica della Diplofonia",
                                                            "prompt":  "Interpreta i reperti stroboscopici (fuga d\u0027aria posteriore, asimmetria di fase, scollamento di ampiezza) e il tracciato spettrografico con abbondante rumore tra le armoniche."
                                                        },
                                                        {
                                                            "num":  3,
                                                            "badge":  "Domanda 3 • Razionale Biomeccanico della Rotazione del Capo Omolaterale",
                                                            "prompt":  "Spiega la biomeccanica laringea e deglutitoria della rotazione del capo verso il lato paretico (sinistra) e perché l\u0027inclinazione laterale invece segue un principio opposto."
                                                        },
                                                        {
                                                            "num":  4,
                                                            "badge":  "Domanda 4 • Piano di Riabilitazione Vocale Precoce",
                                                            "prompt":  "Quali esercizi imposti per favorire il compenso dell\u0027emicorda sana (spinte controllate, attacchi vocalici, SOVTE) evitando che la paziente sviluppi una voce di falsa corda disfunzionale?"
                                                        }
                                                    ],
                                      "rubric":  {
                                                     "q1_groups":  [
                                                                       {
                                                                           "label":  "Lesione Ricorrente (Laringeo Inferiore) vs Integrità Laringeo Superiore",
                                                                           "terms":  [
                                                                                         "ricorrente",
                                                                                         "laringeo inferiore",
                                                                                         "laringeo superiore integro",
                                                                                         "ramo esterno"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Muscolo cricotiroideo (tensore) mantiene la posizione paramediana",
                                                                           "terms":  [
                                                                                         "cricotiroideo",
                                                                                         "tensore",
                                                                                         "paramediana",
                                                                                         "non intermedia",
                                                                                         "adduttrice residua"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q2_groups":  [
                                                                       {
                                                                           "label":  "Asimmetria di fase vibratoria e ampiezza disomogenea alla stroboscopia",
                                                                           "terms":  [
                                                                                         "asimmetria di fase",
                                                                                         "ampiezza",
                                                                                         "scollamento",
                                                                                         "stroboscopia",
                                                                                         "gap"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Spettrografia: rumore turbolento da fuga d\u0027aria (Noise-to-Harmonics Ratio alterato)",
                                                                           "terms":  [
                                                                                         "spettrografia",
                                                                                         "rumore",
                                                                                         "armoniche",
                                                                                         "nhr",
                                                                                         "turbolenza"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q3_groups":  [
                                                                       {
                                                                           "label":  "Rotazione a sinistra (medializza meccanicamente la corda plegica)",
                                                                           "terms":  [
                                                                                         "rotazione a sinistra",
                                                                                         "medializzazione meccanica",
                                                                                         "tiroide",
                                                                                         "contatto"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Inclinazione verso il lato sano (sfrutta la gravità per il bolo)",
                                                                           "terms":  [
                                                                                         "inclinazione",
                                                                                         "lato sano",
                                                                                         "gravità",
                                                                                         "differenza rotazione inclinazione"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q4_groups":  [
                                                                       {
                                                                           "label":  "Esercizi di iper-adduzione dell\u0027emicorda sana (attacchi vocalici dolci, spinte)",
                                                                           "terms":  [
                                                                                         "iperadduzione",
                                                                                         "emicorda sana",
                                                                                         "attacchi vocali",
                                                                                         "spinte",
                                                                                         "adduzione"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Prevenzione voce di bande / false corde (rilassamento sopraglottico con SOVTE)",
                                                                           "terms":  [
                                                                                         "false corde",
                                                                                         "voce di bande",
                                                                                         "sovte",
                                                                                         "sovraglottica",
                                                                                         "evitare ipercinesia"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "trapExplanation":  "Caso di pertinenza logopedica precoce d\u0027elezione.",
                                                     "tutorSolution":  {
                                                                           "q1":  "Il nervo leso è il **Laringeo Ricorrente sinistro**, che innerva il tiroaritenoideo, i cricoaritenoidei laterali e posteriore e l\u0027interaritenoideo. Il **Nervo Laringeo Superiore (ramo esterno)** è rimasto integro: esso innerva il **muscolo cricotiroideo**, che agisce come tensore e adduttore accessorio; la sua trazione residua mantiene la corda tesa in posizione paramediana anziché in abduzione intermedia completa.",
                                                                           "q2":  "La stroboscopia evidenzia **asimmetria di fase e disomogeneità di ampiezza**: l\u0027emicorda plegica è flaccida e vibra a frequenza più bassa rispetto all\u0027emicorda destra sana. La spettrografia documenta la dispersione dell\u0027energia acustica, con soppressione delle armoniche superiori e diffuso **rumore di turbolenza transglottica (elevato NHR)** da fuga aerea.",
                                                                           "q3":  "La **rotazione del capo verso sinistra (lato paretico)** preme medialmente l\u0027ala tiroidea omolaterale riducendo il diametro trasverso glottico e chiude il seno piriforme sinistro. Al contrario, l\u0027**inclinazione laterale** sfrutta la gravità e andrebbe fatta verso il lato sano (destra): tuttavia la rotazione è molto più efficace perché agisce direttamente sulla meccanica dell\u0027adduzione.",
                                                                           "q4":  "Il protocollo logopedico mira a stimolare l\u0027**iper-adduzione compensatoria dell\u0027emicorda sana** oltre la linea mediana mediante: fonazione con tosse controllata, attacchi vocali netti ma morbidi (/a/, /i/), esercizi posturali associati e SOVTE con tubo in acqua. Si monitora costantemente l\u0027endoscopia per impedire l\u0027adduzione spastica delle **false corde (ipercinesia ventricolare)**."
                                                                       }
                                                 }
                                  },
                   "avanzato":  {
                                    "difficulty":  "Avanzato",
                                    "count":  5,
                                    "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                    "questions":  [
                                                      {
                                                          "num":  1,
                                                          "badge":  "Domanda 1 • Anatomia Comparata del Ricorrente e Diagnosi Differenziale Eziologica",
                                                          "prompt":  "Descrivi il diverso decorso anatomico del nervo ricorrente sinistro (attorno all\u0027arco aortico) rispetto al destro (sotto la succlavia) e spiega la sindrome di Ortner (cardio-vocale)."
                                                      },
                                                      {
                                                          "num":  2,
                                                          "badge":  "Domanda 2 • Elettromiografia Laringea (LEMG) e Prognosi di Reinnervazione",
                                                          "prompt":  "Come utilizzi l\u0027Elettromiografia Laringea (LEMG) del muscolo tiroaritenoideo a 4-8 settimane per distinguere tra neuroaprassia, assonotmesi e denervazione irreversibile?"
                                                      },
                                                      {
                                                          "num":  3,
                                                          "badge":  "Domanda 3 • Triage del Rischio Combinato Deglutitorio-Fonatorio",
                                                          "prompt":  "Come quantifichi alla FEES il rischio di penetrazione/aspirazione silente dei liquidi nell\u0027emilaringe denervata e come coordini la gestione con il foniatra?"
                                                      },
                                                      {
                                                          "num":  4,
                                                          "badge":  "Domanda 4 • Protocollo Avanzato di Rieducazione Neuromuscolare e Biofeedback",
                                                          "prompt":  "Progetta un programma avanzato integrando biofeedback elettroglottografico (EGG) ed esercizi a resistenza idrica per favorire il crossing over della linea mediana dell\u0027aritenoidi controlaterale."
                                                      },
                                                      {
                                                          "num":  5,
                                                          "badge":  "Domanda 5 • Timing e Indicazioni alla Fonochirurgia (Injection Laryngoplasty vs Tiroplastica Tipo I)",
                                                          "prompt":  "Delinea i tempi biologici di attesa e le indicazioni: quando eseguire l\u0027iniezione intracordale temporanea (acido ialuronico) vs la tiroplastica definitiva secondo Isshiki Tipo I?"
                                                      }
                                                  ],
                                    "rubric":  {
                                                   "q1_groups":  [
                                                                     {
                                                                         "label":  "Decorso ricorrente sinistro attorno all\u0027arco aortico (mediastinico lungo)",
                                                                         "terms":  [
                                                                                       "arco aortico",
                                                                                       "mediastino",
                                                                                       "sinistro più lungo",
                                                                                       "succlavia destra"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Sindrome di Ortner (compressione da dilatazione atrio sinistro / aneurisma)",
                                                                         "terms":  [
                                                                                       "ortner",
                                                                                       "cardio-vocale",
                                                                                       "aneurisma aorta",
                                                                                       "atrio sinistro",
                                                                                       "cardiomegalia"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q2_groups":  [
                                                                     {
                                                                         "label":  "Elettromiografia Laringea (LEMG) su muscolo tiroaritenoideo (TA)",
                                                                         "terms":  [
                                                                                       "lemg",
                                                                                       "elettromiografia",
                                                                                       "tiroaritenoideo",
                                                                                       "potenziali di fibrillazione"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Neuroaprassia (potenziali volontari presenti) vs assonotmesi/neurotmesi (denervazione)",
                                                                         "terms":  [
                                                                                       "neuroaprassia",
                                                                                       "assonotmesi",
                                                                                       "neurotmesi",
                                                                                       "fibrillazione",
                                                                                       "reinnervazione"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q3_groups":  [
                                                                     {
                                                                         "label":  "FEES per quantificazione PAS e ristagno piriforme omolaterale",
                                                                         "terms":  [
                                                                                       "fees",
                                                                                       "pas",
                                                                                       "aspirazione silente",
                                                                                       "piriforme sinistro",
                                                                                       "emilaringe"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Triage deglutitorio combinato (liquidi addensati se PAS \u003e 3)",
                                                                         "terms":  [
                                                                                       "iddsi",
                                                                                       "liquidi addensati",
                                                                                       "sicurezza deglutitoria",
                                                                                       "foniatra"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q4_groups":  [
                                                                     {
                                                                         "label":  "Biofeedback Elettroglottografico (EGG)",
                                                                         "terms":  [
                                                                                       "egg",
                                                                                       "elettroglottografia",
                                                                                       "quoziente di contatto",
                                                                                       "biofeedback"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Crossing-over dell\u0027emicorda sana e chiusura posteriore",
                                                                         "terms":  [
                                                                                       "crossing over",
                                                                                       "superamento linea mediana",
                                                                                       "aritenoidi",
                                                                                       "compenso"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q5_groups":  [
                                                                     {
                                                                         "label":  "Injection Laryngoplasty temporanea precoce (\u003c 6 mesi, acido ialuronico)",
                                                                         "terms":  [
                                                                                       "injection laryngoplasty",
                                                                                       "infiltrazione",
                                                                                       "acido ialuronico",
                                                                                       "precoce",
                                                                                       "\u003c 6 mesi"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Tiroplastica Tipo I di Isshiki / adduzione aritenoide definitiva (\u003e 9-12 mesi)",
                                                                         "terms":  [
                                                                                       "isshiki",
                                                                                       "tiroplastica tipo i",
                                                                                       "definitiva",
                                                                                       "impianto silastic",
                                                                                       "gore-tex",
                                                                                       "9-12 mesi"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "trapExplanation":  "Caso di pertinenza logopedica specialistica con coordinamento interdisciplinare fonochirurgico.",
                                                   "tutorSolution":  {
                                                                         "q1":  "Il **ricorrente sinistro** ha un tragitto molto più lungo: scende nel mediastino, curva attorno all\u0027**arco aortico** lateralmente al legamento arterioso di Botallo e risale nel solco tracheo-esofageo; il destro curva invece più in alto attorno all\u0027arteria succlavia. La **sindrome di Ortner** è la paralisi ricorrenziale sinistra causata da patologie cardiovascolari (dilatazione dell\u0027atrio sinistro da stenosi mitralica o aneurisma dell\u0027arco aortico).",
                                                                         "q2":  "La **LEMG** eseguita tra la 4ª e l\u00278ª settimana inserendo un agoelettrodo nel muscolo tiroaritenoideo dirime la prognosi: se evidenzia **potenziali di unità motoria (MUP)** a frequenza ridotta si tratta di *neuroaprassia* con recupero atteso al 100%; se mostra **potenziali di fibrillazione e onde aguzze positive** vi è denervazione assonale (*assonotmesi*); la comparsa di potenziali polifasici di reinnervazione a 3-6 mesi preannuncia il recupero spontaneo.",
                                                                         "q3":  "Alla FEES si osserva spesso l\u0027accumulo di secrezioni e saliva nel seno piriforme sinistro e la penetrazione laringea ai liquidi per mancata adduzione cordale e ridotta sensibilità sovraglottica dell\u0027emilaringe sinistra. Se il PAS è compreso tra 3 e 5, si prescrive l\u0027addensamento dei liquidi (IDDSI 2) e si monitora l\u0027introito idrico in stretta collaborazione con il foniatra.",
                                                                         "q4":  "Il protocollo specialistico EBM impiega l\u0027**Elettroglottografia (EGG)** come biofeedback visivo in tempo reale del quoziente di contatto glottico (CQ). Si istruisce la paziente a vocalizzare su altezze comode mentre si esercita la spinta dell\u0027aritenoide sana oltre la linea mediana (*crossing over*), combinando SOVTE a cannuccia e deglutizioni con sforzo per reclutare i muscoli interaritenoidei sani.",
                                                                         "q5":  "Il timing terapeutico è rigoroso: nei **primi 6 mesi** (finché vi è possibilità di reinnervazione biologica spontanea) è indicata la **Laringoplastica iniettiva transcutanea/endoscopica (Injection Laryngoplasty)** con materiale riassorbibile (acido ialuronico o carbossimetilcellulosa) per medializzare la corda e togliere subito la disfonia e la disfagia; se dopo **9-12 mesi** la LEMG conferma la denervazione permanente, si esegue la **Tiroplastica di medializzazione tipo I secondo Isshiki** (impianto definitivo in titanio o silastic) con o senza rotazione aritenoidea."
                                                                     }
                                               }
                                }
               },
    "ORL-03":  {
                   "base":  {
                                "difficulty":  "Base",
                                "count":  3,
                                "title":  "Livello Base — 3 Domande (Semplici)",
                                "questions":  [
                                                  {
                                                      "num":  1,
                                                      "badge":  "Domanda 1 • Inquadramento Clinico e Campanello d\u0027Allarme",
                                                      "prompt":  "Perché un abbassamento di voce che dura da più di 7 settimane in un paziente fumatore, accompagnato da dolore riflesso all\u0027orecchio (otalgia), è un campanello d\u0027allarme gravissimo?"
                                                  },
                                                  {
                                                      "num":  2,
                                                      "badge":  "Domanda 2 • Lettura Immediata del Referto (Silenzio Stroboscopico)",
                                                      "prompt":  "Cosa significa alla laringostroboscopia che una porzione della corda vocale è completamente bloccata e \u0027rigida alla luce\u0027 (silenzio stroboscopico)?"
                                                  },
                                                  {
                                                      "num":  3,
                                                      "badge":  "Domanda 3 • Triage e Condotta Professionale",
                                                      "prompt":  "Davanti a questi sintomi (sospetto tumore laringeo), il logopedista può iniziare una rieducazione della voce o deve inviare urgentemente il paziente dall\u0027otorinolaringoiatra per biopsia?"
                                                  }
                                              ],
                                "rubric":  {
                                               "q1_groups":  [
                                                                 {
                                                                     "label":  "Disfonia cronica \u003e 3-4 settimane in fumatore (Red Flag neoplastica)",
                                                                     "terms":  [
                                                                                   "disfonia cronica",
                                                                                   "7 settimane",
                                                                                   "\u003e 3 settimane",
                                                                                   "fumatore",
                                                                                   "tabagismo",
                                                                                   "allarme",
                                                                                   "sospetto tumore"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Otalgia riflessa (dolore riferito all\u0027orecchio dal vago)",
                                                                     "terms":  [
                                                                                   "otalgia riflessa",
                                                                                   "orecchio",
                                                                                   "dolore riflesso",
                                                                                   "vago",
                                                                                   "arnold"
                                                                               ]
                                                                 }
                                                             ],
                                               "q2_groups":  [
                                                                 {
                                                                     "label":  "Silenzio stroboscopico (assenza di onda mucosa)",
                                                                     "terms":  [
                                                                                   "silenzio stroboscopico",
                                                                                   "non vibra",
                                                                                   "assenza onda mucosa",
                                                                                   "rigida",
                                                                                   "infiltrazione"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Infiltrazione negli strati profondi / muscolo vocale",
                                                                     "terms":  [
                                                                                   "infiltrazione",
                                                                                   "profonda",
                                                                                   "legamento vocale",
                                                                                   "muscolo vocale",
                                                                                   "carcinoma"
                                                                               ]
                                                                 }
                                                             ],
                                               "q3_groups":  [
                                                                 {
                                                                     "label":  "Rifiuto presa in carico logopedica diretta",
                                                                     "terms":  [
                                                                                   "trabocchetto",
                                                                                   "non accettare",
                                                                                   "rifiuto",
                                                                                   "non fare logopedia",
                                                                                   "esclusiva pertinenza medica",
                                                                                   "vietata riabilitazione"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Invio urgente a specialista ORL / oncologia testa-collo per biopsia",
                                                                     "terms":  [
                                                                                   "orl",
                                                                                   "invio urgente",
                                                                                   "biopsia",
                                                                                   "microlaringoscopia",
                                                                                   "visita oncologica"
                                                                               ]
                                                                 }
                                                             ],
                                               "trapExplanation":  "Esclusiva Pertinenza Medica / Chirurgica: sospetto Carcinoma Laringeo Glottico avanzato con Red Flags d\u0027urgenza.",
                                               "tutorSolution":  {
                                                                     "q1":  "Qualsiasi disfonia che si prolunghi per **più di 3-4 settimane** in un paziente adulto esposto a fattori di rischio (fumo di sigaretta, alcol) è un sintomo sentinella di **neoplasia laringea maligna** fino a prova contraria. L\u0027**otalgia riflessa** (dolore riferito all\u0027orecchio) è una Red Flag gravissima: indica che la lesione laringea è ulcerata o infiltrante e stimola i recettori del nervo vago.",
                                                                     "q2":  "Il **silenzio stroboscopico** è la totale scomparsa dell\u0027onda mucosa vibratoria su un settore della corda: la luce stroboscopica mostra una zona fissa e dura, dimostrando che la lesione non è superficiale ma infiltra il legamento vocale e il muscolo tiroaritenoideo, segno tipico del carcinoma invasivo.",
                                                                     "q3":  "Questo quadro è di **Esclusiva Pertinenza Medica / Chirurgica**: il logopedista NON deve assolutamente avviare esercizi vocali. La condotta professionale inderogabile è **dichiarare la non pertinenza logopedica immediata** e indirizzare d\u0027urgenza il paziente all\u0027Otorinolaringoiatra per laringoscopia a fibre ottiche con biopsia in narcosi e stadiazione oncologica."
                                                                 }
                                           }
                            },
                   "intermedio":  {
                                      "difficulty":  "Intermedio",
                                      "count":  4,
                                      "title":  "Livello Intermedio — 4 Domande (Medie)",
                                      "questions":  [
                                                        {
                                                            "num":  1,
                                                            "badge":  "Domanda 1 • Fisiopatologia Oncologica e Meccanismo dell\u0027Otalgia Riflessa",
                                                            "prompt":  "Descrivi la via nervosa dell\u0027otalgia riflessa: quale ramo sensitivo del nervo vago (ramo di Arnold) trasmette il dolore laringeo al padiglione auricolare?"
                                                        },
                                                        {
                                                            "num":  2,
                                                            "badge":  "Domanda 2 • Semeiotica Stroboscopica e Rigidità Mucosa",
                                                            "prompt":  "Spiega perché il \u0027silenzio stroboscopico\u0027 differenzia in modo netto un nodulo o un polipo superficiale da una lesione maligna infiltrante la lamina propria profonda e il muscolo vocale."
                                                        },
                                                        {
                                                            "num":  3,
                                                            "badge":  "Domanda 3 • Triage e Imperativo Deontologico di Non-Trattamento",
                                                            "prompt":  "Motiva formalmente sul piano deontologico e medico-legale perché tentare qualsiasi esercizio vocale in questo paziente configurerebbe una colpa grave per ritardo diagnostico."
                                                        },
                                                        {
                                                            "num":  4,
                                                            "badge":  "Domanda 4 • Iter Diagnostico Medico Urgente",
                                                            "prompt":  "Quali indagini specialistiche ORL (laringoscopia con NBI, microlaringoscopia in narcosi con biopsia e TC collo-torace) devono essere prescritte tempestivamente?"
                                                        }
                                                    ],
                                      "rubric":  {
                                                     "q1_groups":  [
                                                                       {
                                                                           "label":  "Nervo Vago (X n.c.) e Ramo Auricolare (Nervo di Arnold)",
                                                                           "terms":  [
                                                                                         "vago",
                                                                                         "x n.c.",
                                                                                         "arnold",
                                                                                         "ramo auricolare",
                                                                                         "otalgia riflessa",
                                                                                         "sensibilità laringea"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Infiltrazione dei recettori nocicettivi del plesso faringo-laringeo",
                                                                           "terms":  [
                                                                                         "infiltrazione",
                                                                                         "dolore riferito",
                                                                                         "plesso laringeo",
                                                                                         "nocicettivo"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q2_groups":  [
                                                                       {
                                                                           "label":  "Noduli/polipi (spazio di Reinke superficiale, onda mucosa presente)",
                                                                           "terms":  [
                                                                                         "polipo",
                                                                                         "nodulo",
                                                                                         "superficiale",
                                                                                         "reinke",
                                                                                         "onda mucosa conservata"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Neoplasia maligna (rottura membrana basale, legamento e muscolo bloccati)",
                                                                           "terms":  [
                                                                                         "maligna",
                                                                                         "rottura basale",
                                                                                         "legamento vocale",
                                                                                         "muscolo vocale",
                                                                                         "silenzio stroboscopico"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q3_groups":  [
                                                                       {
                                                                           "label":  "Responsabilità medico-legale e imperativo etico di non-trattamento",
                                                                           "terms":  [
                                                                                         "colpa grave",
                                                                                         "medico-legale",
                                                                                         "deontologia",
                                                                                         "ritardo diagnostico",
                                                                                         "trabocchetto",
                                                                                         "non trattamento"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Rischio evoluzione T1 verso T2-T3 con perdita d\u0027organo",
                                                                           "terms":  [
                                                                                         "stadiazione",
                                                                                         "diffusione",
                                                                                         "metastasi",
                                                                                         "perdita d\u0027organo",
                                                                                         "laringectomia"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q4_groups":  [
                                                                       {
                                                                           "label":  "Laringoscopia con NBI (Narrow Band Imaging per vascolarizzazione anomala)",
                                                                           "terms":  [
                                                                                         "nbi",
                                                                                         "narrow band imaging",
                                                                                         "pattern vascolare",
                                                                                         "laringoscopia"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Microlaringoscopia in sospensione (MLS) con biopsia e TC collo-torace",
                                                                           "terms":  [
                                                                                         "microlaringoscopia",
                                                                                         "mls",
                                                                                         "biopsia",
                                                                                         "esame istologico",
                                                                                         "tc collo",
                                                                                         "stadiazione"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "trapExplanation":  "Esclusiva Pertinenza Medica: la disfonia nasconde un carcinoma glottico infiltrante che richiede biopsia immediata.",
                                                     "tutorSolution":  {
                                                                           "q1":  "L\u0027**otalgia riflessa** è un dolore eterotopico mediato dal **nervo vago (X n.c.)**: l\u0027infiltrazione tumorale dei recettori della mucosa laringea proietta segnali dolorosi al nucleo sensitivo del trigemino/tratto solitario attraverso il nervo laringeo superiore; da qui la sensazione viene riferita alla cute del meato uditivo esterno e del padiglione auricolare attraverso il **ramo auricolare del vago (nervo di Arnold)**.",
                                                                           "q2":  "Nei noduli o polipi benigni la lesione è confinata allo spazio di Reinke superficiale e la mucosa scivola ancora: l\u0027onda mucosa è presente. Nel carcinoma infiltrante le cellule tumorali distruggono la membrana basale e invadono il legamento vocale e il muscolo tiroaritenoideo: la corda perde ogni elasticità, determinando il tipico **silenzio stroboscopico**, patognomonico di invasione strutturale.",
                                                                           "q3":  "Qualsiasi tentativo di riabilitazione logopedica configurerebbe una **colpa professionale gravissima**: far compiere esercizi fonatori illude il paziente e ritarda di settimane la diagnosi istologica, permettendo al tumore di estendersi allo spazio paraglottico o alla cartilagine tiroidea (da T1 a T3-T4), pregiudicando la possibilità di chirurgia laser conservativa e mettendo a rischio la vita stessa del paziente.",
                                                                           "q4":  "L\u0027iter medico irrinunciabile prevede: 1) Video-laringoscopia a fibre ottiche ad alta definizione con **NBI (Narrow Band Imaging)** per evidenziare i vasi neoangiogenetici a cavaturacciolo; 2) **Microlaringoscopia in narcosi (MLS)** con biopsia a tutto spessore per esame istologico definitivo; 3) **TC collo e torace con mezzo di contrasto** per la stadiazione TNM clinica dei linfonodi cervicali e del parenchima polmonare."
                                                                       }
                                                 }
                                  },
                   "avanzato":  {
                                    "difficulty":  "Avanzato",
                                    "count":  5,
                                    "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                    "questions":  [
                                                      {
                                                          "num":  1,
                                                          "badge":  "Domanda 1 • Istopatologia e Vie di Diffusione nello Spazio Paraglottico",
                                                          "prompt":  "Descrivi la progressione istologica dalla displasia grave al carcinoma a cellule squamose (SCC) infiltrante e le barriere anatomiche (cono elastico, membrana quadrangolare, spazio paraglottico)."
                                                      },
                                                      {
                                                          "num":  2,
                                                          "badge":  "Domanda 2 • Stadiazione TNM Clinica dei Tumori Glottici",
                                                          "prompt":  "Delinea i criteri della stadiazione AJCC/UICC per il piano glottico: differenza tra T1a (monolaterale corda mobile), T1b (bilaterale/commessura), T2 (estensione sopra/sottoglottica) e T3 (fissità cordale)."
                                                      },
                                                      {
                                                          "num":  3,
                                                          "badge":  "Domanda 3 • Triage Deontologico e Redazione della Relazione di Invio d\u0027Urgenza",
                                                          "prompt":  "Scrivi il testo formale della comunicazione clinica di invio urgente da indirizzare al primario ORL/GOM (Gruppo Oncologico Multidisciplinare) evidenziando la triade d\u0027allarme."
                                                      },
                                                      {
                                                          "num":  4,
                                                          "badge":  "Domanda 4 • Opzioni di Trattamento Oncologico d\u0027Organo (Chirurgia Laser CO2 vs Radioterapia)",
                                                          "prompt":  "Confronta la cordectomia laser CO2 transorale (classificazione ELS tipi I-V) con la radioterapia a fasci esterni esclusiva nei carcinomi glottici precoci in termini di controllo locale e qualità della voce."
                                                      },
                                                      {
                                                          "num":  5,
                                                          "badge":  "Domanda 5 • Presa in Carico Logopedica Oncologica Differita Post-Trattamento",
                                                          "prompt":  "Qualora il paziente venga sottoposto a cordectomia laser tipo II (sottolegamentosa) o tipo III (transmuscolare), come si imposta la riabilitazione logopedica per favorire la formazione della neocorda cicatriziale?"
                                                      }
                                                  ],
                                    "rubric":  {
                                                   "q1_groups":  [
                                                                     {
                                                                         "label":  "Carcinoma spinocellulare (SCC) e progressione da displasia",
                                                                         "terms":  [
                                                                                       "scc",
                                                                                       "spinocellulare",
                                                                                       "squamoso",
                                                                                       "displasia grave",
                                                                                       "carcinoma in situ"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Invasione spazio paraglottico e barriere (cono elastico, cartilagine tiroide)",
                                                                         "terms":  [
                                                                                       "cono elastico",
                                                                                       "paraglottico",
                                                                                       "tiroide",
                                                                                       "cartilagine",
                                                                                       "barriere"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q2_groups":  [
                                                                     {
                                                                         "label":  "TNM glottico: T1a corda mobile, T1b bilaterale, T2 mobilità ridotta, T3 fissità",
                                                                         "terms":  [
                                                                                       "t1a",
                                                                                       "t1b",
                                                                                       "t2",
                                                                                       "t3",
                                                                                       "fissità cordale",
                                                                                       "commessura anteriore",
                                                                                       "mobilità ridotta"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q3_groups":  [
                                                                     {
                                                                         "label":  "Relazione formale per GOM / ORL d\u0027urgenza",
                                                                         "terms":  [
                                                                                       "gom",
                                                                                       "multidisciplinare",
                                                                                       "relazione",
                                                                                       "invio urgente",
                                                                                       "deontologia",
                                                                                       "trabocchetto"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Triade d\u0027allarme (disfonia cronica \u003e 3 sett, otalgia riflessa, silenzio stroboscopico)",
                                                                         "terms":  [
                                                                                       "triade",
                                                                                       "disfonia cronica",
                                                                                       "otalgia riflessa",
                                                                                       "silenzio stroboscopico",
                                                                                       "fumatore"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q4_groups":  [
                                                                     {
                                                                         "label":  "Cordectomia laser CO2 transorale (classificazione ELS, tipi I-V)",
                                                                         "terms":  [
                                                                                       "els",
                                                                                       "cordectomia",
                                                                                       "laser co2",
                                                                                       "tipo i",
                                                                                       "tipo ii",
                                                                                       "tipo iii",
                                                                                       "tipo iv",
                                                                                       "tipo v"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Radioterapia a fasci esterni (RT esclusiva per lesioni estese alla commessura)",
                                                                         "terms":  [
                                                                                       "radioterapia",
                                                                                       "fasci esterni",
                                                                                       "controllo locale",
                                                                                       "commessura anteriore",
                                                                                       "qualità vocale"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q5_groups":  [
                                                                     {
                                                                         "label":  "Riabilitazione post-cordectomia (neocorda cicatriziale e vibrazione di compenso)",
                                                                         "terms":  [
                                                                                       "neocorda",
                                                                                       "cicatrice",
                                                                                       "vibrazione di compenso",
                                                                                       "post-operatorio",
                                                                                       "logopedia oncologica"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Prevenzione ipercinesia delle false corde e igiene vocale",
                                                                         "terms":  [
                                                                                       "false corde",
                                                                                       "igiene vocale",
                                                                                       "reflusso",
                                                                                       "sovte dolci",
                                                                                       "reidratazione"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "trapExplanation":  "Esclusiva Pertinenza Medica / Chirurgica: esclusiva pertinenza oncologica immediata con riabilitazione logopedica subordinata al completamento dell\u0027exeresi chirurgica.",
                                                   "tutorSolution":  {
                                                                         "q1":  "Il carcinoma a cellule squamose della corda vocale evolve dalla cheratosi con displasia lieve/moderata fino alla rottura della membrana basale. Il **cono elastico** sottoglottico e la lamina elastica della cartilagine tiroidea fungono da barriere biologiche naturali: tuttavia, una volta superato il legamento vocale, il tumore invade lo **spazio paraglottico**, tessuto adiposo lasso che consente la rapida diffusione verso la cartilagine tiroide e l\u0027articolazione crico-aritenoidea.",
                                                                         "q2":  "Secondo la stadiazione AJCC: **T1a** è limitato a una corda vocale con motilità normale; **T1b** coinvolge entrambe le corde o la commessura anteriore; **T2** si estende alla sovraglottide o sottoglottide con mobilità cordale ridotta ma non fissa; **T3** comporta la completa **fissità dell\u0027emicorda** (infiltrazione profonda del muscolo vocale o dello spazio paraglottico), con incremento esponenziale del rischio metastatico linfonodale.",
                                                                         "q3":  "Relazione formale al GOM: \u0027Paziente maschio di 61 anni, forte fumatore, inviato con urgenza indifferibile per riscontro di disfonia ingravescente da oltre 7 settimane associata a otalgia riflessa omolaterale destra e silenzio stroboscopico del terzo medio della corda vocale destra, fortemente indicativi di lesione neoplastica glottica infiltrante. Assoluta controindicazione a trattamento logopedico funzionale; si richiede immediata presa in carico per MLS bioptica e stadiazione TNM\u0027.",
                                                                         "q4":  "La **Cordectomia Laser CO2 transorale (secondo la classificazione ELS)** consente nei tumori T1a la resezione mirata: tipo I subepiteliale, tipo II sottolegamentosa, tipo III transmuscolare, tipo IV totale. Ha gli stessi tassi di controllo locale a 5 anni (\u003e 90%) della **Radioterapia esclusiva**, ma con minori costi, tempi ridotti (un giorno di ricovero vs 6-7 settimane di irradiazione) e la possibilità di conservare la radioterapia per eventuali seconde neoplasie metacrone.",
                                                                         "q5":  "Nel post-operatorio differito (dopo 3-4 settimane dalla guarigione biologica dell\u0027area di resezione), il logopedista interviene per: guidare la maturazione della **neocorda cicatriziale**, favorire l\u0027adduzione compensatoria dell\u0027emicorda sana controlaterale senza costrizione sfinterica antero-posteriore delle bande ventricolari, impostare la corretta coordinazione costo-diaframmatica e ripristinare una pressione subglottica adeguata mediante esercizi a tratto vocale semi-occluso (SOVTE) dolci."
                                                                     }
                                               }
                                }
               },
    "DIAG-01":  {
                    "base":  {
                                 "difficulty":  "Base",
                                 "count":  3,
                                 "title":  "Livello Base — 3 Domande (Semplici)",
                                 "questions":  [
                                                   {
                                                       "num":  1,
                                                       "badge":  "Domanda 1 • Inquadramento Clinico e Tasca Anatomica",
                                                       "prompt":  "Perché il cibo solido e semisolido rimane intrappolato nelle vallecole (le tasche tra la base della lingua e l\u0027epiglottide) dopo aver deglutito? Quale muscolo non spinge con abbastanza forza?"
                                                   },
                                                   {
                                                       "num":  2,
                                                       "badge":  "Domanda 2 • Lettura Immediata del Referto (VFS ed HRM)",
                                                       "prompt":  "Cosa mostrano la videofluoroscopia (VFS) e la manometria riguardo alla spinta debole della lingua contro la parete posteriore della gola (solo 52 mmHg)?"
                                                   },
                                                   {
                                                       "num":  3,
                                                       "badge":  "Domanda 3 • Triage e Manovra Immediata a Tavola",
                                                       "prompt":  "Quale manovra volontaria (es. deglutizione forzata con sforzo) o strategia durante il pasto (doppia deglutizione) consigli subito al paziente per ripulire le vallecole?"
                                                   }
                                               ],
                                 "rubric":  {
                                                "q1_groups":  [
                                                                  {
                                                                      "label":  "Deficit propulsivo della Base Lingua (ipovalidità pistone linguale)",
                                                                      "terms":  [
                                                                                    "base lingua",
                                                                                    "lingua",
                                                                                    "propulsione",
                                                                                    "debolezza linguale",
                                                                                    "pistone",
                                                                                    "ipoglosso"
                                                                                ]
                                                                  },
                                                                  {
                                                                      "label":  "Ristagno vallecolare post-deglutitorio (vallecole glosso-epiglottiche)",
                                                                      "terms":  [
                                                                                    "vallecole",
                                                                                    "tasche",
                                                                                    "dietro la lingua",
                                                                                    "epiglottide",
                                                                                    "ristagno",
                                                                                    "residui"
                                                                                ]
                                                                  }
                                                              ],
                                                "q2_groups":  [
                                                                  {
                                                                      "label":  "VFS: ritenzione vallecolare e mancato contatto con parete faringea",
                                                                      "terms":  [
                                                                                    "vfs",
                                                                                    "vallecole",
                                                                                    "mancato contatto",
                                                                                    "parete faringea posteriore",
                                                                                    "residui radiologici"
                                                                                ]
                                                                  },
                                                                  {
                                                                      "label":  "HRM: pressione propulsiva lingua ridotta (52 mmHg vs v.n. \u003e 100)",
                                                                      "terms":  [
                                                                                    "52 mmhg",
                                                                                    "hrm",
                                                                                    "pressione ridotta",
                                                                                    "ipofaringea",
                                                                                    "manometria"
                                                                                ]
                                                                  }
                                                              ],
                                                "q3_groups":  [
                                                                  {
                                                                      "label":  "Deglutizione Forzata / con Sforzo (Effortful Swallow)",
                                                                      "terms":  [
                                                                                    "deglutizione con sforzo",
                                                                                    "forzata",
                                                                                    "effortful swallow",
                                                                                    "spingere forte"
                                                                                ]
                                                                  },
                                                                  {
                                                                      "label":  "Doppia deglutizione a vuoto o alternanza liquidi/solidi",
                                                                      "terms":  [
                                                                                    "doppia deglutizione",
                                                                                    "seconda deglutizione",
                                                                                    "clearing",
                                                                                    "alternare liquidi"
                                                                                ]
                                                                  }
                                                              ],
                                                "trapExplanation":  "Caso di piena pertinenza logopedica riabilitativa diretta funzionale.",
                                                "tutorSolution":  {
                                                                      "q1":  "Il cibo si accumula nelle vallecole glosso-epiglottiche a causa del **deficit di propulsione della base lingua**: la parte posteriore della lingua non arretra con sufficiente forza contro la parete faringea posteriore, mancando l\u0027azione a \u0027pistone\u0027 necessaria a spremere il bolo verso l\u0027esofago.",
                                                                      "q2":  "La videofluoroscopia (VFS) documenta che la lingua non tocca la parete faringea durante l\u0027acme deglutitorio, lasciando oltre il 50% del bolo baritato nelle vallecole. La manometria HRM conferma il dato oggettivo: il picco pressorio della base lingua è di soli **52 mmHg** (il valore normale supera i 100-120 mmHg).",
                                                                      "q3":  "Si consiglia subito l\u0027**Effortful Swallow (Deglutizione con Sforzo)**: il paziente viene istruito a deglutire stringendo con massima forza la lingua contro il palato e la parete posteriore. Durante i pasti si imposta la **doppia deglutizione** (deglutire due volte per ogni boccone) per eliminare i residui prima di respirare."
                                                                  }
                                            }
                             },
                    "intermedio":  {
                                       "difficulty":  "Intermedio",
                                       "count":  4,
                                       "title":  "Livello Intermedio — 4 Domande (Medie)",
                                       "questions":  [
                                                         {
                                                             "num":  1,
                                                             "badge":  "Domanda 1 • Anatomo-Fisiologia del Pistone Linguale e Nervo Ipoglosso",
                                                             "prompt":  "Quali muscoli intrinseci ed estrinseci della lingua (innervati dal XII n.c.) generano la retrazione della base linguale e quale ruolo svolge il contatto con il muscolo costrittore superiore?"
                                                         },
                                                         {
                                                             "num":  2,
                                                             "badge":  "Domanda 2 • Semeiotica Comparata: VFS vs FEES vs HRM",
                                                             "prompt":  "Quale vantaggio diagnostico fondamentale offre la VFS rispetto alla FEES nello studio della base lingua (fenomeno del \u0027white-out\u0027) e come si integrano i tracciati HRM?"
                                                         },
                                                         {
                                                             "num":  3,
                                                             "badge":  "Domanda 3 • Biomeccanica di Masako vs Effortful Swallow",
                                                             "prompt":  "Spiega la differenza biomeccanica tra la Manovra di Masako (Tongue-Hold a secco) e la Deglutizione con Sforzo (Effortful Swallow con bolo)."
                                                         },
                                                         {
                                                             "num":  4,
                                                             "badge":  "Domanda 4 • Effetti Tardivi della Radioterapia e Piano Esercizi",
                                                             "prompt":  "Come incide la fibrosi dei tessuti molli post-radioterapia testa-collo sulla mobilità della lingua e quali esercizi di stretching e rinforzo attivo imposti?"
                                                         }
                                                     ],
                                       "rubric":  {
                                                      "q1_groups":  [
                                                                        {
                                                                            "label":  "Muscolo Ioglosso, Stiloglosso e Genioglosso (XII n.c. Ipoglosso)",
                                                                            "terms":  [
                                                                                          "ioglosso",
                                                                                          "stiloglosso",
                                                                                          "genioglosso",
                                                                                          "xii",
                                                                                          "ipoglosso",
                                                                                          "retrazione"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Contatto con costrittore faringeo superiore (pressione a pistone)",
                                                                            "terms":  [
                                                                                          "costrittore superiore",
                                                                                          "parete posteriore",
                                                                                          "pistone",
                                                                                          "sigillo faringeo"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "q2_groups":  [
                                                                        {
                                                                            "label":  "VFS visualizza il transito intradeglutitorio continuo senza white-out",
                                                                            "terms":  [
                                                                                          "white-out",
                                                                                          "visione continua",
                                                                                          "intradeglutitoria",
                                                                                          "vfs supera fees",
                                                                                          "oscuramento"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "HRM quantifica la caduta pressoria (52 mmHg) e coordinazione",
                                                                            "terms":  [
                                                                                          "hrm",
                                                                                          "52 mmhg",
                                                                                          "quantificazione pressoria",
                                                                                          "manometria"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "q3_groups":  [
                                                                        {
                                                                            "label":  "Masako (Tongue-Hold): avanza la parete faringea posteriore a secco",
                                                                            "terms":  [
                                                                                          "masako",
                                                                                          "tongue-hold",
                                                                                          "lingua tra i denti",
                                                                                          "parete posteriore avanza",
                                                                                          "a vuoto"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Effortful Swallow: incrementa la pressione di retrazione linguale col bolo",
                                                                            "terms":  [
                                                                                          "effortful swallow",
                                                                                          "deglutizione con sforzo",
                                                                                          "pressione bolo",
                                                                                          "retrazione massima"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "q4_groups":  [
                                                                        {
                                                                            "label":  "Fibrosi post-attinica (irrigidimento tessuti e trisma)",
                                                                            "terms":  [
                                                                                          "fibrosi",
                                                                                          "radioterapia",
                                                                                          "post-attinica",
                                                                                          "trisma",
                                                                                          "irrigidimento",
                                                                                          "ridotta elasticità"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Stretching attivo, protrusione contro resistenza e mobilizzazione",
                                                                            "terms":  [
                                                                                          "stretching",
                                                                                          "resistenza",
                                                                                          "abbassalingua",
                                                                                          "mobilizzazione",
                                                                                          "ginnastica linguale"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "trapExplanation":  "Caso di pertinenza logopedica riabilitativa diretta funzionale.",
                                                      "tutorSolution":  {
                                                                            "q1":  "La retrazione posteriore della base lingua è prodotta dai muscoli estrinseci ed intrinseci innervati dal **XII nervo cranico (Ipoglosso)**, in particolare i muscoli **ioglosso e stiloglosso**, assistiti dalle fibre posteriori del genioglosso. Questo movimento comprime il bolo contro il muscolo costrittore superiore della faringe, generando l\u0027alta pressione propulsiva positiva indispensabile alla clearance vallecolare.",
                                                                            "q2":  "Nella FEES, il momento culminante della retrazione linguale e del contatto faringeo coincide con il **white-out** (collasso mucoso sulla punta del fibroscopio che oscura completamente la visuale). La **VFS** consente invece l\u0027osservazione radioscopica dinamica continua fotogramma per fotogramma, misurando la distanza esatta lingua-parete faringea, mentre l\u0027**HRM** traduce tale movimento nella quantificazione oggettiva della forza (52 mmHg).",
                                                                            "q3":  "L\u0027**Effortful Swallow** si esegue con il bolo e richiede la massima spinta volontaria della lingua sul palato, aumentando le pressioni orofaringee e la clearance. La **Manovra di Masako (Tongue-Hold)** si esegue a vuoto con la saliva tenendo la punta della lingua bloccata tra gli incisivi: ciò costringe la parete faringea posteriore ad avanzare ipercineticamente per toccare la lingua, rinforzando il costrittore superiore.",
                                                                            "q4":  "La radioterapia pregressa causa **fibrosi post-attinica** da accumulo cronico di collagene e microangiopatia obliterante, riducendo l\u0027elasticità linguale e determinando rigidità orofaringea. Il piano terapeutico comprende: stretching linguale manuale o attivo nei 4 quadranti, esercizi con abbassalingua contro resistenza isometrica per 5 secondi (3 serie da 10 ripetizioni) e protocollo di idratazione per xerostomia."
                                                                        }
                                                  }
                                   },
                    "avanzato":  {
                                     "difficulty":  "Avanzato",
                                     "count":  5,
                                     "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                     "questions":  [
                                                       {
                                                           "num":  1,
                                                           "badge":  "Domanda 1 • Fisiopatologia Idrodinamica delle Camere di Pressione",
                                                           "prompt":  "Inquadra la deglutizione secondo il modello idrodinamico a camere di pressione: come influisce il deficit propulsivo linguale sulla creazione del gradiente barico verso l\u0027ipofaringe?"
                                                       },
                                                       {
                                                           "num":  2,
                                                           "badge":  "Domanda 2 • Integrazione Diagnostica VFS-HRM ed Indice di Rischio",
                                                           "prompt":  "Come utilizzi la manometria ad alta risoluzione integrata con impedenzometria (HRMI) per calcolare l\u0027integrazione pressoria faringea e stimare il rischio di aspirazione post-deglutitoria?"
                                                       },
                                                       {
                                                           "num":  3,
                                                           "badge":  "Domanda 3 • Triage Oncologico Head-Neck e Riconoscimento Red Flags",
                                                           "prompt":  "In un paziente trattato per carcinoma dell\u0027orofaringe (chemio-radioterapia), quali Red Flags locali (osteoradionecrosi, recidiva neoplastica, trisma serrato) monitori al follow-up?"
                                                       },
                                                       {
                                                           "num":  4,
                                                           "badge":  "Domanda 4 • Protocollo Avanzato con Dispositivo Pressorio IOPI e sEMG",
                                                           "prompt":  "Delinea un protocollo riabilitativo EBM ad alta intensità utilizzando il dispositivo IOPI (Iowa Oral Performance Instrument) e il biofeedback sEMG: target in kiloPascal, dosaggio e recupero."
                                                       },
                                                       {
                                                           "num":  5,
                                                           "badge":  "Domanda 5 • Criteri Oggettivi di Svezzamento dalle Diete Modificate",
                                                           "prompt":  "Quali criteri quantitativi alla scala Yale Pharyngeal Residue Severity Scale alla FEES e alla VFS definiscono la risoluzione del deficit e autorizzano consistenze solide complesse?"
                                                       }
                                                   ],
                                     "rubric":  {
                                                    "q1_groups":  [
                                                                      {
                                                                          "label":  "Gradiente pressorio propulsivo orofaringe-ipofaringe-esofago",
                                                                          "terms":  [
                                                                                        "gradiente pressorio",
                                                                                        "idrodinamico",
                                                                                        "camere di pressione",
                                                                                        "caduta pressoria",
                                                                                        "barico"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Deficit di driving pressure e stasi per perdita del vettore discendente",
                                                                          "terms":  [
                                                                                        "driving pressure",
                                                                                        "vettore",
                                                                                        "stasi vallecolare",
                                                                                        "mancata spinta"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q2_groups":  [
                                                                      {
                                                                          "label":  "HRMI (High-Resolution Manometry with Impedance)",
                                                                          "terms":  [
                                                                                        "hrmi",
                                                                                        "impedenzometria",
                                                                                        "swallow risk index",
                                                                                        "sri",
                                                                                        "dpfar"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Calcolo dell\u0027indice pressorio e clearance del bolo",
                                                                          "terms":  [
                                                                                        "pressione integrale",
                                                                                        "clearance",
                                                                                        "aspirazione post-deglutitoria",
                                                                                        "stravaso"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q3_groups":  [
                                                                      {
                                                                          "label":  "Osteoradionecrosi mandibolare / necrosi dei tessuti molli",
                                                                          "terms":  [
                                                                                        "osteoradionecrosi",
                                                                                        "osso esposto",
                                                                                        "necrosi",
                                                                                        "dolore osseo"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Recidiva neoplastica locale e trisma severo (\u003c 20 mm apertura bocca)",
                                                                          "terms":  [
                                                                                        "recidiva",
                                                                                        "trisma",
                                                                                        "apertura bocca",
                                                                                        "linfonodi",
                                                                                        "red flags oncologiche"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q4_groups":  [
                                                                      {
                                                                          "label":  "IOPI (Iowa Oral Performance Instrument) e target in KPa",
                                                                          "terms":  [
                                                                                        "iopi",
                                                                                        "kpa",
                                                                                        "bulbo",
                                                                                        "pressione linguale",
                                                                                        "target 60-80%"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Dosaggio EBM (3 set da 10 ripetizioni, 3-5 volte/settimana per 8 settimane)",
                                                                          "terms":  [
                                                                                        "dosaggio",
                                                                                        "frequenza",
                                                                                        "8 settimane",
                                                                                        "sovraccarico progressivo",
                                                                                        "semg"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q5_groups":  [
                                                                      {
                                                                          "label":  "Scala Yale per le vallecole (riduzione da Grado 3-4 a Grado 1-2 lieve)",
                                                                          "terms":  [
                                                                                        "yale",
                                                                                        "grado 1",
                                                                                        "lieve",
                                                                                        "clearance \u003e 80%",
                                                                                        "residuo minimo"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Transizione sicura a solidi (IDDSI 6-7) senza aspirazione tardiva",
                                                                          "terms":  [
                                                                                        "iddsi 6",
                                                                                        "iddsi 7",
                                                                                        "solidi complessi",
                                                                                        "svezzamento",
                                                                                        "assenza tosse"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "trapExplanation":  "Caso di pertinenza logopedica specialistica oncologica head-neck.",
                                                    "tutorSolution":  {
                                                                          "q1":  "La deglutizione opera come un **sistema integrato di camere pressorie sequenziali**: la cavità orale crea la camera ad alta pressione iniziale; l\u0027arretramento della base lingua genera la *driving pressure* positiva propulsiva, mentre la laringe elevandosi crea una depressione transitoria a monte dell\u0027UES aperto. Se la lingua genera solo 52 mmHg anziché 120 mmHg, il gradiente barico si annulla e il bolo denso ristagna passivamente nel punto di minimo vettore, le vallecole.",
                                                                          "q2":  "La manometria combinata con impedenzometria (**HRMI**) consente di calcolare il **Distal Pharyngeal Integral (DPI)** e lo **Swallow Risk Index (SRI)**. Un SRI \u003e 15 combinato con un\u0027alta impedenza residua post-deglutitoria certifica la presenza di abbondante stasi e identifica il rischio matematico di aspirazione post-deglutitoria da stravaso al primo atto inspiratorio successivo.",
                                                                          "q3":  "Nel follow-up del paziente oncologico irraggiato si monitorano le seguenti Red Flags: **osteoradionecrosi mandibolare** (esposizione ossea, dolore urente continuo); **recidiva tumorale locale** (ulcerazioni sanguinanti, asimmetrie linguali ad esordio recente); e **trisma serrato** (distanza interincisiva \u003c 25 mm che impedisce l\u0027alimentazione orale e l\u0027igiene).",
                                                                          "q4":  "Il protocollo IOPI prevede: misurazione della Pressione Massima Isometrica (MIP in kPa); impostazione del target allenante all\u0027**80% del MIP** posizionando il bulbo pressorio sulla parte posteriore del palato duro; esecuzione di 3 serie da 10 compressioni per 3-5 secondi, 3 giorni a settimana per 8 settimane, con biofeedback visivo sul display del dispositivo.",
                                                                          "q5":  "Lo svezzamento verso una dieta libera o solida morbida (IDDSI 6-7) è autorizzato solo quando alla FEES la **Yale Pharyngeal Residue Severity Scale** per le vallecole scende da Grado 3 (moderato \u003e 25%) a **Grado 1 (minimo residuo pellicolare \u003c 5%)** e la clearance si completa entro una singola deglutizione spontanea, senza necessità di deglutizioni multiple coatte e senza caduta del materiale nel vestibolo laringeo."
                                                                      }
                                                }
                                 }
                },
    "DIAG-02":  {
                    "base":  {
                                 "difficulty":  "Base",
                                 "count":  3,
                                 "title":  "Livello Base — 3 Domande (Semplici)",
                                 "questions":  [
                                                   {
                                                       "num":  1,
                                                       "badge":  "Domanda 1 • Inquadramento Clinico e Causa Muscolare",
                                                       "prompt":  "Perché in una malattia muscolare infiammatoria (come la polimiosite) i muscoli della gola faticano a strizzare il cibo e il cibo rimane bloccato nei seni piriformi da entrambi i lati?"
                                                   },
                                                   {
                                                       "num":  2,
                                                       "badge":  "Domanda 2 • Lettura Immediata del Referto (HRM e FEES)",
                                                       "prompt":  "Cosa mostrano le pressioni faringee diffusamente crollate a soli 38 mmHg alla manometria e il ristagno simmetrico nei seni piriformi alla FEES?"
                                                   },
                                                   {
                                                       "num":  3,
                                                       "badge":  "Domanda 3 • Triage e Regola Fondamentale al Pasto",
                                                       "prompt":  "Quali misure pratiche immediate (bocconi piccoli, consistenze a crema omogenea IDDSI 4 e sorsi di pulizia) imposti per evitare che il cibo accumulato vada nei polmoni dopo la deglutizione?"
                                                   }
                                               ],
                                 "rubric":  {
                                                "q1_groups":  [
                                                                  {
                                                                      "label":  "Miopatia / infiammazione muscoli striati (Polimiosite)",
                                                                      "terms":  [
                                                                                    "polimiosite",
                                                                                    "miopatia",
                                                                                    "infiammazione muscolare",
                                                                                    "fibre muscolari",
                                                                                    "debolezza striata"
                                                                                ]
                                                                  },
                                                                  {
                                                                      "label":  "Debolezza diffusa dei muscoli costrittori faringei",
                                                                      "terms":  [
                                                                                    "costrittori",
                                                                                    "faringe",
                                                                                    "strizzare",
                                                                                    "peristalsi debole",
                                                                                    "seni piriformi simmetrici"
                                                                                ]
                                                                  }
                                                              ],
                                                "q2_groups":  [
                                                                  {
                                                                      "label":  "Pressioni faringee diffusamente crollate all\u0027HRM (38 mmHg)",
                                                                      "terms":  [
                                                                                    "38 mmhg",
                                                                                    "hrm",
                                                                                    "pressioni basse",
                                                                                    "ipofaringe",
                                                                                    "pompa faringea insufficiente"
                                                                                ]
                                                                  },
                                                                  {
                                                                      "label":  "Ristagno simmetrico bilaterale nei seni piriformi alla FEES",
                                                                      "terms":  [
                                                                                    "seni piriformi",
                                                                                    "simmetrico",
                                                                                    "bilaterale",
                                                                                    "ristagno",
                                                                                    "overflow"
                                                                                ]
                                                                  }
                                                              ],
                                                "q3_groups":  [
                                                                  {
                                                                      "label":  "Consistenza omogenea a purea / budino (IDDSI 4)",
                                                                      "terms":  [
                                                                                    "iddsi 4",
                                                                                    "purea",
                                                                                    "omogenea",
                                                                                    "crema",
                                                                                    "semisolid"
                                                                                ]
                                                                  },
                                                                  {
                                                                      "label":  "Bocconi piccoli e deglutizioni di pulizia con sorsi d\u0027acqua",
                                                                      "terms":  [
                                                                                    "piccoli volumi",
                                                                                    "cucchiaino",
                                                                                    "sorsi",
                                                                                    "pulizia",
                                                                                    "clearing swallows"
                                                                                ]
                                                                  }
                                                              ],
                                                "trapExplanation":  "Caso di pertinenza logopedica riabilitativa con monitoraggio reumatologico integrato.",
                                                "tutorSolution":  {
                                                                      "q1":  "Nella **polimiosite**, l\u0027infiammazione autoimmune colpisce direttamente le fibre muscolari striate dei **muscoli costrittori della faringe**. Mancando la forza contrattile, la gola non riesce a compiere la consueta onda peristaltica discendente, causando il blocco del bolo nei **seni piriformi** su entrambi i lati in modo speculare.",
                                                                      "q2":  "La manometria HRM documenta un crollo diffuso della contrazione faringea (**picco di 38 mmHg**, valore normale \u003e 100-140 mmHg). Alla FEES si riscontra una massiccia ritenzione simmetrica nei seni piriformi che rischia di traboccare nella laringe non appena il paziente riprende a respirare dopo la deglutizione.",
                                                                      "q3":  "Si imposta una **dieta omogenea a consistenza crema/purea (IDDSI 4)** evitando cibi a doppia consistenza (minestrone con pastina). I bocconi devono essere piccoli (un cucchiaino raso) intervallati da **sorsi di pulizia** (*clearing swallows*) con acqua per ripulire i seni piriformi ed evitare l\u0027aspirazione tardiva."
                                                                  }
                                            }
                             },
                    "intermedio":  {
                                       "difficulty":  "Intermedio",
                                       "count":  4,
                                       "title":  "Livello Intermedio — 4 Domande (Medie)",
                                       "questions":  [
                                                         {
                                                             "num":  1,
                                                             "badge":  "Domanda 1 • Fisiopatologia Miopatica e Meccanica Peristaltica",
                                                             "prompt":  "Spiega come il danno infiammatorio delle fibre muscolari striate dei costrittori faringei medio e inferiore abolisce la pressione di clearance ipofaringea."
                                                         },
                                                         {
                                                             "num":  2,
                                                             "badge":  "Domanda 2 • Diagnosi Differenziale alla Manometria HRM",
                                                             "prompt":  "Come distingui alla manometria HRM questo quadro di ipocontrattilità diffusa della faringe da una disfunzione o acalasia isolata dello sfintere esofageo superiore (UES)?"
                                                         },
                                                         {
                                                             "num":  3,
                                                             "badge":  "Domanda 3 • Cautela Riabilitativa Fondamentale nelle Miopatie Attive",
                                                             "prompt":  "Perché in una miopatia infiammatoria in fase attiva gli esercizi di rinforzo muscolare ad alto carico (come lo Shaker intensivo o sforzi massimali ripetuti) sono controindicati?"
                                                         },
                                                         {
                                                             "num":  4,
                                                             "badge":  "Domanda 4 • Protocollo di Conservazione Energetica e Compenso",
                                                             "prompt":  "Struttura il piano di compenso alimentare: frazionamento dei pasti in 5-6 piccoli volumi, pacing temporale lento e monitoraggio dell\u0027affaticamento muscolare progressivo."
                                                         }
                                                     ],
                                       "rubric":  {
                                                      "q1_groups":  [
                                                                        {
                                                                            "label":  "Infiltrazione linfocitaria e necrosi fibre muscolari striate costrittori",
                                                                            "terms":  [
                                                                                          "costrittore medio",
                                                                                          "costrittore inferiore",
                                                                                          "striate",
                                                                                          "necrosi",
                                                                                          "infiltrato infiammatorio",
                                                                                          "polimiosite"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Perdita onda peristaltica discendente e clearance ipofaringea",
                                                                            "terms":  [
                                                                                          "onda peristaltica",
                                                                                          "clearance",
                                                                                          "spinta",
                                                                                          "pressione ipofaringea"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "q2_groups":  [
                                                                        {
                                                                            "label":  "Miopatia (pressioni ipofaringee \u003c 50 mmHg con UES che si rilascia regolarmente IRP \u003c 12)",
                                                                            "terms":  [
                                                                                          "ipofaringe crollata",
                                                                                          "38 mmhg",
                                                                                          "ues normale",
                                                                                          "irp normale",
                                                                                          "rilasciamento conservato"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Acalasia UES (pompa faringea valida con IRP elevato \u003e 15-20)",
                                                                            "terms":  [
                                                                                          "acalasia ues",
                                                                                          "irp elevato",
                                                                                          "faringe forte",
                                                                                          "blocco sfintere"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "q3_groups":  [
                                                                        {
                                                                            "label":  "Controindicazione esercizi di rinforzo massimale (sovraccarico e rabdomiolisi)",
                                                                            "terms":  [
                                                                                          "controindicati",
                                                                                          "alto carico",
                                                                                          "shaker intensivo",
                                                                                          "danno muscolare",
                                                                                          "affaticamento",
                                                                                          "rabdomiolisi",
                                                                                          "infiammazione attiva"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Rischio esaurimento funzionale ed incremento CK sierica",
                                                                            "terms":  [
                                                                                          "ck",
                                                                                          "creatinchinasi",
                                                                                          "esaurimento",
                                                                                          "fatica muscolare"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "q4_groups":  [
                                                                        {
                                                                            "label":  "Frazionamento pasti in 5-6 assunzioni a piccoli volumi",
                                                                            "terms":  [
                                                                                          "frazionamento",
                                                                                          "5-6 pasti",
                                                                                          "piccoli volumi",
                                                                                          "porzioni ridotte"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Pacing temporale, riposo pre-pasto e conservazione energetica",
                                                                            "terms":  [
                                                                                          "pacing",
                                                                                          "riposo",
                                                                                          "conservazione energetica",
                                                                                          "durata pasto \u003c 30 min"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "trapExplanation":  "Caso di pertinenza logopedica specialistica reumatologica/neurologica.",
                                                      "tutorSolution":  {
                                                                            "q1":  "La polimiosite produce un infiltrato infiammatorio citotossico di linfociti T CD8+ che invade e distrugge le miofibre dei muscoli scheletrici striati. A livello faringeo, i **muscoli costrittori medio e inferiore** non riescono più a generare la sequenza contrattile peristaltica discendente: viene a mancare la pressione di spinta necessaria a detergere i seni piriformi.",
                                                                            "q2":  "La distinzione è chiarissima alla HRM: nella **polimiosite** le pressioni dell\u0027ipofaringe sono diffusamente crollate (**38 mmHg**), mentre lo sfintere esofageo superiore (UES) ha un **IRP perfettamente normale (6-8 mmHg)** e si apre normalmente. Nell\u0027ipertono o acalasia cricofaringea, al contrario, la faringe genera pressioni elevate e l\u0027UES ha un IRP patologicamente aumentato (\u003e 15-25 mmHg).",
                                                                            "q3":  "In fase infiammatoria attiva sottoporre il muscolo malato a esercizi isometrici o isotonici massimali (come lo Shaker o spinte massime) è **assolutamente controindicato**: causa microtraumi da sovraccarico, peggiora la citotossicità infiammatoria, innalza la creatinchinasi (CK) ed esaurisce precocemente le fibre muscolari, accelerando la progressione della disfagia.",
                                                                            "q4":  "Il programma si fonda sulla **conservazione energetica**: frazionare la nutrizione in **5-6 pasti di volume ridotto**; limitare la durata del pasto a massimo 25-30 minuti per prevenire l\u0027astenia; far riposare il paziente 20 minuti prima di mangiare; e adottare un *pacing* lento alternando due deglutizioni a vuoto per ogni boccone."
                                                                        }
                                                  }
                                   },
                    "avanzato":  {
                                     "difficulty":  "Avanzato",
                                     "count":  5,
                                     "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                     "questions":  [
                                                       {
                                                           "num":  1,
                                                           "badge":  "Domanda 1 • Istopatologia Neuromuscolare e Diagnosi Differenziale delle Miopatie",
                                                           "prompt":  "Differenzia sul piano anatomo-clinico e sierologico la disfagia da Polimiosite da quella da Miastenia Gravis (fluttuazione oraria, anticorpi anti-AChR) e dalla Distrofia Muscolare Oculofaringea (OPMD)."
                                                       },
                                                       {
                                                           "num":  2,
                                                           "badge":  "Domanda 2 • Semeiotica Endoscopica Quantitativa del Ristagno e Scala PAS",
                                                           "prompt":  "Descrivi il meccanismo di aspirazione endotracheale da \u0027stravaso post-deglutitorio\u0027 (overflow) nei seni piriformi alla FEES: perché si verifica una penetrazione/aspirazione a grado PAS 4-5 solo durante la ripresa respiratoria?"
                                                       },
                                                       {
                                                           "num":  3,
                                                           "badge":  "Domanda 3 • Triage Reumatologico, Terapia Immunosoppressiva e Follow-up",
                                                           "prompt":  "Come coordini il calendario delle rivalutazioni logopediche con il piano terapeutico del reumatologo (corticosteroidi ad alto dosaggio, immunoglobuline endovena IVIG, immunosoppressori)?"
                                                       },
                                                       {
                                                           "num":  4,
                                                           "badge":  "Domanda 4 • Programma Riabilitativo Dolce Sub-Massimale EBM",
                                                           "prompt":  "Progetta un protocollo di chinesiterapia faringo-laringea a bassissimo impatto: manovra sopraglottica dolce, coordinazione pneumo-deglutitoria ed esercizi di mobilità laringea senza sovraccarico."
                                                       },
                                                       {
                                                           "num":  5,
                                                           "badge":  "Domanda 5 • Indicatori Clinici di Transizione a Nutrizione Enterale Protetta",
                                                           "prompt":  "Quali criteri clinici (calo ponderale \u003e 10%, tempo di assunzione del pasto \u003e 45 minuti con esaurimento, polmoniti ricorrenti) indicano il posizionamento temporaneo di un SNG o PEG?"
                                                       }
                                                   ],
                                     "rubric":  {
                                                    "q1_groups":  [
                                                                      {
                                                                          "label":  "Polimiosite (infiltrato endomisiale CD8+, CK elevati, deficit costante)",
                                                                          "terms":  [
                                                                                        "polimiosite",
                                                                                        "cd8+",
                                                                                        "ck",
                                                                                        "creatinchinasi",
                                                                                        "endomisiale"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Miastenia Gravis (giunzione neuromuscolare, fluttuazione serotina, anti-AChR/MuSK)",
                                                                          "terms":  [
                                                                                        "miastenia gravis",
                                                                                        "giunzione",
                                                                                        "anti-achr",
                                                                                        "musk",
                                                                                        "fluttuazione serotina",
                                                                                        "fatica"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "OPMD (Distrofia oculofaringea, mutazione gene PABPN1, ptosi e disfagia)",
                                                                          "terms":  [
                                                                                        "opmd",
                                                                                        "oculofaringea",
                                                                                        "pabpn1",
                                                                                        "ptosi",
                                                                                        "ereditaria"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q2_groups":  [
                                                                      {
                                                                          "label":  "Overflow post-deglutitorio dai seni piriformi a corde aperte",
                                                                          "terms":  [
                                                                                        "overflow",
                                                                                        "stravaso",
                                                                                        "post-deglutitorio",
                                                                                        "corde aperte",
                                                                                        "ripresa respiratoria"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Gradazione PAS 4-5 (materiale oltre le corde vocali)",
                                                                          "terms":  [
                                                                                        "pas 4",
                                                                                        "pas 5",
                                                                                        "aspirazione",
                                                                                        "trachea",
                                                                                        "sottoglottica"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q3_groups":  [
                                                                      {
                                                                          "label":  "Sinergia reumatologica e timing IVIG / cortisonici ad alto dosaggio",
                                                                          "terms":  [
                                                                                        "ivig",
                                                                                        "immunoglobuline",
                                                                                        "cortisone",
                                                                                        "prednisone",
                                                                                        "reumatologo",
                                                                                        "timing"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Rivalutazione logopedica al picco di efficacia terapeutica immunologica",
                                                                          "terms":  [
                                                                                        "risposta clinica",
                                                                                        "follow-up",
                                                                                        "normalizzazione ck"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q4_groups":  [
                                                                      {
                                                                          "label":  "Manovra sopraglottica dolce per chiusura precoce corde vocali",
                                                                          "terms":  [
                                                                                        "sopraglottica dolce",
                                                                                        "apnea volontaria",
                                                                                        "protezione vie aeree",
                                                                                        "tosse dolce"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Esercizi a bassissimo impatto senza affaticamento muscolare",
                                                                          "terms":  [
                                                                                        "basso impatto",
                                                                                        "sub-massimale",
                                                                                        "mobilizzazione",
                                                                                        "senza fatica"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q5_groups":  [
                                                                      {
                                                                          "label":  "Criteri nutrizione enterale (calo ponderale \u003e 10%, durata pasti \u003e 45 min)",
                                                                          "terms":  [
                                                                                        "calo ponderale",
                                                                                        "10%",
                                                                                        "durata pasto",
                                                                                        "45 minuti",
                                                                                        "esaurimento"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "SNG o PEG a supporto temporaneo per preservare lo stato nutrizionale",
                                                                          "terms":  [
                                                                                        "sng",
                                                                                        "peg",
                                                                                        "nutrizione enterale",
                                                                                        "fase attiva"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "trapExplanation":  "Caso di pertinenza logopedica specialistica in stretta co-gestione con reumatologia e nutrizione clinica.",
                                                    "tutorSolution":  {
                                                                          "q1":  "La **Polimiosite** è una miopatia infiammatoria autoimmune con necrosi delle fibre mediata da linfociti T CD8+ ed elevati valori di CK. Si differenzia dalla **Miastenia Gravis**, che è un disordine della giunzione neuromuscolare caratterizzato da marcata esauribilità fluttuante serotina e anticorpi anti-AChR o anti-MuSK; e dalla **Distrofia Oculofaringea (OPMD)**, patologia genetica autosomica dominante (mutazione gene PABPN1) a esordio tardivo con ptosi palpebrale bilaterale progressiva e disfagia selettiva per ipertono cricofaringeo.",
                                                                          "q2":  "L\u0027aspirazione da **overflow post-deglutitorio** avviene quando l\u0027onda faringea ipovalida abbandona una colonna di residui densi nei seni piriformi. Al termine dell\u0027atto deglutitorio le corde vocali si abducono per ripristinare la ventilazione: l\u0027aria inspirata trascina per caduta e risucchio i residui accumulati direttamente nel lume tracheale (**PAS 4-5**), spesso in assenza di tosse efficace per concomitante ipostenia dei muscoli espiratori addominali.",
                                                                          "q3":  "Il logopedista pianifica le valutazioni strumentali a stretto contatto con il reumatologo: dopo l\u0027inizio dei **boli di corticosteroidi** o delle **IVIG (Immunoglobuline Endovena 2 g/kg)**, si attende la riduzione della flogosi sistemica (calo di CK e PCR, circa 10-15 giorni) per verificare il recupero della forza dei costrittori e ricalibrare la dieta.",
                                                                          "q4":  "Il protocollo EBM submassimale esclude carichi di resistenza e privilegia: 1) **Manovra sopraglottica dolce** (inspirare, trattenere il fiato delicatamente, deglutire e compiere un colpo d\u0027aria dolce prima di inspirare); 2) Esercizi di allungamento e respirazione costo-diaframmatica; 3) Igiene posturale con capo leggermente flesso per proteggere le vie aeree senza richiedere sforzo muscolare.",
                                                                          "q5":  "La nutrizione artificiale enterale (**SNG a piccolo calibro o PEG**) è indicata quando: vi è calo ponderale superiore al 10% del peso corporeo, la durata del pasto supera i 45 minuti con esaurimento fisico della paziente, l\u0027apporto calorico scende sotto il 60% dei fabbisogni stimati, oppure in presenza di infezioni polmonari ab ingestis documentate radiologicamente."
                                                                      }
                                                }
                                 }
                },
    "DIAG-03":  {
                    "base":  {
                                 "difficulty":  "Base",
                                 "count":  3,
                                 "title":  "Livello Base — 3 Domande (Semplici)",
                                 "questions":  [
                                                   {
                                                       "num":  1,
                                                       "badge":  "Domanda 1 • Inquadramento Clinico e Paradosso Voce-Respiro",
                                                       "prompt":  "Perché dopo un intervento chirurgico al collo la paziente fa un rumore stridulo fortissimo quando respira e soffoca, mentre la sua voce è quasi del tutto normale? Cosa è successo alle corde vocali?"
                                                   },
                                                   {
                                                       "num":  2,
                                                       "badge":  "Domanda 2 • Lettura Immediata del Referto (Laringoscopia d\u0027Emergenza)",
                                                       "prompt":  "Cosa mostra la laringoscopia quando descrive entrambe le corde vocali bloccate al centro con uno spazio respiratorio inferiore a 2 millimetri?"
                                                   },
                                                   {
                                                       "num":  3,
                                                       "badge":  "Domanda 3 • Triage d\u0027Emergenza Assoluta",
                                                       "prompt":  "Davanti a questa paziente con grave fame d\u0027aria e stridore, cosa devi fare immediatamente? Perché qualsiasi esercizio vocale è severamente vietato e pericoloso per la vita?"
                                                   }
                                               ],
                                 "rubric":  {
                                                "q1_groups":  [
                                                                  {
                                                                      "label":  "Paralisi bilaterale delle corde vocali in adduzione (mediana/paramediana)",
                                                                      "terms":  [
                                                                                    "bilaterale",
                                                                                    "adduzione",
                                                                                    "bloccate al centro",
                                                                                    "paramediana",
                                                                                    "paradosso voce-respiro"
                                                                                ]
                                                                  },
                                                                  {
                                                                      "label":  "Lesione bilaterale dei nervi ricorrenti (laringei inferiori)",
                                                                      "terms":  [
                                                                                    "ricorrenti",
                                                                                    "entrambi i nervi",
                                                                                    "chirurgia cervicale",
                                                                                    "tiroide"
                                                                                ]
                                                                  }
                                                              ],
                                                "q2_groups":  [
                                                                  {
                                                                      "label":  "Rima glottica serrata respiratoria \u003c 2 mm (stenosi critica)",
                                                                      "terms":  [
                                                                                    "\u003c 2 mm",
                                                                                    "spazio respiratorio",
                                                                                    "rima respiratoria",
                                                                                    "2 millimetri",
                                                                                    "stenosi glottica"
                                                                                ]
                                                                  },
                                                                  {
                                                                      "label":  "Rischio imminente di asfissia e arresto respiratorio",
                                                                      "terms":  [
                                                                                    "asfissia",
                                                                                    "soffocamento",
                                                                                    "arresto respiratorio",
                                                                                    "urgenza vitale"
                                                                                ]
                                                                  }
                                                              ],
                                                "q3_groups":  [
                                                                  {
                                                                      "label":  "Emergenza medica da codice rosso / non pertinenza logopedica",
                                                                      "terms":  [
                                                                                    "codice rosso",
                                                                                    "rianimazione",
                                                                                    "pronto soccorso",
                                                                                    "emergenza vitale",
                                                                                    "trabocchetto",
                                                                                    "non logopedia"
                                                                                ]
                                                                  },
                                                                  {
                                                                      "label":  "Divieto assoluto di esercizi vocali (rischio spasmo e morte)",
                                                                      "terms":  [
                                                                                    "vietato",
                                                                                    "pericoloso per la vita",
                                                                                    "arresto",
                                                                                    "esercizi vietati"
                                                                                ]
                                                                  }
                                                              ],
                                                "trapExplanation":  "Esclusiva Pertinenza Medica / Chirurgica: paralisi ricorrenziale bilaterale in adduzione con spazio respiratorio critico (\u003c 2 mm), richiede tracheotomia o chirurgia ORL d\u0027urgenza.",
                                                "tutorSolution":  {
                                                                      "q1":  "La paziente presenta il **paradosso voce-respiro** causato dalla **lesione bilaterale dei nervi ricorrenti**: entrambe le corde vocali sono paralizzate e bloccate sulla linea mediana (*in adduzione*). Poiché le corde sono vicine tra loro, la voce è conservata; tuttavia il canale per il passaggio dell\u0027aria respiratoria è quasi del tutto cancellato, provocando grave dispnea e stridore inspiratorio.",
                                                                      "q2":  "La laringoscopia documenta una stenosi glottica acuta con **spazio respiratorio inferiore a 2 mm** (lo spazio normale supera gli 8-10 mm). Il flusso d\u0027aria è gravemente ostruito a livello laringeo e la paziente si trova in imminente pericolo di asfissia acuta.",
                                                                      "q3":  "Questo quadro è di **Esclusiva Pertinenza Medica / Chirurgica**: qualsiasi esercizio logopedico è severamente vietato e costituirebbe un atto fatale, perché lo sforzo fonatorio aumenterebbe il consumo di ossigeno e potrebbe scatenare un laringospasmo letale. Bisogna **allertare immediatamente la Rianimazione / ORL d\u0027urgenza** per mettere in sicurezza la via aerea (intubazione protetta o tracheotomia)."
                                                                  }
                                            }
                             },
                    "intermedio":  {
                                       "difficulty":  "Intermedio",
                                       "count":  4,
                                       "title":  "Livello Intermedio — 4 Domande (Medie)",
                                       "questions":  [
                                                         {
                                                             "num":  1,
                                                             "badge":  "Domanda 1 • Neuroanatomia della Paralisi Bilaterale in Adduzione",
                                                             "prompt":  "Quale nervo cranico e quali rami bilaterali sono stati lesi durante la chirurgia cervicale e perché la corda vocale non riesce ad aprirsi in abduzione durante l\u0027inspirazione?"
                                                         },
                                                         {
                                                             "num":  2,
                                                             "badge":  "Domanda 2 • Semeiotica Endoscopica ed Effetto Bernoulli/Venturi",
                                                             "prompt":  "Interpreta il reperto laringoscopico e spiega perché il tentativo disperato della paziente di inspirare con più forza peggiora paradossalmente l\u0027ostruzione (Effetto Bernoulli)?"
                                                         },
                                                         {
                                                             "num":  3,
                                                             "badge":  "Domanda 3 • Triage d\u0027Emergenza e Riconoscimento della Pertinenza Medica",
                                                             "prompt":  "Spiega formalmente perché qualsiasi tentativo di applicare tecniche vocali di adduzione o spinta costituirebbe una condotta di imperizia gravissima con conseguenze letali immediate."
                                                         },
                                                         {
                                                             "num":  4,
                                                             "badge":  "Domanda 4 • Interventi Medici e Chirurgici ORL Prioritari per la Via Aerea",
                                                             "prompt":  "Quali provvedimenti specialistici ospedalieri (tracheotomia d\u0027urgenza, intubazione con tubo sottile, ossigenoterapia con eliox/cortisonici ev) devono essere eseguiti immediatamente?"
                                                         }
                                                     ],
                                       "rubric":  {
                                                      "q1_groups":  [
                                                                        {
                                                                            "label":  "Lesione bilaterale del nervo laringeo ricorrente (inferiore, X n.c.)",
                                                                            "terms":  [
                                                                                          "ricorrente bilaterale",
                                                                                          "laringeo inferiore",
                                                                                          "entrambi i lati",
                                                                                          "x n.c.",
                                                                                          "vago"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Denervazione del muscolo cricoaritenoideo posteriore (CAP / abduttore)",
                                                                            "terms":  [
                                                                                          "cap",
                                                                                          "cricoaritenoideo posteriore",
                                                                                          "posticus",
                                                                                          "unico abduttore",
                                                                                          "mancata apertura"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "q2_groups":  [
                                                                        {
                                                                            "label":  "Effetto Bernoulli / Venturi durante inspirazione forzata",
                                                                            "terms":  [
                                                                                          "bernoulli",
                                                                                          "venturi",
                                                                                          "pressione negativa",
                                                                                          "risucchio",
                                                                                          "collasso mediale"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Inspirazione forzata peggiora la stenosi glottica",
                                                                            "terms":  [
                                                                                          "peggiora stenosi",
                                                                                          "risucchiate al centro",
                                                                                          "stridore inspiratorio"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "q3_groups":  [
                                                                        {
                                                                            "label":  "Imperizia e responsabilità per arresto cardiorespiratorio",
                                                                            "terms":  [
                                                                                          "imperizia",
                                                                                          "arresto respiratorio",
                                                                                          "letale",
                                                                                          "asfissia",
                                                                                          "trabocchetto",
                                                                                          "colpa grave"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Controindicazione assoluta a manovre di adduzione / fonazione",
                                                                            "terms":  [
                                                                                          "controindicazione assoluta",
                                                                                          "vietata adduzione",
                                                                                          "non far parlare"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "q4_groups":  [
                                                                        {
                                                                            "label":  "Tracheotomia d\u0027emergenza o intubazione orotracheale a fibre ottiche",
                                                                            "terms":  [
                                                                                          "tracheotomia",
                                                                                          "intubazione",
                                                                                          "tubo sottile",
                                                                                          "fibroscopio",
                                                                                          "rianimazione"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Terapia medica ponte (cortisonici ev, ossigeno umidificato, eliox)",
                                                                            "terms":  [
                                                                                          "cortisonici ev",
                                                                                          "eliox",
                                                                                          "ossigeno",
                                                                                          "sedazione protetta"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "trapExplanation":  "Esclusiva Pertinenza Medica / Chirurgica.",
                                                      "tutorSolution":  {
                                                                            "q1":  "La chirurgia cervicale ha leso bilateralmente i **nervi laringei ricorrenti (inferiori, X n.c.)**. L\u0027unico muscolo deputato ad allontanare le corde vocali dalla linea mediana (abduzione inspiratoria) è il **muscolo cricoaritenoideo posteriore (CAP o \u0027posticus\u0027)**: la denervazione bilaterale del CAP impedisce l\u0027apertura laringea durante la respirazione, mentre il tono residuo dei cricotiroidei (innervati dal laringeo superiore intatto) fissa le corde in adduzione paramediana.",
                                                                            "q2":  "All\u0027ispezione, quando la paziente si sforza di inspirare aumentando la velocità dell\u0027aria, la pressione intraluminale nella rima glottica stenotica cade repentinamente per l\u0027**Effetto Bernoulli (Venturi)**: questa pressione negativa subglottica \u0027risucchia\u0027 medialmente le corde vocali flaccide, serrando completamente la via aerea e scatenando il tipico stridore e la fame d\u0027aria acuta.",
                                                                            "q3":  "Qualsiasi esercizio logopedico fonatorio richiederebbe adduzione e sforzo respiratorio, accentuando il collasso Bernoulli ed esaurendo le ultime riserve di ossigeno della paziente. Ciò condurrebbe all\u0027**arresto cardio-respiratorio da asfissia acuta entro pochi minuti**: una negligenza fatale in un contesto di emergenza medica pura.",
                                                                            "q4":  "La paziente deve essere immediatamente trasferita in sala operatoria per **tracheotomia d\u0027urgenza** in anestesia locale o **intubazione endotracheale ecoguidata/a fibre ottiche con tubo di piccolo calibro**. Nelle fasi di transizione si somministrano cortisonici ad alte dosi endovena (per ridurre l\u0027edema post-operatorio) e ossigeno terapia."
                                                                        }
                                                  }
                                   },
                    "avanzato":  {
                                     "difficulty":  "Avanzato",
                                     "count":  5,
                                     "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                     "questions":  [
                                                       {
                                                           "num":  1,
                                                           "badge":  "Domanda 1 • Meccanica Respiratoria Laringea e Sindrome di Gerhardt",
                                                           "prompt":  "Descrivi la fisiopatologia della Sindrome di Gerhardt (paralisi bilaterale degli abduttori laringei) e la legge di Semon-Rosenbach sull\u0027ordine di compromissione delle fibre nervose."
                                                       },
                                                       {
                                                           "num":  2,
                                                           "badge":  "Domanda 2 • Diagnosi Differenziale delle Ostruzioni Glottiche Acute Post-Chirurgiche",
                                                           "prompt":  "Differenzia la paralisi ricorrenziale bilaterale da altre emergenze post-operatorie cervicali: ematoma compressivo sottofasciale, edema laringeo massivo post-estubazione e laringospasmo da ipocalcemia acuta."
                                                       },
                                                       {
                                                           "num":  3,
                                                           "badge":  "Domanda 3 • Triage Deontologico, Gestione Codice Rosso e Verbale Clinico",
                                                           "prompt":  "Redigi il verbale di gestione immediata del Codice Rosso intraospedaliero con attivazione del trauma/airway team, delineando la responsabilità del non-intervento logopedico."
                                                       },
                                                       {
                                                           "num":  4,
                                                           "badge":  "Domanda 4 • Opzioni Chirurgiche ORL di Ampliamento Glottico",
                                                           "prompt":  "Descrivi gli interventi chirurgici per ripristinare il canale respiratorio: cordotomia trasversa posteriore laser CO2 (Dennis-Kashama), aritenoidectomia parziale e lateralizzazione cordale."
                                                       },
                                                       {
                                                           "num":  5,
                                                           "badge":  "Domanda 5 • Il \u0027Compromesso Voce-Respiro\u0027 e la Riabilitazione Logopedica Differita",
                                                           "prompt":  "Spiega il dilemma del \u0027compromesso voce-respiro\u0027 dopo chirurgia allargante glottica (ampliamento del respiro a scapito della tenuta fonica e deglutitoria) e come si struttura il percorso logopedico post-tracheotomia/post-chirurgico."
                                                       }
                                                   ],
                                     "rubric":  {
                                                    "q1_groups":  [
                                                                      {
                                                                          "label":  "Sindrome di Gerhardt (paralisi bilaterale abduttori / posticus)",
                                                                          "terms":  [
                                                                                        "gerhardt",
                                                                                        "abduttori",
                                                                                        "posticus",
                                                                                        "cricoaritenoideo posteriore",
                                                                                        "bilaterale"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Legge di Semon-Rosenbach (maggiore vulnerabilità fibre abducenti)",
                                                                          "terms":  [
                                                                                        "semon",
                                                                                        "rosenbach",
                                                                                        "vulnerabilità abducenti",
                                                                                        "prima gli abduttori"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q2_groups":  [
                                                                      {
                                                                          "label":  "Ematoma compressivo (tumefazione cervicale tesa a rapido accrescimento)",
                                                                          "terms":  [
                                                                                        "ematoma cervicale",
                                                                                        "tumefazione collo",
                                                                                        "riapertura ferita",
                                                                                        "emorragia"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Edema post-estubazione vs laringospasmo da ipocalcemia (segno di Chvostek/Trousseau)",
                                                                          "terms":  [
                                                                                        "edema estubazione",
                                                                                        "ipocalcemia",
                                                                                        "chvostek",
                                                                                        "trousseau",
                                                                                        "paratiroidi"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q3_groups":  [
                                                                      {
                                                                          "label":  "Verbale Codice Rosso per stenosi glottica critica",
                                                                          "terms":  [
                                                                                        "codice rosso",
                                                                                        "verbale",
                                                                                        "rianimazione",
                                                                                        "airway team",
                                                                                        "trabocchetto"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Dovere di astensione e priorità pervietà via aerea (ABC)",
                                                                          "terms":  [
                                                                                        "abc",
                                                                                        "astensione logopedica",
                                                                                        "pervietà vie aeree",
                                                                                        "urgenza vitale"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q4_groups":  [
                                                                      {
                                                                          "label":  "Cordotomia trasversa posteriore laser CO2 secondo Dennis-Kashama",
                                                                          "terms":  [
                                                                                        "cordotomia",
                                                                                        "dennis-kashama",
                                                                                        "posteriore",
                                                                                        "laser co2",
                                                                                        "apertura rima"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Aritenoidectomia subtotale / lateralizzazione secondo Ejnell",
                                                                          "terms":  [
                                                                                        "aritenoidectomia",
                                                                                        "ejnell",
                                                                                        "lateralizzazione",
                                                                                        "chirurgia allargante"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q5_groups":  [
                                                                      {
                                                                          "label":  "Compromesso voce-respiro (allargamento rima peggiora voce e deglutizione)",
                                                                          "terms":  [
                                                                                        "compromesso voce-respiro",
                                                                                        "voce soffiata",
                                                                                        "aspirazione liquidi",
                                                                                        "fuga d\u0027aria"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Riabilitazione logopedica differita (protezione vie aeree e gestione cannula)",
                                                                          "terms":  [
                                                                                        "post-chirurgica",
                                                                                        "deglutizione liquidi",
                                                                                        "cannula tracheostomica",
                                                                                        "svezzamento cannula"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "trapExplanation":  "Esclusiva Pertinenza Medica / Chirurgica: priorità assoluta di de-ostruzione chirurgica della via aerea.",
                                                    "tutorSolution":  {
                                                                          "q1":  "La **Sindrome di Gerhardt** è la paralisi bilaterale del muscolo cricoaritenoideo posteriore (CAP) da lesione dei nervi ricorrenti. Secondo la classica **legge di Semon-Rosenbach**, le fibre abducenti laringee del ricorrente sono filogeneticamente più recenti e vulnerabili al trauma chirurgico o all\u0027ischemia rispetto a quelle adduttrici, portando la laringe a collassare in adduzione serrata.",
                                                                          "q2":  "La diagnosi differenziale post-chirurgica include: 1) **Ematoma cervicale soffocante**, che si manifesta con tumefazione tesa del collo a rapida espansione e deviazione tracheale (richiede l\u0027apertura immediata dei punti della ferita al letto del paziente); 2) **Edema mucoso post-estubazione**, reversibile con cortisonici ed aerosol di adrenalina; 3) **Laringospasmo da ipocalcemia acuta** per asportazione/ischemia accidentale delle ghiandole paratiroidi (segni di Chvostek e Trousseau positivi con tetania muscolare).",
                                                                          "q3":  "Verbale di Triage: \u0027Attivazione immediata Codice Rosso / Airway Team anestesiologico e reperibilità ORL per paziente con stridore inspiratorio severo da stenosi laringea acuta critica (rima glottica \u003c 2 mm) secondaria a sospetta lesione ricorrenziale bilaterale post-chirurgica. Saturazione in calo a 88%, tirage giugulare ed esaurimento ventilatorio. Astensione assoluta da qualsiasi test o valutazione logopedica: priorità esclusiva alla pervietà della via aerea tramite intubazione con fibrobroncoscopio o tracheotomia\u0027.",
                                                                          "q4":  "Per svezzare la paziente dalla cannula tracheotomica si ricorre alla chirurgia endoscopica allargante: la tecnica d\u0027elezione è la **cordotomia trasversa posteriore laser CO2 secondo Dennis-Kashama**, che seziona l\u0027apofisi vocale e le fibre posteriori della corda vocale creando uno spazio respiratorio triangolare posteriore; in alternativa si esegue l\u0027**aritenoidectomia subtotale** o la **lateralizzazione cordale endoscopica secondo Ejnell**.",
                                                                          "q5":  "Tutte le procedure allarganti creano l\u0027inevitabile **\u0027compromesso voce-respiro\u0027**: più si allarga la rima glottica per respirare senza cannula, più la voce diverrà soffiata ed astenica e maggiore sarà il rischio di penetrazione o aspirazione ai liquidi sottili. Il logopedista interverrà solo dopo la stabilizzazione chirurgica per: rieducare la chiusura sovraglottica durante i pasti (chin-tuck, addensanti), svezzare dalla cannula tracheostomica e valorizzare la voce residua con tecniche di risonanza facciale."
                                                                      }
                                                }
                                 }
                },
    "DEG-04":  {
                   "base":  {
                                "difficulty":  "Base",
                                "count":  3,
                                "title":  "Livello Base — 3 Domande (Semplici)",
                                "questions":  [
                                                  {
                                                      "num":  1,
                                                      "badge":  "Domanda 1 • Inquadramento Clinico Pediatrico e Sintomo",
                                                      "prompt":  "Perché un bambino di 4 anni con ritardo psicomotorio mastica poco, tiene a lungo il cibo in bocca e fa colpi di tosse quando mangia cibi a pezzetti o beve l\u0027acqua?"
                                                  },
                                                  {
                                                      "num":  2,
                                                      "badge":  "Domanda 2 • Lettura Immediata del Referto (VFS e FEES Pediatrica)",
                                                      "prompt":  "Cosa mostrano la videofluoroscopia pediatrica e la FEES riguardo al ritardo di apertura dello sfintere dell\u0027esofago e ai residui nei seni piriformi?"
                                                  },
                                                  {
                                                      "num":  3,
                                                      "badge":  "Domanda 3 • Triage e Modifiche Pratiche al Piatto e alla Sedia",
                                                      "prompt":  "Quali modifiche di consistenza del pasto (creme omogenee IDDSI 4) e quale postura della sedia/seggiolone imposti a casa e alla scuola materna per la sicurezza del bambino?"
                                                  }
                                              ],
                                "rubric":  {
                                               "q1_groups":  [
                                                                 {
                                                                     "label":  "Incoordinazione oromotoria e ritardo maturativo pattern masticatorio",
                                                                     "terms":  [
                                                                                   "incoordinazione",
                                                                                   "pediatrico",
                                                                                   "masticazione",
                                                                                   "pattern",
                                                                                   "ritardo",
                                                                                   "pezzetti"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Rischio di penetrazione/aspirazione laringea",
                                                                     "terms":  [
                                                                                   "tosse",
                                                                                   "aspirazione",
                                                                                   "laringe",
                                                                                   "vie aeree",
                                                                                   "liquidi"
                                                                               ]
                                                                 }
                                                             ],
                                               "q2_groups":  [
                                                                 {
                                                                     "label":  "Ritardo apertura UES e ristagno piriforme alla VFS/FEES",
                                                                     "terms":  [
                                                                                   "ues",
                                                                                   "apertura ritardata",
                                                                                   "seni piriformi",
                                                                                   "ristagno",
                                                                                   "residui",
                                                                                   "vfs"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Penetrazione laringea ai liquidi liberi",
                                                                     "terms":  [
                                                                                   "penetrazione",
                                                                                   "liquidi sottili",
                                                                                   "pas",
                                                                                   "aspirazione"
                                                                               ]
                                                                 }
                                                             ],
                                               "q3_groups":  [
                                                                 {
                                                                     "label":  "Consistenza cremosa omogenea (IDDSI 4 purea) senza doppie consistenze",
                                                                     "terms":  [
                                                                                   "iddsi 4",
                                                                                   "purea",
                                                                                   "omogenea",
                                                                                   "frullato",
                                                                                   "crema",
                                                                                   "senza doppi"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Postura seduta a 90° con appoggio piedi e allineamento capo-tronco",
                                                                     "terms":  [
                                                                                   "postura 90",
                                                                                   "seggiolone",
                                                                                   "appoggio piedi",
                                                                                   "capo allineato",
                                                                                   "mento"
                                                                               ]
                                                                 }
                                                             ],
                                               "trapExplanation":  "Caso di pertinenza riabilitativa logopedica pediatrica diretta in collaborazione con il pediatra.",
                                               "tutorSolution":  {
                                                                     "q1":  "Il bambino presenta una **disfagia pediatrica da ritardo di maturazione delle competenze oromotorie**: la motilità linguale è ancora immatura (pattern infantile antero-posteriore senza lateralizzazione), impedendo la triturazione efficace dei pezzetti solidi; inoltre la coordinazione tra riflesso faringeo e respiro è deficitaria, causando tosse sui liquidi veloci.",
                                                                     "q2":  "La VFS e la FEES documentano un **ritardo di rilascio dello sfintere esofageo superiore (UES)** con ristagno abbondante nei seni piriformi e saltuaria penetrazione laringea nel vestibolo durante l\u0027assunzione di liquidi sottili (IDDSI 0). I semisolidi cremosi passano invece con maggiore efficacia.",
                                                                     "q3":  "Si imposta una **dieta a consistenza omogenea tipo purea (IDDSI 4)**, eliminando paste asciutte e alimenti a doppia consistenza (es. minestrina). La postura al pasto deve essere corretta su **seggiolone posturale a 90°** con capo in asse leggermente flesso, bacino contenuto e piedi saldamente appoggiati su pedana per stabilizzare il tronco."
                                                                 }
                                           }
                            },
                   "intermedio":  {
                                      "difficulty":  "Intermedio",
                                      "count":  4,
                                      "title":  "Livello Intermedio — 4 Domande (Medie)",
                                      "questions":  [
                                                        {
                                                            "num":  1,
                                                            "badge":  "Domanda 1 • Fisiopatologia dello Sviluppo Oromotorio Pediatrico",
                                                            "prompt":  "Descrivi il passaggio dal pattern di suzione infantile (suckling con movimenti linguali antero-posteriori) al pattern masticatorio maturo con lateralizzazione linguale e dissociazione mandibolare."
                                                        },
                                                        {
                                                            "num":  2,
                                                            "badge":  "Domanda 2 • Semeiotica Strumentale Pediatrica a Basse Dosi (ALARA)",
                                                            "prompt":  "Come si conciliano i criteri di radioprotezione ALARA nella VFS pediatrica (tempi ridotti, collimazione stretta) con la corretta quantificazione della coordinazione cricofaringea?"
                                                        },
                                                        {
                                                            "num":  3,
                                                            "badge":  "Domanda 3 • Counseling Genitoriale e Gestione alla Scuola Materna",
                                                            "prompt":  "Struttura le regole comportamentali per i genitori e gli insegnanti della scuola dell\u0027infanzia: ritmo di somministrazione, scelta del cucchiaio piatto, tempi massimi del pasto e gestione delle distrazioni."
                                                        },
                                                        {
                                                            "num":  4,
                                                            "badge":  "Domanda 4 • Piano di Stimolazione Sensori-Motoria Orofacciale",
                                                            "prompt":  "Proponi giochi ed esercizi di stimolazione orofacciale (stimolazioni pressorie con Z-Vibe o spazzolino morbido, stimolazioni gustative aspre/fredde, giochi di masticazione su tubi in silicone) per promuovere la lateralizzazione della lingua."
                                                        }
                                                    ],
                                      "rubric":  {
                                                     "q1_groups":  [
                                                                       {
                                                                           "label":  "Evoluzione da suckling antero-posteriore a masticazione rotatoria",
                                                                           "terms":  [
                                                                                         "suckling",
                                                                                         "antero-posteriore",
                                                                                         "masticazione rotatoria",
                                                                                         "lateralizzazione linguale",
                                                                                         "dissociazione"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Maturazione della stabilità mandibolare e controllo del bolo",
                                                                           "terms":  [
                                                                                         "mandibolare",
                                                                                         "controllo del bolo",
                                                                                         "maturazione",
                                                                                         "4 anni"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q2_groups":  [
                                                                       {
                                                                           "label":  "Principio ALARA (As Low As Reasonably Achievable) in VFS pediatrica",
                                                                           "terms":  [
                                                                                         "alara",
                                                                                         "radioprotezione",
                                                                                         "basse dosi",
                                                                                         "tempo \u003c 60-90 s",
                                                                                         "collimazione"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Valutazione dinamica apertura UES e coordinazione",
                                                                           "terms":  [
                                                                                         "apertura ues",
                                                                                         "ritardo",
                                                                                         "coordinazione cricofaringea",
                                                                                         "fluoroscopia pulsata"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q3_groups":  [
                                                                       {
                                                                           "label":  "Cucchiaio piatto senza raschiare sui denti superiori",
                                                                           "terms":  [
                                                                                         "cucchiaio piatto",
                                                                                         "non raschiare",
                                                                                         "appoggio linguale",
                                                                                         "labbro superiore attivo"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Ambiente tranquillo, tempi pasto \u003c 30 minuti e ritmo regolare",
                                                                           "terms":  [
                                                                                         "30 minuti",
                                                                                         "tranquillo",
                                                                                         "senza distrazioni",
                                                                                         "pacing",
                                                                                         "ritmo lento"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q4_groups":  [
                                                                       {
                                                                           "label":  "Stimolazione con Z-Vibe / spazzolino sensoriale su bordi linguali",
                                                                           "terms":  [
                                                                                         "z-vibe",
                                                                                         "spazzolino",
                                                                                         "vibrazione",
                                                                                         "bordi linguali",
                                                                                         "recettori orali"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Tubi di masticazione in silicone (Chewy Tubes) per pattern rotatorio",
                                                                           "terms":  [
                                                                                         "chewy tubes",
                                                                                         "tubi silicone",
                                                                                         "masticazione laterale",
                                                                                         "sapori marcati",
                                                                                         "stimolazione sensoriale"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "trapExplanation":  "Caso di pertinenza logopedica riabilitativa pediatrica.",
                                                     "tutorSolution":  {
                                                                           "q1":  "Nel lattante la deglutizione è dominata dal **suckling** (movimento linguale su-giù e avanti-indietro in asse sagittale). Verso i 12-24 mesi compare la **masticazione matura**, caratterizzata da movimenti diagonali e rotatori della mandibola e dalla **lateralizzazione della lingua**, che trasporta il cibo tra le arcate dentarie. Il ritardo neuroevolutivo blocca il bambino su pattern primitivi, rendendo impossibile gestire i pezzetti solidi.",
                                                                           "q2":  "La VFS pediatrica deve rispettare il principio **ALARA (As Low As Reasonably Achievable)**: esposizione limitata a \u003c 60-90 secondi totali, fluoroscopia pulsata a 15 frame/s e fascio strettamente collimato sul distretto orofaringeo. Questo tempo è sufficiente per verificare la latenza di rilasciamento dell\u0027UES e l\u0027eventuale penetrazione tracheale senza sovraccaricare il piccolo paziente di radiazioni ionizzanti.",
                                                                           "q3":  "Si forniscono precise indicazioni a genitori ed educatrici: 1) Usare un **cucchiaio anatomico piatto** da posizionare sul terzo medio della lingua con leggera pressione verso il basso, aspettando che sia il labbro superiore del bambino a scendere per raccogliere il cibo (senza raschiare il cucchiaio contro gli incisivi superiori); 2) Durata del pasto limitata a **25-30 minuti** per evitare l\u0027esaurimento muscolare; 3) Ambiente silenzioso privo di schermi o stimoli iperattivanti.",
                                                                           "q4":  "Il piano logopedico prevede la stimolazione sensori-motoria con **Z-Vibe o spazzolini morbidi** sui bordi laterali della lingua e sui fornici gengivali per reclutare i recettori propriocettivi; stimoli termici freddi o gusti marcati (succo di mela o limone diluito) per stimolare la salivazione e l\u0027innesco; e uso di **Chewy Tubes (tubicini in silicone)** posti tra i molari per indurre il morso laterale e la dissociazione mandibolo-linguale."
                                                                       }
                                                 }
                                  },
                   "avanzato":  {
                                    "difficulty":  "Avanzato",
                                    "count":  5,
                                    "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                    "questions":  [
                                                      {
                                                          "num":  1,
                                                          "badge":  "Domanda 1 • Neurobiologia dello Sviluppo e Connessioni Tronco-Corticali",
                                                          "prompt":  "Analizza l\u0027interazione tra la mielinizzazione dei tratti cortico-bulbari e i circuiti del CPG deglutitorio del tronco encefalico nei disordini neuroevolutivi della deglutizione pediatrica."
                                                      },
                                                      {
                                                          "num":  2,
                                                          "badge":  "Domanda 2 • Criteri Radioprotezionistici Avanzati e Scelta del Contrasto",
                                                          "prompt":  "Descrivi i criteri di radioprotezione specialistica in VFS pediatrica (Dose Area Product - DAP, schermature gonadiche/tiroidee) e la scelta tra solfato di bario vs contrasti idrosolubili non ionici iso-osmolari (Iodixanolo) in relazione al rischio di edema polmonare chimico."
                                                      },
                                                      {
                                                          "num":  3,
                                                          "badge":  "Domanda 3 • Triage Nutrizionale Pediatrico, Curve di Crescita ed Aspirazione Silente",
                                                          "prompt":  "Come monitori con il pediatra le curve auxologiche di crescita (percentili OMS di peso e altezza) e quali metodiche (pulsossimetria durante il pasto, broncoscopia) consentono di identificare le aspirazioni silenti nei bambini ipotonici?"
                                                      },
                                                      {
                                                          "num":  4,
                                                          "badge":  "Domanda 4 • Protocollo Riabilitativo Neuroevolutivo EBM Integrato",
                                                          "prompt":  "Delinea un programma logopedico basato sull\u0027approccio neuroevolutivo (es. Bobath / Castillo-Morales) che integri allineamento posturale, stimolazione della deglutizione e modulazione dell\u0027iper-riflessia faringea."
                                                      },
                                                      {
                                                          "num":  5,
                                                          "badge":  "Domanda 5 • Tappe di Transizione e Criteri di Svezzamento Alimentare",
                                                          "prompt":  "Quali tappe cliniche (masticazione laterale attiva, assenza di residui piriformi alla FEES, tempi pasto \u003c 30 minuti) autorizzano la transizione da consistenze frullate (IDDSI 4) a tritate morbide (IDDSI 5) e masticabili (IDDSI 6)?"
                                                      }
                                                  ],
                                    "rubric":  {
                                                   "q1_groups":  [
                                                                     {
                                                                         "label":  "Mielinizzazione cortico-bulbare e maturazione sinaptica CPG tronco",
                                                                         "terms":  [
                                                                                       "mielinizzazione",
                                                                                       "cortico-bulbare",
                                                                                       "cpg",
                                                                                       "tronco encefalico",
                                                                                       "connessioni",
                                                                                       "neurobiologia"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Controllo volontario corticale vs riflessi primitivi sottocorticali",
                                                                         "terms":  [
                                                                                       "volontario",
                                                                                       "sottocorticale",
                                                                                       "riflessi arcaici",
                                                                                       "ritardo neuroevolutivo"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q2_groups":  [
                                                                     {
                                                                         "label":  "DAP (Dose Area Product) e radioprotezione pediatrica",
                                                                         "terms":  [
                                                                                       "dap",
                                                                                       "radioprotezione",
                                                                                       "schermatura",
                                                                                       "tiroide",
                                                                                       "dosi minime"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Solfato di bario vs Iodixanolo iso-osmolare (rischio edema chimico se iperosmolare)",
                                                                         "terms":  [
                                                                                       "bario",
                                                                                       "iodixanolo",
                                                                                       "idrosolubile",
                                                                                       "iso-osmolare",
                                                                                       "edema polmonare",
                                                                                       "gastrografin controindicato"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q3_groups":  [
                                                                     {
                                                                         "label":  "Curve auxologiche percentili OMS (peso, statura, failure to thrive)",
                                                                         "terms":  [
                                                                                       "percentili",
                                                                                       "oms",
                                                                                       "peso",
                                                                                       "curva di crescita",
                                                                                       "failure to thrive"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Aspirazione silente (pulsossimetria continua, broncolavaggio, BAL)",
                                                                         "terms":  [
                                                                                       "aspirazione silente",
                                                                                       "pulsossimetria",
                                                                                       "desaturazione",
                                                                                       "bal",
                                                                                       "macrofagi carichi di lipidi"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q4_groups":  [
                                                                     {
                                                                         "label":  "Approccio neuroevolutivo (Bobath / Castillo-Morales)",
                                                                         "terms":  [
                                                                                       "bobath",
                                                                                       "castillo-morales",
                                                                                       "allineamento posturale",
                                                                                       "punti chiave",
                                                                                       "tono"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Desensibilizzazione e modulazione riflessi orali",
                                                                         "terms":  [
                                                                                       "desensibilizzazione",
                                                                                       "iper-riflessia",
                                                                                       "stimolazione sensoriale",
                                                                                       "riflesso del morso"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q5_groups":  [
                                                                     {
                                                                         "label":  "Transizione IDDSI 4 -\u003e IDDSI 5 (tritato) -\u003e IDDSI 6 (masticabile morbido)",
                                                                         "terms":  [
                                                                                       "iddsi 5",
                                                                                       "iddsi 6",
                                                                                       "tritato",
                                                                                       "masticabile morbido",
                                                                                       "transizione",
                                                                                       "svezzamento"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Criteri oggettivi (controllo linguale laterale, FEES PAS 1, tempo pasto normale)",
                                                                         "terms":  [
                                                                                       "fees pas 1",
                                                                                       "masticazione laterale",
                                                                                       "clearance piriformi",
                                                                                       "criteri svezzamento"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "trapExplanation":  "Caso di pertinenza logopedica specialistica pediatrica in équipe con neuropsichiatria infantile e pediatria.",
                                                   "tutorSolution":  {
                                                                         "q1":  "La deglutizione pediatrica matura evolve dall\u0027attivazione dei circuiti riflessi sottocorticali del **CPG bulbare** verso un controllo corticale e cortico-bulbare mediato dalla corteccia sensorimotoria e dall\u0027insula. Nel bambino con ritardo psicomotorio la ritardata **mielinizzazione delle fibre cortico-bulbari** ostacola l\u0027integrazione tra afferenze sensitive orali e comando motorio fine, causando mancata dissociazione linguo-mandibolare e discinesia cricofaringea.",
                                                                         "q2":  "La radioprotezione pediatrica monitora il **DAP (Dose Area Product)** mantenendolo a livelli minimi, con schermature piombate su tiroide e gonadi. Riguardo al contrasto: il solfato di bario a bassa concentrazione è ben tollerato; in caso di sospetta aspirazione massiva si evitano assolutamente i mezzi iodati iperosmolari come il Gastrografin (che richiamerebbero fluidi provocando **edema polmonare chimico acuto**), preferendo mezzi idrosolubili **iso-osmolari non ionici come l\u0027Iodixanolo**.",
                                                                         "q3":  "Il monitoraggio nutrizionale confronta l\u0027accrescimento sulle **curve percentili OMS**: una flessione di oltre 2 deviazioni standard o un calo sotto il 5° percentile (*Failure to Thrive*) impone l\u0027integrazione calorica enterale. Le **aspirazioni silenti** (presenti in fino al 70-80% dei bambini con paralisi cerebrale o ipotonia) vengono rilevate mediante monitoraggio pulsossimetrico continuo durante il pasto (desaturazioni \u003e 3-4%), tosse tardiva post-prandiale e ricerca dei macrofagi carichi di lipidi al broncolavaggio (BAL).",
                                                                         "q4":  "Il protocollo basato sul concetto **Castillo-Morales / Bobath** interviene regolando il tono posturale generale: corretta estensione del tronco, stabilizzazione del cingolo scapolare e flessione dolce del capo. Si applicano pressioni e vibrazioni sui punti motori facciali e buccali per inibire i riflessi arcaici persistenti (riflesso del morso tonico, protrusione linguale coatta) e facilitare il sigillo bilabiale attorno all\u0027utensile.",
                                                                         "q5":  "La progressione da consistenza cremosa IDDSI 4 a **tritata e umida (IDDSI 5)** e successivamente **masticabile morbida (IDDSI 6)** richiede: 1) Dimostrazione clinica di lateralizzazione della lingua verso i molari; 2) Assenza di penetrazione/aspirazione laringea e clearance valida dei seni piriformi al controllo FEES; 3) Conclusione del pasto entro 25-30 minuti con conservazione del percentile di crescita e assenza di episodi febbrili respiratori."
                                                                     }
                                               }
                                }
               },
    "AUD-04":  {
                   "base":  {
                                "difficulty":  "Base",
                                "count":  3,
                                "title":  "Livello Base — 3 Domande (Semplici)",
                                "questions":  [
                                                  {
                                                      "num":  1,
                                                      "badge":  "Domanda 1 • Inquadramento Clinico e Catene di Parole",
                                                      "prompt":  "Perché una bambina di 5 anni con catarro persistente nelle orecchie inizia a pronunciare male le paroline (confondendo suoni simili come /p/ e /b/, o /t/ e /d/) e sembra distratta? Quale tipo di sordità temporanea ha?"
                                                  },
                                                  {
                                                      "num":  2,
                                                      "badge":  "Domanda 2 • Lettura Immediata del Referto (Timpanogramma Tipo B)",
                                                      "prompt":  "Cosa mostra il timpanogramma completamente piatto (Tipo B) e una perdita di udito di circa 30 dB alla Play Audiometry infantile?"
                                                  },
                                                  {
                                                      "num":  3,
                                                      "badge":  "Domanda 3 • Triage e Piano Logopedico",
                                                      "prompt":  "Qual è il piano corretto: cura medica del catarro con l\u0027ORL/pediatra associata a igiene nasale e successivo training logopedico fonologico o protesi acustica definitiva?"
                                                  }
                                              ],
                                "rubric":  {
                                               "q1_groups":  [
                                                                 {
                                                                     "label":  "Ipoacusia trasmissiva da Otite Media Effusiva (OME / catarro endotimpanico)",
                                                                     "terms":  [
                                                                                   "ipoacusia trasmissiva",
                                                                                   "ome",
                                                                                   "otite media effusiva",
                                                                                   "catarro",
                                                                                   "colla",
                                                                                   "versamento"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Dislalia audiogena / difficoltà discriminazione tratti distintivi fonologici",
                                                                     "terms":  [
                                                                                   "dislalia",
                                                                                   "fonemi",
                                                                                   "confusione suoni",
                                                                                   "tratti distintivi",
                                                                                   "linguaggio",
                                                                                   "udito fluttuante"
                                                                               ]
                                                                 }
                                                             ],
                                               "q2_groups":  [
                                                                 {
                                                                     "label":  "Timpanogramma Tipo B (curva piatta per presenza di liquido nell\u0027orecchio medio)",
                                                                     "terms":  [
                                                                                   "tipo b",
                                                                                   "piatto",
                                                                                   "liquido",
                                                                                   "versamento",
                                                                                   "catarro nella cassa",
                                                                                   "immobilità membrana"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Soglia uditiva a 30 dB (deficit trasmissivo lieve-moderato)",
                                                                     "terms":  [
                                                                                   "30 db",
                                                                                   "deficit trasmissivo",
                                                                                   "gap",
                                                                                   "play audiometry"
                                                                               ]
                                                                 }
                                                             ],
                                               "q3_groups":  [
                                                                 {
                                                                     "label":  "Terapia medica ORL (lavaggi nasali, decongestionanti, cortisonici)",
                                                                     "terms":  [
                                                                                   "orl",
                                                                                   "terapia medica",
                                                                                   "lavaggi nasali",
                                                                                   "pediatra",
                                                                                   "non protesi definitiva"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Training logopedico fonetico-fonologico",
                                                                     "terms":  [
                                                                                   "logopedia",
                                                                                   "training fonologico",
                                                                                   "coppie minime",
                                                                                   "dislalia"
                                                                               ]
                                                                 }
                                                             ],
                                               "trapExplanation":  "Caso di pertinenza riabilitativa logopedica in collaborazione con ORL/pediatria.",
                                               "tutorSolution":  {
                                                                     "q1":  "La bambina presenta una **dislalia audiogena** secondaria a **ipoacusia trasmissiva da Otite Media Effusiva (OME)**. La presenza di muco nella cassa timpanica attenua l\u0027udito di 30 dB in modo fluttuante: la bambina non percepisce con chiarezza i tratti distintivi delle consonanti (sordità/sonorità /p/-/b/, punto di articolazione /t/-/d/), riproducendo nel linguaggio parlato le stesse confusioni fonologiche che ascolta.",
                                                                     "q2":  "Il timpanogramma di **Tipo B (curva piatta senza picco di compliance)** certifica che la cassa timpanica è completamente occupata da versamento liquido/mucoso (*Glue Ear*) che blocca la mobilità della membrana timpanica. L\u0027audiometria infantile (*Play Audiometry*) documenta un gap aereo-osseo di circa 30 dB.",
                                                                     "q3":  "Non serve una protesi acustica: si imposta la **terapia medica ORL/pediatrica** (lavaggi nasali con soluzione ipertonica, docce nasali micronizzate, cortisonici topici o per os e ginnastica tubarica) associata alla presa in carico logopedica per un **training fonetico-fonologico** mirato a ripristinare il sistema di opposizioni fonemiche."
                                                                 }
                                           }
                            },
                   "intermedio":  {
                                      "difficulty":  "Intermedio",
                                      "count":  4,
                                      "title":  "Livello Intermedio — 4 Domande (Medie)",
                                      "questions":  [
                                                        {
                                                            "num":  1,
                                                            "badge":  "Domanda 1 • Fisiopatologia Tubarica e Ipertrofia Adenoidea Pediatrica",
                                                            "prompt":  "Spiega le caratteristiche anatomo-funzionali della Tuba di Eustachio nel bambino (più corta, orizzontale e beante) e come l\u0027ipertrofia adenoidea e il biofilm batterico causano il versamento endotimpanico cronico."
                                                        },
                                                        {
                                                            "num":  2,
                                                            "badge":  "Domanda 2 • Semeiotica dell\u0027Audiometria Infantile (Play Audiometry e Riflessi)",
                                                            "prompt":  "Descrivi come si esegue la Conditioned Play Audiometry (CPA) a 5 anni (condizionamento stimolo-risposta ludico) e spiega perché i riflessi stapediali sono assenti bilateralmente."
                                                        },
                                                        {
                                                            "num":  3,
                                                            "badge":  "Domanda 3 • Meccanismo della Dislalia Audiogena e Tratti Fonologici",
                                                            "prompt":  "Spiega perché un\u0027ipoacusia trasmissiva anche modesta (25-35 dB), se protratta nei periodi critici di apprendimento linguistico, altera la rappresentazione fonologica stabile nella memoria a lungo termine."
                                                        },
                                                        {
                                                            "num":  4,
                                                            "badge":  "Domanda 4 • Protocollo Logopedico: Ginnastica Tubarica e Training Fonologico",
                                                            "prompt":  "Imposta il piano terapeutico integrando la rieducazione della respirazione nasale / igiene tubarica (palloncino di Otovent) con il training percettivo-fonologico sulle coppie minime in forma di gioco."
                                                        }
                                                    ],
                                      "rubric":  {
                                                     "q1_groups":  [
                                                                       {
                                                                           "label":  "Tuba di Eustachio infantile (corta, orizzontale, cartilagine elastica)",
                                                                           "terms":  [
                                                                                         "tuba",
                                                                                         "eustachio",
                                                                                         "orizzontale",
                                                                                         "corta",
                                                                                         "bambino",
                                                                                         "funzione tubarica"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Ipertrofia adenoidea, ostruzione meccanica e biofilm",
                                                                           "terms":  [
                                                                                         "adenoidi",
                                                                                         "ipertrofia adenoidea",
                                                                                         "biofilm",
                                                                                         "pressione negativa",
                                                                                         "versamento endotimpanico"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q2_groups":  [
                                                                       {
                                                                           "label":  "Conditioned Play Audiometry (CPA, gioco di condizionamento a 5 anni)",
                                                                           "terms":  [
                                                                                         "cpa",
                                                                                         "play audiometry",
                                                                                         "gioco",
                                                                                         "condizionamento",
                                                                                         "cubetto",
                                                                                         "infilare anelli"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Assenza riflessi stapediali per interruzione trasmissiva da liquido",
                                                                           "terms":  [
                                                                                         "riflessi assenti",
                                                                                         "liquido",
                                                                                         "blocco catena",
                                                                                         "versamento"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q3_groups":  [
                                                                       {
                                                                           "label":  "Periodo critico di acquisizione e memoria fonologica instabile",
                                                                           "terms":  [
                                                                                         "periodo critico",
                                                                                         "fonologia",
                                                                                         "memoria fonologica",
                                                                                         "tratti distintivi",
                                                                                         "fluttuante",
                                                                                         "ipoacusia lieve"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Caduta delle formanti consonantiche e confusione percettiva",
                                                                           "terms":  [
                                                                                         "formanti",
                                                                                         "consonanti deboli",
                                                                                         "sordità/sonorità",
                                                                                         "voicing"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q4_groups":  [
                                                                       {
                                                                           "label":  "Igiene tubarica e autoinsufflazione con Otovent (palloncino nasale)",
                                                                           "terms":  [
                                                                                         "otovent",
                                                                                         "palloncino",
                                                                                         "autoinsufflazione",
                                                                                         "ginnastica tubarica",
                                                                                         "lavaggi nasali"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Training sulle coppie minime e discriminazione percettiva",
                                                                           "terms":  [
                                                                                         "coppie minime",
                                                                                         "discriminazione",
                                                                                         "carte illustrate",
                                                                                         "opposizioni fonologiche",
                                                                                         "gioco"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "trapExplanation":  "Caso di piena pertinenza logopedica riabilitativa in età evolutiva.",
                                                     "tutorSolution":  {
                                                                           "q1":  "Nei bambini la **Tuba di Eustachio** è più corta, più orizzontale e ha una minore rigidità cartilaginea rispetto all\u0027adulto. L\u0027**ipertrofia delle adenoidi** nel rinofaringe ostruisce meccanicamente l\u0027ostio tubarico e funge da serbatoio per biofilm batterici: l\u0027aria nella cassa viene riassorbita creando una pressione negativa cronica che aspira siero dai capillari, trasformandosi in versamento mucoso endotimpanico denso (*Glue Ear*).",
                                                                           "q2":  "La **Conditioned Play Audiometry (CPA)** a 5 anni si struttura come un gioco condizionato: la bambina impara a compiere un\u0027azione piacevole (infilare un piolo nel tabellone, mettere un anello su una torre) ogni volta che ode il tono in cuffia. I **riflessi stapediali sono assenti** perché il liquido endotimpanico blocca meccanicamente la catena ossiculare e impedisce al sistema di registrare variazioni di impedenza.",
                                                                           "q3":  "Un deficit uditivo fluttuante di 25-35 dB durante il **periodo critico dello sviluppo linguistico** (2-5 anni) degrada l\u0027ascolto delle consonanti deboli e delle transizioni formantiche. La bambina riceve un segnale acustico incostante: non potendo percepire stabilmente il tratto di sonorità (*voicing*) o di nasalità, memorizza schemi fonologici imprecisi (*dislalia audiogena*).",
                                                                           "q4":  "Il trattamento associa: 1) **Educazione tubarica e respiratoria**: lavaggi nasali ad alto volume e autoinsufflazioni con **palloncino nasale (Otovent)**, che sfrutta la pressione di deglutizione a bocca chiusa per riaprire la tuba ed espellere il muco; 2) **Training fonetico-fonologico ludico**: presentazione di carte illustrate con coppie minime (es. /pane/ vs /bane/, /tana/ vs /dana/) per stimolare la discriminazione uditiva e la corretta produzione articolatoria."
                                                                       }
                                                 }
                                  },
                   "avanzato":  {
                                    "difficulty":  "Avanzato",
                                    "count":  5,
                                    "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                    "questions":  [
                                                      {
                                                          "num":  1,
                                                          "badge":  "Domanda 1 • Fisiopatologia Cellulare del Biofilm nell\u0027OME Cronica",
                                                          "prompt":  "Descrivi il ruolo dei biofilm batterici mucopolisaccaridici intracellulari (H. influenzae, S. pneumoniae) e dell\u0027iperplasia caliciforme mucipara nella persistenza dell\u0027otite sieromucosa infantile."
                                                      },
                                                      {
                                                          "num":  2,
                                                          "badge":  "Domanda 2 • Diagnosi Differenziale Otomicroscopica e Complicanze Tardive",
                                                          "prompt":  "Differenzia l\u0027otite media effusiva non complicata dalla tasca di retrazione della pars flaccida (membrana di Shrapnell) e dal colesteatoma congenito/acquisito dell\u0027infanzia."
                                                      },
                                                      {
                                                          "num":  3,
                                                          "badge":  "Domanda 3 • Triage Interdisciplinare e Linee Guida per Drenaggi Trans-Timpanici (Grommets)",
                                                          "prompt":  "Secondo le linee guida internazionali (AAO-HNS), quali criteri audiologici (OME bilaterale \u003e 3 mesi con PTA \u003e 25 dB) e linguistici pongono l\u0027indicazione alla miringotomia con tubetti di ventilazione e adenoidectomia?"
                                                      },
                                                      {
                                                          "num":  4,
                                                          "badge":  "Domanda 4 • Protocollo Avanzato di Potenziamento Metafonologico Pre-Scolare",
                                                          "prompt":  "Struttura un protocollo intensivo di abilità metafonologiche (fusione fonemica, segmentazione sillabica, riconoscimento rime) per prevenire future difficoltà nell\u0027apprendimento della letto-scrittura (DSA)."
                                                      },
                                                      {
                                                          "num":  5,
                                                          "badge":  "Domanda 5 • Criteri di Dimissione e Follow-up Post-Intervento",
                                                          "prompt":  "Quali criteri audiometrici (chiusura del gap aereo-osseo \u003c 10 dB) e testuali linguistici (test fonologici PFLI / TFL con punteggi nei percentili di norma) definiscono la guarigione clinica e la conclusione del ciclo logopedico?"
                                                      }
                                                  ],
                                    "rubric":  {
                                                   "q1_groups":  [
                                                                     {
                                                                         "label":  "Biofilm batterico (H. influenzae, Moraxella, S. pneumoniae) su mucosa cassa",
                                                                         "terms":  [
                                                                                       "biofilm",
                                                                                       "haemophilus",
                                                                                       "pneumococcus",
                                                                                       "moraxella",
                                                                                       "batterico",
                                                                                       "resistenza antibiotica"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Metaplasia mucosa con iperplasia cellule caliciformi mucipare",
                                                                         "terms":  [
                                                                                       "metaplasia",
                                                                                       "cellule caliciformi",
                                                                                       "iperplasia",
                                                                                       "muco denso",
                                                                                       "colla"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q2_groups":  [
                                                                     {
                                                                         "label":  "Tasca di retrazione (pars flaccida / membrana di Shrapnell, erosione ossea)",
                                                                         "terms":  [
                                                                                       "tasca di retrazione",
                                                                                       "pars flaccida",
                                                                                       "shrapnell",
                                                                                       "atelettasia"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Colesteatoma (accumulo cheratina, perlina bianca, lisi ossiculare)",
                                                                         "terms":  [
                                                                                       "colesteatoma",
                                                                                       "cheratina",
                                                                                       "perla bianca",
                                                                                       "lisi",
                                                                                       "congenito"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q3_groups":  [
                                                                     {
                                                                         "label":  "Criteri AAO-HNS per tubetti di ventilazione (Grommets)",
                                                                         "terms":  [
                                                                                       "aao-hns",
                                                                                       "linee guida",
                                                                                       "grommets",
                                                                                       "drenaggi",
                                                                                       "tubetti di ventilazione",
                                                                                       "miringotomia"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Persistenza bilaterale \u003e 3 mesi con gap \u003e 20-25 dB e ritardo linguistico",
                                                                         "terms":  [
                                                                                       "3 mesi",
                                                                                       "bilaterale",
                                                                                       "25 db",
                                                                                       "ritardo del linguaggio",
                                                                                       "adenoidectomia"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q4_groups":  [
                                                                     {
                                                                         "label":  "Competenze metafonologiche globali (sillabe, rime, sintesi)",
                                                                         "terms":  [
                                                                                       "metafonologia",
                                                                                       "sillabe",
                                                                                       "rime",
                                                                                       "segmentazione sillabica",
                                                                                       "sintesi"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Competenze metafonologiche analitiche e prevenzione DSA (dislessia)",
                                                                         "terms":  [
                                                                                       "fusione fonemica",
                                                                                       "dsa",
                                                                                       "dislessia",
                                                                                       "letto-scrittura",
                                                                                       "analisi fonemica"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q5_groups":  [
                                                                     {
                                                                         "label":  "Normalizzazione audiologica (gap aereo-osseo \u003c 10 dB, timpanogramma A)",
                                                                         "terms":  [
                                                                                       "gap \u003c 10 db",
                                                                                       "normoacusia",
                                                                                       "timpanogramma tipo a",
                                                                                       "riflessi ricomparsi"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Test fonologici standardizzati normalizzati (TFL, PFLI percentili norm)",
                                                                         "terms":  [
                                                                                       "pfli",
                                                                                       "tfl",
                                                                                       "test fonologico",
                                                                                       "percentili di norma",
                                                                                       "dimissione"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "trapExplanation":  "Caso di pertinenza logopedica specialistica in età evolutiva con coordinamento chirurgico ORL.",
                                                   "tutorSolution":  {
                                                                         "q1":  "L\u0027OME cronica è sostenuta da un **biofilm batterico polimicrobico** (Haemophilus influenzae, Streptococcus pneumoniae, Moraxella catarrhalis) adeso alla mucosa dell\u0027orecchio medio. Questo biofilm protegge i batteri dall\u0027azione degli antibiotici sistemici e innesca una reazione flogistica subacuta con metaplasia secretiva dell\u0027epitelio respiratorio e massiva **iperplasia delle cellule caliciformi mucipare**, che secernono un muco iperviscoso (*Glue*) ricchissimo di mucine MUC5B.",
                                                                         "q2":  "All\u0027otomicroscopia, l\u0027OME non complicata mostra membrana integra, ambrata o opaca con bolle idro-aeree o livello liquido. La **tasca di retrazione** evidenzia invece il collasso atrofico della pars flaccida (membrana di Shrapnell) o della pars tensa verso la catena ossiculare; se la tasca perde la capacità di auto-pulizia e accumula squame di cheratina desquamata, si trasforma in un **colesteatoma acquisito**, lesione osteolitica aggressiva che richiede mastoidectomia chirurgica.",
                                                                         "q3":  "Secondo le linee guida **AAO-HNS**, l\u0027indicazione chirurgica a **miringotomia con inserimento di drenaggi trans-timpanici (grommets / tubetti a rocchetto)** associata ad **adenoidectomia** è posta quando: 1) L\u0027OME bilaterale persiste da più di **3 mesi**; 2) Vi è un deficit trasmissivo medio bilaterale (PTA \u003e 20-25 dB); 3) Si associa un ritardo documentato dello sviluppo fonologico e comunicativo-relazionale o frequenti recidive di otite media acuta.",
                                                                         "q4":  "Il protocollo avanzato di potenziamento metafonologico pre-scolare lavora su: 1) **Consapevolezza sillabica globale** (sillabazione ritmica con battito delle mani, riconoscimento di sillaba iniziale e rime); 2) **Consapevolezza fonemica analitica** (identificazione del fonema iniziale e finale, compiti di sintesi e fusione fonemica tipo /c/-/a/-/n/-/e/ -\u003e /cane/); 3) Discriminazione uditiva fine con feedback acustico amplificato, fondamentale per prevenire future difficoltà nell\u0027apprendimento della lettura e scrittura (DSA).",
                                                                         "q5":  "La dimissione e la dichiarazione di guarigione avvengono quando: 1) L\u0027audiometria tonale documenta la **completa chiusura del gap aereo-osseo (\u003c 10 dB)** su tutte le frequenze da 250 a 4000 Hz e l\u0027impedenzometria registra un **timpanogramma di tipo A** con riflessi stapediali presenti; 2) I test standardizzati di sviluppo fonologico (PFLI - Prove Fonologiche del Linguaggio Infantile o TFL) mostrano la completa estinzione dei processi fonologici atipici e la stabilizzazione dell\u0027inventario fonemico nei limiti della norma per l\u0027età cronologica."
                                                                     }
                                               }
                                }
               },
    "ORL-04":  {
                   "base":  {
                                "difficulty":  "Base",
                                "count":  3,
                                "title":  "Livello Base — 3 Domande (Semplici)",
                                "questions":  [
                                                  {
                                                      "num":  1,
                                                      "badge":  "Domanda 1 • Inquadramento Clinico e Falso Mito della Raucedine",
                                                      "prompt":  "Perché un bambino di 6 anni con una voce sempre rauca e soffiata non deve mai essere considerato \u0027rauco di costituzione\u0027? Cosa si è formato molto probabilmente sulle sue corde vocali a causa delle urla?"
                                                  },
                                                  {
                                                      "num":  2,
                                                      "badge":  "Domanda 2 • Lettura Immediata del Referto (Laringoscopia Pediatrica)",
                                                      "prompt":  "Cosa mostra la laringoscopia a fibre ottiche (noduli vocali bilaterali a metà corda) e perché la chirurgia in un bambino così piccolo è quasi sempre sconsigliata?"
                                                  },
                                                  {
                                                      "num":  3,
                                                      "badge":  "Domanda 3 • Triage e Regole Pratiche in Famiglia e a Scuola",
                                                      "prompt":  "Quali primi consigli pratici fornisci ai genitori e alle maestre (evitare competizione sonora, niente urla da una stanza all\u0027altra) per proteggere la voce del bambino senza colpevolizzarlo?"
                                                  }
                                              ],
                                "rubric":  {
                                               "q1_groups":  [
                                                                 {
                                                                     "label":  "Rifiuto del concetto di \u0027voce rauca costituzionale\u0027 (patologia reale)",
                                                                     "terms":  [
                                                                                   "non è costituzionale",
                                                                                   "falso mito",
                                                                                   "patologia",
                                                                                   "disfonia infantile",
                                                                                   "malattia funzionale"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Presenza di noduli vocali bilaterali da surmenage / urla continue",
                                                                     "terms":  [
                                                                                   "noduli vocali",
                                                                                   "noduli",
                                                                                   "urla",
                                                                                   "sforzo",
                                                                                   "terzo medio",
                                                                                   "trauma continuo"
                                                                               ]
                                                                 }
                                                             ],
                                               "q2_groups":  [
                                                                 {
                                                                     "label":  "Laringoscopia: kissing nodules / ispessimenti simmetrici",
                                                                     "terms":  [
                                                                                   "laringoscopia",
                                                                                   "fibroscopia",
                                                                                   "noduli simmetrici",
                                                                                   "clessidra",
                                                                                   "fessura"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Controindicazione chirurgia (rischio cicatrici e recidiva al 100% senza rieducazione)",
                                                                     "terms":  [
                                                                                   "non chirurgia",
                                                                                   "cicatrici",
                                                                                   "recidiva",
                                                                                   "bisturi controindicato",
                                                                                   "tessuto elastico"
                                                                               ]
                                                                 }
                                                             ],
                                               "q3_groups":  [
                                                                 {
                                                                     "label":  "Igiene vocale ecologica (regole familiari e scolastiche)",
                                                                     "terms":  [
                                                                                   "igiene vocale",
                                                                                   "famiglia",
                                                                                   "scuola",
                                                                                   "non urlare",
                                                                                   "chiamare da vicino",
                                                                                   "regole"
                                                                               ]
                                                                 },
                                                                 {
                                                                     "label":  "Eliminazione competizione sonora e atteggiamento non punitivo",
                                                                     "terms":  [
                                                                                   "competizione sonora",
                                                                                   "tv spenta",
                                                                                   "non colpevolizzare",
                                                                                   "rinforzo positivo"
                                                                               ]
                                                                 }
                                                             ],
                                               "trapExplanation":  "Caso di pertinenza logopedica riabilitativa pediatrica d\u0027elezione.",
                                               "tutorSolution":  {
                                                                     "q1":  "La definizione di \u0027rauco di costituzione\u0027 è un **falso mito privo di fondamento scientifico**: una disfonia infantile persistente indica sempre un\u0027alterazione anatomo-funzionale. Nel bambino vivace che urla a scuola o al parco, il continuo trauma da collisione vocale genera veri e propri **noduli vocali bilaterali (*kissing nodules*)** sulla mucosa delle corde vocali.",
                                                                     "q2":  "La fibrolaringoscopia evidenzia piccoli rilievi nodulari simmetrici al terzo medio delle corde vocali con fessura glottica a clessidra. In età pediatrica la **chirurgia è controindicata**: la lamina propria è ancora in fase di maturazione elastica e l\u0027exeresi chirurgica creerebbe cicatrici indelebili; inoltre, senza modificare il comportamento vocale, i noduli recidiverebbero al 100% nel giro di poche settimane.",
                                                                     "q3":  "Si concordano regole di **igiene vocale sistemica**: 1) Vietare le chiamate a distanza da una stanza all\u0027altra (avvicinarsi per parlare a volume normale); 2) Ridurre il rumore di fondo in casa (spegnere TV o radio durante i pasti) per abbassare la competizione sonora; 3) Istituire a scuola il \u0027gioco del sussurro\u0027 o momenti di decompressione acustica, gratificando il bambino con rinforzi positivi quando usa una voce morbida."
                                                                 }
                                           }
                            },
                   "intermedio":  {
                                      "difficulty":  "Intermedio",
                                      "count":  4,
                                      "title":  "Livello Intermedio — 4 Domande (Medie)",
                                      "questions":  [
                                                        {
                                                            "num":  1,
                                                            "badge":  "Domanda 1 • Peculiarità Anatomiche della Laringe Infantile",
                                                            "prompt":  "Descrivi le differenze anatomiche tra la laringe del bambino e quella dell\u0027adulto (posizione scheletotopica alta a C3-C4, forma ad imbuto, cartilagini elastiche) e la sua suscettibilità al sovraccarico."
                                                        },
                                                        {
                                                            "num":  2,
                                                            "badge":  "Domanda 2 • Semeiotica Stroboscopica e Comportamenti Sovraglottici",
                                                            "prompt":  "Come si manifestano alla laringoscopia pediatrica i compensi ipercinetici sopraglottici (contrazione delle false corde/bande ventricolari, costrizione antero-posteriore) associati ai noduli?"
                                                        },
                                                        {
                                                            "num":  3,
                                                            "badge":  "Domanda 3 • Counseling Familiare e Patto Educativo Sistemico",
                                                            "prompt":  "Struttura un patto educativo con i genitori e gli insegnanti della scuola primaria per modificare il clima acustico e gestire i momenti di eccitazione motoria."
                                                        },
                                                        {
                                                            "num":  4,
                                                            "badge":  "Domanda 4 • Terapia Vocale Ludica Pediatrica",
                                                            "prompt":  "Progetta attività logopediche ludiche per il bambino: bolle nell\u0027acqua con cannucce colorate (SOVTE), imitazione di versi di animali o rumori di veicoli e risonanza dolce."
                                                        }
                                                    ],
                                      "rubric":  {
                                                     "q1_groups":  [
                                                                       {
                                                                           "label":  "Laringe pediatrica alta (C3-C4), conica/ad imbuto, cartilagini cedevoli",
                                                                           "terms":  [
                                                                                         "c3-c4",
                                                                                         "alta nel collo",
                                                                                         "conica",
                                                                                         "imbuto",
                                                                                         "cartilagini elastiche",
                                                                                         "laringe infantile"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Lamina propria non stratificata, suscettibile all\u0027edema",
                                                                           "terms":  [
                                                                                         "lamina propria",
                                                                                         "non differenziata",
                                                                                         "edema rapido",
                                                                                         "vulnerabilità"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q2_groups":  [
                                                                       {
                                                                           "label":  "Compensi ipercinetici sopraglottici (costrizione false corde / bande)",
                                                                           "terms":  [
                                                                                         "ipercinesia",
                                                                                         "false corde",
                                                                                         "bande ventricolari",
                                                                                         "costrizione",
                                                                                         "sfregamento"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Costrizione sfinterica antero-posteriore (epiglottide-aritenoidi)",
                                                                           "terms":  [
                                                                                         "antero-posteriore",
                                                                                         "sforzo",
                                                                                         "sovraglottica",
                                                                                         "adduzione spastica"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q3_groups":  [
                                                                       {
                                                                           "label":  "Patto educativo scuola-famiglia (clima comunicativo calmo)",
                                                                           "terms":  [
                                                                                         "patto educativo",
                                                                                         "scuola-famiglia",
                                                                                         "maestre",
                                                                                         "clima acustico",
                                                                                         "alleanza terapeutica"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Gestione dei picchi di eccitazione e leadership",
                                                                           "terms":  [
                                                                                         "eccitazione",
                                                                                         "leadership",
                                                                                         "intervallo",
                                                                                         "palestra",
                                                                                         "regolazione emotiva"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "q4_groups":  [
                                                                       {
                                                                           "label":  "Esercizi a tratto vocale semi-occluso ludici (SOVTE / bolle con cannuccia)",
                                                                           "terms":  [
                                                                                         "bolle",
                                                                                         "cannuccia",
                                                                                         "tubicino",
                                                                                         "sovte ludico",
                                                                                         "bollicine nell\u0027acqua"
                                                                                     ]
                                                                       },
                                                                       {
                                                                           "label":  "Imitazione suoni e voce risonante dolce (sirena, treno, mugolio)",
                                                                           "terms":  [
                                                                                         "sirena",
                                                                                         "treno",
                                                                                         "animali",
                                                                                         "mugolio",
                                                                                         "voce risonante",
                                                                                         "gioco vocale"
                                                                                     ]
                                                                       }
                                                                   ],
                                                     "trapExplanation":  "Caso di pertinenza logopedica riabilitativa pediatrica.",
                                                     "tutorSolution":  {
                                                                           "q1":  "La laringe del bambino si colloca molto più in alto nel collo (**livello C3-C4** contro C6 dell\u0027adulto), ha conformazione a imbuto con sottoglottide stretta e cartilagini laringee estremamente flessibili ed elastiche. Inoltre la lamina propria della corda vocale è ancora indifferenziata e priva del legamento vocale a tre strati: ciò rende la mucosa vulnerabile al ristagno di edema e alla formazione rapida di noduli da collisione.",
                                                                           "q2":  "Per compensare la perdita d\u0027aria dovuta ai noduli, il bambino recluta muscoli che non dovrebbero intervenire nella fonazione: all\u0027endoscopia si osservano **ipercinesia sopraglottica** con adduzione serrata delle **false corde (bande ventricolari)** che sfregano tra loro, e **costrizione antero-posteriore** in cui l\u0027epiglottide si ripiega posteriormente verso le cartilagini aritenoidi, schiacciando la laringe.",
                                                                           "q3":  "Si stabilisce un **patto sistemico famiglia-scuola**: 1) Coinvolgere gli insegnanti per evitare di mettere il bambino in ruoli che richiedano urla (es. capoclasse che chiama l\u0027appello a gran voce); 2) Istituire a casa e in classe il \u0027semaforo della voce\u0027 (verde per voce sussurrata/conversazionale, rosso per l\u0027urlo); 3) Fornire una borraccia d\u0027acqua fresca sempre accessibile sul banco per stimolare frequenti deglutizioni e idratare le corde vocali.",
                                                                           "q4":  "La terapia logopedica infantile è un percorso rigorosamente ludico: 1) **Bollicine magiche (SOVTE)** con cannuccia colorata immersa in 2 cm d\u0027acqua soffiando ed emettendo note continue per massaggiare le corde senza attrito; 2) **Il gioco della sirena e del trenino** (glissati ascendenti e discendenti con labbra protruse o trilli labiali); 3) **Il fantasma gentile** (suono /m/ o /u/ morbido per portare la vibrazione sul naso e sulle labbra disattivando le contrazioni della gola)."
                                                                       }
                                                 }
                                  },
                   "avanzato":  {
                                    "difficulty":  "Avanzato",
                                    "count":  5,
                                    "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                    "questions":  [
                                                      {
                                                          "num":  1,
                                                          "badge":  "Domanda 1 • Istogenesi della Corda Vocale Pediatrica e Ruolo della Muta Vocale",
                                                          "prompt":  "Descrivi l\u0027evoluzione microstrutturale della lamina propria dalla nascita all\u0027adolescenza (comparsa del legamento vocale verso i 10-12 anni) e spiega perché la muta vocale puberale favorisce la regressione spontanea dei noduli."
                                                      },
                                                      {
                                                          "num":  2,
                                                          "badge":  "Domanda 2 • Diagnosi Differenziale delle Disfonie Infantili Congenite ed Organiche",
                                                          "prompt":  "Differenzia i noduli vocali infantili da altre patologie laringee pediatriche: cisti epidermoide intracordale congenita, micropapillomatosi laringea recidivante da HPV e sinechie/web glottici anteriori."
                                                      },
                                                      {
                                                          "num":  3,
                                                          "badge":  "Domanda 3 • Profilo Psico-Comportamentale e Triage per Supporto NPI",
                                                          "prompt":  "Analizza il tipico profilo psico-comportamentale del bambino disfonico (temperamento energico, bisogno di leadership, intolleranza alla frustrazione) e stabilisci i criteri per richiedere la consulenza neuropsichiatrica infantile (NPI)."
                                                      },
                                                      {
                                                          "num":  4,
                                                          "badge":  "Domanda 4 • Protocollo Avanzato EBM di Terapia Vocale Pediatrica (Adventures in Voice)",
                                                          "prompt":  "Illustra i principi del protocollo Evidence-Based \u0027Adventures in Voice\u0027 (AIV) per l\u0027età pediatrica: fonazione risonante a coordinate \u0027barely abducted\u0027, economia energetica e generalizzazione ecologica."
                                                      },
                                                      {
                                                          "num":  5,
                                                          "badge":  "Domanda 5 • Indicatori di Successo Terapeutico e Questionari P-VHI",
                                                          "prompt":  "Quali parametri multidimensionali (P-VHI - Pediatric Voice Handicap Index compilato dai genitori, s/z ratio, risoluzione stroboscopica del gap) definiscono il successo riabilitativo e la chiusura della presa in carico?"
                                                      }
                                                  ],
                                    "rubric":  {
                                                   "q1_groups":  [
                                                                     {
                                                                         "label":  "Istogenesi lamina propria (monostratificata neonato, tristratificata pubertà)",
                                                                         "terms":  [
                                                                                       "istogenesi",
                                                                                       "lamina propria",
                                                                                       "monostratificata",
                                                                                       "legamento vocale 10-12 anni",
                                                                                       "tristratificata"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Muta vocale puberale (allungamento cordale, discesa laringe, regressione noduli)",
                                                                         "terms":  [
                                                                                       "muta vocale",
                                                                                       "pubertà",
                                                                                       "testosterone",
                                                                                       "regressione spontanea",
                                                                                       "allungamento corda"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q2_groups":  [
                                                                     {
                                                                         "label":  "Cisti epidermoide congenita (monolaterale, sottomucosa, asimmetrica)",
                                                                         "terms":  [
                                                                                       "cisti congenita",
                                                                                       "epidermoide",
                                                                                       "monolaterale",
                                                                                       "sottomucosa"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Micropapillomatosi HPV (lesioni a cavolfiore, estensione, dispnea)",
                                                                         "terms":  [
                                                                                       "hpv",
                                                                                       "papillomatosi",
                                                                                       "cavolfiore",
                                                                                       "dispnea",
                                                                                       "recidivante"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Web glottico anteriore (membrana congenita commessura)",
                                                                         "terms":  [
                                                                                       "web",
                                                                                       "sinechia",
                                                                                       "commessura anteriore",
                                                                                       "congenita"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q3_groups":  [
                                                                     {
                                                                         "label":  "Profilo comportamentale (iperattività, leadership, intolleranza frustrazione)",
                                                                         "terms":  [
                                                                                       "leadership",
                                                                                       "iperattività",
                                                                                       "competitivo",
                                                                                       "frustrazione",
                                                                                       "temperamento"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Criteri invio NPI (disturbo d\u0027ansia, ADHD, conflittualità familiare grave)",
                                                                         "terms":  [
                                                                                       "npi",
                                                                                       "neuropsichiatria infantile",
                                                                                       "adhd",
                                                                                       "ansia",
                                                                                       "supporto psicologico"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q4_groups":  [
                                                                     {
                                                                         "label":  "Protocollo Adventures in Voice (AIV) per bambini",
                                                                         "terms":  [
                                                                                       "adventures in voice",
                                                                                       "aiv",
                                                                                       "barely abducted",
                                                                                       "risonanza anteriore",
                                                                                       "ebm"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Automonitoraggio propriocettivo e generalizzazione",
                                                                         "terms":  [
                                                                                       "automonitoraggio",
                                                                                       "propriocettivo",
                                                                                       "maschera",
                                                                                       "generalizzazione"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "q5_groups":  [
                                                                     {
                                                                         "label":  "Questionario P-VHI compilato dai genitori (riduzione score a valori normali)",
                                                                         "terms":  [
                                                                                       "p-vhi",
                                                                                       "pediatric voice handicap index",
                                                                                       "genitori",
                                                                                       "vhi pediatrico"
                                                                                   ]
                                                                     },
                                                                     {
                                                                         "label":  "Parametri aerodinamici e stroboscopici (s/z \u003c 1.2, chiusura glottica completa)",
                                                                         "terms":  [
                                                                                       "s/z \u003c 1.2",
                                                                                       "stroboscopia",
                                                                                       "risoluzione noduli",
                                                                                       "tmf normale",
                                                                                       "dimissione"
                                                                                   ]
                                                                     }
                                                                 ],
                                                   "trapExplanation":  "Caso di pertinenza logopedica specialistica pediatrica.",
                                                   "tutorSolution":  {
                                                                         "q1":  "Alla nascita la lamina propria della corda vocale è **monostratificata, gelatinosa e ricca di acido ialuronico**, priva del legamento vocale. La differenziazione nei tre strati classici (superficiale, intermedio e profondo) inizia verso i 4-5 anni e si completa solo a **10-12 anni**. Durante la **muta vocale puberale**, la spinta ormonale (testosterone ed estrogeni) provoca l\u0027allungamento rapido delle corde vocali, l\u0027ossificazione della cartilagine tiroidea e la discesa della laringe: questo rimodellamento biomeccanico allontana i punti di impatto, favorendo frequentemente la guarigione spontanea dei noduli residui.",
                                                                         "q2":  "La differenziazione specialistica è cruciale: la **cisti epidermoide congenita** è sottomucosa, rigorosamente monolaterale e blocca l\u0027onda mucosa su un\u0027unica corda; la **papillomatosi respiratoria laringea da HPV (ceppi 6 e 11)** si manifesta con formazioni esofitiche a \u0027cavolfiore\u0027 friabili che invadono la commessura e possono causare stridore respiratorio progressivo, richiedendo debriding chirurgico con microdebrider o laser; il **web glottico congenito** è una membrana biancastra triangolare che salda le corde alla commessura anteriore.",
                                                                         "q3":  "I bambini con noduli vocali presentano spesso un profilo caratteriale peculiare: estroversione spiccata, temperamento ipercinetico, spiccato bisogno di leadership tra i pari e bassa tolleranza alla frustrazione, con tendenza a usare l\u0027intensità vocale come strumento di dominanza. Si richiede la **consulenza della Neuropsichiatria Infantile (NPI)** in presenza di segni franchi di **ADHD (Deficit di Attenzione e Iperattività)**, disturbo oppositivo-provocatorio o forte ansia relazionale intrafamiliare.",
                                                                         "q4":  "Il protocollo **Adventures in Voice (AIV)**, validato dalla comunità scientifica per l\u0027età scolare, insegna al bambino a produrre una voce forte e proiettata ma con una configurazione cordale *\u0027barely abducted / barely adducted\u0027*: le corde vibrano a sfioramento, massimizzando l\u0027intensità sonora percepita (*risonanza frontale*) e azzerando l\u0027impatto di collisione (*safe loud voice*). Si utilizzano metafore visive, avatar e giochi a tappe per promuovere l\u0027automonitoraggio propriocettivo nei diversi contesti di vita.",
                                                                         "q5":  "La conclusione del trattamento e la dimissione sono sancite da criteri oggettivi e standardizzati: 1) Normalizzazione del questionario **P-VHI (Pediatric Voice Handicap Index)** compilato dai genitori con punteggio sceso a valori fisiologici (\u003c 15-20); 2) Normalizzazione aerodinamica con **rapporto s/z compreso tra 0.9 e 1.1** e TMF adeguato per l\u0027età; 3) Controllo endoscopico che attesti la completa regressione dei noduli o la persistenza di un minimo ispessimento asintomatico con chiusura glottica completa in fonazione e ripristino dell\u0027eufonia."
                                                                     }
                                               }
                                }
               },
    "DIAG-04":  {
                    "base":  {
                                 "difficulty":  "Base",
                                 "count":  3,
                                 "title":  "Livello Base — 3 Domande (Semplici)",
                                 "questions":  [
                                                   {
                                                       "num":  1,
                                                       "badge":  "Domanda 1 • Inquadramento Clinico del Lattante e Rumore Respiratorio",
                                                       "prompt":  "Perché un neonato di 2 mesi fa un rumore stridulo acuto ogni volta che inspira aria (soprattutto quando piange o si agita) e si stanca tossendo durante il biberon? Quale tessuto della laringe è troppo morbido?"
                                                   },
                                                   {
                                                       "num":  2,
                                                       "badge":  "Domanda 2 • Lettura Immediata del Referto (FEES e Cartilagine a Omega)",
                                                       "prompt":  "Cosa mostra l\u0027endoscopia quando descrive una laringomalacia con l\u0027epiglottide ripiegata \u0027a omega\u0027 che cade verso l\u0027interno durante il respiro?"
                                                   },
                                                   {
                                                       "num":  3,
                                                       "badge":  "Domanda 3 • Triage e Posizione di Sicurezza alla Poppata",
                                                       "prompt":  "Quale postura durante la poppata (bambino verticale/semi-seduto) e quale scelta della tettarella (flusso lento con pause) imposti per evitare che il latte vada nei polmoni?"
                                                   }
                                               ],
                                 "rubric":  {
                                                "q1_groups":  [
                                                                  {
                                                                      "label":  "Laringomalacia congenita / lassità cartilagini sovraglottiche",
                                                                      "terms":  [
                                                                                    "laringomalacia",
                                                                                    "cartilagine morbida",
                                                                                    "sovraglottica",
                                                                                    "lassità",
                                                                                    "lattante"
                                                                                ]
                                                                  },
                                                                  {
                                                                      "label":  "Stridore inspiratorio e affaticamento durante la poppata",
                                                                      "terms":  [
                                                                                    "stridore inspiratorio",
                                                                                    "poppata",
                                                                                    "pianto",
                                                                                    "agitazione",
                                                                                    "rumore"
                                                                                ]
                                                                  }
                                                              ],
                                                "q2_groups":  [
                                                                  {
                                                                      "label":  "Epiglottide a omega / collasso sovraglottico all\u0027inspirazione",
                                                                      "terms":  [
                                                                                    "omega",
                                                                                    "epiglottide",
                                                                                    "collasso",
                                                                                    "ripiegata",
                                                                                    "aritenoidi ridondanti"
                                                                                ]
                                                                  },
                                                                  {
                                                                      "label":  "Penetrazione di latte da incoordinazione tra respiro e deglutizione",
                                                                      "terms":  [
                                                                                    "penetrazione latte",
                                                                                    "incoordinazione",
                                                                                    "fatica respiratoria",
                                                                                    "fees"
                                                                                ]
                                                                  }
                                                              ],
                                                "q3_groups":  [
                                                                  {
                                                                      "label":  "Poppata verticale o semi-seduta (upright feeding position)",
                                                                      "terms":  [
                                                                                    "verticale",
                                                                                    "semi-seduto",
                                                                                    "postura eretta",
                                                                                    "in braccio dritto",
                                                                                    "testa sollevata"
                                                                                ]
                                                                  },
                                                                  {
                                                                      "label":  "Tettarella a flusso lento e pause obbligate (pacing esterno)",
                                                                      "terms":  [
                                                                                    "flusso lento",
                                                                                    "pause",
                                                                                    "pacing",
                                                                                    "tettarella",
                                                                                    "ritmo lento"
                                                                                ]
                                                                  }
                                                              ],
                                                "trapExplanation":  "Caso di pertinenza riabilitativa logopedica neonatale/pediatrica in co-gestione con il pediatra.",
                                                "tutorSolution":  {
                                                                      "q1":  "Il lattante è affetto da **Laringomalacia congenita**, la causa più comune di stridore nel neonato. Le cartilagini della sovraglottide (epiglottide e aritenoidi) sono ipotoniche e flaccide: quando il neonato inspira con forza o piange, la depressione intralaringea risucchia queste strutture molli all\u0027interno del canale laringeo, ostruendo l\u0027aria e rendendo faticosa la poppata.",
                                                                      "q2":  "La FEES pediatrica documenta la tipica **epiglottide ripiegata su se stessa a forma di \u0027omega\u0027 (Ω)**, con pliche ari-epiglottiche corte e mucose aritenoidali ridondanti che prolassano verso la rima glottica a ogni inspirazione. Le pause forzate per riprendere aria creano una discinesia tra suzione e deglutizione, favorendo la penetrazione di latte nel vestibolo laringeo.",
                                                                      "q3":  "Durante l\u0027allattamento si imposta la **postura verticale o semi-seduta (a 45-60°)** in braccio al genitore per sfruttare la gravità ed evitare che la laringe collassi all\u0027indietro. Si adotta un biberon con **tettarella a flusso lento e calibrato** e si introducono pause obbligate ogni 3-4 suzioni per consentire al piccolo di respirare in sicurezza."
                                                                  }
                                            }
                             },
                    "intermedio":  {
                                       "difficulty":  "Intermedio",
                                       "count":  4,
                                       "title":  "Livello Intermedio — 4 Domande (Medie)",
                                       "questions":  [
                                                         {
                                                             "num":  1,
                                                             "badge":  "Domanda 1 • Fisiopatologia della Coordinazione Suzione-Deglutizione-Respirazione (S-D-R)",
                                                             "prompt":  "Spiega perché il collasso dinamico delle strutture sopraglottiche nella laringomalacia disorganizza la sequenza fisiologica 1:1:1 Suzione-Deglutizione-Respirazione (S-D-R) durante la nutrizione del lattante."
                                                         },
                                                         {
                                                             "num":  2,
                                                             "badge":  "Domanda 2 • Semeiotica Endoscopica della FEES Pediatrica",
                                                             "prompt":  "Interpreta i tre reperti caratteristici della laringomalacia: epiglottide a omega, pliche ari-epiglottiche accorciate e prolasso mucoso cuneiforme delle aritenoidi."
                                                         },
                                                         {
                                                             "num":  3,
                                                             "badge":  "Domanda 3 • Circolo Vizioso tra Laringomalacia e Reflusso Faringo-Laringeo (RFL)",
                                                             "prompt":  "Spiega il legame fisiopatologico bidirezionale tra laringomalacia e Reflusso Gastroesofageo/Faringo-Laringeo: come le pressioni negative intratoraciche esacerbano il reflusso e viceversa?"
                                                         },
                                                         {
                                                             "num":  4,
                                                             "badge":  "Domanda 4 • Protocollo Pratico di Paced Bottle Feeding e Addensamento",
                                                             "prompt":  "Descrivi nei dettagli la tecnica del \u0027Paced Bottle Feeding\u0027 (biberon orizzontale, pacing esterno) e la gestione delle formule addensate con amido o farina di semi di carrube."
                                                         }
                                                     ],
                                       "rubric":  {
                                                      "q1_groups":  [
                                                                        {
                                                                            "label":  "Disorganizzazione della sequenza Suzione-Deglutizione-Respirazione (S-D-R 1:1:1)",
                                                                            "terms":  [
                                                                                          "suzione deglutizione respirazione",
                                                                                          "s-d-r",
                                                                                          "sequenza",
                                                                                          "1:1:1",
                                                                                          "fame d\u0027aria",
                                                                                          "ritmo"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Prolungamento delle apnee deglutitorie e desaturazione",
                                                                            "terms":  [
                                                                                          "apnea",
                                                                                          "desaturazione",
                                                                                          "fatica respiratoria",
                                                                                          "poppata prolungata"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "q2_groups":  [
                                                                        {
                                                                            "label":  "Epiglottide a omega allungata e tubulare",
                                                                            "terms":  [
                                                                                          "omega",
                                                                                          "tubulare",
                                                                                          "epiglottide",
                                                                                          "collasso sovraglottico"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Pliche ari-epiglottiche corte e prolasso cuneiforme delle aritenoidi",
                                                                            "terms":  [
                                                                                          "pliche ari-epiglottiche",
                                                                                          "corte",
                                                                                          "aritenoidi ridondanti",
                                                                                          "cuneiformi"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "q3_groups":  [
                                                                        {
                                                                            "label":  "Pressione negativa intratoracica inspiratoria risucchia contenuto gastrico",
                                                                            "terms":  [
                                                                                          "pressione negativa",
                                                                                          "intratoracica",
                                                                                          "risucchio",
                                                                                          "gradiente",
                                                                                          "reflusso"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Edema mucoso da acido peggiora l\u0027ostruzione laringea (circolo vizioso)",
                                                                            "terms":  [
                                                                                          "edema",
                                                                                          "pepsina",
                                                                                          "infiammazione",
                                                                                          "circolo vizioso",
                                                                                          "peggiora laringomalacia"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "q4_groups":  [
                                                                        {
                                                                            "label":  "Paced Bottle Feeding (biberon parallelo al pavimento, pause obbligate)",
                                                                            "terms":  [
                                                                                          "paced bottle feeding",
                                                                                          "orizzontale",
                                                                                          "parallelo",
                                                                                          "pause obbligate",
                                                                                          "controllo flusso"
                                                                                      ]
                                                                        },
                                                                        {
                                                                            "label":  "Addensamento controllato del latte formula (carrube / amido)",
                                                                            "terms":  [
                                                                                          "addensante",
                                                                                          "carrube",
                                                                                          "amido di riso",
                                                                                          "anti-reflusso",
                                                                                          "consistenza controllata"
                                                                                      ]
                                                                        }
                                                                    ],
                                                      "trapExplanation":  "Caso di pertinenza logopedica riabilitativa neonatale.",
                                                      "tutorSolution":  {
                                                                            "q1":  "La poppata fisiologica richiede una sequenza ciclica ritmica perfettamente coordinata **Suzione-Deglutizione-Respirazione (S-D-R) in rapporto 1:1:1**. Nella laringomalacia l\u0027aumentata resistenza delle vie aeree costringe il neonato a compiere atti inspiratori prolungati ed energici: il lattante entra in fame d\u0027aria, perde il ritmo di deglutizione, accumula latte nel faringe durante l\u0027inspirazione e va incontro a micro-aspirazioni laringee con desaturazione transitoria.",
                                                                            "q2":  "I tre reperti endoscopici cardinali sono: 1) **Epiglottide a omega (Ω)** flaccida e tubulare che collassa all\u0027indietro; 2) **Pliche ari-epiglottiche marcatamente accorciate** che tengono l\u0027epiglottide tirata verso le aritenoidi restringendo l\u0027adito laringeo; 3) **Mucose aritenoidali e cartilagini cuneiformi ridondanti**, che vengono risucchiate anteriormente dentro il lume glottico a ogni atto respiratorio.",
                                                                            "q3":  "Esiste un **circolo vizioso intrattabile**: lo sforzo inspiratorio contro la glottide ostruita genera elevate **pressioni negative endotoraciche** che \u0027aspirano\u0027 il contenuto gastrico lungo l\u0027esofago verso la laringe (*reflusso faringo-laringeo*). A sua volta, l\u0027acido e la pepsina causano edema flogistico grave della mucosa sovraglottica, rendendo i tessuti ancora più pesanti e peggiorando ulteriormente il collasso inspiratorio.",
                                                                            "q4":  "Il **Paced Bottle Feeding** si applica tenendo il bambino seduto e il biberon rigorosamente parallelo al pavimento (non inclinato verso l\u0027alto), riempiendo solo la punta della tettarella: dopo 3-4 suzioni ritmiche, il logopedista/genitore abbassa delicatamente il biberon per interrompere il flusso e consentire al neonato di compiere due atti respiratori indisturbati. Se indicato dal pediatra, si utilizzano formule addensate con amido o farina di semi di carrube per limitare i rigurgiti."
                                                                        }
                                                  }
                                   },
                    "avanzato":  {
                                     "difficulty":  "Avanzato",
                                     "count":  5,
                                     "title":  "Livello Avanzato — 5 Domande (Complesse)",
                                     "questions":  [
                                                       {
                                                           "num":  1,
                                                           "badge":  "Domanda 1 • Teoria Neuro-Istopatologica della Laringomalacia",
                                                           "prompt":  "Analizza l\u0027ipotesi moderna della laringomalacia come disfunzione sensori-motoria del tronco encefalico (ritardo di maturazione dei riflessi di tono del nervo vago e laringeo superiore) rispetto alla teoria classica della mera cartilagine debole."
                                                       },
                                                       {
                                                           "num":  2,
                                                           "badge":  "Domanda 2 • Integrazione Diagnostica Avanzata (VFS Pediatrica, Polisonnografia e pH-metria)",
                                                           "prompt":  "Come si integrano la videofluoroscopia a basso dosaggio, la polisonnografia/pulsossimetria notturna continua (indice di apnea-ipopnea OAHI) e la pH-impedenzometria delle 24 ore nella stadiazione di gravità?"
                                                       },
                                                       {
                                                           "num":  3,
                                                           "badge":  "Domanda 3 • Triage Clinico, Red Flags e Criteri per la Sovraglottoplastica Chirurgica",
                                                           "prompt":  "Quali segni di allarme critici (rientramenti toracici/pectus excavatum, cianosi, apnee ostruttive durante la poppata, arresto della curva di crescita - Failure to Thrive) impongono l\u0027invio d\u0027urgenza all\u0027ORL pediatrico per intervento chirurgico?"
                                                       },
                                                       {
                                                           "num":  4,
                                                           "badge":  "Domanda 4 • Tecnica Chirurgica della Sovraglottoplastica Endoscopica",
                                                           "prompt":  "Descrivi i tempi chirurgici della sovraglottoplastica endoscopica transorale (sezione delle pliche ari-epiglottiche corte con microforbici o laser CO2, trimming mucoso) e le possibili complicanze post-operatorie."
                                                       },
                                                       {
                                                           "num":  5,
                                                           "badge":  "Domanda 5 • Monitoraggio Post-Operatorio e Prognosi a Lungo Termine",
                                                           "prompt":  "Delinea il percorso di follow-up logopedico e pediatrico post-operatorio e l\u0027evoluzione naturale spontanea nelle forme lievi/moderate (attesa fisiologica di risoluzione tra i 12 e i 24 mesi)."
                                                       }
                                                   ],
                                     "rubric":  {
                                                    "q1_groups":  [
                                                                      {
                                                                          "label":  "Teoria neuro-sensoriale (disfunzione integrazione riflessi tono laringeo tronco)",
                                                                          "terms":  [
                                                                                        "teoria sensori-motoria",
                                                                                        "tronco encefalico",
                                                                                        "tono laringeo",
                                                                                        "vago",
                                                                                        "riflesso adduzione",
                                                                                        "ritardo maturativo"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Superamento teoria mera flaccidità cartilaginea passiva",
                                                                          "terms":  [
                                                                                        "non solo cartilagine debole",
                                                                                        "neuromuscolare",
                                                                                        "afferenze laringee"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q2_groups":  [
                                                                      {
                                                                          "label":  "Polisonnografia (OAHI \u003e 5-10, apnee ostruttive del sonno)",
                                                                          "terms":  [
                                                                                        "polisonnografia",
                                                                                        "oahi",
                                                                                        "apnee ostruttive",
                                                                                        "desaturazione notturna",
                                                                                        "osas"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "pH-impedenzometria 24h e VFS a basso dosaggio",
                                                                          "terms":  [
                                                                                        "ph-impedenzometria",
                                                                                        "24 ore",
                                                                                        "vfs a basso dosaggio",
                                                                                        "reflusso acido e non acido"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q3_groups":  [
                                                                      {
                                                                          "label":  "Red Flags severe (pectus excavatum, rientramenti toracici, cianosi)",
                                                                          "terms":  [
                                                                                        "pectus excavatum",
                                                                                        "rientramenti",
                                                                                        "cianosi",
                                                                                        "apnea",
                                                                                        "stridore continuo"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Failure to Thrive (arresto crescita ponderale per spesa energetica eccessiva)",
                                                                          "terms":  [
                                                                                        "failure to thrive",
                                                                                        "arresto crescita",
                                                                                        "calo ponderale",
                                                                                        "spesa calorica",
                                                                                        "indicazione chirurgica"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q4_groups":  [
                                                                      {
                                                                          "label":  "Sovraglottoplastica endoscopica (sezione pliche ari-epiglottiche corte)",
                                                                          "terms":  [
                                                                                        "sovraglottoplastica",
                                                                                        "sezione pliche",
                                                                                        "laser co2",
                                                                                        "microforbici",
                                                                                        "endoscopica"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Trimming mucosa cuneiforme e complicanze (stenosi, disfagia transitoria)",
                                                                          "terms":  [
                                                                                        "trimming",
                                                                                        "cuneiforme",
                                                                                        "stenosi cicatriziale",
                                                                                        "aspirazione transitoria"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "q5_groups":  [
                                                                      {
                                                                          "label":  "Risoluzione spontanea tra 12 e 18-24 mesi nelle forme conservative",
                                                                          "terms":  [
                                                                                        "12-24 mesi",
                                                                                        "1 anno",
                                                                                        "risoluzione spontanea",
                                                                                        "crescita laringe"
                                                                                    ]
                                                                      },
                                                                      {
                                                                          "label":  "Follow-up logopedico: normalizzazione poppate, svezzamento e crescita",
                                                                          "terms":  [
                                                                                        "follow-up",
                                                                                        "normalizzazione poppata",
                                                                                        "svezzamento",
                                                                                        "recupero percentile"
                                                                                    ]
                                                                      }
                                                                  ],
                                                    "trapExplanation":  "Caso di pertinenza logopedica specialistica neonatale con indicazione a eventuale co-gestione chirurgica ORL pediatrica d\u0027urgenza in caso di Failure to Thrive.",
                                                    "tutorSolution":  {
                                                                          "q1":  "Le evidenze istologiche e neurofisiologiche moderne dimostrano che la laringomalacia non è una semplice debolezza strutturale della cartilagine, ma un **disordine sensori-motorio del tronco encefalico**: vi è un ritardo di maturazione delle afferenze sensitive del nervo laringeo superiore e dei riflessi di tono neuromuscolare della sovraglottide, che fallisce nel mantenere aperto l\u0027adito laringeo contro i gradienti pressori dinamici.",
                                                                          "q2":  "La stadiazione multidimensionale integra: 1) **Polisonnografia o monitoraggio cardio-respiratorio notturno continuo**, calcolando l\u0027indice di apnea-ipopnea ostruttiva (OAHI patologico se \u003e 5-10 eventi/ora con cadute di SpO2 \u003c 85%); 2) **pH-Impedenzometria delle 24 ore**, per quantificare reflussi acidi e debolmente acidi prossimali; 3) **VFS pediatrica a basso dosaggio**, per documentare se la disfagia causa aspirazione endotracheale durante le fasi di suzione nutritiva.",
                                                                          "q3":  "Le **Red Flags assolute per l\u0027intervento chirurgico tempestivo** sono: **Failure to Thrive** (arresto della curva di crescita o calo ponderale dovuto all\u0027enorme dispendio calorico per respirare e all\u0027incapacità di completare le poppate); rientramenti sternali e sottocostali cronici che deformano la gabbia toracica in **pectus excavatum**; episodi di cianosi periorale o apnee prolungate durante la nutrizione o il sonno; e ipercapnia cronica.",
                                                                          "q4":  "La **Sovraglottoplastica endoscopica transorale (microlaringoscopia in narcosi)** è l\u0027intervento d\u0027elezione: prevede la **sezione chirurgica delle pliche ari-epiglottiche corte** (con microforbici fredde o micro-laser CO2), permettendo all\u0027epiglottide di espandersi in avanti, e il *trimming* conservativo della mucosa aritenoidale cuneiforme ridondante. Le possibili complicanze includono edema laringeo post-operatorio, disfagia transitoria da ridotta protezione dell\u0027adito (gestita con SNG per 48-72 ore) e rarissima stenosi interaritenoidea cicatriziale.",
                                                                          "q5":  "Nelle forme lievi-moderate non complicate dal punto di vista auxologico, il trattamento è conservativo (pacing alimentare, posizione verticale, terapia antireflusso) con monitoraggio mensile: la laringomalacia va incontro a **risoluzione spontanea nel 90% dei casi entro i 12-18/24 mesi**, grazie alla crescita dimensionale del lume laringeo e alla maturazione dei riflessi del tronco. Dopo l\u0027intervento chirurgico, il follow-up logopedico accompagna la ripresa dell\u0027alimentazione orale fluida e il rapido recupero dei percentili di accrescimento."
                                                                      }
                                                }
                                 }
                }
};

window.getCaseTierKey = function(clinicalCase, mode) {
  if (mode === 'base' || mode === '3' || mode === 3) return 'base';
  if (mode === 'intermedio' || mode === '4' || mode === 4) return 'intermedio';
  if (mode === 'avanzato' || mode === '5' || mode === 5) return 'avanzato';
  
  const d = (clinicalCase && clinicalCase.difficulty ? clinicalCase.difficulty : 'Base').toLowerCase();
  if (d.includes('avan')) return 'avanzato';
  if (d.includes('inter')) return 'intermedio';
  return 'base';
};

window.hasCompletedTierForCase = function(caseId, modeOrTierKey) {
  if (!caseId) return false;
  const history = typeof window.getActiveHistory === 'function' ? window.getActiveHistory() : [];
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
};

const CUSTOM_TIER_STORAGE_KEY = 'logosim_custom_tier_questions';

// Rimuove eventuali vecchie domande generiche accumulate in localStorage
try {
  localStorage.removeItem(CUSTOM_TIER_STORAGE_KEY);
} catch (e) {}

// Cache di sessione per il tentativo attivo: mantiene bloccato il set di domande per (caseId, tierKey)
// finché l'utente non richiede esplicitamente un "Nuovo Tentativo" o un Reset del caso.
const ACTIVE_ATTEMPT_TIER_CACHE = {};
const VARIANT_COUNTER_BY_CASE_TIER = {};

window.getPersistedTierQuestions = function(caseId, mode) {
  if (!caseId) return null;
  const tierKey = String(mode || 'base').toLowerCase();
  const key = `${caseId}__${tierKey}`;
  return ACTIVE_ATTEMPT_TIER_CACHE[key] || null;
};

window.savePersistedTierQuestions = function(caseId, mode, tierData) {
  if (!caseId || !tierData) return;
  const tierKey = String(mode || tierData.tierKey || 'base').toLowerCase();
  const key = `${caseId}__${tierKey}`;
  ACTIVE_ATTEMPT_TIER_CACHE[key] = JSON.parse(JSON.stringify(tierData));
};

window.clearPersistedTierQuestions = function(caseId, mode) {
  if (!caseId) {
    Object.keys(ACTIVE_ATTEMPT_TIER_CACHE).forEach(k => delete ACTIVE_ATTEMPT_TIER_CACHE[k]);
    return;
  }
  if (mode) {
    const tierKey = String(mode).toLowerCase();
    delete ACTIVE_ATTEMPT_TIER_CACHE[`${caseId}__${tierKey}`];
  } else {
    ['base', 'intermedio', 'avanzato'].forEach(t => {
      delete ACTIVE_ATTEMPT_TIER_CACHE[`${caseId}__${t}`];
    });
  }
};

function normalizeQuestionItemToStandardSchema(qObj, idx, totalCount, clinicalCase, diffLabel) {
  const qNum = idx + 1;
  const tierKey = totalCount >= 5 ? 'avanzato' : totalCount === 4 ? 'intermedio' : 'base';
  const rawDomanda = String(qObj?.domanda || qObj?.prompt || qObj?.text || qObj?.question || '').trim();
  const rawArgomento = String(qObj?.argomento || qObj?.badge || qObj?.topic || '').trim();
  const rawSuggerimento = String(qObj?.suggerimento || qObj?.hint || '').trim();

  const promptSanitizerFn = window.sanitizeAntiSpoilerPrompt;
  const safeDomanda = typeof promptSanitizerFn === 'function'
    ? promptSanitizerFn(rawDomanda, idx, tierKey, clinicalCase)
    : rawDomanda;

  const sanitizeFn = window.sanitizeAntiSpoilerTopic;
  const fallbackTopic = typeof window.getLevelTopicForSlot === 'function'
    ? window.getLevelTopicForSlot(tierKey, idx, totalCount)
    : 'Inquadramento clinico-funzionale';
  const safeArgomento = typeof sanitizeFn === 'function'
    ? sanitizeFn(rawArgomento, idx, totalCount, safeDomanda, tierKey)
    : fallbackTopic;

  const hintBuilderFn = window.buildCalibratedHintFallback;
  const safeSuggerimento = tierKey === 'avanzato'
    ? ''
    : (rawSuggerimento || (typeof hintBuilderFn === 'function'
        ? hintBuilderFn(clinicalCase, idx, diffLabel)
        : ''));

  return {
    ...qObj,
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
}

/**
 * Riallinea in modo idempotente gli slot di un tier (domande + rubric q*_groups + tutorSolution + specificMistakes)
 * all'ordine canonico progressivo dei 3 livelli:
 * - base (3): 1) Lettura del dato / segno principale, 2) Meccanismo o causa essenziale, 3) Primo passo operativo
 * - intermedio (4): 1) Inquadramento clinico-funzionale, 2) Valutazione e approfondimento, 3) Gestione e obiettivo prioritario, 4) Limiti e fattori di rischio
 * - avanzato (5): 1) Diagnosi differenziale, 2) Red flags e indicatori critici, 3) Interpretazione strumentale complessa, 4) Strategia e controindicazioni, 5) Gestione multidisciplinare e follow-up
 */
window.remapTierSlotsToLevelSchema = function(rawTierObj, tierKey, clinicalCase) {
  if (!rawTierObj || typeof rawTierObj !== 'object') return rawTierObj;
  const tk = tierKey === 'avanzato' ? 'avanzato' : tierKey === 'intermedio' ? 'intermedio' : 'base';
  const expectedCount = tk === 'avanzato' ? 5 : tk === 'intermedio' ? 4 : 3;
  const diffLabel = tk === 'avanzato' ? 'Avanzato' : tk === 'intermedio' ? 'Intermedio' : 'Base';

  if (rawTierObj._levelEqualized) {
    const normQs = (rawTierObj.questions || [])
      .slice(0, expectedCount)
      .map((q, idx) => normalizeQuestionItemToStandardSchema(q, idx, expectedCount, clinicalCase, diffLabel));
    return {
      ...rawTierObj,
      tierKey: tk,
      difficulty: diffLabel,
      count: expectedCount,
      questions: normQs
    };
  }

  const srcQuestions = Array.isArray(rawTierObj.questions) ? rawTierObj.questions : [];
  const srcRubric = (rawTierObj.rubric && typeof rawTierObj.rubric === 'object') ? rawTierObj.rubric : {};

  // Determina la permutazione 1-based rispetto all'ordinamento legacy (in cui Q1=Fisiologia e Q2=Strumentale)
  let slotOrder = tk === 'base' ? [1, 2, 3] : tk === 'intermedio' ? [1, 2, 3, 4] : [1, 2, 3, 4, 5];

  if (tk === 'base' && srcQuestions.length >= 3) {
    const q1Topic = String(srcQuestions[0]?.argomento || srcQuestions[0]?.badge || '').toLowerCase();
    const q2Topic = String(srcQuestions[1]?.argomento || srcQuestions[1]?.badge || '').toLowerCase();
    const q1LooksMech = /fisiolog|anatom|fisiopatol|inquadrament|sintom|sede|meccanism/i.test(q1Topic);
    const q2LooksData = /strument|refert|lettura|audiometr|manometr|stroboscop|sem[e]?iot/i.test(q2Topic);
    if (q1LooksMech && q2LooksData) {
      slotOrder = [2, 1, 3];
    }
  } else if (tk === 'avanzato' && srcQuestions.length >= 5) {
    const q2Topic = String(srcQuestions[1]?.argomento || srcQuestions[1]?.badge || '').toLowerCase();
    const q3Topic = String(srcQuestions[2]?.argomento || srcQuestions[2]?.badge || '').toLowerCase();
    const q3Prompt = String(srcQuestions[2]?.domanda || srcQuestions[2]?.prompt || '').toLowerCase();
    const q3IsPureBedsideExam = /glatzel|gutzmann/i.test(q3Prompt);
    const q2LooksInstr = /strument|refert|sem[e]?iot|audiometr|manometr|stroboscop/i.test(q2Topic);
    const q3LooksOpOrTriage = /triage|presa\s+in\s+carico|competenz|ruolo|condotta|emergenz|gestione/i.test(q3Topic);
    if (q2LooksInstr && q3LooksOpOrTriage && !q3IsPureBedsideExam) {
      slotOrder = [1, 3, 2, 4, 5];
    }
  }

  // Mappa inversa oldSlot -> newSlot (1-based) per aggiornare specificMistakes
  const oldToNewSlot = {};
  slotOrder.forEach((oldSlot, newIdx) => {
    oldToNewSlot[oldSlot] = newIdx + 1;
  });

  const remappedRubric = {
    ...srcRubric,
    tutorSolution: { ...(srcRubric.tutorSolution || {}) }
  };

  if (remappedRubric.trapExplanation && typeof window.sanitizeUiTriageText === 'function') {
    remappedRubric.trapExplanation = window.sanitizeUiTriageText(remappedRubric.trapExplanation);
  }

  const remappedQuestions = slotOrder.map((oldSlot, newIdx) => {
    const newSlot = newIdx + 1;
    const rawQ = srcQuestions[oldSlot - 1] || srcQuestions[newIdx] || {};
    const oldGroups = Array.isArray(srcRubric[`q${oldSlot}_groups`]) ? srcRubric[`q${oldSlot}_groups`] : [];
    const cleanedGroups = oldGroups.map(g => ({
      ...g,
      label: typeof window.sanitizeUiTriageText === 'function' ? window.sanitizeUiTriageText(g.label || '') : (g.label || ''),
      terms: Array.isArray(g.terms) ? [...g.terms] : []
    }));

    // Arricchisci i sinonimi operativi neutri sullo slot decisionale così la risposta neutra coerente col triage viene sempre valorizzata
    const isOpSlot = (tk === 'base' && newSlot === 3) || (tk === 'intermedio' && newSlot === 3) || (tk === 'avanzato' && newSlot === 2);
    if (isOpSlot && cleanedGroups.length > 0) {
      const firstTerms = new Set(cleanedGroups[0].terms.map(t => String(t).toLowerCase()));
      if (clinicalCase && clinicalCase.isTrap) {
        ['invio', 'medico', 'chirurg', 'specialistic', 'approfondiment', 'red flag', 'non indicat', 'controindicat'].forEach(t => {
          if (!firstTerms.has(t)) cleanedGroups[0].terms.push(t);
        });
      } else {
        ['presa in carico', 'logoped', 'riabilit', 'trattament', 'training', 'counselling', 'compenso'].forEach(t => {
          if (!firstTerms.has(t)) cleanedGroups[0].terms.push(t);
        });
      }
    }

    remappedRubric[`q${newSlot}_groups`] = cleanedGroups;

    const oldSol = (srcRubric.tutorSolution && (srcRubric.tutorSolution[`q${oldSlot}`] || srcRubric.tutorSolution[oldSlot])) || '';
    remappedRubric.tutorSolution[`q${newSlot}`] = typeof window.sanitizeUiTriageText === 'function'
      ? window.sanitizeUiTriageText(oldSol)
      : oldSol;

    return normalizeQuestionItemToStandardSchema(rawQ, newIdx, expectedCount, clinicalCase, diffLabel);
  });

  if (Array.isArray(srcRubric.specificMistakes)) {
    remappedRubric.specificMistakes = srcRubric.specificMistakes.map(rule => {
      if (!rule || typeof rule !== 'object') return rule;
      const rawQ = String(rule.q ?? 'any').trim();
      const m = rawQ.match(/^q?(\d+)$/i);
      let nextQ = rawQ;
      if (m) {
        const oldNum = parseInt(m[1], 10);
        const mappedNum = oldToNewSlot[oldNum] || oldNum;
        nextQ = `q${mappedNum}`;
      }
      return {
        ...rule,
        q: nextQ,
        where: typeof window.sanitizeUiTriageText === 'function' ? window.sanitizeUiTriageText(rule.where || '') : (rule.where || ''),
        why: typeof window.sanitizeUiTriageText === 'function' ? window.sanitizeUiTriageText(rule.why || '') : (rule.why || '')
      };
    });
  }

  return {
    ...rawTierObj,
    _levelEqualized: true,
    tierKey: tk,
    difficulty: diffLabel,
    count: expectedCount,
    title: tk === 'base'
      ? 'Livello Base — 3 Domande Guidate'
      : tk === 'intermedio'
        ? 'Livello Intermedio — 4 Domande Cliniche'
        : 'Livello Avanzato — 5 Domande ad Alta Autonomia',
    questions: remappedQuestions,
    rubric: remappedRubric
  };
};

window.getOriginalCaseTierData = function(clinicalCase, mode) {
  if (!clinicalCase) return null;
  const tierKey = window.getCaseTierKey(clinicalCase, mode);
  const tiersDict = clinicalCase.tiers || (window.TIERS_BY_CASE && window.TIERS_BY_CASE[clinicalCase.id]) || null;

  if (tiersDict && tiersDict[tierKey]) {
    const equalized = window.remapTierSlotsToLevelSchema(tiersDict[tierKey], tierKey, clinicalCase);
    return JSON.parse(JSON.stringify({
      ...equalized,
      isCustomGenerated: false,
      variantIndex: 0
    }));
  }

  const count = tierKey === 'base' ? 3 : tierKey === 'intermedio' ? 4 : 5;
  const diffLabel = tierKey === 'base' ? 'Base' : tierKey === 'intermedio' ? 'Intermedio' : 'Avanzato';
  const syntheticTier = window.remapTierSlotsToLevelSchema({
    difficulty: diffLabel,
    count: count,
    questions: (clinicalCase.questions || []).slice(0, count),
    rubric: clinicalCase.rubric || {}
  }, tierKey, clinicalCase);

  return JSON.parse(JSON.stringify({
    ...syntheticTier,
    isCustomGenerated: false,
    variantIndex: 0
  }));
};

// Genera un NUOVO set di domande coerente con il livello selezionato (Base=3, Intermedio=4, Avanzato=5),
// mantenendo l'allineamento con i gruppi concettuali della rubrica e la regola Anti-Spoiler Triage.
window.generateVariantQuestionsForTier = function(clinicalCase, mode) {
  if (!clinicalCase) return null;
  const tierKey = window.getCaseTierKey(clinicalCase, mode);
  const cacheKey = `${clinicalCase.id}__${tierKey}`;
  VARIANT_COUNTER_BY_CASE_TIER[cacheKey] = (VARIANT_COUNTER_BY_CASE_TIER[cacheKey] || 0) + 1;
  const variantNum = VARIANT_COUNTER_BY_CASE_TIER[cacheKey];

  const baseData = window.getOriginalCaseTierData(clinicalCase, tierKey);
  if (!baseData) return null;

  const examList = (clinicalCase.examTags || Object.keys(clinicalCase.instrumentalReports || {})).join(', ') || 'referti strumentali';
  const primaryExam = (clinicalCase.examTags && clinicalCase.examTags[0]) || examList;
  const ptInitials = clinicalCase.patient?.name || 'M.R.';
  const ptAge = clinicalCase.patient?.age ? `${clinicalCase.patient.age} anni` : 'in esame';
  const subject = clinicalCase.subject || 'Logopedia Clinica';
  const rawFocus = String(clinicalCase.topic || clinicalCase.title || `quadro clinico di ${subject}`)
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\.$/, '')
    .trim();
  const diffLabel = baseData.difficulty || (tierKey === 'base' ? 'Base' : tierKey === 'intermedio' ? 'Intermedio' : 'Avanzato');

  const variantTemplatesByTierAndQ = {
    base: {
      // Q1 Base: Lettura del dato / segno principale (guidata, breve, 1 solo obiettivo)
      1: [
        {
          domanda: `Concentrandoti sul referto di ${primaryExam} del paziente ${ptInitials}, quale dato o parametro principale risulta alterato rispetto ai valori normali?`,
          suggerimento: `Osserva i valori numerici o i segni evidenziati in ${primaryExam} e confrontali con l'intervallo fisiologico.`
        },
        {
          domanda: `Esaminando i tracciati di ${examList} nella cartella di ${ptInitials}, quale segno strumentale principale caratterizza il quadro?`,
          suggerimento: `Individua nella scheda Referti l'indice quantitativo che si discosta dalla soglia di riferimento.`
        },
        {
          domanda: `Nella valutazione strumentale (${primaryExam}) di ${ptInitials}, quale reperto oggettivo documenta direttamente l'alterazione funzionale?`,
          suggerimento: `Leggi il prospetto dei parametri di ${primaryExam} e identifica il dato patologico cardine.`
        }
      ],
      // Q2 Base: Meccanismo o causa essenziale (guidata, breve, 1 solo obiettivo)
      2: [
        {
          domanda: `Partendo dall'anamnesi e dall'esame clinico di ${ptInitials} (${ptAge}), quale struttura anatomica o meccanismo essenziale causa ${rawFocus}?`,
          suggerimento: `Individua il distretto anatomico o il nervo cranico responsabile della funzione alterata in ${ptInitials}.`
        },
        {
          domanda: `Osservando i sintomi principali riferiti da ${ptInitials}, quale meccanismo fisiopatologico spiega direttamente il disturbo?`,
          suggerimento: `Collega il sintomo principale descritto in anamnesi con la struttura anatomo-funzionale coinvolta.`
        },
        {
          domanda: `Sulla base dei rilievi al bedside di ${ptInitials}, quale alterazione anatomo-funzionale è all'origine di ${rawFocus}?`,
          suggerimento: `Focalizzati sull'effettore muscolare, nervoso o recettoriale coinvolto nel quadro di ${ptInitials}.`
        }
      ],
      // Q3 Base: Primo passo operativo (formulazione neutra Anti-Spoiler Triage)
      3: [
        {
          domanda: `Alla luce dei dati principali di ${ptInitials}, qual è la condotta iniziale più appropriata tra presa in carico, approfondimento o invio specialistico, e perché?`,
          suggerimento: `Valuta se il quadro consente di avviare subito indicazioni riabilitative o richiede prima una valutazione medico-chirurgica.`
        },
        {
          domanda: `Considerando il quadro clinico e strumentale (${primaryExam}) di ${ptInitials}, quale primo passo operativo adotti tra avvio del percorso, approfondimento o invio, e con quale indicazione iniziale?`,
          suggerimento: `Verifica la presenza di eventuali priorità mediche prima di definire la prima misura operativa per ${ptInitials}.`
        },
        {
          domanda: `Sulla base dei reperti di ${ptInitials}, quale orientamento operativo iniziale scegli (presa in carico, approfondimento o invio specialistico) e quale prima indicazione pratica fornisci?`,
          suggerimento: `Motiva sinteticamente la condotta iniziale più sicura e appropriata per il paziente ${ptInitials}.`
        }
      ]
    },
    intermedio: {
      // Q1 Intermedio: Inquadramento clinico-funzionale
      1: [
        {
          domanda: `Come si correlano i sintomi riferiti da ${ptInitials} (${ptAge}) con i segni funzionali rilevati all'esame clinico al bedside?`,
          suggerimento: `Collega la storia clinica con le evidenze semeiologiche emerse alla valutazione funzionale diretta.`
        },
        {
          domanda: `Quale inquadramento clinico-funzionale emerge dall'integrazione tra il decorso anamnestico e l'osservazione al bedside di ${ptInitials}?`,
          suggerimento: `Metti in relazione i sintomi principali di ${ptInitials} con i meccanismi fisiologici esplorati al letto del paziente.`
        },
        {
          domanda: `In che modo i rilievi obiettivi di ${ptInitials} spiegano sul piano fisiopatologico l'impatto funzionale di ${rawFocus}?`,
          suggerimento: `Analizza il nesso causa-effetto tra il deficit anatomo-funzionale e la sintomatologia riportata in cartella.`
        }
      ],
      // Q2 Intermedio: Valutazione e approfondimento
      2: [
        {
          domanda: `Come integri gli esiti dei referti strumentali (${examList}) nell'inquadramento valutativo del paziente ${ptInitials}?`,
          suggerimento: `Incrocia i valori quantitativi dei diversi esami in cartella con il quadro clinico-funzionale.`
        },
        {
          domanda: `Quali informazioni cliniche dirimenti forniscono i tracciati di ${examList} rispetto alla sola osservazione al bedside di ${ptInitials}?`,
          suggerimento: `Confronta i parametri strumentali registrati con i rilievi clinici per precisare sede ed entità del disturbo.`
        },
        {
          domanda: `In che modo la combinazione dei reperti di ${examList} definisce il profilo funzionale di ${ptInitials}?`,
          suggerimento: `Valuta sia i parametri alterati sia quelli conservati nella batteria strumentale eseguita.`
        }
      ],
      // Q3 Intermedio: Gestione e obiettivo prioritario (neutra Anti-Spoiler Triage)
      3: [
        {
          domanda: `Collegando quadro clinico e reperti di ${examList} per ${ptInitials}, qual è la condotta iniziale più appropriata tra presa in carico, approfondimento o invio specialistico, e quale obiettivo prioritario definisci?`,
          suggerimento: `Bilancia gli esiti strumentali con i criteri di sicurezza e appropriatezza clinica per motivare la scelta operativa.`
        },
        {
          domanda: `Sulla base della valutazione complessiva di ${ptInitials}, motiva la linea gestionale prioritaria (intervento riabilitativo, approfondimento o invio) e le prime misure operative.`,
          suggerimento: `Giustifica l'obiettivo prioritario a partire dai meccanismi e dai valori oggettivi documentati in cartella.`
        },
        {
          domanda: `Quale percorso operativo iniziale imposti per ${ptInitials} tra gestione diretta, approfondimento o invio specialistico, e con quale razionale funzionale?`,
          suggerimento: `Collega la decisione operativa alle evidenze emerse in ${primaryExam} e all'esame clinico.`
        }
      ],
      // Q4 Intermedio: Limiti e fattori di rischio
      4: [
        {
          domanda: `Quali limiti biomeccanici, precauzioni o fattori di rischio devono essere considerati nella gestione clinica del paziente ${ptInitials}?`,
          suggerimento: `Individua le condizioni cliniche o funzionali della cartella che impongono cautele specifiche o monitoraggio mirato.`
        },
        {
          domanda: `Quali fattori di rischio clinici o errori gestionali occorre prevenire nel caso di ${ptInitials} alla luce dei reperti di ${examList}?`,
          suggerimento: `Rifletti sui limiti fisiopatologici del distretto coinvolto e sulle possibili complicanze o compensi disfunzionali.`
        },
        {
          domanda: `Entro quali limiti operativi e di sicurezza va condotta la gestione di ${ptInitials} considerando il quadro di ${rawFocus}?`,
          suggerimento: `Valuta affaticabilità, comorbilità o rischi funzionali associati al quadro documentato.`
        }
      ]
    },
    avanzato: {
      // Q1 Avanzato: Diagnosi differenziale (nessun indizio guidato)
      1: [
        {
          domanda: `Discuti l'inquadramento eziopatogenetico e i criteri di diagnosi differenziale per il quadro presentato da ${ptInitials} (${ptAge}).`,
          suggerimento: ''
        },
        {
          domanda: `Quali meccanismi fisiopatologici spiegano i reperti di ${ptInitials} e quali condizioni mimetiche vanno escluse in diagnosi differenziale?`,
          suggerimento: ''
        },
        {
          domanda: `Formula la diagnosi differenziale funzionale per ${ptInitials}, giustificando gli elementi clinici che orientano verso la sede lesionale specifica.`,
          suggerimento: ''
        }
      ],
      // Q2 Avanzato: Red flags e indicatori critici (neutra Anti-Spoiler Triage, nessun indizio guidato)
      2: [
        {
          domanda: `Valuta l'eventuale presenza di red flags nella cartella di ${ptInitials} e motiva la condotta prioritaria più appropriata tra presa in carico, approfondimento o invio specialistico.`,
          suggerimento: ''
        },
        {
          domanda: `Analizza gli indicatori critici e di sicurezza nel caso di ${ptInitials}, giustificando sul piano clinico e deontologico la condotta operativa immediata.`,
          suggerimento: ''
        },
        {
          domanda: `Quali criteri di rischio clinico guidano la decisione iniziale per ${ptInitials} tra gestione riabilitativa, approfondimento diagnostico o invio specialistico?`,
          suggerimento: ''
        }
      ],
      // Q3 Avanzato: Interpretazione strumentale complessa (nessun indizio guidato)
      3: [
        {
          domanda: `Fornisci un'interpretazione integrata e quantitativa della batteria strumentale (${examList}) eseguita su ${ptInitials}.`,
          suggerimento: ''
        },
        {
          domanda: `Analizza criticamente le concordanze e le dissociazioni tra i parametri registrati in ${examList} nel paziente ${ptInitials}.`,
          suggerimento: ''
        },
        {
          domanda: `Come spieghi sul piano anatomo-fisiologico e fisico-strumentale il profilo multiparametrico documentato in ${examList} per ${ptInitials}?`,
          suggerimento: ''
        }
      ],
      // Q4 Avanzato: Strategia e controindicazioni (nessun indizio guidato)
      4: [
        {
          domanda: `Definisci la strategia d'intervento per ${ptInitials}, motivando sul piano neurofisiologico le scelte indicate e specificando le manovre controindicate.`,
          suggerimento: ''
        },
        {
          domanda: `Quale razionale guida la selezione delle tecniche o indicazioni gestionali per ${ptInitials} e quali approcci risulterebbero inefficaci o iatrogeni?`,
          suggerimento: ''
        },
        {
          domanda: `Imposta il piano strategico per ${ptInitials}, argomentando indicazioni, limiti biomeccanici ed esplicite controindicazioni operative.`,
          suggerimento: ''
        }
      ],
      // Q5 Avanzato: Gestione multidisciplinare e follow-up (nessun indizio guidato)
      5: [
        {
          domanda: `Come strutturi la gestione multidisciplinare e quali indicatori quantitativi di follow-up (${examList}) adotti per monitorare l'evoluzione di ${ptInitials}?`,
          suggerimento: ''
        },
        {
          domanda: `Definisci il coordinamento interprofessionale e le soglie oggettive di rivalutazione a distanza per verificare l'esito clinico in ${ptInitials}.`,
          suggerimento: ''
        },
        {
          domanda: `Quale piano di sorveglianza multidisciplinare e di follow-up strumentale imposti per ${ptInitials} in funzione della prognosi e di eventuali recidive o complicanze?`,
          suggerimento: ''
        }
      ]
    }
  };

  const count = baseData.count || (tierKey === 'base' ? 3 : tierKey === 'intermedio' ? 4 : 5);
  const origQuestions = (baseData.questions || []).slice(0, count);
  const tierTemplates = variantTemplatesByTierAndQ[tierKey] || variantTemplatesByTierAndQ.base;

  const newQuestions = origQuestions.map((qObj, idx) => {
    const qNum = idx + 1;
    const templates = tierTemplates[qNum] || tierTemplates[3] || [];
    const pickedVariant = templates.length > 0
      ? templates[(variantNum - 1) % templates.length]
      : {
          domanda: String(qObj.domanda || qObj.prompt || qObj.text || '').trim(),
          suggerimento: tierKey === 'avanzato' ? '' : (qObj.suggerimento || qObj.hint || '')
        };

    return normalizeQuestionItemToStandardSchema(
      {
        ...qObj,
        argomento: typeof window.getLevelTopicForSlot === 'function'
          ? window.getLevelTopicForSlot(tierKey, idx, count)
          : (qObj.argomento || qObj.badge || qObj.topic),
        domanda: pickedVariant.domanda,
        prompt: pickedVariant.domanda,
        suggerimento: pickedVariant.suggerimento
      },
      idx,
      count,
      clinicalCase,
      diffLabel
    );
  });

  const newTierData = {
    ...baseData,
    count: count,
    questions: newQuestions,
    isCustomGenerated: true,
    variantIndex: variantNum
  };

  window.savePersistedTierQuestions(clinicalCase.id, tierKey, newTierData);
  if (window.AITutorClient && typeof window.AITutorClient.setCachedQuestions === 'function') {
    window.AITutorClient.setCachedQuestions(clinicalCase.id, tierKey, newQuestions);
  }
  return newTierData;
};

// Restituisce il set di domande per (clinicalCase, mode) mantenendolo FISSO per tutto il tentativo in corso.
window.getCaseTierData = function(clinicalCase, mode) {
  if (!clinicalCase) return null;
  const tierKey = window.getCaseTierKey(clinicalCase, mode);
  const existing = window.getPersistedTierQuestions(clinicalCase.id, tierKey);
  if (existing && Array.isArray(existing.questions) && existing.questions.length > 0) {
    return existing;
  }
  const initialData = window.getOriginalCaseTierData(clinicalCase, tierKey);
  if (initialData) {
    window.savePersistedTierQuestions(clinicalCase.id, tierKey, initialData);
  }
  return initialData;
};

// Inizializza c.tiers, normalizza le iniziali puntate dei pazienti, pulisce testi triage e imposta questions/rubric per ciascun caso
if (window.CLINICAL_CASES_DB && Array.isArray(window.CLINICAL_CASES_DB)) {
  window.CLINICAL_CASES_DB.forEach(c => {
    if (c.patient && c.patient.name) {
      c.patient.name = String(c.patient.name)
        .trim()
        .split(/[\s\-]+/)
        .filter(Boolean)
        .map(part => (part.endsWith('.') ? part.toUpperCase() : `${part.charAt(0).toUpperCase()}.`))
        .join('');
    }
    if (c.unlockedTherapeuticGoal && typeof window.sanitizeUiTriageText === 'function') {
      c.unlockedTherapeuticGoal = window.sanitizeUiTriageText(c.unlockedTherapeuticGoal);
    }
    if (window.TIERS_BY_CASE && window.TIERS_BY_CASE[c.id]) {
      c.tiers = {
        base: window.remapTierSlotsToLevelSchema(window.TIERS_BY_CASE[c.id].base, 'base', c),
        intermedio: window.remapTierSlotsToLevelSchema(window.TIERS_BY_CASE[c.id].intermedio, 'intermedio', c),
        avanzato: window.remapTierSlotsToLevelSchema(window.TIERS_BY_CASE[c.id].avanzato, 'avanzato', c)
      };
      const defTierKey = window.getCaseTierKey(c, 'auto');
      const defData = window.getCaseTierData(c, defTierKey);
      if (defData) {
        c.defaultQuestionCount = defData.count;
        c.questions = defData.questions;
        c.rubric = defData.rubric;
      }
    }
  });
}
