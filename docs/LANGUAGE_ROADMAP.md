# 🗺️ TypingCode V2 언어 지원 현황 및 로드맵 (Language Roadmap)

이 문서는 **TypingCode V2** 플랫폼에서 현재 가동 중인 13개 언어/트랙 런타임, 하이브리드 로컬 AST 실행 아키텍처, 그리고 언어별 커리큘럼 구축 현황 및 확장 로드맵을 정의합니다.

---

## 1. 지원 언어 런타임 현황 (13개 언어/트랙 완비)

TypingCode V2는 **자체 0ms 로컬 파이썬 AST 실행기**, **브라우저 네이티브 샌드박스(`iframe`/클라이언트 에뮬레이터)**, 그리고 **Wandbox 오픈 클라우드 컴파일러 API**를 결합하여 별도 백엔드 인프라 없이 **총 13개 언어/트랙의 실시간 실행 환경**을 제공합니다.

### 1.1 현재 가동 중인 13개 언어 매핑표 ([`src/lib/runner.ts`](file:///d:/Projects/TypingCode_V2/src/lib/runner.ts) & [`src/lib/blockEvaluator.ts`](file:///d:/Projects/TypingCode_V2/src/lib/blockEvaluator.ts))

| 번호 | 언어 / 트랙 (Language) | 컴파일러 / 런타임 엔진 | 실행 방식 | 지원 상태 |
| :---: | :--- | :--- | :--- | :---: |
| 1 | **Python (파이썬)** | 자체 로컬 AST + `cpython-3.12.7` | **0ms Local AST (`blockEvaluator.ts`)** + Wandbox | ✅ 실시간 0ms 실행 중 |
| 2 | **C Language (C언어)** | 자체 로컬 C99 + `gcc-13.2.0-c` | **0ms Local C99 (`cEvaluator.ts`, `c-basic`)** + Wandbox Cloud Sandbox | ✅ 실시간 0ms 실행 중 |
| 3 | **C++ (모던 C++)** | `gcc-13.2.0` | Wandbox Cloud Sandbox | ✅ 실시간 실행 중 |
| 4 | **JavaScript (자바스크립트)** | 자체 로컬 JS + `nodejs-20.17.0` | **0ms Local JS (`jsEvaluator.ts`)** + Wandbox Cloud Sandbox | ✅ 실시간 0ms 실행 중 |
| 5 | **Web (HTML & CSS & JS)** | Native Browser DOM | [`WebPreview.tsx`](file:///d:/Projects/TypingCode_V2/src/components/WebPreview.tsx) (`iframe srcdoc`) | ✅ 실시간 렌더링 중 |
| 6 | **Java (자바)** | `openjdk-jdk-22+36` | Wandbox Cloud Sandbox | ✅ 실시간 실행 중 |
| 7 | **Go (고언어)** | `go-1.23.2` | Wandbox Cloud Sandbox | ✅ 실시간 실행 중 |
| 8 | **Rust (러스트)** | `rust-1.82.0` | Wandbox Cloud Sandbox | ✅ 실시간 실행 중 |
| 9 | **C# (C샵 & 닷넷)** | `mono-6.12.0.199` | Wandbox Cloud Sandbox | ✅ 실시간 실행 중 |
| 10 | **Swift (스위프트)** | `swift-6.0.1` | Wandbox Cloud Sandbox | ✅ 실시간 실행 중 |
| 11 | **SQL (데이터베이스)** | `sqlite-3.46.1` | Wandbox Cloud Sandbox | ✅ 실시간 실행 중 |
| 12 | **Linux (리눅스 CLI)** | `bash` | Wandbox Cloud Sandbox | ✅ 실시간 실행 중 |
| 13 | **Visual Basic (VB & VBA)** | Client VB Evaluator | Client-side VB Runner (`runner.ts`) | ✅ 실시간 실행 중 |

---

## 2. 언어별 커리큘럼 체계 ([`src/lib/curriculum.ts`](file:///d:/Projects/TypingCode_V2/src/lib/curriculum.ts))

각 언어 트랙은 학습자의 성장 단계에 맞춰 **입문(기초) → 중급(응용) → 심화(실무)** 모듈로 설계됩니다. `/languages` 페이지([`src/app/languages/page.tsx`](file:///d:/Projects/TypingCode_V2/src/app/languages/page.tsx))에서는 상단 **1행 언어별 선택 + 2행 학습 방향별 추천(6종)** 버튼으로 전체 커리큘럼을 언어 기준 또는 단계별 추천 순서 기준으로 즉시 전환해 탐색할 수 있으며, 아직 콘텐츠가 준비 중인 모듈은 `isLocked: true` 잠금 처리되어 순차 오픈됩니다.

### 2.1 주요 트랙 구축 현황
1. **Python 트랙 (`python`)**:
   - **파이썬 베이직 (`py-basic`, 14섹션 · 115 Lv — ✅ 전면 구현 및 검증 완료)**:
     - **Part 1 핵심 개념 기초편 (`섹션 1~10`)**: 필수 최소 함수만으로 입출력·변수·조건·반복·리스트·문자열·튜플/`None`/딕셔너리/집합·`def`·`class`·`try-except` 기초 완주.
     - **Part 2 반복 심화 & 부가 함수·기능 확장편 (`섹션 11~14`)**: 2회독 나선형 누적 복습과 함께 부가 메서드, 2차원 리스트, 삼항식·리스트 컴프리헨션, 실용 내장 함수(`abs`, `round`, `map`, `enumerate`, `zip`, `reversed`, `all`, `any`, `sorted`, `isinstance`, `ord`, `chr`), `*args`·`lambda`, `try-except-else-finally`·`raise`, `__str__`·단일 상속·`super()` 마스터.
   - **파이썬 어드밴스 (`py-advanced`, 20 Lv — Tier 2 VS Code IDE 예정)**: 다중 상속·MRO·`@property`·심화 매직 메서드, `**kwargs`·데코레이터(`@`)·제너레이터(`yield`), `with` 컨텍스트 매니저, 딕셔너리/집합 컴프리헨션, 모듈·정규표현식.
   - **파이썬 빅데이터 (`py-bigdata`, 4섹션 · 20 Lv · 200문항 — ✅ Tier 2 VS Code IDE & 0ms NumPy/Pandas 로컬 엔진 구축)**: NumPy 다차원 배열·벡터/행렬 연산, Pandas `Series`/`DataFrame` 인덱싱(`loc`/`iloc`), 다중 조건 필터링, 결측치 정제, `groupby` 집계, `merge`/`concat` 결합 (로드맵: [`docs/py-bigdata/PY_BIGDATA_ROADMAP.md`](file:///d:/Projects/TypingCode_V2/docs/py-bigdata/PY_BIGDATA_ROADMAP.md)).
   - **파이썬 인공지능 (`py-ai`, 3섹션 · 15 Lv · 150문항 — ✅ Tier 2 VS Code IDE & 0ms Tensor/AI 로컬 엔진 구축)**: 특징 벡터·배치 선형결합, Min-Max/Z-Score 스케일링, 원-핫 인코딩, MSE/MAE 손실, 경사 하강법 에포크 학습 루프, 시그모이드·혼동행렬 지표, ReLU·2층 MLP 순전파·Softmax (로드맵: [`docs/py-ai/PY_AI_ROADMAP.md`](file:///d:/Projects/TypingCode_V2/docs/py-ai/PY_AI_ROADMAP.md)).
2. **C Language 트랙 (`c`)**:
   - **C언어 베이직 (`c-basic`, 8섹션 · 40 Lv · 560문항 — ✅ Tier 1 블록+타이핑 교차 학습 & 0ms 로컬 C99 실행기 구축)**: `#include <stdio.h>`, `printf`/`scanf`, 자료형·연산자, 조건·반복문, 1차원 배열·문자열(`<string.h>`), 함수·변수 범위, 포인터·배열 산술, 구조체(`struct`/`typedef`)·동적 메모리(`malloc`/`free`)까지 완주 (로드맵: [`docs/c-basic/C_BASIC_ROADMAP.md`](file:///d:/Projects/TypingCode_V2/docs/c-basic/C_BASIC_ROADMAP.md)).
   - **아두이노 (`c-arduino`, 15 Lv — Tier 3 하드웨어 시뮬레이터 전용 UI 예정)** / **자료구조 (`c-datastruct`, 20 Lv — Tier 2 VS Code IDE 예정)**.
3. **Web & CSS 트랙 (`web` — ✅ 4과정 75 Lv · 1,050문항 전면 구현 및 E2E 검증 완료)**:
   - **HTML5 (`web-html`, 20 Lv)** / **CSS3 (`web-css`, 25 Lv)** / **반응형 웹 (`web-responsive`, 15 Lv)** / **Tailwind CSS (`web-tailwind`, 15 Lv)**: Tier 1 블록+타이핑 교차 학습 + 실시간 `WebPreview` 렌더링.
4. **JavaScript 트랙 (`javascript`)**:
   - **자바스크립트 베이직 (`js-basic`, 25 Lv · 350문항 — ✅ 구현 및 E2E 검증 완료)**: Tier 1 블록+타이핑 교차 학습 + 모의 DOM/로컬 JS 실행기.
   - **중급·심화 (`js-advanced`, `js-ts`, `js-react`, `js-node`, `js-nextjs` — Tier 2 VS Code IDE 예정)**.
5. **Java / SQL / Go / Rust / C++ / C# / Swift / Linux CLI / Visual Basic 트랙**:
   - 기초(`*-basic`)는 Tier 1 블록+타이핑 교차, 중급·심화는 Tier 2 VS Code IDE + 실행 터미널, `linux-*`는 Tier 3 가상 쉘 전용 UI로 순차 오픈 예정.

### 2.2 과정별 실습 UI 티어 기준표 (Practice UI Tier Matrix)

| 티어 | 적용 대상 | 실습 화면 구성 방식 |
| :---: | :--- | :--- |
| **Tier 1 (베이직)** | 모든 언어의 `*-basic`, `web-*` 기초 과정 (`py-basic`, `web-html/css/responsive/tailwind`, `js-basic`, `c-basic` 등) | **블록 + 타이핑 교차 학습 (Dual Studio)**: 전반부 4:4 블록 조립·단일 빈칸 + 후반부 복합 빈칸·오류 수정·한 줄·코드 독해 |
| **Tier 2 (중급·심화)** | 일반 언어 중급·심화 과정 (`py-bigdata`, `py-ai`, `py-advanced`, `c-datastruct`, `js-advanced` 등) | **VS Code 스타일 IDE + 통합 실행 터미널**: 액티비티 바 · 탐색기/변수/API 사이드바 · 에디터 탭 · `TERMINAL / TEST RESULTS / DATA TABLE / PROBLEMS` 통합 패널 |
| **Tier 3 (도메인 특화)** | 하드웨어·시스템 특화 과정 (`c-arduino`, `linux-*`) | **전용 웹 시뮬레이터 UI**: 아두이노 핀/회로/시리얼 시뮬레이터, 리눅스 가상 쉘 터미널 등 맞춤형 웹 인터페이스 |

---

## 3. 실행 엔진 및 커리큘럼 고도화 로드맵 (Roadmap Status)

### 3.1 완료된 마일스톤 (Completed)
- [x] **13개 언어/트랙 런타임 연동**: Wandbox 클라우드 + Web `iframe` + Linux/VB 클라이언트 실행기 통합 완료.
- [x] **0ms 로컬 파이썬 AST 실행기 & 스텝 디버거 (`blockEvaluator.ts`)**: 외부 패키지 추가 없이 오프라인/온라인 즉시 실행, `try-except-else-finally`/`raise`, `class`/상속, 컴프리헨션, `lambda`, `*args`, 라인별 변수 메모리 추적 구현 완료.
- [x] **Python 시각적 블록 스튜디오 전 문법 확장**: Statement, C-shape (`for`, `while`, `def`, `class` 및 내부 `def` 메서드 스냅), E-shape (`if-elif-else`, `try-except-else-finally`), `raise`, `Method` 체이닝 및 `isinstance/ord/chr` 드롭다운 구현 완료.
- [x] **Python Basic 2-Part · 14섹션 · 115레벨 구축 및 검증 게이트 통과**.
- [x] **`/languages` 실시간 학습 진도율 연동**: 하드코딩 진도율을 제거하고 `localStorage` 실 클리어 레벨 카운트 연동 완료.

### 3.2 차기 확장 계획 (Upcoming)
- [x] **Web 4과정 & JS Basic (100레벨 · 1,400문항) Tier 1 블록+타이핑 구축 및 전수 E2E 완료**.
- [x] **C Language Basic (`c-basic`, 8섹션 · 40레벨 · 560문항) Tier 1 블록+타이핑 & 0ms 로컬 C99 실행기 구축**.
- [x] **Tier 2 VS Code IDE + 통합 실행 터미널 스튜디오 & 0ms NumPy/Pandas 로컬 엔진 구축 (`VsCodePracticeStudio.tsx`, `pyDataModules.ts`)**: `py-bigdata`(20 Lv · 200문항) & `py-ai`(15 Lv · 150문항) 전면 구현.
- [ ] **Tier 3 도메인 특화 전용 UI (`c-arduino`, `linux-*`)**: 아두이노 핀/시리얼 시뮬레이터 및 리눅스 가상 쉘 UI 구축.
- [ ] **Python Advanced (`py-advanced`, 20 Lv) V2 커리큘럼 구현**: [`docs/python-basic/python_curriculum.md`](file:///d:/Projects/TypingCode_V2/docs/python-basic/python_curriculum.md) 하단 심화 경계 스펙에 맞춘 심화 OOP·데코레이터·제너레이터·모듈 레벨 구축.
- [ ] **피지컬 AI & 로보틱스 트랙 (`py-physical-ai`, 5섹션 · 25 Lv · 310문항) 구축**: 센서 필터링·PID 제어·기구학/`A*` 경로 계획·ROS 2 `Pub/Sub` 패턴·강화학습/VLA 루프 과정 및 `physical-ai` 학습 방향 추가 (상세 사양: [`docs/physical-ai/PHYSICAL_AI_COURSE_DESIGN.md`](file:///d:/Projects/TypingCode_V2/docs/physical-ai/PHYSICAL_AI_COURSE_DESIGN.md)).
