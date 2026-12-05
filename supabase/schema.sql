-- KodAtölyesi Supabase Veritabanı Şeması
-- Bu SQL komutlarını Supabase Dashboard > SQL Editor içinde çalıştırın.

create table if not exists public.practice_progress (
  id uuid primary key default gen_random_uuid(),
  learner_id text not null,
  language_id text not null,
  challenge_id text not null,
  completed boolean not null default false,
  attempts integer not null default 1,
  last_answer text,
  updated_at timestamptz not null default now(),
  unique (learner_id, challenge_id)
);

create table if not exists public.study_notes (
  id text primary key,
  learner_id text not null,
  language_id text not null,
  category text not null default 'Algoritma',
  title text not null,
  content text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  learner_id text not null,
  language_id text not null,
  chapter_id text not null,
  completed boolean not null default true,
  updated_at timestamptz not null default now(),
  unique (learner_id, chapter_id)
);

create table if not exists public.roadmap_progress (
  id uuid primary key default gen_random_uuid(),
  learner_id text not null,
  milestone_id text not null,
  completed boolean not null default true,
  updated_at timestamptz not null default now(),
  unique (learner_id, milestone_id)
);

create index if not exists idx_practice_progress_learner on public.practice_progress (learner_id);
create index if not exists idx_study_notes_learner on public.study_notes (learner_id);
create index if not exists idx_lesson_progress_learner on public.lesson_progress (learner_id);
create index if not exists idx_roadmap_progress_learner on public.roadmap_progress (learner_id);

alter table public.practice_progress enable row level security;
alter table public.study_notes enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.roadmap_progress enable row level security;

-- Öğrenme oturumu bazlı erişim politikaları
drop policy if exists "practice_progress_access" on public.practice_progress;
create policy "practice_progress_access"
  on public.practice_progress
  for all
  using (true)
  with check (true);

drop policy if exists "study_notes_access" on public.study_notes;
create policy "study_notes_access"
  on public.study_notes
  for all
  using (true)
  with check (true);

drop policy if exists "lesson_progress_access" on public.lesson_progress;
create policy "lesson_progress_access"
  on public.lesson_progress
  for all
  using (true)
  with check (true);

drop policy if exists "roadmap_progress_access" on public.roadmap_progress;
create policy "roadmap_progress_access"
  on public.roadmap_progress
  for all
  using (true)
  with check (true);
