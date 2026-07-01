import OpenAI from "openai";
import { getOpportunityById } from "@/lib/opportunities";
import { explainScore } from "@/lib/scoring";

const client = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export async function generateOpportunityAnalysis(opportunityId: string) {
  const opportunity = getOpportunityById(opportunityId);

  if (!opportunity) {
    throw new Error("Opportunity nicht gefunden.");
  }

  if (!client) {
    const explanation = explainScore(opportunity);
    return {
      isMock: true,
      analysis: `${explanation.summary} Research Mode: Es wird eine strukturierte lokale Analyse verwendet. Naechster Schritt: ${opportunity.first100CustomersPlan[0]}`
    };
  }

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.2,
    messages: [
      {
        role: "system",
        content:
          "Du bist ein vorsichtiger Opportunity-Analyst. Antworte auf Deutsch, knapp, evidenzorientiert und ohne unbelegte Gewissheit."
      },
      {
        role: "user",
        content: `Analysiere diese Startup-Opportunity und erklaere Score, Risiken und naechste Tests:\n${JSON.stringify(opportunity)}`
      }
    ]
  });

  return {
    isMock: false,
    analysis: response.choices[0]?.message.content ?? "Keine Analyse erzeugt."
  };
}
