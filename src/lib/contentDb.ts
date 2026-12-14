import { createClient } from '@/lib/supabase/client';
import { PROBLEMS_BANK, type JudgeProblem, type ProblemTestCase } from '@/data/problemsBank';
import { getPracticeRound } from '@/lib/practiceData';
import type { PracticeQuestion, PracticeRound, TestCase, ChallengeKind } from '@/lib/practiceTypes';
import type { SupabaseClient } from '@supabase/supabase-js';

import type { SupportedLanguage } from './types';

let cachedCodingProblems: JudgeProblem[] | null = null;
const cachedCurriculumRounds = new Map<string, PracticeRound>();
const inflightCurriculumRequests = new Map<string, Promise<PracticeRound>>();

const STORAGE_PROBLEMS_KEY = 'tc_coding_problems_cache_v2';
const STORAGE_ROUND_PREFIX = 'tc_curriculum_round_cache_v31_';

async function loadLocalCourseRoundFallback(
  trackId: string,
  levelNumber: number
): Promise<PracticeRound | null> {
  try {
    if (trackId === 'web-html') {
      const mod = await import('@/data/curriculum/web_html');
      return mod.getWebHtmlRound(levelNumber);
    }
    if (trackId === 'web-css') {
      const mod = await import('@/data/curriculum/web_css');
      return mod.getWebCssRound(levelNumber);
    }
    if (trackId === 'web-responsive') {
      const mod = await import('@/data/curriculum/web_responsive');
      return mod.getWebResponsiveRound(levelNumber);
    }
    if (trackId === 'web-tailwind') {
      const mod = await import('@/data/curriculum/web_tailwind');
      return mod.getWebTailwindRound(levelNumber);
    }
    if (trackId === 'web-interactive') {
      const mod = await import('@/data/curriculum/web_interactive');
      return mod.getWebInteractiveRound(levelNumber);
    }
    if (trackId === 'js-basic') {
      const mod = await import('@/data/curriculum/js_basic');
      return mod.getJsBasicRound(levelNumber);
    }
    if (trackId === 'c-basic') {
      const mod = await import('@/data/curriculum/c_basic');
      return mod.getCBasicRound(levelNumber);
    }
    if (trackId === 'py-bigdata') {
      const mod = await import('@/data/curriculum/py_bigdata');
      return mod.getPyBigdataRound(levelNumber);
    }
    if (trackId === 'py-ai') {
      const mod = await import('@/data/curriculum/py_ai');
      return mod.getPyAiRound(levelNumber);
    }
    if (trackId === 'py-deeplearning') {
      const mod = await import('@/data/curriculum/py_deeplearning');
      return mod.getPyDeeplearningRound(levelNumber);
    }
  } catch {
    return null;
  }
  return null;
}

export interface CurriculumTrackMeta {
  trackId: string;
  language: SupportedLanguage;
  maxLevel: number;
}

export function resolveCurriculumTrack(rawLang: string): CurriculumTrackMeta | null {
  const clean = (rawLang || '').trim().toLowerCase();
  if (clean === 'py-bigdata' || clean === 'py_bigdata' || clean === 'python-bigdata' || clean === 'python_bigdata') {
    return { trackId: 'py-bigdata', language: 'python', maxLevel: 23 };
  }
  if (clean === 'py-ai' || clean === 'py_ai' || clean === 'python-ai' || clean === 'python_ai') {
    return { trackId: 'py-ai', language: 'python', maxLevel: 17 };
  }
  if (
    clean === 'py-deeplearning' ||
    clean === 'py_deeplearning' ||
    clean === 'python-deeplearning' ||
    clean === 'python_deeplearning' ||
    clean === 'deeplearning'
  ) {
    return { trackId: 'py-deeplearning', language: 'python', maxLevel: 18 };
  }
  if (clean.startsWith('python') || clean === 'py-basic' || clean === 'py_basic') {
    return { trackId: 'python-basic', language: 'python', maxLevel: 115 };
  }
  if (clean === 'web-html' || clean === 'web_html' || clean === 'html' || clean === 'web') {
    return { trackId: 'web-html', language: 'web', maxLevel: 20 };
  }
  if (clean === 'web-css' || clean === 'web_css' || clean === 'css') {
    return { trackId: 'web-css', language: 'web', maxLevel: 25 };
  }
  if (clean === 'web-responsive' || clean === 'web_responsive' || clean === 'responsive') {
    return { trackId: 'web-responsive', language: 'web', maxLevel: 15 };
  }
  if (clean === 'web-tailwind' || clean === 'web_tailwind' || clean === 'tailwind') {
    return { trackId: 'web-tailwind', language: 'web', maxLevel: 15 };
  }
  if (clean === 'web-interactive' || clean === 'web_interactive' || clean === 'interactive') {
    return { trackId: 'web-interactive', language: 'javascript', maxLevel: 19 };
  }
  if (clean === 'js-basic' || clean === 'js_basic' || clean === 'js' || clean === 'javascript') {
    return { trackId: 'js-basic', language: 'javascript', maxLevel: 41 };
  }
  if (clean === 'c' || clean === 'c-basic' || clean === 'c_basic') {
    return { trackId: 'c-basic', language: 'c', maxLevel: 47 };
  }
  return null;
}

