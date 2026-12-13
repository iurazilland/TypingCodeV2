'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  Heart,
  Lightbulb,
  Monitor,
  Play,
  RotateCcw,
  Rows2,
  Smartphone,
  Tablet,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { PracticeQuestion, PracticeRound } from '@/lib/practiceTypes';
import WebPreview, { type ViewportSize, VIEWPORT_PRESETS } from '@/components/WebPreview';
import HtmlReferencePanel from '@/components/practice/HtmlReferencePanel';
import TypingStage, {
  tokenizeCssLines,
  tokenizeHtmlLines,
  tokenizeJsLines,
  VSCODE_DARK_PLUS,
} from '@/components/practice/TypingStage';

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
  files: WebStudioFileSpec[];
  editorLayout: 'html_above_css' | 'single_html' | 'multi_file_tabs';
  enableTailwind: boolean;
  showViewportToggle: boolean;
  autoViewportByStep: boolean;
  showConsole: boolean;
  allowScripts: boolean;
  debounceMs: number;
}

export const WEB_STUDIO_PRESETS: Record<string, WebStudioConfig> = {
  'web-css': {
    courseSlug: 'web-css',
    badgeLabelKo: 'CSS 레이아웃',
    badgeLabelEn: 'CSS3 Layout',
    accentColor: '#3b82f6',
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
  },
  'web-tailwind': {
    courseSlug: 'web-tailwind',
    badgeLabelKo: 'Tailwind CSS',
    badgeLabelEn: 'Tailwind CSS',
    accentColor: '#06b6d4',
    files: [{ name: 'index.html', lang: 'html', mode: 'edit' }],
    editorLayout: 'single_html',
    enableTailwind: true,
    showViewportToggle: true,
    autoViewportByStep: false,
    showConsole: false,
    allowScripts: false,
    debounceMs: 150,
  },
  'web-responsive': {
    courseSlug: 'web-responsive',
    badgeLabelKo: '반응형 웹 UI',
    badgeLabelEn: 'Responsive UI',
    accentColor: '#8b5cf6',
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
  },
  'web-interactive': {
    courseSlug: 'web-interactive',
    badgeLabelKo: '웹 인터랙션',
    badgeLabelEn: 'Web Interactive',
    accentColor: '#ec4899',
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
    debounceMs: 0,
  },
  'web-react': {
    courseSlug: 'web-react',
    badgeLabelKo: 'React UI',
    badgeLabelEn: 'React UI',
    accentColor: '#38bdf8',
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
}

function getKindMeta(kind: PracticeQuestion['kind'], isQuiz: boolean, isEn: boolean) {
  if (isQuiz || kind === 'predict_output') {
    return {
      label: isEn ? 'QUIZ' : '코드 독해 퀴즈',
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
      return '#f8fafc';
  }
}

function renderCodePreviewLines(code: string, syntaxLang: 'html' | 'css' | 'javascript') {
  const lines = (code || '').replace(/\r\n/g, '\n').split('\n');
  const tokenized =
    syntaxLang === 'css'
      ? tokenizeCssLines(lines)
      : syntaxLang === 'javascript'
        ? tokenizeJsLines(lines)
        : tokenizeHtmlLines(lines);

  return lines.map((line, lineIdx) => {
    const tokens = tokenized[lineIdx] || [];
    const spans: React.ReactNode[] = [];
    let cursor = 0;

    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (tok.start > cursor) {
        spans.push(
          <span key={`p-${lineIdx}-${cursor}`} style={{ color: '#e2e8f0' }}>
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
        <span key={`e-${lineIdx}`} style={{ color: '#e2e8f0' }}>
          {line.slice(cursor)}
        </span>
      );
    }

    return (
      <div key={lineIdx} style={{ display: 'flex', lineHeight: 1.6 }}>
        <span
          style={{
            width: '26px',
            flexShrink: 0,
            textAlign: 'right',
            paddingRight: '10px',
            color: '#64748b',
            fontSize: '0.72rem',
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
  onGoToStep,
  isStepUnlocked,
  sessionMaxStep,
  isLocalServer,
  isGameOver,
  onCodeChange,
  onRun,
  onReset,
  isEn,
  language,
}: WebPracticeStudioProps) {
  const config = WEB_STUDIO_PRESETS[courseSlug] || WEB_STUDIO_PRESETS['web-css'];
  const isQuiz = currentQuestion.type === 'quiz' || currentQuestion.kind === 'predict_output';
  const kindMeta = getKindMeta(currentQuestion.kind, isQuiz, isEn);

  const editFile = config.files.find((f) => f.mode === 'edit') || config.files[0];
  const activeFileName = editFile?.name || 'style.css';
  const activeSyntaxLang: 'html' | 'css' | 'javascript' =
    editFile?.lang === 'css' ? 'css' : editFile?.lang === 'javascript' ? 'javascript' : 'html';
  const isCssMode = activeSyntaxLang === 'css';
  const fallbackStarterHtml = '<div class="card"><h1>Preview</h1><p>Sample text</p></div>';
  const starterHtml = (currentQuestion.starterCode || '').trim() || fallbackStarterHtml;

  const [activePreviewTab, setActivePreviewTab] = useState<'live' | 'expected'>('live');
  const [isSplitCompare, setIsSplitCompare] = useState<boolean>(false);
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
  const [activeMultiTab, setActiveMultiTab] = useState<string>(activeFileName);

  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hintContainerRef = useRef<HTMLDivElement>(null);
  const liveCodeRef = useRef<string>(liveCode);
  liveCodeRef.current = liveCode;

  const isSyncedStep = syncedStepToken === stepToken;
  const effectiveDebouncedCode = isSyncedStep ? debouncedCode : initialCode || '';

  // Sync step changes (effectiveDebouncedCode prevents 1-frame stale CSS flash prior to effect)
  useEffect(() => {
    const startText = initialCode || '';
    setLiveCode(startText);
    setDebouncedCode(startText);
    setSyncedStepToken(stepToken);
    setShowHint(false);
    setActiveMultiTab(activeFileName);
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

  // Close hint popover on outside click
  useEffect(() => {
    if (!showHint) return;
    const handleOutside = (e: MouseEvent) => {
      if (hintContainerRef.current && !hintContainerRef.current.contains(e.target as Node)) {
        setShowHint(false);
      }
    };
    window.addEventListener('mousedown', handleOutside);
    return () => window.removeEventListener('mousedown', handleOutside);
  }, [showHint]);

  // Own Ctrl+Enter / Cmd+Enter for execution inside WebPracticeStudio (stable listener via ref)
  const onRunRef = useRef(onRun);
  onRunRef.current = onRun;
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (!isQuiz) {
          if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
          setDebouncedCode(liveCodeRef.current);
          onRunRef.current();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isQuiz]);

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

  const roundTitle = isEn ? round.title_en || round.title_ko : round.title_ko;
  const roundDesc = isEn ? round.description_en || round.description_ko : round.description_ko;
  const promptText = isEn ? currentQuestion.prompt_en || currentQuestion.prompt_ko : currentQuestion.prompt_ko;
  const hintText = isEn
    ? currentQuestion.hint_en || currentQuestion.hint_ko || 'No hint provided.'
    : currentQuestion.hint_ko || '제공된 힌트가 없습니다.';
  const progressPercent = Math.round(((currentStepIndex + 1) / Math.max(1, totalQuestions)) * 100);
  const scalePercent = Math.round(scaleInfo.scale * 100);

  const renderPreviewFrame = (kind: 'live' | 'expected', compactMode: boolean) => {
    if (isQuiz && !isSuccess) {
      return (
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            textAlign: 'center',
            color: '#94a3b8',
            fontSize: '0.84rem',
            fontWeight: 600,
            lineHeight: 1.55,
            background: '#0f172a',
          }}
        >
          {isEn
            ? 'Select an answer on the right and click Check Answer to reveal the preview.'
            : '오른쪽에서 정답 보기를 선택한 뒤 정답 확인을 누르면 결과 화면이 표시됩니다.'}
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
        htmlCode={isCssMode ? starterHtml : codeToPreview}
        cssCode={isCssMode ? codeToPreview : undefined}
        enableTailwind={config.enableTailwind}
        allowScripts={config.allowScripts}
        viewport={viewport}
        onViewportChange={setViewport}
        virtualScale
        onScaleChange={kind === 'live' || activePreviewTab === 'expected' ? setScaleInfo : undefined}
        theme="light"
        hideHeader
        compact={compactMode}
        title={kind === 'live' ? (isEn ? 'Live Preview' : '내 화면') : isEn ? 'Expected Preview' : '목표 화면'}
      />
    );
  };

  return (
    <div
      data-testid="web-practice-studio"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: '#0f172a',
        color: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'var(--font-sans)',
        zIndex: 100,
      }}
    >
      {/* ====================================================================
          1. COMPACT TOP HEADER (44px)
          ==================================================================== */}
      <header
        style={{
          height: '44px',
          background: '#1e293b',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 14px',
          gap: '12px',
          flexShrink: 0,
        }}
      >
        {/* Left: Exit + Badge + Level Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
          <Link
            href={`/practice/${courseSlug}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '4px 10px',
              borderRadius: '6px',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              color: '#cbd5e1',
              fontSize: '0.76rem',
              fontWeight: 700,
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            <ArrowLeft size={13} />
            <span>{isEn ? 'Levels' : '목록'}</span>
          </Link>

          <span
            style={{
              padding: '2px 8px',
              borderRadius: '6px',
              background: `${config.accentColor}26`,
              border: `1px solid ${config.accentColor}66`,
              color: '#f8fafc',
              fontSize: '0.72rem',
              fontWeight: 800,
              whiteSpace: 'nowrap',
            }}
          >
            {isEn ? config.badgeLabelEn : config.badgeLabelKo}
          </span>

          <span
            style={{
              fontSize: '0.84rem',
              fontWeight: 800,
              color: '#e2e8f0',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            Lv.{levelNum} · {roundTitle}
          </span>
        </div>

        {/* Center: Step Navigation & Slim Progress Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <button
            type="button"
            onClick={onPrevStep}
            disabled={currentStepIndex <= 0 || (!isLocalServer && isGameOver)}
            aria-label="Previous step"
            style={{
              width: '26px',
              height: '26px',
              borderRadius: '6px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              background: 'rgba(255, 255, 255, 0.05)',
              color: currentStepIndex <= 0 ? '#475569' : '#e2e8f0',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: currentStepIndex <= 0 ? 'default' : 'pointer',
            }}
          >
            <ChevronLeft size={14} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {Array.from({ length: totalQuestions }).map((_, idx) => {
              const unlocked = isStepUnlocked(idx);
              const isCurrent = idx === currentStepIndex;
              const isCompleted = idx < sessionMaxStep;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onGoToStep(idx)}
                  title={`Step ${idx + 1}`}
                  style={{
                    width: isCurrent ? '22px' : '8px',
                    height: '8px',
                    borderRadius: '999px',
                    border: 'none',
                    padding: 0,
                    background: isCurrent
                      ? config.accentColor
                      : isCompleted
                        ? '#10b981'
                        : unlocked
                          ? 'rgba(148, 163, 184, 0.55)'
                          : 'rgba(148, 163, 184, 0.2)',
                    cursor: unlocked ? 'pointer' : 'not-allowed',
                    transition: 'width 0.15s ease',
                  }}
                />
              );
            })}
          </div>

          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              fontWeight: 800,
              color: '#94a3b8',
              minWidth: '46px',
              textAlign: 'center',
            }}
          >
            {currentStepIndex + 1}/{totalQuestions}
          </span>

          <button
            type="button"
            onClick={onNextStep}
            disabled={currentStepIndex >= totalQuestions - 1 || !isStepUnlocked(currentStepIndex + 1)}
            aria-label="Next step"
            style={{
              width: '26px',
              height: '26px',
              borderRadius: '6px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              background: 'rgba(255, 255, 255, 0.05)',
              color:
                currentStepIndex >= totalQuestions - 1 || !isStepUnlocked(currentStepIndex + 1)
                  ? '#475569'
                  : '#e2e8f0',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor:
                currentStepIndex >= totalQuestions - 1 || !isStepUnlocked(currentStepIndex + 1)
                  ? 'default'
                  : 'pointer',
            }}
          >
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Right: Hearts + Sound Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '3px 9px',
              borderRadius: '999px',
              background: hearts <= 1 ? 'rgba(239, 68, 68, 0.16)' : 'rgba(255, 255, 255, 0.06)',
              border: `1px solid ${hearts <= 1 ? 'rgba(239, 68, 68, 0.45)' : 'rgba(255, 255, 255, 0.12)'}`,
              animation: isHeartShaking ? 'heartLossShake 0.6s ease' : 'none',
            }}
          >
            <Heart size={13} fill="#ef4444" color="#ef4444" />
            <span
              suppressHydrationWarning
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                fontWeight: 800,
                color: '#fca5a5',
              }}
            >
              {hearts}/{maxHearts}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleSfx}
            title={practiceSfxEnabled ? (isEn ? 'Mute sound' : '효과음 끄기') : isEn ? 'Enable sound' : '효과음 켜기'}
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              background: 'rgba(255, 255, 255, 0.05)',
              color: practiceSfxEnabled ? '#e2e8f0' : '#64748b',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {practiceSfxEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
        </div>
      </header>

      {/* Thin top progress strip */}
      <div style={{ height: '2px', background: '#0f172a', flexShrink: 0 }}>
        <div
          style={{
            height: '100%',
            width: `${progressPercent}%`,
            background: config.accentColor,
            transition: 'width 0.2s ease',
          }}
        />
      </div>

      {/* ====================================================================
          2. FIXED FULL-WIDTH MISSION BAR (Visible at top, zero scroll shift)
          ==================================================================== */}
      <section
        data-testid="web-studio-mission-bar"
        style={{
          minHeight: '68px',
          background: '#162033',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          padding: '8px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span
              style={{
                padding: '2px 8px',
                borderRadius: '5px',
                background: kindMeta.bg,
                border: `1px solid ${kindMeta.border}`,
                color: kindMeta.color,
                fontSize: '0.69rem',
                fontWeight: 800,
              }}
            >
              {kindMeta.label}
            </span>

            {recommendedViewport && (
              <span
                data-testid="recommended-viewport-badge"
                style={{
                  padding: '2px 8px',
                  borderRadius: '5px',
                  background: 'rgba(139, 92, 246, 0.18)',
                  border: '1px solid rgba(167, 139, 250, 0.45)',
                  color: '#ddd6fe',
                  fontSize: '0.69rem',
                  fontWeight: 800,
                }}
              >
                {isEn
                  ? `Recommended: ${VIEWPORT_PRESETS[recommendedViewport].label}`
                  : `권장 화면: ${VIEWPORT_PRESETS[recommendedViewport].label}`}
              </span>
            )}

            {roundDesc && (
              <span
                style={{
                  fontSize: '0.74rem',
                  color: '#94a3b8',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  maxWidth: '580px',
                }}
                title={roundDesc}
              >
                {roundDesc}
              </span>
            )}
          </div>

          <div
            style={{
              fontSize: '0.98rem',
              fontWeight: 700,
              color: '#f8fafc',
              lineHeight: 1.38,
              wordBreak: 'keep-all',
            }}
          >
            {promptText}
          </div>
        </div>

        {/* Hint Button + Floating Popover */}
        <div ref={hintContainerRef} style={{ position: 'relative', flexShrink: 0 }}>
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '0 13px',
              height: '34px',
              borderRadius: '8px',
              background: showHint ? 'rgba(245, 158, 11, 0.22)' : 'rgba(255, 255, 255, 0.08)',
              border: showHint ? '1px solid #f59e0b' : '1px solid rgba(255, 255, 255, 0.15)',
              color: showHint ? '#fbbf24' : '#e2e8f0',
              fontSize: '0.8rem',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            <Lightbulb size={15} color={showHint ? '#fbbf24' : '#94a3b8'} />
            <span>{isEn ? 'Hint' : '힌트 보기'}</span>
          </button>

          {showHint && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                right: 0,
                width: '380px',
                maxWidth: 'calc(100vw - 32px)',
                padding: '13px 15px',
                borderRadius: '12px',
                background: 'rgba(15, 23, 42, 0.98)',
                border: '1px solid rgba(245, 158, 11, 0.45)',
                boxShadow: '0 16px 36px rgba(0, 0, 0, 0.72)',
                zIndex: 200,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  color: '#fbbf24',
                  paddingBottom: '7px',
                  marginBottom: '8px',
                  borderBottom: '1px solid rgba(245, 158, 11, 0.2)',
                }}
              >
                <Lightbulb size={14} />
                <span>{isEn ? 'Learning Hint' : '학습 힌트'}</span>
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.84rem',
                  lineHeight: 1.55,
                  color: '#fef3c7',
                }}
              >
                {hintText}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
          3. MAIN 2-COLUMN WORKSPACE (LEFT 52% PREVIEW / RIGHT 48% TYPING)
          ==================================================================== */}
      <main
        style={{
          flex: 1,
          minHeight: 0,
          display: 'grid',
          gridTemplateColumns: '52% 48%',
          overflow: 'hidden',
        }}
      >
        {/* LEFT COLUMN: PREVIEW STUDIO */}
        <section
          data-testid="web-studio-preview"
          style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: 0,
            minWidth: 0,
            background: '#101829',
            borderRight: '1px solid rgba(255, 255, 255, 0.14)',
            overflow: 'hidden',
          }}
        >
          {/* Preview Toolbar (40px) */}
          <div
            style={{
              height: '40px',
              padding: '0 10px',
              background: '#1a253a',
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              flexShrink: 0,
            }}
          >
            {/* Mode Switch: [내 화면 | 목표 화면] or Split Label */}
            {!isSplitCompare ? (
              <div
                style={{
                  display: 'inline-flex',
                  padding: '2px',
                  borderRadius: '7px',
                  background: '#0f172a',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  gap: '2px',
                }}
              >
                <button
                  type="button"
                  data-testid="preview-tab-live"
                  onClick={() => setActivePreviewTab('live')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '4px 10px',
                    borderRadius: '5px',
                    border: 'none',
                    background: activePreviewTab === 'live' ? '#2563eb' : 'transparent',
                    color: activePreviewTab === 'live' ? '#ffffff' : '#94a3b8',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  <Eye size={12} />
                  <span>{isEn ? 'Live' : '내 화면'}</span>
                </button>
                <button
                  type="button"
                  data-testid="preview-tab-expected"
                  onClick={() => setActivePreviewTab('expected')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '4px 10px',
                    borderRadius: '5px',
                    border: 'none',
                    background: activePreviewTab === 'expected' ? '#059669' : 'transparent',
                    color: activePreviewTab === 'expected' ? '#ffffff' : '#94a3b8',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  <CheckCircle2 size={12} />
                  <span>{isEn ? 'Expected' : '목표 화면'}</span>
                </button>
              </div>
            ) : (
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#a7f3d0', paddingLeft: '4px' }}>
                {isEn ? 'Split Compare (Live + Expected)' : '위/아래 동시 비교 중'}
              </span>
            )}

            {/* Synced Viewport Switcher */}
            {config.showViewportToggle && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                {(
                  [
                    { id: 'mobile', label: '375px', Icon: Smartphone },
                    { id: 'tablet', label: '768px', Icon: Tablet },
                    { id: 'desktop', label: '1024px+', Icon: Monitor },
                  ] as const
                ).map(({ id, label, Icon }) => {
                  const active = viewport === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      data-testid={`viewport-btn-${id}`}
                      onClick={() => setViewport(id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '3px 7px',
                        borderRadius: '5px',
                        border: active
                          ? '1px solid rgba(56, 189, 248, 0.55)'
                          : '1px solid rgba(255, 255, 255, 0.12)',
                        background: active ? 'rgba(56, 189, 248, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                        color: active ? '#7dd3fc' : '#94a3b8',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <Icon size={11} />
                      <span>{label}</span>
                    </button>
                  );
                })}
                {scalePercent < 100 && (
                  <span
                    data-testid="preview-scale-pill"
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.67rem',
                      color: '#94a3b8',
                      padding: '2px 5px',
                      borderRadius: '4px',
                      background: 'rgba(15, 23, 42, 0.7)',
                    }}
                  >
                    {scalePercent}%
                  </span>
                )}
              </div>
            )}

            {/* Split Compare Toggle */}
            <button
              type="button"
              data-testid="web-studio-split-toggle"
              onClick={() => setIsSplitCompare((v) => !v)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '4px 9px',
                borderRadius: '6px',
                border: isSplitCompare
                  ? '1px solid rgba(52, 211, 153, 0.5)'
                  : '1px solid rgba(255, 255, 255, 0.14)',
                background: isSplitCompare ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                color: isSplitCompare ? '#6ee7b7' : '#cbd5e1',
                fontSize: '0.72rem',
                fontWeight: 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              <Rows2 size={12} />
              <span>{isEn ? 'Split View' : '위/아래 함께 보기'}</span>
            </button>
          </div>

          {/* Preview Viewport Stage */}
          <div
            style={{
              flex: 1,
              minHeight: 0,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {!isSplitCompare ? (
              <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
                {renderPreviewFrame(activePreviewTab, false)}
              </div>
            ) : (
              <>
                <div
                  data-testid="split-preview-live"
                  style={{
                    flex: '1 1 50%',
                    minHeight: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    borderBottom: '2px solid rgba(56, 189, 248, 0.25)',
                  }}
                >
                  <div
                    style={{
                      height: '24px',
                      padding: '0 10px',
                      background: '#162033',
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      color: '#7dd3fc',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                      flexShrink: 0,
                    }}
                  >
                    {isEn ? 'Live Preview' : '내 화면 (Live)'}
                  </div>
                  <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
                    {renderPreviewFrame('live', true)}
                  </div>
                </div>
                <div
                  data-testid="split-preview-expected"
                  style={{
                    flex: '1 1 50%',
                    minHeight: 0,
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      height: '24px',
                      padding: '0 10px',
                      background: '#162033',
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      color: '#6ee7b7',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                      flexShrink: 0,
                    }}
                  >
                    {isEn ? 'Expected Preview' : '목표 화면 (Expected)'}
                  </div>
                  <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
                    {renderPreviewFrame('expected', true)}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Bottom Compact Status / Feedback Bar */}
          <div
            data-testid="web-studio-feedback-bar"
            style={{
              minHeight: '36px',
              padding: '6px 12px',
              background: isSuccess
                ? 'rgba(6, 78, 59, 0.85)'
                : terminalErrorText
                  ? 'rgba(127, 29, 29, 0.88)'
                  : '#141e32',
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              flexShrink: 0,
            }}
          >
            {isSuccess ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#6ee7b7', fontSize: '0.8rem', fontWeight: 800 }}>
                  <CheckCircle2 size={15} color="#10b981" />
                  <span>{isEn ? 'Correct! Proceed to the next step.' : '정답입니다! 다음 단계로 이동하세요.'}</span>
                </div>
                {currentStepIndex < totalQuestions - 1 && (
                  <button
                    type="button"
                    onClick={onNextStep}
                    style={{
                      padding: '4px 11px',
                      borderRadius: '6px',
                      border: '1px solid rgba(16, 185, 129, 0.5)',
                      background: '#10b981',
                      color: '#052e16',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {isEn ? 'Next →' : '다음 단계 →'}
                  </button>
                )}
              </>
            ) : terminalErrorText ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  color: '#fecaca',
                  fontSize: '0.78rem',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                }}
              >
                <AlertCircle size={14} color="#f87171" style={{ flexShrink: 0 }} />
                <span>{terminalErrorText}</span>
              </div>
            ) : (
              <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                {isEn
                  ? 'Shortcut: Ctrl+Enter to check · Enter for next step'
                  : '단축키: Ctrl+Enter 실행 및 채점 · Enter 다음 단계'}
              </div>
            )}
          </div>
        </section>

        {/* RIGHT COLUMN: HTML REFERENCE + TYPING CODE EDITOR / QUIZ */}
        <section
          data-testid="web-studio-editor"
          style={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: 0,
            minWidth: 0,
            background: '#182235',
            overflow: 'hidden',
          }}
        >
          {isQuiz ? (
            /* Multiple-Choice Code Reading Quiz */
            <div
              style={{
                flex: 1,
                minHeight: 0,
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              {config.editorLayout === 'html_above_css' && Boolean(currentQuestion.starterCode?.trim()) && (
                <HtmlReferencePanel
                  htmlCode={starterHtml}
                  targetCode={currentQuestion.targetCode}
                  mode="css"
                  defaultExpanded
                  maxHeight="150px"
                  isEn={isEn}
                />
              )}

              <div
                style={{
                  flex: 1,
                  minHeight: 0,
                  overflowY: 'auto',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                <div
                  style={{
                    background: '#11192b',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '10px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '32px',
                      padding: '0 12px',
                      background: '#1e293b',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '7px',
                      fontSize: '0.76rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      color: '#cbd5e1',
                    }}
                  >
                    <Code2 size={14} color="#c084fc" />
                    <span>{activeFileName}</span>
                  </div>
                  <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}>
                    {renderCodePreviewLines(currentQuestion.targetCode || '', activeSyntaxLang)}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {(quizChoiceOrder.length > 0
                    ? quizChoiceOrder
                    : (currentQuestion.choices || []).map((_, idx) => idx)
                  ).map((origIdx, displayIdx) => {
                    const choiceText = (currentQuestion.choices || [])[origIdx] ?? '';
                    const isSelected = selectedChoiceIndex === origIdx;
                    return (
                      <button
                        key={origIdx}
                        type="button"
                        onClick={() => onSelectChoice(origIdx)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '11px 14px',
                          borderRadius: '10px',
                          border: isSelected
                            ? '1.5px solid #38bdf8'
                            : '1px solid rgba(255, 255, 255, 0.12)',
                          background: isSelected ? 'rgba(56, 189, 248, 0.16)' : '#131d31',
                          color: '#f8fafc',
                          fontSize: '0.88rem',
                          fontWeight: 600,
                          textAlign: 'left',
                          cursor: 'pointer',
                        }}
                      >
                        <span
                          style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '6px',
                            background: isSelected ? '#38bdf8' : 'rgba(255, 255, 255, 0.08)',
                            color: isSelected ? '#0f172a' : '#cbd5e1',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.78rem',
                            fontWeight: 800,
                            flexShrink: 0,
                          }}
                        >
                          {displayIdx + 1}
                        </span>
                        <span style={{ lineHeight: 1.45 }}>{choiceText}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  height: '46px',
                  padding: '0 14px',
                  background: '#1a253a',
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  gap: '8px',
                  flexShrink: 0,
                }}
              >
                <button
                  type="button"
                  onClick={onRun}
                  disabled={isExecuting}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
                    color: '#ffffff',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  <CheckCircle2 size={14} />
                  <span>{isEn ? 'Check Answer' : '정답 확인'}</span>
                </button>
              </div>
            </div>
          ) : (
            /* Typing Editor Workspace */
            <>
              {config.editorLayout === 'html_above_css' && Boolean(currentQuestion.starterCode?.trim()) && (
                <HtmlReferencePanel
                  htmlCode={starterHtml}
                  targetCode={currentQuestion.targetCode}
                  mode="css"
                  defaultExpanded
                  maxHeight="min(176px, 26vh)"
                  isEn={isEn}
                />
              )}

              {config.editorLayout === 'multi_file_tabs' && (
                <div
                  style={{
                    height: '36px',
                    background: '#162033',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 8px',
                    gap: '4px',
                    flexShrink: 0,
                  }}
                >
                  {config.files.map((f) => {
                    const active = activeMultiTab === f.name;
                    return (
                      <button
                        key={f.name}
                        type="button"
                        onClick={() => setActiveMultiTab(f.name)}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '6px',
                          border: active
                            ? '1px solid rgba(56, 189, 248, 0.45)'
                            : '1px solid transparent',
                          background: active ? '#1e293b' : 'transparent',
                          color: active ? '#f8fafc' : '#94a3b8',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        {f.name} {f.mode === 'readonly' ? '🔒' : '✏️'}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Active File Header */}
              <div
                style={{
                  height: '34px',
                  padding: '0 12px',
                  background: '#1a253a',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexShrink: 0,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                  <Code2 size={14} color={config.accentColor} />
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      color: '#e2e8f0',
                    }}
                  >
                    {activeFileName}
                  </span>
                  <span
                    style={{
                      padding: '1px 6px',
                      borderRadius: '999px',
                      background: 'rgba(16, 185, 129, 0.15)',
                      border: '1px solid rgba(16, 185, 129, 0.35)',
                      color: '#6ee7b7',
                      fontSize: '0.66rem',
                      fontWeight: 700,
                    }}
                  >
                    {isEn ? 'Edit' : '편집 가능'}
                  </span>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#94a3b8' }}>
                  {(currentQuestion.targetCode || '').split('\n').length} lines
                </span>
              </div>

              {/* TypingStage Editor */}
              <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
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
                  fileName={activeFileName}
                  syntaxLanguage={activeSyntaxLang}
                />
              </div>

              {/* Action Footer */}
              <div
                style={{
                  height: '46px',
                  padding: '0 12px',
                  background: '#1a253a',
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  flexShrink: 0,
                }}
              >
                <button
                  type="button"
                  onClick={handleResetClick}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '6px 12px',
                    borderRadius: '7px',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    background: 'rgba(255, 255, 255, 0.05)',
                    color: '#cbd5e1',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <RotateCcw size={13} />
                  <span>{isEn ? 'Reset' : '초기화'}</span>
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {isErrorShown && (
                    <span
                      style={{
                        padding: '3px 9px',
                        borderRadius: '6px',
                        background: 'rgba(239, 68, 68, 0.18)',
                        border: '1px solid rgba(239, 68, 68, 0.4)',
                        color: '#fca5a5',
                        fontSize: '0.73rem',
                        fontWeight: 800,
                      }}
                    >
                      {isEn ? 'Check Failed' : '오답'}
                    </span>
                  )}
                  <button
                    type="button"
                    data-testid="web-studio-run-btn"
                    onClick={handleRunClick}
                    disabled={isExecuting}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '7px 15px',
                      borderRadius: '8px',
                      border: '1px solid rgba(16, 185, 129, 0.5)',
                      background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                      color: '#ffffff',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    <Play size={13} fill="currentColor" />
                    <span>{isEn ? 'Run & Check (Ctrl+Enter)' : '실행 및 채점 (Ctrl+Enter)'}</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
