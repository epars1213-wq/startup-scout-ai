import type { Competitor, EvidenceSource, Opportunity, StartupReport, WatchlistItem } from "@/lib/types";

const evidence = (title: string, snippet: string, sourceType: EvidenceSource["sourceType"] = "mock"): EvidenceSource => ({
  title,
  snippet,
  sourceType,
  isMock: true
});

const baseEvidence = [
  evidence("Research Signal: wiederkehrende Suchanfragen", "Mehrere Suchtreffer deuten auf manuelle Workflows, Preisunsicherheit und fehlende Spezialisierung hin.", "web"),
  evidence("Community Signal: Beschwerdemuster", "Research-Threads zeigen Frust ueber Zeitverlust, fehlende Transparenz und zu viele Tool-Brueche.", "reddit"),
  evidence("Competition Signal: offene Luecke", "Bestehende Anbieter loesen Teilprobleme, aber liefern keine fokussierte End-to-End-Erfahrung.", "competitor")
];

const score = (
  demand: number,
  pain: number,
  gap: number,
  monetization: number,
  feasibility: number,
  fit: number,
  explanation: string
) => ({
  demand: { label: "Nachfrage", max: 20, value: demand, explanation, confidence: "mittel" as const, evidence: baseEvidence },
  painIntensity: { label: "Schmerzintensitaet", max: 20, value: pain, explanation: "Der Schmerz ist operativ, wiederkehrend und erzeugt messbare Kosten oder verlorene Zeit.", confidence: "mittel" as const, evidence: baseEvidence },
  competitionGap: { label: "Wettbewerbsluecke", max: 20, value: gap, explanation: "Es gibt Alternativen, aber die Positionierung ist breit, teuer oder zu wenig auf den Nischenworkflow zugeschnitten.", confidence: "mittel" as const, evidence: baseEvidence },
  monetization: { label: "Monetarisierung", max: 15, value: monetization, explanation: "Die Zielgruppe kann den Nutzen in Zeitersparnis, hoehere Abschlussquote oder geringere Prozesskosten uebersetzen.", confidence: "mittel" as const, evidence: baseEvidence },
  mvpFeasibility: { label: "MVP-Machbarkeit", max: 15, value: feasibility, explanation: "Ein erster testbarer Workflow ist mit Standard-APIs, Datenmodell und klarer UI in wenigen Wochen realistisch.", confidence: "hoch" as const, evidence: baseEvidence },
  founderFit: { label: "Founder-Fit", max: 10, value: fit, explanation: "Guter Fit fuer Gruender mit Zugang zur Nische, schneller Interviewdisziplin und AI/Product-Kompetenz.", confidence: "niedrig" as const, evidence: baseEvidence }
});

const total = (breakdown: ReturnType<typeof score>) =>
  Object.values(breakdown).reduce((sum, item) => sum + item.value, 0);

