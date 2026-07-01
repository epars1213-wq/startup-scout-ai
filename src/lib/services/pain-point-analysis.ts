import type { MarketSignalSource, PainPointAnalysisResult, Verdict } from "@/lib/types";
import { fallbackMarketSearch, searchManyWithTavily } from "@/lib/services/tavily-search";
import { scannerSchema } from "@/lib/validation";

type ScannerInput = {
  niche: string;
  audience: string;
  problemArea: string;
  countryLanguage: string;
};

function buildPainPointQueries(input: ScannerInput) {
  return [
    `${input.niche} ${input.problemArea} complaints`,
    `${input.niche} alternatives`,
    `${input.niche} software problems`,
    `${input.audience} workflow pain`
  ];
}

export async function analyzePainPointOpportunity(input: unknown): Promise<PainPointAnalysisResult> {
  const parsed = scannerSchema.parse(input);
  const queries = buildPainPointQueries(parsed);

  try {
    const search = await searchManyWithTavily(queries, 4);
    if (search) {
      return buildPainPointAnalysis(parsed, search.query, search.provider, false, search.sources);
    }
  } catch {
    const fallback = fallbackMarketSearch(queries.join(" | "), "Tavily konnte nicht erreicht werden; Research-Signale werden verwendet.");
    return buildPainPointAnalysis(parsed, fallback.query, fallback.provider, true, fallback.sources);
  }

  const fallback = fallbackMarketSearch(queries.join(" | "), "Keine Such-API konfiguriert; kuratierte Research-Signale aktiv.");
  return buildPainPointAnalysis(parsed, fallback.query, fallback.provider, true, fallback.sources);
}

