import type { Competitor, MarketSignalSource } from "@/lib/types";
import { competitors } from "@/lib/mock-data";
import { fallbackMarketSearch, searchManyWithTavily } from "@/lib/services/tavily-search";
import { competitorScanSchema } from "@/lib/validation";

export async function scanCompetitors(input: unknown): Promise<{ isMock: boolean; competitors: Competitor[]; sources: MarketSignalSource[] }> {
  const parsed = competitorScanSchema.parse(input);
  const targetCustomer = parsed.targetCustomer ?? parsed.opportunityTitle;
  const problemArea = parsed.problemArea ?? parsed.industry;
  const queries = [
    `${parsed.industry} software`,
    `${targetCustomer} SaaS`,
    `${problemArea} tool`
  ];

  const matching = competitors.filter((competitor) =>
    competitor.opportunityId?.includes(parsed.opportunityTitle.toLowerCase().replaceAll(" ", "-"))
  );

  try {
    const search = await searchManyWithTavily(queries, 4);
    if (search && search.sources.length > 0) {
      return {
        isMock: false,
        competitors: buildCompetitorsFromSources(search.sources, parsed.industry),
        sources: search.sources
      };
    }
  } catch {
    const fallback = fallbackMarketSearch(queries.join(" | "), "Tavily konnte nicht erreicht werden; Research-Signale werden verwendet.");
    return {
      isMock: true,
      competitors: matching.length > 0 ? matching : buildCompetitorsFromSources(fallback.sources, parsed.industry),
      sources: fallback.sources
    };
  }

  const fallback = fallbackMarketSearch(queries.join(" | "), "Keine Such-API konfiguriert; kuratierte Research-Signale aktiv.");
  return {
    isMock: true,
    competitors: matching.length > 0 ? matching : buildCompetitorsFromSources(fallback.sources, parsed.industry),
    sources: fallback.sources
  };
}

function buildCompetitorsFromSources(sources: MarketSignalSource[], industry: string): Competitor[] {
  return sources.slice(0, 5).map((item, index) => ({
    id: `generated-${index}`,
    name: cleanCompetitorName(item.title) || `Wettbewerber ${index + 1}`,
    website: item.url ?? "https://example.com",
    pricing: index === 0 ? "Free/Pro Modell, genaue Preise pruefen" : "Nicht oeffentlich klar ersichtlich",
    targetAudience: industry,
    strengths: ["Sichtbarkeit in Suchergebnissen", "Bestehender Kategoriebezug"],
    weaknesses: ["Unklare Spezialisierung", "Keine transparente Opportunity-Erklaerung"],
    marketPosition: index === 0 ? "Bekannter horizontaler Anbieter" : "Nischen- oder Feature-Anbieter",
    opportunityGap: "Fokus auf erklaertes Scoring, lokale Signale und konkrete Testplaene.",
    isMock: item.isFallback,
    source: item.source,
    evidenceSnippet: item.snippet,
    relevanceScore: item.relevanceScore
  }));
}

function cleanCompetitorName(title: string) {
  return title
    .replace("Research Signal: ", "")
    .replace("Tavily Resultat", "")
    .trim();
}
