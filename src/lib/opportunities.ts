import { opportunities } from "@/lib/mock-data";
import { rankOpportunities } from "@/lib/scoring";

export function getOpportunities() {
  return rankOpportunities(opportunities);
}

export function getOpportunityById(id: string) {
  return opportunities.find((opportunity) => opportunity.id === id);
}

export function getTopOpportunities(limit = 3) {
  return getOpportunities().slice(0, limit);
}