export function clearContentDbCache(): void {
  cachedCodingProblems = null;
  cachedCurriculumRounds.clear();
  inflightCurriculumRequests.clear();
  if (typeof window !== 'undefined') {
    try {
      localStorage.removeItem('tc_coding_problems_cache_v1');
      localStorage.removeItem(STORAGE_PROBLEMS_KEY);
      for (let lv = 1; lv <= 115; lv++) {
        localStorage.removeItem(`tc_curriculum_round_cache_v1_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v2_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v3_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v4_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v5_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v6_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v7_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v8_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v9_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v10_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v11_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v12_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v13_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v14_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v15_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v16_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v17_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v18_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v19_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v20_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v21_python-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v22_python-basic:${lv}`);
        localStorage.removeItem(`${STORAGE_ROUND_PREFIX}python-basic:${lv}`);
      }
      for (let lv = 1; lv <= 47; lv++) {
        localStorage.removeItem(`tc_curriculum_round_cache_v27_c-basic:${lv}`);
        localStorage.removeItem(`tc_curriculum_round_cache_v28_c-basic:${lv}`);
        localStorage.removeItem(`${STORAGE_ROUND_PREFIX}c-basic:${lv}`);
      }
      for (let lv = 1; lv <= 41; lv++) {
        localStorage.removeItem(`tc_curriculum_round_cache_v23_web-html:${lv}`);
        for (const pfx of [
          'tc_curriculum_round_cache_v24_',
          'tc_curriculum_round_cache_v25_',
          'tc_curriculum_round_cache_v26_',
          'tc_curriculum_round_cache_v27_',
          'tc_curriculum_round_cache_v28_',
          'tc_curriculum_round_cache_v29_',
          STORAGE_ROUND_PREFIX,
        ]) {
          localStorage.removeItem(`${pfx}web-html:${lv}`);
          localStorage.removeItem(`${pfx}web-css:${lv}`);
          localStorage.removeItem(`${pfx}web-responsive:${lv}`);
          localStorage.removeItem(`${pfx}web-tailwind:${lv}`);
          localStorage.removeItem(`${pfx}web-interactive:${lv}`);
          localStorage.removeItem(`${pfx}js-basic:${lv}`);
          localStorage.removeItem(`${pfx}py-bigdata:${lv}`);
          localStorage.removeItem(`${pfx}py-ai:${lv}`);
          localStorage.removeItem(`${pfx}py-deeplearning:${lv}`);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }
}

export function getCachedCodingProblemsSync(): JudgeProblem[] {
  if (cachedCodingProblems && cachedCodingProblems.length > 0) {
    return cachedCodingProblems;
  }
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(STORAGE_PROBLEMS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as JudgeProblem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Return stale cache for instant paint WITHOUT marking in-memory session cache as fresh
          return parsed;
        }
      }
    } catch {
      // Ignore
    }
  }
  return PROBLEMS_BANK;
}

export function getCachedCurriculumRoundSync(
  rawLang: string,
  levelNumber: number
): PracticeRound | null {
  const meta = resolveCurriculumTrack(rawLang);
  if (!meta) return null;

  const cacheKey = `${meta.trackId}:${levelNumber}`;
  if (cachedCurriculumRounds.has(cacheKey)) {
    return cachedCurriculumRounds.get(cacheKey)!;
  }
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(`${STORAGE_ROUND_PREFIX}${cacheKey}`);
      if (raw) {
        const parsed = JSON.parse(raw) as PracticeRound;
        if (parsed && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
          // Return stale cache for instant paint WITHOUT skipping background Supabase revalidation
          return parsed;
        }
      }
    } catch {
      // Ignore
    }
  }
  return null;
}

