# 🗄️ TypingCode V2 데이터베이스(Supabase) 가이드 & 콘텐츠·LMS·결제 사양서

이 문서는 **TypingCode V2**가 Supabase 데이터베이스와 스토리지에 **무엇을, 왜, 어떻게 저장하는지**, **비누적(Non-Accumulating In-Place) 유저 데이터 구조**, **정규화 콘텐츠 DB (커리큘럼·코딩 문제풀이)**, **B2B·B2G 강사 LMS**, 그리고 **B2C·B2B 결제·구독·IP 정책 스키마**를 정리한 공식 문서입니다.

---

## 1. 핵심 설계 철학 (Non-Accumulating + Normalized Content + B2C/B2B Billing)

1. **유저 학습 기록 — 비누적(In-Place) 구조**:
   - 기존 누적 테이블(`user_cleared_levels`, `user_attendance`)을 폐지하고 `profiles` 단일 Row에 `cleared_levels (JSONB)`와 O(1) 출석 컬럼(`last_attended_date`, `current_streak`, `longest_streak`, `total_attendance_days`)으로 통합해 유저 활동량이 늘어도 Row 수가 폭증하지 않습니다.
   - `profiles.email`(소문자 정규화 + Unique Index)과 `check_email_available` RPC로 중복 계정·유령 프로필을 원천 차단합니다.
2. **콘텐츠 — 정규화 DB 이관 + 클라이언트 SWR 캐시**:
   - 파이썬 기초 커리큘럼(**113레벨 · 1,625문항**)과 코딩 문제풀이(**212문항 · 5,033 검증 테스트케이스**)를 Supabase 정규화 테이블(`curriculum_rounds`, `curriculum_questions`, `coding_problems`)로 완전 이관해 `/admin` 웹 편집기에서 재배포 없이 실시간 수정·검증할 수 있습니다.
   - 브라우저에서는 `localStorage` 즉시 렌더 + 백그라운드 Supabase 재검증(Stale-While-Revalidate)으로 0ms 체감 속도와 최신 데이터 동기화를 동시에 확보합니다.
3. **결제·권한 — 테스트 무료 오픈 스위치 & B2C/B2B 통합**:
   - `billing_settings.paywall_enabled` 단일 스위치로 **현재 테스트 기간 전체 무료 오픈(`false`)** ↔ 정식 유료 잠금(`true`)을 재배포 없이 전환합니다.
   - 기본 무료 정책: **파이썬 기본과정(`py-basic` / `python-basic`) + 코딩 문제풀이(`/problems`) 무료 공개**.

---

## 2. 한눈에 보는 전체 DB 테이블 구조 (총 18개 테이블 + 1개 뷰)

```text
[Supabase Authentication -> auth.users]
  이메일(필수) / 암호화된 비밀번호 / GitHub·Google OAuth 연동
        │
        ▼ (1:1 고유 매핑)
┌───────────────────────────────────────────────────────────────────────────┐
│ [코어 학습·회원 5종]                                                      │
│  1. profiles             (유저당 1 Row — 명찰·이메일·출석·cleared_levels) │
│  2. user_problem_solves  (문제풀이 /problems 문제별·언어별 통과 코드)     │
│  3. user_speed_records   (코드타자 최고 타수/정확도 + leaderboard 뷰)     │
│  4. section_feedbacks    (섹션 완주 별점·난이도·건의 설문)                │
│  5. user_saved_snippets  (자유코딩 /compiler 클라우드 코드 보관함)        │
└───────────────────────────────────────────────────────────────────────────┘
        │
        ├──▶ [정규화 콘텐츠 DB 3종] (20261201000000_curriculum_and_coding_problems.sql)
        │     ├─ 6.  coding_problems      (212문항, 20~25 verified TC, is_free)
        │     ├─ 7.  curriculum_rounds    (113레벨 메타데이터, unlocked_blocks, is_free)
        │     └─ 8.  curriculum_questions (1,625개별 문항, round_number/step 정규화)
        │
        ├──▶ [B2B · B2G 강사 LMS 3종] (20261118000000_typingcode_v2_unified_schema.sql)
        │     ├─ 9.  organizations        (기관 정보, 기본 max_seats=20, block_same_ip)
        │     ├─ 10. classrooms           (담당 강사별 학급/분반, 초대코드, 지정 트랙)
        │     └─ 11. classroom_members    (학급 ⇄ 등록 학생 배정 매핑 및 학번 라벨)
        │
        └──▶ [결제 · 구독 · 권한 · IP 정책 7종] (20261202000000_billing_and_entitlements.sql)
              ├─ 12. billing_settings       (싱글톤 전역 스위치: paywall / B2B 동일 IP 차단)
              ├─ 13. billing_plans          (요금제 마스터: Free / Pro 월·연 / B2B 20인 월·연)
              ├─ 14. subscriptions          (개인 user_id / 기관 org_id 통합 구독 상태)
              ├─ 15. payments               (결제·입금·환불 원장, order_id 멱등성 키)
              ├─ 16. webhook_events         (PG 웹훅 중복 처리 방지 로그)
              ├─ 17. b2b_inquiries          (B2B 20인+ 기관 도입/견적 문의)
              └─ 18. active_course_sessions (B2B 동일 IP 접속 제한용 활성 세션 추적)

[Supabase Storage -> avatars 버킷]
  사용자 업로드 프로필 사진 (256×256 WebP 자동 압축 저장)
```

