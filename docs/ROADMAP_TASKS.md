# TypingCode V2 — 마스터 진행 작업 목록 (ROADMAP TASKS)

> 앞으로 무엇을 어떤 순서로 진행할지 한눈에 보고 하나씩 체크하는 마스터 작업 보드입니다.  
> 작업이 완료될 때마다 `[ ]` → `[x]`로 갱신합니다.

---

## 📊 현재 완료 현황 (2026-12-15 기준)

- **오픈된 과정**: **11개 과정 / 총 355레벨** (DB 동기화·영문 `shortTitle` 라벨 완료)
  - Python: `py-basic`(115), `py-bigdata`(23), `py-ai`(17), `py-deeplearning`(18)
  - 언어 기초: `c-basic`(47), `js-basic`(41)
  - Web: `web-html`(20), `web-css`(25), `web-tailwind`(15), `web-responsive`(15), `web-interactive`(19)
- **스튜디오 UI**: Tier 1(블록+타이핑), Tier 2-A(`VsCodePracticeStudio` + 0ms VFS), Tier 2-Web(`WebPracticeStudio` 3파일 + 가상 뷰포트 스케일 + 시각 프리뷰 4지선다 150문항 + 실제 재생 샘플 미디어) 완료
- **개념 애니메이션**: **117개 라이브 100% 완료!** (오픈 11개 과정 전원 완료, `docs/CONCEPT_ANIMATION_PLAN.md`)

---

## ✅ Phase 1 — 오픈된 11개 과정 완성도 마무리 (완료!)

> 오픈된 11개 과정의 개념 애니메이션 117개 전체 구현 및 Tier 1·Tier 2 모달 연동 완료.

### 1-1. 남은 9개 과정 개념 애니메이션 제작 (총 75개)
> 제작 규칙: `docs/CONCEPT_ANIMATION_PLAN.md` 0번(4-Scene 규칙 — 1번 단순 대문자 단어 타일, 4번 치트시트·대비 카드 마무리) 준수

- **Web 트랙 (25개)**
  - [x] `web-css` 개념 애니메이션 **8개** (`Lv.1, 6, 8, 11, 12, 17, 21, 24`)
  - [x] `web-tailwind` 개념 애니메이션 **5개** (`Lv.1, 6, 8, 11, 12`)
  - [x] `web-responsive` 개념 애니메이션 **6개** (`Lv.2, 3, 6, 11, 12, 13`)
  - [x] `web-interactive` 개념 애니메이션 **6개** (`Lv.1, 6, 9, 12, 16, 18`)
- **언어 기초 트랙 (28개)**
  - [x] `js-basic` 개념 애니메이션 **13개** (`Lv.2, 5, 9, 13, 22, 23, 28, 29, 30, 32, 34, 35, 40`)
  - [x] `c-basic` 개념 애니메이션 **15개** (`Lv.1, 9, 12, 15, 17, 24, 26, 27, 32, 34, 36, 37, 38, 42, 45`)
- **Python 전문 트랙 (22개)**
  - [x] `py-bigdata` 개념 애니메이션 **8개** (`Lv.1, 6, 7, 8, 13, 15, 20, 21`)
  - [x] `py-ai` 개념 애니메이션 **7개** (`Lv.1, 2, 8, 9, 11, 15, 16`)
  - [x] `py-deeplearning` 개념 애니메이션 **7개** (`Lv.1, 2, 8, 11, 13, 15, 16`)

### 1-2. 오픈 과정 마감 점검
- [x] Tier 2(`WebPracticeStudio` · `VsCodePracticeStudio`)에서도 `ConceptMotionModal` 버튼·진입 동작 최종 확인 (`WebPracticeStudio` 헤더 `개념 보기` 버튼 추가 및 `page.tsx` props 연동 완료)
- [ ] 기존 작업 트리에 남아 있는 3개 파일 정리 결정 (`LearningRouteTree.tsx`, `curriculumTranslations.ts`, 삭제된 `docs/web/html-css-js-course-design.md`)
- [x] 오픈 11개 과정 프로덕션 빌드(`npm run build`) 통과 확인

