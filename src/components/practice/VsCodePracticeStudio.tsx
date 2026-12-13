'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  FileCode2,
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
  X,
  Zap,
} from 'lucide-react';
import type { PracticeQuestion, PracticeRound, WorkspaceFile } from '@/lib/practiceTypes';
import { extractInspectorItems, type PyDataInspectorItem } from '@/lib/pyDataModules';
import { buildQuestionWorkspaceFiles, getWorkspaceFileKind } from '@/lib/workspaceFiles';
import TypingStage, { tokenizePythonLines, VSCODE_DARK_PLUS } from '@/components/practice/TypingStage';
import WorkspaceFilePeek, { getFileKindMeta } from '@/components/practice/WorkspaceFilePeek';

export type CheatSheetItem = string | { code: string; minLevel?: number };

export interface IdeStudioConfig {
  mainFile: string;
  syntaxLanguage: 'python' | 'c' | 'javascript' | 'html' | 'css';
  runCommand: string;
  runtimeLabel: string;
  trackBadgeKo: string;
  trackBadgeEn: string;
  trackColor: string;
  showDataTab: boolean;
  cheatSheetTitle: string;
  cheatSheet: Array<{ title: string; items: CheatSheetItem[] }>;
}

const PY_BIGDATA_CHEAT: Array<{ title: string; items: CheatSheetItem[] }> = [
  {
    title: 'NumPy 1D',
    items: [
      { code: 'import numpy as np / np.array([...])', minLevel: 1 },
      { code: 'arr.ndim / .size / .shape / .dtype / .tolist()', minLevel: 1 },
      { code: 'np.zeros() / np.ones() / np.full() / np.arange() / np.linspace()', minLevel: 2 },
      { code: 'arr[i] / arr[a:b] / arr[arr >= v]', minLevel: 3 },
      { code: 'arr.sum() / .mean() / .min() / .max() / np.sqrt()', minLevel: 4 },
    ],
  },
  {
    title: '2D & Matrix Ops',
    items: [
      { code: 'arr.reshape(r, c) / arr.flatten() / arr.T', minLevel: 6 },
      { code: 'arr.sum(axis=0|1) / .mean(axis=0|1) / .std() / .var()', minLevel: 7 },
      { code: 'A @ B / np.dot(a, b) / np.where(cond, x, y)', minLevel: 8 },
      { code: 'np.argmax() / np.argmin() / np.sort() / np.argsort()', minLevel: 9 },
      { code: 'np.clip() / np.vstack() / np.hstack() / np.concatenate()', minLevel: 10 },
    ],
  },
  {
    title: 'Pandas Series & DataFrame',
    items: [
      { code: 'import pandas as pd / pd.Series([...], index=[...])', minLevel: 12 },
      { code: "pd.DataFrame({...}) / pd.read_csv('data/scores.csv')", minLevel: 13 },
      { code: 'df.shape / df.columns / df.head() / df[col]', minLevel: 13 },
      { code: 'df.loc[row, col] / df.iloc[i, j]', minLevel: 14 },
      { code: 'df[(c1) & (c2)] / df[(c1) | (c2)] / .isin([...])', minLevel: 15 },
    ],
  },
  {
    title: 'Clean & Aggregate',
    items: [
      { code: "df['new'] = ... / df.sort_values() / .reset_index(drop=True)", minLevel: 17 },
      { code: 'df.drop(columns=[...]) / df.rename(columns={...})', minLevel: 18 },
      { code: 'df.isna().sum() / df.fillna() / df.dropna()', minLevel: 19 },
      { code: 'df.groupby(col)[val].mean() / .value_counts() / .nunique()', minLevel: 20 },
      { code: 'pd.merge() / pd.concat(..., ignore_index=True)', minLevel: 21 },
      { code: "pd.get_dummies(..., dtype=int) / df['col'].astype(int)", minLevel: 22 },
    ],
  },
];

const PY_AI_CHEAT: Array<{ title: string; items: CheatSheetItem[] }> = [
  {
    title: 'Linear & Tensor',
    items: [
      { code: 'np.dot(x, w) + b / x.shape', minLevel: 1 },
      { code: 'X @ W + b / X.T', minLevel: 2 },
      { code: '(X - min_v) / (max_v - min_v) & (X - mean_v) / std_v', minLevel: 3 },
      { code: 'X[:split], X[split:] / np.eye(k)[labels].astype(int)', minLevel: 4 },
    ],
  },
  {
    title: 'Regression & Gradient',
    items: [
      { code: 'def predict(x, w, b): / residual = y_pred - y', minLevel: 6 },
      { code: 'np.mean((y_pred - y) ** 2) / np.mean(np.abs(y_pred - y))', minLevel: 7 },
      { code: 'dw, db / w = w - lr * dw', minLevel: 8 },
      { code: 'for epoch in range(epochs):', minLevel: 9 },
    ],
  },
  {
    title: 'Classification & NN',
    items: [
      { code: '1 / (1 + np.exp(-z)) / (prob >= 0.5).astype(int)', minLevel: 11 },
      { code: 'np.clip(p, eps, 1 - eps) / -np.mean(y * np.log(p) + ...)', minLevel: 12 },
      { code: 'TP / FP / TN / FN · accuracy / precision / recall', minLevel: 13 },
      { code: 'np.where(z >= 0, 1, 0) / np.maximum(0, z)', minLevel: 14 },
      { code: 'exp_z / np.sum(exp_z, axis=1, keepdims=True) / np.argmax(probs, axis=1)', minLevel: 15 },
      { code: 'a1 = np.maximum(0, X @ W1 + b1) / probs = softmax(a1 @ W2 + b2)', minLevel: 16 },
    ],
  },
];

const PY_DEEPLEARNING_CHEAT: Array<{ title: string; items: CheatSheetItem[] }> = [
  {
    title: 'Backpropagation',
    items: [
      { code: 'dx = dout * y / dy = dout * x', minLevel: 1 },
      { code: 'dW = X.T @ dZ / db = np.sum(dZ, axis=0) / dX = dZ @ W.T', minLevel: 2 },
      { code: 'dout * (z > 0) / dout * s * (1 - s)', minLevel: 3 },
      { code: '-np.mean(np.sum(y * np.log(p), axis=1)) / (probs - y_oh) / n', minLevel: 4 },
      { code: 'dH = dZ2 @ W2.T / dZ1 = dH * (Z1 > 0)', minLevel: 5 },
    ],
  },
  {
    title: 'Regularization & Optimizers',
    items: [
      { code: '0.5 * lam * np.sum(W ** 2) / dW + lam * W', minLevel: 7 },
      { code: 'out = h * mask / keep_prob', minLevel: 8 },
      { code: 'v = beta * v + dw / w = w - lr * v', minLevel: 9 },
      { code: 'v = b2 * v + (1 - b2) * (dw ** 2) / w - lr * dw / (np.sqrt(v) + eps)', minLevel: 10 },
      { code: 'm = b1 * m + (1 - b1) * dw / m_hat, v_hat', minLevel: 11 },
    ],
  },
  {
    title: 'CNN & Attention',
    items: [
      { code: 'np.pad(img, 1) / np.sum(patch * kernel) + bias', minLevel: 13 },
      { code: 'np.max(patch) / feat.flatten() / feat.reshape(1, -1)', minLevel: 14 },
      { code: 'scores = (Q @ K.T) / np.sqrt(d_k) / attn @ V', minLevel: 15 },
      { code: 'np.where(mask == 1, scores, -1e9)', minLevel: 16 },
      { code: 'out = x + fx / (x - mean) / np.sqrt(var + eps)', minLevel: 17 },
    ],
  },
];

