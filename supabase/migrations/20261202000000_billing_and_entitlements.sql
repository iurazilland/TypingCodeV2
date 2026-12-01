-- =============================================================================
-- TypingCode V2 — B2C & B2B Billing, Subscriptions, Entitlements & IP Policy
-- =============================================================================
-- 실행 방법:
--   Supabase Dashboard -> SQL Editor -> New query -> 전체 붙여넣기 후 Run (멱등 실행 가능)
--
-- 기본 정책 (테스트 기간):
--   - billing_settings.paywall_enabled = false            (현재 전체 무료 오픈)
--   - billing_settings.b2b_block_same_ip_enabled = false  (현재 동일 IP 미차단)
--   - 무료 기본 공개 대상: 파이썬 기본과정(py-basic / python-basic) + 코딩 문제풀이
--   - 요금제:
--       * Free: 0원 / $0
--       * Pro Monthly: 9,900원 / $9.90
--       * Pro Yearly (20% 할인): 95,040원 / $95.04
--       * B2B Monthly (기본 20인): 198,000원 / $198.00
--       * B2B Yearly (기본 20인, 20% 할인): 1,900,800원 / $1,900.80
-- =============================================================================

begin;

-- -----------------------------------------------------------------------------
-- 1. 전역 결제/접근 정책 설정 (싱글톤 테이블: id = 1)
-- -----------------------------------------------------------------------------
create table if not exists public.billing_settings (
  id integer primary key default 1 check (id = 1),
  paywall_enabled boolean not null default false,
  b2b_block_same_ip_enabled boolean not null default false,
  free_tracks text[] not null default array['py-basic', 'python-basic', 'python'],
  problems_free boolean not null default true,
  updated_at timestamptz not null default now()
);

insert into public.billing_settings (
  id,
  paywall_enabled,
  b2b_block_same_ip_enabled,
  free_tracks,
  problems_free
)
values (
  1,
  false,
  false,
  array['py-basic', 'python-basic', 'python'],
  true
)
on conflict (id) do nothing;

-- -----------------------------------------------------------------------------
-- 2. 요금제 마스터 (B2C 개인 + B2B 20인 기본)
-- -----------------------------------------------------------------------------
create table if not exists public.billing_plans (
  code text primary key,
  audience text not null check (audience in ('b2c', 'b2b')),
  name_ko text not null,
  name_en text not null,
  billing_cycle text not null check (billing_cycle in ('none', 'monthly', 'yearly')),
  price_krw integer not null check (price_krw >= 0),
  price_usd_cents integer not null check (price_usd_cents >= 0),
  discount_percent integer not null default 0 check (discount_percent between 0 and 90),
  base_seats integer not null default 1 check (base_seats >= 1),
  extra_seat_krw integer not null default 0 check (extra_seat_krw >= 0),
  extra_seat_usd_cents integer not null default 0 check (extra_seat_usd_cents >= 0),
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

insert into public.billing_plans (
  code, audience, name_ko, name_en, billing_cycle,
  price_krw, price_usd_cents, discount_percent,
  base_seats, extra_seat_krw, extra_seat_usd_cents, is_active
)
values
  ('free', 'b2c', '무료 플랜', 'Free', 'none', 0, 0, 0, 1, 0, 0, true),
  ('pro_monthly', 'b2c', 'Pro 월간', 'Pro Monthly', 'monthly', 9900, 990, 0, 1, 0, 0, true),
  ('pro_yearly', 'b2c', 'Pro 연간 (20% 할인)', 'Pro Yearly (20% Off)', 'yearly', 95040, 9504, 20, 1, 0, 0, true),
  ('b2b_monthly', 'b2b', 'B2B 기관 월간 (기본 20인)', 'B2B Group Monthly (20 Seats)', 'monthly', 198000, 19800, 0, 20, 9900, 990, true),
  ('b2b_yearly', 'b2b', 'B2B 기관 연간 (기본 20인 · 20% 할인)', 'B2B Group Yearly (20 Seats · 20% Off)', 'yearly', 1900800, 190080, 20, 20, 95040, 9504, true)
on conflict (code) do update set
  audience = excluded.audience,
  name_ko = excluded.name_ko,
  name_en = excluded.name_en,
  billing_cycle = excluded.billing_cycle,
  price_krw = excluded.price_krw,
  price_usd_cents = excluded.price_usd_cents,
  discount_percent = excluded.discount_percent,
  base_seats = excluded.base_seats,
  extra_seat_krw = excluded.extra_seat_krw,
  extra_seat_usd_cents = excluded.extra_seat_usd_cents,
  is_active = excluded.is_active,
  updated_at = now();

-- -----------------------------------------------------------------------------
-- 3. 기존 기관 테이블 확장 (기본 좌석 20인 + 동일 IP 차단 옵션)
-- -----------------------------------------------------------------------------
alter table public.organizations
  alter column max_seats set default 20;

alter table public.organizations
  add column if not exists block_same_ip boolean not null default false;

-- -----------------------------------------------------------------------------
-- 4. 구독/이용권 테이블 (개인 B2C + 기관 B2B 통합)
-- -----------------------------------------------------------------------------
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  org_id uuid references public.organizations(id) on delete cascade,
  plan_code text not null references public.billing_plans(code),
  status text not null default 'active'
    check (status in ('trialing', 'active', 'past_due', 'canceled', 'expired')),
  seats integer not null default 1 check (seats >= 1 and seats <= 10000),
  current_period_start timestamptz not null default now(),
  current_period_end timestamptz not null,
  cancel_at_period_end boolean not null default false,
  provider text not null default 'manual'
    check (provider in ('manual', 'mock', 'toss', 'portone', 'stripe', 'paddle', 'lemonsqueezy')),
  provider_customer_id text,
  provider_subscription_id text,
  provider_billing_key text,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint subscriptions_owner_xor_chk check ((user_id is not null) <> (org_id is not null))
);