const opportunitiesBase = [
  {
    id: "ranjero-dealscout-ai",
    title: "Ranjero DealScout AI",
    shortPitch: "KI-gestuetztes Deal-Ranking fuer Schweizer Wiederverkaufschancen.",
    industry: "Re-Commerce",
    targetCustomer: "Reseller, Nebenverdienst-Gruender, Secondhand-Haendler",
    customerType: "B2C" as const,
    model: "SaaS" as const,
    country: "Schweiz",
    budgetRequired: "CHF 3'000-8'000",
    technicalDifficulty: "mittel" as const,
    monetizationType: "Abo + Deal-Credits",
    competitionLevel: "mittel" as const,
    timeToMvp: "4-6 Wochen",
    trendSignal: "Secondhand, Inflation und AI-Preisvergleich treiben Suchinteresse.",
    problem: "Reseller verschwenden Zeit mit schlechten Angeboten und unsicheren Margen.",
    whyWeak: "Generische Marktplatz-Suchen liefern Preise, aber keine Risiko-, Marge- und Liquiditaetsbewertung.",
    willingnessToPay: "CHF 19-59/Monat, wenn Deal-Qualitaet und Zeitersparnis sichtbar sind.",
    suggestedPricing: "Free Scan, Pro CHF 29/Monat, Power Seller CHF 79/Monat.",
    verdict: "Test" as const,
    scoreBreakdown: score(16, 15, 14, 11, 12, 7, "Aktive Kleinanzeigen und wiederkehrende Preisfragen zeigen klare Nachfrage.")
  },
  {
    id: "startup-scout-ai",
    title: "Startup Scout AI",
    shortPitch: "Bloomberg Terminal fuer Startup-Opportunities mit transparentem Scoring.",
    industry: "Founder Intelligence",
    targetCustomer: "Gruender, Studios, Angel-Investoren",
    customerType: "B2B" as const,
    model: "SaaS" as const,
    country: "DACH",
    budgetRequired: "CHF 5'000-15'000",
    technicalDifficulty: "mittel" as const,
    monetizationType: "Pro-Seat + Reports",
    competitionLevel: "mittel" as const,
    timeToMvp: "5-7 Wochen",
    trendSignal: "AI-Founder-Tools wachsen, aber belastbare Validierung bleibt knapp.",
    problem: "Gruender sehen zu viele Ideen und zu wenig priorisierte Signale.",
    whyWeak: "Idea-Generatoren liefern Output ohne Evidenz, Kontext und Handlungsplan.",
    willingnessToPay: "CHF 49-199/Monat fuer Studios und ernsthafte Founder.",
    suggestedPricing: "Solo CHF 49, Studio CHF 199, Investor CHF 499/Monat.",
    verdict: "Build" as const,
    scoreBreakdown: score(18, 17, 15, 13, 11, 8, "Hohe Nachfrage nach AI-gestuetzter Recherche, aber der Markt braucht Vertrauen und Transparenz.")
  },
  {
    id: "pv-offer-generator",
    title: "PV Offer Generator fuer Schweizer Solarinstallateure",
    shortPitch: "Schnelle, konsistente Solarofferten aus Kundenangaben und Dachparametern.",
    industry: "Solar / Handwerk",
    targetCustomer: "Kleine und mittlere Solarinstallateure",
    customerType: "B2B" as const,
    model: "SaaS" as const,
    country: "Schweiz",
    budgetRequired: "CHF 8'000-20'000",
    technicalDifficulty: "hoch" as const,
    monetizationType: "Abo pro Betrieb",
    competitionLevel: "mittel" as const,
    timeToMvp: "6-10 Wochen",
    trendSignal: "PV-Nachfrage bleibt hoch, Fachkraeftemangel erhoeht Druck auf Angebotsprozesse.",
    problem: "Kleine Solarinstallateure verlieren Stunden mit Angebotsvorbereitung.",
    whyWeak: "ERP- und Planungssoftware ist oft schwergewichtig; Excel ist fehleranfaellig.",
    willingnessToPay: "CHF 99-299/Monat, wenn Offerten schneller und professioneller werden.",
    suggestedPricing: "Starter CHF 99, Team CHF 249, Setup-Service CHF 1'500.",
    verdict: "Build" as const,
    scoreBreakdown: score(18, 18, 16, 13, 9, 8, "Klares B2B-Zeitproblem mit direkter Zahlungsbereitschaft.")
  },
  {
    id: "reddit-pain-point-miner",
    title: "Reddit Pain Point Miner",
    shortPitch: "Nischenbeschwerden aus Reddit, Foren und Reviews in Opportunity-Cluster verwandeln.",
    industry: "Market Research",
    targetCustomer: "Founder, Marketer, Product Manager",
    customerType: "B2B" as const,
    model: "SaaS" as const,
    country: "Global",
    budgetRequired: "CHF 2'000-6'000",
    technicalDifficulty: "mittel" as const,
    monetizationType: "Credits + Abo",
    competitionLevel: "hoch" as const,
    timeToMvp: "3-5 Wochen",
    trendSignal: "Social listening wird vertikaler und AI-native.",
    problem: "Teams lesen unstrukturiert durch Threads und verpassen Muster.",
    whyWeak: "Social-Listening-Suites sind teuer und nicht founder-fokussiert.",
    willingnessToPay: "CHF 29-99/Monat fuer Recherche-Sprints.",
    suggestedPricing: "20 Scans gratis, Pro CHF 39, Team CHF 129.",
    verdict: "Test" as const,
    scoreBreakdown: score(15, 14, 11, 10, 13, 7, "Viele Suchsignale, aber hoher Wettbewerb und API-Abhaengigkeiten.")
  },
  {
    id: "handyman-ranger",
    title: "Handyman Ranger fuer Vermieter",
    shortPitch: "Schadensmeldungen, Handwerkerkoordination und Mieterkommunikation in einem Workflow.",
    industry: "PropTech",
    targetCustomer: "Private Vermieter und kleine Verwaltungen",
    customerType: "B2B" as const,
    model: "Service" as const,
    country: "DACH",
    budgetRequired: "CHF 5'000-12'000",
    technicalDifficulty: "mittel" as const,
    monetizationType: "Abo + Vermittlungsgebuehr",
    competitionLevel: "mittel" as const,
    timeToMvp: "5-8 Wochen",
    trendSignal: "Kleine Vermieter suchen einfache digitale Prozesse ohne Enterprise-Software.",
    problem: "Reparaturen werden ueber WhatsApp, E-Mail und Telefon chaotisch koordiniert.",
    whyWeak: "Enterprise-Tools sind zu gross, Handwerkerplattformen decken Kommunikation nicht sauber ab.",
    willingnessToPay: "CHF 15-49/Einheit/Monat oder Erfolgsgebuehr.",
    suggestedPricing: "Free fuer 1 Objekt, Pro CHF 39/Monat, Vermittlung 8%.",
    verdict: "Test" as const,
    scoreBreakdown: score(14, 16, 14, 11, 10, 6, "Fragmentierter Markt mit starkem operativem Schmerz.")
  },
  {
    id: "stackscout-founders",
    title: "StackScout fuer Gruender",
    shortPitch: "Empfiehlt schlanke Tech-Stacks, Tools und Architekturpfade fuer neue SaaS-Ideen.",
    industry: "Developer Tools",
    targetCustomer: "Non-technical Founder und Solo-Builder",
    customerType: "B2C" as const,
    model: "App" as const,
    country: "Global",
    budgetRequired: "CHF 1'500-4'000",
    technicalDifficulty: "niedrig" as const,
    monetizationType: "One-off Reports + Affiliate",
    competitionLevel: "mittel" as const,
    timeToMvp: "2-4 Wochen",
    trendSignal: "No-code, AI-Coding und Tool-Wildwuchs fuehren zu Entscheidungsstress.",
    problem: "Founder ueberbauen frueh oder waehlen Tools, die spaeter blockieren.",
    whyWeak: "Blogposts und Toollisten sind nicht projektspezifisch genug.",
    willingnessToPay: "CHF 19-99 pro Plan, mehr bei konkreter Umsetzungshilfe.",
    suggestedPricing: "Report CHF 29, Pro CHF 15/Monat, Setup-Review CHF 199.",
    verdict: "Watch" as const,
    scoreBreakdown: score(12, 12, 13, 8, 14, 7, "Guter MVP, aber Zahlungsbereitschaft muss klar getestet werden.")
  },
  {
    id: "investly-startup-radar",
    title: "Investly Startup Radar fuer Investoren",
    shortPitch: "Fruehe Startup- und Marktsignale fuer Angel- und Micro-VC-Deals.",
    industry: "Investor Intelligence",
    targetCustomer: "Angel-Investoren, Micro-VCs, Family Offices",
    customerType: "B2B" as const,
    model: "SaaS" as const,
    country: "Europa",
    budgetRequired: "CHF 10'000-25'000",
    technicalDifficulty: "hoch" as const,
    monetizationType: "Premium Subscription",
    competitionLevel: "hoch" as const,
    timeToMvp: "8-12 Wochen",
    trendSignal: "Investoren suchen differenzierte Datenquellen jenseits von Pitch-Decks.",
    problem: "Fruehe Marktbewegungen und Founder-Signale sind schwer systematisch zu beobachten.",
    whyWeak: "Datenanbieter sind teuer und oft auf spaetere Firmenphasen optimiert.",
    willingnessToPay: "CHF 300-1'000/Monat bei belastbaren Signalen.",
    suggestedPricing: "Radar CHF 299, Pro CHF 799, Custom Feeds auf Anfrage.",
    verdict: "Watch" as const,
    scoreBreakdown: score(15, 13, 10, 14, 7, 5, "Attraktive Zahlungsbereitschaft, aber Datenqualitaet ist der harte Teil.")
  },
  {
    id: "spesenfix",
    title: "SpesenFix fuer Beleg- und Spesenextraktion",
    shortPitch: "Schweizer KMU-Spesen per Foto extrahieren, kategorisieren und exportieren.",
    industry: "FinOps",
    targetCustomer: "KMU, Treuhaender, Aussendienstteams",
    customerType: "B2B" as const,
    model: "SaaS" as const,
    country: "Schweiz",
    budgetRequired: "CHF 4'000-10'000",
    technicalDifficulty: "mittel" as const,
    monetizationType: "Abo pro Nutzer",
    competitionLevel: "hoch" as const,
    timeToMvp: "4-6 Wochen",
    trendSignal: "Belegautomatisierung ist etabliert, aber lokale Workflows bleiben fragmentiert.",
    problem: "Spesen sammeln sich in E-Mails, Fotos und Papierbelegen.",
    whyWeak: "Breite Buchhaltungstools sind nicht immer schnell fuer einfache Teams.",
    willingnessToPay: "CHF 6-15/Nutzer/Monat.",
    suggestedPricing: "Team CHF 49/Monat inkl. 10 Nutzer, Treuhaender-Paket CHF 199.",
    verdict: "Watch" as const,
    scoreBreakdown: score(13, 14, 8, 10, 12, 6, "Klarer Schmerz, aber differenzierte Positionierung noetig.")
  },
  {
    id: "rentlink-tenant-references",
    title: "RentLink fuer Mietreferenzen",
    shortPitch: "Strukturierte Mietreferenzen und Dokumentenpruefung fuer private Vermieter.",
    industry: "PropTech",
    targetCustomer: "Private Vermieter, kleine Verwaltungen, Mieter",
    customerType: "B2B2C" as const,
    model: "Marketplace" as const,
    country: "Schweiz",
    budgetRequired: "CHF 6'000-15'000",
    technicalDifficulty: "hoch" as const,
    monetizationType: "Transaktionsgebuehr",
    competitionLevel: "mittel" as const,
    timeToMvp: "6-9 Wochen",
    trendSignal: "Wohnungsbewerbungen bleiben papierlastig und vertrauenssensibel.",
    problem: "Vermieter pruefen Bewerbungen manuell, Mieter geben dieselben Dokumente mehrfach ab.",
    whyWeak: "Immobilienportale decken den Vertrauensprozess nur teilweise ab.",
    willingnessToPay: "CHF 10-40 pro gepruefter Bewerbung.",
    suggestedPricing: "Bewerbungscheck CHF 19, Vermieterpaket CHF 49/Monat.",
    verdict: "Test" as const,
    scoreBreakdown: score(14, 15, 13, 10, 8, 5, "Starker Prozessschmerz, aber Datenschutz und Vertrauen muessen sehr sauber sein.")
  },
  {
    id: "mittelstandspilot",
    title: "MittelstandsPilot fuer AI-Onboarding in KMU",
    shortPitch: "Gefuehrte AI-Einfuehrung mit Use-Case-Priorisierung, Schulung und Governance.",
    industry: "AI Enablement",
    targetCustomer: "KMU-Geschaeftsfuehrer und Bereichsleiter",
    customerType: "B2B" as const,
    model: "Service" as const,
    country: "DACH",
    budgetRequired: "CHF 3'000-12'000",
    technicalDifficulty: "niedrig" as const,
    monetizationType: "Beratung + SaaS-Light",
    competitionLevel: "mittel" as const,
    timeToMvp: "3-5 Wochen",
    trendSignal: "KMU wollen AI nutzen, aber brauchen sichere, praktische Startpunkte.",
    problem: "AI-Initiativen bleiben in Workshops stecken oder werden ohne Governance ausprobiert.",
    whyWeak: "Beratung ist oft teuer; Toolanbieter verkaufen Features statt Umsetzung.",
    willingnessToPay: "CHF 2'000-8'000 fuer Pilotpakete plus laufende Begleitung.",
    suggestedPricing: "Pilot CHF 3'500, Retainer CHF 900/Monat, Toolkit CHF 99/Monat.",
    verdict: "Build" as const,
    scoreBreakdown: score(17, 16, 15, 13, 13, 8, "Hohe Aktualitaet, klare B2B-Zahlungsbereitschaft und schneller Service-MVP.")
  }
];

