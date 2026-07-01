# Startup Scout AI

AI-powered Opportunity Intelligence fuer Gruender, Studios und Investoren.

Positionierung: **Bloomberg Terminal fuer Startup Opportunities**. Die App erzeugt keine generische Ideenliste, sondern priorisiert wenige Chancen mit strukturierten Daten, transparentem Scoring, Evidenz und naechsten Validierungsschritten.

## Features

- Dashboard mit Top 3 Opportunities, Trend-Signalen, Watchlist und Reports
- Opportunity Explorer mit Filtern nach Industrie, Kundentyp, Modell, Land, Schwierigkeit und Wettbewerb
- Detailseiten mit Problem, Alternativen, Zahlungsbereitschaft, Pricing, MVP-Scope, GTM, Risiken und AI Verdict
- Transparentes 0-100 Scoring mit Kategorie-Score, Erklaerung, Konfidenz und Evidenz
- Pain Point Scanner mit Websuche und klar markiertem Mock-Modus
- Competitor Scanner mit Preisen, Staerken, Schwaechen, Marktposition und Opportunity Gap
- Startup Report Generator mit Supabase-Persistenz, sobald Keys gesetzt sind
- Watchlist-Datenmodell mit Status, Notizen, Score, Last Checked, Next Action und Tags
- Reddit API, Google Trends und Stripe-ready Architektur als produktionsnahe Platzhalter

## Tech Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS
- Supabase / PostgreSQL
- OpenAI API
- Tavily oder SerpAPI fuer Websuche
- Zod fuer Input Validation

## Lokaler Start

```bash
npm install
npm run dev
```

Dann `http://localhost:3000/dashboard` oeffnen.

## Environment

Kopiere `.env.example` zu `.env.local` und fuelle bei Bedarf:

```bash
OPENAI_API_KEY=
TAVILY_API_KEY=
SERPAPI_API_KEY=
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Ohne Keys funktioniert die App vollstaendig im Mock-Modus. Mock-Daten werden in Scanner- und Competitor-Flows klar markiert.

## Supabase Setup

1. Neues Supabase-Projekt erstellen.
2. `supabase/schema.sql` im SQL Editor ausfuehren.
3. `supabase/seed.sql` ausfuehren.
4. `SUPABASE_URL`, `SUPABASE_ANON_KEY` und optional `SUPABASE_SERVICE_ROLE_KEY` setzen.

Die App liest aktuell aus lokalem Seed-Code und schreibt Reports/Watchlist optional nach Supabase, wenn Server-Keys vorhanden sind. Das haelt den MVP lokal lauffaehig und macht die Persistenz spaeter leicht austauschbar.

## Wichtige Services

- `src/lib/mock-data.ts`: kuratierte Seed-Opportunities
- `src/lib/scoring.ts`: 0-100 Scoring und Erklaerungen
- `src/lib/search.ts`: Tavily > SerpAPI > Mock-Signale
- `src/lib/pain-points.ts`: Pain-Point-Clustering
- `src/lib/competitors.ts`: Wettbewerbsanalyse mit Fallback
- `src/lib/reports.ts`: strukturierter Report Generator
- `src/lib/openai.ts`: OpenAI Analyse mit lokalem Fallback
- `src/lib/supabase.ts`: serverseitiger Supabase Client ohne Client-Key-Leak

## API Routes

- `POST /api/opportunity-analysis`
- `POST /api/search`
- `POST /api/scoring`
- `POST /api/pain-points/scan`
- `POST /api/competitors/scan`
- `POST /api/reports`
- `POST /api/watchlist`

Alle relevanten Eingaben werden validiert. Rate Limiting ist als In-Memory-Platzhalter vorbereitet und sollte in Produktion durch Redis, Upstash oder Supabase Edge-nahe Infrastruktur ersetzt werden.

## Produktionshinweise

- API-Keys nie in Client Components verwenden.
- Mock-Daten nicht als Live-Evidenz ausgeben.
- Scores immer mit Erklaerung, Konfidenz und Evidenz anzeigen.
- Reports und Watchlist pro Nutzer absichern, sobald Auth aktiviert wird.
- Stripe Checkout, Webhooks und Plan-Gating koennen auf `billing_customers` aufbauen.
