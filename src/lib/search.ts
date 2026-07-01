import type { EvidenceSource, MarketSignalSource } from "@/lib/types";
import { fallbackMarketSearch, searchWithTavily } from "@/lib/services/tavily-search";

type SearchResult = {
  provider: "tavily" | "serpapi" | "mock";
  query: string;
  evidence: EvidenceSource[];
  sources: MarketSignalSource[];
};

export async function searchMarketSignals(query: string): Promise<SearchResult> {
  if (process.env.TAVILY_API_KEY) {
    try {
      const tavily = await searchWithTavily(query, 5);
      if (tavily) return tavily;
    } catch {
      return fallbackMarketSearch(query, "Tavily konnte nicht erreicht werden; Research-Signale werden verwendet.");
    }
  }

  if (process.env.SERPAPI_API_KEY) {
    try {
      const params = new URLSearchParams({ engine: "google", q: query, api_key: process.env.SERPAPI_API_KEY });
      const response = await fetch(`https://serpapi.com/search.json?${params.toString()}`, { next: { revalidate: 900 } });

      if (response.ok) {
        const data = (await response.json()) as { organic_results?: Array<{ title?: string; link?: string; snippet?: string }> };
        const sources: MarketSignalSource[] = (data.organic_results ?? []).slice(0, 5).map((item) => ({
          title: item.title ?? "SerpAPI Resultat",
          url: item.link,
          snippet: item.snippet ?? "Kein Snippet vorhanden.",
          source: "serpapi",
          relevanceScore: 0.55,
          query,
          isFallback: false
        }));

        return {
          provider: "serpapi",
          query,
          evidence: sources.map((source) => ({
            title: source.title,
            url: source.url,
            snippet: source.snippet,
            sourceType: "web",
            isMock: false,
            source: source.source,
            relevanceScore: source.relevanceScore,
            query
          })),
          sources
        };
      }
    } catch {
      return fallbackMarketSearch(query, "SerpAPI konnte nicht erreicht werden; Research-Signale werden verwendet.");
    }
  }

  return fallbackMarketSearch(query, "Keine Such-API konfiguriert; kuratierte Research-Signale aktiv.");
}
