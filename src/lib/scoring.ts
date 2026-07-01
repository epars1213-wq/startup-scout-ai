import type { Opportunity, ScoreBreakdown, ScoreComponent } from "@/lib/types";

export function calculateTotalScore(breakdown: ScoreBreakdown) {
  return Object.values(breakdown).reduce((sum, component) => sum + component.value, 0);
}

export function scorePercent(component: ScoreComponent) {
  return Math.round((component.value / component.max) * 100);
}

export function scoreLabel(score: number) {
  if (score >= 80) return "Stark testen";
  if (score >= 65) return "Gezielt validieren";
  if (score >= 50) return "Beobachten";
  return "Nicht priorisieren";
}

export function rankOpportunities(items: Opportunity[]) {
  return [...items].sort((a, b) => b.score - a.score);
}

export function explainScore(opportunity: Opportunity) {
  const strongest = Object.values(opportunity.scoreBreakdown).sort((a, b) => b.value / b.max - a.value / a.max)[0];
  const weakest = Object.values(opportunity.scoreBreakdown).sort((a, b) => a.value / a.max - b.value / b.max)[0];

  return {
    summary: `${opportunity.title} erreicht ${opportunity.score}/100, weil ${strongest.label.toLowerCase()} stark ist und ${weakest.label.toLowerCase()} der groesste Pruefpunkt bleibt.`,
    strongest,
    weakest
  };
}