export const opportunities: Opportunity[] = opportunitiesBase.map((item) => ({
  ...item,
  score: total(item.scoreBreakdown),
  existingAlternatives: ["Excel/Notion-Workarounds", "Generische AI-Chatbots", "Breite SaaS-Suiten", "Manuelle Recherche"],
  mvpFeatures: ["Opportunity- oder Fall-Erfassung", "Market Signal Research", "Transparentes Scoring", "Report-Export", "Watchlist mit naechster Aktion"],
  estimatedTimeline: item.timeToMvp,
  marketingChannels: ["LinkedIn Outbound", "Nischen-Communities", "Experteninterviews", "Partner mit Zielgruppenzugang"],
  first100CustomersPlan: ["20 Problem-Interviews in der Nische", "10 Concierge-Analysen manuell liefern", "Landing Page mit klarer Outcome-Wette", "LinkedIn-Posts mit echten Before/After-Beispielen", "Pilotangebot mit enger Feedback-Schleife"],
  risks: ["Datenqualitaet kann falsch interpretiert werden", "API-Abhaengigkeiten und ToS-Limits", "Nische koennte kleiner sein als Suchsignale vermuten", "Vertrauen sinkt, wenn Score nicht erklaert wird"],
  legalNotes: ["Keine Rechts-, Steuer- oder Anlageberatung", "Datenschutz bei personenbezogenen Quellen pruefen", "Web- und Plattformdaten nur gemaess Nutzungsbedingungen verwenden"],
  tags: [item.industry, item.customerType, item.country],
  discoveredAt: "2026-06-30"
}));

