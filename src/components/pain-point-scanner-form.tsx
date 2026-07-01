"use client";

import { useState } from "react";
import { Search, Sparkles } from "lucide-react";
import { StartupOpportunityReport } from "@/components/startup-opportunity-report";
import type { PainPointAnalysisResult } from "@/lib/types";

export function PainPointScannerForm() {
  const [result, setResult] = useState<PainPointAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastPayload, setLastPayload] = useState<Record<string, FormDataEntryValue | null> | null>(null);

  async function runScan(payload: Record<string, FormDataEntryValue | null>) {
    setLoading(true);
    setError(null);
    setLastPayload(payload);

    try {
      const response = await fetch("/api/pain-points/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Scan fehlgeschlagen. Die Research-Analyse konnte nicht geladen werden.");
      }

      setResult((await response.json()) as PainPointAnalysisResult);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Scan fehlgeschlagen. Bitte erneut versuchen.");
    } finally {
      setLoading(false);
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      niche: formData.get("niche"),
      audience: formData.get("audience"),
      problemArea: formData.get("problemArea"),
      countryLanguage: formData.get("countryLanguage")
    };

    await runScan(payload);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr]">
      <form onSubmit={onSubmit} className="premium-card h-fit p-5">
        <div className="grid gap-4">
          <label className="text-sm font-semibold text-ink">
            Nische
            <input name="niche" defaultValue="Schweizer Solarinstallateure" className="premium-input" />
          </label>
          <label className="text-sm font-semibold text-ink">
            Zielgruppe
            <input name="audience" defaultValue="kleine Installationsbetriebe" className="premium-input" />
          </label>
          <label className="text-sm font-semibold text-ink">
            Problembereich
            <input name="problemArea" defaultValue="Angebote erstellen und nachfassen" className="premium-input" />
          </label>
          <label className="text-sm font-semibold text-ink">
            Land / Sprache
            <input name="countryLanguage" defaultValue="Schweiz / Deutsch" className="premium-input" />
          </label>
        </div>
        {error ? (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
            <p>{error}</p>
            {lastPayload ? (
              <button
                type="button"
                onClick={() => runScan(lastPayload)}
                className="secondary-button mt-3 px-3 py-2 text-xs text-rose-900"
                disabled={loading}
              >
                Erneut versuchen
              </button>
            ) : null}
          </div>
        ) : null}
        <button className="premium-button mt-5 w-full py-3" disabled={loading}>
          <Search size={16} />
          {loading ? "Signale werden analysiert..." : "Pain Points scannen"}
        </button>
      </form>

      <section>{result ? <StartupOpportunityReport result={result} /> : <EmptyResult loading={loading} />}</section>
    </div>
  );
}

function EmptyResult({ loading }: { loading: boolean }) {
  return (
    <div className="premium-card border-dashed p-6">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-cobalt">
          {loading ? <Sparkles size={18} className="animate-pulse" /> : <Search size={18} />}
        </span>
        <div>
          <h2 className="font-semibold text-ink">{loading ? "Analyse wird vorbereitet" : "Bereit fuer Opportunity-Analyse"}</h2>
          <p className="mt-1 text-sm text-muted">
            {loading
              ? "Signale, Wettbewerbslaecken und Zahlungsbereitschaft werden strukturiert."
              : "Starte einen Scan, um Score, Top Pain Point, Evidenz, Business Opportunity und naechste Schritte zu sehen."}
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <SkeletonMetric label="Score" loading={loading} />
        <SkeletonMetric label="Evidenz" loading={loading} />
        <SkeletonMetric label="MVP" loading={loading} />
      </div>
    </div>
  );
}

function SkeletonMetric({ label, loading }: { label: string; loading: boolean }) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase text-muted">{label}</p>
      <div className={`mt-3 h-8 rounded bg-slate-200 ${loading ? "animate-pulse" : ""}`} />
    </div>
  );
}
