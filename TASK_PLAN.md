# TASK_PLAN: Web (HTML / CSS / Responsive / Tailwind) & JS Basic Hybrid Courses

All 5 foundation tracks strictly follow `docs/CONTENT_AUTHORING.md` (15-Step Regular 4:4 Block+Typing Hybrid / 10-Step Section Finale), `docs/LANGUAGE_ROADMAP.md`, `docs/visualizer-system.md`, and `AGENTS.md` §5 Rules 1–10 (including **Rule 10: 100% English ASCII code only**).

## 1. SSOT Rules & Curriculum Alignment
- [x] Add Rule 10 (English-Only Code Rule) to `AGENTS.md` and `GEMINI.md`
- [x] Restore `docs/CONTENT_AUTHORING.md` to official 15-Step / 10-Step Block+Typing Hybrid standard across all foundation courses, extend `unlockedBlocks` key registry for Web/JS, and add English-only code rule

## 2. Unified Block + Typing Hybrid Engine (Web & JS)
- [x] Extend `src/lib/blockGeometry.ts` & `src/components/practice/CanvasBlockItem.tsx` with HTML/Tailwind, CSS/Responsive, and JS blocks (`html_doctype`, `html_comment`, `html_tag`, `html_container`, `css_comment`, `css_rule`, `css_decl`, `js_comment`, `js_log`, `js_var`, `js_assign`, `js_if`, `js_for`, `js_while`, `js_func`, `js_return`, `js_stmt`)
- [x] Create `src/lib/webBlockCodec.ts` (`parseHtmlToBlocks`/`serializeHtmlBlocks`, `parseCssToBlocks`/`serializeCssBlocks`, `parseJsToBlocks`/`serializeJsBlocks`, preset toolbox extraction) with 100% round-trip grading guarantee
- [x] Create `src/lib/tailwindCompiler.ts` (zero-dependency local Tailwind CSS utility compiler with `sm:/md:/lg:`, `hover:/focus:/active:`, `dark:`, spacing/flex/grid/color/typo/shadow/transition)
- [x] Extend `src/lib/htmlEvaluator.ts` with CSS syntax validator, CSS canonical normalizer/grader, and `buildCssPreviewSrcDoc` + Tailwind support in `buildHtmlPreviewSrcDoc` (strict `sandbox=""` + CSP + `<base target="_blank">` + SVG media placeholder)
- [x] Create `src/lib/jsEvaluator.ts` (0ms loop-guarded JS sandbox + mock DOM runtime supporting `console.log`, `querySelector`, `classList`, `style`, `createElement`, `addEventListener`)
- [x] Extend `src/components/WebPreview.tsx` (`cssCode`, `enableTailwind`, `showViewportToggle` Mobile/Tablet/Desktop) & `src/components/practice/TypingStage.tsx` (`tokenizeCssLines`, `tokenizeJsLines`)
- [x] Wire 3-column Block+Typing hybrid studio, live preview sync, track aliases, `curriculumSections.ts`, `curriculum.ts`, `contentDb.ts` (cache `v24`), `progressSync.ts`, `SectionFeedbackModal.tsx`, `practiceData.ts`

## 3. Course Data + Validation + Supabase Sync + Claude `CODE_APPROVED`
- [x] `web-html` (4 Sections · 20 Lv · 280 Q, 100% ASCII code, 15/10 steps) -> Validate -> Sync -> Claude `CODE_APPROVED`
- [x] `web-css` (5 Sections · 25 Lv · 350 Q, 100% ASCII code, 15/10 steps) -> Validate -> Sync -> Claude `CODE_APPROVED`
- [x] `web-responsive` (3 Sections · 15 Lv · 210 Q, 100% ASCII code, 15/10 steps) -> Validate -> Sync -> Claude `CODE_APPROVED`
- [x] `web-tailwind` (3 Sections · 15 Lv · 210 Q, 100% ASCII code, 15/10 steps) -> Validate -> Sync -> Claude `CODE_APPROVED`
- [x] `js-basic` (5 Sections · 25 Lv · 350 Q, 100% ASCII code, 15/10 steps) -> Validate -> Sync -> Claude `CODE_APPROVED`

