'use client';

import React, { useMemo } from 'react';
import type { ConceptSceneState } from './registry';
import {
  type ConceptSceneProps,
  KineticTitleStage,
  MemoryBox,
  SceneStage,
  StatusPill,
  usePhaseSfx,
  useSceneEntry,
} from './ConceptScenePrimitives';

/* ============================================================================
 * Shared lightweight JavaScript syntax highlighter & compact code box
 * ========================================================================== */

const JS_KEYWORDS = new Set([
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'true',
  'false',
  'null',
  'undefined',
]);

const JS_METHODS = new Set([
  'filter',
  'find',
  'reduce',
  'addEventListener',
  'log',
  'console',
]);

function renderJsLine(code: string, dark = false): React.ReactNode {
  const tokenRe =
    /("[^"]*"|'[^']*'|\.\.\.|=>|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][A-Za-z0-9_$]*\b|[=+\-*/<>!&|?:,\[\](){}])/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = tokenRe.exec(code)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span key={k++} style={{ color: dark ? '#e2e8f0' : '#0f172a' }}>
          {code.slice(lastIndex, match.index)}
        </span>
      );
    }
    const tok = match[0];
    let color = dark ? '#e2e8f0' : '#0f172a';
    let fontWeight: number | undefined;

    if (tok.startsWith('"') || tok.startsWith("'")) {
      color = dark ? '#fbbf24' : '#d97706';
      fontWeight = 700;
    } else if (/^\d/.test(tok)) {
      color = dark ? '#34d399' : '#059669';
      fontWeight = 800;
    } else if (JS_KEYWORDS.has(tok)) {
      color = dark ? '#60a5fa' : '#2563eb';
      fontWeight = 800;
    } else if (JS_METHODS.has(tok)) {
      color = dark ? '#c084fc' : '#7c3aed';
      fontWeight = 800;
    } else if (tok === '...' || tok === '=>' || /^[=+\-*/<>!&|?]+$/.test(tok)) {
      color = dark ? '#f472b6' : '#db2777';
      fontWeight = 800;
    }

    parts.push(
      <span key={k++} style={{ color, fontWeight }}>
        {tok}
      </span>
    );
    lastIndex = tokenRe.lastIndex;
  }

  if (lastIndex < code.length) {
    parts.push(
      <span key={k++} style={{ color: dark ? '#e2e8f0' : '#0f172a' }}>
        {code.slice(lastIndex)}
      </span>
    );
  }
  return parts;
}

