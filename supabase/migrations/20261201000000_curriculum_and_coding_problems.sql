-- =============================================================================
-- TypingCode V2 — Coding Problems & Curriculum Questions Normalized Content Schema
-- Tables:
--   1. public.coding_problems      (212 rows: 1 row per JudgeProblem)
--   2. public.curriculum_rounds    (113 rows: 1 row per PracticeRound level metadata)
--   3. public.curriculum_questions (1,625 rows: 1 row per PracticeQuestion item)
-- =============================================================================

begin;

-- -----------------------------------------------------------------------------
-- 1. public.coding_problems (코딩 테스트 문제 테이블 — 문제 1개 = 1행)
-- -----------------------------------------------------------------------------
create table if not exists public.coding_problems (
  id integer primary key,
  mbpp_task_id integer,
  title text not null,
  title_en text,
  difficulty text not null default '입문'
    check (difficulty in ('입문', '중급', '심화')),
  diff_color text not null default '#10b981',
  category text not null,
  description text not null,
  description_en text,
  input_desc text not null default '',
  input_desc_en text,
  output_desc text not null default '',
  output_desc_en text,
  solution_code text not null,
  test_cases jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

create index if not exists coding_problems_difficulty_id_idx
  on public.coding_problems (difficulty, id);

create index if not exists coding_problems_category_idx
  on public.coding_problems (category);

-- -----------------------------------------------------------------------------
-- 2. public.curriculum_rounds (기초 학습 레벨 메타데이터 — 레벨 1개 = 1행)
-- -----------------------------------------------------------------------------
create table if not exists public.curriculum_rounds (
  id text primary key,
  language text not null default 'python',
  track_id text not null default 'python-basic',
  module_id text not null,
  round_number integer not null,
  title_ko text not null,
  title_en text not null,
  description_ko text,
  description_en text,
  total_questions integer not null default 13,
  unlocked_blocks jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  unique (track_id, round_number)
);

create index if not exists curriculum_rounds_lang_round_idx
  on public.curriculum_rounds (language, round_number);

-- -----------------------------------------------------------------------------
-- 3. public.curriculum_questions (기초 학습 개별 문항 — 문항 1개 = 1행)
--    Table Editor에서 round_number(레벨 번호)와 step(단계 번호)으로 필터링해 즉시 수정 가능
-- -----------------------------------------------------------------------------
create table if not exists public.curriculum_questions (
  id text primary key,
  track_id text not null default 'python-basic',
  round_number integer not null,
  step integer not null,
  question_id integer not null,
  type text not null default 'typing'
    check (type in ('block', 'typing', 'quiz')),
  kind text not null default 'standard'
    check (kind in ('fill_blank', 'fix_bug', 'one_line', 'predict_output', 'standard')),
  prompt_ko text not null,
  prompt_en text,
  hint_ko text not null default '',
  hint_en text,
  template_code text,
  target_code text not null default '',
  starter_code text,
  choices jsonb,
  correct_choice_index integer,
  expected_output text,
  test_cases jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  unique (track_id, round_number, step)
);

create index if not exists curriculum_questions_track_round_step_idx
  on public.curriculum_questions (track_id, round_number, step);

-- -----------------------------------------------------------------------------
-- 4. Data API Grants & Row-Level Security (RLS)
--    - SELECT: 전체 공개 (anon, authenticated 누구나 문제 조회 가능)
--    - INSERT / UPDATE / DELETE: 관리자 계정(super_admin / admin / iurazilland@gmail.com)만 허용
-- -----------------------------------------------------------------------------
grant select on public.coding_problems to anon, authenticated;
grant select on public.curriculum_rounds to anon, authenticated;
grant select on public.curriculum_questions to anon, authenticated;

grant insert, update, delete on public.coding_problems to authenticated;
grant insert, update, delete on public.curriculum_rounds to authenticated;
grant insert, update, delete on public.curriculum_questions to authenticated;

alter table public.coding_problems enable row level security;
alter table public.curriculum_rounds enable row level security;
alter table public.curriculum_questions enable row level security;

-- coding_problems RLS
drop policy if exists "coding_problems_select_public" on public.coding_problems;
create policy "coding_problems_select_public"
  on public.coding_problems for select to anon, authenticated
  using (true);

drop policy if exists "coding_problems_write_admin" on public.coding_problems;
create policy "coding_problems_write_admin"
  on public.coding_problems for all to authenticated
  using (
    exists (
      select 1 from public.profiles adm
      where adm.id = (select auth.uid())
        and (
          adm.role = 'super_admin'
          or lower(coalesce(adm.username, '')) in ('admin', 'easypower')
          or lower(coalesce(adm.email, '')) = 'iurazilland@gmail.com'
        )
    )
  )
  with check (
    exists (
      select 1 from public.profiles adm
      where adm.id = (select auth.uid())
        and (
          adm.role = 'super_admin'
          or lower(coalesce(adm.username, '')) in ('admin', 'easypower')
          or lower(coalesce(adm.email, '')) = 'iurazilland@gmail.com'
        )
    )
  );

-- curriculum_rounds RLS
drop policy if exists "curriculum_rounds_select_public" on public.curriculum_rounds;
create policy "curriculum_rounds_select_public"
  on public.curriculum_rounds for select to anon, authenticated
  using (true);

drop policy if exists "curriculum_rounds_write_admin" on public.curriculum_rounds;
create policy "curriculum_rounds_write_admin"
  on public.curriculum_rounds for all to authenticated
  using (
    exists (
      select 1 from public.profiles adm
      where adm.id = (select auth.uid())
        and (
          adm.role = 'super_admin'
          or lower(coalesce(adm.username, '')) in ('admin', 'easypower')
          or lower(coalesce(adm.email, '')) = 'iurazilland@gmail.com'
        )
    )
  )
  with check (
    exists (
      select 1 from public.profiles adm
      where adm.id = (select auth.uid())
        and (
          adm.role = 'super_admin'
          or lower(coalesce(adm.username, '')) in ('admin', 'easypower')
          or lower(coalesce(adm.email, '')) = 'iurazilland@gmail.com'
        )
    )
  );

-- curriculum_questions RLS
drop policy if exists "curriculum_questions_select_public" on public.curriculum_questions;
create policy "curriculum_questions_select_public"
  on public.curriculum_questions for select to anon, authenticated
  using (true);

drop policy if exists "curriculum_questions_write_admin" on public.curriculum_questions;
create policy "curriculum_questions_write_admin"
  on public.curriculum_questions for all to authenticated
  using (
    exists (
      select 1 from public.profiles adm
      where adm.id = (select auth.uid())
        and (
          adm.role = 'super_admin'
          or lower(coalesce(adm.username, '')) in ('admin', 'easypower')
          or lower(coalesce(adm.email, '')) = 'iurazilland@gmail.com'
        )
    )
  )
  with check (
    exists (
      select 1 from public.profiles adm
      where adm.id = (select auth.uid())
        and (
          adm.role = 'super_admin'
          or lower(coalesce(adm.username, '')) in ('admin', 'easypower')
          or lower(coalesce(adm.email, '')) = 'iurazilland@gmail.com'
        )
    )
  );

notify pgrst, 'reload schema';

commit;
