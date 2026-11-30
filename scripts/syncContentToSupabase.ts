import * as fs from 'fs';
import * as path from 'path';
import { createClient } from '@supabase/supabase-js';
import { evaluatePythonLocally, evaluatePythonWithTrace } from '../src/lib/blockEvaluator';
import type { CodingProblemRow, CurriculumQuestionRow } from '../src/lib/contentDb';

function loadEnvLocal(): Record<string, string> {
  const envPath = path.resolve(process.cwd(), '.env.local');
  const out: Record<string, string> = {};
  if (!fs.existsSync(envPath)) return out;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    out[key] = val;
  }
  return out;
}

async function main() {
  const env = { ...loadEnvLocal(), ...process.env };
  const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.SUPABASE_SERVICE_ROLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !key) {
    throw new Error('.env.local에 NEXT_PUBLIC_SUPABASE_URL 또는 키가 설정되어 있지 않습니다.');
  }

  const supabase = createClient(supabaseUrl, key, {
    auth: { persistSession: false },
  });

  console.log('=== [1/2] Supabase DB 코딩 문제(public.coding_problems) 전수 채점 검증 ===');
  const { data: problems, error: pErr } = await supabase
    .from('coding_problems')
    .select('*')
    .order('id', { ascending: true });
  if (pErr) throw pErr;

  let pCount = 0;
  let tcCount = 0;
  for (const p of (problems || []) as CodingProblemRow[]) {
    for (let i = 0; i < (p.test_cases || []).length; i++) {
      const tc = p.test_cases[i];
      const localRes = evaluatePythonLocally(p.solution_code, tc.input);
      const traceRes = evaluatePythonWithTrace(p.solution_code, tc.input);
      const localOut = (localRes.stdout ?? '').trim();
      const traceOut = (traceRes.stdout ?? '').trim();
      if (
        !localRes.success ||
        !traceRes.success ||
        localOut !== tc.output.trim() ||
        traceOut !== tc.output.trim()
      ) {
        throw new Error(
          `[DB 검증 실패] 코딩 문제 #${p.id} (${p.title}) TC#${i + 1}: expected="${tc.output}", local="${localOut}", trace="${traceOut}"`
        );
      }
      tcCount++;
    }
    pCount++;
  }
  console.log(`✅ DB 코딩 문제 ${pCount}문항 (테스트케이스 ${tcCount}개) 100% 통과`);

  console.log('\n=== [2/2] Supabase DB 기초 커리큘럼(public.curriculum_questions) 전수 채점 검증 ===');
  const allQuestions: CurriculumQuestionRow[] = [];
  for (let from = 0; from < 2000; from += 1000) {
    const { data: chunk, error: qErr } = await supabase
      .from('curriculum_questions')
      .select('*')
      .order('round_number', { ascending: true })
      .order('step', { ascending: true })
      .range(from, from + 999);
    if (qErr) throw qErr;
    if (!chunk || chunk.length === 0) break;
    allQuestions.push(...(chunk as CurriculumQuestionRow[]));
    if (chunk.length < 1000) break;
  }

  let qCount = 0;
  for (const q of allQuestions) {
    if (q.type === 'quiz' || q.kind === 'predict_output') {
      if (!Array.isArray(q.choices) || typeof q.correct_choice_index !== 'number') {
        throw new Error(`[DB 검증 실패] Lv.${q.round_number} Step ${q.step}: 퀴즈 보기 누락`);
      }
      qCount++;
      continue;
    }
    const stdin = q.test_cases?.[0]?.input ?? '';
    const expected = (q.test_cases?.[0]?.expectedOutput ?? q.expected_output ?? '').trim();
    const localRes = evaluatePythonLocally(q.target_code, stdin);
    if (!localRes.success || (localRes.stdout ?? '').trim() !== expected) {
      throw new Error(
        `[DB 검증 실패] 커리큘럼 Lv.${q.round_number} Step ${q.step}: expected="${expected}", actual="${(localRes.stdout ?? '').trim()}"`
      );
    }
    qCount++;
  }
  console.log(`✅ DB 파이썬 기초 커리큘럼 총 ${qCount}문항 100% 통과`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