function JsCodeBox({
  lines,
  dark = false,
  highlightLine = -1,
  minWidth = 300,
  fontSize = '0.96rem',
  label,
}: {
  lines: string[];
  dark?: boolean;
  highlightLine?: number;
  minWidth?: number;
  fontSize?: string;
  label?: string;
}) {
  return (
    <div
      className="cm-card-rise"
      style={{
        minWidth: `${minWidth}px`,
        maxWidth: '640px',
        borderRadius: '14px',
        background: dark ? '#0f172a' : '#ffffff',
        border: dark ? '2px solid rgba(255,255,255,0.18)' : '2.5px solid rgba(15,23,42,0.12)',
        boxShadow: '0 8px 20px rgba(15, 23, 42, 0.14)',
        padding: label ? '8px 16px 11px' : '10px 16px',
        fontFamily: 'var(--font-mono)',
        fontSize,
        fontWeight: 700,
        lineHeight: 1.5,
      }}
    >
      {label && (
        <div
          style={{
            fontSize: '0.68rem',
            fontWeight: 900,
            letterSpacing: '0.05em',
            color: dark ? '#94a3b8' : '#64748b',
            marginBottom: '4px',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </div>
      )}
      {lines.map((line, i) => {
        const isHi = highlightLine === i;
        return (
          <div
            key={i}
            style={{
              padding: '2px 8px',
              margin: '0 -8px',
              borderRadius: '8px',
              whiteSpace: 'pre',
              background: isHi
                ? dark
                  ? 'rgba(244, 196, 39, 0.22)'
                  : 'rgba(244, 196, 39, 0.34)'
                : 'transparent',
              borderLeft: isHi ? '3px solid #f59e0b' : '3px solid transparent',
            }}
          >
            {renderJsLine(line, dark)}
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 1. Lv.29 — JsFilterFindConceptScene (filter() vs find())
 * ========================================================================== */

const FILTER_TILES = ['F', 'I', 'L', 'T', 'E', 'R'];
const FILTER_NUMS = [5, 12, 8, 20];

export function JsFilterFindConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        mascot: {
          mood: 'neutral',
          badge: 'filter()',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'filter() checks every item and returns a new array of all matches!'
            : 'filter()는 끝까지 모두 검사해서 조건에 맞는 값을 새 배열로 모아요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'happy',
          badge: 'find()',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'find() stops immediately at the first match and returns that value!'
            : 'find()는 첫 번째 일치 값을 찾자마자 바로 멈추고 값 하나만 돌려줘요!',
        },
        transition: 'iris',
        irisColor: '#8B5CF6',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'filter vs find',
          badgeBg: '#059669',
          speech: isEn
            ? 'Need all matches? Use filter(). Need just the first one? Use find()!'
            : '모두 모을 땐 filter(), 첫 하나만 찾을 땐 find()를 기억하세요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, FILTER_TILES.length, metas);

  // Scene 1: check index 0(5)->1(12)->2(8)->3(20)->done(4)
  const sc1Phase =
    sceneLocalMs < 900
      ? 0
      : sceneLocalMs < 1800
        ? 1
        : sceneLocalMs < 2700
          ? 2
          : sceneLocalMs < 3600
            ? 3
            : 4;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0 || p === 2) sfx.pop(420);
    else if (p === 1 || p === 3) sfx.pop(680);
    else sfx.ding([523, 659, 784]);
  });

  // Scene 2: check index 0(5)->1(12, STOP!)->2(return 12)
  const sc2Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(420);
    else if (p === 1) sfx.pop(740);
    else sfx.ding([587, 784]);
  });

  // Scene 3: positive comparison summary
  const sc3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2000 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={FILTER_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const collected = FILTER_NUMS.filter((n, idx) => idx <= sc1Phase && n > 10);
    return (
      <SceneStage stageKey={`js-filter-1-${sceneCycleKey}`} gap={14}>
        <JsCodeBox lines={['[5, 12, 8, 20].filter(x => x > 10)']} minWidth={380} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {FILTER_NUMS.map((num, idx) => {
            const isActive = sc1Phase === idx;
            const checked = sc1Phase >= idx;
            const pass = num > 10;
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <div
                  className={isActive ? 'cm-zoom-ring' : undefined}
                  style={{
                    width: '66px',
                    height: '58px',
                    borderRadius: '14px',
                    background: !checked
                      ? '#ffffff'
                      : pass
                        ? '#dcfce7'
                        : '#f1f5f9',
                    border: isActive
                      ? '3px solid #f59e0b'
                      : checked && pass
                        ? '2.5px solid #16a34a'
                        : '2px solid #cbd5e1',
                    color: checked && !pass ? '#94a3b8' : '#0f172a',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.25rem',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 6px 14px rgba(15,23,42,0.1)',
                    opacity: checked && !pass ? 0.55 : 1,
                    transition: 'all 0.22s ease',
                  }}
                >
                  {num}
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    fontWeight: 900,
                    color: !checked ? '#94a3b8' : pass ? '#16a34a' : '#64748b',
                  }}
                >
                  {!checked ? '...' : pass ? 'O (>10)' : 'X'}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <StatusPill
            text={isEn ? 'All Checked' : '끝까지 검사'}
            bg="#0284c7"
            color="#ffffff"
          />
          <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0f172a' }}>→</span>
          <StatusPill
            text={`[${collected.join(', ')}]`}
            bg="#0f172a"
            color="#4ade80"
            pulse={sc1Phase >= 4}
          />
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`js-filter-2-${sceneCycleKey}`} gap={14}>
        <JsCodeBox lines={['[5, 12, 8, 20].find(x => x > 10)']} minWidth={380} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {FILTER_NUMS.map((num, idx) => {
            const isCheck0 = idx === 0 && sc2Phase >= 0;
            const isFound = idx === 1 && sc2Phase >= 1;
            const isSkipped = idx >= 2 && sc2Phase >= 1;
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <div
                  className={isFound ? 'cm-zoom-ring' : undefined}
                  style={{
                    width: '66px',
                    height: '58px',
                    borderRadius: '14px',
                    background: isFound
                      ? '#ede9fe'
                      : isSkipped
                        ? '#f8fafc'
                        : isCheck0
                          ? '#f1f5f9'
                          : '#ffffff',
                    border: isFound
                      ? '3px solid #7c3aed'
                      : idx === 0 && sc2Phase === 0
                        ? '3px solid #f59e0b'
                        : '2px dashed #cbd5e1',
                    color: isFound ? '#5b21b6' : '#94a3b8',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.25rem',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: isFound
                      ? '0 0 0 5px rgba(124, 58, 237, 0.25), 0 8px 18px rgba(15,23,42,0.14)'
                      : '0 4px 10px rgba(15,23,42,0.08)',
                    opacity: isSkipped ? 0.42 : 1,
                    transition: 'all 0.22s ease',
                  }}
                >
                  {num}
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.76rem',
                    fontWeight: 900,
                    color: isFound ? '#7c3aed' : '#64748b',
                  }}
                >
                  {idx === 0 ? 'X' : isFound ? 'STOP!' : isSkipped ? 'SKIP' : '...'}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <StatusPill
            text={isEn ? 'Stops at 1st Match' : '첫 일치에서 즉시 종료'}
            bg="#7c3aed"
            color="#ffffff"
          />
          <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0f172a' }}>→</span>
          <StatusPill
            text={sc2Phase >= 1 ? '12' : '...'}
            bg="#0f172a"
            color="#fbbf24"
            pulse={sc2Phase >= 2}
          />
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`js-filter-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '295px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #0284c7',
            padding: '14px 16px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '1.15rem',
                fontWeight: 900,
                color: '#0284c7',
              }}
            >
              filter()
            </span>
            <span
              style={{
                padding: '3px 10px',
                borderRadius: '999px',
                background: '#e0f2fe',
                color: '#0369a1',
                fontSize: '0.76rem',
                fontWeight: 900,
              }}
            >
              {isEn ? 'Array' : '배열 반환'}
            </span>
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#334155' }}>
            {isEn ? 'Checks all items, collects every match' : '끝까지 돌아 조건 일치 전부 수집'}
          </div>
          <div
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              background: '#0f172a',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              fontWeight: 800,
              color: '#4ade80',
            }}
          >
            =&gt; [12, 20]
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '295px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #7c3aed',
            padding: '14px 16px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            opacity: sc3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '1.15rem',
                fontWeight: 900,
                color: '#7c3aed',
              }}
            >
              find()
            </span>
            <span
              style={{
                padding: '3px 10px',
                borderRadius: '999px',
                background: '#ede9fe',
                color: '#6d28d9',
                fontSize: '0.76rem',
                fontWeight: 900,
              }}
            >
              {isEn ? '1 Value' : '값 1개 반환'}
            </span>
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#334155' }}>
            {isEn ? 'Stops at the first matching item' : '첫 일치 요소에서 즉시 탐색 종료'}
          </div>
          <div
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              background: '#0f172a',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              fontWeight: 800,
              color: '#fbbf24',
            }}
          >
            =&gt; 12
          </div>
        </div>
      </div>

      {sc3Phase >= 2 && (
        <StatusPill
          text={isEn ? 'filter() = All [ ]  |  find() = First 1' : 'filter() = 전부 [ ]  |  find() = 첫 1개'}
          bg="#059669"
          color="#ffffff"
          pulse
        />
      )}
    </SceneStage>
  );
}

/* ============================================================================
 * 2. Lv.30 — JsReduceConceptScene (reduce() 누적 집계)
 * ========================================================================== */

const REDUCE_TILES = ['R', 'E', 'D', 'U', 'C', 'E'];
const REDUCE_ITEMS = [10, 20, 30];

export function JsReduceConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'neutral',
          badge: 'init = 0',
          badgeBg: '#059669',
          speech: isEn
            ? 'reduce() starts by putting the initial value 0 into the acc box!'
            : 'reduce()는 먼저 초깃값 0을 누적 상자 acc에 넣고 시작해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#E0F2FE',
        mascot: {
          mood: 'happy',
          badge: 'acc + cur',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Each item flows into acc one by one until a single total remains!'
            : '배열 요소가 차례로 더해져 하나의 결과값 60으로 합쳐져요!',
        },
        transition: 'iris',
        irisColor: '#2563eb',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'reduce()',
          badgeBg: '#d97706',
          speech: isEn
            ? 'Remember the 3 pieces: acc (total), cur (item), and init (start)!'
            : '누적값 acc, 현재 요소 cur, 초깃값 init 3가지만 기억하세요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, REDUCE_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    if (p === 2) sfx.ding([523, 659]);
  });

  // Scene 2: 0->10 (p0), 10->30 (p1), 30->60 (p2), final 60 (p3)
  const sc2Phase =
    sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : sceneLocalMs < 3300 ? 2 : 3;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(620);
    else if (p === 2) sfx.pop(740);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else if (p === 1) sfx.pop(660);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={REDUCE_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`js-reduce-1-${sceneCycleKey}`} gap={16}>
        <JsCodeBox
          lines={['[10, 20, 30].reduce((acc, cur) => acc + cur, 0)']}
          minWidth={460}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <MemoryBox
            label="init"
            value="0"
            accent="#059669"
            active={sc1Phase === 0}
          />
          <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#059669' }}>→</span>
          <MemoryBox
            label="acc"
            value={sc1Phase >= 1 ? '0' : '?'}
            accent="#2563eb"
            active={sc1Phase >= 1}
            badge={sc1Phase >= 1 ? 'READY' : undefined}
          />
          <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#64748b' }}>+</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            {REDUCE_ITEMS.map((v, i) => (
              <div
                key={i}
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '12px',
                  background: '#ffffff',
                  border: sc1Phase >= 2 && i === 0 ? '3px solid #f59e0b' : '2px solid #cbd5e1',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.05rem',
                  fontWeight: 900,
                  color: '#0f172a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {v}
              </div>
            ))}
          </div>
        </div>

        <StatusPill
          text={isEn ? 'acc starts at 0, then adds each cur' : '초깃값 0을 acc에 담고 준비 완료!'}
          bg="#0f172a"
          color="#fef08a"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const accSteps = ['10', '30', '60', '60'];
    const exprSteps = ['0 + 10 = 10', '10 + 20 = 30', '30 + 30 = 60', 'Total = 60'];
    const trail = [0, 10, 30, 60];

    return (
      <SceneStage stageKey={`js-reduce-2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <MemoryBox
            label="acc"
            value={accSteps[sc2Phase]}
            accent="#2563eb"
            active={sc2Phase >= 3}
            badge={sc2Phase >= 3 ? 'DONE' : undefined}
          />
          <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0f172a' }}>←</span>
          <div style={{ display: 'flex', gap: '10px' }}>
            {REDUCE_ITEMS.map((v, idx) => {
              const isCurrent = sc2Phase === idx;
              const isDone = sc2Phase > idx;
              return (
                <div
                  key={idx}
                  className={isCurrent ? 'cm-zoom-ring' : undefined}
                  style={{
                    width: '60px',
                    height: '56px',
                    borderRadius: '14px',
                    background: isCurrent ? '#fef3c7' : isDone ? '#dcfce7' : '#ffffff',
                    border: isCurrent
                      ? '3px solid #f59e0b'
                      : isDone
                        ? '2px solid #16a34a'
                        : '2px solid #cbd5e1',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.15rem',
                    fontWeight: 900,
                    color: isDone ? '#15803d' : '#0f172a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: isDone ? 0.55 : 1,
                    transition: 'all 0.22s ease',
                  }}
                >
                  {isDone ? '✓' : v}
                </div>
              );
            })}
          </div>
        </div>

        <StatusPill
          text={exprSteps[sc2Phase]}
          bg={sc2Phase >= 3 ? '#059669' : '#0f172a'}
          color={sc2Phase >= 3 ? '#ffffff' : '#4ade80'}
          pulse={sc2Phase >= 3}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {trail.map((val, idx) => {
            const reached = idx <= sc2Phase + 1 && (idx === 0 || sc2Phase >= idx - 1);
            return (
              <React.Fragment key={val}>
                <div
                  style={{
                    padding: '5px 13px',
                    borderRadius: '10px',
                    background: reached ? '#2563eb' : '#ffffff',
                    color: reached ? '#ffffff' : '#94a3b8',
                    border: '2px solid rgba(15,23,42,0.1)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.96rem',
                    fontWeight: 900,
                    transition: 'all 0.2s ease',
                  }}
                >
                  {val}
                </div>
                {idx < trail.length - 1 && (
                  <span style={{ fontWeight: 900, color: '#64748b' }}>→</span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`js-reduce-3-${sceneCycleKey}`} gap={14}>
      <JsCodeBox
        lines={['nums.reduce((acc, cur) => acc + cur, 0)']}
        minWidth={450}
        fontSize="1.02rem"
      />

      <div style={{ display: 'flex', gap: '12px' }}>
        {[
          {
            token: 'acc',
            color: '#2563eb',
            bg: '#dbeafe',
            desc: isEn ? 'Running total' : '누적 결과값',
          },
          {
            token: 'cur',
            color: '#7c3aed',
            bg: '#ede9fe',
            desc: isEn ? 'Current item' : '현재 배열 요소',
          },
          {
            token: '0 (init)',
            color: '#059669',
            bg: '#dcfce7',
            desc: isEn ? 'Start value' : '처음 시작값',
          },
        ].map((item, idx) => (
          <div
            key={item.token}
            className="cm-card-rise"
            style={{
              width: '185px',
              borderRadius: '16px',
              background: '#ffffff',
              border: `2.5px solid ${item.color}`,
              padding: '12px 14px',
              textAlign: 'center',
              boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
              opacity: sc3Phase >= (idx === 2 ? 1 : 0) ? 1 : 0.4,
              transition: 'opacity 0.25s ease',
            }}
          >
            <div
              style={{
                display: 'inline-block',
                padding: '3px 10px',
                borderRadius: '999px',
                background: item.bg,
                color: item.color,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.94rem',
                fontWeight: 900,
                marginBottom: '6px',
              }}
            >
              {item.token}
            </div>
            <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#334155' }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>

      {sc3Phase >= 2 && (
        <StatusPill
          text="[10, 20, 30]  →  0 → 10 → 30 → 60"
          bg="#0f172a"
          color="#4ade80"
          pulse
        />
      )}
    </SceneStage>
  );
}

/* ============================================================================
 * 3. Lv.32 — JsObjectConceptScene (객체 리터럴과 속성 접근)
 * ========================================================================== */

const OBJECT_TILES = ['O', 'B', 'J', 'E', 'C', 'T'];

export function JsObjectConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        mascot: {
          mood: 'neutral',
          badge: 'obj.key',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Objects store key-value drawers. Use dot notation for fixed keys!'
            : '객체는 이름표가 붙은 서랍이에요! 고정 키는 점(.)으로 꺼내요.',
        },
        transition: 'diag',
      },
      {
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'happy',
          badge: 'obj[key]',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'When the key name is inside a variable, use brackets [key]!'
            : '키 이름이 변수에 들어 있을 땐 대괄호 [key]로 찾아가요!',
        },
        transition: 'iris',
        irisColor: '#7c3aed',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: '. vs [ ]',
          badgeBg: '#059669',
          speech: isEn
            ? 'Fixed name -> obj.key, variable key -> obj[varKey]!'
            : '고정 이름은 obj.key, 변수 키는 obj[varKey]로 기억하세요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, OBJECT_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.ding([587, 784]);
  });

  const sc3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2000 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={OBJECT_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`js-obj-1-${sceneCycleKey}`} gap={14}>
        <JsCodeBox
          lines={['const user = { name: "Ada", lv: 3 };', 'user.name']}
          highlightLine={sc1Phase >= 1 ? 1 : 0}
          minWidth={390}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              borderRadius: '16px',
              background: '#ffffff',
              border: '2.5px solid #2563eb',
              padding: '10px 14px',
              boxShadow: '0 8px 20px rgba(15,23,42,0.12)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              minWidth: '210px',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                fontWeight: 900,
                color: '#2563eb',
              }}
            >
              user {'{ }'}
            </div>
            {[
              { k: 'name', v: '"Ada"', hit: sc1Phase >= 1 },
              { k: 'lv', v: '3', hit: false },
            ].map((row) => (
              <div
                key={row.k}
                className={row.hit ? 'cm-zoom-ring' : undefined}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '6px 12px',
                  borderRadius: '10px',
                  background: row.hit ? '#dbeafe' : '#f8fafc',
                  border: row.hit ? '2px solid #2563eb' : '1.5px solid #e2e8f0',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.95rem',
                  fontWeight: 800,
                }}
              >
                <span style={{ color: '#2563eb' }}>{row.k}</span>
                <span style={{ color: '#94a3b8' }}>:</span>
                <span style={{ color: '#0f172a' }}>{row.v}</span>
              </div>
            ))}
          </div>

          <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#2563eb' }}>→</span>

          <StatusPill
            text={sc1Phase >= 2 ? '"Ada"' : 'user.name'}
            bg={sc1Phase >= 2 ? '#0f172a' : '#2563eb'}
            color={sc1Phase >= 2 ? '#fbbf24' : '#ffffff'}
            pulse={sc1Phase >= 2}
          />
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`js-obj-2-${sceneCycleKey}`} gap={14}>
        <JsCodeBox
          lines={['const key = "lv";', 'user[key]']}
          highlightLine={sc2Phase >= 1 ? 1 : 0}
          minWidth={360}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <MemoryBox
            label="key"
            value='"lv"'
            accent="#7c3aed"
            active={sc2Phase === 0}
          />

          <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#7c3aed' }}>→</span>

          <div
            style={{
              borderRadius: '16px',
              background: '#ffffff',
              border: '2.5px solid #7c3aed',
              padding: '10px 14px',
              boxShadow: '0 8px 20px rgba(15,23,42,0.12)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              minWidth: '195px',
            }}
          >
            {[
              { k: 'name', v: '"Ada"', hit: false },
              { k: 'lv', v: '3', hit: sc2Phase >= 1 },
            ].map((row) => (
              <div
                key={row.k}
                className={row.hit ? 'cm-zoom-ring' : undefined}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '6px 12px',
                  borderRadius: '10px',
                  background: row.hit ? '#ede9fe' : '#f8fafc',
                  border: row.hit ? '2px solid #7c3aed' : '1.5px solid #e2e8f0',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.95rem',
                  fontWeight: 800,
                }}
              >
                <span style={{ color: '#7c3aed' }}>{row.k}</span>
                <span style={{ color: '#94a3b8' }}>:</span>
                <span style={{ color: '#0f172a' }}>{row.v}</span>
              </div>
            ))}
          </div>

          <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#7c3aed' }}>→</span>

          <StatusPill
            text={sc2Phase >= 2 ? '3' : 'user["lv"]'}
            bg={sc2Phase >= 2 ? '#0f172a' : '#7c3aed'}
            color={sc2Phase >= 2 ? '#4ade80' : '#ffffff'}
            pulse={sc2Phase >= 2}
          />
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`js-obj-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '295px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #2563eb',
            padding: '14px 16px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.12rem',
              fontWeight: 900,
              color: '#2563eb',
            }}
          >
            obj.key
          </span>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#334155' }}>
            {isEn ? 'Direct access with a fixed key name' : '정해진 속성 이름으로 바로 접근'}
          </div>
          <div
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              background: '#0f172a',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              fontWeight: 800,
              color: '#fbbf24',
            }}
          >
            user.name =&gt; &quot;Ada&quot;
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '295px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #7c3aed',
            padding: '14px 16px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            opacity: sc3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.12rem',
              fontWeight: 900,
              color: '#7c3aed',
            }}
          >
            obj[varKey]
          </span>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#334155' }}>
            {isEn ? 'Dynamic access using a variable key' : '변수에 담긴 키 이름으로 꺼내기'}
          </div>
          <div
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              background: '#0f172a',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              fontWeight: 800,
              color: '#4ade80',
            }}
          >
            user[key] =&gt; 3
          </div>
        </div>
      </div>

      {sc3Phase >= 2 && (
        <StatusPill
          text={isEn ? 'Fixed -> obj.key  |  Variable -> obj[varKey]' : '고정 키 -> obj.key  |  변수 키 -> obj[varKey]'}
          bg="#059669"
          color="#ffffff"
          pulse
        />
      )}
    </SceneStage>
  );
}

/* ============================================================================
 * 4. Lv.34 — JsDestructConceptScene (배열·객체 구조 분해 할당)
 * ========================================================================== */

const UNPACK_TILES = ['U', 'N', 'P', 'A', 'C', 'K'];

export function JsDestructConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        mascot: {
          mood: 'neutral',
          badge: '[a, b]',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Array destructuring unpacks values into variables by order!'
            : '배열 구조 분해는 순서(위치)대로 값을 꺼내 변수에 담아요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'happy',
          badge: '{ name }',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Object destructuring matches by key name, even in a different order!'
            : '객체 구조 분해는 순서가 달라도 같은 키 이름을 찾아 담아요!',
        },
        transition: 'iris',
        irisColor: '#8B5CF6',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: '[ ] vs { }',
          badgeBg: '#059669',
          speech: isEn
            ? 'Arrays unpack by position [ ], objects unpack by key name { }!'
            : '배열 [ ]은 위치 기준, 객체 { }는 키 이름 기준으로 기억하세요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, UNPACK_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2300 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2300 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([587, 784]);
  });

  const sc3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2000 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={UNPACK_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`js-unpack-1-${sceneCycleKey}`} gap={14}>
        <JsCodeBox lines={['const [a, b] = [10, 20];']} minWidth={340} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            {[
              { idx: '[0]', val: '10', active: sc1Phase >= 1 },
              { idx: '[1]', val: '20', active: sc1Phase >= 2 },
            ].map((slot) => (
              <div
                key={slot.idx}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 900,
                    color: '#0284c7',
                  }}
                >
                  {slot.idx}
                </span>
                <div
                  style={{
                    width: '64px',
                    height: '52px',
                    borderRadius: '12px',
                    background: slot.active ? '#e0f2fe' : '#ffffff',
                    border: slot.active ? '2.5px solid #0284c7' : '2px solid #cbd5e1',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.15rem',
                    fontWeight: 900,
                    color: '#0f172a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {slot.val}
                </div>
              </div>
            ))}
          </div>

          <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0284c7' }}>→</span>

          <div style={{ display: 'flex', gap: '12px' }}>
            <MemoryBox
              label="a"
              value={sc1Phase >= 1 ? '10' : '?'}
              accent="#0284c7"
              active={sc1Phase === 1}
              badge={sc1Phase >= 1 ? '#1' : undefined}
            />
            <MemoryBox
              label="b"
              value={sc1Phase >= 2 ? '20' : '?'}
              accent="#0ea5e9"
              active={sc1Phase === 2}
              badge={sc1Phase >= 2 ? '#2' : undefined}
            />
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`js-unpack-2-${sceneCycleKey}`} gap={14}>
        <JsCodeBox
          lines={[
            'const user = { age: 21, name: "Leo" };',
            'const { name, age } = user;',
          ]}
          highlightLine={sc2Phase >= 1 ? 1 : 0}
          minWidth={410}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { k: 'age', v: '21', active: sc2Phase >= 2 },
              { k: 'name', v: '"Leo"', active: sc2Phase >= 1 },
            ].map((row) => (
              <div
                key={row.k}
                style={{
                  padding: '6px 14px',
                  borderRadius: '10px',
                  background: row.active ? '#ede9fe' : '#ffffff',
                  border: row.active ? '2.5px solid #7c3aed' : '2px solid #cbd5e1',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.92rem',
                  fontWeight: 800,
                  color: '#0f172a',
                }}
              >
                <span style={{ color: '#7c3aed' }}>{row.k}</span>: {row.v}
              </div>
            ))}
          </div>

          <span style={{ fontSize: '1.45rem', fontWeight: 900, color: '#7c3aed' }}>→</span>

          <div style={{ display: 'flex', gap: '12px' }}>
            <MemoryBox
              label="name"
              value={sc2Phase >= 1 ? '"Leo"' : '?'}
              accent="#7c3aed"
              active={sc2Phase === 1}
              badge={sc2Phase >= 1 ? 'MATCH' : undefined}
            />
            <MemoryBox
              label="age"
              value={sc2Phase >= 2 ? '21' : '?'}
              accent="#9333ea"
              active={sc2Phase === 2}
              badge={sc2Phase >= 2 ? 'MATCH' : undefined}
            />
          </div>
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`js-unpack-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '295px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #0284c7',
            padding: '14px 16px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.1rem',
              fontWeight: 900,
              color: '#0284c7',
            }}
          >
            {isEn ? 'Array [ ]' : '배열 [ ]'}
          </span>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#334155' }}>
            {isEn ? 'Matches by index position' : '왼쪽부터 위치(순서) 기준으로 매칭'}
          </div>
          <div
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              background: '#0f172a',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.86rem',
              fontWeight: 800,
              color: '#38bdf8',
            }}
          >
            const [a, b] = [10, 20];
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '295px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #7c3aed',
            padding: '14px 16px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            opacity: sc3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.1rem',
              fontWeight: 900,
              color: '#7c3aed',
            }}
          >
            {isEn ? 'Object { }' : '객체 { }'}
          </span>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#334155' }}>
            {isEn ? 'Matches by property key name' : '순서 무관! 같은 키 이름으로 매칭'}
          </div>
          <div
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              background: '#0f172a',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.86rem',
              fontWeight: 800,
              color: '#c084fc',
            }}
          >
            const {'{ name, age }'} = user;
          </div>
        </div>
      </div>

      {sc3Phase >= 2 && (
        <StatusPill
          text={isEn ? '[ ] = Position  |  { } = Key Name' : '[ ] = 위치 기준  |  { } = 키 이름 기준'}
          bg="#059669"
          color="#ffffff"
          pulse
        />
      )}
    </SceneStage>
  );
}

