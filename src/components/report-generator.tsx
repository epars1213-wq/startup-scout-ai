"use client";

import { useState } from "react";
import { FilePlus2 } from "lucide-react";
import type { StartupReport } from "@/lib/types";

export function ReportGenerator({ opportunityId }: { opportunityId: string }) {
  const [report, setReport] = useState<StartupReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function createReport() {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ opportunityId })
      });

      if (!response.ok) {
        throw new Error("Report konnte nicht erzeugt werden.");
      }

      setReport((await response.json()) as StartupReport);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Report konnte nicht erzeugt werden.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="premium-card p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-ink">Startup Report Generator</h2>
          <p className="mt-1 text-sm text-muted">Erzeugt einen speicherbaren Report mit Validierung, Wettbewerb, MVP und GTM.</p>
        </div>
        <button onClick={createReport} className="premium-button" disabled={loading}>
          <FilePlus2 size={16} />
          {loading ? "Erzeuge..." : "Report erzeugen"}
        </button>
      </div>

      {error ? <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{error}</p> : null}

      {report ? (
        <div className="mt-5 grid gap-3 text-sm text-slate-700">
          <ReportSection title="Executive Summary" value={report.executiveSummary} />
          <ReportSection title="Problemvalidierung" value={report.problemValidation} />
          <ReportSection title="Marktsignale" value={report.marketSignals} />
          <ReportSection title="Wettbewerb" value={report.competitorAnalysis} />
          <ReportSection title="Monetarisierung" value={report.monetizationStrategy} />
          <ReportSection title="MVP Roadmap" value={report.mvpRoadmap} />
          <ReportSection title="Go-to-Market" value={report.goToMarketPlan} />
          <ReportSection title="Risiken" value={report.risks} />
        </div>
      ) : null}
    </div>
  );
}

function ReportSection({ title, value }: { title: string; value: string }) {
  return (
    <section className="rounded-xl border border-line/70 bg-white p-4 shadow-sm">
      <h3 className="font-semibold text-ink">{title}</h3>
      <p className="mt-1 leading-6">{value}</p>
    </section>
  );
}
