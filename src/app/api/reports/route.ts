import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { generateReport } from "@/lib/reports";
import { reportSchema } from "@/lib/validation";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = reportSchema.parse(await request.json());
    const report = generateReport(body.opportunityId);
    const supabase = getSupabaseServerClient();

    if (supabase) {
      await supabase.from("reports").insert({
        id: report.id,
        opportunity_id: report.opportunityId,
        title: report.title,
        executive_summary: report.executiveSummary,
        problem_validation: report.problemValidation,
        market_signals: report.marketSignals,
        competitor_analysis: report.competitorAnalysis,
        monetization_strategy: report.monetizationStrategy,
        mvp_roadmap: report.mvpRoadmap,
        go_to_market_plan: report.goToMarketPlan,
        risks: report.risks,
        final_verdict: report.finalVerdict
      });
    }

    return NextResponse.json(report);
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ error: "Ungueltige Eingaben.", details: error.flatten() }, { status: 400 });
    return NextResponse.json({ error: "Report konnte nicht erzeugt werden." }, { status: 500 });
  }
}
