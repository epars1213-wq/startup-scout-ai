import { NextResponse } from "next/server";
import { z, ZodError } from "zod";
import { searchMarketSignals } from "@/lib/search";

const schema = z.object({ query: z.string().min(2).max(240) });

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json());
    return NextResponse.json(await searchMarketSignals(body.query));
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ error: "Ungueltige Eingaben.", details: error.flatten() }, { status: 400 });
    return NextResponse.json({ error: "Suche fehlgeschlagen." }, { status: 500 });
  }
}
