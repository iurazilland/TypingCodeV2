# 🏗️ 시스템 설계 사양서 (System Design Specification)

이 문서는 **TypingCode V2**의 아키텍처, Supabase V2.4 비누적(Non-Accumulating) 데이터베이스 및 B2B·B2G 강사 LMS 스키마, 데이터 모델, 0ms 로컬 파이썬 AST 실행기, 캔버스 블록 엔진 및 멀티 언어 런타임 사양을 규정합니다.

---

## 1. 아키텍처 개요 (Architecture Overview)

TypingCode V2는 브라우저 내장 실행 엔진과 Supabase 클라우드 동기화를 결합한 Next.js 14 App Router 아키텍처로 구성됩니다.

```text
+---------------------------------------------------------------------------------------+
|                                   Next.js 14 App Router                               |
|  [Navbar / Footer] (연습실 풀스크린 진입 시 자동 숨김)                                |
|  ├─ / (메인 랜딩 페이지)                                                              |
|  ├─ /languages (단일 통합 탐색: 1행 언어별 선택 + 2행 학습 방향별 추천 6종)           |
|  ├─ /practice/[language] (14섹션 · 115레벨 등 챕터별 Syllabus 리스트 & 잠금 가드)     |
|  ├─ /practice/[language]/[level] (Tier 1 Dual Studio / Tier 2 VS Code IDE Studio)     |
|  ├─ /code-typing (25종 예제 순수 타자 속도 CPM·정확도 측정 및 언어별 기록 저장)       |
|  ├─ /problems (212문제 DB · 26문제 폴백 온라인 저지 & 자동 채점)                     |
|  ├─ /compiler (13개 언어 멀티 샌드박스 IDE & 클라우드 스니펫 저장/불러오기)           |
|  └─ /ranking · /profile · /login (실시간 리더보드 · 내 정보/출석/뱃지 · 필수 이메일 인증) |
+---------------------------------------------------------------------------------------+
                                           │
                      ┌────────────────────┴────────────────────┐
                      ▼                                         ▼
     [Client State & Visual Block Engine]              [Hybrid Execution Runtime]
     - React Context: AuthContext, LanguageContext     - 0ms Local Python AST & Debugger
     - Non-Accumulating Sync: progressSync.ts            (src/lib/blockEvaluator.ts)
       (localStorage ⇄ profiles.cleared_levels JSONB)  - Wandbox Multi-Language Cloud API
     - SVG Block Renderer & Magnetic Snapping            (/api/execute & src/lib/runner.ts)
       (Fixed-Name Var/Def/Class + Ref/Call Pairs)     - WebPreview (iframe srcdoc)
     - Anti-Hardcoding & Anti-Paste Practice Judge     - Client VB Evaluator
```

---

## 2. 데이터 모델 및 DB 스키마 (Data Models & Schema)

### 2.1 지원 언어 모델 ([`src/lib/types.ts`](file:///d:/Projects/TypingCode_V2/src/lib/types.ts))
```typescript
export type SupportedLanguage =
  | 'python' | 'c' | 'web' | 'javascript' | 'java'
  | 'sql' | 'go' | 'rust' | 'cpp' | 'csharp' | 'swift'
  | 'linux' | 'vb';
```