## 4. Verification Gates & `/audit-team` Closeout
- [x] Deep pedagogical & technical audit across all 11 slices (100/100 rounds) + evaluator/UI bugfixes (`TypingStage.tsx` CSS/JS tokenizer loop guards, `page.tsx` `assignOp` block prefill & JS terminal label, `htmlEvaluator.ts` media/CSP sanitization, `icon.svg`) -> All 11 curriculum slices **`AUDIT_PASSED`**
- [x] Negative-path grading validation (`verify_negative_paths.mjs`: `fix_bug` 220/220, `fill_blank`/`one_line` 660/660, `standard` 320/320 rejected, 0 false passes) & Supabase sync across all 1,400 questions
- [x] `npx tsc --noEmit` & `npm run build` pass with 0 errors
- [x] Live Playwright Chromium E2E verification across `/languages` and all 5 courses (`100/100 levels · 1,400/1,400 questions · 0 console/page errors · 0 failures`) + `browser` subagent visual spot-check
- [x] Final Claude Release Gatekeeper sign-off (`FINAL_APPROVED`) and local git commit

---

# TASK_PLAN: 3-Tier Practice UI Docs & C Language Basic (`c-basic`, 40 Lv / 560 Q)

## 1. Living Docs & C Basic Roadmap (`ROADMAP_APPROVED`)
- [x] Document 3-Tier Practice UI Standard (Tier 1 Basic Dual Studio / Tier 2 Intermediate-Advanced VS Code IDE + Terminal / Tier 3 Arduino & Linux Custom Web UI) in `docs/SYSTEM_DESIGN.md`, `docs/CONTENT_AUTHORING.md`, `docs/LANGUAGE_ROADMAP.md`, `docs/PROJECT_CONTEXT.md`
- [x] Design & approve `docs/c-basic/C_BASIC_ROADMAP.md` (8 Sections · 40 Levels · 560 Questions) via GPT + Claude review (`ROADMAP_APPROVED`)

## 2. Track B — 0ms Local C99 Engine, Block Codec & Practice Studio Wiring
- [x] Enforce `-std=c99 -pedantic-errors` for C in `src/app/api/execute/route.ts` & `src/lib/runner.ts`
- [x] Build 0ms local C99 AST interpreter & virtual memory model (`src/lib/cEvaluator.ts`) + C block parser/serializer (`src/lib/cBlockCodec.ts`)
- [x] Extend `src/lib/blockGeometry.ts`, `src/components/practice/CanvasBlockItem.tsx`, `src/components/practice/TypingStage.tsx` (`tokenizeCLines`), `src/lib/curriculum.ts`, `src/lib/curriculumSections.ts`, `src/lib/practiceData.ts`, `src/lib/contentDb.ts`, `src/lib/progressSync.ts`, `src/components/SectionFeedbackModal.tsx`, and `src/app/practice/[language]/[level]/page.tsx`

## 3. Track A — C Basic Curriculum (`c_basic`, 8 Sections · 40 Lv · 560 Q)
- [x] Wave 1 (`section1.ts` .. `section4.ts`, Lv 1–20)
- [x] Wave 2 (`section5.ts` .. `section8.ts`, Lv 21–40) + `index.ts`

## 4. Verification Gates, Audit & 560/560 E2E
- [x] Run `npx tsc --noEmit`, `validate_and_sync_c_basic.mjs`, `audit_c_forward_refs.mjs`, `verify_c_negative_paths.mjs` (`560/560`)
- [x] Run Claude deep audit on 4 curriculum slices + technical slice -> fix & re-audit to `AUDIT_PASSED`
- [x] Production build (`npm run build`), Playwright Chromium E2E (`40/40 levels · 560/560 questions · 0 Console/Page/Failure errors`), local commit & Final Gatekeeper (`FINAL_APPROVED`)

---

# TASK_PLAN: Tier 2 VS Code IDE Studio + Python Big Data (`py-bigdata`, 20 Lv / 200 Q) & Python AI (`py-ai`, 15 Lv / 150 Q)

## 1. Living Docs & Approved Roadmaps
- [x] Write `docs/py-bigdata/PY_BIGDATA_ROADMAP.md` (4 Sections · 20 Lv · 200 Q) and `docs/py-ai/PY_AI_ROADMAP.md` (3 Sections · 15 Lv · 150 Q) -> Claude `ROADMAP_APPROVED`
- [x] Update `docs/CONTENT_AUTHORING.md`, `docs/SYSTEM_DESIGN.md`, `docs/LANGUAGE_ROADMAP.md`, `docs/PROJECT_CONTEXT.md`