export const competitors: Competitor[] = [
  {
    id: "gummysearch",
    opportunityId: "reddit-pain-point-miner",
    name: "GummySearch",
    website: "https://gummysearch.com",
    pricing: "ab ca. USD 29/Monat",
    targetAudience: "Founder und Marketer",
    strengths: ["Reddit-fokussierte Recherche", "Gute Nischenansicht"],
    weaknesses: ["Weniger Opportunity-Scoring", "Nicht DACH-lokalisiert"],
    marketPosition: "Spezialisierter Research-Anbieter",
    opportunityGap: "Deutschsprachige Signale, Scoring und MVP-Planung kombinieren.",
    isMock: true
  },
  {
    id: "perplexity",
    opportunityId: "startup-scout-ai",
    name: "Perplexity",
    website: "https://www.perplexity.ai",
    pricing: "Free/Pro",
    targetAudience: "Breite Wissensarbeit",
    strengths: ["Schnelle Webantworten", "Quellenorientierung"],
    weaknesses: ["Keine Opportunity-Datenbank", "Kein gruenderspezifisches Scoring"],
    marketPosition: "Horizontaler AI-Answer-Anbieter",
    opportunityGap: "Strukturiertes Founder-Terminal mit Watchlist, Scorehistorie und Reports.",
    isMock: true
  },
  {
    id: "hubspot-startups",
    opportunityId: "startup-scout-ai",
    name: "HubSpot for Startups",
    website: "https://www.hubspot.com/startups",
    pricing: "Rabattierte SaaS-Pakete",
    targetAudience: "Startups im Go-to-Market",
    strengths: ["Starke CRM-Distribution", "Bekannte Marke"],
    weaknesses: ["Validiert keine neuen Geschaeftsideen", "Kein Marktsignal-Scoring"],
    marketPosition: "GTM-Plattform",
    opportunityGap: "Vor CRM-Bedarf ansetzen: Idee priorisieren, testen, Report erzeugen.",
    isMock: true
  }
];