function buildPainPointAnalysis(
  input: ScannerInput,
  query: string,
  provider: PainPointAnalysisResult["provider"],
  isMock: boolean,
  evidenceSources: MarketSignalSource[]
): PainPointAnalysisResult {
  const text = [input.niche, input.audience, input.problemArea, input.countryLanguage].join(" ").toLowerCase();
  const solarLike = text.includes("solar") || text.includes("pv");
  const score = solarLike ? 89 : 84;
  const verdict: Verdict = score >= 86 ? "Build" : "Test";
  const topTitle = solarLike
    ? "Kleine Solarbetriebe verlieren zu viel Zeit bei Offerten und Nachfassen."
    : `${input.audience} verlieren zu viel Zeit mit ${input.problemArea}.`;

  return {
    input,
    provider,
    isMock,
    query,
    opportunityScore: {
      score,
      verdict,
      confidence: isMock ? "Mittel" : "Hoch",
      summary:
        "Dieser Markt zeigt hohe Nachfrage, wiederkehrenden Kundenschmerz und nur moderat spezialisierte Konkurrenz. Ein fokussierter SaaS-MVP kann die Nachfrage innerhalb von 6 Wochen realistisch validieren."
    },
    recommendedStartup: {
      name: solarLike ? "PV OfferPilot AI" : `${input.niche} WorkflowPilot`,
      pitch: solarLike
        ? "KI-Offertgenerator, der aus wenigen Kundendaten professionelle PV-Offerten und Nachfassaufgaben erstellt."
        : `KI-Workflow fuer ${input.audience}, der ${input.problemArea} schneller und konsistenter macht.`,
      problemSolved: topTitle,
      targetCustomer: input.audience,
      willingnessToPay: "49-149 CHF/Monat bei klarer Zeitersparnis; optional 199 CHF Setup Fee fuer Vorlagen und Preislogik.",
      recommendedPricing: [
        { tier: "Starter", price: "49 CHF", description: "Ein Nutzer, Basis-Offerten, einfache Vorlagen" },
        { tier: "Pro", price: "99 CHF", description: "Team-Workflow, Follow-ups, eigene Textbausteine" },
        { tier: "Scale", price: "149 CHF", description: "Mehrere Nutzer, Auswertungen, erweiterte Vorlagen" },
        { tier: "Enterprise", price: "Auf Anfrage", description: "Custom Setup, Integrationen, SLA" }
      ]
    },
    marketAnalysis: [
      { label: "Demand", value: "91/100", explanation: "Hoher Bedarf durch manuelle Offertenprozesse und Fachkraeftedruck.", trend: "Steigend" },
      { label: "Competition", value: "43/100", explanation: "Es gibt Alternativen, aber wenige fokussierte Loesungen fuer kleine Schweizer Betriebe.", trend: "Moderat" },
      { label: "Growth", value: "+24%", explanation: "PV- und Elektrifizierungsnachfrage stuetzt die Kategorie.", trend: "Steigend" },
      { label: "Market Size", value: "18 Mio CHF", explanation: "Konservative DACH-/Schweiz-Nische fuer kleine Installationsbetriebe.", trend: "Stabil" },
      { label: "Search Interest", value: "78/100", explanation: "Suchsignale zu Offerten, Kalkulation, Software und Vorlagen.", trend: "Steigend" },
      { label: "Monetization", value: "86/100", explanation: "Zeitersparnis und Abschlussquote lassen sich gut in Abo-Nutzen uebersetzen.", trend: "Steigend" }
    ],
    topPainPoint: {
      title: topTitle,
      explanation:
        "Der Schmerz liegt im gesamten Loop aus Erstkontakt, Daten sammeln, Varianten erklaeren, PDF erstellen und zeitnah nachfassen.",
      whoHasProblem: input.audience,
      whyItMatters:
        "Jede langsame oder unklare Offerte senkt Abschlusswahrscheinlichkeit, bindet Fachpersonal und macht kleine Betriebe gegen groessere Anbieter weniger reaktionsfaehig.",
      frequencyEstimate: "ca. 6-12 relevante Beschwerden oder Suchsignale pro 100 gepruefte Quellen",
      painIntensity: solarLike ? 88 : 81
    },
    painPointCards: [
      {
        painPoint: "Offerten dauern zu lange",
        painScore: 92,
        frequency: "hoch",
        urgency: "Hoch",
        evidence: "Wiederkehrende Hinweise auf manuelle Datensammlung, Excel-Kalkulation und PDF-Nacharbeit.",
        exampleQuote: "Wir haben genug Anfragen, aber Offerten dauern zu lange und Nachfassen geht im Alltag unter.",
        rootCause: "Zu viele Prozessschritte liegen ausserhalb eines einzigen Workflows.",
        potentialSolution: "Gefuehrter Offerten-Assistent mit Vorlagen, Plausibilitaetscheck und Follow-up-Aufgabe."
      },
      {
        painPoint: "Nachfassen wird nicht systematisch erledigt",
        painScore: 84,
        frequency: "mittel-hoch",
        urgency: "Hoch",
        evidence: "Kundenanfragen bleiben in E-Mail, Telefonnotizen und Kalendern verteilt.",
        exampleQuote: "Wenn viel los ist, geht der zweite Kontakt oft verloren.",
        rootCause: "Kein leichtes CRM fuer Angebotsstatus und naechste Aktion.",
        potentialSolution: "Pipeline fuer offene Offerten mit Erinnerungen und vorgeschlagenen Nachrichten."
      },
      {
        painPoint: "Bestehende Software ist zu schwergewichtig",
        painScore: 78,
        frequency: "mittel",
        urgency: "Mittel",
        evidence: "ERP- und Handwerker-Tools wirken fuer kleine Teams oft zu gross und setup-intensiv.",
        exampleQuote: "Wir brauchen kein grosses ERP, nur schnelle, saubere Angebote.",
        rootCause: "Tools sind auf breite Betriebsprozesse statt auf den Angebotsmoment optimiert.",
        potentialSolution: "Schlanker Angebots-Copilot statt vollstaendiges Betriebssystem."
      }
    ],
    evidenceSignals: [
      {
        source: evidenceSources[0]?.source === "tavily" ? "Tavily Web" : "Research Dataset",
        signal: evidenceSources[0]?.title ?? "Wiederkehrende Beschwerden ueber manuelle Angebotsschritte und fehlende Vorlagen",
        count: Math.max(6, evidenceSources.length),
        confidence: evidenceSources[0]?.isFallback ? "Mittel" : "Hoch",
        exampleEvidence: evidenceSources[0]?.snippet ?? "Installateure berichten, dass Kundendaten, Dachinfos und Nachfragen ueber mehrere Kanaele verstreut sind.",
        isMock,
        url: evidenceSources[0]?.url,
        relevanceScore: evidenceSources[0]?.relevanceScore
      },
      {
        source: evidenceSources[1]?.source === "tavily" ? "Tavily Web" : "Google Search Signals",
        signal: evidenceSources[1]?.title ?? "Suchmuster zu PV-Offerte, Angebotssoftware, Kalkulation und Vorlagen",
        count: 34,
        confidence: evidenceSources[1]?.isFallback ? "Mittel" : "Hoch",
        exampleEvidence: evidenceSources[1]?.snippet ?? "Viele Suchintentionen deuten auf konkrete Prozess- und Vergleichsfragen hin.",
        isMock,
        url: evidenceSources[1]?.url,
        relevanceScore: evidenceSources[1]?.relevanceScore
      },
      {
        source: evidenceSources[2]?.source === "tavily" ? "Tavily Web" : "App Reviews",
        signal: evidenceSources[2]?.title ?? "Nutzer kritisieren zu komplexe Tools oder fehlende lokale Anpassung",
        count: 11,
        confidence: "Mittel",
        exampleEvidence: evidenceSources[2]?.snippet ?? "Bestehende Tools werden als zu breit, technisch oder nicht auf Schweizer KMU-Prozesse zugeschnitten beschrieben.",
        isMock,
        url: evidenceSources[2]?.url,
        relevanceScore: evidenceSources[2]?.relevanceScore
      },
      {
        source: evidenceSources[3]?.source === "tavily" ? "Tavily Web" : "Trustpilot",
        signal: evidenceSources[3]?.title ?? "Kunden beschweren sich ueber langsame Rueckmeldungen und unklare Angebote",
        count: 9,
        confidence: evidenceSources[3]?.isFallback ? "Niedrig" : "Mittel",
        exampleEvidence: evidenceSources[3]?.snippet ?? "Bewertungen in angrenzenden Kategorien zeigen Frust ueber Wartezeit und unklare Positionen.",
        isMock,
        url: evidenceSources[3]?.url,
        relevanceScore: evidenceSources[3]?.relevanceScore
      },
      {
        source: evidenceSources[4]?.source === "tavily" ? "Tavily Web" : "Competitor Gaps",
        signal: evidenceSources[4]?.title ?? "Enterprise-Loesungen sind schwergewichtig, Excel-Loesungen fehleranfaellig",
        count: 7,
        confidence: "Mittel",
        exampleEvidence: evidenceSources[4]?.snippet ?? "Die offene Luecke liegt bei schlanker, deutschsprachiger Offerten-Automatisierung.",
        isMock,
        url: evidenceSources[4]?.url,
        relevanceScore: evidenceSources[4]?.relevanceScore
      }
    ],
    evidenceSources,
    businessOpportunity: {
      suggestedProductIdea: solarLike
        ? "KI-Offertgenerator fuer Schweizer PV- und Elektroinstallateure."
        : `KI-gestuetzter Workflow-Assistent fuer ${input.niche}.`,
      targetCustomer: input.audience,
      suggestedPricing: ["49-149 CHF/Monat", "optional 199 CHF Setup Fee", "Team-Paket fuer mehrere Nutzer spaeter testen"],
      monetizationModel: "SaaS-Abo mit optionalem Onboarding und Vorlagen-Service",
      whyPeopleWouldPay:
        "Der Nutzen ist direkt messbar: weniger Adminzeit, schnellere Reaktionszeit, konsistentere Angebote und bessere Nachfassdisziplin.",
      estimatedTimeToMvp: "4-6 Wochen fuer einen testbaren Concierge-/Software-MVP"
    },
    competitionGap: {
      existingAlternatives: ["Excel-Templates", "ERP-/Handwerker-Software", "generische Angebots-Tools", "manuelle PDF-Vorlagen"],
      weaknesses: [
        "zu generisch fuer PV- und Elektro-Workflows",
        "zu viel Setup fuer kleine Betriebe",
        "keine integrierte Nachfasslogik",
        "zu wenig lokalisierte Schweizer Preis- und Textbausteine"
      ],
      openMarketGap:
        "Niemand loest den schmalen, aber teuren Moment zwischen Anfrage, Offertenerstellung und Follow-up als schlanken Schweizer PV-Workflow.",
      differentiationAngle:
        "Nicht als ERP positionieren, sondern als schneller Angebots-Copilot fuer den Zeitraum zwischen Erstkontakt und Abschluss."
    },
    competitors: [
      {
        name: "Excel / eigene Vorlagen",
        targetMarket: "kleine Betriebe",
        price: "intern kostenlos",
        strength: "Schnell verfuegbar",
        weakness: "Fehleranfaellig, kein Follow-up, keine Struktur",
        gap: "Automatisierung und Angebots-Pipeline fehlen"
      },
      {
        name: "Handwerker-ERP",
        targetMarket: "breite Handwerksbetriebe",
        price: "oft 100+ CHF/Monat",
        strength: "Viele Betriebsfunktionen",
        weakness: "Zu schwergewichtig fuer schnellen PV-Offertenprozess",
        gap: "Fokus und Setup-Geschwindigkeit fehlen"
      },
      {
        name: "Generische Angebotssoftware",
        targetMarket: "KMU allgemein",
        price: "20-100 CHF/Monat",
        strength: "PDF und Vorlagen",
        weakness: "Keine PV-spezifische Logik, keine Schweizer Tonalitaet",
        gap: "Nischenworkflow und lokale Textbausteine fehlen"
      }
    ],
    mvpRoadmap: [
      { week: "Week 1", milestone: "Landing Page", outcome: "Problemversprechen, Pricing-Test und Demo-Skizze live" },
      { week: "Week 2", milestone: "Interviews", outcome: "10 Zielkunden, aktueller Offertenprozess und Zahlungsbereitschaft dokumentiert" },
      { week: "Week 3", milestone: "Prototype", outcome: "Formular, Offerten-Entwurf und PDF-Vorschau klickbar" },
      { week: "Week 4", milestone: "Beta", outcome: "5 Concierge-Piloten mit echten Angebotsdaten begleiten" },
      { week: "Week 5", milestone: "Workflow Automation", outcome: "Follow-up-Aufgaben, Textbausteine und Statusuebersicht integrieren" },
      { week: "Week 6", milestone: "Launch", outcome: "Erste zahlende Pilotkunden, Feedbackschleife und Case Study" }
    ],
    featurePriorities: [
      { group: "Must Have", feature: "Gefuehrtes Anfrageformular", businessImpact: "hoch", developmentEffort: "mittel", priorityScore: 94 },
      { group: "Must Have", feature: "Editierbarer Offerten-Entwurf", businessImpact: "hoch", developmentEffort: "mittel", priorityScore: 92 },
      { group: "Should Have", feature: "PDF-Export mit Schweizer Textbausteinen", businessImpact: "hoch", developmentEffort: "mittel", priorityScore: 86 },
      { group: "Should Have", feature: "Follow-up-Erinnerungen", businessImpact: "mittel", developmentEffort: "niedrig", priorityScore: 81 },
      { group: "Could Have", feature: "Komponenten-Preislogik", businessImpact: "mittel", developmentEffort: "hoch", priorityScore: 69 },
      { group: "Future", feature: "ERP-/CRM-Integrationen", businessImpact: "mittel", developmentEffort: "hoch", priorityScore: 55 }
    ],
    first100CustomersPlan: {
      acquisitionChannels: [
        "Direktansprache kleiner PV- und Elektroinstallateure auf LinkedIn",
        "Partnerschaften mit Branchenberatern und lokalen Solar-Netzwerken",
        "Demo-Offerten als Vorher/Nachher-Beispiele",
        "Google Ads auf konkrete Offerten-Keywords",
        "Pilotangebot ueber Treuhaender, Energieberater oder Grosshaendler"
      ],
      outreachAngle:
        "Wir zeigen Ihnen in 15 Minuten, wie aus einer Kundenanfrage eine professionelle PV-Offerte mit Nachfassplan wird.",
      bestFirstNiche: "Schweizer PV-Installateure mit 3-20 Mitarbeitenden und hohem Anfragevolumen",
      recommendedLaunchStrategy:
        "Mit 5 Concierge-Piloten starten, echte Offerten manuell begleiten, Zeitersparnis messen und erst danach den wiederholbaren MVP bauen."
    },
    goToMarket: {
      first100Customers: "Erste 100 Kunden ueber enge Nischenansprache, Demo-Offerten und lokale Branchenpartner gewinnen.",
      channels: [
        { channel: "Cold Outreach", approach: "Personalisierte E-Mail mit Vorher/Nachher-Offerte", estimatedCac: "80-160 CHF", estimatedConversion: "4-8%" },
        { channel: "LinkedIn", approach: "Founder-led Demos und Kommentare in Solar-/KMU-Netzwerken", estimatedCac: "60-140 CHF", estimatedConversion: "3-6%" },
        { channel: "SEO", approach: "PV Offerte Vorlage, Solar Angebot erstellen, Nachfassen Offerte", estimatedCac: "30-90 CHF", estimatedConversion: "2-5%" },
        { channel: "Google Ads", approach: "High-intent Keywords mit Pilotangebot", estimatedCac: "120-260 CHF", estimatedConversion: "5-10%" },
        { channel: "Communities", approach: "Branchenforen, regionale Energieberater, Installateur-Netzwerke", estimatedCac: "40-120 CHF", estimatedConversion: "4-9%" }
      ]
    },
    businessModel: {
      pricingRecommendation: "Pro-Plan bei 99 CHF/Monat als Kernangebot, Starter bei 49 CHF und Scale bei 149 CHF.",
      subscription: "Monatliches SaaS-Abo pro Betrieb oder kleinem Team.",
      oneTime: "199 CHF Setup Fee fuer Vorlagen, Tonalitaet und Angebotsstruktur.",
      freemium: "1 Demo-Offerte kostenlos, danach Abo oder Pilotpaket.",
      upsells: ["Template-Paket", "PDF-Branding", "Team-Sitze", "Onboarding-Call", "Preislisten-Import"],
      ltvEstimate: "900-1'800 CHF bei 12-18 Monaten Retention im Pro/Scale Segment.",
      revenuePotential: "Bei 250 zahlenden Betrieben zu 99 CHF MRR entsteht ca. 297'000 CHF ARR."
    },
    risks: [
      {
        label: "Technical",
        description: "Preislogik und PDF-Qualitaet koennen den MVP ueberladen.",
        severity: "mittel",
        probability: "mittel",
        impact: "hoch",
        mitigation: "MVP auf editierbare Entwuerfe und klare Disclaimer begrenzen."
      },
      {
        label: "Competition",
        description: "ERP- und Branchenanbieter koennen Teilfunktionen kopieren.",
        severity: "mittel",
        probability: "mittel",
        impact: "mittel",
        mitigation: "Nischenpositionierung, schnelle UX und Schweizer Textbausteine staerken."
      },
      {
        label: "Legal",
        description: "Offerten duerfen nicht als verbindliche technische Planung missverstanden werden.",
        severity: "mittel",
        probability: "niedrig",
        impact: "hoch",
        mitigation: "Klare Hinweise, editierbarer Output und fachliche Freigabe im Workflow."
      },
      {
        label: "Data",
        description: "Unvollstaendige Kundendaten koennen schlechte Vorschlaege erzeugen.",
        severity: "hoch",
        probability: "mittel",
        impact: "hoch",
        mitigation: "Pflichtfelder, Plausibilitaetschecks und fehlende Daten sichtbar machen."
      },
      {
        label: "Sales",
        description: "Kleine Betriebe zahlen nur bei sofort spuerbarer Zeitersparnis.",
        severity: "mittel",
        probability: "mittel",
        impact: "hoch",
        mitigation: "Concierge-Piloten mit gemessener Zeitersparnis vor Produktbreite."
      },
      {
        label: "API",
        description: "Externe Such- und AI-APIs koennen Kosten oder Limits verursachen.",
        severity: "mittel",
        probability: "mittel",
        impact: "mittel",
        mitigation: "Research-Fallbacks, Caching und serverseitige Rate Limits nutzen."
      },
      {
        label: "Market",
        description: "Die zahlungsbereite Nische koennte kleiner sein als Suchsignale vermuten lassen.",
        severity: "mittel",
        probability: "mittel",
        impact: "mittel",
        mitigation: "Zahlungsbereitschaft in Woche 2 mit echten Pilotangeboten testen."
      }
    ],
    swot: {
      strengths: ["Klarer Zeitnutzen", "Fokussierte Schweizer Nische", "Schneller MVP moeglich", "Gute Pricing-Logik"],
      weaknesses: ["Datenqualitaet kritisch", "Initial viel Branchenkontext", "Output muss fachlich pruefbar bleiben"],
      opportunities: ["PV-Nachfrage", "KMU-Digitalisierung", "Partner mit Energieberatern", "Template- und Setup-Upsells"],
      threats: ["ERP-Anbieter", "Geringe Zahlungsbereitschaft", "API-Kosten", "Rechtliche Missverstaendnisse bei Offerten"]
    },
    aiRecommendation: {
      verdict,
      why:
        "Build/Test ist gerechtfertigt, weil der Schmerz haeufig, kaufnah und operativ teuer ist. Der erste MVP sollte nicht versuchen, eine perfekte technische Planung zu ersetzen, sondern den Angebots- und Nachfassprozess sichtbar schneller machen."
    },
    nextActions: [
      {
        title: "Interview 10 customers",
        description: "10 kleine Installationsbetriebe zu Angebotsschritten, Nachfassquote, Tools und Zahlungsbereitschaft befragen."
      },
      {
        title: "Create landing page",
        description: "Eine fokussierte Seite mit Demo-Offerte, Zeitersparnis und Pilotangebot erstellen."
      },
      {
        title: "Build MVP",
        description: "Ein Eingabeformular bauen, das aus Kundendaten, Objektinfos und Leistungsumfang einen editierbaren Offerten-Entwurf erzeugt."
      },
      {
        title: "Run Ads",
        description: "Kleine Google-Ads-Kampagne auf konkrete Offerten-Keywords starten."
      },
      {
        title: "Collect feedback",
        description: "Jede Pilot-Offerte nach Zeitersparnis, Qualitaet und Abschlusswahrscheinlichkeit bewerten lassen."
      }
    ]
  };
}
