"use client";

import { useState } from "react";
import { Binoculars } from "lucide-react";
import type { Competitor, MarketSignalSource } from "@/lib/types";
import { CompetitorTable } from "@/components/competitor-table";

export function CompetitorScannerForm() {
  const [result, setResult] = useState<{ isMock: boolean; competitors: Competitor[]; sources?: MarketSignalSource[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData(event.currentTarget);
      const response = await fetch("/api/competitors/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          opportunityTitle: formData.get("opportunityTitle"),
          industry: formData.get("industry"),
          targetCustomer: formData.get("targetCustomer"),
          problemArea: formData.get("problemArea"),
          country: formData.get("country")
        })
      });

      if (!response.ok) {
        throw new Error("Wettbewerbsscan fehlgeschlagen.");
      }

      setResult((await response.json()) as { isMock: boolean; competitors: Competitor[]; sources?: MarketSignalSource[] });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Wettbewerbsscan fehlgeschlagen.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={onSubmit} className="premium-card grid gap-4 p-5 lg:grid-cols-[1fr_1fr_1fr_1fr_0.7fr_auto] lg:items-end">
        <label className="text-sm font-semibold text-ink">
          Opportunity
          <input name="opportunityTitle" defaultValue="Startup Scout AI" className="premium-input" />
        </label>
        <label className="text-sm font-semibold text-ink">
          Branche
          <input name="industry" defaultValue="Founder Intelligence" className="premium-input" />
        </label>
        <label className="text-sm font-semibold text-ink">
          Zielkunde
          <input name="targetCustomer" defaultValue="Gruender und Startup Studios" className="premium-input" />
        </label>
        <label className="text-sm font-semibold text-ink">
          Problemfeld
          <input name="problemArea" defaultValue="Opportunity Research" className="premium-input" />
        </label>
        <label className="text-sm font-semibold text-ink">
          Markt
          <input name="country" defaultValue="DACH" className="premium-input" />
        </label>
        <button className="premium-button" disabled={loading}>
          <Binoculars size={16} />
          {loading ? "Scan..." : "Suchen"}
        </button>
      </form>

      {error ? <p className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{error}</p> : null}
      {result ? (
        <div className="space-y-4">
          {result.isMock ? (
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
              Research Dataset aktiv: Die Wettbewerbsanalyse nutzt kuratierte Market Intelligence und lokale Signalquellen.
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              Live Web Sources aktiv: {result.sources?.length ?? result.competitors.length} relevante Quellen wurden serverseitig ausgewertet.
            </div>
          )}
          <CompetitorTable competitors={result.competitors} />
        </div>
      ) : (
        <div className="premium-card border-dashed p-8 text-center text-sm text-muted">
          Starte einen Scan, um Wettbewerber, Preise, Staerken, Schwaechen und Opportunity Gaps zu sehen.
        </div>
      )}
    </div>
  );
}