export function prefetchCurriculumRound(rawLang: string, levelNumber: number): void {
  const meta = resolveCurriculumTrack(rawLang);
  if (!meta || levelNumber < 1 || levelNumber > meta.maxLevel) return;
  const cacheKey = `${meta.trackId}:${levelNumber}`;
  if (cachedCurriculumRounds.has(cacheKey) || inflightCurriculumRequests.has(cacheKey)) {
    return;
  }
  void fetchCurriculumRoundFromDb(rawLang, levelNumber);
}

export interface CodingProblemRow {
  id: number;
  mbpp_task_id: number | null;
  title: string;
  title_en: string | null;
  difficulty: '입문' | '중급' | '심화';
  diff_color: string;
  category: string;
  description: string;
  description_en: string | null;
  input_desc: string;
  input_desc_en: string | null;
  output_desc: string;
  output_desc_en: string | null;
  solution_code: string;
  test_cases: ProblemTestCase[];
  is_active: boolean;
  updated_at?: string;
}

export interface CurriculumRoundRow {
  id: string;
  language: string;
  track_id: string;
  module_id: string;
  round_number: number;
  title_ko: string;
  title_en: string;
  description_ko: string | null;
  description_en: string | null;
  total_questions: number;
  unlocked_blocks: string[];
  updated_at?: string;
}

export interface CurriculumQuestionRow {
  id: string;
  track_id: string;
  round_number: number;
  step: number;
  question_id: number;
  type: 'block' | 'typing' | 'quiz';
  kind: ChallengeKind;
  prompt_ko: string;
  prompt_en: string | null;
  hint_ko: string;
  hint_en: string | null;
  template_code: string | null;
  target_code: string;
  starter_code: string | null;
  choices: string[] | null;
  correct_choice_index: number | null;
  expected_output: string | null;
  test_cases: TestCase[];
  updated_at?: string;
}

export function mapRowToJudgeProblem(row: CodingProblemRow): JudgeProblem {
  return {
    id: Number(row.id),
    mbppTaskId: row.mbpp_task_id ?? undefined,
    title: row.title,
    title_en: row.title_en ?? row.title,
    difficulty: row.difficulty,
    diffColor: row.diff_color || '#10b981',
    category: row.category,
    description: row.description,
    description_en: row.description_en ?? row.description,
    inputDesc: row.input_desc,
    inputDesc_en: row.input_desc_en ?? row.input_desc,
    outputDesc: row.output_desc,
    outputDesc_en: row.output_desc_en ?? row.output_desc,
    solutionCode: row.solution_code,
    testCases: Array.isArray(row.test_cases) ? row.test_cases : [],
  };
}

export function mapJudgeProblemToRow(p: JudgeProblem): CodingProblemRow {
  return {
    id: p.id,
    mbpp_task_id: p.mbppTaskId ?? null,
    title: p.title,
    title_en: p.title_en ?? null,
    difficulty: p.difficulty,
    diff_color: p.diffColor,
    category: p.category,
    description: p.description,
    description_en: p.description_en ?? null,
    input_desc: p.inputDesc,
    input_desc_en: p.inputDesc_en ?? null,
    output_desc: p.outputDesc,
    output_desc_en: p.outputDesc_en ?? null,
    solution_code: p.solutionCode,
    test_cases: p.testCases,
    is_active: true,
    updated_at: new Date().toISOString(),
  };
}