export const IDE_STUDIO_PRESETS: Record<string, IdeStudioConfig> = {
  'py-bigdata': {
    mainFile: 'main.py',
    syntaxLanguage: 'python',
    runCommand: 'python main.py',
    runtimeLabel: 'Python 3.12 (NumPy / Pandas)',
    trackBadgeKo: '파이썬 빅데이터',
    trackBadgeEn: 'PYTHON BIG DATA',
    trackColor: '#0284c7',
    showDataTab: true,
    cheatSheetTitle: 'NUMPY / PANDAS CHEAT SHEET',
    cheatSheet: PY_BIGDATA_CHEAT,
  },
  'py-ai': {
    mainFile: 'main.py',
    syntaxLanguage: 'python',
    runCommand: 'python main.py',
    runtimeLabel: 'Python 3.12 (NumPy / AI)',
    trackBadgeKo: '파이썬 인공지능',
    trackBadgeEn: 'PYTHON AI',
    trackColor: '#9333ea',
    showDataTab: true,
    cheatSheetTitle: 'PY-AI API CHEAT SHEET',
    cheatSheet: PY_AI_CHEAT,
  },
  'py-deeplearning': {
    mainFile: 'main.py',
    syntaxLanguage: 'python',
    runCommand: 'python main.py',
    runtimeLabel: 'Python 3.12 (Deep Learning)',
    trackBadgeKo: '파이썬 딥러닝',
    trackBadgeEn: 'PYTHON DEEP LEARNING',
    trackColor: '#ec4899',
    showDataTab: true,
    cheatSheetTitle: 'DEEP LEARNING CHEAT SHEET',
    cheatSheet: PY_DEEPLEARNING_CHEAT,
  },
  'py-advanced': {
    mainFile: 'main.py',
    syntaxLanguage: 'python',
    runCommand: 'python main.py',
    runtimeLabel: 'Python 3.12',
    trackBadgeKo: '파이썬 어드밴스',
    trackBadgeEn: 'PYTHON ADVANCED',
    trackColor: '#2563eb',
    showDataTab: false,
    cheatSheetTitle: 'PYTHON ADVANCED CHEAT SHEET',
    cheatSheet: [
      { title: 'OOP & Inheritance', items: ['class Child(Parent):', 'super().__init__(...)', '@property / @staticmethod'] },
      { title: 'Functional & Context', items: ['*args, **kwargs', 'yield value', 'with open(path) as f:'] },
    ],
  },
  'py-algo': {
    mainFile: 'main.py',
    syntaxLanguage: 'python',
    runCommand: 'python main.py',
    runtimeLabel: 'Python 3.12',
    trackBadgeKo: '파이썬 알고리즘',
    trackBadgeEn: 'PYTHON ALGO',
    trackColor: '#0ea5e9',
    showDataTab: false,
    cheatSheetTitle: 'ALGORITHMS CHEAT SHEET',
    cheatSheet: [
      { title: 'Input & Search', items: ['sys.stdin / input().split()', 'sorted(arr, key=...)', 'bisect / two-pointer'] },
      { title: 'Graph & DP', items: ['collections.deque', 'dp = [0] * (n + 1)', 'visited = [False] * n'] },
    ],
  },
  'c-datastruct': {
    mainFile: 'main.c',
    syntaxLanguage: 'c',
    runCommand: 'gcc main.c -o main && ./main',
    runtimeLabel: 'GCC C99',
    trackBadgeKo: 'C 자료구조',
    trackBadgeEn: 'C DATA STRUCT',
    trackColor: '#0891b2',
    showDataTab: false,
    cheatSheetTitle: 'C POINTER / STRUCT SHEET',
    cheatSheet: [
      { title: 'Pointers & Memory', items: ['int *p = &x;', 'malloc(sizeof(Node))', 'free(ptr)'] },
      { title: 'Struct & Node', items: ['typedef struct Node { ... } Node;', 'node->next'] },
    ],
  },
  'js-async': {
    mainFile: 'main.js',
    syntaxLanguage: 'javascript',
    runCommand: 'node main.js',
    runtimeLabel: 'Node.js 20',
    trackBadgeKo: 'JS 비동기 심화',
    trackBadgeEn: 'JS ASYNC',
    trackColor: '#d97706',
    showDataTab: false,
    cheatSheetTitle: 'ASYNC JS CHEAT SHEET',
    cheatSheet: [
      { title: 'Promise & Async', items: ['async function run()', 'await Promise.all([...])', 'try { ... } catch (err) {}'] },
    ],
  },
  ts: {
    mainFile: 'main.ts',
    syntaxLanguage: 'javascript',
    runCommand: 'npx tsx main.ts',
    runtimeLabel: 'TypeScript 5',
    trackBadgeKo: 'TypeScript',
    trackBadgeEn: 'TYPESCRIPT',
    trackColor: '#2563eb',
    showDataTab: false,
    cheatSheetTitle: 'TYPESCRIPT CHEAT SHEET',
    cheatSheet: [
      { title: 'Types & Generics', items: ['interface Item { id: number }', 'type Result<T> = ...', 'Record<string, unknown>'] },
    ],
  },
  node: {
    mainFile: 'server.js',
    syntaxLanguage: 'javascript',
    runCommand: 'node server.js',
    runtimeLabel: 'Node.js 20',
    trackBadgeKo: 'Node.js 서버',
    trackBadgeEn: 'NODE.JS',
    trackColor: '#16a34a',
    showDataTab: false,
    cheatSheetTitle: 'NODE.JS CHEAT SHEET',
    cheatSheet: [
      { title: 'FS & HTTP', items: ['fs.readFileSync(path, "utf8")', 'JSON.parse(raw)', 'http.createServer(...)'] },
    ],
  },
  'default-python': {
    mainFile: 'main.py',
    syntaxLanguage: 'python',
    runCommand: 'python main.py',
    runtimeLabel: 'Python 3.12',
    trackBadgeKo: 'PYTHON IDE',
    trackBadgeEn: 'PYTHON IDE',
    trackColor: '#0284c7',
    showDataTab: false,
    cheatSheetTitle: 'PYTHON CHEAT SHEET',
    cheatSheet: PY_BIGDATA_CHEAT,
  },
  'default-c': {
    mainFile: 'main.c',
    syntaxLanguage: 'c',
    runCommand: 'gcc main.c -o main && ./main',
    runtimeLabel: 'GCC C99',
    trackBadgeKo: 'C IDE',
    trackBadgeEn: 'C IDE',
    trackColor: '#0891b2',
    showDataTab: false,
    cheatSheetTitle: 'C CHEAT SHEET',
    cheatSheet: [
      { title: 'Standard I/O', items: ['#include <stdio.h>', 'scanf("%d", &n);', 'printf("%d\\n", n);'] },
    ],
  },
  'default-javascript': {
    mainFile: 'main.js',
    syntaxLanguage: 'javascript',
    runCommand: 'node main.js',
    runtimeLabel: 'Node.js 20',
    trackBadgeKo: 'JS IDE',
    trackBadgeEn: 'JS IDE',
    trackColor: '#ca8a04',
    showDataTab: false,
    cheatSheetTitle: 'JAVASCRIPT CHEAT SHEET',
    cheatSheet: [
      { title: 'ES Basics', items: ['const data = JSON.parse(raw)', 'arr.map().filter()', 'console.log(result)'] },
    ],
  },
};

