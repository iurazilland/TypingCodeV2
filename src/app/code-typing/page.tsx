'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  RotateCcw,
  Shuffle,
  Trophy,
} from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { useAuth } from '@/lib/AuthContext';
import VirtualKeyboard from '@/components/VirtualKeyboard';
import {
  SPEED_CODING_LANGUAGES,
  SPEED_CODING_SNIPPETS,
  type SpeedCodingLanguage,
} from '@/data/speedCodingSnippets';
import {
  fetchUserSpeedRecords,
  saveSpeedCodingRecord,
} from '@/lib/progressSync';
import type { UserSpeedRecordRow } from '@/lib/supabase/types';

// ============================================================================
// Multi-Language VS Code Cosmic Dark+ Line Tokenizer (Python / JS / C / Java / SQL)
// Crisp high-contrast tokens tailored for Dark Cosmic Zen Arena Editor
// ============================================================================
const VSCODE_LIGHT_PLUS = {
  keyword: '#c084fc',
  constant: '#38bdf8',
  builtin: '#fbbf24',
  string: '#fb923c',
  number: '#34d399',
  comment: '#64748b',
  bracket: '#60a5fa',
  operator: '#cbd5e1',
  identifier: '#f8fafc',
  default: '#f8fafc',
  error: '#fca5a5',
} as const;

interface CodeToken {
  start: number;
  end: number;
  type: keyof typeof VSCODE_LIGHT_PLUS;
}

const MULTI_KEYWORDS = new Set([
  'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'of', 'is', 'not', 'and', 'or',
  'import', 'from', 'as', 'class', 'try', 'catch', 'except', 'finally', 'throw', 'throws', 'raise',
  'break', 'continue', 'pass', 'lambda', 'with', 'const', 'let', 'var', 'function', 'async', 'await',
  'new', 'this', 'self', 'public', 'private', 'protected', 'static', 'final', 'void', 'struct',
  'switch', 'case', 'default', 'do', 'include',
  'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'ON', 'AS', 'GROUP', 'BY',
  'HAVING', 'ORDER', 'ASC', 'DESC', 'LIMIT', 'INSERT', 'INTO', 'VALUES', 'CREATE', 'TABLE',
  'PRIMARY', 'KEY', 'NOT', 'DEFAULT', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'AND', 'OR',
]);

const MULTI_CONSTANTS = new Set([
  'True', 'False', 'None', 'true', 'false', 'null', 'undefined', 'NULL', 'TRUE', 'FALSE',
  'int', 'long', 'double', 'float', 'char', 'boolean', 'String', 'INTEGER', 'TEXT', 'Number',
]);

const MULTI_BUILTINS = new Set([
  'print', 'range', 'len', 'sum', 'min', 'max', 'round', 'items', 'filter', 'map', 'join',
  'toFixed', 'toUpperCase', 'toLowerCase', 'log', 'console', 'printf', 'System', 'out', 'println',
  'COUNT', 'AVG', 'SUM', 'ROUND', 'MAX', 'MIN', '__init__', 'constructor', 'main',
]);

function tokenizeCodeLine(line: string, lang: SpeedCodingLanguage): CodeToken[] {
  const tokens: CodeToken[] = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (lang === 'c' && ch === '#') {
      let end = i + 1;
      while (end < line.length && /[a-zA-Z_]/.test(line[end])) end++;
      tokens.push({ start: i, end, type: 'keyword' });
      i = end;
      continue;
    }

    if (
      (lang === 'python' && ch === '#') ||
      ((lang === 'javascript' || lang === 'c' || lang === 'java') && line.slice(i, i + 2) === '//') ||
      (lang === 'sql' && line.slice(i, i + 2) === '--')
    ) {
      tokens.push({ start: i, end: line.length, type: 'comment' });
      break;
    }

    if (lang === 'c' && ch === '<' && line.includes('>', i + 1) && line.trimStart().startsWith('#include')) {
      const closeIdx = line.indexOf('>', i + 1) + 1;
      tokens.push({ start: i, end: closeIdx, type: 'string' });
      i = closeIdx;
      continue;
    }

    if (ch === '"' || ch === "'" || ch === '`') {
      const quote = ch;
      const start = i;
      i++;
      while (i < line.length && line[i] !== quote) {
        if (line[i] === '\\' && i + 1 < line.length) {
          i += 2;
        } else {
          i++;
        }
      }
      if (i < line.length && line[i] === quote) i++;
      tokens.push({ start, end: i, type: 'string' });
      continue;
    }

    if (/\d/.test(ch)) {
      const start = i;
      while (i < line.length && /[\d.]/.test(line[i])) i++;
      tokens.push({ start, end: i, type: 'number' });
      continue;
    }

    if (/[a-zA-Z_]/.test(ch)) {
      const start = i;
      while (i < line.length && /[a-zA-Z0-9_]/.test(line[i])) i++;
      const word = line.slice(start, i);

      if (lang === 'python' && word === 'f' && i < line.length && (line[i] === '"' || line[i] === "'")) {
        tokens.push({ start, end: start + 1, type: 'keyword' });
        continue;
      }

      const upperWord = lang === 'sql' ? word.toUpperCase() : word;
      let type: keyof typeof VSCODE_LIGHT_PLUS = 'identifier';
      if (MULTI_KEYWORDS.has(word) || (lang === 'sql' && MULTI_KEYWORDS.has(upperWord))) {
        type = 'keyword';
      } else if (MULTI_CONSTANTS.has(word) || (lang === 'sql' && MULTI_CONSTANTS.has(upperWord))) {
        type = 'constant';
      } else if (
        MULTI_BUILTINS.has(word) ||
        (lang === 'sql' && MULTI_BUILTINS.has(upperWord)) ||
        (i < line.length && line[i] === '(')
      ) {
        type = 'builtin';
      }

      tokens.push({ start, end: i, type });
      continue;
    }

    if (/[()[\]{}]/.test(ch)) {
      tokens.push({ start: i, end: i + 1, type: 'bracket' });
      i++;
      continue;
    }

    if (/[:;=+\-*/%<>&|^~!,.?$]/.test(ch)) {
      const start = i;
      while (i < line.length && /[:;=+\-*/%<>&|^~!,.?$]/.test(line[i])) i++;
      tokens.push({ start, end: i, type: 'operator' });
      continue;
    }

    i++;
  }

  return tokens;
}