export function buildAllCurriculumRows(): {
  roundRows: CurriculumRoundRow[];
  questionRows: CurriculumQuestionRow[];
} {
  const roundRows: CurriculumRoundRow[] = [];
  const questionRows: CurriculumQuestionRow[] = [];

  for (let lv = 1; lv <= 115; lv++) {
    const r = getPracticeRound('python', lv);
    const trackId = r.trackId || 'python-basic';
    roundRows.push({
      id: r.id || `python-basic-lv${lv}`,
      language: r.language || 'python',
      track_id: trackId,
      module_id: r.moduleId || `py-b${lv}`,
      round_number: lv,
      title_ko: r.title_ko,
      title_en: r.title_en,
      description_ko: r.description_ko ?? null,
      description_en: r.description_en ?? null,
      total_questions: r.questions.length,
      unlocked_blocks: r.unlockedBlocks ?? [],
      updated_at: new Date().toISOString(),
    });

    for (const q of r.questions) {
      questionRows.push({
        id: `${trackId}-lv${lv}-step${q.step}`,
        track_id: trackId,
        round_number: lv,
        step: q.step,
        question_id: q.id,
        type: q.type || 'typing',
        kind: q.kind || 'standard',
        prompt_ko: q.prompt_ko,
        prompt_en: q.prompt_en ?? null,
        hint_ko: q.hint_ko || '',
        hint_en: q.hint_en ?? null,
        template_code: q.templateCode ?? null,
        target_code: q.targetCode || '',
        starter_code: q.starterCode ?? null,
        choices: q.choices ?? null,
        correct_choice_index:
          typeof q.correctChoiceIndex === 'number' ? q.correctChoiceIndex : null,
        expected_output: q.expectedOutput ?? null,
        test_cases: Array.isArray(q.testCases) ? q.testCases : [],
        updated_at: new Date().toISOString(),
      });
    }
  }

  return { roundRows, questionRows };
}

export async function fetchCodingProblemsFromDb(forceRefresh = false): Promise<JudgeProblem[]> {
  if (!forceRefresh && cachedCodingProblems && cachedCodingProblems.length > 0) {
    return cachedCodingProblems;
  }

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('coding_problems')
      .select('*')
      .eq('is_active', true)
      .order('id', { ascending: true });

    if (error || !Array.isArray(data) || data.length === 0) {
      return PROBLEMS_BANK;
    }

    const mapped = (data as CodingProblemRow[]).map(mapRowToJudgeProblem);
    cachedCodingProblems = mapped;
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('tc_coding_problems_cache_v1');
        localStorage.setItem(STORAGE_PROBLEMS_KEY, JSON.stringify(mapped));
      } catch {
        // Ignore quota errors
      }
    }
    return mapped;
  } catch {
    return PROBLEMS_BANK;
  }
}

export async function fetchCurriculumRoundFromDb(
  rawLang: string,
  levelNumber: number,
  forceRefresh = false
): Promise<PracticeRound> {
  const localRound = getPracticeRound(rawLang, levelNumber);
  const meta = resolveCurriculumTrack(rawLang);
  if (!meta) {
    return localRound;
  }

  const cacheKey = `${meta.trackId}:${levelNumber}`;
  if (!forceRefresh && cachedCurriculumRounds.has(cacheKey)) {
    return cachedCurriculumRounds.get(cacheKey)!;
  }
  if (!forceRefresh && inflightCurriculumRequests.has(cacheKey)) {
    return inflightCurriculumRequests.get(cacheKey)!;
  }

  const requestPromise = (async (): Promise<PracticeRound> => {
    try {
      const supabase = createClient();
      const [roundRes, questionsRes, localFallbackRound] = await Promise.all([
        supabase
          .from('curriculum_rounds')
          .select('*')
          .eq('track_id', meta.trackId)
          .eq('round_number', levelNumber)
          .maybeSingle(),
        supabase
          .from('curriculum_questions')
          .select('*')
          .eq('track_id', meta.trackId)
          .eq('round_number', levelNumber)
          .order('step', { ascending: true }),
        loadLocalCourseRoundFallback(meta.trackId, levelNumber),
      ]);

      if (
        roundRes.error ||
        questionsRes.error ||
        !roundRes.data ||
        !Array.isArray(questionsRes.data) ||
        questionsRes.data.length === 0
      ) {
        return (
          getCachedCurriculumRoundSync(rawLang, levelNumber) ||
          localFallbackRound ||
          localRound
        );
      }

      const rRow = roundRes.data as CurriculumRoundRow & { workspace_files?: any };
      const qRows = questionsRes.data as Array<CurriculumQuestionRow & { workspace_files?: any }>;
      const resolvedFallback = localFallbackRound || localRound;
      const localQByStep = new Map(
        (resolvedFallback?.questions || []).map((lq) => [lq.step, lq])
      );

      const questions: PracticeQuestion[] = qRows.map((qr) => {
        const localQ = localQByStep.get(qr.step);
        return {
          id: qr.question_id,
          step: qr.step,
          type: qr.type,
          kind: qr.kind,
          prompt_ko: qr.prompt_ko,
          prompt_en: qr.prompt_en ?? undefined,
          hint_ko: qr.hint_ko,
          hint_en: qr.hint_en ?? undefined,
          templateCode: qr.template_code ?? undefined,
          targetCode: qr.target_code,
          starterCode: qr.starter_code ?? undefined,
          choices: Array.isArray(qr.choices) ? qr.choices : undefined,
          correctChoiceIndex:
            typeof qr.correct_choice_index === 'number' ? qr.correct_choice_index : undefined,
          expectedOutput: qr.expected_output ?? undefined,
          testCases: Array.isArray(qr.test_cases) ? qr.test_cases : [],
          workspaceFiles: Array.isArray(qr.workspace_files)
            ? qr.workspace_files
            : localQ?.workspaceFiles,
        };
      });

      const mergedRound: PracticeRound = {
        id: rRow.id,
        language: (rRow.language as SupportedLanguage) || meta.language,
        trackId: rRow.track_id,
        moduleId: rRow.module_id,
        roundNumber: rRow.round_number,
        title_ko: rRow.title_ko,
        title_en: rRow.title_en,
        description_ko: rRow.description_ko ?? resolvedFallback.description_ko,
        description_en: rRow.description_en ?? resolvedFallback.description_en,
        totalQuestions: questions.length,
        unlockedBlocks: Array.isArray(rRow.unlocked_blocks)
          ? rRow.unlocked_blocks
          : resolvedFallback.unlockedBlocks,
        workspaceFiles: Array.isArray(rRow.workspace_files)
          ? rRow.workspace_files
          : resolvedFallback.workspaceFiles,
        questions,
      };

      cachedCurriculumRounds.set(cacheKey, mergedRound);
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(
            `${STORAGE_ROUND_PREFIX}${cacheKey}`,
            JSON.stringify(mergedRound)
          );
        } catch {
          // Ignore quota errors
        }
      }
      return mergedRound;
    } catch {
      return (
        getCachedCurriculumRoundSync(rawLang, levelNumber) ||
        (await loadLocalCourseRoundFallback(meta.trackId, levelNumber)) ||
        localRound
      );
    } finally {
      inflightCurriculumRequests.delete(cacheKey);
    }
  })();

  inflightCurriculumRequests.set(cacheKey, requestPromise);
  return requestPromise;
}

