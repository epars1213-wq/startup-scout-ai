create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique,
  email text unique,
  full_name text,
  plan text not null default 'mock_free',
  stripe_customer_id text,
  created_at timestamptz not null default now()
);

create table if not exists public.opportunities (
  id text primary key,
  title text not null,
  short_pitch text not null,
  industry text not null,
  target_customer text not null,
  customer_type text not null,
  model text not null,
  country text not null,
  budget_required text not null,
  technical_difficulty text not null,
  monetization_type text not null,
  competition_level text not null,
  time_to_mvp text not null,
  trend_signal text not null,
  problem text not null,
  existing_alternatives jsonb not null default '[]'::jsonb,
  why_weak text not null,
  willingness_to_pay text not null,
  suggested_pricing text not null,
  mvp_features jsonb not null default '[]'::jsonb,
  estimated_timeline text not null,
  marketing_channels jsonb not null default '[]'::jsonb,
  first_100_customers_plan jsonb not null default '[]'::jsonb,
  risks jsonb not null default '[]'::jsonb,
  legal_notes jsonb not null default '[]'::jsonb,
  verdict text not null,
  score integer not null check (score between 0 and 100),
  score_breakdown jsonb not null,
  tags jsonb not null default '[]'::jsonb,
  discovered_at date not null default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.evidence_sources (
  id uuid primary key default gen_random_uuid(),
  opportunity_id text references public.opportunities(id) on delete cascade,
  source_type text not null,
  title text not null,
  url text,
  snippet text not null,
  is_mock boolean not null default false,
  confidence text not null default 'mittel',
  created_at timestamptz not null default now()
);

create table if not exists public.pain_points (
  id uuid primary key default gen_random_uuid(),
  opportunity_id text references public.opportunities(id) on delete set null,
  pain_point text not null,
  cluster text not null,
  frequency integer not null check (frequency between 0 and 100),
  urgency integer not null check (urgency between 0 and 100),
  monetization_potential integer not null check (monetization_potential between 0 and 100),
  evidence jsonb not null default '[]'::jsonb,
  recommendation text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.competitors (
  id text primary key,
  opportunity_id text references public.opportunities(id) on delete cascade,
  name text not null,
  website text not null,
  pricing text,
  target_audience text,
  strengths jsonb not null default '[]'::jsonb,
  weaknesses jsonb not null default '[]'::jsonb,
  market_position text,
  opportunity_gap text,
  is_mock boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.reports (
  id text primary key,
  user_id uuid references public.users(id) on delete set null,
  opportunity_id text references public.opportunities(id) on delete cascade,
  title text not null,
  executive_summary text not null,
  problem_validation text not null,
  market_signals text not null,
  competitor_analysis text not null,
  monetization_strategy text not null,
  mvp_roadmap text not null,
  go_to_market_plan text not null,
  risks text not null,
  final_verdict text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.watchlist_items (
  id text primary key,
  user_id uuid references public.users(id) on delete cascade,
  opportunity_id text references public.opportunities(id) on delete cascade,
  status text not null default 'Neu',
  notes text not null default '',
  score integer not null check (score between 0 and 100),
  last_checked_date timestamptz not null default now(),
  next_action text not null,
  tags jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.scan_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  scan_type text not null,
  input jsonb not null,
  provider text not null default 'mock',
  status text not null default 'completed',
  result jsonb not null default '{}'::jsonb,
  error_message text,
  created_at timestamptz not null default now()
);

create table if not exists public.billing_customers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  stripe_customer_id text unique,
  plan text not null default 'free',
  status text not null default 'mock',
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;
alter table public.opportunities enable row level security;
alter table public.evidence_sources enable row level security;
alter table public.pain_points enable row level security;
alter table public.competitors enable row level security;
alter table public.reports enable row level security;
alter table public.watchlist_items enable row level security;
alter table public.scan_jobs enable row level security;
alter table public.billing_customers enable row level security;

create policy "Public read opportunities" on public.opportunities for select using (true);
create policy "Public read evidence" on public.evidence_sources for select using (true);
create policy "Public read competitors" on public.competitors for select using (true);
create policy "Users read own reports" on public.reports for select using (auth.uid() = (select auth_user_id from public.users where id = reports.user_id));
create policy "Users manage own watchlist" on public.watchlist_items for all using (auth.uid() = (select auth_user_id from public.users where id = watchlist_items.user_id));

create index if not exists opportunities_score_idx on public.opportunities(score desc);
create index if not exists opportunities_filters_idx on public.opportunities(industry, customer_type, model, country);
create index if not exists evidence_sources_opportunity_idx on public.evidence_sources(opportunity_id);
create index if not exists reports_opportunity_idx on public.reports(opportunity_id);
create index if not exists watchlist_user_idx on public.watchlist_items(user_id);
