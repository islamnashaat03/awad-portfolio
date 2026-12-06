alter table public.portfolio_projects
  add column details jsonb not null default '{}'::jsonb
  check (jsonb_typeof(details) = 'object');