## 2. Track B — 0ms Local NumPy/Pandas/AI Runtime, Tier 2 VS Code IDE & App Wiring
- [x] Create `src/lib/pyDataModules.ts` (`NdArray`, `PdSeries`, `PdDataFrame`, `PdGroupBy`, `loc`/`iloc`, NumPy/Pandas vector & matrix & groupby/merge ops, inspector serializer)
- [x] Wire `pyDataModules.ts`, multi-line statement join, `@` matmul, `math` extensions, kwargs, and `maxSteps = 2500` into `src/lib/blockEvaluator.ts` (preserving `python-basic` 100%)
- [x] Extend `src/components/practice/TypingStage.tsx` (`ideMode`) & create `src/components/practice/VsCodePracticeStudio.tsx`
- [x] Wire `isTier2IdeTrack`, `py-bigdata`, `py-ai` across `practice/[language]/[level]/page.tsx`, `curriculum.ts`, `curriculumSections.ts`, `contentDb.ts`, `practiceData.ts`, `progressSync.ts`, `SectionFeedbackModal.tsx`

## 3. Track A — Curricula (`py-bigdata` 200 Q & `py-ai` 150 Q)
- [x] Wave 1: `src/data/curriculum/py_bigdata/section1.ts`..`section4.ts` + `index.ts` (20 Lv / 200 Q)
- [x] Wave 2: `src/data/curriculum/py_ai/section1.ts`..`section3.ts` + `index.ts` (15 Lv / 150 Q)

## 4. Verification Gates, Audit & 350/350 E2E
- [x] Run `npx tsc --noEmit`, `validate_and_sync_py_tier2.ts --sync`, `verify_py_tier2_negative_paths.ts` (`350/350`, `False passes: 0`)
- [x] Run `audit_py_tier2_rules.ts` (`0` findings) + Antigravity read-only Technical & Curriculum reviews -> all bugs & audit findings fixed and re-verified (note: external `claude -p` hit `402 MonoRouter` quota limit after Step 1 `ROADMAP_APPROVED`)
- [x] Production build (`npm run build` 28/28 routes prior to 1-line `page.tsx` fix, re-checked via `npx tsc --noEmit`), Playwright Chromium E2E (`35/35 levels · 350/350 questions · 0 Console/Page/Failure errors`), local commit & Internal Final Verification Complete

---

# TASK_PLAN: Dedicated Web Frontend Studio (`WebPracticeStudio`) & Course Modernization

## 1. Architecture & File Ownership
- **Track A (GPT `codex exec`) — Curriculum Block-to-Typing Conversion (Owned ONLY)**:
  - `src/data/curriculum/web_css/section1.ts` .. `section5.ts` (25 Lv, 80 `block` Q -> `typing/standard`, `unlockedBlocks: []`)
  - `src/data/curriculum/web_tailwind/section1.ts` .. `section3.ts` (15 Lv, 48 `block` Q -> `typing/standard`, `unlockedBlocks: []`)
  - `src/data/curriculum/web_responsive/section1.ts` .. `section3.ts` (15 Lv, 48 `block` Q -> `typing/standard`, `unlockedBlocks: []`)
- **Track B (Claude + Gemini) — Dedicated Web Studio, Virtual-Scaled Preview & Docs (Owned ONLY)**:
  - `src/components/WebPreview.tsx`: Add controlled `viewport`, `onViewportChange`, `virtualScale` (`ResizeObserver` + `transform: scale(...)` at 375/768/1024+px), forward-compatible `jsCode` / `allowScripts`.
  - `src/components/practice/HtmlReferencePanel.tsx` (NEW): Shared collapsible `index.html 🔒 읽기 전용` syntax-highlighted panel with target element line highlight (`css` & `dom` modes).
  - `src/components/practice/WebPracticeStudio.tsx` (NEW): `StudioConfig`-driven Web Studio (44px Header + Fixed 72px Full-Width Mission Bar + 52% Left Preview / 48% Right Typing, `[내 화면 | 목표 화면]` + `[위/아래 함께 보기]` toggle + synced `375|768|1024+`, 150ms debounced preview, Quiz panel).
  - `src/app/practice/[language]/[level]/page.tsx`: Route `isWebStudioTrack` (`web-css`, `web-tailwind`, `web-responsive`) to `WebPracticeStudio`; add `HtmlReferencePanel` (`mode="dom"`) for `js-basic` Lv 21–25; fix `handleUserCodeChange` & `handleResetTier2Step`.
  - `src/lib/contentDb.ts`: Bump `STORAGE_ROUND_PREFIX` to `'tc_curriculum_round_cache_v25_'`.
  - `docs/SYSTEM_DESIGN.md`, `docs/CONTENT_AUTHORING.md`, `docs/PROJECT_CONTEXT.md`: Document Tier 2-A (VS Code IDE) & Tier 2-B (`WebPracticeStudio`).

