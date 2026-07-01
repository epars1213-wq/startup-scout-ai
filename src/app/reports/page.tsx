import Link from "next/link";
import { FileText } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { reports } from "@/lib/mock-data";
import { getOpportunityById, getTopOpportunities } from "@/lib/opportunities";
import { ReportGenerator } from "@/components/report-generator";

export default function ReportsPage() {
  const defaultOpportunity = getTopOpportunities(1)[0];

  return (
    <div>
      <PageHeader
        eyebrow="Startup Report Generator"
        title="Speicherbare Investment- und MVP-Reports"
        description="Reports strukturieren Problemvalidierung, Marktsignale, Wettbewerber, Monetarisierung, MVP-Roadmap, GTM, Risiken und finalen Verdict."
      />

      {defaultOpportunity ? <ReportGenerator opportunityId={defaultOpportunity.id} /> : null}

      <section className="premium-card mt-6 p-5">
        <h2 className="text-xl font-bold tracking-tight text-ink">Saved Reports</h2>
        <div className="mt-4 grid gap-4">
          {reports.map((report) => {
            const opportunity = getOpportunityById(report.opportunityId);
            return (
              <Link key={report.id} href={`/opportunities/${report.opportunityId}`} className="flex items-start gap-4 rounded-xl border border-line/70 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-cobalt/30 hover:shadow-soft">
                <span className="rounded-xl bg-blue-50 p-2 text-cobalt">
                  <FileText size={18} />
                </span>
                <span>
                  <span className="block font-semibold text-ink">{report.title}</span>
                  <span className="mt-1 block text-sm text-muted">{opportunity?.title ?? report.opportunityId} - Verdict: {report.finalVerdict}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