export async function syncAllContentToSupabase(
  supabase: SupabaseClient,
  onProgress?: (msg: string) => void
): Promise<{
  problemsCount: number;
  roundsCount: number;
  questionsCount: number;
}> {
  const problemRows = PROBLEMS_BANK.map(mapJudgeProblemToRow);
  const { roundRows, questionRows } = buildAllCurriculumRows();

  onProgress?.(`코딩 문제 ${problemRows.length}문항 업로드 중...`);
  const BATCH_SIZE = 100;
  for (let i = 0; i < problemRows.length; i += BATCH_SIZE) {
    const chunk = problemRows.slice(i, i + BATCH_SIZE);
    const { error } = await supabase
      .from('coding_problems')
      .upsert(chunk, { onConflict: 'id' });
    if (error) {
      throw new Error(`coding_problems 업로드 실패: ${error.message}`);
    }
  }

  onProgress?.(`파이썬 기초 커리큘럼 ${roundRows.length}개 레벨 메타데이터 업로드 중...`);
  for (let i = 0; i < roundRows.length; i += BATCH_SIZE) {
    const chunk = roundRows.slice(i, i + BATCH_SIZE);
    const { error } = await supabase
      .from('curriculum_rounds')
      .upsert(chunk, { onConflict: 'id' });
    if (error) {
      throw new Error(`curriculum_rounds 업로드 실패: ${error.message}`);
    }
  }

  onProgress?.(`파이썬 기초 커리큘럼 ${questionRows.length}개 개별 문항 업로드 중...`);
  for (let i = 0; i < questionRows.length; i += BATCH_SIZE) {
    const chunk = questionRows.slice(i, i + BATCH_SIZE);
    const { error } = await supabase
      .from('curriculum_questions')
      .upsert(chunk, { onConflict: 'id' });
    if (error) {
      throw new Error(`curriculum_questions 업로드 실패 (${i + 1}~): ${error.message}`);
    }
  }

  clearContentDbCache();
  return {
    problemsCount: problemRows.length,
    roundsCount: roundRows.length,
    questionsCount: questionRows.length,
  };
}
