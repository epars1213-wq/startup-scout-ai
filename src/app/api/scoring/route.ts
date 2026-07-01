import { NextResponse } from "next/server";
import { z, ZodError } from "zod";
import { getOpportunityById } from "@/lib/opportunities";
import { explainScore } from "@/lib/scoring";

const schema = z.object({ opportunityId: z.string().min(2) });

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    const opportunity = getOpportunityById(body.opportunityId);
    if (!opportunity) return NextResponse.json({ error: "Opportunity nicht gefunden." }, { status: 404 });

    return NextResponse.json({
      score: opportunity.score,
      breakdown: opportunity.scoreBreakdown,
      explanation: explainScore(opportunity)
    });
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ error: "Ungueltige Eingaben.", details: error.flatten() }, { status: 400 });
    return NextResponse.json({ error: "Scoring fehlgeschlagen." }, { status: 500 });
  }
}