/* ============================================================================
 * 5. Lv.35 — JsSpreadConceptScene (전개 연산자 ... 복사·병합)
 * ========================================================================== */

const SPREAD_TILES = ['S', 'P', 'R', 'E', 'A', 'D'];

export function JsSpreadConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'neutral',
          badge: '[...a, 3]',
          badgeBg: '#059669',
          speech: isEn
            ? 'Spread (...) unwraps an array shell into a brand-new array!'
            : '전개 연산자(...)는 배열 껍질을 풀어 새 배열 안에 펼쳐 넣어요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'happy',
          badge: '{ ...u }',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'In object spread, later properties override earlier ones!'
            : '객체를 펼칠 때 뒤에 적은 같은 키가 앞의 값을 덮어써요!',
        },
        transition: 'iris',
        irisColor: '#7c3aed',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: '...',
          badgeBg: '#d97706',
          speech: isEn
            ? 'Use ... to cleanly copy and merge arrays or objects!'
            : '... 하나로 배열·객체 복사와 병합을 깔끔하게 끝낼 수 있어요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, SPREAD_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.ding([587, 784]);
  });

  const sc3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2000 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={SPREAD_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`js-spread-1-${sceneCycleKey}`} gap={14}>
        <JsCodeBox
          lines={['const a = [1, 2];', 'const b = [...a, 3];']}
          highlightLine={sc1Phase >= 1 ? 1 : 0}
          minWidth={340}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              padding: '10px 14px',
              borderRadius: '14px',
              background: '#ffffff',
              border: sc1Phase >= 1 ? '2.5px dashed #059669' : '2.5px solid #059669',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.05rem',
              fontWeight: 900,
              color: '#0f172a',
            }}
          >
            a = [1, 2]
          </div>

          <StatusPill text="...a" bg="#db2777" color="#ffffff" />

          <div
            className={sc1Phase >= 2 ? 'cm-zoom-ring' : undefined}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              borderRadius: '16px',
              background: '#0f172a',
              border: '2.5px solid #4ade80',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.1rem',
              fontWeight: 900,
              color: '#ffffff',
            }}
          >
            <span style={{ color: '#94a3b8' }}>[</span>
            <span style={{ color: '#4ade80' }}>{sc1Phase >= 1 ? '1, 2' : '...'}</span>
            {sc1Phase >= 2 && <span style={{ color: '#fbbf24' }}>, 3</span>}
            <span style={{ color: '#94a3b8' }}>]</span>
          </div>
        </div>

        <StatusPill
          text={isEn ? 'Original a stays [1, 2] untouched!' : '원본 a는 [1, 2] 그대로 안전하게 유지!'}
          bg="#059669"
          color="#ffffff"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`js-spread-2-${sceneCycleKey}`} gap={14}>
        <JsCodeBox
          lines={[
            'const user = { name: "Ada", lv: 1 };',
            'const next = { ...user, lv: 2 };',
          ]}
          highlightLine={sc2Phase >= 1 ? 1 : 0}
          minWidth={410}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              padding: '10px 14px',
              borderRadius: '14px',
              background: '#ffffff',
              border: '2px solid #cbd5e1',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.92rem',
              fontWeight: 800,
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            <div>name: &quot;Ada&quot;</div>
            <div
              style={{
                textDecoration: sc2Phase >= 2 ? 'line-through' : 'none',
                color: sc2Phase >= 2 ? '#94a3b8' : '#0f172a',
              }}
            >
              lv: 1
            </div>
          </div>

          <StatusPill text="+ lv: 2" bg="#7c3aed" color="#ffffff" pulse={sc2Phase === 1} />

          <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#7c3aed' }}>→</span>

          <div
            className={sc2Phase >= 2 ? 'cm-zoom-ring' : undefined}
            style={{
              padding: '10px 16px',
              borderRadius: '14px',
              background: '#0f172a',
              border: '2.5px solid #c084fc',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.94rem',
              fontWeight: 800,
              color: '#e2e8f0',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            <div>
              name: <span style={{ color: '#fbbf24' }}>&quot;Ada&quot;</span>
            </div>
            <div>
              lv:{' '}
              <span style={{ color: sc2Phase >= 2 ? '#4ade80' : '#94a3b8' }}>
                {sc2Phase >= 2 ? '2' : '1'}
              </span>
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`js-spread-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '295px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #059669',
            padding: '14px 16px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.08rem',
              fontWeight: 900,
              color: '#059669',
            }}
          >
            [...arr]
          </span>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#334155' }}>
            {isEn ? 'Copy or merge arrays cleanly' : '배열 복사 & 새 요소 합치기'}
          </div>
          <div
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              background: '#0f172a',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.86rem',
              fontWeight: 800,
              color: '#4ade80',
            }}
          >
            [...a, 3] =&gt; [1, 2, 3]
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '295px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #7c3aed',
            padding: '14px 16px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            opacity: sc3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.08rem',
              fontWeight: 900,
              color: '#7c3aed',
            }}
          >
            {'{ ...obj, k: v }'}
          </span>
          <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#334155' }}>
            {isEn ? 'Copy object & override trailing keys' : '객체 복사 & 뒤 속성으로 덮어쓰기'}
          </div>
          <div
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              background: '#0f172a',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.86rem',
              fontWeight: 800,
              color: '#c084fc',
            }}
          >
            {'{ ...user, lv: 2 }'}
          </div>
        </div>
      </div>

      {sc3Phase >= 2 && (
        <StatusPill
          text={isEn ? 'Spread (...) = Unpack, Copy & Merge' : '전개 연산자(...) = 펼치기 · 복사 · 병합'}
          bg="#0f172a"
          color="#fef08a"
          pulse
        />
      )}
    </SceneStage>
  );
}

/* ============================================================================
 * 6. Lv.40 — JsClickEventConceptScene (addEventListener 클릭 이벤트)
 * ========================================================================== */

const CLICK_TILES = ['C', 'L', 'I', 'C', 'K'];

export function JsClickEventConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        mascot: {
          mood: 'neutral',
          badge: 'SETUP',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Step 1: addEventListener registers the function and waits quietly!'
            : '1단계: addEventListener는 함수만 연결해 두고 조용히 기다려요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: 'CLICK!',
          badgeBg: '#059669',
          speech: isEn
            ? 'Step 2: Only when the user clicks does the callback function run!'
            : '2단계: 사용자가 버튼을 클릭할 때만 연결된 콜백 함수가 실행돼요!',
        },
        transition: 'iris',
        irisColor: '#16a34a',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: '3 PARTS',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Remember the 3 parts: element, event name, and callback function!'
            : '요소 · 이벤트 이름 · 실행 함수 3요소만 연결하면 클릭 처리 끝!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, CLICK_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659]);
  });

  // Scene 2: idle(0) -> click 1(1) -> click 2(2)
  const sc2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(700);
    if (p === 2) sfx.ding([587, 784]);
  });

  const sc3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2000 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={CLICK_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`js-click-1-${sceneCycleKey}`} gap={14}>
        <JsCodeBox
          lines={['btn.addEventListener("click", onClick);']}
          minWidth={410}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              padding: '12px 24px',
              borderRadius: '14px',
              background: '#2563eb',
              color: '#ffffff',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.05rem',
              fontWeight: 900,
              boxShadow: '0 6px 0 #1d4ed8',
            }}
          >
            button#btn
          </div>

          <span style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0284c7' }}>
            {sc1Phase >= 1 ? '⇄' : '...'}
          </span>

          <MemoryBox
            label="listener"
            value={sc1Phase >= 1 ? '"click" -> onClick' : 'empty'}
            accent="#7c3aed"
            active={sc1Phase >= 1}
            badge={sc1Phase >= 1 ? 'READY' : undefined}
          />
        </div>

        <StatusPill
          text={
            isEn
              ? 'Registered only — 0 runs until clicked!'
              : '등록만 완료! 클릭 전까지 실행 횟수 0회'
          }
          bg="#0f172a"
          color="#38bdf8"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const clicks = sc2Phase;
    return (
      <SceneStage stageKey={`js-click-2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div style={{ position: 'relative' }}>
            <div
              className={sc2Phase >= 1 ? 'cm-zoom-ring' : undefined}
              style={{
                padding: '14px 28px',
                borderRadius: '14px',
                background: sc2Phase >= 1 ? '#16a34a' : '#2563eb',
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontSize: '1.08rem',
                fontWeight: 900,
                boxShadow: sc2Phase >= 1 ? '0 3px 0 #15803d' : '0 6px 0 #1d4ed8',
                transform: sc2Phase >= 1 ? 'translateY(3px)' : 'translateY(0)',
                transition: 'all 0.16s ease',
              }}
            >
              Click Me
            </div>
            {sc2Phase >= 1 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-12px',
                  right: '-14px',
                  padding: '2px 8px',
                  borderRadius: '999px',
                  background: '#f59e0b',
                  color: '#0f172a',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 900,
                }}
              >
                CLICK!
              </span>
            )}
          </div>

          <span style={{ fontSize: '1.4rem', fontWeight: 900, color: '#059669' }}>→</span>

          <JsCodeBox
            lines={['function onClick() {', '  count = count + 1;', '}']}
            highlightLine={sc2Phase >= 1 ? 1 : -1}
            minWidth={240}
            fontSize="0.88rem"
          />

          <span style={{ fontSize: '1.4rem', fontWeight: 900, color: '#059669' }}>→</span>

          <MemoryBox
            label="count"
            value={String(clicks)}
            accent="#059669"
            active={sc2Phase >= 1}
            badge={sc2Phase >= 1 ? `+1` : undefined}
          />
        </div>

        <StatusPill
          text={
            sc2Phase === 0
              ? isEn
                ? 'Waiting for click...'
                : '클릭 대기 중...'
              : isEn
                ? `Click #${clicks} -> onClick() fired!`
                : `${clicks}번째 클릭 -> onClick() 즉시 실행!`
          }
          bg={sc2Phase >= 1 ? '#059669' : '#0f172a'}
          color="#ffffff"
          pulse={sc2Phase >= 2}
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`js-click-3-${sceneCycleKey}`} gap={14}>
      <JsCodeBox
        lines={['btn.addEventListener("click", onClick);']}
        minWidth={440}
        fontSize="1.02rem"
      />

      <div style={{ display: 'flex', gap: '12px' }}>
        {[
          {
            code: 'btn',
            color: '#2563eb',
            bg: '#dbeafe',
            title: isEn ? '1. Element' : '1. 대상 요소',
            sub: isEn ? 'Which DOM node' : '이벤트를 붙일 요소',
          },
          {
            code: '"click"',
            color: '#d97706',
            bg: '#fef3c7',
            title: isEn ? '2. Event' : '2. 이벤트 이름',
            sub: isEn ? 'When to trigger' : '감지할 사용자 동작',
          },
          {
            code: 'onClick',
            color: '#7c3aed',
            bg: '#ede9fe',
            title: isEn ? '3. Handler' : '3. 실행 함수',
            sub: isEn ? 'What to run' : '클릭 시 실행할 콜백',
          },
        ].map((part, idx) => (
          <div
            key={part.code}
            className="cm-card-rise"
            style={{
              width: '192px',
              borderRadius: '16px',
              background: '#ffffff',
              border: `2.5px solid ${part.color}`,
              padding: '11px 12px',
              textAlign: 'center',
              boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
              opacity: sc3Phase >= (idx === 2 ? 1 : 0) ? 1 : 0.4,
              transition: 'opacity 0.25s ease',
            }}
          >
            <div
              style={{
                display: 'inline-block',
                padding: '3px 10px',
                borderRadius: '999px',
                background: part.bg,
                color: part.color,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                fontWeight: 900,
                marginBottom: '5px',
              }}
            >
              {part.code}
            </div>
            <div style={{ fontSize: '0.88rem', fontWeight: 900, color: '#0f172a' }}>
              {part.title}
            </div>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#64748b', marginTop: '2px' }}>
              {part.sub}
            </div>
          </div>
        ))}
      </div>

      {sc3Phase >= 2 && (
        <StatusPill
          text={
            isEn
              ? 'element.addEventListener("event", handler)'
              : '요소.addEventListener("이벤트", 함수)'
          }
          bg="#059669"
          color="#ffffff"
          pulse
        />
      )}
    </SceneStage>
  );
}
