export type Verdict = "Build" | "Test" | "Watch" | "Avoid";
export type Confidence = "hoch" | "mittel" | "niedrig";

export type EvidenceSource = {
  title: string;
  url?: string;
  sourceType: "web" | "reddit" | "review" | "trend" | "competitor" | "mock";
  snippet: string;
  isMock: boolean;
  source?: string;
  relevanceScore?: number;
  query?: string;
};

export type ScoreComponent = {
  label: string;
  max: number;
  value: number;
  explanation: string;
  confidence: Confidence;
  evidence: EvidenceSource[];
};

export type ScoreBreakdown = {
  demand: ScoreComponent;
  painIntensity: ScoreComponent;
  competitionGap: ScoreComponent;
  monetization: ScoreComponent;
  mvpFeasibility: ScoreComponent;
  founderFit: ScoreComponent;
};

export type Opportunity = {
  id: string;
  title: string;
  shortPitch: string;
  industry: string;
  targetCustomer: string;
  customerType: "B2B" | "B2C" | "B2B2C";
  model: "SaaS" | "Marketplace" | "App" | "E-Commerce" | "Service";
  country: string;
  budgetRequired: string;
  technicalDifficulty: "niedrig" | "mittel" | "hoch";
  monetizationType: string;
  competitionLevel: "niedrig" | "mittel" | "hoch";
  timeToMvp: string;
  trendSignal: string;
  problem: string;
  existingAlternatives: string[];
  whyWeak: string;
  willingnessToPay: string;
  suggestedPricing: string;
  mvpFeatures: string[];
  estimatedTimeline: string;
  marketingChannels: string[];
  first100CustomersPlan: string[];
  risks: string[];
  legalNotes: string[];
  verdict: Verdict;
  score: number;
  scoreBreakdown: ScoreBreakdown;
  tags: string[];
  discoveredAt: string;
};

export type PainPointCluster = {
  id: string;
  painPoint: string;
  cluster: string;
  frequency: number;
  urgency: number;
  monetizationPotential: number;
  evidence: EvidenceSource[];
  recommendation: string;
};

export type EvidenceSignal = {
  source: string;
  signal: string;
  count: number;
  confidence: "Hoch" | "Mittel" | "Niedrig";
  exampleEvidence: string;
  isMock: boolean;
  url?: string;
  relevanceScore?: number;
};

export type MarketSignalSource = {
  title: string;
  url?: string;
  snippet: string;
  source: "tavily" | "serpapi" | "research";
  relevanceScore: number;
  query: string;
  isFallback: boolean;
};

export type PainPointAnalysisResult = {
  input: {
    niche: string;
    audience: string;
    problemArea: string;
    countryLanguage: string;
  };
  provider: "tavily" | "serpapi" | "mock";
  isMock: boolean;
  query: string;
  opportunityScore: {
    score: number;
    verdict: Verdict;
    confidence: "Hoch" | "Mittel" | "Niedrig";
    summary: string;
  };
  recommendedStartup: {
    name: string;
    pitch: string;
    problemSolved: string;
    targetCustomer: string;
    willingnessToPay: string;
    recommendedPricing: {
      tier: string;
      price: string;
      description: string;
    }[];
  };
  marketAnalysis: {
    label: string;
    value: string;
    explanation: string;
    trend: "Steigend" | "Moderat" | "Stabil" | "Ruecklaeufig";
  }[];
  topPainPoint: {
    title: string;
    explanation: string;
    whoHasProblem: string;
    whyItMatters: string;
    frequencyEstimate: string;
    painIntensity: number;
  };
  painPointCards: {
    painPoint: string;
    painScore: number;
    frequency: string;
    urgency: "Hoch" | "Mittel" | "Niedrig";
    evidence: string;
    exampleQuote: string;
    rootCause: string;
    potentialSolution: string;
  }[];
  evidenceSignals: EvidenceSignal[];
  evidenceSources: MarketSignalSource[];
  businessOpportunity: {
    suggestedProductIdea: string;
    targetCustomer: string;
    suggestedPricing: string[];
    monetizationModel: string;
    whyPeopleWouldPay: string;
    estimatedTimeToMvp: string;
  };
  competitionGap: {
    existingAlternatives: string[];
    weaknesses: string[];
    openMarketGap: string;
    differentiationAngle: string;
  };
  competitors: {
    name: string;
    targetMarket: string;
    price: string;
    strength: string;
    weakness: string;
    gap: string;
  }[];
  mvpRoadmap: {
    week: string;
    milestone: string;
    outcome: string;
  }[];
  featurePriorities: {
    group: "Must Have" | "Should Have" | "Could Have" | "Future";
    feature: string;
    businessImpact: "hoch" | "mittel" | "niedrig";
    developmentEffort: "hoch" | "mittel" | "niedrig";
    priorityScore: number;
  }[];
  first100CustomersPlan: {
    acquisitionChannels: string[];
    outreachAngle: string;
    bestFirstNiche: string;
    recommendedLaunchStrategy: string;
  };
  goToMarket: {
    first100Customers: string;
    channels: {
      channel: string;
      approach: string;
      estimatedCac: string;
      estimatedConversion: string;
    }[];
  };
  businessModel: {
    pricingRecommendation: string;
    subscription: string;
    oneTime: string;
    freemium: string;
    upsells: string[];
    ltvEstimate: string;
    revenuePotential: string;
  };
  risks: {
    label: string;
    description: string;
    severity: "hoch" | "mittel" | "niedrig";
    probability?: "hoch" | "mittel" | "niedrig";
    impact?: "hoch" | "mittel" | "niedrig";
    mitigation?: string;
  }[];
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  aiRecommendation: {
    verdict: Verdict;
    why: string;
  };
  nextActions: {
    title: string;
    description: string;
  }[];
};

export type Competitor = {
  id: string;
  opportunityId?: string;
  name: string;
  website: string;
  pricing: string;
  targetAudience: string;
  strengths: string[];
  weaknesses: string[];
  marketPosition: string;
  opportunityGap: string;
  isMock: boolean;
  source?: string;
  evidenceSnippet?: string;
  relevanceScore?: number;
};

export type StartupReport = {
  id: string;
  opportunityId: string;
  title: string;
  createdAt: string;
  executiveSummary: string;
  problemValidation: string;
  marketSignals: string;
  competitorAnalysis: string;
  monetizationStrategy: string;
  mvpRoadmap: string;
  goToMarketPlan: string;
  risks: string;
  finalVerdict: Verdict;
};

export type WatchlistItem = {
  id: string;
  opportunityId: string;
  status: "Neu" | "Validierung" | "Interviewphase" | "MVP geplant" | "Pausiert";
  notes: string;
  score: number;
  lastCheckedDate: string;
  nextAction: string;
  tags: string[];
};
