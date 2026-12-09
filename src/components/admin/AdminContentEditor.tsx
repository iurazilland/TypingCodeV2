'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Play,
  Plus,
  RefreshCw,
  Save,
  Search,
  Trash2,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import {
  clearContentDbCache,
  type CodingProblemRow,
  type CurriculumQuestionRow,
  type CurriculumRoundRow,
} from '@/lib/contentDb';
import {
  evaluatePythonLocally,
  evaluatePythonWithTrace,
} from '@/lib/blockEvaluator';
import type { ChallengeKind, TestCase } from '@/lib/practiceTypes';
import type { ProblemTestCase } from '@/data/problemsBank';

interface AdminContentEditorProps {
  mode: 'curriculum' | 'problems';
}

const CHALLENGE_KIND_LABELS: Record<ChallengeKind, string> = {
  standard: '블록 조립 / 기본 실습 (standard)',
  fill_blank: '빈칸 채우기 (fill_blank)',
  fix_bug: '틀린 곳 수정 (fix_bug)',
  one_line: '한 줄 완성 (one_line)',
  predict_output: '출력 결과 예측 퀴즈 (predict_output)',
};

const PROBLEM_CATEGORIES = [
  '배열',
  '수학',
  '문자열',
  '탐색',
  '정렬',
  'DP',
  '연산',
  '조건문',
  '반복문',
];

const DIFF_COLOR_MAP: Record<'입문' | '중급' | '심화', string> = {
  입문: '#10b981',
  중급: '#3b82f6',
  심화: '#f59e0b',
};

