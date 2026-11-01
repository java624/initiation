-- NovaFlow Kroky: schema for decks, cards, reviews and focus sessions.
-- Idempotent: safe to run several times. Existing school tables are not touched.
-- reviews.rating: 0 = again, 1 = hard, 2 = good, 3 = easy.

create or replace function public.kroky_set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Decks
create table if not exists public.decks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  description text,
  color text not null default 'purple',
  icon text not null default 'book-open',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Cards (with SM-2 state)
create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  front text not null,
  back text not null,
  example text,
  repetitions integer not null default 0,
  interval_days integer not null default 0,
  ease_factor numeric(4,2) not null default 2.50,
  due_at timestamptz not null default now(),
  last_reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Review history (for statistics)
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  card_id uuid not null references public.cards(id) on delete cascade,
  deck_id uuid not null references public.decks(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  rating smallint not null check (rating between 0 and 3),
  interval_days integer not null,
  ease_factor numeric(4,2) not null,
  reviewed_at timestamptz not null default now()
);

-- 4. Pomodoro focus sessions
create table if not exists public.focus_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  duration_minutes integer not null default 25 check (duration_minutes > 0),
  completed boolean not null default true,
  started_at timestamptz not null default now(),
  finished_at timestamptz not null default now()
);

create index if not exists decks_user_idx on public.decks (user_id);
create index if not exists cards_deck_idx on public.cards (deck_id);
create index if not exists cards_user_due_idx on public.cards (user_id, due_at);
create index if not exists reviews_user_date_idx on public.reviews (user_id, reviewed_at);
create index if not exists focus_user_date_idx on public.focus_sessions (user_id, started_at);

drop trigger if exists decks_set_updated_at on public.decks;
create trigger decks_set_updated_at before update on public.decks
  for each row execute function public.kroky_set_updated_at();

drop trigger if exists cards_set_updated_at on public.cards;
create trigger cards_set_updated_at before update on public.cards
  for each row execute function public.kroky_set_updated_at();

-- Row level security: every user sees only their own rows
alter table public.decks enable row level security;
alter table public.cards enable row level security;
alter table public.reviews enable row level security;
alter table public.focus_sessions enable row level security;

drop policy if exists "decks_own_all" on public.decks;
create policy "decks_own_all" on public.decks
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "cards_own_all" on public.cards;
create policy "cards_own_all" on public.cards
  for all to authenticated
  using (user_id = auth.uid())
  with check (
    user_id = auth.uid()
    and exists (select 1 from public.decks d where d.id = deck_id and d.user_id = auth.uid())
  );

drop policy if exists "reviews_own_all" on public.reviews;
create policy "reviews_own_all" on public.reviews
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "focus_sessions_own_all" on public.focus_sessions;
create policy "focus_sessions_own_all" on public.focus_sessions
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());