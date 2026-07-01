import Link from "next/link";
import {
  Activity,
  AppWindow,
  BarChart3,
  Flame,
  Github,
  LineChart,
  MessageSquare,
  Rocket,
  Search,
  Sparkles,
  Star,
  TrendingUp,
  Users
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { OpportunityCard } from "@/components/opportunity-card";
import { ScoreBadge } from "@/components/score-badge";
import { reports, watchlistItems } from "@/lib/mock-data";
import { getOpportunities, getTopOpportunities } from "@/lib/opportunities";
import { formatDate } from "@/lib/utils";

const signalTiles = [
  { label: "Neue Funding Events", value: "14", icon: Rocket, helper: "Seed und Pre-Seed Bewegungen in relevanten Kategorien" },
  { label: "Neue Reddit Trends", value: "38", icon: MessageSquare, helper: "Wiederkehrende Beschwerden mit Kaufintention" },
  { label: "Neue App Reviews", value: "126", icon: AppWindow, helper: "Review-Frust aus Produktkategorien mit SaaS-Potenzial" },
  { label: "Neue Google Trends", value: "9", icon: TrendingUp, helper: "Steigende Suchmuster in DACH und Schweiz" },
  { label: "Neue Product Hunt Launches", value: "22", icon: Sparkles, helper: "Launches mit fruehem Nutzerfeedback" },
  { label: "Neue YC Startups", value: "7", icon: Users, helper: "Batch-Signale fuer Markt-Timing" },
  { label: "Neue GitHub Trends", value: "31", icon: Github, helper: "Open-source Momentum fuer AI-native Workflows" }
];

const categories = [
  ["AI Enablement", 82],
  ["Solar / Handwerk", 82],
  ["Founder Intelligence", 82],
  ["PropTech", 71],
  ["Market Research", 70]
];

export default function DashboardPage() {
  const top = getTopOpportunities(3);
  const opportunities = getOpportunities();
  const highest = top[0];
  const lowCompetition = opportunities.filter((item) => item.competitionLevel !== "hoch").slice(0, 4);

  return (
    <div>
      <PageHeader
        eyebrow="Founder Intelligence Command Center"
        title="Startup Opportunity Terminal"
        description="Market Signals, Validation Scores und Research Reports fuer wenige, hochwertige Startup-Chancen statt endloser Ideenlisten."
        action={
          <Link href="/pain-point-scanner" className="premium-button">
            <Search size={16} />
            Neue Marktanalyse
          </Link>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <CommandMetric label="Opportunity Score" value={`${highest?.score ?? 0}/100`} helper={highest?.title ?? "Market leader"} icon={BarChart3} />
        <CommandMetric label="Heute entdeckt" value={String(opportunities.length)} helper="kuratierte Chancen" icon={Sparkles} />
        <CommandMetric label="Neue Marktsignale" value="247" helper="aggregierte Research Events" icon={Activity} />
        <CommandMetric label="Validierungen" value="18" helper="aktive Testplaene" icon={LineChart} />
        <CommandMetric label="Watchlist" value={String(watchlistItems.length)} helper="priorisierte Chancen" icon={Star} />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="premium-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cobalt">Trend Charts</p>
              <h2 className="mt-2 text-xl font-bold tracking-tight text-ink">Market Signal Momentum</h2>
            </div>
            <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-cobalt">Live Research Feed</span>
          </div>
          <SignalChart values={[42, 51, 48, 63, 71, 77, 86, 91]} />
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <MiniInsight label="Trending Today" value={highest?.industry ?? "AI Enablement"} />
            <MiniInsight label="Fastest Growing" value="Solar / Handwerk" />
            <MiniInsight label="Most Discussed" value="Founder Tools" />
          </div>
        </div>

        <div className="premium-card p-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-cobalt">Opportunity Heatmap</p>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-ink">Top Kategorien</h2>
          <div className="mt-5 grid gap-3">
            {categories.map(([label, score]) => (
              <div key={label} className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border border-line/70 bg-white p-3 shadow-sm">
                <div>
                  <p className="text-sm font-semibold text-ink">{label}</p>
                  <div className="mt-2 h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-cobalt" style={{ width: `${score}%` }} />
                  </div>
                </div>
                <span className="text-sm font-bold text-cobalt">{score}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cobalt">Highest Score</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink">Top Startup Opportunities</h2>
          </div>
          <Link href="/opportunities" className="secondary-button">
            Alle ansehen
          </Link>
        </div>
        <div className="grid gap-5">
          {top.map((opportunity) => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity} />
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[1fr_1fr]">
        <div className="premium-card p-5">
          <h2 className="text-xl font-bold tracking-tight text-ink">Recent Signals</h2>
          <div className="mt-4 grid gap-3">
            {signalTiles.map((tile) => {
              const Icon = tile.icon;
              return (
                <div key={tile.label} className="rounded-xl border border-line/70 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-cobalt/30 hover:shadow-soft">
                  <div className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-cobalt">
                      <Icon size={17} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-semibold text-ink">{tile.label}</p>
                        <span className="font-bold text-cobalt">{tile.value}</span>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-muted">{tile.helper}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6">
          <section className="premium-card p-5">
            <h2 className="text-xl font-bold tracking-tight text-ink">Low Competition</h2>
            <div className="mt-4 space-y-3">
              {lowCompetition.map((opportunity) => (
                <Link key={opportunity.id} href={`/opportunities/${opportunity.id}`} className="flex items-center justify-between gap-4 rounded-xl border border-line/70 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-cobalt/30 hover:shadow-soft">
                  <div>
                    <p className="font-semibold text-ink">{opportunity.title}</p>
                    <p className="mt-1 text-sm text-muted">{opportunity.industry} - {opportunity.competitionLevel}</p>
                  </div>
                  <ScoreBadge score={opportunity.score} size="sm" />
                </Link>
              ))}
            </div>
          </section>

          <section className="premium-card p-5">
            <h2 className="text-xl font-bold tracking-tight text-ink">Recent Reports & Validation</h2>
            <div className="mt-4 space-y-3">
              {watchlistItems.map((item) => {
                const opportunity = opportunities.find((entry) => entry.id === item.opportunityId);
                return (
                  <div key={item.id} className="rounded-xl border border-line/70 bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-ink">{opportunity?.title ?? item.opportunityId}</p>
                      <span className="rounded-lg bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-800">{item.status}</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">{item.nextAction}</p>
                  </div>
                );
              })}
              {reports.map((report) => (
                <div key={report.id} className="rounded-xl border border-line/70 bg-white p-4 shadow-sm">
                  <p className="font-semibold text-ink">{report.title}</p>
                  <p className="mt-1 text-sm text-muted">{formatDate(report.createdAt)} - Verdict: {report.finalVerdict}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}

function CommandMetric({ label, value, helper, icon: Icon }: { label: string; value: string; helper: string; icon: typeof Activity }) {
  return (
    <div className="premium-card p-5">
      <div className="flex items-center justify-between">
        <span className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-cobalt">
          <Icon size={18} />
        </span>
        <Flame size={16} className="text-amber" />
      </div>
      <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
      <p className="mt-1 text-3xl font-bold tracking-tight text-ink">{value}</p>
      <p className="mt-2 text-sm leading-6 text-muted">{helper}</p>
    </div>
  );
}

function MiniInsight({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line/70 bg-white p-4 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{label}</p>
      <p className="mt-1 text-sm font-semibold text-ink">{value}</p>
    </div>
  );
}

function SignalChart({ values }: { values: number[] }) {
  const width = 620;
  const height = 180;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - ((value - min) / Math.max(1, max - min)) * (height - 24) - 12;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mt-5 h-48 w-full rounded-xl border border-line/70 bg-white p-3 shadow-sm" role="img" aria-label="Market signal trend chart">
      <polyline fill="none" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" points={points} />
      {values.map((value, index) => {
        const x = (index / (values.length - 1)) * width;
        const y = height - ((value - min) / Math.max(1, max - min)) * (height - 24) - 12;
        return <circle key={`${value}-${index}`} cx={x} cy={y} r="5" fill="#2563EB" />;
      })}
    </svg>
  );
}