export const watchlistItems: WatchlistItem[] = [
  {
    id: "watch-1",
    opportunityId: "startup-scout-ai",
    status: "MVP geplant",
    notes: "Scoring-Erklaerbarkeit und Report-Speicherung zuerst testen.",
    score: 82,
    lastCheckedDate: "2026-06-30",
    nextAction: "10 Founder-Interviews mit Opportunity-Research-Workflows fuehren.",
    tags: ["Founder", "AI", "Research"]
  },
  {
    id: "watch-2",
    opportunityId: "pv-offer-generator",
    status: "Validierung",
    notes: "Klares Zeitproblem, aber Daten fuer Dach/Komponenten realistisch begrenzen.",
    score: 82,
    lastCheckedDate: "2026-06-30",
    nextAction: "3 Solarinstallateure zu Angebotsprozess und Zahlungsbereitschaft befragen.",
    tags: ["Solar", "Schweiz", "B2B"]
  }
];

export const reports: StartupReport[] = [
  {
    id: "report-1",
    opportunityId: "startup-scout-ai",
    title: "Startup Scout AI - Opportunity Report",
    createdAt: "2026-06-30",
    executiveSummary: "Startup Scout AI adressiert den Mangel an priorisierten, evidenzbasierten Startup-Opportunities.",
    problemValidation: "Founder verlieren Zeit mit generischen Ideenlisten und nicht nachvollziehbaren AI-Ausgaben.",
    marketSignals: "Such-, Community- und Tool-Signale sprechen fuer Bedarf an kuratierten Opportunity-Analysen.",
    competitorAnalysis: "Horizontale AI-Suchtools liefern Antworten, aber kein Founder-spezifisches Scoring und keine Watchlist.",
    monetizationStrategy: "Abo pro Nutzer, Team-Plaene und bezahlte Deep-Dive-Reports.",
    mvpRoadmap: "Dashboard, Scanner, Scoring, Detailseiten, Reports und Watchlist.",
    goToMarketPlan: "Founder-Communities, LinkedIn-Fallstudien, Startup-Studios und Angel-Netzwerke.",
    risks: "Datenqualitaet und falsche Sicherheit durch Scores muessen transparent begrenzt werden.",
    finalVerdict: "Build"
  }
];