---

## 3. 코어 테이블 상세 명세 (5종)

### ① `public.profiles` — 명찰 · 출석 스트릭 · 코스별 완료 진도 · 리더보드 집계판
유저 1명당 **단 1개의 Row만 존재**하는 핵심 테이블입니다. *(점수·출석일·완료 레벨 컬럼은 `SECURITY DEFINER` RPC 및 DB 트리거만 갱신 가능)*

| 컬럼 이름 | 타입 | 설명 | 예시 데이터 |
| :--- | :--- | :--- | :--- |
| `id` | `uuid (PK)` | 회원 고유 번호 (`auth.users.id`) | `a1b2-c3d4-...` |
| `email` | `text (Unique)` | 가입 시 필수 입력 이메일 (소문자 정규화) | `student@school.kr` |
| `username` | `text (Unique)` | 로그인 ID (영문 소문자·숫자·`_` 4~20자) | `coder_kim` |
| `display_name` | `text` | 화면·리더보드·LMS 표시 이름 | `김코딩` |
| `role` | `text` | `student` \| `instructor` \| `org_admin` \| `super_admin` | `student` |
| `avatar_preset` / `avatar_url` | `text` | 기본 아이콘 키(12종) / 압축 아바타 URL | `fox` / `https://...` |
| `primary_language` | `text` | 주력 학습 언어 (최다 클리어 트랙 기반 자동 보정) | `Python` |
| `active_curriculum_type` / `id` | `text` | `/languages` 마지막 선택 뷰(`roadmap`/`language`) 및 ID | `roadmap` / `starter` |
| `current_track_id` / `current_level` | `text` / `integer` | 현재 진행 중인 코스 ID 및 레벨 번호 | `py-basic` / `16` |
| `cleared_levels` | `jsonb` | 트랙별 완료 레벨 번호 배열 맵 (비누적 In-Place) | `{"py-basic": [1, 2, 3]}` |
| `completed_tracks` | `text[]` | 100% 완주한 코스 ID 목록 (트리거 자동 계산) | `{"py-basic"}` |
| `cleared_levels_count` | `integer` | 전체 완료 레벨 수 합계 (트리거 자동 계산) | `14` |
| `solved_problems_count` | `integer` | 해결한 총 코딩 문제 수 (트리거 자동 집계) | `5` |
| `progress_reset_at` | `timestamptz` | 강사/관리자가 진도 재지정한 시각 (로컬 캐시 동기화용) | `2026-11-18...` |
| `current_streak` / `longest_streak` | `integer` | 현재/최장 연속 출석일수 | `7` / `12` |
| `total_attendance_days` / `last_attended_date` | `integer` / `date` | 누적 출석일수 / 마지막 출석일 (KST) | `18` / `2026-12-01` |
| `activity_score` | `integer` | 종합 리더보드 점수 (`레벨×100 + 문제×150 + 누적출석×30 + 최장연속×50`) | `3690` |
| `best_typing_cpm` / `accuracy` / `language` | `integer` / `numeric` / `text` | 코드타자 최고 타수(CPM)·정확도(%)·언어 | `485` / `99.20` / `python` |

