import { z } from "zod";

export const scannerSchema = z.object({
  niche: z.string().trim().min(2).max(120),
  audience: z.string().trim().min(2).max(120),
  problemArea: z.string().trim().min(2).max(160),
  countryLanguage: z.string().trim().min(2).max(80)
});

export const competitorScanSchema = z.object({
  opportunityTitle: z.string().trim().min(2).max(160),
  industry: z.string().trim().min(2).max(120),
  targetCustomer: z.string().trim().min(2).max(120).optional(),
  problemArea: z.string().trim().min(2).max(160).optional(),
  country: z.string().trim().min(2).max(80).default("DACH")
});

export const reportSchema = z.object({
  opportunityId: z.string().trim().min(2).max(120)
});

export const watchlistSchema = z.object({
  opportunityId: z.string().trim().min(2).max(120),
  status: z.string().trim().min(2).max(80).default("Neu"),
  notes: z.string().trim().max(1000).default(""),
  nextAction: z.string().trim().max(500).default("Naechsten Validierungsschritt definieren"),
  tags: z.array(z.string().trim().max(40)).max(8).default([])
});