create index if not exists subscriptions_user_status_end_idx
  on public.subscriptions (user_id, status, current_period_end desc)
  where user_id is not null;

create index if not exists subscriptions_org_status_end_idx
  on public.subscriptions (org_id, status, current_period_end desc)
  where org_id is not null;

-- -----------------------------------------------------------------------------
-- 5. 결제·환불 원장 (감사/영수증/정산용 — 삭제 금지)
-- -----------------------------------------------------------------------------
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id text not null unique,
  user_id uuid references public.profiles(id) on delete set null,
  org_id uuid references public.organizations(id) on delete set null,
  subscription_id uuid references public.subscriptions(id) on delete set null,
  plan_code text not null references public.billing_plans(code),
  seats integer not null default 1 check (seats >= 1 and seats <= 10000),
  amount integer not null check (amount >= 0),
  currency text not null default 'KRW' check (currency in ('KRW', 'USD')),
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'failed', 'canceled', 'refunded', 'partial_refunded')),
  provider text not null default 'mock'
    check (provider in ('manual', 'mock', 'toss', 'portone', 'stripe', 'paddle', 'lemonsqueezy')),
  payment_key text,
  receipt_url text,
  fail_reason text,
  paid_at timestamptz,
  refunded_at timestamptz,
  raw_payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists payments_user_created_idx
  on public.payments (user_id, created_at desc)
  where user_id is not null;

create index if not exists payments_org_created_idx
  on public.payments (org_id, created_at desc)
  where org_id is not null;

create index if not exists payments_status_created_idx
  on public.payments (status, created_at desc);

-- -----------------------------------------------------------------------------
-- 6. PG 웹훅 멱등성 로그
-- -----------------------------------------------------------------------------
create table if not exists public.webhook_events (
  event_id text primary key,
  provider text not null,
  event_type text not null,
  status text not null default 'processed' check (status in ('processed', 'ignored', 'failed')),
  payload jsonb not null default '{}'::jsonb,
  processed_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 7. B2B 기관 도입 문의 (기본 20인+)
-- -----------------------------------------------------------------------------
create table if not exists public.b2b_inquiries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  org_name text not null check (char_length(trim(org_name)) between 1 and 100),
  org_type text not null default 'academy' check (org_type in ('school', 'academy', 'company', 'government')),
  contact_name text not null check (char_length(trim(contact_name)) between 1 and 60),
  contact_email text not null check (char_length(trim(contact_email)) between 3 and 120),
  contact_phone text,
  seats integer not null default 20 check (seats >= 20 and seats <= 10000),
  billing_cycle text not null default 'yearly' check (billing_cycle in ('monthly', 'yearly')),
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'approved', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists b2b_inquiries_status_created_idx
  on public.b2b_inquiries (status, created_at desc);

-- -----------------------------------------------------------------------------
-- 8. B2B 동일 IP 접속 정책용 활성 세션 추적 테이블 (현재 정책 OFF)
-- -----------------------------------------------------------------------------
create table if not exists public.active_course_sessions (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  org_id uuid references public.organizations(id) on delete set null,
  ip_address text not null,
  track_id text,
  last_seen_at timestamptz not null default now()
);

create index if not exists active_course_sessions_org_ip_idx
  on public.active_course_sessions (org_id, ip_address, last_seen_at desc)
  where org_id is not null;

create index if not exists active_course_sessions_ip_seen_idx
  on public.active_course_sessions (ip_address, last_seen_at desc);

-- -----------------------------------------------------------------------------
-- 9. 콘텐츠 무료/유료 구분 컬럼 (파이썬 기본 + 문제풀이 = 무료)
-- -----------------------------------------------------------------------------
alter table public.curriculum_rounds
  add column if not exists is_free boolean not null default false;

update public.curriculum_rounds
set is_free = true
where track_id in ('python-basic', 'py-basic', 'python');

alter table public.coding_problems
  add column if not exists is_free boolean not null default true;

-- -----------------------------------------------------------------------------
-- 10. updated_at 트리거 연결
-- -----------------------------------------------------------------------------
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'billing_settings',
    'billing_plans',
    'subscriptions',
    'payments',
    'b2b_inquiries'
  ] loop
    execute format('drop trigger if exists set_%s_updated_at on public.%I;', tbl, tbl);
    execute format(
      'create trigger set_%s_updated_at before update on public.%I for each row execute function public.set_updated_at();',
      tbl, tbl
    );
  end loop;