- **핵심 RPC**: `record_daily_attendance()`, `record_level_cleared(p_track_id, p_level_number)`, `sync_cleared_levels(p_client_levels, p_ack_reset_at)`, `update_learning_context(...)`, `check_email_available(p_email)`, `check_username_available(p_username)`, `resolve_email_by_username(p_username)`.

### ② `public.user_problem_solves` · ③ `public.user_speed_records` · ④ `public.section_feedbacks` · ⑤ `public.user_saved_snippets`
- `user_problem_solves`: PK `(user_id, problem_id)` — 마지막 통과 코드(`submitted_code`), 실행 시간(`execution_ms`), 다국어 해답 맵(`solutions_by_lang` JSONB: `python`/`c`/`cpp`/`java`/`javascript`).
- `user_speed_records`: PK `(user_id, snippet_id)` — 최고 타수/정확도 Upsert + `speed_language_leaderboard` 뷰(`security_invoker = true`).
- `section_feedbacks`: PK `(user_id, track_id, section_number)` — 섹션 완료 설문 + `get_admin_section_feedbacks()` RPC.
- `user_saved_snippets`: 자유코딩(`/compiler`) 사용자 스니펫 보관함.

---

## 4. 정규화 콘텐츠 테이블 상세 명세 (3종)

> 마이그레이션: [20261201000000_curriculum_and_coding_problems.sql](file:///d:/Projects/TypingCode_V2/supabase/migrations/20261201000000_curriculum_and_coding_problems.sql)

### ⑥ `public.coding_problems` — 코딩 문제풀이 (212문항 · 5,033 테스트케이스)
- `id integer primary key` (`1001 ~ 1212`), `mbpp_task_id integer`
- `title`, `title_en`, `difficulty` (`입문`/`중급`/`심화`), `diff_color`, `category`
- `description`, `description_en`, `input_desc`, `input_desc_en`, `output_desc`, `output_desc_en`
- `solution_code text`, `test_cases jsonb` (문항당 **20~25개** Google Research MBPP + EvalPlus MBPP+ 검증 테스트케이스)
- `is_active boolean`, **`is_free boolean not null default true`** (문제풀이 무료 공개)

### ⑦ `public.curriculum_rounds` — 기초 학습 레벨 메타데이터 (113레벨)
- `id text primary key`, `language` (`'python'`), `track_id` (`'python-basic'`), `module_id`, `round_number` (`1..113`)
- `title_ko`, `title_en`, `description_ko`, `description_en`, `total_questions`, `unlocked_blocks jsonb`
- **`is_free boolean not null default false`** (`python-basic` / `py-basic` 트랙은 `true` 설정)

### ⑧ `public.curriculum_questions` — 기초 학습 개별 문항 (1,625문항)
- `id text primary key`, `track_id` (`'python-basic'`), `round_number`, `step`, `question_id`
- `type` (`block` \| `typing` \| `quiz`), `kind` (`fill_blank` \| `fix_bug` \| `one_line` \| `predict_output` \| `standard`)
- `prompt_ko`, `prompt_en`, `hint_ko`, `hint_en`, `template_code`, `target_code`, `starter_code`, `choices jsonb`, `correct_choice_index`, `expected_output`, `test_cases jsonb`
- 검증 스크립트: `npm run db:sync` ([scripts/syncContentToSupabase.ts](file:///d:/Projects/TypingCode_V2/scripts/syncContentToSupabase.ts))로 212문항(5,033 TC) + 1,625문항 전수 이중 평가 검증.

---

## 5. B2B · B2G 강사 LMS 대시보드 테이블 (3종)

### ⑨ `public.organizations` — 학교 / 학원 / 기업 / 공공기관
| 컬럼 이름 | 타입 | 설명 |
| :--- | :--- | :--- |
| `id` | `uuid (PK)` | 기관 고유 ID |
| `name` | `text` | 기관명 |
| `org_type` | `text` | `'school'` \| `'academy'` \| `'company'` \| `'government'` |
| `owner_id` | `uuid (FK)` | 기관 대표 관리자 (`profiles.id`) |
| `max_seats` | `integer` | 계약된 최대 학생 라이선스 좌석 수 (**기본 20**, `subscriptions.seats`와 동기화) |
| `block_same_ip` | `boolean` | 기관별 동일 IP 중복 접속 차단 개별 옵션 (기본 `false`) |
| `is_active` | `boolean` | 기관 활성 상태 |

### ⑩ `public.classrooms` — 담당 강사별 학급 / 분반
- `id`, `org_id` (소속 기관 ID, 개인 강사는 `null` 가능), `instructor_id` (`profiles.id`), `name`, `description`, `invite_code` (Unique 6~10자), `assigned_tracks text[]`, `is_active`.

### ⑪ `public.classroom_members` — 학급 소속 학생 매핑
- `classroom_id (PK, FK)`, `student_id (PK, FK)`, `student_label`, `joined_at`.
- **LMS RPC**: `assign_student_to_classroom(...)`, `get_classroom_students_progress(p_classroom_id)`, `set_student_learning_level(p_student_id, p_track_id, p_target_level)`.
- **📌 B2B 학생 선택 허용 확장 예정 항목**:
  - `classroom_members`에 `is_access_allowed boolean not null default false`, `access_granted_at timestamptz` 컬럼 및 20석 한도 검증 RPC(`set_student_seat_access`)를 추가해, 강사가 반에 등록된 학생 중 실제 이용을 허용할 학생만 ON/OFF 선택하도록 연결 예정.

---

## 6. 결제 · 구독 · 권한 · B2B IP 정책 테이블 (7종)

> 마이그레이션: [20261202000000_billing_and_entitlements.sql](file:///d:/Projects/TypingCode_V2/supabase/migrations/20261202000000_billing_and_entitlements.sql)  
> PG 연동 전 Mock/수동 부여 모드로 운영되며, 추후 PG 심사 완료 시 `src/lib/billing/provider.ts` 어댑터 1개만 교체합니다.

### ⑫ `public.billing_settings` (싱글톤 `id = 1`) — 전역 정책 스위치
| 컬럼 | 타입 | 기본값 | 설명 |
| :--- | :--- | :---: | :--- |
| `paywall_enabled` | `boolean` | `false` | **테스트 기간 전체 무료 오픈(`false`)** / 정식 유료 잠금(`true`) |
| `b2b_block_same_ip_enabled` | `boolean` | `false` | **B2B 동일 IP 접속 차단 스위치** (현재 미차단 `false`) |
| `free_tracks` | `text[]` | `['py-basic','python-basic','python']` | 무료 공개 커리큘럼 트랙 목록 |
| `problems_free` | `boolean` | `true` | 코딩 문제풀이 무료 공개 여부 |

### ⑬ `public.billing_plans` — 요금제 마스터
| `code` | 대상 | 주기 | 국내가 (KRW) | 해외가 (USD) | 할인 | 기본 좌석 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `free` | B2C | 없음 | ₩0 | \$0 | - | 1 |
| `pro_monthly` | B2C | 월간 | **₩9,900** | **\$9.90** | - | 1 |
| `pro_yearly` | B2C | 연간 | **₩95,040** *(월 ₩7,920)* | **\$95.04** *(월 \$7.92)* | **20%** | 1 |
| `b2b_monthly` | B2B | 월간 | **₩198,000** *(추가 ₩9,900/인)* | **\$198.00** *(추가 \$9.90/인)* | - | **20인** |
| `b2b_yearly` | B2B | 연간 | **₩1,900,800** *(추가 ₩95,040/인)* | **\$1,900.80** *(추가 \$95.04/인)* | **20%** | **20인** |

### ⑭ `public.subscriptions` — B2C 개인 & B2B 기관 통합 구독
- `id (PK)`, `user_id (FK, B2C)`, `org_id (FK, B2B)` *(XOR 제약: 정확히 둘 중 하나)*
- `plan_code (FK -> billing_plans)`, `status` (`trialing` \| `active` \| `past_due` \| `canceled` \| `expired`), `seats` (`1..10000`)
- `current_period_start`, `current_period_end`, `cancel_at_period_end`
- `provider` (`manual` \| `mock` \| `toss` \| `portone` \| `stripe` \| `paddle` \| `lemonsqueezy`), `provider_customer_id`, `provider_subscription_id`, `provider_billing_key`, `note`.

### ⑮ `public.payments` — 결제·입금·환불 원장 (감사/영수증용, 삭제 금지)
- `id (PK)`, `order_id (Unique)`, `user_id`, `org_id`, `subscription_id`, `plan_code`, `seats`
- `amount` (KRW 원 / USD cents), `currency` (`KRW` \| `USD`), `status` (`pending` \| `paid` \| `failed` \| `canceled` \| `refunded` \| `partial_refunded`)
- `provider`, `payment_key`, `receipt_url`, `fail_reason`, `paid_at`, `refunded_at`, `raw_payload jsonb`.

### ⑯ `public.webhook_events` · ⑰ `public.b2b_inquiries` · ⑱ `public.active_course_sessions`
- `webhook_events`: `event_id (PK)`, `provider`, `event_type`, `status`, `payload`, `processed_at` — PG 웹훅 중복 수신 방지(멱등성 보장).
- `b2b_inquiries`: `/pricing` B2B 도입 문의 접수(`org_name`, `org_type`, `contact_name/email/phone`, `seats >= 20`, `billing_cycle`, `status`), `/admin` 결제 탭에서 상태 관리.
- `active_course_sessions`: `user_id (PK)`, `org_id`, `ip_address`, `track_id`, `last_seen_at` — `/api/billing/ip-check`에서 B2B 동일 IP 접속 차단 정책 활성화 시 동시 접속 감지에 사용.

### 통합 권한 RPC
- **`public.get_my_entitlement()`**: `billing_settings` + 관리자 여부 + 본인 `subscriptions` + 소속 기관 `subscriptions`를 1회 호출로 판정해 `{ paywall_enabled, b2b_block_same_ip_enabled, free_tracks, problems_free, has_pro_access, access_source, subscription, org_subscription }` JSONB 반환.
- **`public.is_billing_admin(p_uid)`**: 결제·정책 테이블 관리자 RLS 판별 함수.

---

## 7. 마이그레이션 및 관련 코드 파일 위치

- **마이그레이션 SQL (순서대로 실행)**:
  1. [20261118000000_typingcode_v2_unified_schema.sql](file:///d:/Projects/TypingCode_V2/supabase/migrations/20261118000000_typingcode_v2_unified_schema.sql) — 코어 5종 + B2B/B2G LMS 3종 + RPC/RLS
  2. [20261201000000_curriculum_and_coding_problems.sql](file:///d:/Projects/TypingCode_V2/supabase/migrations/20261201000000_curriculum_and_coding_problems.sql) — 정규화 콘텐츠 3종 (`coding_problems`, `curriculum_rounds`, `curriculum_questions`)
  3. [20261202000000_billing_and_entitlements.sql](file:///d:/Projects/TypingCode_V2/supabase/migrations/20261202000000_billing_and_entitlements.sql) — 결제·구독·권한·B2B IP 정책 7종
- **콘텐츠 DB & 동기화**: [src/lib/contentDb.ts](file:///d:/Projects/TypingCode_V2/src/lib/contentDb.ts), [scripts/syncContentToSupabase.ts](file:///d:/Projects/TypingCode_V2/scripts/syncContentToSupabase.ts), [src/components/admin/AdminContentEditor.tsx](file:///d:/Projects/TypingCode_V2/src/components/admin/AdminContentEditor.tsx)
- **결제·권한·어드민**: [src/lib/billing/plans.ts](file:///d:/Projects/TypingCode_V2/src/lib/billing/plans.ts), [src/lib/billing/provider.ts](file:///d:/Projects/TypingCode_V2/src/lib/billing/provider.ts), [src/app/api/payments/](file:///d:/Projects/TypingCode_V2/src/app/api/payments/checkout/route.ts), [src/app/api/billing/](file:///d:/Projects/TypingCode_V2/src/app/api/billing/entitlement/route.ts), [src/components/admin/AdminBillingPanel.tsx](file:///d:/Projects/TypingCode_V2/src/components/admin/AdminBillingPanel.tsx)
- **요금제 & 법적 페이지**: [src/app/pricing/page.tsx](file:///d:/Projects/TypingCode_V2/src/app/pricing/page.tsx), [src/app/terms/page.tsx](file:///d:/Projects/TypingCode_V2/src/app/terms/page.tsx), [src/app/privacy/page.tsx](file:///d:/Projects/TypingCode_V2/src/app/privacy/page.tsx), [src/app/refund/page.tsx](file:///d:/Projects/TypingCode_V2/src/app/refund/page.tsx)
