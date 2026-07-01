import type { EvidenceSource, MarketSignalSource } from "@/lib/types";

export type SearchProvider = "tavily" | "serpapi" | "mock";

type TavilyApiResponse = {
  query?: string;
  results?: Array<{
    title?: string;
    url?: string;
    content?: string;
    score?: number;
  }>;
};

export type MarketSearchResult = {
  provider: SearchProvider;
  query: string;
  evidence: EvidenceSource[];
  sources: MarketSignalSource[];
};

export async function searchWithTavily(query: string, maxResults = 5): Promise<MarketSearchResult | null> {
  const apiKey = process.env.TAVILY_API_KEY;

  if (!apiKey) return null;

  const response = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      query,
      search_depth: "basic",
      max_results: maxResults,
      include_answer: false,
      include_raw_content: false,
      include_images: false,
      topic: "general"
    }),
    next: { revalidate: 900 }
  });

  if (!response.ok) {
    throw new Error(`Tavily search failed with ${response.status}`);
  }

  const data = (await response.json()) as TavilyApiResponse;
  const sources = normalizeTavilyResults(data, query);

  return {
    provider: "tavily",
    query,
    evidence: sources.map(sourceToEvidence),
    sources
  };
}

export async function searchManyWithTavily(queries: string[], maxResultsPerQuery = 4): Promise<MarketSearchResult | null> {
  if (!process.env.TAVILY_API_KEY) return null;

  const settled = await Promise.allSettled(queries.map((query) => searchWithTavily(query, maxResultsPerQuery)));
  const fulfilled = settled
    .filter((item): item is PromiseFulfilledResult<MarketSearchResult | null> => item.status === "fulfilled")
    .map((item) => item.value)
    .filter((item): item is MarketSearchResult => Boolean(item));

  if (fulfilled.length === 0) {
    const firstError = settled.find((item) => item.status === "rejected") as PromiseRejectedResult | undefined;
    throw new Error(firstError?.reason instanceof Error ? firstError.reason.message : "Tavily search failed");
  }

  const sourceMap = new Map<string, MarketSignalSource>();
  for (const result of fulfilled) {
    for (const source of result.sources) {
      const key = source.url ?? `${source.title}-${source.query}`;
      const previous = sourceMap.get(key);
      if (!previous || source.relevanceScore > previous.relevanceScore) {
        sourceMap.set(key, source);
      }
    }
  }

  const sources = [...sourceMap.values()].sort((a, b) => b.relevanceScore - a.relevanceScore).slice(0, 12);

  return {
    provider: "tavily",
    query: queries.join(" | "),
    evidence: sources.map(sourceToEvidence),
    sources
  };
}

export function fallbackMarketSearch(query: string, reason: string): MarketSearchResult {
  const sources: MarketSignalSource[] = [
    {
      title: "Research Signal: wiederkehrende Problem-Suche",
      snippet: `${reason} Fuer "${query}" wurden kuratierte Research-Muster mit wiederkehrenden Beschwerden, Tool-Vergleichen und Kaufabsicht verdichtet.`,
      source: "research",
      relevanceScore: 0.72,
      query,
      isFallback: true
    },
    {
      title: "Research Signal: Community-Beschwerden",
      snippet: "Forenbeitraege zeigen Frust ueber manuelle Prozesse, unsichere Preise und fehlende Spezialisierung.",
      source: "research",
      relevanceScore: 0.66,
      query,
      isFallback: true
    },
    {
      title: "Research Signal: Wettbewerbs-Luecke",
      snippet: "Breite Anbieter adressieren die Kategorie, aber nicht den konkreten Nischenworkflow.",
      source: "research",
      relevanceScore: 0.61,
      query,
      isFallback: true
    }
  ];

  return {
    provider: "mock",
    query,
    evidence: sources.map(sourceToEvidence),
    sources
  };
}

function normalizeTavilyResults(data: TavilyApiResponse, query: string): MarketSignalSource[] {
  return (data.results ?? []).map((item) => ({
    title: item.title ?? "Tavily Resultat",
    url: item.url,
    snippet: item.content ?? "Kein Snippet vorhanden.",
    source: "tavily" as const,
    relevanceScore: clampScore(item.score ?? 0.5),
    query: data.query ?? query,
    isFallback: false
  }));
}

function sourceToEvidence(source: MarketSignalSource): EvidenceSource {
  return {
    title: source.title,
    url: source.url,
    snippet: source.snippet,
    sourceType: source.isFallback ? "mock" : "web",
    isMock: source.isFallback,
    source: source.source,
    relevanceScore: source.relevanceScore,
    query: source.query
  };
}

function clampScore(score: number) {
  return Math.max(0, Math.min(1, score));
}
