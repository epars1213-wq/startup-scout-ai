import type { StartupReport } from "@/lib/types";
import { getOpportunityById } from "@/lib/opportunities";
import { explainScore } from "@/lib/scoring";

export function generateReport(opportunityId: string): StartupReport {
  const opportunity = getOpportunityById(opportunityId);

  if (!opportunity) {
    throw new Error("Opportunity nicht gefunden.");
  }

  const explanation = explainScore(opportunity);

  return {
    id: `report-${opportunity.id}-${Date.now()}`,
    opportunityId: opportunity.id,
    title: `${opportunity.title} - Startup Report`,
    createdAt: new Date().toISOString(),
    executiveSummary: `${opportunity.shortPitch} ${explanation.summary}`,
    problemValidation: `${opportunity.problem} Die wichtigste Annahme ist, ob die Zielgruppe dafuer aktiv Budget freigibt.`,
    marketSignals: `${opportunity.trendSignal} Die Evidenz kombiniert Research-Datasets, Marktsignale und sollte mit echten Such- und Interviewdaten weiter validiert werden.`,
    competitorAnalysis: `${opportunity.existingAlternatives.join(", ")} loesen Teile des Problems, aber ${opportunity.whyWeak}`,
    monetizationStrategy: `${opportunity.willingnessToPay} Vorgeschlagenes Modell: ${opportunity.suggestedPricing}`,
    mvpRoadmap: `MVP-Scope: ${opportunity.mvpFeatures.join(", ")}. Zeitrahmen: ${opportunity.estimatedTimeline}.`,
    goToMarketPlan: opportunity.first100CustomersPlan.join(" "),
    risks: opportunity.risks.join(" "),
    finalVerdict: opportunity.verdict
  };
}