### 2.2 Supabase Auth & V2.4 비누적(Non-Accumulating) + B2B·B2G LMS 스키마 (`supabase/migrations/`)
- **인증, 이메일 필수 가입 및 라우트 보호**:
  - 서버 미들웨어([`src/lib/supabase/middleware.ts`](file:///d:/Projects/TypingCode_V2/src/lib/supabase/middleware.ts))에서 세션을 검증해 `/practice/*`, `/code-typing`, `/problems`, `/compiler`, `/profile` 비로그인 접근 시 `/login?next=...`로 연결합니다 (`/` · `/languages` · `/ranking` · `/login`은 공개).
  - 회원가입 시 **아이디(`username`)와 이메일(`email`) 모두 필수 기입 및 고유성 검증(`check_username_available`, `check_email_available` RPC)** 을 거치며, 동일 이메일/동일인 중복 프로필 Row 생성을 DB 고유 인덱스(`profiles_email_lower_uidx`, `profiles_username_lower_uidx`)와 트리거로 원천 차단합니다.
- **코어 5개 테이블 (비누적 In-Place 구조 · 전 테이블 RLS 활성화)**:
  1. `public.profiles`: 유저당 **단 1개의 Row 고정**. `email`(필수 고유값), `username`(로그인 ID), `display_name`, `role`(`student | instructor | org_admin | super_admin`), 아바타, 주력 언어, **현재 선택 커리큘럼(`active_curriculum_type`, `active_curriculum_id`)**, **현재 학습 코스·레벨(`current_track_id`, `current_level`)**, **코스별 완료 레벨 맵(`cleared_levels` JSONB — 예: `{"py-basic": [1,2,3]}`)**, **완주 코스 목록(`completed_tracks`)**, **O(1) 출석 스트릭(`current_streak`, `longest_streak`, `total_attendance_days`, `last_attended_date`)**, 리더보드 종합 점수(`activity_score`), 코드타자 최고 타수(`best_typing_cpm`).
     - *(구형 누적 테이블 `user_cleared_levels` 및 `user_attendance`는 `profiles` 단일 Row로 100% 이관 후 완전 폐지됨)*
  2. `public.user_problem_solves`: `(user_id, problem_id)` 실전 문제풀이(`/problems`) 통과 코드 및 언어별 해답 맵 Upsert.
  3. `public.user_speed_records`: `(user_id, snippet_id)` 코드타자(`/code-typing`) 예제·언어별 최고 CPM 및 정확도 Upsert (+ `speed_language_leaderboard` 뷰).
  4. `public.section_feedbacks`: `(user_id, track_id, section_number)` 섹션 완주 시 난이도·별점·의견 설문 Upsert.
  5. `public.user_saved_snippets`: 자유코딩(`/compiler`) 사용자 클라우드 저장 코드 스니펫(최대 20개).
- **정규화 콘텐츠 3개 테이블 (`20261201000000_curriculum_and_coding_problems.sql`)**:
  6. `public.coding_problems`: MBPP + MBPP+ 기반 212문항(문항당 20~25개, 총 5,033 검증 테스트케이스), `is_free`(기본 `true`).
  7. `public.curriculum_rounds`: 파이썬 기초 115레벨 및 Web/JS/C 커리큘럼 라운드 메타데이터, `unlocked_blocks`, `is_free`.
  8. `public.curriculum_questions`: 전 트랙 개별 문항 정규화 테이블 (Python Basic 1,655 · Web 1,050 · JS Basic 575 · C 665 · Python BigData 325 · Python AI 240 · Python Deep Learning 255문항, `/admin` 웹 편집기 연동).
- **B2B · B2G 강사 LMS 대시보드 3개 테이블**:
  9. `public.organizations`: 학교·학원·기업·공공기관 정보, 대표 관리자(`owner_id`), 계약 좌석 수(`max_seats`, 기본 20), 기관별 동일 IP 차단(`block_same_ip`).
  10. `public.classrooms`: 담당 강사(`instructor_id`), 학급명, 초대 코드(`invite_code`), 지정 학습 트랙(`assigned_tracks`).
  11. `public.classroom_members`: `(classroom_id, student_id)` 학급별 담당 학생 배정 매핑 및 학번/출석번호 라벨(`student_label`).
      - 강사 전용 RPC `assign_student_to_classroom`, `get_classroom_students_progress`, `set_student_learning_level` 지원 (추후 `is_access_allowed` 학생 개별 선택 허용 + 20석 한도 검증 RPC 확장 예정).
- **B2C · B2B 결제 · 구독 · IP 정책 7개 테이블 (`20261202000000_billing_and_entitlements.sql`)**:
  12. `public.billing_settings` (전역 `paywall_enabled` / `b2b_block_same_ip_enabled` 스위치 — 테스트 기간 모두 `false`), `public.billing_plans` (Free · Pro ₩9,900/\$9.90 · 연간 20% 할인 · B2B 기본 20인), `public.subscriptions` (B2C/B2B 공용), `public.payments` (결제 원장), `public.webhook_events` (웹훅 멱등성), `public.b2b_inquiries` (도입 문의), `public.active_course_sessions` (B2B 동일 IP 세션 추적) 및 `get_my_entitlement()` RPC. 상세 명세는 [`docs/DATABASE_GUIDE.md`](file:///d:/Projects/TypingCode_V2/docs/DATABASE_GUIDE.md)에 정의되어 있습니다.

### 2.3 연습 라운드 및 문항 모델 ([`src/lib/practiceTypes.ts`](file:///d:/Projects/TypingCode_V2/src/lib/practiceTypes.ts))
```typescript
export type ChallengeKind =
  | 'fill_blank'      // § 빈칸 (정답 글자 수 + 1 여유 칸)
  | 'fix_bug'         // 버그 수정 (template/target 줄별 1:1 동일 길이)
  | 'one_line'        // 빈 한 줄 코드 추가 작성
  | 'predict_output'  // 실행 결과 예측 4지선다 퀴즈 (input() 미사용)
  | 'standard';       // 블록 조립 기본형
```
- `PracticeRound`: `id`, `language`, `trackId`, `moduleId`, `roundNumber`, `title_ko/en`, `totalQuestions`(**일반 레벨 15문항 / 섹션 종합 복습 레벨 10문항**), `unlockedBlocks`, `workspaceFiles?: WorkspaceFile[]`, `questions: PracticeQuestion[]`.
- `PracticeQuestion.workspaceFiles?: WorkspaceFile[]`: 레벨/문항별 읽기 전용 가상 워크스페이스 파일(`data/*.csv`, `config.json`, `utils.py` 등) 정의. `testCases[0].input` 존재 시 `input.txt` 자동 생성.

### 2.4 캔버스 블록 기하학 및 고정 이름 블록 모델 ([`src/lib/blockGeometry.ts`](file:///d:/Projects/TypingCode_V2/src/lib/blockGeometry.ts) & [`CanvasBlockItem.tsx`](file:///d:/Projects/TypingCode_V2/src/components/practice/CanvasBlockItem.tsx))
- `BlockType`:
  - **Python**: Statement(`comment`, `print`, `variable`, `return`, `raise`, `break`, `continue`, `call` 등), C-Shape(`for_range`, `for_in`, `while`, `def`, `class`), E-Shape(`if`, `try`), 가로 체이닝(`method`), 내장 함수 드롭다운(`type`, `isinstance`, `ord`, `chr` 등).
  - **Web / JS**: HTML/Tailwind(`html_doctype`, `html_comment`, `html_tag`, `html_container`, `html_text`), CSS/Responsive(`css_comment`, `css_rule`, `css_decl`, `css_stmt`), JavaScript(`js_comment`, `js_log`, `js_var`, `js_assign`, `js_if`, `js_for`, `js_while`, `js_func`, `js_return`, `js_stmt`).
  - **C Language (`c-basic`)**: `c_include`, `c_comment`, `c_main`, `c_printf`, `c_scanf`, `c_var`, `c_assign`, `c_if`, `c_for`, `c_while`, `c_func`, `c_return`, `c_stmt` ([`src/lib/cBlockCodec.ts`](file:///d:/Projects/TypingCode_V2/src/lib/cBlockCodec.ts) 기반 양방향 왕복 직렬화).
- **고정 이름 선언 블록 + 참조/호출 블록 동시 생성 (`isVarRef`)**:
  - 변수·컬렉션(`variable`, `list`, `tuple`, `set`, `dict`) 및 함수·클래스(`def`, `class`) 생성 시 해당 이름으로 고정된 **선언/대입 블록**과 **참조/호출 블록(`isVarRef: true` / `type: 'call'`)** 이 동시에 생성되며, 예제 코드에 사용된 블록들은 문제 진입 시 `extractPresetToolboxItems()`로 도구함에 자동 사전 배치됩니다.

---

## 3. 캔버스 블록 & 자석 스냅 엔진 설계

1. **상하 스택 결합 (Stack Snapping & Chain Splicing)**: 하단 돌출 탭(Bottom Tab) 접근 시 발광 가이드라인 표시 및 체인 중간 끼워넣기 지원.
2. **ㄷ/E블록 내부 입구 결합 (Mouth Snapping)**:
   - `class` 블록은 최상위(Top-level) 전용이며, `def` 블록은 최상위뿐 아니라 `class` 입구(Mouth) 내부 스냅을 허용해 `__init__`, `__str__` 및 메서드를 조립할 수 있습니다.
3. **가로 메서드 체이닝 결합 (Method Right Snapping)**: 표현식·변수 블록 우측 요철에 `.strip()`, `.append()`, `.items()` 등의 내장 메서드 블록을 직결합하며, 시각적 좌표(`getBoundingClientRect`) 순 정렬로 `Tab` / `Shift+Tab` 키보드 포커스 이동을 완벽 지원합니다.
4. **단일 SVG `<path>` 외곽선 렌더링**: 상단 홈, 수직 기둥, 다단 분기 암, 하단 탭을 단일 닫힌 벡터 경로로 그려 테두리 겹침을 방지합니다.

---

## 4. 런타임 실행 및 채점 엔진

1. **0ms 로컬 AST/샌드박스 실행기 ([`blockEvaluator.ts`](file:///d:/Projects/TypingCode_V2/src/lib/blockEvaluator.ts), [`pyDataModules.ts`](file:///d:/Projects/TypingCode_V2/src/lib/pyDataModules.ts), [`cEvaluator.ts`](file:///d:/Projects/TypingCode_V2/src/lib/cEvaluator.ts), [`jsEvaluator.ts`](file:///d:/Projects/TypingCode_V2/src/lib/jsEvaluator.ts), [`htmlEvaluator.ts`](file:///d:/Projects/TypingCode_V2/src/lib/htmlEvaluator.ts))**:
   - **Python (`blockEvaluator.ts` + `pyDataModules.ts` + `workspaceFiles.ts`)**: 외부 패키지/WASM 없이 TypeScript로 구현된 파이썬 인터프리터, 스텝 디버거, NumPy(`ndarray`, 2D/축 집계, `@` 행렬곱, 브로드캐스팅, `where`/`argmax`/`clip`) + Pandas(`Series`, `DataFrame`, `read_csv`, `loc`/`iloc`, `isna`/`fillna`/`dropna`, `groupby`, `merge`/`concat`), 및 0ms 읽기 전용 가상 파일시스템(VFS: `open()`, `with ... as ...:`, `.read/.readline/.readlines/.close`, `json.load/loads/dumps`, `FileNotFoundError`/`PermissionError`). 실행 스텝별 변수 `scope` 스냅샷과 구조화된 DataFrame/Array 인스펙터를 구동합니다.
   - **C Language (`cEvaluator.ts`)**: 전처리기(`#include` 헤더 검증·`#define`), 재귀 하강 파서, 가상 스택/힙 메모리 주소 공간(`&`, `*`, `->`, 배열 산술, `malloc`/`free`), `printf`/`scanf` (`pauseOnMissingInput` 인라인 입력 대기 지원), `string.h`/`stdlib.h`를 0ms 브라우저 로컬로 실행·채점합니다.
   - **Web / JS (`htmlEvaluator.ts`, `tailwindCompiler.ts`, `jsEvaluator.ts`)**: HTML/CSS DOM·스타일 정규화 비교, 실시간 Tailwind 컴파일, 모의 DOM(`MockElement`)·루프 가드 기반 JS 로컬 채점을 제공합니다.
2. **구조적 제출 판정기 (`checkSubmissionPass`)**:
   - 다중 `testCases`의 출력·변수 상태와 함께 핵심 요구 문법 사용 여부를 검사해 하드코딩 답안을 반려하고 동치 해법은 허용합니다.
3. **멀티 언어 클라우드 샌드박스 ([`runner.ts`](file:///d:/Projects/TypingCode_V2/src/lib/runner.ts))**:
   - Wandbox REST API (`9초 AbortController` 타임아웃)로 C, C++, JS(Node 20), Java(OpenJDK 22), Python, Go, Rust, C#, Swift, SQL을 실행하며, Web(`iframe srcdoc`), Linux(`Wandbox bash`), VB 클라이언트 런타임을 함께 지원합니다.

---

## 5. UI 테마 이원화 원칙 & 코스 난이도·도메인별 실습 화면 3대 표준 아키텍처 (3-Tier Practice UI Standard)

### 5.1 UI 테마 이원화
1. **상위 탐색·기능 페이지 (`/`, `/languages`, `/practice/[language]`, `/code-typing`, `/problems`, `/compiler`, `/ranking`, `/profile`, `/login`)**: 눈의 피로를 줄이는 라이트 에디토리얼 테마 (`#e2eff6` 배경 + 화이트 카드).
2. **풀스크린 연습 스튜디오 (`/practice/[language]/[level]`)**: 몰입형 다크 스튜디오 테마 (`#0b1329`, `#0f172a`) + 의미론적 블록 컬러 팔레트 (`BLOCK_THEMES`) + VS Code Dark+ 구문 색상(`TypingStage`).

### 5.2 코스 난이도·도메인별 실습 화면 표준 아키텍처 (Practice UI Architecture)
모든 학습 트랙은 학습자의 숙련도와 도메인 특성에 따라 아래 표준 실습 UI 티어 중 하나를 따릅니다.

1. **Tier 1 — 기초(베이직) 과정 (항상 블록 + 타이핑 교차 학습 `Dual Studio`)**:
   - **적용 대상**: `py-basic`, `web-html`, `js-basic`, `c-basic` 및 향후 신설되는 일반 프로그래밍/마크업 기초 과정. (`js-basic` Lv 37~41 DOM 조작 구간에는 작업 영역 상단에 `HtmlReferencePanel` `index.html 🔒 읽기 전용` 참조 패널이 함께 표시됩니다.)
   - **UI & 진행 규격**: 일반 레벨은 **15-Step(4:4 블록 조립 + 단일 빈칸 교차 8문항 + 후반부 누적 복습 7문항)**, 섹션 종합 레벨은 **10-Step(순수 타이핑·코드 독해)**으로 구성합니다.
2. **Tier 2-A — 일반 언어 중급·심화 과정 ([`VsCodePracticeStudio.tsx`](file:///d:/Projects/TypingCode_V2/src/components/practice/VsCodePracticeStudio.tsx), VS Code 스타일 IDE + 상시 DATA/TERMINAL + 누적 치트시트)**:
   - **적용 대상**: `py-bigdata`(23Lv · 325Q), `py-ai`(17Lv · 240Q), `py-deeplearning`(18Lv · 255Q) 및 `IDE_STUDIO_PRESETS`로 확장 가능한 `py-advanced`, `py-algo`, `c-datastruct`, `js-async`, `ts`, `node` 등 블록 코딩을 졸업한 일반 프로그래밍 언어의 중급·심화 트랙.
   - **UI & 진행 규격 (15-Step 정규 / 10-Step 종합)**:
     - **전 과정 15-Step 통일 리듬**: 정규 레벨은 `S1·S3·S5·S7` 개념 타이핑(`standard`) ↔ `S2·S4·S6·S8` 단일 빈칸(`fill_blank`) 4쌍 교차 학습 + `S9` 복합 빈칸 + `S10~S11` `fix_bug` + `S12~S13` `one_line` + `S14~S15` `predict_output` 총 15문항으로 구성하며, 섹션 종합 레벨은 10문항(`3/3/2/2`)으로 구성합니다.
     - **에디터 열 상단 고정 미션바 & 50:50 좌우 분할**: 헤더(42px, 개념 보기 슬롯 · 하트 · 사운드 → `< 01/15 >` 단계 이동 · 중복 Run 제거) + 좌측 `Activity Bar`(44px, `탐색기` · `핵심 문법 요약` 2탭) + 사이드바(256px, 탐색기 상단 50% 파일 트리 / 하단 50% 2~3문장 레벨 학습 설명·접이식 힌트, `핵심 문법 요약`은 현재 레벨까지 배운 문법만 누적 해금되며 신규 항목에 `NEW` 배지 표시) + 우측 작업 열(`유형 배지 · 목표 1문장` 아래 좌 50% / 우 50% 분할).
     - **상시 `DATA` (상단) + `TERMINAL` 고스트 미리보기 (하단)**: 데이터 과학/AI/딥러닝(`showDataTab: true`) 과정은 좌측 패널 상단에 `DATA`(DataFrame 표, 1D 스파크라인, 2D 행렬 컬러 히트맵 `MatrixHeatmap`), 하단에 `TERMINAL`(실행 전 기대 출력 희미한 고스트 미리보기)을 상시 표시합니다. 탐색기에서 읽기 전용 파일(`data/*.csv`, `input.txt` 등) 클릭 시 상단 영역만 `WorkspaceFilePeek`(`Table | Raw`, `×`/`Esc` 닫기)으로 전환되며 닫으면 즉시 `DATA`로 복귀합니다.
3. **Tier 2-B — 웹 프론트엔드 중급·심화 과정 ([`WebPracticeStudio.tsx`](file:///d:/Projects/TypingCode_V2/src/components/practice/WebPracticeStudio.tsx), VS Code 스타일 3단 워크벤치)**:
   - **적용 대상**: `web-css` (25Lv), `web-tailwind` (15Lv), `web-responsive` (15Lv), `web-interactive` (19Lv · 3파일 HTML+CSS+JS) 및 향후 `web-react` 등 웹 프론트엔드 중급·심화 트랙.
   - **UI & 진행 규격**: `VsCodePracticeStudio`와 동일한 다크 VS Code 워크벤치 구조를 사용합니다. **상단 42px 헤더 + 좌측 Activity Bar(44px)·사이드바(256px, 탐색기 파일 트리 + `Lv.N 학습 설명`·현재 레벨 `핵심 문법` 칩 / 누적 치트시트) + 상단 고정 미션바(우측 끝 마우스 오버 `도움말` 팝오버) + 중앙 멀티 탭 에디터 / 우측 상·하단 프리뷰 + 하단 다크 뉴트럴 상태 표시줄(24px)**.
     - **중앙 멀티 탭 에디터**: `web-css`·`web-responsive`는 `style.css ✏️` + `index.html 🔒`(선택자 대상 줄 하이라이트), `web-tailwind`는 `index.html ✏️`, `web-interactive`는 `script.js ✏️` + `index.html 🔒` + `style.css 🔒` 3파일 탭으로 분리되며, `TypingStage`는 언마운트 없이 유지됩니다.
     - **우측 상·하단 프리뷰 ([`WebPreview.tsx`](file:///d:/Projects/TypingCode_V2/src/components/WebPreview.tsx))**: 상단 `실행 화면` (`LIVE PREVIEW`, 드롭다운 뷰포트 전환 `375px / 768px / 1024px+` 동기화) + 드래그 스플리터 + 하단 `목표 화면` (`TARGET PREVIEW`) 구성으로, `web-interactive`는 `allowScripts: true`로 HTML+CSS+JS 인터랙션을 실시간 실행합니다.
4. **Tier 3 — 도메인 특화 과정 (전용 웹 시뮬레이터 / 커스텀 UI)**:
   - **적용 대상**: `c-arduino`(아두이노·임베디드 하드웨어 제어), `linux-*`(리눅스 CLI 쉘) 등 특수 실행 맥락이 필요한 과정.
   - **UI & 진행 규격**: 하드웨어 핀/LED/센서·시리얼 모니터 시뮬레이터(Arduino) 또는 가상 쉘·파일시스템 인터랙티브 터미널(Linux) 등 과정 특성에 맞춘 **전용 웹 디자인 및 시뮬레이터 UI**를 별도 구축합니다.
