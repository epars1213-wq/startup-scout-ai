"use client";

import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  Clipboard,
  Download,
  ExternalLink,
  FileText,
  Flag,
  Gauge,
  Layers3,
  Lightbulb,
  LineChart,
  LockKeyhole,
  Save,
  ShieldAlert,
  Star,
  Target,
  Users
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import type { PainPointAnalysisResult, Verdict } from "@/lib/types";

const navItems = [
  ["summary", "Summary"],
  ["opportunity", "Opportunity"],
  ["market", "Market"],
  ["pain", "Pain Points"],
  ["competition", "Competition"],
  ["mvp", "MVP"],
  ["gtm", "GTM"],
  ["model", "Model"],
  ["risks", "Risks"],
  ["swot", "SWOT"],
  ["actions", "Actions"]
];

export function StartupOpportunityReport({ result }: { result: PainPointAnalysisResult }) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "saved" | "watchlist">("idle");

  async function copySummary() {
    const text = `${result.recommendedStartup.name}: ${result.opportunityScore.score}/100, ${result.opportunityScore.verdict}. ${result.opportunityScore.summary}`;
    await navigator.clipboard?.writeText(text);
    setCopyState("copied");
  }

  return (
    <div className="space-y-5">
      <nav className="sticky top-4 z-10 hidden rounded-xl border border-line/80 bg-white/88 p-2 shadow-soft backdrop-blur-xl xl:block">
        <div className="flex flex-wrap gap-1">
          {navItems.map(([href, label]) => (
            <a key={href} href={`#${href}`} className="rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-cobalt">
              {label}
            </a>
          ))}
        </div>
      </nav>

      <motion.section
        id="summary"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="premium-card overflow-hidden p-6"
      >
        <div className="grid gap-6 xl:grid-cols-[auto_1fr_auto] xl:items-center">
          <CircularScore score={result.opportunityScore.score} />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cobalt">Executive Summary</p>
              {result.isMock ? <span className="rounded-lg bg-amber-50 px-2 py-1 text-xs font-bold text-amber-800">Research Dataset</span> : null}
              <span className="rounded-lg bg-blue-50 px-2 py-1 text-xs font-bold text-cobalt">Provider: {result.provider}</span>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink">{result.recommendedStartup.name}</h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">{result.opportunityScore.summary}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <VerdictBadge verdict={result.opportunityScore.verdict} />
            <MiniBadge label="Konfidenz" value={result.opportunityScore.confidence} tone="blue" />
          </div>
        </div>
      </motion.section>

      <section id="opportunity" className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <ReportCard title="Business Opportunity" icon={BriefcaseBusiness}>
          <InfoGrid
            items={[
              ["Recommended Startup", result.recommendedStartup.name],
              ["Pitch", result.recommendedStartup.pitch],
              ["Problem solved", result.recommendedStartup.problemSolved],
              ["Target customer", result.recommendedStartup.targetCustomer],
              ["Willingness to pay", result.recommendedStartup.willingnessToPay]
            ]}
          />
        </ReportCard>

        <ReportCard title="Pricing Ladder" icon={Layers3}>
          <div className="grid gap-3 sm:grid-cols-2">
            {result.recommendedStartup.recommendedPricing.map((tier) => (
              <div key={tier.tier} className="rounded-xl border border-line/80 bg-gradient-to-br from-white to-blue-50/40 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
                <p className="text-xs font-semibold uppercase text-muted">{tier.tier}</p>
                <p className="mt-1 text-2xl font-semibold text-ink">{tier.price}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{tier.description}</p>
              </div>
            ))}
          </div>
        </ReportCard>
      </section>

      <section id="market">
        <ReportCard title="Market Analysis" icon={LineChart}>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {result.marketAnalysis.map((item) => (
              <KpiCard key={item.label} label={item.label} value={item.value} explanation={item.explanation} trend={item.trend} />
            ))}
          </div>
        </ReportCard>
      </section>

      <section id="pain">
        <ReportCard title="Pain Point Analysis" icon={Target}>
          <div className="grid gap-3 lg:grid-cols-3">
            {result.painPointCards.map((pain) => (
              <div key={pain.painPoint} className="rounded-xl border border-line/80 bg-gradient-to-br from-white to-slate-50 p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-ink">{pain.painPoint}</h3>
                  <span className="rounded-lg bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-800">{pain.painScore}/100</span>
                </div>
                <Progress value={pain.painScore} />
                <dl className="mt-4 grid gap-3 text-sm">
                  <Pair label="Frequency" value={pain.frequency} />
                  <Pair label="Urgency" value={pain.urgency} />
                  <Pair label="Evidence" value={pain.evidence} />
                  <Pair label="Example quote" value={`"${pain.exampleQuote}"`} />
                  <Pair label="Root Cause" value={pain.rootCause} />
                  <Pair label="Potential Solution" value={pain.potentialSolution} />
                </dl>
              </div>
            ))}
          </div>
        </ReportCard>
      </section>

      <section>
        <ReportCard title="Evidence Signals" icon={Gauge}>
          <div className="grid gap-3">
            {result.evidenceSignals.map((signal) => (
              <div key={`${signal.source}-${signal.signal}`} className="grid gap-3 rounded-xl border border-line/80 bg-white p-4 shadow-sm transition hover:bg-blue-50/40 md:grid-cols-[0.8fr_1.1fr_0.4fr_0.5fr_1.2fr]">
                <Cell label="Source" value={signal.source} strong />
                <Cell label="Signal" value={signal.signal} />
                <Cell label="Count" value={String(signal.count)} strong />
                <Cell label="Confidence" value={signal.confidence} />
                <Cell label="Example evidence" value={signal.exampleEvidence} />
              </div>
            ))}
          </div>
        </ReportCard>
      </section>

      <section>
        <ReportCard title="Evidence Sources" icon={ExternalLink}>
          <div className="grid gap-3">
            {result.evidenceSources.map((source) => (
              <a
                key={`${source.title}-${source.query}`}
                href={source.url ?? "#"}
                target={source.url ? "_blank" : undefined}
                rel={source.url ? "noreferrer" : undefined}
                className="grid gap-3 rounded-xl border border-line/80 bg-white p-4 shadow-sm transition hover:bg-blue-50/40 md:grid-cols-[0.9fr_0.7fr_0.45fr_1.4fr]"
              >
                <Cell label="Title" value={source.title} strong />
                <Cell label="Source" value={source.isFallback ? "Research Dataset" : source.source} />
                <Cell label="Relevance" value={`${Math.round(source.relevanceScore * 100)}%`} strong />
                <Cell label="Snippet" value={source.snippet} />
              </a>
            ))}
          </div>
        </ReportCard>
      </section>

      <section id="competition">
        <ReportCard title="Competitor Analysis" icon={BarChart3}>
          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="min-w-full divide-y divide-line text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-muted">
                <tr>
                  <th className="px-4 py-3">Competitor</th>
                  <th className="px-4 py-3">Target Market</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Strength</th>
                  <th className="px-4 py-3">Weakness</th>
                  <th className="px-4 py-3">Gap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {result.competitors.map((competitor, index) => (
                  <tr key={competitor.name} className={`cursor-pointer align-top transition hover:bg-blue-50/60 ${index % 2 === 1 ? "bg-slate-50/70" : "bg-white"}`}>
                    <td className="px-4 py-4 font-semibold text-ink">{competitor.name}</td>
                    <td className="px-4 py-4 text-slate-600">{competitor.targetMarket}</td>
                    <td className="px-4 py-4 text-slate-600">{competitor.price}</td>
                    <td className="px-4 py-4 text-slate-600">{competitor.strength}</td>
                    <td className="px-4 py-4 text-slate-600">{competitor.weakness}</td>
                    <td className="px-4 py-4 text-slate-600">{competitor.gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-950">
            <span className="font-semibold">Opportunity Gap:</span> {result.competitionGap.openMarketGap}
          </div>
        </ReportCard>
      </section>

      <section id="mvp" className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <ReportCard title="MVP Roadmap" icon={Flag}>
          <div className="space-y-3">
            {result.mvpRoadmap.map((item, index) => (
              <motion.div
                key={item.week}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.28, delay: index * 0.04 }}
                className="grid grid-cols-[auto_1fr] gap-3"
              >
                <div className="flex flex-col items-center">
                  <span className="flex size-8 items-center justify-center rounded-xl bg-cobalt text-xs font-bold text-white shadow-lift">{index + 1}</span>
                  {index < result.mvpRoadmap.length - 1 ? <span className="h-full w-px bg-line" /> : null}
                </div>
                <div className="rounded-xl border border-line/80 bg-white p-4 shadow-sm">
                  <p className="text-xs font-semibold uppercase text-muted">{item.week}</p>
                  <p className="mt-1 font-semibold text-ink">{item.milestone}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.outcome}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </ReportCard>

        <ReportCard title="Feature Priority" icon={Star}>
          <div className="grid gap-3">
            {result.featurePriorities.map((feature) => (
              <div key={feature.feature} className="rounded-xl border border-line/80 bg-white p-4 shadow-sm transition hover:border-cobalt/30 hover:bg-blue-50/30">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="rounded-lg bg-blue-50 px-2 py-1 text-xs font-bold text-cobalt">{feature.group}</span>
                    <p className="mt-2 font-semibold text-ink">{feature.feature}</p>
                  </div>
                  <span className="text-lg font-semibold text-signal">{feature.priorityScore}</span>
                </div>
                <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  <Pair label="Business impact" value={feature.businessImpact} />
                  <Pair label="Development effort" value={feature.developmentEffort} />
                </div>
              </div>
            ))}
          </div>
        </ReportCard>
      </section>

      <section id="gtm" className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <ReportCard title="First 100 Customers" icon={Users}>
          <p className="text-sm leading-6 text-slate-600">{result.goToMarket.first100Customers}</p>
          <div className="mt-4 space-y-3">
            <Pair label="Outreach angle" value={result.first100CustomersPlan.outreachAngle} />
            <Pair label="Best first niche" value={result.first100CustomersPlan.bestFirstNiche} />
            <Pair label="Launch strategy" value={result.first100CustomersPlan.recommendedLaunchStrategy} />
          </div>
        </ReportCard>

        <ReportCard title="Go To Market Channels" icon={ArrowRight}>
          <div className="grid gap-3">
            {result.goToMarket.channels.map((channel) => (
              <div key={channel.channel} className="grid gap-3 rounded-xl border border-line/80 bg-white p-4 shadow-sm transition hover:bg-blue-50/40 md:grid-cols-[0.7fr_1.2fr_0.55fr_0.55fr]">
                <Cell label="Channel" value={channel.channel} strong />
                <Cell label="Approach" value={channel.approach} />
                <Cell label="CAC" value={channel.estimatedCac} />
                <Cell label="Conversion" value={channel.estimatedConversion} />
              </div>
            ))}
          </div>
        </ReportCard>
      </section>

      <section id="model" className="grid gap-5 lg:grid-cols-2">
        <ReportCard title="Business Model" icon={LockKeyhole}>
          <InfoGrid
            items={[
              ["Pricing recommendation", result.businessModel.pricingRecommendation],
              ["Subscription", result.businessModel.subscription],
              ["One-time", result.businessModel.oneTime],
              ["Freemium", result.businessModel.freemium],
              ["LTV estimate", result.businessModel.ltvEstimate],
              ["Revenue potential", result.businessModel.revenuePotential]
            ]}
          />
        </ReportCard>

        <ReportCard title="Upsells" icon={Lightbulb}>
          <Checklist items={result.businessModel.upsells} />
        </ReportCard>
      </section>

      <section id="risks">
        <ReportCard title="Risks" icon={ShieldAlert}>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {result.risks.map((risk) => (
              <div key={risk.label} className="rounded-xl border border-line/80 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-ink">{risk.label}</p>
                  <span className="rounded-lg bg-rose-50 px-2 py-1 text-xs font-bold text-rose-700">{risk.severity}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{risk.description}</p>
                <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                  <Pair label="Probability" value={risk.probability ?? risk.severity} />
                  <Pair label="Impact" value={risk.impact ?? risk.severity} />
                </div>
                <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-600">{risk.mitigation}</p>
              </div>
            ))}
          </div>
        </ReportCard>
      </section>

      <section id="swot">
        <ReportCard title="SWOT" icon={AlertTriangle}>
          <div className="grid gap-3 md:grid-cols-2">
            <SwotBlock title="Strengths" items={result.swot.strengths} tone="green" />
            <SwotBlock title="Weaknesses" items={result.swot.weaknesses} tone="amber" />
            <SwotBlock title="Opportunities" items={result.swot.opportunities} tone="blue" />
            <SwotBlock title="Threats" items={result.swot.threats} tone="rose" />
          </div>
        </ReportCard>
      </section>

      <section className="rounded-xl border border-ink bg-ink p-6 text-white shadow-premium">
        <div className="grid gap-5 lg:grid-cols-[auto_1fr] lg:items-center">
          <VerdictBadge verdict={result.aiRecommendation.verdict} inverse />
          <div>
            <p className="text-xs font-semibold uppercase text-slate-300">AI Recommendation</p>
            <h3 className="mt-2 text-3xl font-semibold">{result.aiRecommendation.verdict}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-200">{result.aiRecommendation.why}</p>
          </div>
        </div>
      </section>

      <section id="actions" className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
        <ReportCard title="Next Actions" icon={CheckCircle2}>
          <div className="space-y-3">
            {result.nextActions.map((action, index) => (
              <div key={action.title} className="flex gap-3 rounded-xl border border-line/80 bg-white p-4 shadow-sm">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-xl bg-cobalt text-xs font-bold text-white">{index + 1}</span>
                <div>
                  <p className="font-semibold text-ink">{action.title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{action.description}</p>
                </div>
              </div>
            ))}
          </div>
        </ReportCard>

        <ReportCard title="Export" icon={FileText}>
          <div className="grid gap-3">
            <ActionButton icon={Download} label="Export PDF" onClick={() => window.print()} />
            <ActionButton icon={Save} label="Save Report" onClick={() => setCopyState("saved")} />
            <ActionButton icon={Star} label="Add to Watchlist" onClick={() => setCopyState("watchlist")} />
            <ActionButton icon={Clipboard} label="Copy Summary" onClick={copySummary} />
          </div>
          {copyState !== "idle" ? (
            <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm font-medium text-emerald-800">
              {copyState === "copied" ? "Summary kopiert." : copyState === "saved" ? "Report lokal vorgemerkt." : "Opportunity fuer Watchlist vorgemerkt."}
            </p>
          ) : null}
        </ReportCard>
      </section>
    </div>
  );
}

function ReportCard({ title, icon: Icon, children }: { title: string; icon: LucideIcon; children: React.ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.34, ease: "easeOut" }}
      className="premium-card p-5"
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="flex size-9 items-center justify-center rounded-xl bg-blue-50 text-cobalt">
          <Icon size={18} />
        </span>
        <h3 className="text-lg font-bold tracking-tight text-ink">{title}</h3>
      </div>
      {children}
    </motion.section>
  );
}

function CircularScore({ score }: { score: number }) {
  return (
    <div
      className="grid size-36 place-items-center rounded-full shadow-lift"
      style={{ background: `conic-gradient(#0f766e ${score * 3.6}deg, #e5e7eb 0deg)` }}
      aria-label={`Opportunity Score ${score} von 100`}
    >
      <div className="grid size-28 place-items-center rounded-full bg-white text-center shadow-inner">
        <div>
          <p className="text-4xl font-semibold text-ink">{score}</p>
          <p className="text-xs font-semibold uppercase text-muted">/100</p>
        </div>
      </div>
    </div>
  );
}

function VerdictBadge({ verdict, inverse }: { verdict: Verdict; inverse?: boolean }) {
  const tone = verdictTone(verdict);
  const classes = inverse ? "border-white/20 bg-white/10 text-white" : tone.className;

  return (
    <div className={`rounded-xl border p-3 ${classes}`}>
      <p className="text-xs font-semibold uppercase opacity-80">Verdict</p>
      <p className="mt-1 text-xl font-semibold">{tone.label}</p>
    </div>
  );
}

function MiniBadge({ label, value, tone }: { label: string; value: string; tone: "green" | "blue" | "amber" | "rose" }) {
  const toneClass = {
    green: "border-emerald-200 bg-emerald-50 text-emerald-800",
    blue: "border-blue-200 bg-blue-50 text-blue-800",
    amber: "border-amber-200 bg-amber-50 text-amber-800",
    rose: "border-rose-200 bg-rose-50 text-rose-800"
  }[tone];

  return (
    <div className={`rounded-xl border p-3 ${toneClass}`}>
      <p className="text-xs font-semibold uppercase opacity-80">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}

function KpiCard({ label, value, explanation, trend }: { label: string; value: string; explanation: string; trend: string }) {
  const numeric = Number(value.match(/\d+/)?.[0] ?? 72);

  return (
    <div className="rounded-xl border border-line/80 bg-gradient-to-br from-white to-slate-50 p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase text-muted">{label}</p>
          <p className="mt-1 text-2xl font-semibold text-ink">{value}</p>
        </div>
        <span className="rounded-lg bg-white px-2 py-1 text-xs font-semibold text-signal">{trend}</span>
      </div>
      <Progress value={Math.min(numeric, 100)} />
      <p className="mt-3 text-sm leading-6 text-slate-600">{explanation}</p>
    </div>
  );
}

function Progress({ value }: { value: number }) {
  return (
    <div className="mt-3 h-2 rounded-full bg-slate-200">
      <div className="h-2 rounded-full bg-signal" style={{ width: `${Math.max(4, Math.min(value, 100))}%` }} />
    </div>
  );
}

function InfoGrid({ items }: { items: Array<[string, string]> }) {
  return (
    <div className="grid gap-3">
      {items.map(([label, value]) => (
        <Pair key={label} label={label} value={value} />
      ))}
    </div>
  );
}

function Pair({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <dt className="text-xs font-semibold uppercase text-muted">{label}</dt>
      <dd className="mt-1 text-sm leading-6 text-slate-700">{value}</dd>
    </div>
  );
}

function Cell({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase text-muted md:hidden">{label}</p>
      <p className={`mt-1 text-sm leading-6 ${strong ? "font-semibold text-ink" : "text-slate-600"}`}>{value}</p>
    </div>
  );
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sm leading-6 text-slate-600">
          <CheckCircle2 size={15} className="mt-1 shrink-0 text-signal" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function SwotBlock({ title, items, tone }: { title: string; items: string[]; tone: "green" | "blue" | "amber" | "rose" }) {
  const toneClass = {
    green: "bg-emerald-50 text-emerald-950",
    blue: "bg-blue-50 text-blue-950",
    amber: "bg-amber-50 text-amber-950",
    rose: "bg-rose-50 text-rose-950"
  }[tone];

  return (
    <div className={`rounded-xl p-4 ${toneClass}`}>
      <p className="font-semibold">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="text-sm leading-6">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ActionButton({ icon: Icon, label, onClick }: { icon: LucideIcon; label: string; onClick: () => void | Promise<void> }) {
  return (
    <button onClick={onClick} className="secondary-button">
      <Icon size={16} />
      {label}
    </button>
  );
}

function verdictTone(verdict: Verdict) {
  if (verdict === "Build") return { label: "BUILD", className: "border-emerald-200 bg-emerald-50 text-emerald-800" };
  if (verdict === "Test") return { label: "TEST", className: "border-blue-200 bg-blue-50 text-blue-800" };
  if (verdict === "Watch") return { label: "WATCH", className: "border-amber-200 bg-amber-50 text-amber-800" };
  return { label: "AVOID", className: "border-rose-200 bg-rose-50 text-rose-800" };
}
