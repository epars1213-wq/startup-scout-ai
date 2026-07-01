import Link from "next/link";
import { ArrowRight, BarChart3, Clock, FileText, ListPlus, MapPin, ShieldCheck, WalletCards } from "lucide-react";
import type { Opportunity } from "@/lib/types";
import { ScoreBadge } from "@/components/score-badge";

export function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  const breakdown = opportunity.scoreBreakdown;
  const demand = breakdown.demand.value;
  const competition = breakdown.competitionGap.value;
  const monetization = breakdown.monetization.value;
  const execution = breakdown.mvpFeasibility.value;
  const founderFit = breakdown.founderFit.value;
  const aiPotential = Math.min(20, Math.round((demand + execution) / 2));
  const timing = Math.min(20, Math.round((demand + monetization) / 2));
  const revenuePotential = monetization >= 12 ? "High" : monetization >= 9 ? "Medium" : "Emerging";
  const validationDifficulty = opportunity.technicalDifficulty === "hoch" ? "High" : opportunity.technicalDifficulty === "mittel" ? "Medium" : "Low";

  return (
    <article className="premium-card p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap gap-2 text-xs font-medium text-muted">
            <span className="rounded-lg bg-blue-50 px-2 py-1 font-semibold text-cobalt">{opportunity.industry}</span>
            <span className="rounded-lg bg-slate-100 px-2 py-1 font-semibold text-slate-700">{opportunity.customerType}</span>
            <span className="rounded-lg bg-slate-100 px-2 py-1 font-semibold text-slate-700">{opportunity.model}</span>
          </div>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-ink">{opportunity.title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{opportunity.shortPitch}</p>
        </div>
        <ScoreBadge score={opportunity.score} />
      </div>

      <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-signal" />
          {opportunity.country}
        </div>
        <div className="flex items-center gap-2">
          <WalletCards size={16} className="text-cobalt" />
          {opportunity.budgetRequired}
        </div>
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-amber" />
          {opportunity.timeToMvp}
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_0.7fr]">
        <div className="grid gap-3 sm:grid-cols-2">
          <MiniMetric label="Demand Score" value={`${demand}/20`} />
          <MiniMetric label="Competition Score" value={`${competition}/20`} />
          <MiniMetric label="AI Fit" value={`${aiPotential}/20`} />
          <MiniMetric label="Revenue Potential" value={revenuePotential} />
          <MiniMetric label="Validation Difficulty" value={validationDifficulty} />
          <MiniMetric label="Pricing Model" value={opportunity.monetizationType} />
        </div>
        <div className="rounded-xl border border-line/80 bg-slate-50 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Trend</p>
            <BarChart3 size={16} className="text-cobalt" />
          </div>
          <Sparkline values={[42, demand * 4, monetization * 6, opportunity.score - 12, opportunity.score]} />
          <p className="mt-3 text-sm leading-6 text-slate-600">
            <span className="font-semibold text-ink">Warum jetzt:</span> {opportunity.trendSignal}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Score Breakdown</p>
        <div className="mt-3 grid gap-2">
          <ProgressRow label="Demand" value={demand} max={20} />
          <ProgressRow label="Competition" value={competition} max={20} />
          <ProgressRow label="Monetization" value={monetization} max={15} />
          <ProgressRow label="Execution" value={execution} max={15} />
          <ProgressRow label="AI Potential" value={aiPotential} max={20} />
          <ProgressRow label="Founder Fit" value={founderFit} max={10} />
          <ProgressRow label="Market Timing" value={timing} max={20} />
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-line/80 bg-white p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-2">
          <Info label="Ideal Customer" value={opportunity.targetCustomer} />
          <Info label="Problem Summary" value={opportunity.problem} />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {["AI Native", opportunity.customerType, opportunity.model, "Subscription", "High Margin", opportunity.competitionLevel === "niedrig" ? "Low Competition" : "Validated Competition"].map((badge) => (
          <span key={badge} className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-cobalt">
            {badge}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-line/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">Region: {opportunity.country} - MVP: {opportunity.timeToMvp}</p>
        <div className="flex flex-wrap gap-2">
          <Link href={`/opportunities/${opportunity.id}`} className="premium-button">
          Detail ansehen
          <ArrowRight size={16} />
          </Link>
          <button className="secondary-button px-3">
            <ListPlus size={16} />
            Watchlist
          </button>
          <button className="secondary-button px-3">
            <FileText size={16} />
            PDF Report
          </button>
          <Link href="/pain-point-scanner" className="secondary-button px-3">
            <ShieldCheck size={16} />
            Validieren
          </Link>
        </div>
      </div>
    </article>
  );
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line/70 bg-white p-3 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-[0.1em] text-muted">{label}</p>
      <p className="mt-1 text-sm font-semibold text-ink">{value}</p>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.1em] text-muted">{label}</p>
      <p className="mt-1 text-sm leading-6 text-slate-700">{value}</p>
    </div>
  );
}

function ProgressRow({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div className="grid grid-cols-[7rem_1fr_3rem] items-center gap-3 text-xs">
      <span className="font-semibold text-slate-600">{label}</span>
      <span className="h-2 rounded-full bg-slate-100">
        <span className="block h-2 rounded-full bg-cobalt" style={{ width: `${pct}%` }} />
      </span>
      <span className="text-right font-bold text-ink">{value}/{max}</span>
    </div>
  );
}

function Sparkline({ values }: { values: number[] }) {
  const width = 220;
  const height = 72;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - ((value - min) / Math.max(1, max - min)) * (height - 10) - 5;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mt-3 h-20 w-full" role="img" aria-label="Trend Chart">
      <polyline fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points={points} />
      {values.map((value, index) => {
        const x = (index / (values.length - 1)) * width;
        const y = height - ((value - min) / Math.max(1, max - min)) * (height - 10) - 5;
        return <circle key={`${value}-${index}`} cx={x} cy={y} r="3" fill="#2563EB" />;
      })}
    </svg>
  );
}
