'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  FileCode2,
  Files,
  FolderOpen,
  GitBranch,
  Heart,
  Lightbulb,
  Lock,
  Monitor,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  RotateCcw,
  Smartphone,
  Sparkles,
  Tablet,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import type { PracticeQuestion, PracticeRound } from '@/lib/practiceTypes';
import { buildQuestionWorkspaceFiles } from '@/lib/workspaceFiles';
import {
  VisualQuizChoicePreview,
  isVisualQuizChoice,
  parseVisualQuizChoice,
} from '@/components/practice/VisualQuizChoicePreview';
import WebPreview, { type ViewportSize, VIEWPORT_PRESETS } from '@/components/WebPreview';
import { findHighlightedHtmlLines } from '@/components/practice/HtmlReferencePanel';
import TypingStage, {
  tokenizeCssLines,
  tokenizeHtmlLines,
  tokenizeJsLines,
  VSCODE_DARK_PLUS,
} from '@/components/practice/TypingStage';

export type WebCheatSheetItem = { code: string; minLevel: number };

export interface WebStudioFileSpec {
  name: string;
  lang: 'html' | 'css' | 'javascript' | 'jsx';
  mode: 'readonly' | 'edit';
}

export interface WebStudioConfig {
  courseSlug: string;
  badgeLabelKo: string;
  badgeLabelEn: string;
  accentColor: string;
  runtimeLabel: string;
  files: WebStudioFileSpec[];
  editorLayout: 'html_above_css' | 'single_html' | 'multi_file_tabs';
  enableTailwind: boolean;
  showViewportToggle: boolean;
  autoViewportByStep: boolean;
  showConsole: boolean;
  allowScripts: boolean;
  debounceMs: number;
  cheatSheetTitle: string;
  cheatSheet: Array<{ title: string; items: WebCheatSheetItem[] }>;
}

const WEB_CSS_CHEAT: Array<{ title: string; items: WebCheatSheetItem[] }> = [
  {
    title: 'Selectors & Text',
    items: [
      { code: 'tag { } / .class { } / #id { }', minLevel: 1 },
      { code: 'color / background-color', minLevel: 2 },
      { code: 'font-size / font-weight / font-family', minLevel: 3 },
      { code: 'line-height / text-align / text-decoration', minLevel: 4 },
    ],
  },
  {
    title: 'Box Model & Visual',
    items: [
      { code: 'padding / margin (top right bottom left)', minLevel: 6 },
      { code: 'border / border-radius', minLevel: 7 },
      { code: 'width / height / box-sizing: border-box', minLevel: 8 },
      { code: 'box-shadow / opacity', minLevel: 9 },
    ],
  },
  {
    title: 'Display & Position',
    items: [
      { code: 'display: block | inline | inline-block', minLevel: 11 },
      { code: 'position: relative | absolute / top / left', minLevel: 12 },
      { code: 'position: fixed | sticky / z-index', minLevel: 13 },
      { code: 'overflow: hidden | auto / :hover / :focus', minLevel: 14 },
    ],
  },
  {
    title: 'Flexbox Layout',
    items: [
      { code: 'display: flex / flex-direction: row | column', minLevel: 16 },
      { code: 'justify-content / align-items', minLevel: 17 },
      { code: 'flex-wrap: wrap / gap', minLevel: 18 },
      { code: 'flex-grow / align-self', minLevel: 19 },
    ],
  },
  {
    title: 'Grid Layout',
    items: [
      { code: 'display: grid / grid-template-columns', minLevel: 21 },
      { code: 'gap / grid-template-rows', minLevel: 22 },
      { code: 'grid-column: span 2 / grid-row', minLevel: 23 },
      { code: 'repeat(auto-fit, minmax(160px, 1fr))', minLevel: 24 },
    ],
  },
];

const WEB_TAILWIND_CHEAT: Array<{ title: string; items: WebCheatSheetItem[] }> = [
  {
    title: 'Spacing & Typography',
    items: [
      { code: 'p-4 / px-4 py-2 / m-4 / space-y-2', minLevel: 1 },
      { code: 'text-sm | text-xl / font-bold / text-center', minLevel: 2 },
      { code: 'bg-sky-500 / text-white / text-slate-700', minLevel: 3 },
      { code: 'border / rounded-lg / shadow-md', minLevel: 4 },
    ],
  },
  {
    title: 'Flex & Grid Utilities',
    items: [
      { code: 'flex flex-col | flex-row / items-center / justify-between / gap-4', minLevel: 6 },
      { code: 'grid grid-cols-2 | grid-cols-3 / col-span-2 / gap-4', minLevel: 7 },
      { code: 'w-full / max-w-md / mx-auto', minLevel: 8 },
      { code: 'flex items-center justify-between / rounded-xl', minLevel: 9 },
    ],
  },
  {
    title: 'Responsive & States',
    items: [
      { code: 'sm: / md: / lg: (e.g. md:grid-cols-2 lg:grid-cols-3)', minLevel: 11 },
      { code: 'hover:bg-... / focus:ring-2 / active:scale-95', minLevel: 12 },
      { code: 'dark:bg-slate-900 / transition duration-200', minLevel: 13 },
      { code: 'grid md:grid-cols-3 gap-4 / hover:shadow-lg', minLevel: 14 },
    ],
  },
];