end $$;

-- -----------------------------------------------------------------------------
-- 11. 관리자 판별 헬퍼 & 통합 권한 판정 RPC (get_my_entitlement)
-- -----------------------------------------------------------------------------
create or replace function public.is_billing_admin(p_uid uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles adm
    where adm.id = p_uid
      and (
        adm.role = 'super_admin'
        or lower(coalesce(adm.username, '')) in ('admin', 'easypower')
        or lower(coalesce(adm.email, '')) = 'iurazilland@gmail.com'
      )
  );
$$;

create or replace function public.get_my_entitlement()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_settings record;
  v_is_admin boolean := false;
  v_b2c record;
  v_b2b record;
  v_has_pro boolean := false;
  v_source text := 'free';
begin
  select * into v_settings from public.billing_settings where id = 1;
  if not found then
    v_settings := row(1, false, false, array['py-basic', 'python-basic', 'python'], true, now());
  end if;

  if v_uid is not null then
    v_is_admin := public.is_billing_admin(v_uid);

    select s.id, s.plan_code, s.status, s.seats, s.current_period_start, s.current_period_end, s.cancel_at_period_end, s.provider
    into v_b2c
    from public.subscriptions s
    where s.user_id = v_uid
      and s.status in ('active', 'trialing')
      and s.current_period_end > now()
    order by s.current_period_end desc
    limit 1;

    select s.id, s.org_id, o.name as org_name, o.block_same_ip, s.plan_code, s.status, s.seats, s.current_period_start, s.current_period_end
    into v_b2b
    from public.subscriptions s
    join public.organizations o on o.id = s.org_id and o.is_active = true
    where s.org_id is not null
      and s.status in ('active', 'trialing')
      and s.current_period_end > now()
      and (
        o.owner_id = v_uid
        or exists (
          select 1 from public.classrooms c
          where c.org_id = o.id and c.is_active = true and c.instructor_id = v_uid
        )
        or exists (
          select 1 from public.classroom_members cm
          join public.classrooms c on c.id = cm.classroom_id
          where c.org_id = o.id and c.is_active = true and cm.student_id = v_uid
        )
      )
    order by s.current_period_end desc
    limit 1;
  end if;

  if not coalesce(v_settings.paywall_enabled, false) then
    v_has_pro := true;
    v_source := 'test_open';
  elsif v_is_admin then
    v_has_pro := true;
    v_source := 'admin';
  elsif v_b2b.id is not null then
    v_has_pro := true;
    v_source := 'b2b_org';
  elsif v_b2c.id is not null then
    v_has_pro := true;
    v_source := 'b2c_sub';
  end if;

  return jsonb_build_object(
    'paywall_enabled', coalesce(v_settings.paywall_enabled, false),
    'b2b_block_same_ip_enabled', coalesce(v_settings.b2b_block_same_ip_enabled, false),
    'free_tracks', coalesce(v_settings.free_tracks, array['py-basic', 'python-basic', 'python']),
    'problems_free', coalesce(v_settings.problems_free, true),
    'has_pro_access', v_has_pro,
    'access_source', v_source,
    'subscription', case when v_b2c.id is not null then to_jsonb(v_b2c) else null end,
    'org_subscription', case when v_b2b.id is not null then to_jsonb(v_b2b) else null end
  );
end;
$$;

grant execute on function public.get_my_entitlement() to anon, authenticated;

