"use client";

import { RefreshCw } from "lucide-react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="premium-card border-rose-200 p-8">
      <p className="text-sm font-semibold uppercase text-rose-700">Fehlerzustand</p>
      <h1 className="mt-2 text-2xl font-semibold text-ink">Diese Ansicht konnte nicht geladen werden.</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
        Die App bleibt sichtbar und arbeitet mit sicheren Research-Fallbacks weiter, auch wenn externe Dienste oder einzelne Daten fehlen.
      </p>
      <p className="mt-4 rounded-xl bg-rose-50 p-3 text-xs text-rose-900">{error.message || "Unbekannter Laufzeitfehler"}</p>
      <button onClick={reset} className="premium-button mt-5">
        <RefreshCw size={16} />
        Erneut laden
      </button>
    </div>
  );
}