const WEB_RESPONSIVE_CHEAT: Array<{ title: string; items: WebCheatSheetItem[] }> = [
  {
    title: 'Fluid Units & Media Queries',
    items: [
      { code: '% / rem / vw / vh', minLevel: 1 },
      { code: 'max-width / clamp(min, preferred, max)', minLevel: 2 },
      { code: '@media (min-width: 768px) { ... }', minLevel: 3 },
      { code: 'grid-template-columns / flex-direction inside @media', minLevel: 4 },
    ],
  },
  {
    title: 'CSS Variables & Dark Theme',
    items: [
      { code: ':root { --primary: #3b82f6; } / var(--primary)', minLevel: 6 },
      { code: 'var(--bg, #ffffff) / .dark { --bg: #0f172a; }', minLevel: 7 },
      { code: '@media (prefers-color-scheme: dark) { ... }', minLevel: 8 },
      { code: 'aspect-ratio: 16 / 9 / clamp() spacing', minLevel: 9 },
    ],
  },
  {
    title: 'Transitions & Motion',
    items: [
      { code: 'transition: all 0.2s ease', minLevel: 11 },
      { code: 'transform: translateY(-4px) scale(1.03) rotate(5deg)', minLevel: 12 },
      { code: '@keyframes name { from {} to {} } / animation:', minLevel: 13 },
      { code: '@media (prefers-reduced-motion: reduce) { ... }', minLevel: 14 },
    ],
  },
];

const WEB_INTERACTIVE_CHEAT: Array<{ title: string; items: WebCheatSheetItem[] }> = [
  {
    title: 'Events & DOM State',
    items: [
      { code: "el.addEventListener('click', () => { ... }) / el.textContent", minLevel: 1 },
      { code: "el.classList.toggle('dark') / .add() / .remove() / .contains()", minLevel: 2 },
      { code: "el.style.width = '50%' / el.setAttribute() / btn.disabled = true", minLevel: 3 },
      { code: 'event.target.dataset.color / event.target.textContent', minLevel: 4 },
    ],
  },
  {
    title: 'Interactive UI Patterns',
    items: [
      { code: "document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'))", minLevel: 6 },
      { code: "btn.nextElementSibling.classList.toggle('open') / aria-expanded", minLevel: 7 },
      { code: "document.addEventListener('keydown', (e) => { if (e.key === 'Escape') ... })", minLevel: 8 },
      { code: 'e.stopPropagation() / menu.contains(e.target)', minLevel: 9 },
    ],
  },
  {
    title: 'Forms & Live Validation',
    items: [
      { code: "input.addEventListener('input', () => { input.value.trim().length })", minLevel: 11 },
      { code: "form.addEventListener('submit', (e) => { e.preventDefault(); ... })", minLevel: 12 },
      { code: "box.checked / Number(select.value) / addEventListener('change', ...)", minLevel: 13 },
    ],
  },
  {
    title: 'Dynamic Lists & Storage',
    items: [
      { code: "const li = document.createElement('li'); list.appendChild(li);", minLevel: 15 },
      { code: "const item = e.target.closest('li'); item.remove();", minLevel: 16 },
      { code: "text.toLowerCase().includes(q) / el.classList.toggle('hidden', !match)", minLevel: 17 },
      { code: "localStorage.setItem(k, JSON.stringify(v)) / JSON.parse(localStorage.getItem(k))", minLevel: 18 },
    ],
  },
];

export const WEB_STUDIO_PRESETS: Record<string, WebStudioConfig> = {
  'web-css': {
    courseSlug: 'web-css',
    badgeLabelKo: 'CSS 레이아웃',
    badgeLabelEn: 'CSS3 Layout',
    accentColor: '#3b82f6',
    runtimeLabel: 'CSS3 + HTML5',
    files: [
      { name: 'index.html', lang: 'html', mode: 'readonly' },
      { name: 'style.css', lang: 'css', mode: 'edit' },
    ],
    editorLayout: 'html_above_css',
    enableTailwind: false,
    showViewportToggle: true,
    autoViewportByStep: false,
    showConsole: false,
    allowScripts: false,
    debounceMs: 150,
    cheatSheetTitle: 'CSS3 CHEAT SHEET',
    cheatSheet: WEB_CSS_CHEAT,
  },
  'web-tailwind': {
    courseSlug: 'web-tailwind',
    badgeLabelKo: 'Tailwind CSS',
    badgeLabelEn: 'Tailwind CSS',
    accentColor: '#06b6d4',
    runtimeLabel: 'Tailwind CSS v3',
    files: [{ name: 'index.html', lang: 'html', mode: 'edit' }],
    editorLayout: 'single_html',
    enableTailwind: true,
    showViewportToggle: true,
    autoViewportByStep: false,
    showConsole: false,
    allowScripts: false,
    debounceMs: 150,
    cheatSheetTitle: 'TAILWIND CHEAT SHEET',
    cheatSheet: WEB_TAILWIND_CHEAT,
  },
  'web-responsive': {
    courseSlug: 'web-responsive',
    badgeLabelKo: '반응형 웹 UI',
    badgeLabelEn: 'Responsive UI',
    accentColor: '#8b5cf6',
    runtimeLabel: 'Responsive CSS3',
    files: [
      { name: 'index.html', lang: 'html', mode: 'readonly' },
      { name: 'style.css', lang: 'css', mode: 'edit' },
    ],
    editorLayout: 'html_above_css',
    enableTailwind: false,
    showViewportToggle: true,
    autoViewportByStep: true,
    showConsole: false,
    allowScripts: false,
    debounceMs: 150,
    cheatSheetTitle: 'RESPONSIVE CSS SHEET',
    cheatSheet: WEB_RESPONSIVE_CHEAT,
  },
  'web-interactive': {
    courseSlug: 'web-interactive',
    badgeLabelKo: '웹 인터랙션',
    badgeLabelEn: 'Web Interactive',
    accentColor: '#ec4899',
    runtimeLabel: 'JS + DOM',
    files: [
      { name: 'index.html', lang: 'html', mode: 'readonly' },
      { name: 'style.css', lang: 'css', mode: 'readonly' },
      { name: 'script.js', lang: 'javascript', mode: 'edit' },
    ],
    editorLayout: 'multi_file_tabs',
    enableTailwind: false,
    showViewportToggle: true,
    autoViewportByStep: false,
    showConsole: true,
    allowScripts: true,
    debounceMs: 350,
    cheatSheetTitle: 'WEB INTERACTION SHEET',
    cheatSheet: WEB_INTERACTIVE_CHEAT,
  },
  'web-react': {
    courseSlug: 'web-react',
    badgeLabelKo: 'React UI',
    badgeLabelEn: 'React UI',
    accentColor: '#38bdf8',
    runtimeLabel: 'React JSX',
    files: [
      { name: 'App.jsx', lang: 'jsx', mode: 'edit' },
      { name: 'style.css', lang: 'css', mode: 'readonly' },
    ],
    editorLayout: 'multi_file_tabs',
    enableTailwind: false,
    showViewportToggle: true,
    autoViewportByStep: false,
    showConsole: true,
    allowScripts: true,
    debounceMs: 0,
    cheatSheetTitle: 'REACT UI SHEET',
    cheatSheet: [],
  },
};

