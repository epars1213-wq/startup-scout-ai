import { CheckCircle2, KeyRound, Lock, Settings } from "lucide-react";
import { PageHeader } from "@/components/page-header";

const envChecks = [
  { key: "OPENAI_API_KEY", enabled: Boolean(process.env.OPENAI_API_KEY), label: "OpenAI Analyse" },
  { key: "TAVILY_API_KEY", enabled: Boolean(process.env.TAVILY_API_KEY), label: "Tavily Web Search" },
  { key: "SERPAPI_API_KEY", enabled: Boolean(process.env.SERPAPI_API_KEY), label: "SerpAPI Web Search" },
  { key: "SUPABASE_URL", enabled: Boolean(process.env.SUPABASE_URL), label: "Supabase URL" },
  { key: "SUPABASE_SERVICE_ROLE_KEY", enabled: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY), label: "Supabase Server Writes" }
];

export default function SettingsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Settings"
        title="Produktionspfad vorbereiten"
        description="API-Keys bleiben serverseitig. Wenn Live-Provider fehlen, arbeitet die Plattform mit kuratierten Research-Datasets und sicheren Fallbacks."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="premium-card p-5">
          <div className="flex items-center gap-2">
            <KeyRound size={18} className="text-signal" />
            <h2 className="text-lg font-semibold text-ink">Environment Status</h2>
          </div>
          <div className="mt-4 space-y-3">
            {envChecks.map((item) => (
              <div key={item.key} className="flex items-center justify-between rounded-xl border border-line/70 bg-white p-3 text-sm shadow-sm">
                <div>
                  <p className="font-semibold text-ink">{item.label}</p>
                  <p className="text-xs text-muted">{item.key}</p>
                </div>
                <span className={item.enabled ? "text-signal" : "text-amber"}>
                  {item.enabled ? "Konfiguriert" : "Research Mode"}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="premium-card p-5">
          <div className="flex items-center gap-2">
            <Lock size={18} className="text-cobalt" />
            <h2 className="text-lg font-semibold text-ink">Security Notes</h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            <li className="flex gap-3"><CheckCircle2 size={16} className="mt-1 text-signal" /> API-Keys werden nur in API-Routen und Services verwendet.</li>
            <li className="flex gap-3"><CheckCircle2 size={16} className="mt-1 text-signal" /> Eingaben werden mit Zod validiert.</li>
            <li className="flex gap-3"><CheckCircle2 size={16} className="mt-1 text-signal" /> Rate-Limiting ist als austauschbarer Server-Placeholder vorbereitet.</li>
            <li className="flex gap-3"><CheckCircle2 size={16} className="mt-1 text-signal" /> Stripe-ready Tabellen sind im Supabase-Schema vorgesehen; Billing kann produktiv angebunden werden.</li>
          </ul>
        </section>

        <section className="premium-card p-5 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Settings size={18} className="text-amber" />
            <h2 className="text-lg font-semibold text-ink">Integrations Roadmap</h2>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <Roadmap title="Reddit API" body="Placeholder fuer OAuth/API-Zugriff, Subreddit-Auswahl und ToS-konforme Abfrage." />
            <Roadmap title="Google Trends" body="Placeholder fuer Trendindex, Region, Zeitraum und Keyword-Vergleich." />
            <Roadmap title="Stripe" body="Billing-Tabellen und Planlogik vorbereitet; Checkout kann spaeter angebunden werden." />
          </div>
        </section>
      </div>
    </div>
  );
}

function Roadmap({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-line/70 bg-white p-4 shadow-sm">
      <h3 className="font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
    </div>
  );
}
