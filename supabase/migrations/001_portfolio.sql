create table public.portfolio_admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table public.portfolio_profile (
  id boolean primary key default true check (id),
  name text not null,
  role text not null,
  years_experience integer not null check (years_experience between 0 and 100),
  bio text not null default '',
  email text not null default ''
);

create table public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  category text not null,
  summary text not null default '',
  body text not null default '',
  cover_url text not null default '',
  cover_alt text not null default '',
  position integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published'))
);

create index portfolio_published_order
  on public.portfolio_projects (position, id) where status = 'published';

alter table public.portfolio_admins enable row level security;
alter table public.portfolio_profile enable row level security;
alter table public.portfolio_projects enable row level security;

revoke all on public.portfolio_admins, public.portfolio_profile, public.portfolio_projects from anon, authenticated;
grant select on public.portfolio_admins to authenticated;
grant select on public.portfolio_profile, public.portfolio_projects to anon, authenticated;
grant update on public.portfolio_profile to authenticated;
grant insert, update, delete on public.portfolio_projects to authenticated;

create policy "Admins can see their membership" on public.portfolio_admins
  for select to authenticated using (user_id = (select auth.uid()));
create policy "Public can read the profile" on public.portfolio_profile
  for select to anon, authenticated using (true);
create policy "Admins can edit the profile" on public.portfolio_profile
  for update to authenticated
  using (exists (select 1 from public.portfolio_admins where user_id = (select auth.uid())))
  with check (exists (select 1 from public.portfolio_admins where user_id = (select auth.uid())));
create policy "Public can read published work" on public.portfolio_projects
  for select to anon, authenticated using (status = 'published');
create policy "Admins can manage projects" on public.portfolio_projects
  for all to authenticated
  using (exists (select 1 from public.portfolio_admins where user_id = (select auth.uid())))
  with check (exists (select 1 from public.portfolio_admins where user_id = (select auth.uid())));

insert into public.portfolio_profile (name, role, years_experience, bio)
values ('Muhamad Awad', 'Art Director', 7, 'Muhamad Awad is an art director with over seven years of experience.');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-media', 'portfolio-media', true, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'image/avif']);

create policy "Admins can upload portfolio images" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'portfolio-media'
    and exists (select 1 from public.portfolio_admins where user_id = (select auth.uid()))
  );
