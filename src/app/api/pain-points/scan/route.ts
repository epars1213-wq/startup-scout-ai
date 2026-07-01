import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { scanPainPoints } from "@/lib/pain-points";

export async function POST(request: Request) {
  const rate = checkRateLimit(request.headers.get("x-forwarded-for") ?? "local");
  if (!rate.allowed) return NextResponse.json({ error: "Rate limit erreicht." }, { status: 429 });

  try {
    const body = await request.json();
    return NextResponse.json(await scanPainPoints(body));
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ error: "Ungueltige Eingaben.", details: error.flatten() }, { status: 400 });
    return NextResponse.json({ error: "Scan fehlgeschlagen." }, { status: 500 });
  }
}
