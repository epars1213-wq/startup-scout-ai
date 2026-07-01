import type { ScoreBreakdown as ScoreBreakdownType } from "@/lib/types";
import { scorePercent } from "@/lib/scoring";

export function ScoreBreakdown({ breakdown }: { breakdown: ScoreBreakdownType }) {
  return (
    <div className="space-y-3">
      {Object.entries(breakdown).map(([key, component]) => (
        <div key={key} className="premium-card p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-semibold text-ink">{component.label}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{component.explanation}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-lg font-semibold">
                {component.value}/{component.max}
              </p>
              <p className="text-xs text-muted">Konfidenz: {component.confidence}</p>
            </div>
          </div>
          <div className="mt-3 h-2 rounded-full bg-slate-100">
            <div className="h-2 rounded-full bg-signal" style={{ width: `${scorePercent(component)}%` }} />
          </div>
          <ul className="mt-3 space-y-2 text-xs text-muted">
            {component.evidence.slice(0, 2).map((item) => (
              <li key={`${component.label}-${item.title}`} className="rounded-xl border border-line/70 bg-white px-3 py-2 shadow-sm">
                <span className="font-semibold text-slate-700">{item.title}:</span> {item.snippet}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
