# 📘 TypingCode V2 프로젝트 컨텍스트 및 개발 가이드 (Project Context)

이 문서는 **TypingCode V2** 프로젝트의 아키텍처, 데이터 흐름, 핵심 로직, 그리고 개발 컨벤션을 정리한 공식 컨텍스트 문서입니다.

---

## 1. 프로젝트 개요 (Overview)
- **Goal**: 블록 코딩(Scratch-style Visual Block)과 텍스트 타이핑(Text Coding)의 가교 역할을 하는 듀얼 학습 플랫폼 및 실시간 다국어 코드 실행·문제풀이·B2B/B2G 강사 LMS 환경 제공.
- **Core Tech**: Next.js 14 (App Router), React 18, TypeScript, Supabase (`@supabase/ssr`, Auth, Postgres RLS, Storage), **자체 0ms 로컬 파이썬 AST 실행기 (`blockEvaluator.ts`)**, Wandbox API (Multi-language Sandbox), Vanilla CSS.
- **Key Features**:
  - **Dual Practice Studio (`/practice/[language]/[level]`)**:
    - **Visual Block Mode**: Scratch/MakeCode 스타일 블록 조립형 코딩 (`Statement`, `C-shape` [`for`, `while`, `def`, `class`], `E-shape` [`if-elif-else`, `try-except-else-finally`], `raise`, `Method` 가로 체이닝, 자석 스냅, 고정 이름 선언+참조/호출 블록 동시 생성 및 예제 블록 도구함 자동 사전 배치).
    - **Typing & Quiz Mode**: 정답 글자 수 + 1 여유 칸 `§` 빈칸 캡슐(`fill_blank`), 버그 수정(`fix_bug`), 한 줄 코드 추가(`one_line`), 실행 결과 예측 4지선다(`predict_output`), 붙여넣기·드래그앤드롭 차단 안내, 1레벨 첫 진입 전용 스포트라이트 투어(`SpotlightTour`).
  - **코스 난이도·도메인별 실습 UI 원칙**:
    - **Tier 1 (베이직 과정)**: `py-basic`, `web-html`, `js-basic`(+ Lv 21~25 DOM `HtmlReferencePanel`), `c-basic` 등 기초 입문 과정은 **블록 모드 + 타이핑 모드 교차 학습(Dual Studio)**으로 진행합니다.
    - **Tier 2-A (일반 언어 중급·심화 과정)**: `py-bigdata`, `py-ai`, `py-advanced`, `c-datastruct`, `js-advanced` 등 일반 언어의 중급·심화 과정은 **VS Code 스타일 IDE([`VsCodePracticeStudio.tsx`](file:///d:/Projects/TypingCode_V2/src/components/practice/VsCodePracticeStudio.tsx))** UI로 진행합니다.
    - **Tier 2-B (웹 프론트엔드 전용 스튜디오)**: `web-css`, `web-tailwind`, `web-responsive` (및 향후 `web-interactive`, `web-react`)는 블록 모드 없이 **고정 미션바 + 좌 프리뷰(가상 뷰포트 스케일) + 우 타이핑([`WebPracticeStudio.tsx`](file:///d:/Projects/TypingCode_V2/src/components/practice/WebPracticeStudio.tsx))** 전용 화면으로 진행합니다.
    - **Tier 3 (특화 도메인 과정)**: 아두이노(`c-arduino`), 리눅스(`linux-*`) 등은 하드웨어 시뮬레이터·가상 쉘 등 전용 웹 디자인 UI로 별도 구현합니다.
  - **2-Part 나선형 파이썬 베이직 (`py-basic`) & Web/JS/C/데이터·AI 과정 완주**: `py-basic` **115레벨**, `web-html` **20레벨**, `web-css` **25레벨**, `web-responsive` **15레벨**, `web-tailwind` **15레벨**, `js-basic` **25레벨**, `c-basic` **40레벨(560문항)**, `py-bigdata` **20레벨(200문항)**, `py-ai` **15레벨(150문항)** 구현 및 DB 연동 완료.
  - **비누적(Non-Accumulating) DB · 정규화 콘텐츠 DB · B2C/B2B 결제·LMS 기반 (`supabase/migrations/`)**:
    - `20261118000000_typingcode_v2_unified_schema.sql`: 코어 5종(`profiles` 단일 Row JSONB/O(1) 출석) + B2B/B2G LMS 3종(`organizations`, `classrooms`, `classroom_members`) 및 `set_student_learning_level` RPC.
    - `20261201000000_curriculum_and_coding_problems.sql`: 정규화 콘텐츠 3종(`coding_problems` 212문항 · 5,033 TC, `curriculum_rounds`, `curriculum_questions`) DB 이관 및 `/admin` 웹 편집기 연동.
    - `20261202000000_billing_and_entitlements.sql`: B2C/B2B 결제·권한·IP 정책 7종(`billing_settings`, `billing_plans`, `subscriptions`, `payments`, `webhook_events`, `b2b_inquiries`, `active_course_sessions`) + `get_my_entitlement()` RPC + `/pricing`, `/terms`, `/privacy`, `/refund`, `/admin` 결제·정책 관리 탭 구축 (테스트 기간 `paywall_enabled=false`, `b2b_block_same_ip_enabled=false`).
  - **통합 학습 로드맵 탐색 (`/languages`) · 코드타자 (`/code-typing`) · 실전 문제풀이 (`/problems`) · 자유코딩 (`/compiler`) · 리더보드 (`/ranking`) · 요금제 (`/pricing`)**:
    - 코드타자 25종 예제 CPM·정확도 측정 및 언어별 최고 기록 저장, 212문항 다국어 온라인 저지(Python/C/C++/Java/JS, 문항당 20~25 테스트케이스, LeetCode 스타일 오답 출력), 클라우드 스니펫 저장/불러오기 IDE, 실시간 Supabase 종합·언어별 리더보드 연동.

---

## 2. 기술 스택 상세 (Tech Stack Details)

### 2.1 Frontend & State / Cloud Sync
- **Framework**: Next.js 14.2.23 (App Router), React 18.3.1, TypeScript 5.4.5
- **Styling & Icons**: Vanilla CSS (`src/styles/globals.css`) + `lucide-react` (외부 UI/상태 라이브러리 무의존)
- **Context & Cloud Sync**:
  - [`LanguageContext.tsx`](file:///d:/Projects/TypingCode_V2/src/lib/LanguageContext.tsx): 전역 한/영 다국어 설정.
  - [`AuthContext.tsx`](file:///d:/Projects/TypingCode_V2/src/lib/AuthContext.tsx) & [`middleware.ts`](file:///d:/Projects/TypingCode_V2/src/lib/supabase/middleware.ts): Supabase 세션 검증으로 실습 라우트(`/practice/*`, `/code-typing`, `/problems`, `/compiler`, `/profile`) 보호 및 로그아웃 시 로컬 진도 캐시 격리.
  - [`progressSync.ts`](file:///d:/Projects/TypingCode_V2/src/lib/progressSync.ts): `localStorage`(`cleared_levels_${trackId}`) 0ms 즉시 반영 + `profiles.cleared_levels` (JSONB) 및 O(1) 출석 RPC(`record_daily_attendance`, `record_level_cleared`, `sync_cleared_levels`) 기반 비누적 양방향 동기화.

### 2.2 Execution Runtime (Hybrid Code Sandbox)
- **0ms Local Python / C99 / JS / Web Evaluators**:
  - [`blockEvaluator.ts`](file:///d:/Projects/TypingCode_V2/src/lib/blockEvaluator.ts) & [`pyDataModules.ts`](file:///d:/Projects/TypingCode_V2/src/lib/pyDataModules.ts): Python 인터프리터, 스텝 디버거 및 NumPy/Pandas/AI 0ms 로컬 데이터 런타임.
  - [`cEvaluator.ts`](file:///d:/Projects/TypingCode_V2/src/lib/cEvaluator.ts) & [`cBlockCodec.ts`](file:///d:/Projects/TypingCode_V2/src/lib/cBlockCodec.ts): C99 전처리기·가상 메모리·포인터/구조체/동적할당 로컬 실행기 및 C 블록 양방향 코덱.
  - [`htmlEvaluator.ts`](file:///d:/Projects/TypingCode_V2/src/lib/htmlEvaluator.ts) · [`tailwindCompiler.ts`](file:///d:/Projects/TypingCode_V2/src/lib/tailwindCompiler.ts) · [`jsEvaluator.ts`](file:///d:/Projects/TypingCode_V2/src/lib/jsEvaluator.ts) · [`webBlockCodec.ts`](file:///d:/Projects/TypingCode_V2/src/lib/webBlockCodec.ts): Web/JS 로컬 채점·미리보기·블록 코덱.
- **Multi-language Cloud Sandbox ([`runner.ts`](file:///d:/Projects/TypingCode_V2/src/lib/runner.ts) & [`api/execute/route.ts`](file:///d:/Projects/TypingCode_V2/src/app/api/execute/route.ts))**: Wandbox API 기반 다국어 컴파일·실행.
- **Web / VB Sandbox**: [`WebPreview.tsx`](file:///d:/Projects/TypingCode_V2/src/components/WebPreview.tsx) (`iframe srcdoc`) 및 클라이언트 내장 VB 실행기 (`linux`는 Wandbox `bash` 실행).

---

## 3. 디렉토리 구조 (Directory Structure)

```text
TypingCode_V2/
├── .agents/skills/                 # 4대 엔지니어링 하네스 (ponytail, superpowers, caveman, rea)
├── docs/                           # 프로젝트 공식 기술 및 커리큘럼 SSOT 문서
│   ├── PROJECT_CONTEXT.md          # 본 문서 (V2 전체 컨텍스트 및 아키텍처)
│   ├── SYSTEM_DESIGN.md            # 시스템 상세 설계, DB 스키마, AST·블록 엔진 규격
│   ├── DATABASE_GUIDE.md           # Supabase V2.4 비누적 DB · B2B/B2G LMS · 결제 확장 가이드
│   ├── visualizer-system.md        # 블록 스튜디오, 메모리 시각화, 타이핑·투어 UI 사양
│   ├── CONTENT_AUTHORING.md        # 2-Part · 15단계/10단계 커리큘럼 및 누적 복습 작성 표준
│   ├── LANGUAGE_ROADMAP.md         # 13개 지원 언어 런타임 및 커리큘럼 현황 로드맵
│   ├── CONCEPT_ANIMATION_GUIDE.md  # 문법 개념 키네틱 모션그래픽 제작 표준
│   ├── py-bigdata/                 # Python Big Data 4섹션·20레벨 로드맵 (PY_BIGDATA_ROADMAP.md)
│   ├── py-ai/                      # Python AI 3섹션·15레벨 로드맵 (PY_AI_ROADMAP.md)
│   ├── python-basic/               # Python Basic 커리큘럼 명세 (PYTHON_BASIC_CURRICULUM, python_curriculum)
│   ├── c-basic/                    # C Basic 8섹션·40레벨 로드맵 (C_BASIC_ROADMAP.md)
│   ├── web/                        # Web (HTML/CSS/JS) 코스 설계 사양서
│   └── physical-ai/                # 피지컬 AI & 로보틱스 코스 설계 사양서
├── supabase/migrations/            # Supabase 마이그레이션 SQL 3종 (20261118000000 unified, 20261201000000 curriculum_and_coding_problems, 20261202000000 billing_and_entitlements)
└── src/
    ├── app/
    │   ├── page.tsx                # 메인 랜딩 페이지
    │   ├── languages/page.tsx      # 통합 커리큘럼 탐색 (언어별 선택 + 학습 방향별 추천 6종)
    │   ├── practice/[language]/    # 섹션별 레벨 목록 및 [level]/ 풀스크린 블록·타이핑 연습실
    │   ├── code-typing/page.tsx    # 코드타자 (25종 예제 CPM/정확도 측정 및 기록 저장)
    │   ├── problems/page.tsx       # 실전 문제풀이 (212문제 DB 온라인 저지 · 26문제 로컬 폴백)
    │   ├── compiler/page.tsx       # 자유코딩 멀티 샌드박스 IDE (클라우드 스니펫 연동)
    │   ├── ranking/page.tsx        # 실시간 종합 학습·언어별 코드타자 리더보드
    │   ├── login/page.tsx          # 로그인·필수 이메일 회원가입 페이지
    │   ├── profile/page.tsx        # 내 정보·출석 스트릭·뱃지·아바타 관리
    │   └── api/                    # auth/login (ID 로그인 변환) 및 execute (코드 실행 프록시)
    ├── components/
    │   ├── practice/               # CanvasBlockItem, BlockPuzzleShapes, TypingStage, VsCodePracticeStudio, WorkspaceFilePeek, WebPracticeStudio, HtmlReferencePanel, SpotlightTour
    │   ├── CodeEditorArea.tsx      # 줄번호·구문 하이라이트·탭 지원 코드 에디터
    │   ├── Navbar.tsx / Footer.tsx # 전역 상·하단 네비게이션 (연습실 풀스크린 시 자동 숨김)
    │   ├── SectionFeedbackModal.tsx# 섹션 완주 마이크로 설문 모달
    │   ├── Terminal.tsx / WebPreview.tsx / VirtualKeyboard.tsx
    │   └── LanguageIcon.tsx / UserAvatar.tsx
    ├── data/
    │   ├── curriculum/             # c_basic, js_basic, py_ai, py_bigdata, web_html, web_css, web_responsive, web_tailwind
    │   ├── problemsBank.ts         # 실전 문제풀이 212문제 DB 온라인 저지 · 26문제 로컬 폴백
    │   └── speedCodingSnippets.ts  # 코드타자 언어별 실전 코드 예제 25종
    └── lib/
        ├── AuthContext.tsx / LanguageContext.tsx
        ├── progressSync.ts         # Supabase 비누적 profiles JSONB/RPC 및 localStorage 동기화
        ├── blockEvaluator.ts / pyDataModules.ts / blockGeometry.ts
        ├── cEvaluator.ts / cBlockCodec.ts
        ├── htmlEvaluator.ts / tailwindCompiler.ts / jsEvaluator.ts / webBlockCodec.ts
        ├── curriculum.ts / curriculumSections.ts / curriculumTranslations.ts
        ├── practiceData.ts / practiceTypes.ts / workspaceFiles.ts
        ├── badges.ts / avatarPresets.ts / avatarCompression.ts
        └── runner.ts / types.ts / supabase/*
```

---

## 4. 핵심 동작 원칙 요약

1. **연습실 단계 및 레벨 해금 규칙 ([`practice/[language]/[level]/page.tsx`](file:///d:/Projects/TypingCode_V2/src/app/practice/%5Blanguage%5D/%5Blevel%5D/page.tsx))**:
   - 레벨 변경 시 `key` 리마운트로 이전 레벨 상태를 완전 격리하며, 각 문제는 실행·정답 판정(`markStepSolved`)을 통과한 시점에만 다음 단계(`solvedIdx + 1`)가 해금됩니다.
   - 마지막 문제까지 통과해야만 `recordLevelCleared`를 통해 `profiles.cleared_levels` (JSONB) 및 `cleared_levels_${trackId}`에 완료가 기록됩니다.
   - 타이핑 스테이지([`TypingStage.tsx`](file:///d:/Projects/TypingCode_V2/src/components/practice/TypingStage.tsx))에서는 학습 효과 보호를 위해 클립보드 붙여넣기·드래그앤드롭 입력을 차단하고 상단 바에 2초간 안내 배지를 표시합니다.
   - 화면 둘러보기([`SpotlightTour.tsx`](file:///d:/Projects/TypingCode_V2/src/components/practice/SpotlightTour.tsx))는 계정별 키(`typingcode_tour_seen_v2_${user.id}`)로 관리되며 **1레벨 1단계 첫 진입 시에만** 자동 실행됩니다.
2. **하드코딩 우회 차단 채점 (`checkSubmissionPass` & 다중 `testCases`)**:
   - 모든 `input()` 활용 문항은 최소 2개의 `testCases`로 자동 교차 검증되며, `stdout` 및 변수 메모리 정합성뿐 아니라 문제에서 요구한 핵심 구문 사용 여부를 함께 검증합니다.

---

## 5. 개발 규칙 및 검증 원칙 (`AGENTS.md` 기준)

1. **🐴 Ponytail 기본 탑재**: YAGNI, 표준 라이브러리 및 네이티브 브라우저 API 우선, 불필요한 외부 패키지 추가 금지.
2. **정적 검증 우선 (`npx tsc --noEmit`)**: 사용자 명시적 요청 없이는 브라우저 테스트를 자의적으로 실행하지 않습니다.
3. **원격 `git push` 자동 실행 금지**: 로컬 커밋(`git add`, `git commit`)까지만 수행하며 원격 푸시는 사용자 요청 시에만 실행합니다.
