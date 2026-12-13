'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Braces,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  FileCode2,
  FileText,
  Files,
  FolderOpen,
  GitBranch,
  Heart,
  Lightbulb,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  RotateCcw,
  Table2,
  Terminal as TerminalIcon,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import type { PracticeQuestion, PracticeRound } from '@/lib/practiceTypes';
import { extractInspectorItems, type PyDataInspectorItem } from '@/lib/pyDataModules';
import TypingStage, { tokenizePythonLines, VSCODE_DARK_PLUS } from '@/components/practice/TypingStage';

export interface VsCodePracticeStudioProps {
  courseSlug: string;
  trackBadge: string;
  trackColor: string;
  levelNum: number;
  round: PracticeRound;
  currentStepIndex: number;
  totalQuestions: number;
  currentQuestion: PracticeQuestion;
  initialCode: string;
  terminalOutput: string;
  terminalErrorText: string;
  runtimeMemory: Record<string, any>;
  isExecuting: boolean;
  isSuccess: boolean;
  isErrorShown: boolean;
  selectedChoiceIndex: number | null;
  onSelectChoice: (origIndex: number) => void;
  quizChoiceOrder: number[];
  hearts: number;
  maxHearts: number;
  isHeartShaking: boolean;
  practiceSfxEnabled: boolean;
  onToggleSfx: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onGoToStep: (idx: number) => void;
  sessionMaxStep: number;
  isLevelAlreadyCleared: boolean;
  isLocalServer: boolean;
  isGameOver: boolean;
  onCodeChange: (nextCode: string) => void;
  onRun: () => void;
  onReset: () => void;
  isEn: boolean;
  language: 'ko' | 'en';
  terminalGhostPreview: string;
}

type SidebarView = 'explorer' | 'variables' | 'reference';
type EditorTab = 'main.py' | 'MISSION.md' | 'expected.out';
type BottomTab = 'terminal' | 'tests' | 'data' | 'problems';

function getKindMeta(kind: PracticeQuestion['kind'], isQuiz: boolean, isEn: boolean) {
  if (isQuiz || kind === 'predict_output') {
    return {
      label: isEn ? 'QUIZ · PREDICT' : '코드 독해 · 결과 예측',
      bg: 'rgba(168, 85, 247, 0.16)',
      border: 'rgba(168, 85, 247, 0.45)',
      color: '#c084fc',
    };
  }
  if (kind === 'fix_bug') {
    return {
      label: isEn ? 'FIX BUG' : '오류 수정',
      bg: 'rgba(244, 63, 94, 0.16)',
      border: 'rgba(244, 63, 94, 0.45)',
      color: '#fda4af',
    };
  }
  if (kind === 'one_line') {
    return {
      label: isEn ? 'ONE LINE' : '한 줄 완성',
      bg: 'rgba(245, 158, 11, 0.16)',
      border: 'rgba(245, 158, 11, 0.45)',
      color: '#fcd34d',
    };
  }
  if (kind === 'fill_blank') {
    return {
      label: isEn ? 'FILL BLANK' : '빈칸 채우기',
      bg: 'rgba(14, 165, 233, 0.16)',
      border: 'rgba(14, 165, 233, 0.45)',
      color: '#38bdf8',
    };
  }
  return {
    label: isEn ? 'CODE TYPING' : '핵심 코드 작성',
    bg: 'rgba(16, 185, 129, 0.16)',
    border: 'rgba(16, 185, 129, 0.45)',
    color: '#34d399',
  };
}

function formatSimpleVar(v: any): string {
  if (v === null) return 'None';
  if (v === undefined) return 'undefined';
  if (typeof v === 'boolean') return v ? 'True' : 'False';
  if (typeof v === 'string') return `'${v}'`;
  if (typeof v === 'number') return String(v);
  if (Array.isArray(v)) {
    const inner = v.slice(0, 6).map(formatSimpleVar).join(', ');
    return v.length > 6 ? `[${inner}, ...]` : `[${inner}]`;
  }
  if (v && typeof v === 'object') {
    if (v.__pyType) return `${v.__pyType}`;
    const keys = Object.keys(v).slice(0, 4);
    return `{${keys.map((k) => `${k}: ${formatSimpleVar(v[k])}`).join(', ')}}`;
  }
  return String(v);
}