export interface WebPracticeStudioProps {
  courseSlug: string;
  levelNum: number;
  round: PracticeRound;
  currentStepIndex: number;
  totalQuestions: number;
  currentQuestion: PracticeQuestion;
  initialCode: string;
  terminalErrorText: string;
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
  isStepUnlocked: (idx: number) => boolean;
  sessionMaxStep: number;
  isLevelAlreadyCleared: boolean;
  isLocalServer: boolean;
  isGameOver: boolean;
  onCodeChange: (nextCode: string) => void;
  onRun: () => void;
  onReset: () => void;
  isEn: boolean;
  language: 'ko' | 'en';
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

function getFileVisualMeta(file: WebStudioFileSpec) {
  if (file.lang === 'html') {
    return { color: '#f97316', bg: 'rgba(249, 115, 22, 0.14)', border: 'rgba(249, 115, 22, 0.35)' };
  }
  if (file.lang === 'css') {
    return { color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.14)', border: 'rgba(56, 189, 248, 0.35)' };
  }
  if (file.lang === 'javascript') {
    return { color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.14)', border: 'rgba(251, 191, 36, 0.35)' };
  }
  return { color: '#22d3ee', bg: 'rgba(34, 211, 238, 0.14)', border: 'rgba(34, 211, 238, 0.35)' };
}

function detectRecommendedViewport(q: PracticeQuestion): ViewportSize | null {
  const code = `${q.targetCode || ''}\n${q.templateCode || ''}`;
  const text = `${q.prompt_ko || ''} ${q.prompt_en || ''}`.toLowerCase();

  if (/@media[^{]*\b(992|1024|1200|1280)px/i.test(code) || /데스크톱|desktop|1024px|1200px/.test(text)) {
    return 'desktop';
  }
  if (/@media[^{]*\b(640|768)px/i.test(code) || /태블릿|tablet|768px/.test(text)) {
    return 'tablet';
  }
  if (/@media[^{]*max-width\s*:\s*(480|576|600|767)px/i.test(code) || /모바일|mobile|375px|스마트폰/.test(text)) {
    return 'mobile';
  }
  if (/@media/i.test(code)) {
    return 'tablet';
  }
  return null;
}

function getTokenColor(type: string): string {
  switch (type) {
    case 'keyword':
      return VSCODE_DARK_PLUS.keyword;
    case 'constant':
      return VSCODE_DARK_PLUS.constant;
    case 'builtin':
      return VSCODE_DARK_PLUS.builtin;
    case 'string':
      return VSCODE_DARK_PLUS.string;
    case 'number':
      return VSCODE_DARK_PLUS.number;
    case 'comment':
      return VSCODE_DARK_PLUS.comment;
    case 'attribute':
      return VSCODE_DARK_PLUS.attribute;
    case 'bracket':
      return VSCODE_DARK_PLUS.bracket;
    case 'operator':
      return VSCODE_DARK_PLUS.operator;
    default:
      return '#d4d4d4';
  }
}

function renderCodePreviewLines(
  code: string,
  syntaxLang: 'html' | 'css' | 'javascript',
  highlightedLines?: Set<number>
) {
  const lines = (code || '').replace(/\r\n/g, '\n').split('\n');
  const tokenized =
    syntaxLang === 'css'
      ? tokenizeCssLines(lines)
      : syntaxLang === 'javascript'
        ? tokenizeJsLines(lines)
        : tokenizeHtmlLines(lines);

  return lines.map((line, lineIdx) => {
    const tokens = tokenized[lineIdx] || [];
    const isHighlighted = Boolean(highlightedLines?.has(lineIdx));
    const spans: React.ReactNode[] = [];
    let cursor = 0;

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (tok.start > cursor) {
        spans.push(
          <span key={`p-${lineIdx}-${cursor}`} style={{ color: '#d4d4d4' }}>
            {line.slice(cursor, tok.start)}
          </span>
        );
      }
      spans.push(
        <span key={`t-${lineIdx}-${i}`} style={{ color: getTokenColor(tok.type) }}>
          {tok.text}
        </span>
      );
      cursor = tok.end;
    }
    if (cursor < line.length) {
      spans.push(
        <span key={`e-${lineIdx}`} style={{ color: '#d4d4d4' }}>
          {line.slice(cursor)}
        </span>
      );
    }

    return (
      <div
        key={lineIdx}
        style={{
          display: 'flex',
          lineHeight: 1.65,
          padding: '0 8px 0 4px',
          borderLeft: isHighlighted ? '2px solid #38bdf8' : '2px solid transparent',
          background: isHighlighted ? 'rgba(56, 189, 248, 0.12)' : 'transparent',
        }}
      >
        <span
          style={{
            width: '28px',
            flexShrink: 0,
            textAlign: 'right',
            paddingRight: '10px',
            color: isHighlighted ? '#7dd3fc' : '#555555',
            fontSize: '0.75rem',
            userSelect: 'none',
          }}
        >
          {lineIdx + 1}
        </span>
        <span style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
          {spans.length > 0 ? spans : ' '}
        </span>
      </div>
    );
  });
}

export default function WebPracticeStudio({
  courseSlug,
  levelNum,
  round,
  currentStepIndex,
  totalQuestions,
  currentQuestion,
  initialCode,
  terminalErrorText,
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
  isStepUnlocked,
  isLocalServer,
  isGameOver,
  onCodeChange,
  onRun,
  onReset,
  isEn,
  language,
  hasConceptMotion = false,
  onOpenConcept,
}: WebPracticeStudioProps) {
  const config = WEB_STUDIO_PRESETS[courseSlug] || WEB_STUDIO_PRESETS['web-css'];
  const isQuiz = currentQuestion.type === 'quiz' || currentQuestion.kind === 'predict_output';
  const kindMeta = getKindMeta(currentQuestion.kind, isQuiz, isEn);

  const editFile = config.files.find((f) => f.mode === 'edit') || config.files[0];
  const readonlyFiles = useMemo(() => config.files.filter((f) => f.mode === 'readonly'), [config.files]);
  const activeFileName = editFile?.name || 'style.css';
  const activeSyntaxLang: 'html' | 'css' | 'javascript' =
    editFile?.lang === 'css' ? 'css' : editFile?.lang === 'javascript' ? 'javascript' : 'html';
  const isCssMode = activeSyntaxLang === 'css';
  const isInteractiveJsMode = activeSyntaxLang === 'javascript';
  const fallbackStarterHtml = '<div class="card"><h1>Preview</h1><p>Sample text</p></div>';
  const starterHtml = (currentQuestion.starterCode || '').trim() || fallbackStarterHtml;
  const workspaceFiles = useMemo(
    () => buildQuestionWorkspaceFiles(round, currentQuestion),
    [round, currentQuestion]
  );
  const starterCss = useMemo(() => {
    const cssFile = workspaceFiles.find((f) => f.path === 'style.css');
    return (
      cssFile?.content ||
      'body { font-family: sans-serif; padding: 16px; }\n.hidden { display: none; }\n.active { background: #3b82f6; color: #fff; }'
    );
  }, [workspaceFiles]);

  // VS Code workbench layout state
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSidebar, setActiveSidebar] = useState<SidebarView>('explorer');
  const [editorPaneRatio, setEditorPaneRatio] = useState(50);
  const [topPreviewRatio, setTopPreviewRatio] = useState(50);
  const [openTabs, setOpenTabs] = useState<string[]>(() => readonlyFiles.map((f) => f.name));
  const [activeTab, setActiveTab] = useState<string>(activeFileName);

  // Preview & execution state
  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [recommendedViewport, setRecommendedViewport] = useState<ViewportSize | null>(null);
  const [scaleInfo, setScaleInfo] = useState<{ virtualWidth: number; scale: number }>({
    virtualWidth: 1024,
    scale: 1,
  });
  const [showHint, setShowHint] = useState<boolean>(false);
  const [resetTick, setResetTick] = useState<number>(0);
  const stepToken = `${round.id}:${currentStepIndex}:${currentQuestion.id}`;
  const [syncedStepToken, setSyncedStepToken] = useState<string>(stepToken);
  const [liveCode, setLiveCode] = useState<string>(initialCode || '');
  const [debouncedCode, setDebouncedCode] = useState<string>(initialCode || '');

  const dragModeRef = useRef<'col' | 'row' | null>(null);
  const workspaceRowRef = useRef<HTMLDivElement | null>(null);
  const rightPaneRef = useRef<HTMLDivElement | null>(null);
  const editorHostRef = useRef<HTMLDivElement | null>(null);
  const hintContainerRef = useRef<HTMLDivElement | null>(null);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const liveCodeRef = useRef<string>(liveCode);
  liveCodeRef.current = liveCode;
  const onRunRef = useRef(onRun);
  onRunRef.current = onRun;

  const isSyncedStep = syncedStepToken === stepToken;
  const effectiveDebouncedCode = isSyncedStep ? debouncedCode : initialCode || '';
  const isViewingMain = activeTab === activeFileName;
  const activeReadonlySpec = useMemo(
    () => (!isViewingMain ? readonlyFiles.find((f) => f.name === activeTab) ?? null : null),
    [isViewingMain, readonlyFiles, activeTab]
  );

  // Cheat sheet cumulative unlock & current-level key syntax
  const unlockedCheatGroups = useMemo(() => {
    return config.cheatSheet
      .map((grp) => ({
        title: grp.title,
        items: grp.items.filter((item) => item.minLevel <= levelNum),
      }))
      .filter((grp) => grp.items.length > 0);
  }, [config.cheatSheet, levelNum]);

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

  const highlightedHtmlLines = useMemo(
    () => findHighlightedHtmlLines(starterHtml, currentQuestion.targetCode || '', isInteractiveJsMode ? 'dom' : 'css'),
    [starterHtml, currentQuestion.targetCode, isInteractiveJsMode]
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
    setActiveTab(activeFileName);
    requestAnimationFrame(() => focusEditorInput());
  }, [activeFileName, focusEditorInput]);

  const openFileTab = useCallback((fileName: string) => {
    setOpenTabs((prev) => (prev.includes(fileName) ? prev : [...prev, fileName]));
    setActiveTab(fileName);
  }, []);

  const closeFileTab = useCallback(
    (fileName: string) => {
      const idx = openTabs.indexOf(fileName);
      if (idx === -1) return;
      const nextTabs = openTabs.filter((p) => p !== fileName);
      setOpenTabs(nextTabs);
      if (activeTab === fileName) {
        const fallbackTab = nextTabs[idx - 1] ?? nextTabs[0] ?? activeFileName;
        setActiveTab(fallbackTab);
        if (fallbackTab === activeFileName) {
          requestAnimationFrame(() => focusEditorInput());
        }
      }
    },
    [openTabs, activeTab, activeFileName, focusEditorInput]
  );

  // Sync tabs when switching course preset
  useEffect(() => {
    setOpenTabs(readonlyFiles.map((f) => f.name));
    setActiveTab(activeFileName);
  }, [courseSlug, activeFileName, readonlyFiles]);

  // Sync step changes
  useEffect(() => {
    const startText = initialCode || '';
    setLiveCode(startText);
    setDebouncedCode(startText);
    setSyncedStepToken(stepToken);
    setShowHint(false);
    setActiveTab(activeFileName);
    setResetTick(0);

    if (config.autoViewportByStep) {
      const rec = detectRecommendedViewport(currentQuestion);
      setRecommendedViewport(rec);
      setViewport(rec ?? 'desktop');
    } else {
      setRecommendedViewport(null);
      setViewport('desktop');
    }
  }, [stepToken, currentQuestion, initialCode, config.autoViewportByStep, activeFileName]);

  // Debounced live preview update for HTML/CSS/Tailwind (150ms)
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    if (config.debounceMs <= 0) return;
    debounceTimerRef.current = setTimeout(() => {
      setDebouncedCode(liveCode);
    }, config.debounceMs);
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [liveCode, config.debounceMs]);

