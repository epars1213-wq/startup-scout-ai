import type { Competitor } from "@/lib/types";
import { cn } from "@/lib/utils";

export function CompetitorTable({ competitors }: { competitors: Competitor[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-line text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-muted">
            <tr>
              <th className="px-4 py-3">Wettbewerber</th>
              <th className="px-4 py-3">Preis</th>
              <th className="px-4 py-3">Zielgruppe</th>
              <th className="px-4 py-3">Staerken</th>
              <th className="px-4 py-3">Schwaechen</th>
              <th className="px-4 py-3">Opportunity Gap</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {competitors.map((competitor, index) => (
              <tr key={competitor.id} className={cn("cursor-pointer align-top transition hover:bg-blue-50/50", index % 2 === 1 && "bg-slate-50/60")}>
                <td className="px-4 py-4">
                  <div className="font-semibold text-ink">{competitor.name}</div>
                  <a href={competitor.website} className="text-xs text-cobalt" target="_blank" rel="noreferrer">
                    {competitor.website}
                  </a>
                  {competitor.isMock ? <div className="mt-2 inline-flex rounded-lg bg-blue-50 px-2 py-1 text-xs font-bold text-cobalt">Research Dataset</div> : null}
                  {!competitor.isMock && competitor.source ? <div className="mt-2 inline-flex rounded-lg bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-800">{competitor.source}</div> : null}
                  {competitor.relevanceScore ? <div className="mt-2 text-xs text-muted">Relevance {Math.round(competitor.relevanceScore * 100)}%</div> : null}
                </td>
                <td className="px-4 py-4 text-slate-600">{competitor.pricing}</td>
                <td className="px-4 py-4 text-slate-600">{competitor.targetAudience}</td>
                <td className="px-4 py-4 text-slate-600">{competitor.strengths.join(", ")}</td>
                <td className="px-4 py-4 text-slate-600">{competitor.weaknesses.join(", ")}</td>
                <td className="px-4 py-4 text-slate-600">
                  {competitor.opportunityGap}
                  {competitor.evidenceSnippet ? <p className="mt-2 text-xs leading-5 text-muted">{competitor.evidenceSnippet}</p> : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
