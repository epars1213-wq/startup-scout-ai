import { notFound } from "next/navigation";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { CompetitorTable } from "@/components/competitor-table";
import { PageHeader } from "@/components/page-header";
import { ReportGenerator } from "@/components/report-generator";
import { ScoreBadge } from "@/components/score-badge";
import { ScoreBreakdown } from "@/components/score-breakdown";
import { competitors, opportunities } from "@/lib/mock-data";
import { getOpportunityById } from "@/lib/opportunities";
import { explainScore } from "@/lib/scoring";

export function generateStaticParams() {
  return opportunities.map((opportunity) => ({ id: opportunity.id }));
}

export default function OpportunityDetailPage({ params }: { params: { id: string } }) {
  const opportunity = getOpportunityById(params.id);

  if (!opportunity) {
    notFound();
  }

  const explanation = explainScore(opportunity);
  const relatedCompetitors = competitors.filter((competitor) => competitor.opportunityId === opportunity.id || competitor.opportunityId === "startup-scout-ai");

  return (
    <div>
      <PageHeader eyebrow="Opportunity Detail" title={opportunity.title} description={opportunity.shortPitch} action={<ScoreBadge score={opportunity.score} size="lg" />} />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="premium-card p-6">
          <div className="flex flex-wrap gap-2">
            {opportunity.tags.map((tag) => (
              <span key={tag} className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-cobalt">
                {tag}
              </span>
            ))}
          </div>
          <h2 className="mt-5 text-2xl font-bold tracking-tight text-ink">Warum diese Chance relevant ist</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{explanation.summary}</p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <Info label="Zielkunde" value={opportunity.targetCustomer} />
            <Info label="Problem" value={opportunity.problem} />
            <Info label="Zahlungsbereitschaft" value={opportunity.willingnessToPay} />
            <Info label="Preisvorschlag" value={opportunity.suggestedPricing} />
            <Info label="Technische Schwierigkeit" value={opportunity.technicalDifficulty} />
            <Info label="MVP Timeline" value={opportunity.estimatedTimeline} />
          </dl>
        </section>

        <section className="premium-card p-6">
          <h2 className="text-2xl font-bold tracking-tight text-ink">AI Verdict</h2>
          <div className="mt-4 rounded-xl bg-ink p-5 text-white shadow-premium">
            <p className="text-sm opacity-80">Empfehlung</p>
            <p className="mt-2 text-3xl font-semibold">{opportunity.verdict}</p>
            <p className="mt-3 text-sm leading-6 text-slate-200">
              Nicht als Gewissheit lesen: Der Score priorisiert Tests. Die naechste Entscheidung sollte auf echten Interviews, Zahlungsbereitschaft und Live-Signalen basieren.
            </p>
          </div>
          <div className="mt-5 space-y-3">
            {opportunity.risks.map((risk) => (
              <div key={risk} className="flex gap-3 rounded-xl border border-rose-100 bg-rose-50 p-3 text-sm text-rose-900">
                <ShieldAlert size={16} className="mt-0.5 shrink-0" />
                {risk}
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="mt-6">
        <h2 className="mb-4 text-xl font-semibold text-ink">Transparentes Scoring</h2>
        <ScoreBreakdown breakdown={opportunity.scoreBreakdown} />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
        <DetailList
          title="Market Overview"
          items={[
            `Market Size: ${opportunity.country} fokussierte Nische mit klarer Zahlungsbereitschaft.`,
            `Growth: ${opportunity.trendSignal}`,
            `Timing: ${opportunity.timeToMvp} bis zu einem validierbaren MVP.`,
            `Target Customer: ${opportunity.targetCustomer}`
          ]}
        />
        <DetailList
          title="Market Signals"
          items={[
            "Google Trends: steigende Suchintention fuer konkrete Problemloesungen",
            "Reddit / Communities: wiederkehrende Beschwerden ueber manuelle Workflows",
            "Product Hunt: AI-native Workflow-Tools erhalten fruehe Aufmerksamkeit",
            "App Store Reviews: Frust ueber zu breite oder zu komplizierte Tools",
            "LinkedIn: B2B-Entscheider reagieren auf Zeitersparnis und Prozessklarheit",
            "GitHub: AI-Agent- und Automation-Stacks reduzieren MVP-Kosten",
            "Funding: vertikale AI-Software bleibt investierbare Kategorie"
          ]}
        />
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <DetailList title="Bestehende Alternativen" items={opportunity.existingAlternatives} />
        <DetailList title="Warum aktuelle Loesungen schwach sind" items={[opportunity.whyWeak]} />
        <DetailList title="MVP Feature List" items={opportunity.mvpFeatures} />
        <DetailList title="Marketing Channels" items={opportunity.marketingChannels} />
        <DetailList title="First 100 Customers Plan" items={opportunity.first100CustomersPlan} />
        <DetailList title="Legal / Compliance Notes" items={opportunity.legalNotes} />
      </div>

      <section className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <DetailList
          title="Warum das Problem existiert"
          items={[
            "Der Workflow ist operativ wichtig, aber fuer breite Softwareanbieter zu nischig.",
            "Teams nutzen viele kleine Tools statt eines klaren End-to-End-Prozesses.",
            "AI kann erst jetzt genug Text-, Recherche- und Strukturarbeit uebernehmen."
          ]}
        />
        <DetailList
          title="Warum es heute noch nicht geloest ist"
          items={[
            "Enterprise-Tools sind zu schwergewichtig fuer kleine Teams.",
            "Generische AI-Tools kennen den Branchenkontext nicht tief genug.",
            "Die Nische braucht Vertrauen, lokale Sprache und klare Ergebnisqualitaet."
          ]}
        />
      </section>

      <section className="premium-card mt-6 p-6">
        <h2 className="text-2xl font-bold tracking-tight text-ink">MVP Builder</h2>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <MvpBlock title="MVP Scope" body={opportunity.mvpFeatures.join(", ")} />
          <MvpBlock title="User Stories" body={`Als ${opportunity.targetCustomer} will ich ${opportunity.problem.toLowerCase()}, damit ich schneller testen und entscheiden kann.`} />
          <MvpBlock title="Database Schema Suggestion" body="opportunities, evidence_sources, scan_jobs, competitors, reports, watchlist_items, user_profiles." />
          <MvpBlock title="Tech Stack Recommendation" body="Next.js, Supabase Postgres, OpenAI, Tavily/SerpAPI, Tailwind, Stripe-ready billing tables." />
          <MvpBlock title="Codex Prompt" body={`Baue einen MVP fuer ${opportunity.title} mit transparentem Scoring, Supabase Persistenz, Research-Fallbacks und deutschsprachigem SaaS-Dashboard.`} />
          <MvpBlock title="Landing Page Copy" body={`${opportunity.title}: ${opportunity.shortPitch} Teste die Chance mit echten Signalen, bevor du Monate baust.`} />
          <MvpBlock title="Pricing Model" body={opportunity.suggestedPricing} />
          <MvpBlock title="Launch Checklist" body="10 Interviews, 3 bezahlte Piloten, 1 Demo-Workflow, Datenschutzcheck, klare Score-Erklaerung." />
        </div>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-3">
        <DetailList
          title="30 Tage Roadmap"
          items={[
            "Woche 1: Landing Page, Interview-Skript, manuelle Concierge-Analyse",
            "Woche 2: 10 Zielkundeninterviews und Zahlungsbereitschaft pruefen",
            "Woche 3: Klickbarer Prototyp mit Kernworkflow",
            "Woche 4: 3 bezahlte Piloten und erster Research Report"
          ]}
        />
        <DetailList
          title="Revenue Simulation"
          items={[
            "50 Kunden x CHF 49 MRR = CHF 2'450 MRR",
            "150 Kunden x CHF 99 MRR = CHF 14'850 MRR",
            "300 Kunden x CHF 149 MRR = CHF 44'700 MRR",
            "Setup Fees koennen die ersten Pilotmonate finanzieren"
          ]}
        />
        <DetailList
          title="Final Verdict"
          items={[
            `${opportunity.verdict === "Build" ? "Build" : opportunity.verdict === "Test" ? "Validate" : opportunity.verdict}`,
            "Prioritaet: nur bauen, wenn Interviews den Schmerz und Zahlungsbereitschaft bestaetigen.",
            "Naechster Gate: bezahlter Pilot oder klarer Vorvertrag."
          ]}
        />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-2">
        <DetailList
          title="SWOT Analyse"
          items={[
            "Strengths: klarer Schmerz, messbarer ROI, schneller MVP",
            "Weaknesses: Datenqualitaet und Vertrauen muessen sauber gefuehrt werden",
            "Opportunities: vertikale AI, B2B-Nische, lokalisierte Workflows",
            "Threats: breite Anbieter, geringe Zahlungsbereitschaft, API-Kosten"
          ]}
        />
        <DetailList
          title="Interview Fragen"
          items={[
            "Wie loesen Sie den Prozess heute konkret?",
            "Was kostet Sie ein verlorener oder verspaeteter Vorgang?",
            "Welche Tools haben Sie getestet und warum reichen sie nicht?",
            "Wuerden Sie fuer 49-149 CHF pro Monat zahlen, wenn X Stunden gespart werden?",
            "Was muesste ein MVP koennen, damit Sie ihn diese Woche testen?"
          ]}
        />
        <DetailList
          title="Validierungsplan"
          items={[
            "10 Interviews mit idealen Zielkunden",
            "3 manuelle Concierge-Piloten liefern",
            "Landing Page mit Pricing-Test live schalten",
            "1 klaren Kauftrigger und 1 No-Go-Kriterium definieren"
          ]}
        />
        <DetailList
          title="Launch Checklist"
          items={[
            "Kernworkflow dokumentiert",
            "Datenschutz- und Quellenhinweise geprueft",
            "Erste Case Study vorbereitet",
            "Onboarding-Call und Feedbackschleife geplant",
            "Watchlist- und Report-Tracking aktiv"
          ]}
        />
      </section>

      <section className="mt-6">
        <h2 className="mb-4 text-xl font-semibold text-ink">Competitor Snapshot</h2>
        <CompetitorTable competitors={relatedCompetitors} />
      </section>

      <section className="mt-6">
        <ReportGenerator opportunityId={opportunity.id} />
      </section>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line/70 bg-white p-4 shadow-sm">
      <dt className="text-xs font-semibold uppercase text-muted">{label}</dt>
      <dd className="mt-2 text-sm leading-6 text-ink">{value}</dd>
    </div>
  );
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="premium-card p-5">
      <h2 className="text-lg font-bold tracking-tight text-ink">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
            <CheckCircle2 size={16} className="mt-1 shrink-0 text-signal" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function MvpBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-line/70 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <h3 className="font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
    </div>
  );
}