  // Global IDE keyboard shortcuts: Ctrl+B (Sidebar), Ctrl+Enter (Always run), Esc (Close hint or return to main tab)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setSidebarOpen((prev) => !prev);
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (e.defaultPrevented) return;
        e.preventDefault();
        if (!isQuiz && !isExecuting) {
          if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
          setDebouncedCode(liveCodeRef.current);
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

  // Draggable splitters (center editor <-> right preview, and top live <-> bottom target)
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
          setTopPreviewRatio(Math.max(25, Math.min(75, pct)));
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

  const handleStudioCodeChange = useCallback(
    (nextCode: string) => {
      setLiveCode(nextCode);
      onCodeChange(nextCode);
    },
    [onCodeChange]
  );

  const handleResetClick = () => {
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    onReset();
    const startText = initialCode || '';
    setLiveCode(startText);
    setDebouncedCode(startText);
    setResetTick((t) => t + 1);
  };

  const handleRunClick = () => {
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    setDebouncedCode(liveCode);
    onRun();
  };

  const cleanTitle = (isEn ? round.title_en || round.title_ko : round.title_ko).replace(
    /^(?:레벨|Level|Lv\.?)\s*\d+\s*[:·\-]\s*/i,
    ''
  );
  const conceptDesc = isEn
    ? round.description_en || round.description_ko || cleanTitle
    : round.description_ko || round.description_en || cleanTitle;
  const promptText = isEn ? currentQuestion.prompt_en || currentQuestion.prompt_ko : currentQuestion.prompt_ko;
  const hintText = isEn ? currentQuestion.hint_en || currentQuestion.hint_ko : currentQuestion.hint_ko;
  const scalePercent = Math.round(scaleInfo.scale * 100);

  const rawChoices = currentQuestion.choices || [];
  const shuffledQuizIndices = useMemo(() => {
    const valid = quizChoiceOrder.filter((idx) => idx < rawChoices.length);
    for (let i = 0; i < rawChoices.length; i++) {
      if (!valid.includes(i)) valid.push(i);
    }
    return valid;
  }, [quizChoiceOrder, rawChoices.length]);

  const renderPreviewFrame = (kind: 'live' | 'expected') => {
    if (isQuiz && !isSuccess) {
      const selectedVisual =
        kind === 'live' && selectedChoiceIndex !== null
          ? parseVisualQuizChoice(rawChoices[selectedChoiceIndex])
          : null;

      if (selectedVisual?.isVisual) {
        return (
          <WebPreview
            htmlCode={selectedVisual.html}
            enableTailwind={selectedVisual.enableTailwind || config.enableTailwind}
            allowScripts={false}
            viewport={viewport}
            onViewportChange={setViewport}
            virtualScale
            onScaleChange={setScaleInfo}
            theme="light"
            hideHeader
            compact
            title={isEn ? 'Selected Option Preview' : '선택한 보기 크게 보기'}
          />
        );
      }

      const hasVisualQuiz = rawChoices.some(isVisualQuizChoice);
      return (
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            textAlign: 'center',
            color: '#64748b',
            fontSize: '0.78rem',
            fontWeight: 600,
            lineHeight: 1.55,
            background: '#ffffff',
          }}
        >
          {kind === 'live' && hasVisualQuiz
            ? isEn
              ? 'Click any option card on the left to inspect it at full size here.'
              : '왼쪽 보기 카드를 클릭하면 여기에서 크게 미리볼 수 있습니다.'
            : isEn
              ? 'Select an answer on the left and click Check Answer to reveal the preview.'
              : '왼쪽 보기에서 정답을 선택한 뒤 정답 확인을 누르면 화면이 표시됩니다.'}
        </div>
      );
    }