## 2. Verification Gates
- [x] Programmatic validation + `--sync` to Supabase (`0` block questions, `0` block wording leftovers, `0` ASCII violations, `100%` evaluator pass & negative-path rejection)
- [x] Claude Code + Pedagogy Audit -> `CODE_APPROVED`
- [x] `npx tsc --noEmit`, `npm run build`, Playwright E2E (`web-css` 25 Lv, `web-tailwind` 15 Lv, `web-responsive` 15 Lv, `js-basic` Lv 21–25 = 100% pass, 0 console/page errors) & Browser visual QA at `1280x720`
- [x] Final Release Gate -> `FINAL_APPROVED`

---

# TASK_PLAN: Tier 2-A VS Code Practice Studio Redesign (`VsCodePracticeStudio`) & 0ms Virtual Filesystem (`workspaceFiles`)

## 1. Architecture & File Ownership
- **Schema & Shared VFS Utils**:
  - `src/lib/practiceTypes.ts`: Add `WorkspaceFile { path: string; content: string }` and optional `workspaceFiles` on `PracticeRound` and `PracticeQuestion`.
  - `src/lib/workspaceFiles.ts` (NEW): Path normalization (`./data/x.csv` -> `data/x.csv`, reject absolute paths), kind detection (`stdin | csv | json | python | text`), round+question+`input.txt` resolution, shared RFC-lite CSV parser (`parseCsvRows`) reused by both `pd.read_csv` and UI preview.
- **0ms Virtual Filesystem (VFS) & Data Sync**:
  - `src/lib/pyDataModules.ts`: Add `EvalHelpers.readVfsFile` and `pd.read_csv(path)` creating typed `PdDataFrame` rows.
  - `src/lib/blockEvaluator.ts`: Add `EvaluatorOptions.vfs`, `open()` (read-only modes, `PermissionError` on write, `FileNotFoundError` exact format), file handle methods (`.read`, `.readline`, `.readlines`, `.close`, iterable lines), `with ... as ...:` block support, and `import json` (`json.load`, `json.loads`, `json.dumps`).
  - `src/lib/contentDb.ts`: Bump `STORAGE_ROUND_PREFIX` to `v26` and merge `workspaceFiles` cleanly with local course definitions.
  - `src/app/practice/[language]/[level]/page.tsx`: Inject `vfs: buildQuestionVfs(...)` into local Python evaluations and auto-feed `testCases[0].input` in Tier 2-A runs.
- **Redesigned VS Code Practice Studio (Option 1-B + Option 2-B + `IDE_STUDIO_PRESETS`)**:
  - `src/components/practice/WorkspaceFilePeek.tsx` (NEW): Non-unmounting right-side read-only peek panel with CSV `Table | Raw` toggle (`<= 200` rows, 1x `useMemo` parse), syntax highlighting, `Esc` / back-to-code focus return.
  - `src/components/practice/VsCodePracticeStudio.tsx`: Rebuilt 1280×720-first IDE (`IDE_STUDIO_PRESETS` multi-language config, 42px header with step-jump dropdown & no duplicate top Run, 44px Activity Bar + 215px Explorer showing real files + `input.txt`, pinned Mission Bar at top of editor column above tabs with concept chip & `description_ko` popover, non-unmounting `TypingStage`, terminal input redirection display & non-intrusive `PROBLEMS` badge).
- **Pilot CSV Curricula & Docs**:
  - `src/data/curriculum/py_bigdata/section3.ts`: Apply `workspaceFiles` (`data/scores.csv`, `data/staff.csv`) + `pd.read_csv(...)` to 3 representative questions (Lv.12 Q2, Lv.14 Q1, Lv.14 Q2) & sync to Supabase.
  - `docs/SYSTEM_DESIGN.md`, `docs/CONTENT_AUTHORING.md`, `docs/PROJECT_CONTEXT.md`: Document redesigned `VsCodePracticeStudio`, `IDE_STUDIO_PRESETS`, and `workspaceFiles` authoring rules.

## 2. Verification Gates
- [x] VFS unit tests (`open`, `with`, `pd.read_csv`, `json.load`, `FileNotFoundError`, `PermissionError`, `./` normalization) + 350 `py-bigdata`/`py-ai` evaluator check (`100%` pass) + Supabase sync
- [x] `npx tsc --noEmit` & Claude Code + Pedagogy Audit -> `CODE_APPROVED`
- [x] Playwright E2E (`py-bigdata` 20 Lv + `py-ai` 15 Lv = 35 Lv / 350 Q + Studio interactive checks at `1280x720`, 0 console/page errors) & visual screenshot inspection
- [x] `npm run build` -> clean `.next` reset + fresh `npm run dev` verification (`200 OK` on `/`, `/languages`, `/practice/py-bigdata/12`, `/_next/static/...`)
- [x] Final Release Gate -> `FINAL_APPROVED` & clean local commit (no `git push`)
