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

## 4. Verification Gates
- [x] `npx tsc --noEmit` & `npm run build` pass with 0 errors
- [ ] Live Chrome E2E verification across `/languages` and all 5 courses (BLOCKED: `chrome_devtools` MCP `list_pages` timed out after 60s awaiting Chrome remote-debugging Allow dialog at `chrome://inspect/#remote-debugging`; UI verification deferred to manual browser check)
- [x] Final Claude Release Gatekeeper sign-off (`FINAL_APPROVED`) and local git commit