    const codeToPreview =
      kind === 'expected'
        ? currentQuestion.targetCode || ''
        : isQuiz
          ? currentQuestion.targetCode || ''
          : effectiveDebouncedCode;

    return (
      <WebPreview
        htmlCode={isCssMode || isInteractiveJsMode ? starterHtml : codeToPreview}
        cssCode={isCssMode ? codeToPreview : isInteractiveJsMode ? starterCss : undefined}
        jsCode={isInteractiveJsMode ? codeToPreview : undefined}
        enableTailwind={config.enableTailwind}
        allowScripts={config.allowScripts}
        viewport={viewport}
        onViewportChange={setViewport}
        virtualScale
        onScaleChange={kind === 'live' ? setScaleInfo : undefined}
        theme="light"
        hideHeader
        compact
        title={kind === 'live' ? (isEn ? 'Live Preview' : '실행 화면') : isEn ? 'Target Preview' : '목표 화면'}
      />
    );
  };

  return (
    <div
      data-testid="web-practice-studio"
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
      {/* 1. COMPACT VS CODE HEADER (42px) */}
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
              background: config.accentColor,
              color: '#ffffff',
              fontSize: '0.68rem',
              fontWeight: 800,
              letterSpacing: '0.03em',
              flexShrink: 0,
            }}
          >
            {isEn ? config.badgeLabelEn : config.badgeLabelKo}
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
              data-testid="web-studio-concept-btn"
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
              <span suppressHydrationWarning>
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
              data-testid="web-step-counter"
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
              disabled={currentStepIndex >= totalQuestions - 1 || !isStepUnlocked(currentStepIndex + 1)}
              aria-label="Next step"
              style={{
                width: '22px',
                height: '24px',
                border: 'none',
                borderRadius: '4px',
                background: 'transparent',
                color:
                  currentStepIndex < totalQuestions - 1 && isStepUnlocked(currentStepIndex + 1)
                    ? '#d4d4d4'
                    : '#555555',
                cursor:
                  currentStepIndex < totalQuestions - 1 && isStepUnlocked(currentStepIndex + 1)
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

      {/* 2. MAIN WORKBENCH BODY (Activity Bar 44px + Sidebar 256px + Mission Bar / Center Editor / Right Live+Target) */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', overflow: 'hidden' }}>
        {/* Activity Bar (44px) */}
        <aside
          data-testid="web-activity-bar"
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
                { id: 'reference' as const, icon: BookOpen, title: isEn ? 'Syntax Cheat Sheet' : '핵심 문법 요약' },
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
            data-testid="web-sidebar-toggle"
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
            data-testid="web-sidebar"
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
                {/* Upper 50%: Explorer File Tree (HTML & CSS separated as real files) */}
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
                    {config.files.map((file) => {
                      const visual = getFileVisualMeta(file);
                      const isEditable = file.mode === 'edit';
                      const isActive = activeTab === file.name;
                      return (
                        <button
                          key={file.name}
                          type="button"
                          data-testid={`web-explorer-file-${file.name}`}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            if (isEditable) {
                              selectMainTab();
                            } else {
                              openFileTab(file.name);
                            }
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '6px',
                            width: '100%',
                            padding: '4px 7px',
                            borderRadius: '4px',
                            border: 'none',
                            background: isActive ? '#2a2d2e' : 'transparent',
                            color: isActive ? '#ffffff' : '#cccccc',
                            fontSize: '0.76rem',
                            fontFamily: 'var(--font-mono)',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                            <FileCode2 size={13} color={visual.color} style={{ flexShrink: 0 }} />
                            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {file.name}
                            </span>
                          </span>
                          {isEditable ? (
                            <span style={{ fontSize: '0.68rem', color: visual.color }} title={isEn ? 'Editable' : '편집 가능'}>
                              ✏️
                            </span>
                          ) : (
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '2px',
                                fontSize: '0.58rem',
                                fontWeight: 700,
                                color: visual.color,
                                background: visual.bg,
                                border: `1px solid ${visual.border}`,
                                borderRadius: '3px',
                                padding: '0 4px',
                                flexShrink: 0,
                                fontFamily: 'var(--font-sans)',
                              }}
                            >
                              <Lock size={9} />
                              {isEn ? 'READ' : '읽기 전용'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Lower 50%: Level Concept Explanation + Current-Level Key Syntax */}
                <div
                  data-testid="web-explorer-guide"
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
                        data-testid="web-explorer-key-syntax"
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
                    {config.cheatSheetTitle}
                  </span>
                  <span style={{ fontSize: '0.64rem', fontWeight: 700, color: '#38bdf8', whiteSpace: 'nowrap' }}>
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

        {/* Main Right Column: Pinned Mission Bar + (Center Multi-Tab Editor | Right Live + Target Previews) */}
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
          {/* PINNED MISSION BAR (Step Type Badge + Recommended Viewport + Prompt + Hover Hint Button) */}
          <div
            data-testid="web-studio-mission-bar"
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

              {recommendedViewport && (
                <span
                  data-testid="recommended-viewport-badge"
                  style={{
                    padding: '2px 7px',
                    borderRadius: '4px',
                    background: 'rgba(139, 92, 246, 0.18)',
                    border: '1px solid rgba(167, 139, 250, 0.45)',
                    color: '#ddd6fe',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  {isEn
                    ? `Recommended: ${VIEWPORT_PRESETS[recommendedViewport].label}`
                    : `권장 화면: ${VIEWPORT_PRESETS[recommendedViewport].label}`}
                </span>
              )}

              <p
                data-testid="web-studio-mission-prompt"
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
                  data-testid="web-hint-btn"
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
                      data-testid="web-hint-popover"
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

          {/* Split Workbench Row: Center Multi-Tab Editor | Right Live + Target Previews */}
          <div
            ref={workspaceRowRef}
            style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'row', overflow: 'hidden' }}
          >
            {/* CENTER PANE: Multi-Tab Code Typing & Read-Only HTML Tab Viewer */}
            <div
              data-testid="web-studio-editor"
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
              {/* Editor Multi-Tab Bar (34px) */}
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
                    data-testid="web-tab-main"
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
                    <span>{activeFileName}</span>
                  </button>

                  {openTabs.map((tabName) => {
                    const spec = readonlyFiles.find((f) => f.name === tabName);
                    if (!spec) return null;
                    const visual = getFileVisualMeta(spec);
                    const isTabActive = activeTab === tabName;
                    return (
                      <div
                        key={tabName}
                        role="tab"
                        aria-selected={isTabActive}
                        data-testid={`web-tab-${tabName}`}
                        title={tabName}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setActiveTab(tabName)}
                        onAuxClick={(e) => {
                          if (e.button === 1) {
                            e.preventDefault();
                            closeFileTab(tabName);
                          }
                        }}
                        style={{
                          height: '100%',
                          padding: '0 8px 0 11px',
                          borderRight: '1px solid #2b2b2b',
                          borderTop: `2px solid ${isTabActive ? visual.color : 'transparent'}`,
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
                        <FileCode2 size={12} color={visual.color} style={{ flexShrink: 0 }} />
                        <span>{tabName}</span>
                        <button
                          type="button"
                          data-testid={`web-tab-close-${tabName}`}
                          aria-label={`Close ${tabName}`}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={(e) => {
                            e.stopPropagation();
                            closeFileTab(tabName);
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

                {/* Right Action Buttons: PASS/FAIL + Reset + Run */}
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
                        onClick={handleResetClick}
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
                        data-testid="web-studio-run-btn"
                        disabled={isExecuting}
                        onClick={handleRunClick}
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
                data-testid="web-editor-host"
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
                        padding: '12px 10px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.92rem',
                      }}
                    >
                      {renderCodePreviewLines(currentQuestion.targetCode || '', activeSyntaxLang)}
                    </div>

                    {(() => {
                      const hasVisualChoices = rawChoices.some(isVisualQuizChoice);
                      return (
                        <div
                          style={
                            hasVisualChoices
                              ? { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }
                              : { display: 'flex', flexDirection: 'column', gap: '8px' }
                          }
                        >
                          {shuffledQuizIndices.map((origIdx, displayIdx) => {
                            const choiceText = rawChoices[origIdx] ?? '';
                            const isVisual = isVisualQuizChoice(choiceText);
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
                                  flexDirection: isVisual ? 'column' : 'row',
                                  alignItems: isVisual ? 'stretch' : 'flex-start',
                                  gap: isVisual ? '6px' : '10px',
                                  padding: isVisual ? '8px' : '10px 12px',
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
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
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
                                  {isVisual && (
                                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: isSelected ? '#7dd3fc' : '#9ca3af' }}>
                                      {isEn ? `Option ${displayIdx + 1}` : `화면 ${displayIdx + 1}`}
                                    </span>
                                  )}
                                </div>
                                {isVisual ? (
                                  <VisualQuizChoicePreview choice={choiceText} height={116} />
                                ) : (
                                  <span style={{ fontSize: '0.88rem', color: '#f1f5f9', lineHeight: 1.5 }}>
                                    {choiceText}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      );
                    })()}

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
                    key={`${round.id}-${currentStepIndex}-${currentQuestion.id}-${resetTick}`}
                    question={currentQuestion}
                    initialCode={initialCode}
                    onCodeChange={handleStudioCodeChange}
                    onSubmit={handleRunClick}
                    isSuccess={isSuccess}
                    isExecuting={isExecuting}
                    language={language}
                    hideVirtualKeyboard
                    ideMode
                    codeFontSize="1.02rem"
                    fileName={activeFileName}
                    syntaxLanguage={activeSyntaxLang}
                  />
                )}
              </div>

              {/* Read-Only Companion File Tab View (e.g., index.html) */}
              {!isViewingMain && activeReadonlySpec && (
                <div
                  data-testid="web-readonly-file-viewer"
                  style={{
                    flex: 1,
                    minWidth: 0,
                    minHeight: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    background: '#1e1e1e',
                    overflow: 'hidden',
                    userSelect: 'text',
                  }}
                >
                  {/* Read-only file info bar */}
                  <div
                    style={{
                      padding: '7px 10px',
                      background: '#202022',
                      borderBottom: '1px solid #2b2b2b',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      flexShrink: 0,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', minWidth: 0 }}>
                      <FileCode2 size={14} color={getFileVisualMeta(activeReadonlySpec).color} style={{ flexShrink: 0 }} />
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          color: '#f1f5f9',
                        }}
                      >
                        {activeReadonlySpec.name}
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '3px',
                          padding: '1px 6px',
                          borderRadius: '4px',
                          background: getFileVisualMeta(activeReadonlySpec).bg,
                          border: `1px solid ${getFileVisualMeta(activeReadonlySpec).border}`,
                          color: getFileVisualMeta(activeReadonlySpec).color,
                          fontSize: '0.64rem',
                          fontWeight: 800,
                        }}
                      >
                        <Lock size={10} />
                        {isEn ? 'Read-only' : '읽기 전용'}
                      </span>
                      {activeReadonlySpec.lang === 'html' && highlightedHtmlLines.size > 0 && (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '3px',
                            fontSize: '0.66rem',
                            fontWeight: 700,
                            color: '#7dd3fc',
                          }}
                        >
                          <Sparkles size={11} />
                          {isEn ? 'Target selectors highlighted' : '선택 대상 줄 강조'}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      data-testid="web-readonly-back-btn"
                      onClick={selectMainTab}
                      title={isEn ? 'Back to code (Esc)' : '코드로 돌아가기 (Esc)'}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        border: '1px solid #3c3c3c',
                        background: '#252526',
                        color: '#cbd5e1',
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      <span>{isEn ? 'Back to Code' : '코드로 돌아가기'}</span>
                      <Code2 size={12} />
                    </button>
                  </div>

                  {/* Read-only file code body */}
                  <div
                    style={{
                      flex: 1,
                      minHeight: 0,
                      overflow: 'auto',
                      padding: '12px 6px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.88rem',
                    }}
                  >
                    {renderCodePreviewLines(
                      activeReadonlySpec.lang === 'html'
                        ? starterHtml
                        : activeReadonlySpec.lang === 'css'
                          ? starterCss
                          : '',
                      activeReadonlySpec.lang === 'css'
                        ? 'css'
                        : activeReadonlySpec.lang === 'javascript'
                          ? 'javascript'
                          : 'html',
                      activeReadonlySpec.lang === 'html' ? highlightedHtmlLines : undefined
                    )}
                  </div>

                  {/* Subtle bottom shortcut hint */}
                  <div
                    style={{
                      padding: '5px 10px',
                      borderTop: '1px solid #2b2b2b',
                      background: '#161618',
                      fontSize: '0.67rem',
                      color: '#858585',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexShrink: 0,
                    }}
                  >
                    <span>{isEn ? 'Ctrl+Enter still runs code' : '열어둔 채로 Ctrl+Enter 실행 가능'}</span>
                    <span>Esc {isEn ? 'Back' : '돌아가기'}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Draggable Vertical Column Splitter (Center Editor <-> Right Live/Target Preview) */}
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

            {/* RIGHT PANE: Top 실행 화면 (Live) + Bottom 목표 화면 (Target) */}
            <div
              ref={rightPaneRef}
              data-testid="web-studio-preview"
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
              {/* TOP RIGHT PANEL: 실행 화면 (Live Preview + Synced Viewport Toggle) */}
              <div
                data-testid="split-preview-live"
                style={{
                  height: `${topPreviewRatio}%`,
                  minHeight: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  flexShrink: 0,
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
                    gap: '8px',
                    flexShrink: 0,
                  }}
                >
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                    <Eye size={13} color="#38bdf8" />
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.03em', color: '#e2e8f0' }}>
                      {isEn ? 'LIVE PREVIEW' : '실행 화면'}
                    </span>
                    {terminalErrorText && (
                      <span
                        style={{
                          padding: '1px 5px',
                          borderRadius: '4px',
                          background: 'rgba(239, 68, 68, 0.16)',
                          border: '1px solid rgba(239, 68, 68, 0.4)',
                          color: '#f87171',
                          fontSize: '0.62rem',
                          fontWeight: 800,
                        }}
                      >
                        Error
                      </span>
                    )}
                  </div>

                  {/* Synced Viewport Dropdown (controls both Live & Target previews) */}
                  {config.showViewportToggle && (
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '0 6px',
                          height: '22px',
                          borderRadius: '4px',
                          border: '1px solid #3c3c3c',
                          background: '#252526',
                          color: '#cbd5e1',
                        }}
                      >
                        {viewport === 'mobile' ? (
                          <Smartphone size={11} color="#7dd3fc" />
                        ) : viewport === 'tablet' ? (
                          <Tablet size={11} color="#7dd3fc" />
                        ) : (
                          <Monitor size={11} color="#7dd3fc" />
                        )}
                        <select
                          data-testid="viewport-select"
                          aria-label={isEn ? 'Preview viewport size' : '미리보기 화면 크기'}
                          value={viewport}
                          onChange={(e) => setViewport(e.target.value as ViewportSize)}
                          style={{
                            border: 'none',
                            outline: 'none',
                            background: '#252526',
                            color: '#e2e8f0',
                            fontSize: '0.68rem',
                            fontWeight: 700,
                            fontFamily: 'var(--font-mono)',
                            cursor: 'pointer',
                            colorScheme: 'dark',
                            paddingRight: '2px',
                          }}
                        >
                          <option value="mobile">{isEn ? '375px · Mobile' : '375px · 모바일'}</option>
                          <option value="tablet">{isEn ? '768px · Tablet' : '768px · 태블릿'}</option>
                          <option value="desktop">{isEn ? '1024px+ · Desktop' : '1024px+ · 데스크톱'}</option>
                        </select>
                      </div>
                      {scalePercent < 100 && (
                        <span
                          data-testid="preview-scale-pill"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.64rem',
                            color: '#858585',
                            padding: '1px 4px',
                            borderRadius: '3px',
                            background: '#141414',
                          }}
                        >
                          {scalePercent}%
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                  {renderPreviewFrame('live')}
                </div>
              </div>

              {/* Draggable Horizontal Row Splitter (Live <-> Target) */}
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

              {/* BOTTOM RIGHT PANEL: 목표 화면 (Target Preview) */}
              <div
                data-testid="split-preview-expected"
                style={{
                  flex: 1,
                  minHeight: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  background: '#181818',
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
                    <CheckCircle2 size={13} color="#34d399" />
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.03em', color: '#e2e8f0' }}>
                      {isEn ? 'TARGET PREVIEW' : '목표 화면'}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.65rem', color: '#6e7681', fontFamily: 'var(--font-mono)' }}>
                    {VIEWPORT_PRESETS[viewport].label}
                  </span>
                </div>

                <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                  {renderPreviewFrame('expected')}
                </div>
              </div>

              {/* Conditional Compact Feedback Bar (Errors or Pass + Next Step) */}
              {(isSuccess || terminalErrorText) && (
                <div
                  data-testid="web-studio-feedback-bar"
                  style={{
                    minHeight: '34px',
                    padding: '5px 10px',
                    background: isSuccess ? '#13241c' : '#261417',
                    borderTop: isSuccess
                      ? '1px solid rgba(16, 185, 129, 0.35)'
                      : '1px solid rgba(239, 68, 68, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexShrink: 0,
                  }}
                >
                  {isSuccess ? (
                    <>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#86efac', fontSize: '0.76rem', fontWeight: 800 }}>
                        <CheckCircle2 size={14} color="#10b981" />
                        <span>{isEn ? 'Correct! Proceed to the next step.' : '정답입니다! 다음 단계로 이동하세요.'}</span>
                      </div>
                      {currentStepIndex < totalQuestions - 1 && (
                        <button
                          type="button"
                          onClick={onNextStep}
                          style={{
                            padding: '3px 10px',
                            borderRadius: '4px',
                            border: '1px solid rgba(16, 185, 129, 0.5)',
                            background: '#10b981',
                            color: '#052e16',
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {isEn ? 'Next →' : '다음 단계 →'}
                        </button>
                      )}
                    </>
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: '#fca5a5',
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 600,
                      }}
                    >
                      <AlertCircle size={13} color="#f87171" style={{ flexShrink: 0 }} />
                      <span>{terminalErrorText}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* 3. VS CODE STATUS BAR (24px — Muted Dark Neutral) */}
      <footer
        data-testid="web-status-bar"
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
            Live Preview ({VIEWPORT_PRESETS[viewport].label})
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span>
            Step {currentStepIndex + 1}/{totalQuestions}
          </span>
          <span>UTF-8</span>
          <span>{config.runtimeLabel}</span>
        </div>
      </footer>
    </div>
  );
}
