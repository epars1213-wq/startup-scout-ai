import { NextResponse } from "next/server";
import { z, ZodError } from "zod";
import { generateOpportunityAnalysis } from "@/lib/openai";

const schema = z.object({ opportunityId: z.string().min(2) });

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    return NextResponse.json(await generateOpportunityAnalysis(body.opportunityId));
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ error: "Ungueltige Eingaben.", details: error.flatten() }, { status: 400 });
    return NextResponse.json({ error: "Analyse konnte nicht erzeugt werden." }, { status: 500 });
  }
}