-- -----------------------------------------------------------------------------
-- 12. Grants & Row-Level Security (RLS)
-- -----------------------------------------------------------------------------
grant select on public.billing_settings to anon, authenticated;
grant select on public.billing_plans to anon, authenticated;
grant select, insert, update on public.billing_settings to authenticated;
grant select, insert, update on public.billing_plans to authenticated;
grant select, insert, update, delete on public.subscriptions to authenticated;
grant select, insert, update on public.payments to authenticated;
grant select, insert, update on public.b2b_inquiries to anon, authenticated;
grant select, insert, update, delete on public.active_course_sessions to authenticated;

alter table public.billing_settings enable row level security;
alter table public.billing_plans enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payments enable row level security;
alter table public.webhook_events enable row level security;
alter table public.b2b_inquiries enable row level security;
alter table public.active_course_sessions enable row level security;

-- billing_settings
drop policy if exists "billing_settings_select_public" on public.billing_settings;
create policy "billing_settings_select_public"
  on public.billing_settings for select to anon, authenticated
  using (true);

drop policy if exists "billing_settings_admin_write" on public.billing_settings;
create policy "billing_settings_admin_write"
  on public.billing_settings for all to authenticated
  using (public.is_billing_admin((select auth.uid())))
  with check (public.is_billing_admin((select auth.uid())));

-- billing_plans
drop policy if exists "billing_plans_select_public" on public.billing_plans;
create policy "billing_plans_select_public"
  on public.billing_plans for select to anon, authenticated
  using (is_active = true or public.is_billing_admin((select auth.uid())));

drop policy if exists "billing_plans_admin_write" on public.billing_plans;
create policy "billing_plans_admin_write"
  on public.billing_plans for all to authenticated
  using (public.is_billing_admin((select auth.uid())))
  with check (public.is_billing_admin((select auth.uid())));

-- subscriptions (본인/소속기관 조회, 쓰기는 관리자 및 서버 service_role만)
drop policy if exists "subscriptions_select_own_or_admin" on public.subscriptions;
create policy "subscriptions_select_own_or_admin"
  on public.subscriptions for select to authenticated
  using (
    user_id = (select auth.uid())
    or public.is_billing_admin((select auth.uid()))
    or (
      org_id is not null and exists (
        select 1 from public.organizations o
        where o.id = subscriptions.org_id and o.owner_id = (select auth.uid())
      )
    )
  );

drop policy if exists "subscriptions_admin_write" on public.subscriptions;
create policy "subscriptions_admin_write"
  on public.subscriptions for all to authenticated
  using (public.is_billing_admin((select auth.uid())))
  with check (public.is_billing_admin((select auth.uid())));

-- payments (본인 조회, 쓰기는 관리자 및 서버 service_role만)
drop policy if exists "payments_select_own_or_admin" on public.payments;
create policy "payments_select_own_or_admin"
  on public.payments for select to authenticated
  using (
    user_id = (select auth.uid())
    or public.is_billing_admin((select auth.uid()))
  );

drop policy if exists "payments_admin_write" on public.payments;
create policy "payments_admin_write"
  on public.payments for all to authenticated
  using (public.is_billing_admin((select auth.uid())))
  with check (public.is_billing_admin((select auth.uid())));

-- webhook_events (관리자/service_role 전용)
drop policy if exists "webhook_events_admin_only" on public.webhook_events;
create policy "webhook_events_admin_only"
  on public.webhook_events for all to authenticated
  using (public.is_billing_admin((select auth.uid())))
  with check (public.is_billing_admin((select auth.uid())));

-- b2b_inquiries (누구나 문의 등록 가능, 조회/수정은 본인 또는 관리자)
drop policy if exists "b2b_inquiries_insert_any" on public.b2b_inquiries;
create policy "b2b_inquiries_insert_any"
  on public.b2b_inquiries for insert to anon, authenticated
  with check (true);

drop policy if exists "b2b_inquiries_select_own_or_admin" on public.b2b_inquiries;
create policy "b2b_inquiries_select_own_or_admin"
  on public.b2b_inquiries for select to authenticated
  using (
    user_id = (select auth.uid())
    or public.is_billing_admin((select auth.uid()))
  );

drop policy if exists "b2b_inquiries_admin_update" on public.b2b_inquiries;
create policy "b2b_inquiries_admin_update"
  on public.b2b_inquiries for update to authenticated
  using (public.is_billing_admin((select auth.uid())))
  with check (public.is_billing_admin((select auth.uid())));

-- active_course_sessions (본인 세션만 읽기/쓰기, 관리자는 전체 조회)
drop policy if exists "active_course_sessions_own_or_admin" on public.active_course_sessions;
create policy "active_course_sessions_own_or_admin"
  on public.active_course_sessions for all to authenticated
  using (user_id = (select auth.uid()) or public.is_billing_admin((select auth.uid())))
  with check (user_id = (select auth.uid()) or public.is_billing_admin((select auth.uid())));

commit;