export function resolveIdePreset(courseSlug: string, language?: string): IdeStudioConfig {
  const key = (courseSlug || '').trim().toLowerCase();
  if (IDE_STUDIO_PRESETS[key]) return IDE_STUDIO_PRESETS[key];
  const fallbackKey = `default-${(language || 'python').trim().toLowerCase()}`;
  return IDE_STUDIO_PRESETS[fallbackKey] || IDE_STUDIO_PRESETS['default-python'];
}

export interface VsCodePracticeStudioProps {
  courseSlug: string;
  trackBadge?: string;
  trackColor?: string;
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
  hasConceptMotion?: boolean;
  onOpenConcept?: () => void;
}

type SidebarView = 'explorer' | 'reference';

function getKindMeta(kind: PracticeQuestion['kind'], isQuiz: boolean, isEn: boolean) {
  if (isQuiz || kind === 'predict_output') {
    return {
      label: isEn ? 'PREDICT' : '결과 예측',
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
    label: isEn ? 'CODE' : '코드 작성',
    bg: 'rgba(16, 185, 129, 0.16)',
    border: 'rgba(16, 185, 129, 0.45)',
    color: '#34d399',
  };
}

function NumericSparkline({ numbers, accent }: { numbers: number[]; accent: string }) {
  if (numbers.length < 2) return null;
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  const span = max - min || 1;
  const w = 240;
  const h = 52;
  const pad = 6;
  const pts = numbers.map((v, i) => {
    const x = pad + (i / (numbers.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / span) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  return (
    <div style={{ marginTop: '6px' }}>
      <div style={{ fontSize: '0.66rem', color: '#858585', marginBottom: '3px' }}>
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
          return <circle key={i} cx={x} cy={y} r="2.4" fill={accent} />;
        })}
      </svg>
    </div>
  );
}

function MatrixHeatmap({
  matrix,
  accent,
  truncated = false,
}: {
  matrix: number[][];
  accent: string;
  truncated?: boolean;
}) {
  const flat = matrix.flat();
  if (flat.length === 0) return null;
  const min = Math.min(...flat);
  const max = Math.max(...flat);
  const rawSpan = max - min;
  const isPink = accent.toLowerCase() === '#ec4899';

  return (
    <div data-testid="vscode-matrix-heatmap" style={{ marginTop: '4px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: '#858585', marginBottom: '4px' }}>
        <span>{truncated ? '2D Heatmap (8×8 preview)' : '2D Heatmap'}</span>
        <span>
          min {Number(min.toFixed(2))} · max {Number(max.toFixed(2))}
        </span>
      </div>
      <div style={{ display: 'inline-flex', flexDirection: 'column', gap: '3px', background: '#141414', padding: '6px', borderRadius: '5px', border: '1px solid #2b2b2b', maxWidth: '100%', overflowX: 'auto' }}>
        {matrix.map((row, rIdx) => (
          <div key={rIdx} style={{ display: 'flex', gap: '3px' }}>
            {row.map((val, cIdx) => {
              const t = rawSpan === 0 ? 0.5 : (val - min) / rawSpan;
              const alpha = 0.14 + t * 0.72;
              const bg = isPink
                ? `rgba(236, 72, 153, ${alpha.toFixed(2)})`
                : `rgba(14, 165, 233, ${alpha.toFixed(2)})`;
              const displayVal = Number.isInteger(val) ? String(val) : Number(val.toFixed(2)).toString();
              return (
                <div
                  key={cIdx}
                  title={`[${rIdx}, ${cIdx}] = ${val}`}
                  style={{
                    minWidth: '34px',
                    height: '24px',
                    padding: '0 4px',
                    borderRadius: '3px',
                    background: bg,
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    color: t > 0.45 ? '#ffffff' : '#cbd5e1',
                  }}
                >
                  {displayVal}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

interface TreeEntry {
  folder: string;
  files: WorkspaceFile[];
}

function groupWorkspaceFiles(files: WorkspaceFile[]): { rootFiles: WorkspaceFile[]; folders: TreeEntry[] } {
  const rootFiles: WorkspaceFile[] = [];
  const folderMap = new Map<string, WorkspaceFile[]>();

  for (const f of files) {
    const slashIdx = f.path.indexOf('/');
    if (slashIdx === -1) {
      rootFiles.push(f);
    } else {
      const folder = f.path.slice(0, slashIdx);
      const list = folderMap.get(folder) || [];
      list.push(f);
      folderMap.set(folder, list);
    }
  }

  return {
    rootFiles,
    folders: Array.from(folderMap.entries()).map(([folder, list]) => ({ folder, files: list })),
  };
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
  hasConceptMotion = false,
  onOpenConcept,
}: VsCodePracticeStudioProps) {
  const preset = useMemo(
    () => resolveIdePreset(courseSlug, round?.language),
    [courseSlug, round?.language]
  );
  const resolvedBadge = trackBadge || (isEn ? preset.trackBadgeEn : preset.trackBadgeKo);
  const resolvedColor = trackColor || preset.trackColor;

  const isQuiz = currentQuestion.type === 'quiz' || currentQuestion.kind === 'predict_output';
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSidebar, setActiveSidebar] = useState<SidebarView>('explorer');
  const [editorPaneRatio, setEditorPaneRatio] = useState(50);
  const [dataPaneRatio, setDataPaneRatio] = useState(44);
  const [showHint, setShowHint] = useState(false);
  const [openTabs, setOpenTabs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string>(preset.mainFile);
  const [terminalCleared, setTerminalCleared] = useState(false);
  const [editorResetNonce, setEditorResetNonce] = useState(0);

  const dragModeRef = useRef<'col' | 'row' | null>(null);
  const workspaceRowRef = useRef<HTMLDivElement | null>(null);
  const rightPaneRef = useRef<HTMLDivElement | null>(null);
  const editorHostRef = useRef<HTMLDivElement | null>(null);
  const hintContainerRef = useRef<HTMLDivElement | null>(null);

  const onRunRef = useRef(onRun);
  useEffect(() => {
    onRunRef.current = onRun;
  }, [onRun]);

  const workspaceFiles = useMemo(
    () => buildQuestionWorkspaceFiles(round, currentQuestion),
    [round, currentQuestion]
  );
  const hasInputFile = useMemo(
    () => workspaceFiles.some((f) => f.path === 'input.txt'),
    [workspaceFiles]
  );
  const { rootFiles, folders } = useMemo(
    () => groupWorkspaceFiles(workspaceFiles),
    [workspaceFiles]
  );
  const isViewingMain = activeTab === preset.mainFile;
  const activeTabFile = useMemo(
    () => (!isViewingMain ? workspaceFiles.find((f) => f.path === activeTab) ?? null : null),
    [isViewingMain, activeTab, workspaceFiles]
  );

  const inspectorItems = useMemo<PyDataInspectorItem[]>(
    () => extractInspectorItems(runtimeMemory),
    [runtimeMemory]
  );

  const unlockedCheatGroups = useMemo(() => {
    return preset.cheatSheet
      .map((grp) => {
        const items = grp.items
          .map((item) =>
            typeof item === 'string'
              ? { code: item, minLevel: 1 }
              : { code: item.code, minLevel: item.minLevel ?? 1 }
          )
          .filter((item) => item.minLevel <= levelNum);
        return { title: grp.title, items };
      })
      .filter((grp) => grp.items.length > 0);
  }, [preset.cheatSheet, levelNum]);

  const hasNewCheatItem = useMemo(
    () => unlockedCheatGroups.some((grp) => grp.items.some((item) => item.minLevel === levelNum)),
    [unlockedCheatGroups, levelNum]
  );

  const currentLevelCheatItems = useMemo(
    () =>
      unlockedCheatGroups.flatMap((grp) =>
        grp.items.filter((item) => item.minLevel === levelNum).map((item) => item.code)
      ),
    [unlockedCheatGroups, levelNum]
  );

  const focusEditorInput = useCallback(() => {
    const host = editorHostRef.current;
    if (!host) return;
    const focusTarget = host.querySelector<HTMLElement>(
      'textarea, input, [contenteditable="true"], [tabindex]'
    );
    focusTarget?.focus();
  }, []);

  const selectMainTab = useCallback(() => {
    setActiveTab(preset.mainFile);
    requestAnimationFrame(() => focusEditorInput());
  }, [preset.mainFile, focusEditorInput]);

  const openFileTab = useCallback((filePath: string) => {
    setOpenTabs((prev) => (prev.includes(filePath) ? prev : [...prev, filePath]));
    setActiveTab(filePath);
  }, []);

  const closeFileTab = useCallback(
    (filePath: string) => {
      const idx = openTabs.indexOf(filePath);
      if (idx === -1) return;
      const nextTabs = openTabs.filter((p) => p !== filePath);
      setOpenTabs(nextTabs);
      if (activeTab === filePath) {
        const fallbackTab = nextTabs[idx - 1] ?? nextTabs[0] ?? preset.mainFile;
        setActiveTab(fallbackTab);
        if (fallbackTab === preset.mainFile) {
          requestAnimationFrame(() => focusEditorInput());
        }
      }
    },
    [openTabs, activeTab, preset.mainFile, focusEditorInput]
  );

  // Reset transient overlays cleanly when switching step or level (keep open tabs if files still exist)
  useEffect(() => {
    setShowHint(false);
    setTerminalCleared(false);
  }, [currentStepIndex, levelNum]);

  // Keep open tabs & active tab valid across steps / preset changes
  useEffect(() => {
    const validPaths = new Set(workspaceFiles.map((f) => f.path));
    setOpenTabs((prev) => prev.filter((p) => validPaths.has(p)));
    setActiveTab((prev) => {
      if (prev === preset.mainFile || validPaths.has(prev)) return prev;
      return preset.mainFile;
    });
  }, [workspaceFiles, preset.mainFile]);

  // Show new output or errors immediately in Terminal
  useEffect(() => {
    if (terminalErrorText || terminalOutput) {
      setTerminalCleared(false);
    }
  }, [terminalErrorText, terminalOutput]);

  // Global IDE keyboard shortcuts: Ctrl+B (Sidebar), Ctrl+Enter (Always run main file), Esc (Close hint or return to main tab)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setSidebarOpen((prev) => !prev);
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (e.defaultPrevented) return;
        e.preventDefault();
        if (!isQuiz && !isExecuting) {
          onRunRef.current();
        }
      } else if (e.key === 'Escape') {
        if (showHint) {
          e.preventDefault();
          setShowHint(false);
        } else if (!isViewingMain) {
          e.preventDefault();
          selectMainTab();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isQuiz, isExecuting, showHint, isViewingMain, selectMainTab]);

  // Draggable column splitter (center editor <-> right data/terminal) and row splitter (data <-> terminal)
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (dragModeRef.current === 'col' && workspaceRowRef.current) {
        const rect = workspaceRowRef.current.getBoundingClientRect();
        if (rect.width > 0) {
          const pct = ((e.clientX - rect.left) / rect.width) * 100;
          setEditorPaneRatio(Math.max(30, Math.min(70, pct)));
        }
      } else if (dragModeRef.current === 'row' && rightPaneRef.current) {
        const rect = rightPaneRef.current.getBoundingClientRect();
        if (rect.height > 0) {
          const pct = ((e.clientY - rect.top) / rect.height) * 100;
          setDataPaneRatio(Math.max(22, Math.min(72, pct)));
        }
      }
    };
    const onMouseUp = () => {
      dragModeRef.current = null;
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
  const conceptDesc = isEn
    ? round.description_en || round.description_ko || cleanTitle
    : round.description_ko || round.description_en || cleanTitle;
  const expectedOut = (currentQuestion.testCases?.[0]?.expectedOutput || currentQuestion.expectedOutput || '').trim();
  const promptText = isEn ? currentQuestion.prompt_en || currentQuestion.prompt_ko : currentQuestion.prompt_ko;
  const hintText = isEn ? currentQuestion.hint_en || currentQuestion.hint_ko : currentQuestion.hint_ko;
  const displayRunCmd = hasInputFile ? `${preset.runCommand} < input.txt` : preset.runCommand;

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

  const renderExplorerFileRow = (file: WorkspaceFile, nested: boolean) => {
    const kind = getWorkspaceFileKind(file.path);
    const meta = getFileKindMeta(kind, isEn);
    const Icon = meta.Icon;
    const isActive = activeTab === file.path;
    const displayName = nested ? file.path.slice(file.path.indexOf('/') + 1) : file.path;
    return (
      <button
        key={file.path}
        type="button"
        data-testid={`vscode-explorer-file-${file.path}`}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => openFileTab(file.path)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '6px',
          width: '100%',
          padding: '4px 7px',
          paddingLeft: nested ? '18px' : '7px',
          borderRadius: '4px',
          border: 'none',
          background: isActive ? '#2a2d2e' : 'transparent',
          color: isActive ? '#ffffff' : '#cccccc',
          fontSize: '0.75rem',
          fontFamily: 'var(--font-mono)',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
          <Icon size={13} color={meta.color} style={{ flexShrink: 0 }} />
          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{displayName}</span>
        </span>
        <span
          style={{
            fontSize: '0.6rem',
            fontWeight: 700,
            color: meta.color,
            background: meta.bg,
            border: `1px solid ${meta.border}`,
            borderRadius: '3px',
            padding: '0 4px',
            flexShrink: 0,
            fontFamily: 'var(--font-sans)',
          }}
        >
          {meta.label}
        </span>
      </button>
    );
  };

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
      {/* 1. COMPACT VS CODE HEADER (42px — no duplicate Run button) */}
      <header
        style={{
          height: '42px',
          background: '#181818',
          borderBottom: '1px solid #2b2b2b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px',
          flexShrink: 0,
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
          <Link
            href={`/practice/${courseSlug}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '3px 9px',
              borderRadius: '5px',
              background: '#252526',
              border: '1px solid #3c3c3c',
              color: '#d4d4d4',
              fontSize: '0.76rem',
              fontWeight: 700,
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <ArrowLeft size={13} />
            <span>{isEn ? 'Syllabus' : '나가기'}</span>
          </Link>

          <span
            style={{
              padding: '2px 7px',
              borderRadius: '4px',
              background: resolvedColor,
              color: '#ffffff',
              fontSize: '0.68rem',
              fontWeight: 800,
              letterSpacing: '0.03em',
              flexShrink: 0,
            }}
          >
            {resolvedBadge}
          </span>

          <span
            style={{
              padding: '2px 7px',
              borderRadius: '4px',
              background: 'rgba(0, 122, 204, 0.22)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              color: '#38bdf8',
              fontSize: '0.72rem',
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
        </div>

        {/* Right Controls: Concept Motion, Hearts, SFX, Step Navigator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          {hasConceptMotion && onOpenConcept && (
            <button
              type="button"
              data-testid="vscode-concept-btn"
              onClick={onOpenConcept}
              title={isEn ? 'View Concept Guide' : '핵심 개념 시각화 보기'}
              style={{
                height: '28px',
                padding: '0 9px',
                borderRadius: '5px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                background: 'rgba(56, 189, 248, 0.14)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                color: '#7dd3fc',
                fontSize: '0.72rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <Play size={11} />
              <span>{isEn ? 'Concept' : '개념 보기'}</span>
            </button>
          )}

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
                fontSize: '0.73rem',
                fontWeight: 800,
                color: '#fda4af',
                animation: isHeartShaking ? 'shake 0.4s ease' : undefined,
              }}
            >
              <Heart size={12} fill="#ef4444" color="#ef4444" />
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
              width: '28px',
              height: '28px',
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
            {practiceSfxEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
          </button>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '2px',
              padding: '2px 5px',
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
                width: '22px',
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
              <ChevronLeft size={14} />
            </button>
            <span
              data-testid="vscode-step-counter"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: '24px',
                padding: '0 6px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                fontWeight: 800,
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
                width: '22px',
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
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </header>

      {/* 2. MAIN WORKBENCH BODY (Activity Bar 44px + Explorer 215px + Right Column with Mission Bar / Editor / Bottom Panel) */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', overflow: 'hidden' }}>
        {/* Activity Bar (44px) */}
        <aside
          data-testid="vscode-activity-bar"
          style={{
            width: '44px',
            background: '#181818',
            borderRight: '1px solid #2b2b2b',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '6px 0',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '100%' }}>
            {(
              [
                { id: 'explorer' as const, icon: Files, title: isEn ? 'Explorer & Guide' : '탐색기 및 학습 설명' },
                { id: 'reference' as const, icon: BookOpen, title: isEn ? 'API Cheat Sheet' : '핵심 문법 요약' },
              ] as Array<{ id: SidebarView; icon: typeof Files; title: string }>
            ).map((btn) => {
              const Icon = btn.icon;
              const active = sidebarOpen && activeSidebar === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  title={btn.title}
                  onMouseDown={(e) => e.preventDefault()}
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
                    height: '40px',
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
                  <Icon size={19} />
                  {btn.id === 'reference' && hasNewCheatItem && !active && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '7px',
                        right: '8px',
                        width: '6px',
                        height: '6px',
                        borderRadius: '999px',
                        background: '#34d399',
                        boxShadow: '0 0 6px rgba(52, 211, 153, 0.8)',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            data-testid="vscode-sidebar-toggle"
            title={isEn ? 'Toggle Sidebar (Ctrl+B)' : '사이드바 접기/펼치기 (Ctrl+B)'}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setSidebarOpen((p) => !p)}
            style={{
              width: '34px',
              height: '34px',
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
            {sidebarOpen ? <PanelLeftClose size={17} /> : <PanelLeftOpen size={17} />}
          </button>
        </aside>

        {/* Collapsible Left Sidebar (256px) */}
        {sidebarOpen && (
          <aside
            data-testid="vscode-sidebar"
            style={{
              width: '256px',
              background: '#181818',
              borderRight: '1px solid #2b2b2b',
              display: 'flex',
              flexDirection: 'column',
              minHeight: 0,
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            {activeSidebar === 'explorer' && (
              <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
                {/* Upper 50%: Explorer File Tree */}
                <div
                  style={{
                    flex: '1 1 50%',
                    minHeight: 0,
                    overflowY: 'auto',
                    padding: '10px 10px 8px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.66rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: '#858585',
                      padding: '0 4px',
                    }}
                  >
                    EXPLORER
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '3px 4px',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      color: '#e2e8f0',
                    }}
                  >
                    <FolderOpen size={14} color="#38bdf8" />
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {courseSlug}/lv{String(levelNum).padStart(2, '0')}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', paddingLeft: '6px' }}>
                    {/* Editable primary source file */}
                    <button
                      type="button"
                      data-testid={`vscode-explorer-file-${preset.mainFile}`}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={selectMainTab}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '6px',
                        width: '100%',
                        padding: '4px 7px',
                        borderRadius: '4px',
                        border: 'none',
                        background: isViewingMain ? '#2a2d2e' : 'transparent',
                        color: isViewingMain ? '#ffffff' : '#cccccc',
                        fontSize: '0.76rem',
                        fontFamily: 'var(--font-mono)',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                        <FileCode2 size={13} color="#38bdf8" style={{ flexShrink: 0 }} />
                        <span>{preset.mainFile}</span>
                      </span>
                      <span style={{ fontSize: '0.68rem', color: '#38bdf8' }} title={isEn ? 'Editable' : '편집 가능'}>
                        ✏️
                      </span>
                    </button>

                    {/* Folders & nested workspace files (e.g. data/*.csv) */}
                    {folders.map((grp) => (
                      <div key={grp.folder} style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginTop: '2px' }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '3px 7px',
                            fontSize: '0.73rem',
                            fontFamily: 'var(--font-mono)',
                            color: '#94a3b8',
                          }}
                        >
                          <FolderOpen size={12} color="#34d399" />
                          <span>{grp.folder}/</span>
                        </div>
                        {grp.files.map((f) => renderExplorerFileRow(f, true))}
                      </div>
                    ))}

                    {/* Root read-only files (input.txt, config.json, utils.py, etc.) */}
                    {rootFiles.map((f) => renderExplorerFileRow(f, false))}
                  </div>
                </div>

                {/* Lower 50%: Level Concept Explanation */}
                <div
                  data-testid="vscode-explorer-guide"
                  style={{
                    flex: '1 1 50%',
                    minHeight: 0,
                    overflowY: 'auto',
                    padding: '12px 10px 10px',
                    borderTop: '1px solid #2b2b2b',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <div
                    style={{
                      padding: '10px',
                      borderRadius: '6px',
                      background: '#1e1e1e',
                      border: '1px solid #2b2b2b',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        color: '#38bdf8',
                        letterSpacing: '0.04em',
                        marginBottom: '5px',
                      }}
                    >
                      {isEn ? `LV.${levelNum} GUIDE` : `Lv.${levelNum} 학습 설명`}
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '0.76rem',
                        lineHeight: 1.55,
                        color: '#cbd5e1',
                        wordBreak: 'keep-all',
                      }}
                    >
                      {conceptDesc}
                    </p>

                    {currentLevelCheatItems.length > 0 && (
                      <div
                        data-testid="vscode-explorer-key-syntax"
                        style={{
                          marginTop: '9px',
                          paddingTop: '8px',
                          borderTop: '1px solid #2b2b2b',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '4px',
                        }}
                      >
                        <div
                          style={{
                            fontSize: '0.65rem',
                            fontWeight: 800,
                            color: '#34d399',
                            letterSpacing: '0.04em',
                          }}
                        >
                          {isEn ? 'KEY SYNTAX' : '핵심 문법'}
                        </div>
                        {currentLevelCheatItems.map((code) => (
                          <code
                            key={code}
                            style={{
                              display: 'block',
                              padding: '4px 6px',
                              borderRadius: '4px',
                              background: '#141414',
                              border: '1px solid #262626',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.69rem',
                              lineHeight: 1.45,
                              color: '#d4d4d4',
                              whiteSpace: 'pre-wrap',
                              wordBreak: 'break-word',
                              overflowWrap: 'anywhere',
                            }}
                          >
                            {code}
                          </code>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeSidebar === 'reference' && (
              <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                  <span style={{ fontSize: '0.68rem', fontWeight: 800, letterSpacing: '0.06em', color: '#858585' }}>
                    {preset.cheatSheetTitle}
                  </span>
                  <span
                    style={{
                      fontSize: '0.64rem',
                      fontWeight: 700,
                      color: '#38bdf8',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {isEn ? `Up to Lv.${levelNum}` : `Lv.${levelNum} 누적 해금`}
                  </span>
                </div>
                {unlockedCheatGroups.map((grp) => (
                  <div
                    key={grp.title}
                    style={{
                      padding: '8px',
                      borderRadius: '6px',
                      background: '#1e1e1e',
                      border: '1px solid #2b2b2b',
                      minWidth: 0,
                    }}
                  >
                    <div style={{ fontSize: '0.73rem', fontWeight: 800, color: '#38bdf8', marginBottom: '5px' }}>
                      {grp.title}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {grp.items.map((item) => {
                        const isNewItem = item.minLevel === levelNum;
                        return (
                          <div
                            key={item.code}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              justifyContent: 'space-between',
                              gap: '6px',
                              background: '#141414',
                              padding: '4px 6px',
                              borderRadius: '4px',
                              border: isNewItem ? '1px solid rgba(52, 211, 153, 0.32)' : '1px solid transparent',
                            }}
                          >
                            <code
                              style={{
                                display: 'block',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.7rem',
                                lineHeight: 1.45,
                                color: '#d4d4d4',
                                whiteSpace: 'pre-wrap',
                                wordBreak: 'break-word',
                                overflowWrap: 'anywhere',
                                minWidth: 0,
                                flex: 1,
                              }}
                            >
                              {item.code}
                            </code>
                            {isNewItem && (
                              <span
                                style={{
                                  flexShrink: 0,
                                  padding: '1px 4px',
                                  borderRadius: '3px',
                                  background: 'rgba(16, 185, 129, 0.18)',
                                  border: '1px solid rgba(52, 211, 153, 0.45)',
                                  color: '#34d399',
                                  fontSize: '0.58rem',
                                  fontWeight: 800,
                                  lineHeight: 1.25,
                                  marginTop: '1px',
                                }}
                              >
                                NEW
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </aside>
        )}

        {/* Right Main Column: Pinned Mission Bar (Option 1-B) + Editor/Side-Peek (Option 2-B) + Integrated Panel */}
        <section
          style={{
            flex: 1,
            minWidth: 0,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            background: '#1e1e1e',
            overflow: 'hidden',
          }}
        >
          {/* PINNED MISSION BAR (Step Type Badge + Prompt + Hover Hint Button) */}
          <div
            data-testid="vscode-mission-bar"
            style={{
              position: 'relative',
              zIndex: 30,
              background: '#1a202c',
              borderBottom: '1px solid #2d3748',
              padding: '9px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: 1 }}>
              <span
                style={{
                  padding: '2px 8px',
                  borderRadius: '4px',
                  background: kindMeta.bg,
                  border: `1px solid ${kindMeta.border}`,
                  color: kindMeta.color,
                  fontSize: '0.69rem',
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                {kindMeta.label}
              </span>

              <p
                data-testid="vscode-mission-prompt"
                style={{
                  margin: 0,
                  fontSize: '0.92rem',
                  lineHeight: 1.45,
                  color: '#f8fafc',
                  fontWeight: 600,
                  minWidth: 0,
                }}
              >
                {promptText}
              </p>
            </div>

            {hintText && (
              <div
                ref={hintContainerRef}
                style={{ position: 'relative', flexShrink: 0 }}
                onMouseEnter={() => setShowHint(true)}
                onMouseLeave={() => setShowHint(false)}
              >
                <button
                  type="button"
                  data-testid="vscode-hint-btn"
                  onMouseDown={(e) => e.preventDefault()}
                  onFocus={() => setShowHint(true)}
                  onBlur={() => setShowHint(false)}
                  onClick={() => setShowHint((p) => !p)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '0 12px',
                    height: '30px',
                    borderRadius: '8px',
                    background: showHint ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255, 255, 255, 0.08)',
                    border: showHint ? '1px solid #f59e0b' : '1px solid rgba(255, 255, 255, 0.15)',
                    color: showHint ? '#fbbf24' : '#e2e8f0',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Lightbulb size={14} color={showHint ? '#fbbf24' : '#94a3b8'} />
                  <span>{isEn ? 'Hint' : '도움말'}</span>
                </button>

                {showHint && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '100%',
                      right: 0,
                      paddingTop: '8px',
                      zIndex: 100,
                    }}
                  >
                    <div
                      data-testid="vscode-hint-popover"
                      style={{
                        width: '380px',
                        maxWidth: 'calc(100vw - 48px)',
                        padding: '14px 16px',
                        background: 'rgba(15, 23, 42, 0.97)',
                        border: '1px solid rgba(245, 158, 11, 0.45)',
                        borderRadius: '12px',
                        boxShadow: '0 16px 36px rgba(0, 0, 0, 0.7), 0 0 20px rgba(245, 158, 11, 0.15)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: '#fbbf24',
                          fontWeight: 800,
                          fontSize: '0.86rem',
                          borderBottom: '1px solid rgba(245, 158, 11, 0.2)',
                          paddingBottom: '8px',
                        }}
                      >
                        <Lightbulb size={16} color="#fbbf24" />
                        <span>{isEn ? 'Hint' : '도움말'}</span>
                      </div>
                      <div
                        style={{
                          color: '#fef3c7',
                          fontFamily: 'var(--font-prompt)',
                          fontSize: '0.85rem',
                          lineHeight: 1.55,
                          whiteSpace: 'pre-wrap',
                          wordBreak: 'keep-all',
                        }}
                      >
                        {hintText}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Split Workbench Row: Center Code/File Tabs | Right DATA + TERMINAL */}
          <div
            ref={workspaceRowRef}
            style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'row', overflow: 'hidden' }}
          >
            {/* CENTER PANE: Multi-Tab Code Typing & Read-Only Workspace File Viewer */}
            <div
              style={{
                width: `calc(${editorPaneRatio}% - 2.5px)`,
                minWidth: '300px',
                minHeight: 0,
                display: 'flex',
                flexDirection: 'column',
                background: '#1e1e1e',
                flexShrink: 0,
                overflow: 'hidden',
              }}
            >
              {/* Editor Tab Bar (34px — multi-tab strip + action buttons) */}
              <div
                style={{
                  height: '34px',
                  background: '#181818',
                  borderBottom: '1px solid #2b2b2b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingRight: '12px',
                  gap: '8px',
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    height: '100%',
                    minWidth: 0,
                    flex: 1,
                    overflowX: 'auto',
                  }}
                >
                  <button
                    type="button"
                    data-testid="vscode-tab-main"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={selectMainTab}
                    style={{
                      height: '100%',
                      padding: '0 14px',
                      border: 'none',
                      borderRight: '1px solid #2b2b2b',
                      borderTop: `2px solid ${isViewingMain ? (isSuccess ? '#10b981' : '#38bdf8') : 'transparent'}`,
                      background: isViewingMain ? '#1e1e1e' : '#181818',
                      color: isViewingMain ? '#ffffff' : '#94a3b8',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      fontFamily: 'var(--font-mono)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      flexShrink: 0,
                      cursor: 'pointer',
                    }}
                  >
                    <Code2 size={13} color={isViewingMain ? (isSuccess ? '#10b981' : '#38bdf8') : '#64748b'} />
                    <span>{preset.mainFile}</span>
                  </button>

                  {openTabs.map((tabPath) => {
                    const tabMeta = getFileKindMeta(getWorkspaceFileKind(tabPath), isEn);
                    const TabIcon = tabMeta.Icon;
                    const isTabActive = activeTab === tabPath;
                    const shortName = tabPath.includes('/') ? tabPath.slice(tabPath.lastIndexOf('/') + 1) : tabPath;
                    return (
                      <div
                        key={tabPath}
                        role="tab"
                        aria-selected={isTabActive}
                        data-testid={`vscode-tab-${tabPath}`}
                        title={tabPath}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setActiveTab(tabPath)}
                        onAuxClick={(e) => {
                          if (e.button === 1) {
                            e.preventDefault();
                            closeFileTab(tabPath);
                          }
                        }}
                        style={{
                          height: '100%',
                          padding: '0 8px 0 11px',
                          borderRight: '1px solid #2b2b2b',
                          borderTop: `2px solid ${isTabActive ? tabMeta.color : 'transparent'}`,
                          background: isTabActive ? '#1e1e1e' : '#181818',
                          color: isTabActive ? '#ffffff' : '#94a3b8',
                          fontSize: '0.75rem',
                          fontWeight: isTabActive ? 700 : 500,
                          fontFamily: 'var(--font-mono)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          flexShrink: 0,
                          cursor: 'pointer',
                        }}
                      >
                        <TabIcon size={12} color={tabMeta.color} style={{ flexShrink: 0 }} />
                        <span>{shortName}</span>
                        <button
                          type="button"
                          data-testid={`vscode-tab-close-${tabPath}`}
                          aria-label={`Close ${tabPath}`}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={(e) => {
                            e.stopPropagation();
                            closeFileTab(tabPath);
                          }}
                          style={{
                            width: '16px',
                            height: '16px',
                            padding: 0,
                            border: 'none',
                            borderRadius: '3px',
                            background: 'transparent',
                            color: isTabActive ? '#94a3b8' : '#64748b',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          <X size={11} />
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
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
                          height: '24px',
                          padding: '0 8px',
                          borderRadius: '4px',
                          border: '1px solid #3c3c3c',
                          background: '#252526',
                          color: '#cccccc',
                          fontSize: '0.71rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        <RotateCcw size={11} />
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
                          gap: '5px',
                          height: '24px',
                          padding: '0 10px',
                          borderRadius: '4px',
                          border: '1px solid rgba(16, 185, 129, 0.5)',
                          background: isSuccess ? '#15803d' : '#166534',
                          color: '#ffffff',
                          fontSize: '0.73rem',
                          fontWeight: 800,
                          cursor: isExecuting ? 'wait' : 'pointer',
                        }}
                      >
                        <Play size={11} fill="currentColor" />
                        <span>{isEn ? 'Run' : '실행'}</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Active Editor Canvas (NEVER unmounts TypingStage!) */}
              <div
                ref={editorHostRef}
                data-testid="vscode-editor-host"
                style={{
                  flex: 1,
                  minWidth: 0,
                  minHeight: 0,
                  display: isViewingMain ? 'flex' : 'none',
                  flexDirection: 'column',
                  overflow: 'hidden',
                }}
              >
                {isQuiz ? (
                  <div
                    style={{
                      flex: 1,
                      overflowY: 'auto',
                      padding: '16px 22px',
                      background: '#1e1e1e',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '14px',
                    }}
                  >
                    <div
                      style={{
                        background: '#181818',
                        border: '1px solid #2b2b2b',
                        borderRadius: '8px',
                        padding: '12px 14px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.94rem',
                        lineHeight: 1.7,
                      }}
                    >
                      {(currentQuestion.targetCode || '').replace(/\r\n/g, '\n').split('\n').map((line, lIdx) => {
                        const tokens = quizTokenRows[lIdx] || [];
                        return (
                          <div key={lIdx} style={{ display: 'flex', gap: '14px' }}>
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

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '9px' }}>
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
                              padding: '10px 12px',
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
                                width: '21px',
                                height: '21px',
                                minWidth: '21px',
                                borderRadius: '5px',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.75rem',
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
                                fontSize: '0.88rem',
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
                          padding: '8px 16px',
                          borderRadius: '6px',
                          border: 'none',
                          fontWeight: 800,
                          fontSize: '0.84rem',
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
                    codeFontSize="1.02rem"
                    fileName={preset.mainFile}
                    syntaxLanguage={preset.syntaxLanguage}
                    onCodeChange={onCodeChange}
                    onSubmit={onRun}
                    isSuccess={isSuccess}
                    isExecuting={isExecuting}
                    language={language}
                  />
                )}
              </div>

              {!isViewingMain && activeTabFile && (
                <div style={{ flex: 1, minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                  <WorkspaceFilePeek
                    filePath={activeTabFile.path}
                    content={activeTabFile.content}
                    isEn={isEn}
                    onClose={selectMainTab}
                  />
                </div>
              )}
            </div>

            {/* Draggable Vertical Column Splitter (Center Editor <-> Right DATA/TERMINAL) */}
            <div
              role="separator"
              aria-orientation="vertical"
              onMouseDown={() => {
                dragModeRef.current = 'col';
              }}
              style={{
                width: '5px',
                background: '#2b2b2b',
                cursor: 'col-resize',
                flexShrink: 0,
              }}
            />

            {/* RIGHT PANE: Optional Always-Visible DATA (Top) + Integrated TERMINAL (Bottom / Full) */}
            <div
              ref={rightPaneRef}
              style={{
                flex: 1,
                minWidth: '280px',
                minHeight: 0,
                display: 'flex',
                flexDirection: 'column',
                background: '#181818',
                overflow: 'hidden',
              }}
            >
              {preset.showDataTab && (
                <>
                  <div
                    style={{
                      height: `${dataPaneRatio}%`,
                      minHeight: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      overflow: 'hidden',
                      flexShrink: 0,
                    }}
                  >
                    <div
                      data-testid="vscode-data-panel"
                      style={{
                        flex: 1,
                        minHeight: 0,
                        background: '#181818',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          height: '32px',
                          borderBottom: '1px solid #2b2b2b',
                          background: '#181818',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0 10px',
                          flexShrink: 0,
                        }}
                      >
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <Table2 size={13} color="#38bdf8" />
                          <span style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.03em', color: '#e2e8f0' }}>
                            DATA
                          </span>
                          {inspectorItems.length > 0 && (
                            <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#38bdf8' }}>
                              ({inspectorItems.length})
                            </span>
                          )}
                        </div>
                        <span style={{ fontSize: '0.66rem', color: '#6e7681' }}>NumPy · Pandas</span>
                      </div>

                      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '10px 12px', fontFamily: 'var(--font-mono)' }}>
                        {inspectorItems.length === 0 ? (
                          <div style={{ fontSize: '0.76rem', color: '#858585' }}>
                            {isEn
                              ? 'Run code containing NumPy arrays or Pandas Series/DataFrame to preview tables and plots.'
                              : 'NumPy 배열이나 Pandas Series/DataFrame이 포함된 코드를 실행하면 표와 그래프가 표시됩니다.'}
                          </div>
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {inspectorItems.map((item) => (
                              <div
                                key={item.name}
                                style={{
                                  background: '#1e1e1e',
                                  border: '1px solid #2b2b2b',
                                  borderRadius: '6px',
                                  padding: '9px',
                                }}
                              >
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.74rem' }}>
                                  <strong style={{ color: '#9cdcfe' }}>{item.name}</strong>
                                  <span style={{ color: '#38bdf8' }}>
                                    {item.kind} {item.shapeLabel}
                                  </span>
                                </div>
                                {courseSlug === 'py-deeplearning' && item.kind === 'ndarray' && item.matrix2d && item.matrix2d.length > 0 ? (
                                  <MatrixHeatmap
                                    matrix={item.matrix2d}
                                    accent={resolvedColor}
                                    truncated={item.matrix2dTruncated}
                                  />
                                ) : (
                                  <>
                                    {item.rows && item.rows.length > 0 && (
                                      <div style={{ overflowX: 'auto' }}>
                                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.71rem' }}>
                                          {item.columns && (
                                            <thead>
                                              <tr>
                                                {item.index && <th style={{ textAlign: 'left', padding: '3px 6px', borderBottom: '1px solid #3c3c3c', color: '#858585' }} />}
                                                {item.columns.map((c, colIdx) => (
                                                  <th
                                                    key={`${c}-${colIdx}`}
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
                                      </div>
                                    )}
                                    {item.flatNumbers && <NumericSparkline numbers={item.flatNumbers} accent={resolvedColor} />}
                                  </>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    role="separator"
                    aria-orientation="horizontal"
                    onMouseDown={() => {
                      dragModeRef.current = 'row';
                    }}
                    style={{
                      height: '5px',
                      background: '#2b2b2b',
                      cursor: 'row-resize',
                      flexShrink: 0,
                    }}
                  />
                </>
              )}

              {/* Integrated Terminal Panel (Always visible) */}
              <div
                data-testid="vscode-bottom-panel"
                style={{
                  flex: 1,
                  minHeight: 0,
                  background: '#181818',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '32px',
                    borderBottom: '1px solid #2b2b2b',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 10px',
                    flexShrink: 0,
                  }}
                >
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#ffffff', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.03em' }}>
                    <TerminalIcon size={12} />
                    <span>TERMINAL</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                    {terminalErrorText && (
                      <span
                        style={{
                          padding: '1px 6px',
                          borderRadius: '4px',
                          background: 'rgba(239, 68, 68, 0.16)',
                          border: '1px solid rgba(239, 68, 68, 0.4)',
                          color: '#f87171',
                          fontSize: '0.65rem',
                          fontWeight: 800,
                        }}
                      >
                        Error
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setTerminalCleared(true)}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: '#858585',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      Clear
                    </button>
                  </div>
                </div>

                {/* Terminal Content */}
                <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '10px 12px', fontFamily: 'var(--font-mono)' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', lineHeight: 1.5 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', flexWrap: 'wrap' }}>
                      <div data-testid="vscode-terminal-cmd" style={{ color: '#6a9955', wordBreak: 'break-all' }}>
                        student@typingcode:~/{courseSlug}$ <span style={{ color: '#e2e8f0' }}>{displayRunCmd}</span>
                      </div>
                      {hasInputFile && (
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => openFileTab('input.txt')}
                          style={{
                            padding: '1px 7px',
                            borderRadius: '4px',
                            border: '1px solid rgba(245, 158, 11, 0.35)',
                            background: 'rgba(245, 158, 11, 0.12)',
                            color: '#fbbf24',
                            fontSize: '0.67rem',
                            fontFamily: 'var(--font-sans)',
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          {isEn ? 'Auto stdin: input.txt' : '자동 입력: input.txt 열기'}
                        </button>
                      )}
                    </div>

                    {(() => {
                      const ghostPreview = !isQuiz ? terminalGhostPreview || expectedOut : '';
                      const hasLiveOutput = !terminalCleared && Boolean(terminalOutput || terminalErrorText);
                      if (hasLiveOutput) {
                        return (
                          <div>
                            {terminalOutput && (
                              <pre
                                style={{
                                  margin: 0,
                                  color: '#f8fafc',
                                  fontSize: '0.84rem',
                                  lineHeight: 1.6,
                                  whiteSpace: 'pre-wrap',
                                  wordBreak: 'break-word',
                                }}
                              >
                                {terminalOutput}
                              </pre>
                            )}
                            {terminalErrorText && (
                              <pre
                                style={{
                                  margin: terminalOutput ? '6px 0 0' : 0,
                                  color: '#f87171',
                                  fontSize: '0.84rem',
                                  lineHeight: 1.6,
                                  whiteSpace: 'pre-wrap',
                                  wordBreak: 'break-word',
                                }}
                              >
                                {terminalErrorText}
                              </pre>
                            )}
                          </div>
                        );
                      }
                      if (ghostPreview) {
                        return (
                          <pre
                            data-testid="vscode-terminal-ghost"
                            style={{
                              margin: 0,
                              color: 'rgba(226, 232, 240, 0.34)',
                              fontSize: '0.84rem',
                              lineHeight: 1.6,
                              whiteSpace: 'pre-wrap',
                              wordBreak: 'break-word',
                              userSelect: 'none',
                            }}
                          >
                            {ghostPreview}
                          </pre>
                        );
                      }
                      return (
                        <div style={{ color: '#6e7681', fontSize: '0.75rem' }}>
                          {isQuiz
                            ? isEn
                              ? 'Select the predicted output on the left and click Check Answer.'
                              : '왼쪽 보기에서 예상 출력 결과를 고른 뒤 정답 확인을 누르세요.'
                            : isEn
                              ? 'Ready. Press Run (Ctrl+Enter) to execute locally in 0ms.'
                              : '준비 완료. 실행(Ctrl+Enter)을 눌러 0ms 로컬로 실행하세요.'}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 3. VS CODE STATUS BAR (24px — Muted Dark Neutral) */}
      <footer
        data-testid="vscode-status-bar"
        style={{
          height: '24px',
          background: isSuccess ? '#13241c' : isErrorShown ? '#261417' : '#181818',
          borderTop: isSuccess
            ? '1px solid rgba(16, 185, 129, 0.35)'
            : isErrorShown
              ? '1px solid rgba(239, 68, 68, 0.35)'
              : '1px solid #2b2b2b',
          color: isSuccess ? '#86efac' : isErrorShown ? '#fca5a5' : '#9ca3af',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px',
          fontSize: '0.69rem',
          fontFamily: 'var(--font-mono)',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontWeight: 700,
              color: isSuccess ? '#86efac' : isErrorShown ? '#fca5a5' : '#cbd5e1',
            }}
          >
            <GitBranch size={11} />
            main
          </span>
          <span>{courseSlug}</span>
          <span>Problems: {terminalErrorText ? 1 : 0}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
            <Zap size={10} />
            0ms Local VFS
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span>
            Step {currentStepIndex + 1}/{totalQuestions}
          </span>
          <span>UTF-8</span>
          <span>{preset.runtimeLabel}</span>
        </div>
      </footer>
    </div>
  );
}
