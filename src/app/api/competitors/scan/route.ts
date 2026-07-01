import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { scanCompetitors } from "@/lib/competitors";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const rate = checkRateLimit(request.headers.get("x-forwarded-for") ?? "local");
  if (!rate.allowed) return NextResponse.json({ error: "Rate limit erreicht." }, { status: 429 });

  try {
    const body = await request.json();
    return NextResponse.json(await scanCompetitors(body));
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ error: "Ungueltige Eingaben.", details: error.flatten() }, { status: 400 });
    return NextResponse.json({ error: "Wettbewerbsscan fehlgeschlagen." }, { status: 500 });
  }
}