export default function AdminContentEditor({ mode }: AdminContentEditorProps) {
  const [statusMsg, setStatusMsg] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // ============================================================================
  // MODE A: CURRICULUM EDITOR (curriculum_rounds + curriculum_questions)
  // ============================================================================
  const [rounds, setRounds] = useState<CurriculumRoundRow[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [roundDraft, setRoundDraft] = useState<CurriculumRoundRow | null>(null);
  const [questions, setQuestions] = useState<CurriculumQuestionRow[]>([]);
  const [selectedStep, setSelectedStep] = useState<number>(1);
  const [qDraft, setQDraft] = useState<CurriculumQuestionRow | null>(null);
  const [isCurrLoading, setIsCurrLoading] = useState<boolean>(false);
  const [isCurrSaving, setIsCurrSaving] = useState<boolean>(false);
  const [qVerifyResult, setQVerifyResult] = useState<{
    ok: boolean;
    summary: string;
  } | null>(null);

  // ============================================================================
  // MODE B: CODING PROBLEMS EDITOR (coding_problems)
  // ============================================================================
  const [problems, setProblems] = useState<CodingProblemRow[]>([]);
  const [probSearch, setProbSearch] = useState<string>('');
  const [probDiffFilter, setProbDiffFilter] = useState<'all' | '입문' | '중급' | '심화'>('all');
  const [selectedProblemId, setSelectedProblemId] = useState<number | null>(null);
  const [pDraft, setPDraft] = useState<CodingProblemRow | null>(null);
  const [isProbLoading, setIsProbLoading] = useState<boolean>(false);
  const [isProbSaving, setIsProbSaving] = useState<boolean>(false);
  const [pVerifyResult, setPVerifyResult] = useState<{
    ok: boolean;
    summary: string;
  } | null>(null);

  // Load Curriculum Rounds List
  const loadCurriculumRounds = useCallback(async () => {
    setIsCurrLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('curriculum_rounds')
        .select('*')
        .eq('track_id', 'python-basic')
        .order('round_number', { ascending: true });
      if (error) throw error;
      const list = (data || []) as CurriculumRoundRow[];
      setRounds(list);
      const found = list.find((r) => r.round_number === selectedLevel) || list[0] || null;
      setRoundDraft(found ? { ...found } : null);
    } catch (err: any) {
      setStatusMsg({
        type: 'error',
        text: `커리큘럼 레벨 목록 조회 실패: ${err?.message || err}`,
      });
    } finally {
      setIsCurrLoading(false);
    }
  }, [selectedLevel]);

  // Load Questions for Selected Level
  const loadQuestionsForLevel = useCallback(async (lvl: number) => {
    setIsCurrLoading(true);
    setQVerifyResult(null);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('curriculum_questions')
        .select('*')
        .eq('track_id', 'python-basic')
        .eq('round_number', lvl)
        .order('step', { ascending: true });
      if (error) throw error;
      const list = (data || []) as CurriculumQuestionRow[];
      setQuestions(list);
      const target = list.find((q) => q.step === 1) || list[0] || null;
      setSelectedStep(target ? target.step : 1);
      setQDraft(target ? structuredClone(target) : null);
    } catch (err: any) {
      setStatusMsg({
        type: 'error',
        text: `Lv.${lvl} 문항 조회 실패: ${err?.message || err}`,
      });
    } finally {
      setIsCurrLoading(false);
    }
  }, []);

  // Load Coding Problems List
  const loadCodingProblems = useCallback(async () => {
    setIsProbLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('coding_problems')
        .select('*')
        .order('id', { ascending: true });
      if (error) throw error;
      const list = (data || []) as CodingProblemRow[];
      setProblems(list);
      if (list.length > 0 && selectedProblemId === null) {
        setSelectedProblemId(list[0].id);
        setPDraft(structuredClone(list[0]));
      }
    } catch (err: any) {
      setStatusMsg({
        type: 'error',
        text: `코딩 문제 목록 조회 실패: ${err?.message || err}`,
      });
    } finally {
      setIsProbLoading(false);
    }
  }, [selectedProblemId]);

  useEffect(() => {
    setStatusMsg(null);
    if (mode === 'curriculum') {
      void loadCurriculumRounds();
      void loadQuestionsForLevel(selectedLevel);
    } else {
      void loadCodingProblems();
    }
  }, [mode]);

  const handleSelectLevel = (lvl: number) => {
    setSelectedLevel(lvl);
    const found = rounds.find((r) => r.round_number === lvl) || null;
    setRoundDraft(found ? { ...found } : null);
    void loadQuestionsForLevel(lvl);
  };

  const handleSelectQuestionStep = (stepNum: number) => {
    setSelectedStep(stepNum);
    setQVerifyResult(null);
    const found = questions.find((q) => q.step === stepNum) || null;
    setQDraft(found ? structuredClone(found) : null);
  };

  // Verify Curriculum Question against local Python evaluator
  const handleVerifyQuestion = () => {
    if (!qDraft) return;
    if (qDraft.type === 'quiz' || qDraft.kind === 'predict_output') {
      const choices = qDraft.choices || [];
      const idx = qDraft.correct_choice_index ?? -1;
      if (choices.length < 2 || idx < 0 || idx >= choices.length) {
        setQVerifyResult({
          ok: false,
          summary: '퀴즈 문항은 최소 2개 이상의 보기와 유효한 정답 번호가 필요합니다.',
        });
        return;
      }
      const res = evaluatePythonLocally(qDraft.target_code, '');
      setQVerifyResult({
        ok: true,
        summary: `퀴즈 설정 정상 (선택된 정답 보기: "${choices[idx]}" / 코드 실행 결과: "${(res.stdout ?? '').trim()}")`,
      });
      return;
    }

    const tcs: TestCase[] =
      Array.isArray(qDraft.test_cases) && qDraft.test_cases.length > 0
        ? qDraft.test_cases
        : [{ input: '', expectedOutput: qDraft.expected_output || '' }];

    for (let i = 0; i < tcs.length; i++) {
      const tc = tcs[i];
      const stdin = tc.input || '';
      const expected = (tc.expectedOutput || '').trim();
      const localRes = evaluatePythonLocally(qDraft.target_code, stdin);
      const traceRes = evaluatePythonWithTrace(qDraft.target_code, stdin);
      const actual = (localRes.stdout ?? '').trim();
      if (!localRes.success || !traceRes.success || actual !== expected) {
        setQVerifyResult({
          ok: false,
          summary: `[테스트케이스 #${i + 1} 불일치] 기대 출력: "${expected}" / 실제 출력: "${actual}" ${localRes.stderr ? `(오류: ${localRes.stderr})` : ''}`,
        });
        return;
      }
    }

    setQVerifyResult({
      ok: true,
      summary: `채점 검증 통과! 정답 코드 실행 결과가 기대 출력("${(tcs[0]?.expectedOutput || '').trim()}")과 정확히 일치합니다.`,
    });
  };

  // Save Level Metadata (curriculum_rounds)
  const handleSaveRoundMeta = async () => {
    if (!roundDraft) return;
    setIsCurrSaving(true);
    setStatusMsg(null);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('curriculum_rounds')
        .update({
          title_ko: roundDraft.title_ko,
          title_en: roundDraft.title_en,
          unlocked_blocks: roundDraft.unlocked_blocks,
          updated_at: new Date().toISOString(),
        })
        .eq('id', roundDraft.id);
      if (error) throw error;

      setRounds((prev) =>
        prev.map((r) => (r.id === roundDraft.id ? { ...roundDraft } : r))
      );
      clearContentDbCache();
      setStatusMsg({
        type: 'success',
        text: `Lv.${roundDraft.round_number} 레벨 제목 및 허용 블록 설정이 DB에 저장되었습니다.`,
      });
    } catch (err: any) {
      setStatusMsg({
        type: 'error',
        text: `레벨 정보 저장 실패: ${err?.message || err}`,
      });
    } finally {
      setIsCurrSaving(false);
    }
  };

  // Save Curriculum Question (curriculum_questions)
  const handleSaveQuestion = async () => {
    if (!qDraft) return;
    setIsCurrSaving(true);
    setStatusMsg(null);
    try {
      const supabase = createClient();
      const payload = {
        type: qDraft.type,
        kind: qDraft.kind,
        prompt_ko: qDraft.prompt_ko,
        prompt_en: qDraft.prompt_en,
        hint_ko: qDraft.hint_ko,
        hint_en: qDraft.hint_en,
        template_code: qDraft.template_code,
        target_code: qDraft.target_code,
        choices: qDraft.choices,
        correct_choice_index: qDraft.correct_choice_index,
        expected_output:
          qDraft.test_cases?.[0]?.expectedOutput ?? qDraft.expected_output ?? '',
        test_cases: qDraft.test_cases,
        updated_at: new Date().toISOString(),
      };
      const { error } = await supabase
        .from('curriculum_questions')
        .update(payload)
        .eq('id', qDraft.id);
      if (error) throw error;

      setQuestions((prev) =>
        prev.map((q) => (q.id === qDraft.id ? { ...qDraft, ...payload } : q))
      );
      clearContentDbCache();
      setStatusMsg({
        type: 'success',
        text: `Lv.${qDraft.round_number} - ${qDraft.step}번 문항이 Supabase DB에 즉시 반영되었습니다.`,
      });
    } catch (err: any) {
      setStatusMsg({
        type: 'error',
        text: `문항 저장 실패: ${err?.message || err}`,
      });
    } finally {
      setIsCurrSaving(false);
    }
  };

  // Filtered Coding Problems
  const filteredProblems = useMemo(() => {
    const q = probSearch.trim().toLowerCase();
    return problems.filter((p) => {
      if (probDiffFilter !== 'all' && p.difficulty !== probDiffFilter) return false;
      if (q) {
        const matchId = String(p.id).includes(q) || `#${p.id}`.includes(q);
        const matchTitle =
          p.title.toLowerCase().includes(q) ||
          (p.title_en || '').toLowerCase().includes(q);
        const matchCat = p.category.toLowerCase().includes(q);
        if (!matchId && !matchTitle && !matchCat) return false;
      }
      return true;
    });
  }, [problems, probSearch, probDiffFilter]);

  const handleSelectProblem = (p: CodingProblemRow) => {
    setSelectedProblemId(p.id);
    setPDraft(structuredClone(p));
    setPVerifyResult(null);
  };

  const handleCreateNewProblemDraft = () => {
    const maxId = problems.reduce((m, p) => Math.max(m, p.id), 1000);
    const nextId = maxId + 1;
    const blank: CodingProblemRow = {
      id: nextId,
      mbpp_task_id: null,
      title: '새 코딩 문제',
      title_en: 'New Coding Problem',
      difficulty: '입문',
      diff_color: '#10b981',
      category: '배열',
      description: '표준 입력으로 주어지는 값을 처리하여 결과를 출력하세요.',
      description_en: 'Read values from standard input and print the computed result.',
      input_desc: '첫째 줄에 입력값이 주어집니다.',
      input_desc_en: 'The input is given on the first line.',
      output_desc: '계산된 결과를 한 줄에 출력합니다.',
      output_desc_en: 'Print the result on a single line.',
      solution_code: 'n = int(input())\nprint(n)',
      test_cases: [{ input: '10', output: '10' }],
      is_active: true,
    };
    setSelectedProblemId(nextId);
    setPDraft(blank);
    setPVerifyResult(null);
  };

  const handleVerifyProblem = () => {
    if (!pDraft) return;
    if (!Array.isArray(pDraft.test_cases) || pDraft.test_cases.length === 0) {
      setPVerifyResult({
        ok: false,
        summary: '최소 1개 이상의 채점 테스트케이스가 필요합니다.',
      });
      return;
    }

    for (let i = 0; i < pDraft.test_cases.length; i++) {
      const tc = pDraft.test_cases[i];
      const localRes = evaluatePythonLocally(pDraft.solution_code, tc.input);
      const traceRes = evaluatePythonWithTrace(pDraft.solution_code, tc.input);
      const actual = (localRes.stdout ?? '').trim();
      const expected = (tc.output ?? '').trim();
      if (!localRes.success || !traceRes.success || actual !== expected) {
        setPVerifyResult({
          ok: false,
          summary: `[테스트케이스 #${i + 1} 실패] 기대 출력: "${expected}" / 실제 출력: "${actual}" ${localRes.stderr ? `(${localRes.stderr})` : ''}`,
        });
        return;
      }
    }

    setPVerifyResult({
      ok: true,
      summary: `총 ${pDraft.test_cases.length}개 테스트케이스 모두 로컬 실행기 & 디버거 검증을 100% 통과했습니다!`,
    });
  };

  const handleSaveProblem = async () => {
    if (!pDraft) return;
    setIsProbSaving(true);
    setStatusMsg(null);
    try {
      const supabase = createClient();
      const rowToSave: CodingProblemRow = {
        ...pDraft,
        diff_color: DIFF_COLOR_MAP[pDraft.difficulty] || '#10b981',
        updated_at: new Date().toISOString(),
      };
      const { error } = await supabase
        .from('coding_problems')
        .upsert(rowToSave, { onConflict: 'id' });
      if (error) throw error;

      setProblems((prev) => {
        const exists = prev.some((p) => p.id === rowToSave.id);
        if (exists) {
          return prev.map((p) => (p.id === rowToSave.id ? rowToSave : p));
        }
        return [...prev, rowToSave].sort((a, b) => a.id - b.id);
      });
      clearContentDbCache();
      setStatusMsg({
        type: 'success',
        text: `코딩 문제 #${rowToSave.id} (${rowToSave.title}) 문항이 Supabase DB에 저장되었습니다.`,
      });
    } catch (err: any) {
      setStatusMsg({
        type: 'error',
        text: `코딩 문제 저장 실패: ${err?.message || err}`,
      });
    } finally {
      setIsProbSaving(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '9px 12px',
    borderRadius: '10px',
    border: '1.5px solid rgba(148, 163, 184, 0.26)',
    background: 'rgba(15, 23, 42, 0.88)',
    color: '#f8fafc',
    fontSize: '0.85rem',
    fontWeight: 600,
    outline: 'none',
  };

  const codeAreaStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '10px',
    border: '1.5px solid #334155',
    background: '#0f172a',
    color: '#f8fafc',
    fontFamily: 'var(--font-mono), monospace',
    fontSize: '0.84rem',
    lineHeight: 1.55,
    outline: 'none',
    resize: 'vertical',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {statusMsg && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 16px',
            borderRadius: '12px',
            background: statusMsg.type === 'success' ? 'rgba(16, 185, 129, 0.14)' : 'rgba(239, 68, 68, 0.14)',
            border:
              statusMsg.type === 'success'
                ? '1.5px solid rgba(52, 211, 153, 0.42)'
                : '1.5px solid #fca5a5',
            color: statusMsg.type === 'success' ? '#6ee7b7' : '#991b1b',
            fontSize: '0.86rem',
            fontWeight: 800,
          }}
        >
          {statusMsg.type === 'success' ? (
            <CheckCircle2 size={17} />
          ) : (
            <AlertCircle size={17} />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {mode === 'curriculum' ? (
        /* ====================================================================
           CURRICULUM WEB EDITOR (Lv.1 ~ Lv.114 / Step 1 ~ 26)
           ==================================================================== */
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '320px 1fr',
            gap: '18px',
            alignItems: 'start',
          }}
        >
          {/* Left Panel: Level Selector & Step List */}
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.88)',
              borderRadius: '18px',
              border: '1.5px solid rgba(148, 163, 184, 0.26)',
              overflow: 'hidden',
              boxShadow: '0 4px 16px -4px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div
              style={{
                padding: '14px 16px',
                background: 'rgba(30, 41, 59, 0.72)',
                borderBottom: '1.5px solid rgba(148, 163, 184, 0.2)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    color: '#cbd5e1',
                  }}
                >
                  파이썬 기초 레벨 선택 (1~114)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    void loadCurriculumRounds();
                    void loadQuestionsForLevel(selectedLevel);
                  }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#38bdf8',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.76rem',
                    fontWeight: 800,
                  }}
                >
                  <RefreshCw size={13} />
                  <span>새로고침</span>
                </button>
              </div>

              <select
                value={selectedLevel}
                onChange={(e) => handleSelectLevel(Number(e.target.value))}
                style={{
                  ...inputStyle,
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                {rounds.map((r) => (
                  <option key={r.id} value={r.round_number}>
                    Lv.{String(r.round_number).padStart(2, '0')} — {r.title_ko}
                  </option>
                ))}
              </select>
            </div>

            {/* Steps List in Selected Level */}
            <div
              style={{
                maxHeight: '640px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {isCurrLoading ? (
                <div
                  style={{
                    padding: '28px',
                    textAlign: 'center',
                    color: '#94a3b8',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                  }}
                >
                  DB에서 문항 불러오는 중...
                </div>
              ) : (
                questions.map((q) => {
                  const active = q.step === selectedStep;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => handleSelectQuestionStep(q.step)}
                      style={{
                        textAlign: 'left',
                        padding: '11px 14px',
                        border: 'none',
                        borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
                        background: active ? '#e0f2fe' : 'rgba(15, 23, 42, 0.88)',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '6px',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-mono), monospace',
                            fontSize: '0.78rem',
                            fontWeight: 900,
                            color: active ? '#38bdf8' : '#f8fafc',
                          }}
                        >
                          Step {String(q.step).padStart(2, '0')}
                        </span>
                        <span
                          style={{
                            fontSize: '0.68rem',
                            fontWeight: 800,
                            padding: '2px 7px',
                            borderRadius: '6px',
                            background:
                              q.type === 'block'
                                ? '#dcfce7'
                                : q.type === 'quiz'
                                ? '#fef3c7'
                                : 'rgba(30, 41, 59, 0.82)',
                            color:
                              q.type === 'block'
                                ? '#4ade80'
                                : q.type === 'quiz'
                                ? '#fbbf24'
                                : '#94a3b8',
                          }}
                        >
                          {q.type} · {q.kind}
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: '0.78rem',
                          color: '#cbd5e1',
                          fontWeight: 600,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {q.prompt_ko}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Panel: Level Meta & Question Detail Editor */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* 1. Level Metadata Card */}
            {roundDraft && (
              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.88)',
                  borderRadius: '18px',
                  border: '1.5px solid rgba(148, 163, 184, 0.26)',
                  padding: '18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#f8fafc' }}>
                    📌 Lv.{roundDraft.round_number} 레벨 메타데이터 (`public.curriculum_rounds`)
                  </div>
                  <button
                    type="button"
                    disabled={isCurrSaving}
                    onClick={() => void handleSaveRoundMeta()}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 14px',
                      borderRadius: '9px',
                      border: 'none',
                      background: '#0891b2',
                      color: '#ffffff',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    <Save size={14} />
                    <span>레벨 정보 저장</span>
                  </button>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '10px',
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                        marginBottom: '4px',
                      }}
                    >
                      한국어 레벨 제목 (title_ko)
                    </label>
                    <input
                      type="text"
                      value={roundDraft.title_ko}
                      onChange={(e) =>
                        setRoundDraft({ ...roundDraft, title_ko: e.target.value })
                      }
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                        marginBottom: '4px',
                      }}
                    >
                      영문 레벨 제목 (title_en)
                    </label>
                    <input
                      type="text"
                      value={roundDraft.title_en}
                      onChange={(e) =>
                        setRoundDraft({ ...roundDraft, title_en: e.target.value })
                      }
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      marginBottom: '4px',
                    }}
                  >
                    허용 블록 목록 (쉼표 구분: print, input, variable, if, for_range 등)
                  </label>
                  <input
                    type="text"
                    value={(roundDraft.unlocked_blocks || []).join(', ')}
                    onChange={(e) =>
                      setRoundDraft({
                        ...roundDraft,
                        unlocked_blocks: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    style={{ ...inputStyle, fontFamily: 'var(--font-mono)' }}
                  />
                </div>
              </div>
            )}

            {/* 2. Selected Step Question Editor Card */}
            {qDraft && (
              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.88)',
                  borderRadius: '18px',
                  border: '1.5px solid rgba(148, 163, 184, 0.26)',
                  padding: '20px 22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '10px',
                    paddingBottom: '12px',
                    borderBottom: '1.5px solid rgba(148, 163, 184, 0.2)',
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        fontWeight: 900,
                        padding: '3px 8px',
                        borderRadius: '6px',
                        background: '#e0f2fe',
                        color: '#38bdf8',
                        marginRight: '8px',
                      }}
                    >
                      {qDraft.id}
                    </span>
                    <span
                      style={{
                        fontSize: '1rem',
                        fontWeight: 900,
                        color: '#f8fafc',
                      }}
                    >
                      Lv.{qDraft.round_number} — Step {qDraft.step} 문항 편집 (`public.curriculum_questions`)
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                      type="button"
                      onClick={handleVerifyQuestion}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 14px',
                        borderRadius: '10px',
                        border: '1.5px solid #059669',
                        background: 'rgba(16, 185, 129, 0.14)',
                        color: '#34d399',
                        fontSize: '0.82rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                      }}
                    >
                      <Play size={14} fill="#059669" />
                      <span>채점 검증 실행</span>
                    </button>

                    <button
                      type="button"
                      disabled={isCurrSaving}
                      onClick={() => void handleSaveQuestion()}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 16px',
                        borderRadius: '10px',
                        border: 'none',
                        background: 'linear-gradient(135deg, #0891b2 0%, #0284c7 100%)',
                        color: '#ffffff',
                        fontSize: '0.84rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                      }}
                    >
                      <Save size={15} />
                      <span>{isCurrSaving ? '저장 중...' : 'DB에 문항 저장'}</span>
                    </button>
                  </div>
                </div>

                {qVerifyResult && (
                  <div
                    style={{
                      padding: '10px 14px',
                      borderRadius: '10px',
                      background: qVerifyResult.ok ? 'rgba(16, 185, 129, 0.14)' : 'rgba(239, 68, 68, 0.14)',
                      border: qVerifyResult.ok
                        ? '1.5px solid rgba(52, 211, 153, 0.42)'
                        : '1.5px solid #fca5a5',
                      color: qVerifyResult.ok ? '#6ee7b7' : '#991b1b',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                    }}
                  >
                    {qVerifyResult.summary}
                  </div>
                )}

                {/* Mode & Kind Row */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '12px',
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                        marginBottom: '4px',
                      }}
                    >
                      실습 형태 (type)
                    </label>
                    <select
                      value={qDraft.type}
                      onChange={(e) =>
                        setQDraft({
                          ...qDraft,
                          type: e.target.value as 'block' | 'typing' | 'quiz',
                        })
                      }
                      style={inputStyle}
                    >
                      <option value="block">블록 코딩 모드 (block)</option>
                      <option value="typing">타이핑 코딩 모드 (typing)</option>
                      <option value="quiz">객관식 출력 예측 퀴즈 (quiz)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                        marginBottom: '4px',
                      }}
                    >
                      문제 세부 유형 (kind)
                    </label>
                    <select
                      value={qDraft.kind}
                      onChange={(e) =>
                        setQDraft({
                          ...qDraft,
                          kind: e.target.value as ChallengeKind,
                        })
                      }
                      style={inputStyle}
                    >
                      {Object.entries(CHALLENGE_KIND_LABELS).map(([k, label]) => (
                        <option key={k} value={k}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Prompts KO / EN */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '12px',
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                        marginBottom: '4px',
                      }}
                    >
                      한국어 지문 (prompt_ko)
                    </label>
                    <textarea
                      rows={2}
                      value={qDraft.prompt_ko}
                      onChange={(e) =>
                        setQDraft({ ...qDraft, prompt_ko: e.target.value })
                      }
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                        marginBottom: '4px',
                      }}
                    >
                      영문 지문 (prompt_en)
                    </label>
                    <textarea
                      rows={2}
                      value={qDraft.prompt_en || ''}
                      onChange={(e) =>
                        setQDraft({ ...qDraft, prompt_en: e.target.value })
                      }
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </div>
                </div>

                {/* Hints KO / EN */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '12px',
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                        marginBottom: '4px',
                      }}
                    >
                      한국어 도움말 (hint_ko)
                    </label>
                    <textarea
                      rows={2}
                      value={qDraft.hint_ko}
                      onChange={(e) =>
                        setQDraft({ ...qDraft, hint_ko: e.target.value })
                      }
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                        marginBottom: '4px',
                      }}
                    >
                      영문 도움말 (hint_en)
                    </label>
                    <textarea
                      rows={2}
                      value={qDraft.hint_en || ''}
                      onChange={(e) =>
                        setQDraft({ ...qDraft, hint_en: e.target.value })
                      }
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </div>
                </div>

                {/* Template Code & Target Code */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '12px',
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                        marginBottom: '4px',
                      }}
                    >
                      배경 가이드 / 빈칸 템플릿 코드 (template_code — 빈칸은 §§§)
                    </label>
                    <textarea
                      rows={5}
                      value={qDraft.template_code || ''}
                      onChange={(e) =>
                        setQDraft({
                          ...qDraft,
                          template_code: e.target.value || null,
                        })
                      }
                      placeholder="비워두면 정답 코드(target_code)가 그대로 배경 가이드로 표시됩니다."
                      style={codeAreaStyle}
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                        marginBottom: '4px',
                      }}
                    >
                      정답 파이썬 코드 (target_code)
                    </label>
                    <textarea
                      rows={5}
                      value={qDraft.target_code}
                      onChange={(e) =>
                        setQDraft({ ...qDraft, target_code: e.target.value })
                      }
                      style={codeAreaStyle}
                    />
                  </div>
                </div>

                {/* Quiz Choices OR Test Case I/O */}
                {qDraft.type === 'quiz' || qDraft.kind === 'predict_output' ? (
                  <div
                    style={{
                      padding: '14px',
                      borderRadius: '12px',
                      background: 'rgba(30, 41, 59, 0.72)',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 800,
                        color: '#f8fafc',
                      }}
                    >
                      객관식 보기 목록 (`choices`) 및 정답 번호 선택
                    </div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '10px',
                      }}
                    >
                      {(qDraft.choices || ['', '', '', '']).map((ch, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                          }}
                        >
                          <input
                            type="radio"
                            name="quiz-correct-idx"
                            checked={qDraft.correct_choice_index === idx}
                            onChange={() =>
                              setQDraft({ ...qDraft, correct_choice_index: idx })
                            }
                          />
                          <input
                            type="text"
                            value={ch}
                            onChange={(e) => {
                              const next = [...(qDraft.choices || ['', '', '', ''])];
                              next[idx] = e.target.value;
                              setQDraft({ ...qDraft, choices: next });
                            }}
                            placeholder={`보기 ${idx + 1}`}
                            style={{
                              ...inputStyle,
                              fontFamily: 'var(--font-mono)',
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '12px',
                    }}
                  >
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '0.76rem',
                          fontWeight: 800,
                          color: '#94a3b8',
                          marginBottom: '4px',
                        }}
                      >
                        표준 입력 예제 (test_cases[0].input)
                      </label>
                      <textarea
                        rows={3}
                        value={qDraft.test_cases?.[0]?.input || ''}
                        onChange={(e) => {
                          const prevTc = qDraft.test_cases?.[0] || {
                            expectedOutput: qDraft.expected_output || '',
                          };
                          setQDraft({
                            ...qDraft,
                            test_cases: [
                              { ...prevTc, input: e.target.value },
                              ...(qDraft.test_cases?.slice(1) || []),
                            ],
                          });
                        }}
                        placeholder="input()을 사용하지 않는 문항은 비워두세요."
                        style={{
                          ...inputStyle,
                          fontFamily: 'var(--font-mono)',
                          resize: 'vertical',
                        }}
                      />
                    </div>
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '0.76rem',
                          fontWeight: 800,
                          color: '#94a3b8',
                          marginBottom: '4px',
                        }}
                      >
                        기대 출력 결과 (test_cases[0].expectedOutput)
                      </label>
                      <textarea
                        rows={3}
                        value={
                          qDraft.test_cases?.[0]?.expectedOutput ??
                          qDraft.expected_output ??
                          ''
                        }
                        onChange={(e) => {
                          const prevTc = qDraft.test_cases?.[0] || { input: '' };
                          setQDraft({
                            ...qDraft,
                            expected_output: e.target.value,
                            test_cases: [
                              { ...prevTc, expectedOutput: e.target.value },
                              ...(qDraft.test_cases?.slice(1) || []),
                            ],
                          });
                        }}
                        style={{
                          ...inputStyle,
                          fontFamily: 'var(--font-mono)',
                          resize: 'vertical',
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* ====================================================================
           CODING PROBLEMS WEB EDITOR (public.coding_problems — 212 problems)
           ==================================================================== */
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '340px 1fr',
            gap: '18px',
            alignItems: 'start',
          }}
        >
          {/* Left Panel: Problem Search, Filter & List */}
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.88)',
              borderRadius: '18px',
              border: '1.5px solid rgba(148, 163, 184, 0.26)',
              overflow: 'hidden',
              boxShadow: '0 4px 16px -4px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div
              style={{
                padding: '14px 16px',
                background: 'rgba(30, 41, 59, 0.72)',
                borderBottom: '1.5px solid rgba(148, 163, 184, 0.2)',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    color: '#f8fafc',
                  }}
                >
                  코딩 문제 목록 ({filteredProblems.length}문항)
                </span>
                <button
                  type="button"
                  onClick={handleCreateNewProblemDraft}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '5px 10px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#0891b2',
                    color: '#ffffff',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  <Plus size={13} />
                  <span>새 문제 추가</span>
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 10px',
                  borderRadius: '9px',
                  background: 'rgba(15, 23, 42, 0.88)',
                  border: '1.5px solid rgba(148, 163, 184, 0.26)',
                }}
              >
                <Search size={14} color="#64748b" />
                <input
                  type="text"
                  value={probSearch}
                  onChange={(e) => setProbSearch(e.target.value)}
                  placeholder="번호(#1001) 또는 제목 검색..."
                  style={{
                    border: 'none',
                    outline: 'none',
                    width: '100%',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '4px' }}>
                {(['all', '입문', '중급', '심화'] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setProbDiffFilter(d)}
                    style={{
                      flex: 1,
                      padding: '5px 0',
                      borderRadius: '7px',
                      border: 'none',
                      background: probDiffFilter === d ? '#0891b2' : 'rgba(51, 65, 85, 0.65)',
                      color: probDiffFilter === d ? '#ffffff' : '#94a3b8',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {d === 'all' ? '전체' : d}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                maxHeight: '640px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {isProbLoading ? (
                <div
                  style={{
                    padding: '28px',
                    textAlign: 'center',
                    color: '#94a3b8',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                  }}
                >
                  DB에서 문제 불러오는 중...
                </div>
              ) : (
                filteredProblems.map((p) => {
                  const active = p.id === selectedProblemId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelectProblem(p)}
                      style={{
                        textAlign: 'left',
                        padding: '11px 14px',
                        border: 'none',
                        borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
                        background: active ? '#e0f2fe' : 'rgba(15, 23, 42, 0.88)',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.78rem',
                            fontWeight: 900,
                            color: '#38bdf8',
                          }}
                        >
                          #{p.id}
                        </span>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <span
                            style={{
                              fontSize: '0.68rem',
                              fontWeight: 800,
                              padding: '1px 6px',
                              borderRadius: '5px',
                              background: 'rgba(30, 41, 59, 0.82)',
                              color: '#94a3b8',
                            }}
                          >
                            {p.category}
                          </span>
                          <span
                            style={{
                              fontSize: '0.68rem',
                              fontWeight: 800,
                              padding: '1px 6px',
                              borderRadius: '5px',
                              background: `${p.diff_color}18`,
                              color: p.diff_color,
                            }}
                          >
                            {p.difficulty}
                          </span>
                        </div>
                      </div>
                      <div
                        style={{
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          color: '#f8fafc',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {p.title}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Panel: Problem Detail Editor */}
          {pDraft && (
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.88)',
                borderRadius: '18px',
                border: '1.5px solid rgba(148, 163, 184, 0.26)',
                padding: '20px 22px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '10px',
                  paddingBottom: '12px',
                  borderBottom: '1.5px solid rgba(148, 163, 184, 0.2)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.84rem',
                      fontWeight: 900,
                      padding: '3px 9px',
                      borderRadius: '6px',
                      background: '#e0f2fe',
                      color: '#38bdf8',
                    }}
                  >
                    #{pDraft.id}
                  </span>
                  <span
                    style={{
                      fontSize: '1.02rem',
                      fontWeight: 900,
                      color: '#f8fafc',
                    }}
                  >
                    코딩 문제 편집 (`public.coding_problems`)
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={handleVerifyProblem}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 14px',
                      borderRadius: '10px',
                      border: '1.5px solid #059669',
                      background: 'rgba(16, 185, 129, 0.14)',
                      color: '#34d399',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    <Play size={14} fill="#059669" />
                    <span>전체 테스트케이스 검증</span>
                  </button>

                  <button
                    type="button"
                    disabled={isProbSaving}
                    onClick={() => void handleSaveProblem()}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 16px',
                      borderRadius: '10px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #0891b2 0%, #0284c7 100%)',
                      color: '#ffffff',
                      fontSize: '0.84rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    <Save size={15} />
                    <span>{isProbSaving ? '저장 중...' : 'DB에 문제 저장'}</span>
                  </button>
                </div>
              </div>

              {pVerifyResult && (
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: '10px',
                    background: pVerifyResult.ok ? 'rgba(16, 185, 129, 0.14)' : 'rgba(239, 68, 68, 0.14)',
                    border: pVerifyResult.ok
                      ? '1.5px solid rgba(52, 211, 153, 0.42)'
                      : '1.5px solid #fca5a5',
                    color: pVerifyResult.ok ? '#6ee7b7' : '#991b1b',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                  }}
                >
                  {pVerifyResult.summary}
                </div>
              )}

              {/* Title KO / EN + Difficulty + Category */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 130px 140px',
                  gap: '10px',
                }}
              >
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      marginBottom: '4px',
                    }}
                  >
                    한국어 문제 제목 (title)
                  </label>
                  <input
                    type="text"
                    value={pDraft.title}
                    onChange={(e) =>
                      setPDraft({ ...pDraft, title: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      marginBottom: '4px',
                    }}
                  >
                    영문 문제 제목 (title_en)
                  </label>
                  <input
                    type="text"
                    value={pDraft.title_en || ''}
                    onChange={(e) =>
                      setPDraft({ ...pDraft, title_en: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      marginBottom: '4px',
                    }}
                  >
                    난이도
                  </label>
                  <select
                    value={pDraft.difficulty}
                    onChange={(e) =>
                      setPDraft({
                        ...pDraft,
                        difficulty: e.target.value as '입문' | '중급' | '심화',
                      })
                    }
                    style={inputStyle}
                  >
                    <option value="입문">Lv.1 입문</option>
                    <option value="중급">Lv.2 중급</option>
                    <option value="심화">Lv.3 심화</option>
                  </select>
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      marginBottom: '4px',
                    }}
                  >
                    유형 분류
                  </label>
                  <select
                    value={pDraft.category}
                    onChange={(e) =>
                      setPDraft({ ...pDraft, category: e.target.value })
                    }
                    style={inputStyle}
                  >
                    {PROBLEM_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Description KO / EN */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                }}
              >
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      marginBottom: '4px',
                    }}
                  >
                    한국어 문제 지문 (description)
                  </label>
                  <textarea
                    rows={3}
                    value={pDraft.description}
                    onChange={(e) =>
                      setPDraft({ ...pDraft, description: e.target.value })
                    }
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      marginBottom: '4px',
                    }}
                  >
                    영문 문제 지문 (description_en)
                  </label>
                  <textarea
                    rows={3}
                    value={pDraft.description_en || ''}
                    onChange={(e) =>
                      setPDraft({ ...pDraft, description_en: e.target.value })
                    }
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>
              </div>

              {/* Input / Output Desc KO & EN */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                }}
              >
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      marginBottom: '4px',
                    }}
                  >
                    한국어 입력 조건 (input_desc)
                  </label>
                  <input
                    type="text"
                    value={pDraft.input_desc}
                    onChange={(e) =>
                      setPDraft({ ...pDraft, input_desc: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      marginBottom: '4px',
                    }}
                  >
                    영문 입력 조건 (input_desc_en)
                  </label>
                  <input
                    type="text"
                    value={pDraft.input_desc_en || ''}
                    onChange={(e) =>
                      setPDraft({ ...pDraft, input_desc_en: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      marginBottom: '4px',
                    }}
                  >
                    한국어 출력 조건 (output_desc)
                  </label>
                  <input
                    type="text"
                    value={pDraft.output_desc}
                    onChange={(e) =>
                      setPDraft({ ...pDraft, output_desc: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      marginBottom: '4px',
                    }}
                  >
                    영문 출력 조건 (output_desc_en)
                  </label>
                  <input
                    type="text"
                    value={pDraft.output_desc_en || ''}
                    onChange={(e) =>
                      setPDraft({ ...pDraft, output_desc_en: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Solution Code */}
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    color: '#94a3b8',
                    marginBottom: '4px',
                  }}
                >
                  표준 정답 파이썬 코드 (solution_code)
                </label>
                <textarea
                  rows={8}
                  value={pDraft.solution_code}
                  onChange={(e) =>
                    setPDraft({ ...pDraft, solution_code: e.target.value })
                  }
                  style={codeAreaStyle}
                />
              </div>

              {/* Test Cases List */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  padding: '14px',
                  borderRadius: '12px',
                  background: 'rgba(30, 41, 59, 0.72)',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      color: '#f8fafc',
                    }}
                  >
                    채점 테스트케이스 ({pDraft.test_cases.length}개)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setPDraft({
                        ...pDraft,
                        test_cases: [
                          ...pDraft.test_cases,
                          { input: '', output: '' },
                        ],
                      })
                    }
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 10px',
                      borderRadius: '7px',
                      border: '1px solid #0891b2',
                      background: 'rgba(15, 23, 42, 0.88)',
                      color: '#38bdf8',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    <Plus size={13} />
                    <span>케이스 추가</span>
                  </button>
                </div>

                {pDraft.test_cases.map((tc: ProblemTestCase, idx: number) => (
                  <div
                    key={idx}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 36px',
                      gap: '10px',
                      alignItems: 'start',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: '#94a3b8',
                          marginBottom: '3px',
                        }}
                      >
                        케이스 #{idx + 1} 입력 (input)
                      </div>
                      <textarea
                        rows={2}
                        value={tc.input}
                        onChange={(e) => {
                          const next = [...pDraft.test_cases];
                          next[idx] = { ...next[idx], input: e.target.value };
                          setPDraft({ ...pDraft, test_cases: next });
                        }}
                        style={{
                          ...inputStyle,
                          fontFamily: 'var(--font-mono)',
                          resize: 'vertical',
                        }}
                      />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: '#94a3b8',
                          marginBottom: '3px',
                        }}
                      >
                        케이스 #{idx + 1} 기대 출력 (output)
                      </div>
                      <textarea
                        rows={2}
                        value={tc.output}
                        onChange={(e) => {
                          const next = [...pDraft.test_cases];
                          next[idx] = { ...next[idx], output: e.target.value };
                          setPDraft({ ...pDraft, test_cases: next });
                        }}
                        style={{
                          ...inputStyle,
                          fontFamily: 'var(--font-mono)',
                          resize: 'vertical',
                        }}
                      />
                    </div>
                    <button
                      type="button"
                      disabled={pDraft.test_cases.length <= 1}
                      onClick={() => {
                        const next = pDraft.test_cases.filter((_, i) => i !== idx);
                        setPDraft({ ...pDraft, test_cases: next });
                      }}
                      title="케이스 삭제"
                      style={{
                        marginTop: '22px',
                        height: '36px',
                        borderRadius: '8px',
                        border: '1px solid rgba(248, 113, 113, 0.38)',
                        background: 'rgba(239, 68, 68, 0.14)',
                        color: '#f87171',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor:
                          pDraft.test_cases.length <= 1 ? 'not-allowed' : 'pointer',
                        opacity: pDraft.test_cases.length <= 1 ? 0.4 : 1,
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
