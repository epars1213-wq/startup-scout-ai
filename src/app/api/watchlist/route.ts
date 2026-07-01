import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { getOpportunityById } from "@/lib/opportunities";
import { getSupabaseServerClient } from "@/lib/supabase";
import { watchlistSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = watchlistSchema.parse(await request.json());
    const opportunity = getOpportunityById(body.opportunityId);

    if (!opportunity) return NextResponse.json({ error: "Opportunity nicht gefunden." }, { status: 404 });

    const item = {
      id: `watch-${body.opportunityId}-${Date.now()}`,
      opportunityId: body.opportunityId,
      status: body.status,
      notes: body.notes,
      score: opportunity.score,
      lastCheckedDate: new Date().toISOString(),
      nextAction: body.nextAction,
      tags: body.tags
    };

    const supabase = getSupabaseServerClient();
    if (supabase) {
      await supabase.from("watchlist_items").insert({
        id: item.id,
        opportunity_id: item.opportunityId,
        status: item.status,
        notes: item.notes,
        score: item.score,
        last_checked_date: item.lastCheckedDate,
        next_action: item.nextAction,
        tags: item.tags
      });
    }

    return NextResponse.json(item);
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ error: "Ungueltige Eingaben.", details: error.flatten() }, { status: 400 });
    return NextResponse.json({ error: "Watchlist konnte nicht gespeichert werden." }, { status: 500 });
  }
}