export default function CodeTypingPage() {
  const { language } = useLanguage();
  const { refreshProfile } = useAuth();
  const isKo = language === 'ko';

  const [selectedLang, setSelectedLang] = useState<'all' | SpeedCodingLanguage>('python');
  const [snippetIndex, setSnippetIndex] = useState<number>(0);

  // 2-Layer Typing State
  const [typedCode, setTypedCode] = useState<string>('');
  const [cursorIndex, setCursorIndex] = useState<number>(0);
  const [autoIndentChars, setAutoIndentChars] = useState<number>(0);
  const [startTimeMs, setStartTimeMs] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [isNewRecord, setIsNewRecord] = useState<boolean>(false);
  const [bestRecords, setBestRecords] = useState<Record<string, UserSpeedRecordRow>>({});
  const [isFocused, setIsFocused] = useState<boolean>(true);

  const hiddenInputRef = useRef<HTMLTextAreaElement | null>(null);
  const activeLineRef = useRef<HTMLDivElement | null>(null);
  const completedLockRef = useRef<boolean>(false);

  // IME composition tracking
  const composingStartIndexRef = useRef<number | null>(null);
  const lastComposingLenRef = useRef<number>(0);

  // Sync #e2eff6 background on /code-typing (matching /languages)
  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '';
    return () => {
      document.body.style.backgroundColor = prevBg;
    };
  }, []);

  const pool = useMemo(() => {
    if (selectedLang === 'all') return SPEED_CODING_SNIPPETS;
    return SPEED_CODING_SNIPPETS.filter((s) => s.language === selectedLang);
  }, [selectedLang]);

  const safePoolIdx = snippetIndex % pool.length;
  const currentSnippet = pool[safePoolIdx] || SPEED_CODING_SNIPPETS[0];
  const targetCode = useMemo(
    () => currentSnippet.code.replace(/\r\n/g, '\n'),
    [currentSnippet.code]
  );
  const targetLines = useMemo(() => targetCode.split('\n'), [targetCode]);
  const userLines = useMemo(() => typedCode.split('\n'), [typedCode]);
  const maxLineCount = Math.max(targetLines.length, userLines.length);
  const lineIndices = useMemo(
    () => Array.from({ length: maxLineCount }, (_, i) => i),
    [maxLineCount]
  );

  useEffect(() => {
    fetchUserSpeedRecords().then((map) => setBestRecords(map));
  }, []);

  const resetTypingState = useCallback(() => {
    completedLockRef.current = false;
    composingStartIndexRef.current = null;
    lastComposingLenRef.current = 0;
    setTypedCode('');
    setCursorIndex(0);
    setAutoIndentChars(0);
    setStartTimeMs(null);
    setElapsedSec(0);
    setIsCompleted(false);
    setIsNewRecord(false);
    if (hiddenInputRef.current) {
      hiddenInputRef.current.value = '';
    }
    requestAnimationFrame(() => {
      hiddenInputRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    resetTypingState();
  }, [currentSnippet.id, resetTypingState]);

  // Live timer while typing
  useEffect(() => {
    if (!startTimeMs || isCompleted) return;
    const interval = setInterval(() => {
      setElapsedSec((performance.now() - startTimeMs) / 1000);
    }, 100);
    return () => clearInterval(interval);
  }, [startTimeMs, isCompleted]);

  // Cursor (line, col) calculation
  const { cursorLine, cursorCol } = useMemo(() => {
    const safeIndex = Math.max(0, Math.min(cursorIndex, typedCode.length));
    const beforeCursor = typedCode.slice(0, safeIndex);
    const lines = beforeCursor.split('\n');
    return {
      cursorLine: lines.length - 1,
      cursorCol: lines[lines.length - 1].length,
    };
  }, [typedCode, cursorIndex]);

  const getIndexFromLineAndCol = useCallback(
    (targetLine: number, targetCol: number): number => {
      const lines = typedCode.split('\n');
      const safeLine = Math.max(0, Math.min(targetLine, lines.length - 1));
      let idx = 0;
      for (let i = 0; i < safeLine; i++) {
        idx += lines[i].length + 1;
      }
      const lineLen = lines[safeLine] ? lines[safeLine].length : 0;
      const safeCol = Math.max(0, Math.min(targetCol, lineLen));
      return idx + safeCol;
    },
    [typedCode]
  );

  // Auto-scroll active line into view smoothly
  useEffect(() => {
    activeLineRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [cursorLine]);

  // Next expected key for bottom VirtualKeyboard
  const nextChar = useMemo(() => {
    if (isCompleted) return '';
    const tLine = targetLines[cursorLine];
    if (tLine === undefined) return '';
    if (cursorCol < tLine.length) {
      const ch = tLine[cursorCol];
      return ch === ' ' ? 'Space' : ch;
    }
    if (cursorLine < targetLines.length - 1) {
      return 'Enter';
    }
    return '';
  }, [isCompleted, targetLines, cursorLine, cursorCol]);

  // Line-by-line accuracy, CPM, and progress calculation
  const computeMetrics = useCallback(
    (codeStr: string, autoIndentCount: number, elapsed: number, started: number | null) => {
      if (codeStr.length === 0) {
        return { cpm: 0, accuracy: 100, progress: 0, correctChars: 0 };
      }

      const uLines = codeStr.split('\n');
      let correct = 0;
      let totalEvaluated = 0;

      for (let l = 0; l < uLines.length; l++) {
        const uLine = uLines[l] || '';
        const tLine = targetLines[l] || '';
        for (let c = 0; c < uLine.length; c++) {
          totalEvaluated++;
          if (c < tLine.length && uLine[c] === tLine[c]) {
            correct++;
          }
        }
        if (l < uLines.length - 1) {
          totalEvaluated++;
          if (l < targetLines.length - 1) {
            correct++;
          }
        }
      }

      const manualCorrect = Math.max(0, correct - autoIndentCount);
      const manualTotal = Math.max(0, totalEvaluated - autoIndentCount);
      if (manualTotal === 0) {
        return { cpm: 0, accuracy: 100, progress: 0, correctChars: correct };
      }

      const accuracy = Number(
        Math.min(100, (manualCorrect / manualTotal) * 100).toFixed(1)
      );
      const minutes = Math.max(elapsed / 60, 0.02);
      const cpm = started ? Math.min(2000, Math.round(manualCorrect / minutes)) : 0;
      const progress = Math.min(
        100,
        Math.round((correct / Math.max(1, targetCode.length)) * 100)
      );

      return { cpm, accuracy, progress, correctChars: correct };
    },
    [targetLines, targetCode.length]
  );

  const stats = useMemo(
    () => computeMetrics(typedCode, autoIndentChars, elapsedSec, startTimeMs),
    [computeMetrics, typedCode, autoIndentChars, elapsedSec, startTimeMs]
  );

  // Check completion whenever typedCode updates
  const finishSnippet = useCallback(
    async (finalCode: string, finalAutoIndent: number, startedAt: number) => {
      if (completedLockRef.current) return;
      completedLockRef.current = true;

      const finalElapsed = Math.max(0.5, (performance.now() - startedAt) / 1000);
      setElapsedSec(finalElapsed);
      setIsCompleted(true);

      const finalMetrics = computeMetrics(
        finalCode,
        finalAutoIndent,
        finalElapsed,
        startedAt
      );

      const beatRecord = await saveSpeedCodingRecord({
        snippetId: currentSnippet.id,
        language: currentSnippet.language,
        cpm: finalMetrics.cpm,
        accuracy: finalMetrics.accuracy,
      });

      if (beatRecord) {
        setIsNewRecord(true);
        const updatedMap = await fetchUserSpeedRecords();
        setBestRecords(updatedMap);
        await refreshProfile();
      }
    },
    [computeMetrics, currentSnippet.id, currentSnippet.language, refreshProfile]
  );

  const updateTypedCode = useCallback(
    (nextCode: string, nextCursor: number, addedAutoIndent = 0) => {
      if (completedLockRef.current) return;

      let activeStart = startTimeMs;
      if (!activeStart && nextCode.length > 0) {
        activeStart = performance.now();
        setStartTimeMs(activeStart);
      }

      const nextAuto = Math.max(0, autoIndentChars + addedAutoIndent);
      if (addedAutoIndent !== 0) {
        setAutoIndentChars(nextAuto);
      }

      setTypedCode(nextCode);
      setCursorIndex(nextCursor);

      if (activeStart) {
        const uLines = nextCode.split('\n');
        const allLinesFilled =
          uLines.length >= targetLines.length &&
          targetLines.every(
            (tLine, idx) => tLine.length === 0 || (uLines[idx] || '').length >= tLine.length
          );

        if (allLinesFilled) {
          void finishSnippet(nextCode, nextAuto, activeStart);
        }
      }
    },
    [startTimeMs, autoIndentChars, targetLines, finishSnippet]
  );

  const handleStageClick = () => {
    composingStartIndexRef.current = null;
    lastComposingLenRef.current = 0;
    if (hiddenInputRef.current) {
      hiddenInputRef.current.value = '';
    }
    hiddenInputRef.current?.focus();
  };

  // IME Composition Handlers
  const handleCompositionStart = () => {
    composingStartIndexRef.current = cursorIndex;
    lastComposingLenRef.current = 0;
  };

  const handleCompositionUpdate = (e: React.CompositionEvent<HTMLTextAreaElement>) => {
    if (isCompleted) return;
    const composingText = e.data;
    if (!composingText) return;

    if (composingStartIndexRef.current === null) {
      composingStartIndexRef.current = cursorIndex;
      lastComposingLenRef.current = 0;
    }

    const startIdx = composingStartIndexRef.current;
    const lenToReplace = lastComposingLenRef.current;
    const safeStart = Math.max(0, Math.min(startIdx, typedCode.length));
    const nextCode =
      typedCode.slice(0, safeStart) +
      composingText +
      typedCode.slice(safeStart + lenToReplace);

    lastComposingLenRef.current = composingText.length;
    updateTypedCode(nextCode, safeStart + composingText.length);
  };

  const handleCompositionEnd = (e: React.CompositionEvent<HTMLTextAreaElement>) => {
    if (!isCompleted && e.data && composingStartIndexRef.current !== null) {
      const startIdx = composingStartIndexRef.current;
      const lenToReplace = lastComposingLenRef.current;
      const safeStart = Math.max(0, Math.min(startIdx, typedCode.length));
      const nextCode =
        typedCode.slice(0, safeStart) +
        e.data +
        typedCode.slice(safeStart + lenToReplace);
      updateTypedCode(nextCode, safeStart + e.data.length);
    }
    composingStartIndexRef.current = null;
    lastComposingLenRef.current = 0;
    if (hiddenInputRef.current) {
      hiddenInputRef.current.value = '';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (isCompleted) {
      e.target.value = '';
      return;
    }
    const val = e.target.value;
    if (val && composingStartIndexRef.current === null) {
      const safeIdx = Math.max(0, Math.min(cursorIndex, typedCode.length));
      const nextCode = typedCode.slice(0, safeIdx) + val + typedCode.slice(safeIdx);
      e.target.value = '';
      updateTypedCode(nextCode, safeIdx + val.length);
    }
  };

  const rotateNext = useCallback(() => {
    setSnippetIndex((prev) => (prev + 1) % pool.length);
  }, [pool.length]);

  const rotatePrev = useCallback(() => {
    setSnippetIndex((prev) => (prev - 1 + pool.length) % pool.length);
  }, [pool.length]);

  const rotateRandom = useCallback(() => {
    if (pool.length <= 1) {
      resetTypingState();
      return;
    }
    let next = safePoolIdx;
    while (next === safePoolIdx) {
      next = Math.floor(Math.random() * pool.length);
    }
    setSnippetIndex(next);
  }, [pool.length, resetTypingState, safePoolIdx]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.nativeEvent.isComposing || e.key === 'Process' || e.key === 'HangulMode') {
      return;
    }

    if (isCompleted) {
      if (e.key === 'Enter') {
        e.preventDefault();
        rotateNext();
      }
      return;
    }

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setCursorIndex((prev) => Math.max(0, prev - 1));
      return;
    }

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setCursorIndex((prev) => Math.min(typedCode.length, prev + 1));
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cursorLine > 0) {
        setCursorIndex(getIndexFromLineAndCol(cursorLine - 1, cursorCol));
      } else {
        setCursorIndex(0);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cursorLine < userLines.length - 1) {
        setCursorIndex(getIndexFromLineAndCol(cursorLine + 1, cursorCol));
      } else {
        setCursorIndex(typedCode.length);
      }
      return;
    }

    if (e.key === 'Home') {
      e.preventDefault();
      setCursorIndex(getIndexFromLineAndCol(cursorLine, 0));
      return;
    }

    if (e.key === 'End') {
      e.preventDefault();
      const currentLineLen = userLines[cursorLine] ? userLines[cursorLine].length : 0;
      setCursorIndex(getIndexFromLineAndCol(cursorLine, currentLineLen));
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const safeIdx = Math.max(0, Math.min(cursorIndex, typedCode.length));
      const nextCode = typedCode.slice(0, safeIdx) + '    ' + typedCode.slice(safeIdx);
      updateTypedCode(nextCode, safeIdx + 4);
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const safeIdx = Math.max(0, Math.min(cursorIndex, typedCode.length));
      const beforeCursor = typedCode.slice(0, safeIdx);
      const afterCursor = typedCode.slice(safeIdx);

      let nextLineIdx = cursorLine + 1;
      let newlines = '\n';
      let skippedBlankNewlines = 0;

      while (
        nextLineIdx < targetLines.length - 1 &&
        targetLines[nextLineIdx] === ''
      ) {
        newlines += '\n';
        skippedBlankNewlines += 1;
        nextLineIdx += 1;
      }

      const nextTargetLine = targetLines[nextLineIdx] ?? '';
      let autoIndent = '';

      if (nextTargetLine.length > 0) {
        const match = nextTargetLine.match(/^( +)/);
        autoIndent = match ? match[1] : '';
      }

      const insertText = newlines + autoIndent;
      updateTypedCode(
        beforeCursor + insertText + afterCursor,
        safeIdx + insertText.length,
        skippedBlankNewlines + autoIndent.length
      );
      return;
    }

    if (e.key === 'Backspace') {
      e.preventDefault();
      if (cursorIndex > 0) {
        const safeIdx = Math.max(0, Math.min(cursorIndex, typedCode.length));
        const beforeCursor = typedCode.slice(0, safeIdx);
        const afterCursor = typedCode.slice(safeIdx);

        const lastNewlineIdx = beforeCursor.lastIndexOf('\n');
        const currentLineBeforeCursor =
          lastNewlineIdx === -1 ? beforeCursor : beforeCursor.slice(lastNewlineIdx + 1);

        if (
          currentLineBeforeCursor.length >= 4 &&
          currentLineBeforeCursor.endsWith('    ') &&
          /^\s+$/.test(currentLineBeforeCursor)
        ) {
          updateTypedCode(
            beforeCursor.slice(0, -4) + afterCursor,
            Math.max(0, safeIdx - 4),
            autoIndentChars >= 4 ? -4 : 0
          );
        } else {
          updateTypedCode(
            beforeCursor.slice(0, -1) + afterCursor,
            Math.max(0, safeIdx - 1)
          );
        }
      }
      return;
    }

    if (e.key === 'Delete') {
      e.preventDefault();
      if (cursorIndex < typedCode.length) {
        const safeIdx = Math.max(0, Math.min(cursorIndex, typedCode.length));
        updateTypedCode(
          typedCode.slice(0, safeIdx) + typedCode.slice(safeIdx + 1),
          safeIdx
        );
      }
      return;
    }

    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      const safeIdx = Math.max(0, Math.min(cursorIndex, typedCode.length));
      const nextCode = typedCode.slice(0, safeIdx) + e.key + typedCode.slice(safeIdx);
      updateTypedCode(nextCode, safeIdx + 1);
    }
  };

  const personalBest = bestRecords[currentSnippet.id];

  return (
    <div className="typing-zen-shell">
      <div className="typing-zen-inner">
        {/* 1. Sleek Top Control Bar: Language Pills + Snippet Selector + Icon Controls + Ranking */}
        <div className="typing-zen-controls">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            {SPEED_CODING_LANGUAGES.map((langTab) => {
              const active = selectedLang === langTab.id;
              return (
                <button
                  key={langTab.id}
                  type="button"
                  onClick={() => {
                    setSelectedLang(langTab.id);
                    setSnippetIndex(0);
                  }}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '9999px',
                    border: active ? '1px solid #06b6d4' : '1px solid rgba(148, 163, 184, 0.2)',
                    background: active ? '#06b6d4' : 'rgba(15, 23, 42, 0.88)',
                    color: active ? '#ffffff' : '#94a3b8',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease',
                  }}
                >
                  {isKo ? langTab.labelKo : langTab.labelEn}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '7px', flexWrap: 'wrap' }}>
            {/* Compact Snippet Selector Dropdown */}
            <select
              value={safePoolIdx}
              aria-label={isKo ? '코드 예제 선택' : 'Select code snippet'}
              onChange={(e) => {
                setSnippetIndex(Number(e.target.value));
                e.currentTarget.blur();
              }}
              style={{
                height: '36px',
                maxWidth: '240px',
                padding: '0 14px',
                borderRadius: '9999px',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                background: 'rgba(15, 23, 42, 0.88)',
                color: '#f8fafc',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              {pool.map((snip, idx) => {
                const rec = bestRecords[snip.id];
                const title = isKo ? snip.titleKo : snip.titleEn;
                const label = `${idx + 1}/${pool.length} · ${title}${rec ? ` (${rec.best_cpm})` : ''}`;
                return (
                  <option key={snip.id} value={idx}>
                    {label}
                  </option>
                );
              })}
            </select>

            <button
              type="button"
              onClick={rotatePrev}
              title={isKo ? '이전 예제' : 'Previous snippet'}
              aria-label={isKo ? '이전 예제' : 'Previous snippet'}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '9999px',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                background: 'rgba(15, 23, 42, 0.88)',
                color: '#94a3b8',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ChevronLeft size={16} />
            </button>

            <button
              type="button"
              onClick={rotateNext}
              title={isKo ? '다음 예제' : 'Next snippet'}
              aria-label={isKo ? '다음 예제' : 'Next snippet'}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '9999px',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                background: 'rgba(15, 23, 42, 0.88)',
                color: '#94a3b8',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <ChevronRight size={16} />
            </button>

            <button
              type="button"
              onClick={rotateRandom}
              title={isKo ? '랜덤 예제' : 'Random snippet'}
              aria-label={isKo ? '랜덤 예제' : 'Random snippet'}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '9999px',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                background: 'rgba(15, 23, 42, 0.88)',
                color: '#94a3b8',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Shuffle size={14} />
            </button>

            <button
              type="button"
              onClick={resetTypingState}
              title={isKo ? '초기화' : 'Reset'}
              aria-label={isKo ? '초기화' : 'Reset'}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '9999px',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                background: 'rgba(15, 23, 42, 0.88)',
                color: '#94a3b8',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={14} />
            </button>

            <Link
              href="/ranking?tab=speed"
              style={{
                height: '34px',
                padding: '0 14px',
                borderRadius: '9999px',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                background: 'rgba(15, 23, 42, 0.88)',
                color: '#f8fafc',
                fontSize: '0.8rem',
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                whiteSpace: 'nowrap',
              }}
            >
              <Trophy size={13} color="#06b6d4" />
              <span>{isKo ? '타수 랭킹' : 'Ranking'}</span>
            </Link>
          </div>
        </div>

        {/* 2. Inline 4-Metric HUD + Thin Cyan Progress Hairline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flexShrink: 0 }}>
          <div className="typing-zen-hud">
            <div>
              <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#94a3b8' }}>
                {isKo ? '속도' : 'Speed'}
              </div>
              <div
                style={{
                  marginTop: '2px',
                  fontFamily: 'var(--font-mono)',
                  fontVariantNumeric: 'tabular-nums',
                  fontSize: '1.52rem',
                  fontWeight: 800,
                  color: '#06b6d4',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                }}
              >
                {stats.cpm}{' '}
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#38bdf8' }}>CPM</span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#94a3b8' }}>
                {isKo ? '정확도' : 'Accuracy'}
              </div>
              <div
                style={{
                  marginTop: '2px',
                  fontFamily: 'var(--font-mono)',
                  fontVariantNumeric: 'tabular-nums',
                  fontSize: '1.52rem',
                  fontWeight: 800,
                  color: '#34d399',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                }}
              >
                {stats.accuracy}
                <span style={{ fontSize: '0.92rem', fontWeight: 700 }}>%</span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#94a3b8' }}>
                {isKo ? '시간' : 'Time'}
              </div>
              <div
                style={{
                  marginTop: '2px',
                  fontFamily: 'var(--font-mono)',
                  fontVariantNumeric: 'tabular-nums',
                  fontSize: '1.52rem',
                  fontWeight: 800,
                  color: '#f8fafc',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                }}
              >
                {elapsedSec.toFixed(1)}s
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.76rem', fontWeight: 600, color: '#94a3b8' }}>
                {isKo ? '최고 기록' : 'Personal Best'}
              </div>
              <div
                style={{
                  marginTop: '2px',
                  fontFamily: 'var(--font-mono)',
                  fontVariantNumeric: 'tabular-nums',
                  fontSize: '1.52rem',
                  fontWeight: 800,
                  color: '#f8fafc',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                }}
              >
                {personalBest ? (
                  <>
                    {personalBest.best_cpm}{' '}
                    <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#94a3b8' }}>CPM</span>
                  </>
                ) : (
                  <span style={{ color: '#94a3b8' }}>-</span>
                )}
              </div>
            </div>
          </div>

          {/* Slim Bright Cyan Progress Hairline */}
          <div
            style={{
              height: '4px',
              width: '100%',
              borderRadius: '9999px',
              background: 'rgba(51, 65, 85, 0.65)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${stats.progress}%`,
                height: '100%',
                borderRadius: '9999px',
                background: isCompleted ? '#10b981' : '#06b6d4',
                transition: 'width 0.08s linear',
              }}
            />
          </div>
        </div>

        {/* 3. Centerpiece Light Code Typing Editor */}
        <section
          onClick={handleStageClick}
          style={{
            flex: '1 1 auto',
            minHeight: '210px',
            background: 'rgba(15, 23, 42, 0.88)',
            border: isCompleted ? '1.5px solid #10b981' : '1px solid rgba(148, 163, 184, 0.2)',
            borderRadius: '18px',
            boxShadow: '0 4px 20px -6px rgba(15, 23, 42, 0.06)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            cursor: 'text',
            position: 'relative',
          }}
        >
          {/* Hidden textarea capturing keystrokes & IME composition */}
          <textarea
            ref={hiddenInputRef}
            defaultValue=""
            onChange={handleInputChange}
            onCompositionStart={handleCompositionStart}
            onCompositionUpdate={handleCompositionUpdate}
            onCompositionEnd={handleCompositionEnd}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onPaste={(e) => e.preventDefault()}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            autoFocus
            aria-label="Code typing editor input"
            style={{
              position: 'absolute',
              opacity: 0,
              pointerEvents: 'none',
              top: 0,
              left: 0,
              width: '1px',
              height: '1px',
            }}
          />

          {/* Subtle Slim File Info Bar */}
          <div
            style={{
              height: '38px',
              padding: '0 18px',
              background: 'rgba(30, 41, 59, 0.72)',
              borderBottom: '1px solid rgba(148, 163, 184, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
              <Code2 size={13} color={isCompleted ? '#059669' : '#06b6d4'} />
              <span style={{ color: '#f8fafc', fontWeight: 700 }}>{currentSnippet.fileName}</span>
              <span
                style={{
                  color: '#94a3b8',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                · {isKo ? currentSnippet.titleKo : currentSnippet.titleEn}
              </span>
              {isCompleted && (
                <span style={{ color: '#34d399', fontWeight: 800, marginLeft: '4px' }}>
                  {isKo ? '✓ 완주' : '✓ Done'}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#94a3b8', flexShrink: 0 }}>
              {!isFocused && !isCompleted && (
                <span style={{ color: '#38bdf8', fontFamily: 'var(--font-sans)', fontWeight: 600 }}>
                  {isKo ? '클릭하여 입력' : 'Click to focus'}
                </span>
              )}
              <span>
                Ln {String(cursorLine + 1).padStart(2, '0')}/{String(targetLines.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* 2-Layer Ghost + Typed Light Syntax Surface */}
          <div
            style={{
              flex: '1 1 auto',
              minHeight: 0,
              overflowY: 'auto',
              padding: '18px 0 22px',
              background: 'rgba(15, 23, 42, 0.88)',
              fontFamily: 'var(--font-mono), monospace',
              fontVariantLigatures: 'none',
              fontFeatureSettings: '"liga" 0, "calt" 0',
              fontSize: '1.16rem',
              lineHeight: 1.85,
              color: '#f8fafc',
              position: 'relative',
            }}
          >
            {lineIndices.map((lineIdx) => {
              const targetLineText = targetLines[lineIdx] || '';
              const userLineText = userLines[lineIdx] !== undefined ? userLines[lineIdx] : null;
              const isCursorOnThisLine = !isCompleted && cursorLine === lineIdx;
              const rowBg = isCursorOnThisLine ? 'rgba(56, 189, 248, 0.12)' : '#0f172a';

              return (
                <div
                  key={lineIdx}
                  ref={isCursorOnThisLine ? activeLineRef : null}
                  onClick={(e) => {
                    e.stopPropagation();
                    const maxCol = (userLines[lineIdx] || '').length;
                    setCursorIndex(getIndexFromLineAndCol(lineIdx, maxCol));
                    hiddenInputRef.current?.focus();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    background: rowBg,
                    minHeight: '36px',
                    cursor: 'text',
                  }}
                >
                  {/* Line Number Gutter */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setCursorIndex(getIndexFromLineAndCol(lineIdx, 0));
                      hiddenInputRef.current?.focus();
                    }}
                    style={{
                      width: '52px',
                      minWidth: '52px',
                      alignSelf: 'stretch',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      paddingRight: '16px',
                      userSelect: 'none',
                      color: isCursorOnThisLine ? '#38bdf8' : '#94a3b8',
                      fontSize: '0.84rem',
                      fontWeight: isCursorOnThisLine ? 700 : 500,
                      cursor: 'pointer',
                    }}
                  >
                    <span>{lineIdx + 1}</span>
                  </div>

                  {/* 2-Layer Code Surface */}
                  <div
                    style={{
                      position: 'relative',
                      flex: 1,
                      padding: '0 22px 0 8px',
                      fontFamily: 'inherit',
                      fontSize: 'inherit',
                      lineHeight: 'inherit',
                      letterSpacing: 'normal',
                      display: 'flex',
                      alignItems: 'center',
                      whiteSpace: 'pre',
                    }}
                  >
                    {/* Layer 1: Muted Ghost Target Code */}
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        const maxCol = (userLines[lineIdx] || '').length;
                        setCursorIndex(getIndexFromLineAndCol(lineIdx, maxCol));
                        hiddenInputRef.current?.focus();
                      }}
                      style={{
                        color: 'rgba(226, 232, 240, 0.28)',
                        userSelect: 'none',
                        whiteSpace: 'pre',
                        fontFamily: 'inherit',
                        fontSize: 'inherit',
                        lineHeight: 'inherit',
                        letterSpacing: 'inherit',
                        cursor: 'text',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      {targetLineText || ' '}
                    </div>

                    {/* Layer 2: Real-Time Typed Code Overlay + Bright Cyan Caret */}
                    {userLineText !== null && (() => {
                      const lineTokens = tokenizeCodeLine(userLineText, currentSnippet.language);
                      const completedTokens = lineTokens.filter(
                        (t) => userLineText.length >= t.end
                      );

                      return (
                        <div
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: '8px',
                            bottom: 0,
                            display: 'flex',
                            alignItems: 'center',
                            whiteSpace: 'pre',
                            fontFamily: 'inherit',
                            fontSize: 'inherit',
                            lineHeight: 'inherit',
                            letterSpacing: 'inherit',
                            userSelect: 'none',
                          }}
                        >
                          {userLineText.split('').map((userChar, colIdx) => {
                            const isCursorHere = isCursorOnThisLine && cursorCol === colIdx;
                            const token = completedTokens.find(
                              (t) => colIdx >= t.start && colIdx < t.end
                            );
                            const syntaxColor = token
                              ? VSCODE_LIGHT_PLUS[token.type] || VSCODE_LIGHT_PLUS.default
                              : VSCODE_LIGHT_PLUS.default;

                            const targetChar = targetLineText[colIdx];
                            const isCharError =
                              targetChar === undefined || userChar !== targetChar;

                            return (
                              <React.Fragment key={colIdx}>
                                {isCursorHere && (
                                  <span
                                    style={{
                                      display: 'inline-block',
                                      width: '2px',
                                      height: '1.22em',
                                      background: '#06b6d4',
                                      animation: 'ideCursorBlink 1s step-end infinite',
                                      verticalAlign: 'middle',
                                      margin: '0 -1px',
                                      position: 'relative',
                                      zIndex: 10,
                                    }}
                                  />
                                )}
                                <span
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCursorIndex(getIndexFromLineAndCol(lineIdx, colIdx));
                                    hiddenInputRef.current?.focus();
                                  }}
                                  style={{
                                    display: 'inline-block',
                                    color: isCharError ? VSCODE_LIGHT_PLUS.error : syntaxColor,
                                    background: isCharError ? 'rgba(239, 68, 68, 0.28)' : rowBg,
                                    fontWeight:
                                      token &&
                                      (token.type === 'keyword' || token.type === 'builtin')
                                        ? 700
                                        : 600,
                                    borderRadius: '2px',
                                    cursor: 'text',
                                  }}
                                >
                                  {userChar}
                                </span>
                              </React.Fragment>
                            );
                          })}

                          {/* Always-blinking Caret at End of Active Line */}
                          {isCursorOnThisLine && cursorCol >= userLineText.length && (
                            <span
                              style={{
                                display: 'inline-block',
                                width: '2px',
                                height: '1.22em',
                                background: '#06b6d4',
                                animation: 'ideCursorBlink 1s step-end infinite',
                                verticalAlign: 'middle',
                                marginLeft: userLineText.length === 0 ? '0px' : '-1px',
                                position: 'relative',
                                zIndex: 10,
                              }}
                            />
                          )}

                          {/* End-of-line Newline Guide */}
                          {isCursorOnThisLine &&
                            lineIdx < targetLines.length - 1 &&
                            userLineText.length >= targetLineText.length && (
                              <span
                                style={{
                                  color: '#38bdf8',
                                  fontSize: '0.84em',
                                  marginLeft: '5px',
                                  userSelect: 'none',
                                  fontWeight: 700,
                                }}
                              >
                                ↵
                              </span>
                            )}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Completion Result Banner */}
        {isCompleted && (
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'rgba(16, 185, 129, 0.14)',
              border: '1.5px solid #86efac',
              borderRadius: '14px',
              padding: '12px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: '#dcfce7',
                  border: '1px solid #86efac',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <CheckCircle2 size={20} color="#059669" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#f8fafc' }}>
                    {isKo ? '완주 완료' : 'Complete'}
                  </span>
                  {isNewRecord && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '2px 8px',
                        borderRadius: '9999px',
                        background: '#fef08a',
                        border: '1px solid #facc15',
                        color: '#facc15',
                        fontSize: '0.7rem',
                        fontWeight: 800,
                      }}
                    >
                      <Trophy size={11} />
                      {isKo ? '신기록' : 'NEW BEST'}
                    </span>
                  )}
                </div>
                <div
                  style={{
                    fontSize: '0.8rem',
                    color: '#cbd5e1',
                    marginTop: '2px',
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {`${stats.cpm} CPM · ${stats.accuracy}% · ${elapsedSec.toFixed(1)}s`}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                onClick={resetTypingState}
                style={{
                  padding: '8px 14px',
                  borderRadius: '10px',
                  background: 'rgba(15, 23, 42, 0.88)',
                  border: '1px solid rgba(148, 163, 184, 0.26)',
                  color: '#cbd5e1',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <RotateCcw size={14} />
                <span>{isKo ? '다시하기' : 'Retry'}</span>
              </button>

              <button
                type="button"
                onClick={rotateNext}
                style={{
                  padding: '8px 16px',
                  borderRadius: '10px',
                  background: '#06b6d4',
                  border: '1px solid #06b6d4',
                  color: '#ffffff',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>{isKo ? '다음 (Enter)' : 'Next (Enter)'}</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* 5. Centered Cosmic Dark Mechanical Virtual Keyboard */}
        <div
          style={{
            flex: '0 0 auto',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: '4px',
          }}
        >
          <div style={{ width: '100%', maxWidth: 'clamp(660px, 62vw, 840px)' }}>
            <VirtualKeyboard nextChar={nextChar} theme="dark" />
          </div>
        </div>
      </div>
    </div>
  );
}