---

## 🚀 Phase 2 — 주력 트랙 신규 과정 확장 (우선순위순)

> 현재 오픈된 Python · Web/JS · C 기초에서 자연스럽게 이어지는 중급·심화 과정들입니다.  
> 각 과정 제작 시 순서: ① 유기적 로드맵 승인 → ② 15-Step/10-Step 문항 제작 & 실행기 연동 → ③ DB 동기화 & `shortTitle` & 개념 애니메이션 예정 마크 등록.

### 2-A. Python 트랙 완주 (`VsCodePracticeStudio` 재사용)
- [ ] `py-advanced` — 파이썬 어드밴스 (제너레이터·데코레이터·파일/모듈·OOP 심화)
- [ ] `py-algo` — 파이썬 알고리즘·자료구조 (스택·큐·재귀·정렬·탐색·DP 기초)
- [ ] `py-fastapi` — FastAPI 백엔드 기초 (라우팅·Pydantic·REST 엔드포인트)

### 2-B. Web / JavaScript 풀스택 트랙 완주 (`WebPracticeStudio` · `VsCodePracticeStudio` 재사용)
- [ ] `web-http` — HTTP · REST API 기초
- [ ] `js-npm` — NPM · 패키지 관리 기초
- [ ] `js-advanced` — JS 비동기·심화 (Promise, async/await, 클로저, 모듈)
- [ ] `js-ts` — TypeScript (타입·인터페이스·제네릭)
- [ ] `js-react` — React UI (`WebPracticeStudio` React 프리셋 확장)
- [ ] `js-node` — Node.js 서버 기초
- [ ] `js-nextjs` — Next.js 풀스택 기초

### 2-C. C / 시스템 기초 완주
- [ ] `c-datastruct` — C 자료구조 (`VsCodePracticeStudio` C 프리셋 연동)
- [ ] `c-arduino` — 아두이노 기초 *(전용 회로/핀 시뮬레이터 UI 설계 선행 필요)*

### 2-D. Java · SQL 핵심 백엔드·데이터 기초 (국내 학원·취업 핵심)
- [ ] `java-basic` — 자바 베이직 (Tier 1 블록+타이핑 또는 기초 스튜디오)
- [ ] `java-advanced` — 자바 객체지향 심화·컬렉션·스트림 (`VsCodePracticeStudio`)
- [ ] `java-spring` — Spring Boot 백엔드 기초
- [ ] `sql-basic` — SQL 데이터베이스 기초 *(인브라우저 가상 테이블/SQLite 실행기 연동)*
- [ ] `sql-advanced` — SQL 조인·집계·서브쿼리 심화

---

## 🌐 Phase 3 — 신규 언어·인프라 트랙 확장 (중장기)

### 3-A. 인프라·협업 트랙
- [ ] **Linux / Git**: `linux-git` → `linux-github` → `linux-basic` → `linux-shell` → `linux-admin` → `linux-docker` *(전용 가상 터미널 UI 설계)*

### 3-B. 게임·시스템·모바일 트랙
- [ ] **C++**: `cpp-basic` → `cpp-stl` → `cpp-modern`
- [ ] **C# / Unity**: `cs-basic` → `cs-unity` → `cs-dotnet`
- [ ] **Go**: `go-basic` → `go-concurrency` → `go-backend`
- [ ] **Rust**: `rust-basic` → `rust-advanced` → `rust-systems`
- [ ] **Swift**: `swift-basic` → `swift-swiftui` → `swift-ios`

---

## ✅ Phase 4 — 서비스 출시·운영 점검

- [ ] 로컬 전용 로그인 우회 로직이 프로덕션(`NODE_ENV === 'production'`)에서 안전하게 차단되는지 확인
- [ ] 무료 체험 레벨(`is_free`) / 유료 구독 권한(`entitlement`) 게이트 점검
- [ ] Supabase DB 전체 라운드·문항 동기화 및 캐시 버전 최종 확인
- [ ] 최종 `npm run build` 통과 및 원격 저장소 `git push` · 배포 확인

---
