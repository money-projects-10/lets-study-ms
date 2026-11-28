-- Demo class bookings. Run once in the Supabase SQL Editor (or with `supabase db push`).

create table if not exists public.demo_bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 5 and 150),
  phone text not null check (phone ~ '^\+91[6-9][0-9]{9}$'),
  course text not null check (char_length(course) between 1 and 120),
  consent boolean not null check (consent = true),
  source_page text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'attended', 'enrolled', 'not_interested')),
  notes text not null default ''
);

create index if not exists demo_bookings_email_created_idx on public.demo_bookings (email, created_at);
create index if not exists demo_bookings_phone_created_idx on public.demo_bookings (phone, created_at);
create index if not exists demo_bookings_created_idx on public.demo_bookings (created_at desc);

-- Row-level security on, and no policies: the public (anon) and logged-in users can neither
-- read nor write this table. Bookings arrive only through the demo-booking Edge Function, which
-- uses the service role key (that key bypasses RLS and stays on the server). You read and
-- update rows in the Supabase Table Editor.
alter table public.demo_bookings enable row level security;
revoke all on public.demo_bookings from anon, authenticated;
