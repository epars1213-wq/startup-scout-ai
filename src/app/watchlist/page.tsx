import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ScoreBadge } from "@/components/score-badge";
import { watchlistItems } from "@/lib/mock-data";
import { getOpportunityById } from "@/lib/opportunities";
import { formatDate } from "@/lib/utils";

export default function WatchlistPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Watchlist"
        title="Nur Chancen beobachten, die einen naechsten Schritt verdienen"
        description="Jeder Eintrag hat Status, Notizen, Score, letzten Check, naechste Aktion und Tags."
      />

      <div className="grid gap-5">
        {watchlistItems.map((item) => {
          const opportunity = getOpportunityById(item.opportunityId);

          return (
            <article key={item.id} className="premium-card p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-signal">{item.status}</p>
                  <h2 className="mt-2 text-xl font-semibold text-ink">{opportunity?.title ?? item.opportunityId}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.notes}</p>
                </div>
                <ScoreBadge score={item.score} />
              </div>
              <div className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-muted">Letzter Check</p>
                  <p className="mt-1 font-semibold text-ink">{formatDate(item.lastCheckedDate)}</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 sm:col-span-2">
                  <p className="text-xs text-muted">Naechste Aktion</p>
                  <p className="mt-1 font-semibold text-ink">{item.nextAction}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-cobalt">
                    {tag}
                  </span>
                ))}
                <Link href={`/opportunities/${item.opportunityId}`} className="ml-auto text-sm font-semibold text-cobalt">
                  Detail oeffnen
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