function NumericSparkline({ numbers, accent }: { numbers: number[]; accent: string }) {
  if (numbers.length < 2) return null;
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  const span = max - min || 1;
  const w = 240;
  const h = 56;
  const pad = 6;
  const pts = numbers.map((v, i) => {
    const x = pad + (i / (numbers.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / span) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  return (
    <div style={{ marginTop: '8px' }}>
      <div style={{ fontSize: '0.68rem', color: '#858585', marginBottom: '4px' }}>
        min {min} · max {max}
      </div>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{
          background: '#141414',
          border: '1px solid #2b2b2b',
          borderRadius: '4px',
          display: 'block',
        }}
      >
        <polyline
          fill="none"
          stroke={accent}
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={pts.join(' ')}
        />
        {numbers.map((v, i) => {
          const x = pad + (i / (numbers.length - 1)) * (w - pad * 2);
          const y = h - pad - ((v - min) / span) * (h - pad * 2);
          return <circle key={i} cx={x} cy={y} r="2.5" fill={accent} />;
        })}
      </svg>
    </div>
  );
}

export default function VsCodePracticeStudio({
  courseSlug,
  trackBadge,
  trackColor,
  levelNum,
  round,
  currentStepIndex,
  totalQuestions,
  currentQuestion,
  initialCode,
  terminalOutput,
  terminalErrorText,
  runtimeMemory,
  isExecuting,
  isSuccess,
  isErrorShown,
  selectedChoiceIndex,
  onSelectChoice,
  quizChoiceOrder,
  hearts,
  maxHearts,
  isHeartShaking,
  practiceSfxEnabled,
  onToggleSfx,
  onPrevStep,
  onNextStep,
  onGoToStep,
  sessionMaxStep,
  isLevelAlreadyCleared,
  isLocalServer,
  isGameOver,
  onCodeChange,
  onRun,
  onReset,
  isEn,
  language,
  terminalGhostPreview,
}: VsCodePracticeStudioProps) {
  const isQuiz = currentQuestion.type === 'quiz' || currentQuestion.kind === 'predict_output';
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSidebar, setActiveSidebar] = useState<SidebarView>('explorer');
  const [activeEditorTab, setActiveEditorTab] = useState<EditorTab>('main.py');
  const [activeBottomTab, setActiveBottomTab] = useState<BottomTab>('terminal');
  const [panelHeight, setPanelHeight] = useState(215);
  const [showHint, setShowHint] = useState(false);
  const [terminalCleared, setTerminalCleared] = useState(false);
  const [editorResetNonce, setEditorResetNonce] = useState(0);
  const isDraggingSplitRef = useRef(false);

  const inspectorItems = useMemo<PyDataInspectorItem[]>(
    () => extractInspectorItems(runtimeMemory),
    [runtimeMemory]
  );

  const simpleVars = useMemo(() => {
    if (!runtimeMemory) return [];
    return Object.entries(runtimeMemory).filter(
      ([, v]) => v && typeof v === 'object' ? !v.__isModule && !v.__pyType : true
    );
  }, [runtimeMemory]);

  // Reset per-question tab & hint state cleanly when switching step
  useEffect(() => {
    setActiveEditorTab('main.py');
    setShowHint(false);
    setTerminalCleared(false);
  }, [currentStepIndex, levelNum]);

  // Auto-surface Problems tab on error or Data Table tab when rich structures exist & pass
  useEffect(() => {
    if (terminalErrorText) {
      setActiveBottomTab('problems');
      setTerminalCleared(false);
    } else if (terminalOutput) {
      setTerminalCleared(false);
    }
  }, [terminalErrorText, terminalOutput]);

  // Keyboard shortcuts: Ctrl+B toggles sidebar; Ctrl+Enter runs code (only on active main.py non-quiz editor)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setSidebarOpen((prev) => !prev);
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (e.defaultPrevented) return;
        e.preventDefault();
        if (!isQuiz && !isExecuting && activeEditorTab === 'main.py') {
          onRun();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isQuiz, isExecuting, activeEditorTab, onRun]);

  // Draggable vertical splitter between editor & integrated terminal panel
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!isDraggingSplitRef.current) return;
      const fromBottom = window.innerHeight - 24 - e.clientY;
      setPanelHeight(Math.max(135, Math.min(420, fromBottom)));
    };
    const onMouseUp = () => {
      isDraggingSplitRef.current = false;
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  const kindMeta = getKindMeta(currentQuestion.kind, isQuiz, isEn);
  const cleanTitle = (isEn ? round.title_en || round.title_ko : round.title_ko).replace(
    /^(?:레벨|Level|Lv\.?)\s*\d+\s*[:·\-]\s*/i,
    ''
  );
  const expectedOut = (currentQuestion.testCases?.[0]?.expectedOutput || currentQuestion.expectedOutput || '').trim();
  const promptText = isEn ? currentQuestion.prompt_en || currentQuestion.prompt_ko : currentQuestion.prompt_ko;
  const hintText = isEn ? currentQuestion.hint_en || currentQuestion.hint_ko : currentQuestion.hint_ko;

  const quizTokenRows = useMemo(() => {
    if (!isQuiz) return [];
    const lines = (currentQuestion.targetCode || '').replace(/\r\n/g, '\n').split('\n');
    return tokenizePythonLines(lines);
  }, [isQuiz, currentQuestion.targetCode]);

  const rawChoices = currentQuestion.choices || [];
  const shuffledQuizIndices = useMemo(() => {
    const valid = quizChoiceOrder.filter((idx) => idx < rawChoices.length);
    for (let i = 0; i < rawChoices.length; i++) {
      if (!valid.includes(i)) valid.push(i);
    }
    return valid;
  }, [quizChoiceOrder, rawChoices.length]);

  const referenceGroups = useMemo(() => {
    if (courseSlug === 'py-ai') {
      return [
        { title: 'Linear & Tensor', items: ['np.dot(x, w) + b', 'X @ W + b', 'X.T', 'np.eye(k)[labels].astype(int)'] },
        { title: 'Scaling & Split', items: ['(X - min_v) / (max_v - min_v)', '(X - mean_v) / std_v', 'X[:split], X[split:]'] },
        { title: 'Loss & Gradient', items: ['np.mean((y_pred - y) ** 2)', 'np.mean(np.abs(y_pred - y))', 'w = w - lr * dw'] },
        { title: 'Activations & Metrics', items: ['1 / (1 + np.exp(-z))', 'np.maximum(0, z)', 'np.where(z >= 0, 1, 0)', 'np.argmax(probs, axis=1)'] },
      ];
    }
    return [
      { title: 'NumPy Array', items: ['np.array([...])', 'np.zeros(n) / np.ones(n)', 'np.arange(a, b, s)', 'arr.shape / arr.dtype / arr.tolist()'] },
      { title: '2D & Matrix Ops', items: ['arr.reshape(r, c) / arr.T', 'arr.sum(axis=0|1)', 'A @ B / np.dot(a, b)', 'np.where(cond, x, y)'] },
      { title: 'Pandas Structure', items: ['pd.Series(data, index=...)', 'pd.DataFrame({...})', 'df.loc[r, c] / df.iloc[i, j]', 'df[(c1) & (c2)] / .isin([...])'] },
      { title: 'Clean & Group', items: ['df.isna().sum() / .fillna() / .dropna()', 'df.sort_values(by=..., ascending=...)', 'df.groupby(col)[val].mean()', 'pd.merge(l, r, on=..., how=...)'] },
    ];
  }, [courseSlug]);

  return (
    <div
      data-testid="vscode-ide-studio"
      onContextMenu={(e) => e.preventDefault()}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: '#1e1e1e',
        color: '#cccccc',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'var(--font-sans)',
        zIndex: 100,
        userSelect: 'none',
      }}
    >
      {/* 1. VS CODE TITLE BAR (46px) */}
      <header
        style={{
          height: '46px',
          background: '#181818',
          borderBottom: '1px solid #2b2b2b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 14px',
          flexShrink: 0,
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          <Link
            href={`/practice/${courseSlug}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '4px 10px',
              borderRadius: '5px',
              background: '#252526',
              border: '1px solid #3c3c3c',
              color: '#d4d4d4',
              fontSize: '0.78rem',
              fontWeight: 700,
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <ArrowLeft size={14} />
            <span>{isEn ? 'Syllabus' : '나가기'}</span>
          </Link>

          <span
            style={{
              padding: '2px 8px',
              borderRadius: '4px',
              background: trackColor,
              color: '#ffffff',
              fontSize: '0.70rem',
              fontWeight: 800,
              letterSpacing: '0.03em',
              flexShrink: 0,
            }}
          >
            {trackBadge}
          </span>

          <span
            style={{
              padding: '2px 8px',
              borderRadius: '4px',
              background: 'rgba(0, 122, 204, 0.22)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              color: '#38bdf8',
              fontSize: '0.74rem',
              fontWeight: 800,
              fontFamily: 'var(--font-mono)',
              flexShrink: 0,
            }}
          >
            Lv.{levelNum}
          </span>

          <span
            style={{
              fontSize: '0.84rem',
              fontWeight: 700,
              color: '#f1f5f9',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {cleanTitle}
          </span>

          <span
            style={{
              fontSize: '0.72rem',
              color: '#6e7681',
              fontFamily: 'var(--font-mono)',
              padding: '2px 8px',
              borderRadius: '4px',
              background: '#202022',
              border: '1px solid #2d2d30',
              whiteSpace: 'nowrap',
            }}
          >
            typingcode-ws · main.py
          </span>
        </div>

        {/* Right Controls: Hearts, SFX, Step Navigator, Primary Run */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          {!isLocalServer && (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '3px 8px',
                borderRadius: '5px',
                background: '#252526',
                border: '1px solid #3c3c3c',
                fontSize: '0.74rem',
                fontWeight: 800,
                color: '#fda4af',
                animation: isHeartShaking ? 'shake 0.4s ease' : undefined,
              }}
            >
              <Heart size={13} fill="#ef4444" color="#ef4444" />
              <span>
                {hearts}/{maxHearts}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleSfx}
            title={isEn ? 'Toggle Sound Effects' : '효과음 켜기/끄기'}
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '5px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#252526',
              border: '1px solid #3c3c3c',
              color: practiceSfxEnabled ? '#d4d4d4' : '#6e7681',
              cursor: 'pointer',
            }}
          >
            {practiceSfxEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '2px 6px',
              borderRadius: '5px',
              background: '#252526',
              border: '1px solid #3c3c3c',
            }}
          >
            <button
              type="button"
              onClick={onPrevStep}
              disabled={currentStepIndex <= 0 || (!isLocalServer && (hearts <= 0 || isGameOver))}
              aria-label="Previous step"
              style={{
                width: '24px',
                height: '24px',
                border: 'none',
                borderRadius: '4px',
                background: 'transparent',
                color: currentStepIndex > 0 ? '#d4d4d4' : '#555555',
                cursor: currentStepIndex > 0 ? 'pointer' : 'not-allowed',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronLeft size={15} />
            </button>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                fontWeight: 800,
                padding: '0 4px',
              }}
            >
              <span style={{ color: '#38bdf8' }}>{String(currentStepIndex + 1).padStart(2, '0')}</span>
              <span style={{ color: '#6e7681' }}>/{String(totalQuestions).padStart(2, '0')}</span>
            </span>
            <button
              type="button"
              onClick={onNextStep}
              disabled={
                currentStepIndex >= totalQuestions - 1 ||
                (!isLocalServer && !isLevelAlreadyCleared && currentStepIndex >= sessionMaxStep)
              }
              aria-label="Next step"
              style={{
                width: '24px',
                height: '24px',
                border: 'none',
                borderRadius: '4px',
                background: 'transparent',
                color:
                  currentStepIndex < totalQuestions - 1 &&
                  (isLocalServer || isLevelAlreadyCleared || currentStepIndex < sessionMaxStep)
                    ? '#d4d4d4'
                    : '#555555',
                cursor:
                  currentStepIndex < totalQuestions - 1 &&
                  (isLocalServer || isLevelAlreadyCleared || currentStepIndex < sessionMaxStep)
                    ? 'pointer'
                    : 'not-allowed',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronRight size={15} />
            </button>
          </div>

          {!isQuiz && (
            <button
              type="button"
              data-testid="vscode-top-run-btn"
              disabled={isExecuting}
              onClick={onRun}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                height: '30px',
                padding: '0 12px',
                borderRadius: '5px',
                border: '1px solid rgba(16, 185, 129, 0.5)',
                background: isSuccess ? '#15803d' : '#166534',
                color: '#ffffff',
                fontSize: '0.78rem',
                fontWeight: 800,
                cursor: isExecuting ? 'wait' : 'pointer',
              }}
            >
              <Play size={13} fill="currentColor" />
              <span>{isEn ? 'Run (Ctrl+Enter)' : '실행 (Ctrl+Enter)'}</span>
            </button>
          )}
        </div>
      </header>

      {/* 2. MAIN WORKBENCH BODY (Activity Bar + Collapsible Sidebar + Center Editor/Terminal) */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', overflow: 'hidden' }}>
        {/* Activity Bar (46px) */}
        <aside
          data-testid="vscode-activity-bar"
          style={{
            width: '46px',
            background: '#181818',
            borderRight: '1px solid #2b2b2b',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 0',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '100%' }}>
            {(
              [
                { id: 'explorer' as const, icon: Files, title: isEn ? 'Explorer & Mission' : '탐색기 및 미션' },
                {
                  id: 'variables' as const,
                  icon: Braces,
                  title: isEn ? 'Variables & Data Inspector' : '변수 및 데이터 상태',
                  badge: inspectorItems.length || simpleVars.length || undefined,
                },
                { id: 'reference' as const, icon: BookOpen, title: isEn ? 'API Cheat Sheet' : '핵심 문법 요약' },
              ] as Array<{ id: SidebarView; icon: typeof Files; title: string; badge?: number }>
            ).map((btn) => {
              const Icon = btn.icon;
              const active = sidebarOpen && activeSidebar === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  title={btn.title}
                  onClick={() => {
                    if (active) {
                      setSidebarOpen(false);
                    } else {
                      setActiveSidebar(btn.id);
                      setSidebarOpen(true);
                    }
                  }}
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '42px',
                    border: 'none',
                    borderLeft: active ? '2px solid #007acc' : '2px solid transparent',
                    background: active ? 'rgba(255, 255, 255, 0.04)' : 'transparent',
                    color: active ? '#ffffff' : '#858585',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={20} />
                  {btn.badge !== undefined && btn.badge > 0 && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '5px',
                        right: '5px',
                        minWidth: '15px',
                        height: '15px',
                        padding: '0 4px',
                        borderRadius: '999px',
                        background: '#007acc',
                        color: '#ffffff',
                        fontSize: '0.62rem',
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {btn.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            title={isEn ? 'Toggle Sidebar (Ctrl+B)' : '사이드바 접기/펼치기 (Ctrl+B)'}
            onClick={() => setSidebarOpen((p) => !p)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '5px',
              border: 'none',
              background: 'transparent',
              color: '#858585',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {sidebarOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
          </button>
        </aside>

        {/* Collapsible Left Sidebar (300px) */}
        {sidebarOpen && (
          <aside
            data-testid="vscode-sidebar"
            style={{
              width: '305px',
              background: '#181818',
              borderRight: '1px solid #2b2b2b',
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
              flexShrink: 0,
            }}
          >
            {activeSidebar === 'explorer' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '12px' }}>
                {/* Explorer File Tree */}
                <div>
                  <div
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: '#858585',
                      marginBottom: '6px',
                    }}
                  >
                    EXPLORER
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '4px 6px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: '#cccccc',
                    }}
                  >
                    <FolderOpen size={14} color="#38bdf8" />
                    <span>
                      {courseSlug}/lv{String(levelNum).padStart(2, '0')}
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', paddingLeft: '14px', gap: '2px' }}>
                    {(
                      [
                        { tab: 'main.py' as const, icon: FileCode2, color: '#38bdf8', show: true },
                        { tab: 'MISSION.md' as const, icon: FileText, color: '#c084fc', show: true },
                        { tab: 'expected.out' as const, icon: TerminalIcon, color: '#34d399', show: !isQuiz },
                      ] as const
                    )
                      .filter((f) => f.show)
                      .map((f) => {
                        const FIcon = f.icon;
                        const selected = activeEditorTab === f.tab;
                        return (
                          <button
                            key={f.tab}
                            type="button"
                            onClick={() => setActiveEditorTab(f.tab)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '7px',
                              padding: '5px 8px',
                              borderRadius: '4px',
                              border: 'none',
                              background: selected ? '#2a2d2e' : 'transparent',
                              color: selected ? '#ffffff' : '#cccccc',
                              fontSize: '0.78rem',
                              fontFamily: 'var(--font-mono)',
                              cursor: 'pointer',
                              textAlign: 'left',
                            }}
                          >
                            <FIcon size={14} color={f.color} />
                            <span>{f.tab}</span>
                          </button>
                        );
                      })}
                  </div>
                </div>

                {/* Current Step Mission Card */}
                <div
                  style={{
                    background: '#1e1e1e',
                    border: '1px solid #2b2b2b',
                    borderRadius: '8px',
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                    <span
                      style={{
                        padding: '2px 7px',
                        borderRadius: '4px',
                        background: kindMeta.bg,
                        border: `1px solid ${kindMeta.border}`,
                        color: kindMeta.color,
                        fontSize: '0.68rem',
                        fontWeight: 800,
                      }}
                    >
                      {kindMeta.label}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: '#858585', fontFamily: 'var(--font-mono)' }}>
                      Step {currentStepIndex + 1}/{totalQuestions}
                    </span>
                  </div>

                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.86rem',
                      lineHeight: 1.55,
                      color: '#f1f5f9',
                      fontWeight: 600,
                    }}
                  >
                    {promptText}
                  </p>

                  {hintText && (
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowHint((p) => !p)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          padding: '4px 9px',
                          borderRadius: '5px',
                          border: '1px solid rgba(251, 191, 36, 0.35)',
                          background: 'rgba(251, 191, 36, 0.08)',
                          color: '#fcd34d',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        <Lightbulb size={13} />
                        <span>{showHint ? (isEn ? 'Hide Hint' : '힌트 닫기') : isEn ? 'Show Hint' : '힌트 보기'}</span>
                      </button>
                      {showHint && (
                        <div
                          style={{
                            marginTop: '7px',
                            padding: '8px 10px',
                            borderRadius: '6px',
                            background: 'rgba(251, 191, 36, 0.07)',
                            border: '1px solid rgba(251, 191, 36, 0.25)',
                            color: '#fde68a',
                            fontSize: '0.77rem',
                            lineHeight: 1.5,
                          }}
                        >
                          {hintText}
                        </div>
                      )}
                    </div>
                  )}

                  {!isQuiz && (expectedOut || terminalGhostPreview) && (
                    <div>
                      <div
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          color: '#34d399',
                          letterSpacing: '0.05em',
                          marginBottom: '4px',
                        }}
                      >
                        {isEn ? 'EXPECTED OUTPUT' : '목표 출력 결과'}
                      </div>
                      <pre
                        style={{
                          margin: 0,
                          padding: '8px 10px',
                          borderRadius: '6px',
                          background: '#141414',
                          border: '1px solid #2b2b2b',
                          color: '#a7f3d0',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.76rem',
                          lineHeight: 1.45,
                          whiteSpace: 'pre-wrap',
                          wordBreak: 'break-word',
                        }}
                      >
                        {terminalGhostPreview || expectedOut}
                      </pre>
                    </div>
                  )}
                </div>

                {/* Step Progress Pills */}
                <div>
                  <div
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: '#858585',
                      marginBottom: '6px',
                    }}
                  >
                    STEPS ({currentStepIndex + 1}/{totalQuestions})
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '5px' }}>
                    {Array.from({ length: totalQuestions }, (_, idx) => {
                      const canJump = isLocalServer || isLevelAlreadyCleared || idx <= sessionMaxStep;
                      const isDone = idx < currentStepIndex || (idx === currentStepIndex && isSuccess) || idx < sessionMaxStep;
                      const isCur = idx === currentStepIndex;
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={!canJump}
                          onClick={() => canJump && onGoToStep(idx)}
                          style={{
                            height: '28px',
                            borderRadius: '5px',
                            border: isCur
                              ? '1.5px solid #38bdf8'
                              : isDone
                                ? '1px solid rgba(16, 185, 129, 0.45)'
                                : '1px solid #2b2b2b',
                            background: isCur
                              ? 'rgba(56, 189, 248, 0.16)'
                              : isDone
                                ? 'rgba(16, 185, 129, 0.14)'
                                : '#1e1e1e',
                            color: isCur ? '#38bdf8' : isDone ? '#34d399' : canJump ? '#cccccc' : '#555555',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.74rem',
                            fontWeight: 800,
                            cursor: canJump ? 'pointer' : 'not-allowed',
                          }}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeSidebar === 'variables' && (
              <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.08em', color: '#858585' }}>
                  VARIABLES &amp; DATA INSPECTOR
                </div>
                {inspectorItems.length === 0 && simpleVars.length === 0 ? (
                  <div style={{ fontSize: '0.78rem', color: '#858585', lineHeight: 1.5 }}>
                    {isEn
                      ? 'Run your code to inspect NumPy arrays, DataFrames, and local variables.'
                      : '코드를 실행하면 NumPy 배열, DataFrame 및 변수 상태를 여기서 확인할 수 있습니다.'}
                  </div>
                ) : (
                  <>
                    {inspectorItems.map((item) => (
                      <div
                        key={item.name}
                        style={{
                          padding: '9px 10px',
                          borderRadius: '6px',
                          background: '#1e1e1e',
                          border: '1px solid #2b2b2b',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 800, color: '#9cdcfe' }}>
                            {item.name}
                          </span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#38bdf8' }}>
                            {item.kind} {item.shapeLabel}
                          </span>
                        </div>
                        <pre
                          style={{
                            margin: 0,
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.7rem',
                            color: '#d4d4d4',
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-word',
                            maxHeight: '110px',
                            overflowY: 'auto',
                          }}
                        >
                          {item.previewText}
                        </pre>
                      </div>
                    ))}
                    {simpleVars.length > 0 && (
                      <div
                        style={{
                          padding: '9px 10px',
                          borderRadius: '6px',
                          background: '#1e1e1e',
                          border: '1px solid #2b2b2b',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '5px',
                        }}
                      >
                        <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#858585' }}>SCALARS &amp; LISTS</div>
                        {simpleVars.map(([k, v]) => (
                          <div
                            key={k}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              gap: '8px',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.74rem',
                            }}
                          >
                            <span style={{ color: '#9cdcfe' }}>{k}</span>
                            <span style={{ color: '#ce9178', wordBreak: 'break-all', textAlign: 'right' }}>
                              {formatSimpleVar(v)}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {activeSidebar === 'reference' && (
              <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.08em', color: '#858585' }}>
                  {courseSlug === 'py-ai' ? 'PY-AI API CHEAT SHEET' : 'NUMPY / PANDAS CHEAT SHEET'}
                </div>
                {referenceGroups.map((grp) => (
                  <div
                    key={grp.title}
                    style={{
                      padding: '9px 10px',
                      borderRadius: '6px',
                      background: '#1e1e1e',
                      border: '1px solid #2b2b2b',
                    }}
                  >
                    <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#38bdf8', marginBottom: '6px' }}>
                      {grp.title}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {grp.items.map((sig) => (
                        <code
                          key={sig}
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.72rem',
                            color: '#d4d4d4',
                            background: '#141414',
                            padding: '3px 6px',
                            borderRadius: '4px',
                          }}
                        >
                          {sig}
                        </code>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </aside>
        )}

        {/* Center Editor & Integrated Bottom Panel */}
        <section
          style={{
            flex: 1,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            background: '#1e1e1e',
            overflow: 'hidden',
          }}
        >
          {/* Editor Tab Bar (36px) */}
          <div
            style={{
              height: '36px',
              background: '#181818',
              borderBottom: '1px solid #2b2b2b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingRight: '12px',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
              {(
                [
                  { id: 'main.py' as const, icon: Code2, color: isSuccess ? '#10b981' : '#38bdf8', show: true },
                  { id: 'MISSION.md' as const, icon: FileText, color: '#c084fc', show: true },
                  { id: 'expected.out' as const, icon: TerminalIcon, color: '#34d399', show: !isQuiz },
                ] as const
              )
                .filter((t) => t.show)
                .map((tab) => {
                  const TIcon = tab.icon;
                  const active = activeEditorTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveEditorTab(tab.id)}
                      style={{
                        height: '100%',
                        padding: '0 14px',
                        border: 'none',
                        borderRight: '1px solid #2b2b2b',
                        borderTop: active ? `2px solid ${tab.color}` : '2px solid transparent',
                        background: active ? '#1e1e1e' : '#181818',
                        color: active ? '#ffffff' : '#858585',
                        fontSize: '0.78rem',
                        fontWeight: active ? 700 : 500,
                        fontFamily: 'var(--font-mono)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        cursor: 'pointer',
                      }}
                    >
                      <TIcon size={13} color={tab.color} />
                      <span>{tab.id}</span>
                    </button>
                  );
                })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {isSuccess && (
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: '4px',
                    background: 'rgba(16, 185, 129, 0.16)',
                    border: '1px solid rgba(16, 185, 129, 0.45)',
                    color: '#34d399',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                  }}
                >
                  ✓ PASS
                </span>
              )}
              {isErrorShown && !isSuccess && (
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: '4px',
                    background: 'rgba(239, 68, 68, 0.16)',
                    border: '1px solid rgba(239, 68, 68, 0.45)',
                    color: '#f87171',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                  }}
                >
                  ✕ FAIL
                </span>
              )}
              {!isQuiz && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setEditorResetNonce((n) => n + 1);
                      setTerminalCleared(true);
                      onReset();
                    }}
                    title={isEn ? 'Reset step code' : '현재 코드 초기화'}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      height: '25px',
                      padding: '0 8px',
                      borderRadius: '4px',
                      border: '1px solid #3c3c3c',
                      background: '#252526',
                      color: '#cccccc',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <RotateCcw size={12} />
                    <span>{isEn ? 'Reset' : '초기화'}</span>
                  </button>
                  <button
                    type="button"
                    data-testid="vscode-run-btn"
                    disabled={isExecuting}
                    onClick={onRun}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      height: '25px',
                      padding: '0 10px',
                      borderRadius: '4px',
                      border: '1px solid rgba(16, 185, 129, 0.5)',
                      background: 'rgba(16, 185, 129, 0.2)',
                      color: '#34d399',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      cursor: isExecuting ? 'wait' : 'pointer',
                    }}
                  >
                    <Play size={12} fill="currentColor" />
                    <span>{isEn ? 'Run' : '실행'}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Breadcrumb Strip */}
          <div
            style={{
              height: '24px',
              padding: '0 14px',
              background: '#1e1e1e',
              borderBottom: '1px solid #252526',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.72rem',
              fontFamily: 'var(--font-mono)',
              color: '#858585',
              flexShrink: 0,
            }}
          >
            <span>
              src › {courseSlug} › lv{String(levelNum).padStart(2, '0')} › {activeEditorTab}
            </span>
            <span>Ctrl+Enter {isEn ? 'Run' : '실행'} · Ctrl+B {isEn ? 'Sidebar' : '사이드바'}</span>
          </div>

          {/* Active Editor Canvas */}
          <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {activeEditorTab === 'main.py' ? (
              isQuiz ? (
                <div
                  style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '20px 26px',
                    background: '#1e1e1e',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                  }}
                >
                  {/* Read-only Code Block with VS Code Dark+ Syntax Highlighting */}
                  <div
                    style={{
                      background: '#181818',
                      border: '1px solid #2b2b2b',
                      borderRadius: '8px',
                      padding: '14px 16px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.96rem',
                      lineHeight: 1.75,
                    }}
                  >
                    {(currentQuestion.targetCode || '').replace(/\r\n/g, '\n').split('\n').map((line, lIdx) => {
                      const tokens = quizTokenRows[lIdx] || [];
                      return (
                        <div key={lIdx} style={{ display: 'flex', gap: '16px' }}>
                          <span style={{ width: '24px', textAlign: 'right', color: '#555555', userSelect: 'none' }}>
                            {lIdx + 1}
                          </span>
                          <span style={{ whiteSpace: 'pre-wrap' }}>
                            {line.length === 0
                              ? ' '
                              : (() => {
                                  const parts: React.ReactNode[] = [];
                                  let pos = 0;
                                  tokens.forEach((tk, tIdx) => {
                                    if (tk.start > pos) {
                                      parts.push(
                                        <span key={`w-${tIdx}`} style={{ color: '#d4d4d4' }}>
                                          {line.slice(pos, tk.start)}
                                        </span>
                                      );
                                    }
                                    parts.push(
                                      <span
                                        key={`t-${tIdx}`}
                                        style={{ color: VSCODE_DARK_PLUS[tk.type] || VSCODE_DARK_PLUS.default }}
                                      >
                                        {tk.text}
                                      </span>
                                    );
                                    pos = tk.end;
                                  });
                                  if (pos < line.length) {
                                    parts.push(
                                      <span key="tail" style={{ color: '#d4d4d4' }}>
                                        {line.slice(pos)}
                                      </span>
                                    );
                                  }
                                  return parts;
                                })()}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* 4 Choices */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                    {shuffledQuizIndices.map((origIdx, displayIdx) => {
                      const choiceText = rawChoices[origIdx] ?? '';
                      const isSelected = selectedChoiceIndex === origIdx;
                      const isCorrectDone = isSuccess && isSelected;
                      return (
                        <button
                          key={origIdx}
                          type="button"
                          disabled={isSuccess}
                          onClick={() => onSelectChoice(origIdx)}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px',
                            padding: '12px 14px',
                            borderRadius: '8px',
                            textAlign: 'left',
                            cursor: isSuccess ? 'default' : 'pointer',
                            background: isCorrectDone
                              ? 'rgba(16, 185, 129, 0.16)'
                              : isSelected
                                ? 'rgba(0, 122, 204, 0.22)'
                                : '#252526',
                            border: isCorrectDone
                              ? '1.5px solid #10b981'
                              : isSelected
                                ? '1.5px solid #38bdf8'
                                : '1.5px solid #3c3c3c',
                          }}
                        >
                          <span
                            style={{
                              width: '22px',
                              height: '22px',
                              minWidth: '22px',
                              borderRadius: '5px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.76rem',
                              fontWeight: 800,
                              background: isCorrectDone ? '#10b981' : isSelected ? '#38bdf8' : '#333333',
                              color: isCorrectDone || isSelected ? '#0f172a' : '#cccccc',
                            }}
                          >
                            {displayIdx + 1}
                          </span>
                          <pre
                            style={{
                              margin: 0,
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.9rem',
                              color: '#f1f5f9',
                              whiteSpace: 'pre-wrap',
                              wordBreak: 'break-word',
                            }}
                          >
                            {choiceText}
                          </pre>
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <button
                      type="button"
                      disabled={selectedChoiceIndex === null || isSuccess}
                      onClick={onRun}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '7px',
                        padding: '9px 18px',
                        borderRadius: '6px',
                        border: 'none',
                        fontWeight: 800,
                        fontSize: '0.86rem',
                        cursor: selectedChoiceIndex === null || isSuccess ? 'not-allowed' : 'pointer',
                        background:
                          selectedChoiceIndex === null ? '#2d2d30' : isSuccess ? '#10b981' : '#007acc',
                        color: selectedChoiceIndex === null ? '#6e7681' : '#ffffff',
                      }}
                    >
                      <CheckCircle2 size={15} />
                      <span>
                        {isSuccess ? (isEn ? 'Correct!' : '정답입니다!') : isEn ? 'Check Answer' : '정답 확인'}
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                <TypingStage
                  key={`${round.id}-${currentQuestion.id}-${editorResetNonce}`}
                  question={currentQuestion}
                  initialCode={initialCode}
                  hideVirtualKeyboard={true}
                  ideMode={true}
                  fileName="main.py"
                  syntaxLanguage="python"
                  onCodeChange={onCodeChange}
                  onSubmit={onRun}
                  isSuccess={isSuccess}
                  isExecuting={isExecuting}
                  language={language}
                />
              )
            ) : activeEditorTab === 'MISSION.md' ? (
              <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', background: '#1e1e1e' }}>
                <h3 style={{ margin: '0 0 10px', fontSize: '1.05rem', color: '#f1f5f9' }}>
                  Lv.{levelNum} · {cleanTitle} (Step {currentStepIndex + 1}/{totalQuestions})
                </h3>
                <p style={{ margin: '0 0 14px', fontSize: '0.94rem', lineHeight: 1.65, color: '#e2e8f0' }}>
                  {promptText}
                </p>
                {hintText && (
                  <div
                    style={{
                      padding: '12px 14px',
                      borderRadius: '8px',
                      background: 'rgba(251, 191, 36, 0.08)',
                      border: '1px solid rgba(251, 191, 36, 0.3)',
                      color: '#fde68a',
                      fontSize: '0.86rem',
                    }}
                  >
                    <strong>Hint:</strong> {hintText}
                  </div>
                )}
              </div>
            ) : (
              <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', background: '#1e1e1e' }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#34d399', marginBottom: '8px' }}>
                  expected.out
                </div>
                <pre
                  style={{
                    margin: 0,
                    padding: '14px',
                    borderRadius: '6px',
                    background: '#141414',
                    border: '1px solid #2b2b2b',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.92rem',
                    color: '#a7f3d0',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {terminalGhostPreview || expectedOut}
                </pre>
              </div>
            )}
          </div>

          {/* Draggable Horizontal Splitter */}
          <div
            role="separator"
            aria-orientation="horizontal"
            onMouseDown={() => {
              isDraggingSplitRef.current = true;
            }}
            style={{
              height: '5px',
              background: '#2b2b2b',
              cursor: 'row-resize',
              flexShrink: 0,
            }}
          />

          {/* Integrated Bottom Panel */}
          <div
            data-testid="vscode-bottom-panel"
            style={{
              height: `${panelHeight}px`,
              background: '#181818',
              display: 'flex',
              flexDirection: 'column',
              flexShrink: 0,
              overflow: 'hidden',
            }}
          >
            {/* Bottom Panel Tabs */}
            <div
              style={{
                height: '34px',
                borderBottom: '1px solid #2b2b2b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 14px',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', height: '100%' }}>
                {(
                  [
                    { id: 'terminal' as const, label: 'TERMINAL', icon: TerminalIcon },
                    { id: 'tests' as const, label: 'TEST RESULTS', icon: CheckCircle2 },
                    {
                      id: 'data' as const,
                      label: `DATA / TABLE${inspectorItems.length > 0 ? ` (${inspectorItems.length})` : ''}`,
                      icon: Table2,
                    },
                    {
                      id: 'problems' as const,
                      label: `PROBLEMS (${terminalErrorText ? 1 : 0})`,
                      icon: AlertCircle,
                    },
                  ] as const
                ).map((t) => {
                  const active = activeBottomTab === t.id;
                  const TIcon = t.icon;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveBottomTab(t.id)}
                      style={{
                        height: '100%',
                        border: 'none',
                        borderBottom: active ? '2px solid #007acc' : '2px solid transparent',
                        background: 'transparent',
                        color:
                          t.id === 'problems' && terminalErrorText
                            ? '#f87171'
                            : active
                              ? '#ffffff'
                              : '#858585',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        cursor: 'pointer',
                      }}
                    >
                      <TIcon size={13} />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              {activeBottomTab === 'terminal' && (
                <button
                  type="button"
                  onClick={() => setTerminalCleared(true)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: '#858585',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Clear
                </button>
              )}
            </div>

            {/* Bottom Panel Content */}
            <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '10px 16px', fontFamily: 'var(--font-mono)' }}>
              {activeBottomTab === 'terminal' && (
                <div style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
                  <div style={{ color: '#6a9955', marginBottom: '4px' }}>
                    student@typingcode:~/{courseSlug}$ <span style={{ color: '#d4d4d4' }}>python main.py</span>
                  </div>
                  {!terminalCleared && terminalOutput && (
                    <pre style={{ margin: 0, color: '#e2e8f0', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                      {terminalOutput}
                    </pre>
                  )}
                  {!terminalCleared && terminalErrorText && (
                    <pre style={{ margin: '6px 0 0', color: '#f87171', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                      {terminalErrorText}
                    </pre>
                  )}
                  {(terminalCleared || (!terminalOutput && !terminalErrorText)) && (
                    <div style={{ color: '#6e7681', fontSize: '0.78rem' }}>
                      {isEn ? 'Ready. Press Run (Ctrl+Enter) to execute locally in 0ms.' : '준비 완료. 실행(Ctrl+Enter)을 눌러 0ms 로컬로 실행하세요.'}
                    </div>
                  )}
                </div>
              )}

              {activeBottomTab === 'tests' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: isSuccess
                          ? 'rgba(16, 185, 129, 0.16)'
                          : isErrorShown
                            ? 'rgba(239, 68, 68, 0.16)'
                            : 'rgba(148, 163, 184, 0.14)',
                        color: isSuccess ? '#34d399' : isErrorShown ? '#f87171' : '#94a3b8',
                        fontWeight: 800,
                      }}
                    >
                      {isSuccess ? 'PASSED 1/1' : isErrorShown ? 'FAILED 0/1' : 'PENDING'}
                    </span>
                    <span style={{ color: '#94a3b8' }}>Case #1 (Stdout &amp; Constraints)</span>
                  </div>
                  {!isQuiz && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      <div style={{ background: '#141414', border: '1px solid #2b2b2b', borderRadius: '6px', padding: '8px 10px' }}>
                        <div style={{ fontSize: '0.68rem', color: '#34d399', marginBottom: '4px' }}>EXPECTED</div>
                        <pre style={{ margin: 0, color: '#a7f3d0', whiteSpace: 'pre-wrap' }}>
                          {terminalGhostPreview || expectedOut}
                        </pre>
                      </div>
                      <div style={{ background: '#141414', border: '1px solid #2b2b2b', borderRadius: '6px', padding: '8px 10px' }}>
                        <div style={{ fontSize: '0.68rem', color: '#38bdf8', marginBottom: '4px' }}>ACTUAL</div>
                        <pre style={{ margin: 0, color: '#e2e8f0', whiteSpace: 'pre-wrap' }}>
                          {terminalErrorText || terminalOutput || (isEn ? '(not run yet)' : '(미실행)')}
                        </pre>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeBottomTab === 'data' && (
                <div>
                  {inspectorItems.length === 0 ? (
                    <div style={{ fontSize: '0.78rem', color: '#858585' }}>
                      {isEn
                        ? 'Run code containing NumPy arrays or Pandas Series/DataFrame to preview tables and plots.'
                        : 'NumPy 배열이나 Pandas Series/DataFrame이 포함된 코드를 실행하면 표와 그래프가 표시됩니다.'}
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                      {inspectorItems.map((item) => (
                        <div
                          key={item.name}
                          style={{
                            minWidth: '240px',
                            background: '#1e1e1e',
                            border: '1px solid #2b2b2b',
                            borderRadius: '6px',
                            padding: '10px',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.76rem' }}>
                            <strong style={{ color: '#9cdcfe' }}>{item.name}</strong>
                            <span style={{ color: '#38bdf8' }}>
                              {item.kind} {item.shapeLabel}
                            </span>
                          </div>
                          {item.rows && item.rows.length > 0 && (
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.72rem' }}>
                              {item.columns && (
                                <thead>
                                  <tr>
                                    {item.index && <th style={{ textAlign: 'left', padding: '3px 6px', borderBottom: '1px solid #3c3c3c', color: '#858585' }} />}
                                    {item.columns.map((c) => (
                                      <th
                                        key={c}
                                        style={{ textAlign: 'left', padding: '3px 6px', borderBottom: '1px solid #3c3c3c', color: '#dcdcaa' }}
                                      >
                                        {c}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                              )}
                              <tbody>
                                {item.rows.map((r, rIdx) => (
                                  <tr key={rIdx}>
                                    {item.index && (
                                      <td style={{ padding: '3px 6px', borderBottom: '1px solid #252526', color: '#858585' }}>
                                        {item.index[rIdx]}
                                      </td>
                                    )}
                                    {r.map((cell, cIdx) => (
                                      <td key={cIdx} style={{ padding: '3px 6px', borderBottom: '1px solid #252526', color: '#e2e8f0' }}>
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          )}
                          {item.flatNumbers && <NumericSparkline numbers={item.flatNumbers} accent={trackColor} />}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeBottomTab === 'problems' && (
                <div style={{ fontSize: '0.8rem' }}>
                  {terminalErrorText ? (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        padding: '8px 10px',
                        borderRadius: '6px',
                        background: 'rgba(239, 68, 68, 0.12)',
                        border: '1px solid rgba(239, 68, 68, 0.35)',
                        color: '#fca5a5',
                      }}
                    >
                      <AlertCircle size={15} color="#f87171" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <div>
                        <div style={{ fontWeight: 700, marginBottom: '2px' }}>main.py</div>
                        <div>{terminalErrorText}</div>
                      </div>
                    </div>
                  ) : (
                    <div style={{ color: '#858585' }}>
                      {isEn ? 'No problems have been detected in the workspace.' : '발견된 구문/실행 오류가 없습니다.'}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* 3. VS CODE STATUS BAR (24px) */}
      <footer
        data-testid="vscode-status-bar"
        style={{
          height: '24px',
          background: isSuccess ? '#15803d' : isErrorShown ? '#b91c1c' : '#007acc',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px',
          fontSize: '0.70rem',
          fontFamily: 'var(--font-mono)',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 700 }}>
            <GitBranch size={12} />
            main
          </span>
          <span>{courseSlug}</span>
          <span>Problems: {terminalErrorText ? 1 : 0}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
            <Zap size={11} />
            0ms Local PyData
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span>
            Step {currentStepIndex + 1}/{totalQuestions}
          </span>
          <span>UTF-8</span>
          <span>Python 3.12 (NumPy / Pandas)</span>
        </div>
      </footer>
    </div>
  );
}
