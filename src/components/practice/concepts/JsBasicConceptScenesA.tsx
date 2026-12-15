'use client';

import React, { useMemo } from 'react';
import {
  KineticTitleStage,
  MemoryBox,
  SceneStage,
  StatusPill,
  TerminalBox,
  usePhaseSfx,
  useSceneEntry,
  type ConceptSceneProps,
} from './ConceptScenePrimitives';
import type { ConceptSceneState } from './registry';

/* ============================================================================
 * Shared JS Syntax Colorizer & Compact JS Code Card
 * ============================================================================ */

const JS_KEYWORDS = new Set([
  'let',
  'const',
  'var',
  'function',
  'return',
  'for',
  'if',
  'else',
  'true',
  'false',
  'null',
  'undefined',
  'console',
  'log',
  'map',
  'forEach',
]);

function renderJsLine(code: string, dark = false): React.ReactNode {
  const tokenRe =
    /(\/\/.*$|"[^"]*"|'[^']*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][A-Za-z0-9_$]*\b|===|!==|=>|&&|\|\||\+\+|--|[=+\-*/<>!&|%:;,\[\](){}])/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = tokenRe.exec(code)) !== null) {
    if (match.index > lastIndex) {
      parts.push(code.slice(lastIndex, match.index));
    }
    const tok = match[0];
    let color = dark ? '#e2e8f0' : '#1e293b';
    let fontWeight: number | undefined;

    if (tok.startsWith('//')) {
      color = dark ? '#94a3b8' : '#64748b';
    } else if (tok.startsWith('"') || tok.startsWith("'")) {
      color = dark ? '#fbbf24' : '#d97706';
    } else if (/^\d/.test(tok)) {
      color = dark ? '#34d399' : '#059669';
    } else if (JS_KEYWORDS.has(tok)) {
      color = dark ? '#60a5fa' : '#2563eb';
      fontWeight = 800;
    } else if (/^(===|!==|=>|&&|\|\||\+\+|--|[=+\-*/<>!&|%]+)$/.test(tok)) {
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
    parts.push(code.slice(lastIndex));
  }
  return parts;
}

function JsCodeCard({
  lines,
  dark = false,
  highlightLine = -1,
  errorLine = -1,
  minWidth = 280,
  fontSize = '0.96rem',
  label,
}: {
  lines: string[];
  dark?: boolean;
  highlightLine?: number;
  errorLine?: number;
  minWidth?: number;
  fontSize?: string;
  label?: string;
}) {
  return (
    <div
      className="cm-card-rise"
      style={{
        minWidth: `${minWidth}px`,
        maxWidth: '620px',
        borderRadius: '14px',
        background: dark ? '#0f172a' : '#ffffff',
        border: dark ? '2px solid rgba(255,255,255,0.18)' : '2.5px solid rgba(15,23,42,0.12)',
        boxShadow: '0 8px 20px rgba(15, 23, 42, 0.16)',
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
            marginBottom: '5px',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </div>
      )}
      {lines.map((line, i) => {
        const isHi = highlightLine === i;
        const isErr = errorLine === i;
        return (
          <div
            key={i}
            className={isErr ? 'cm-confused-shake' : undefined}
            style={{
              padding: '2px 8px',
              margin: '0 -8px',
              borderRadius: '7px',
              whiteSpace: 'pre',
              background: isErr
                ? 'rgba(239, 68, 68, 0.2)'
                : isHi
                  ? dark
                    ? 'rgba(244, 196, 39, 0.22)'
                    : 'rgba(244, 196, 39, 0.34)'
                  : 'transparent',
              borderLeft: isErr
                ? '3px solid #ef4444'
                : isHi
                  ? '3px solid #f59e0b'
                  : '3px solid transparent',
              minHeight: '1.45em',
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
 * 1. JsLetConstConceptScene (Lv.2: let vs const)
 * ============================================================================ */

const LET_CONST_TILES = ['C', 'O', 'N', 'S', 'T'];

export function JsLetConstConceptScene({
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
        bgColor: '#38BDF8',
        mascot: {
          mood: 'happy',
          badge: 'let',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'let lets you swap the value inside anytime!'
            : 'let 변수는 상자 안의 값을 새 값으로 바꿀 수 있어요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#F59E0B',
        mascot: {
          mood: 'neutral',
          badge: 'const',
          badgeBg: '#d97706',
          speech: isEn
            ? 'const locks the box! Reassignment is blocked.'
            : 'const는 자물쇠로 잠겨 있어 재할당이 막혀요!',
        },
        transition: 'iris',
        irisColor: '#F59E0B',
      },
      {
        bgColor: '#8B5CF6',
        mascot: {
          mood: 'happy',
          badge: 'RULE',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Default to const, and use let only when values change!'
            : '기본은 const, 값이 바뀔 때만 let을 써보세요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, LET_CONST_TILES.length, metas);

  const s1Phase = sceneIndex === 1 ? (sceneLocalMs < 1400 ? 0 : sceneLocalMs < 3000 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    if (p === 1) sfx.pop(660);
    if (p === 2) sfx.ding([523, 659]);
  });

  const s2Phase = sceneIndex === 2 ? (sceneLocalMs < 1500 ? 0 : sceneLocalMs < 3100 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    if (p === 1) sfx.boing();
    if (p === 2) sfx.pop(480);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(580);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={LET_CONST_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const updated = s1Phase >= 1;
    return (
      <SceneStage stageKey={`let-s1-${sceneCycleKey}`} gap={14}>
        <JsCodeCard
          label="JAVASCRIPT"
          lines={['let score = 10;', 'score = 20;']}
          highlightLine={s1Phase === 0 ? 0 : 1}
          minWidth={280}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <MemoryBox
            label="let score"
            value={updated ? '20' : '10'}
            accent="#2563eb"
            active={updated}
            badge={updated ? 'UPDATED' : 'INIT'}
          />
          {s1Phase >= 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
              <StatusPill text="10 -> 20" bg="#10b981" pulse={s1Phase === 1} />
              {s1Phase >= 2 && (
                <StatusPill
                  text={isEn ? 'Reassign OK' : '재할당 가능'}
                  bg="#0f172a"
                  color="#4ade80"
                />
              )}
            </div>
          )}
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const blocked = s2Phase >= 1;
    return (
      <SceneStage stageKey={`let-s2-${sceneCycleKey}`} gap={14}>
        <JsCodeCard
          label="JAVASCRIPT"
          lines={['const PI = 3.14;', 'PI = 3.15;']}
          highlightLine={s2Phase === 0 ? 0 : -1}
          errorLine={blocked ? 1 : -1}
          minWidth={280}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <MemoryBox
            label="const PI [LOCK]"
            value="3.14"
            accent="#d97706"
            shake={s2Phase === 1}
            badge="🔒"
          />
          {blocked && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
              <StatusPill text="TypeError: const" bg="#ef4444" />
              {s2Phase >= 2 && (
                <StatusPill
                  text={isEn ? 'Value stays 3.14' : '값 3.14 그대로 보호!'}
                  bg="#0f172a"
                  color="#fef08a"
                />
              )}
            </div>
          )}
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`let-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px', width: '100%', maxWidth: '610px' }}>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #2563eb',
            boxShadow: '0 10px 24px rgba(15,23,42,0.18)',
            padding: '16px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 900, color: '#2563eb' }}>
              let
            </span>
            <StatusPill text={isEn ? 'Mutable' : '변경 O'} bg="#2563eb" />
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: '#334155', fontWeight: 700 }}>
            let score = 10;
            <br />
            score = 20;
          </div>
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#475569' }}>
            {isEn ? 'Use for counters & changing values' : '점수·카운터처럼 바뀌는 값'}
          </div>
        </div>

        <div
          className={s3Phase >= 1 ? 'cm-zoom-ring' : 'cm-card-rise'}
          style={{
            flex: 1,
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #f59e0b',
            boxShadow: '0 0 0 4px rgba(244,196,39,0.35), 0 10px 24px rgba(15,23,42,0.18)',
            padding: '16px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 900, color: '#d97706' }}>
              const 🔒
            </span>
            <StatusPill text={isEn ? 'Default' : '기본 권장'} bg="#f59e0b" color="#0f172a" />
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', color: '#334155', fontWeight: 700 }}>
            const PI = 3.14;
            <br />
            {'// locked'}
          </div>
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#475569' }}>
            {isEn ? 'Fixed value — safe default choice' : '고정값 보호 — 기본으로 사용!'}
          </div>
        </div>
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 2. JsStrictEqConceptScene (Lv.5: === vs ==)
 * ============================================================================ */

const STRICT_EQ_TILES = ['S', 'T', 'R', 'I', 'C', 'T'];

export function JsStrictEqConceptScene({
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
        bgColor: '#F59E0B',
        mascot: {
          mood: 'neutral',
          badge: '==',
          badgeBg: '#d97706',
          speech: isEn
            ? '== converts types behind your back, so 5 == "5" is true!'
            : '==는 타입을 억지로 바꿔서 5 == "5"도 true가 돼요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#38BDF8',
        mascot: {
          mood: 'happy',
          badge: '===',
          badgeBg: '#2563eb',
          speech: isEn
            ? '=== checks BOTH value and type strictly!'
            : '===는 값과 자료형을 둘 다 깐깐하게 확인해요!',
        },
        transition: 'iris',
        irisColor: '#38BDF8',
      },
      {
        bgColor: '#10B981',
        mascot: {
          mood: 'happy',
          badge: 'SAFE',
          badgeBg: '#047857',
          speech: isEn
            ? 'Always use === to avoid sneaky type bugs!'
            : '예상치 못한 버그를 막으려면 항상 ===를 쓰세요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, STRICT_EQ_TILES.length, metas);

  const s1Phase = sceneIndex === 1 ? (sceneLocalMs < 1500 ? 0 : sceneLocalMs < 3100 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    if (p === 1) sfx.boing();
    if (p === 2) sfx.pop(620);
  });

  const s2Phase = sceneIndex === 2 ? (sceneLocalMs < 1400 ? 0 : sceneLocalMs < 3000 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    if (p === 1) sfx.pop(680);
    if (p === 2) sfx.ding([523, 659]);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(580);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={STRICT_EQ_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const coerced = s1Phase >= 1;
    return (
      <SceneStage stageKey={`seq-s1-${sceneCycleKey}`} gap={14}>
        <JsCodeCard lines={['5 == "5"']} highlightLine={0} minWidth={230} fontSize="1.15rem" />
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <MemoryBox label="number" value="5" accent="#2563eb" />
          <StatusPill text="==" bg="#f59e0b" color="#0f172a" pulse={s1Phase === 0} />
          <MemoryBox
            label={coerced ? 'number (auto!)' : 'string'}
            value={coerced ? '5' : '"5"'}
            accent={coerced ? '#f59e0b' : '#ec4899'}
            active={s1Phase === 1}
          />
        </div>
        {s1Phase >= 2 && (
          <StatusPill
            text={isEn ? 'true (type coerced!)' : 'true (자동 형변환됨!)'}
            bg="#0f172a"
            color="#fef08a"
            pulse
          />
        )}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`seq-s2-${sceneCycleKey}`} gap={13}>
        <JsCodeCard lines={['5 === "5"']} highlightLine={0} minWidth={230} fontSize="1.15rem" />
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <MemoryBox label="number" value="5" accent="#2563eb" active={s2Phase >= 1} />
          <StatusPill text="===" bg="#2563eb" pulse={s2Phase === 0} />
          <MemoryBox label="string" value='"5"' accent="#ec4899" active={s2Phase >= 1} />
        </div>
        {s2Phase >= 1 && (
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <StatusPill text={isEn ? 'Value: 5 == 5 OK' : '값: 5 vs 5 (O)'} bg="#10b981" />
            <StatusPill text={isEn ? 'Type: number != string' : '타입: number != string (X)'} bg="#ef4444" />
          </div>
        )}
        {s2Phase >= 2 && <StatusPill text="Result: false" bg="#0f172a" color="#f87171" pulse />}
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`seq-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px', width: '100%', maxWidth: '610px' }}>
        <div
          className={s3Phase >= 1 ? 'cm-zoom-ring' : 'cm-card-rise'}
          style={{
            flex: 1.15,
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #2563eb',
            boxShadow: '0 0 0 4px rgba(59,130,246,0.28), 0 10px 24px rgba(15,23,42,0.18)',
            padding: '15px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 900, color: '#2563eb' }}>
              === / !==
            </span>
            <StatusPill text={isEn ? 'Recommended' : '권장'} bg="#2563eb" />
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a' }}>
            {isEn ? 'Checks Value + Type both!' : '값 + 자료형 모두 정확히 비교'}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem', color: '#334155', fontWeight: 700 }}>
            5 === 5 &nbsp;&nbsp;// true
            <br />
            5 === &quot;5&quot; // false
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            flex: 0.85,
            borderRadius: '18px',
            background: '#ffffff',
            border: '2.5px solid #cbd5e1',
            boxShadow: '0 8px 20px rgba(15,23,42,0.14)',
            padding: '15px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.2rem', fontWeight: 900, color: '#64748b' }}>
              ==
            </span>
            <StatusPill text={isEn ? 'Loose' : '느슨함'} bg="#64748b" />
          </div>
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#475569' }}>
            {isEn ? 'Auto-converts types' : '자동 형변환 발생'}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem', color: '#64748b', fontWeight: 700 }}>
            5 == &quot;5&quot; // true
          </div>
        </div>
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 3. JsLogicShortConceptScene (Lv.9: Short-circuit && and ||)
 * ============================================================================ */

const LOGIC_SHORT_TILES = ['L', 'O', 'G', 'I', 'C'];

export function JsLogicShortConceptScene({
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
        bgColor: '#38BDF8',
        mascot: {
          mood: 'happy',
          badge: '&&',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'With &&, if the left is false, the right side is skipped!'
            : '&&는 왼쪽이 false면 오른쪽을 아예 실행하지 않아요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#34D399',
        mascot: {
          mood: 'happy',
          badge: '||',
          badgeBg: '#059669',
          speech: isEn
            ? 'With ||, if the left is true, the right side is skipped!'
            : '||는 왼쪽이 true면 오른쪽을 보지 않고 바로 끝나요!',
        },
        transition: 'iris',
        irisColor: '#34D399',
      },
      {
        bgColor: '#8B5CF6',
        mascot: {
          mood: 'happy',
          badge: 'SHORT',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Short-circuiting stops as soon as the result is decided!'
            : '결과가 확정되는 순간 오른쪽을 건너뛰는 단축 평가!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, LOGIC_SHORT_TILES.length, metas);

  const s1Phase = sceneIndex === 1 ? (sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    if (p === 1) sfx.boing();
    if (p === 2) sfx.ding([480, 620]);
  });

  const s2Phase = sceneIndex === 2 ? (sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    if (p === 1) sfx.pop(700);
    if (p === 2) sfx.ding([523, 659]);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(580);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={LOGIC_SHORT_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const skipped = s1Phase >= 1;
    return (
      <SceneStage stageKey={`short-s1-${sceneCycleKey}`} gap={14}>
        <JsCodeCard lines={['false && run()']} highlightLine={0} minWidth={260} fontSize="1.12rem" />
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <MemoryBox label="LEFT" value="false" accent="#ef4444" active={s1Phase >= 0} badge="STOP!" />
          <StatusPill text="&&" bg="#2563eb" />
          <MemoryBox
            label="RIGHT"
            value="run()"
            accent="#64748b"
            dim={skipped}
            badge={skipped ? 'SKIP' : undefined}
          />
        </div>
        {s1Phase >= 2 && (
          <StatusPill
            text={isEn ? 'Result: false (run() skipped)' : '결과: false (오른쪽 스킵!)'}
            bg="#0f172a"
            color="#fef08a"
            pulse
          />
        )}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const skipped = s2Phase >= 1;
    return (
      <SceneStage stageKey={`short-s2-${sceneCycleKey}`} gap={14}>
        <JsCodeCard lines={['true || run()']} highlightLine={0} minWidth={260} fontSize="1.12rem" />
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <MemoryBox label="LEFT" value="true" accent="#10b981" active={s2Phase >= 0} badge="PASS!" />
          <StatusPill text="||" bg="#059669" />
          <MemoryBox
            label="RIGHT"
            value="run()"
            accent="#64748b"
            dim={skipped}
            badge={skipped ? 'SKIP' : undefined}
          />
        </div>
        {s2Phase >= 2 && (
          <StatusPill
            text={isEn ? 'Result: true (run() skipped)' : '결과: true (오른쪽 스킵!)'}
            bg="#0f172a"
            color="#4ade80"
            pulse
          />
        )}
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`short-s3-${sceneCycleKey}`} gap={12}>
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '630px' }}>
        {[
          {
            op: '&&',
            color: '#2563eb',
            title: isEn ? 'Both True' : '둘 다 참',
            rule: 'false && ... -> false',
            note: isEn ? 'Stops on first false' : '왼쪽이 false면 즉시 종료',
          },
          {
            op: '||',
            color: '#059669',
            title: isEn ? 'Any True' : '하나만 참',
            rule: 'true || ... -> true',
            note: isEn ? 'Stops on first true' : '왼쪽이 true면 즉시 종료',
          },
          {
            op: '⚡',
            color: '#8b5cf6',
            title: isEn ? 'Short-Circuit' : '단축 평가',
            rule: 'Skip right side',
            note: isEn ? 'Saves unnecessary work' : '불필요한 오른쪽 실행 생략',
          },
        ].map((item, idx) => (
          <div
            key={item.op}
            className={s3Phase >= 1 && idx === 2 ? 'cm-zoom-ring' : 'cm-card-rise'}
            style={{
              flex: 1,
              borderRadius: '16px',
              background: '#ffffff',
              border: `3px solid ${item.color}`,
              boxShadow: '0 8px 20px rgba(15,23,42,0.16)',
              padding: '13px 12px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '6px',
            }}
          >
            <StatusPill text={item.op} bg={item.color} />
            <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#0f172a' }}>{item.title}</div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                fontWeight: 800,
                color: '#334155',
                background: '#f1f5f9',
                padding: '4px 8px',
                borderRadius: '8px',
              }}
            >
              {item.rule}
            </div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569' }}>{item.note}</div>
          </div>
        ))}
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 4. JsForLoopConceptScene (Lv.13: for (let i = 0; i < 3; i++))
 * ============================================================================ */

const FOR_LOOP_TILES = ['L', 'O', 'O', 'P'];

function LoopStepPill({
  num,
  label,
  code,
  active,
  color,
}: {
  num: string;
  label: string;
  code: string;
  active: boolean;
  color: string;
}) {
  return (
    <div
      className={active ? 'cm-zoom-ring' : undefined}
      style={{
        minWidth: '122px',
        borderRadius: '13px',
        background: '#ffffff',
        border: active ? `3px solid #F4C427` : `2.5px solid ${color}`,
        boxShadow: active
          ? '0 0 0 4px rgba(244,196,39,0.42), 0 8px 16px rgba(15,23,42,0.16)'
          : '0 5px 12px rgba(15,23,42,0.12)',
        padding: '7px 10px',
        textAlign: 'center',
        opacity: active ? 1 : 0.72,
        transition: 'opacity 0.2s ease',
      }}
    >
      <div style={{ fontSize: '0.68rem', fontWeight: 900, color, letterSpacing: '0.03em' }}>
        {num}. {label}
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 900, color: '#0f172a' }}>
        {code}
      </div>
    </div>
  );
}

export function JsForLoopConceptScene({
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
        bgColor: '#38BDF8',
        mascot: {
          mood: 'happy',
          badge: 'LOOP',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Init once, then repeat: check -> body -> i++!'
            : '초기화 1번 후, 조건 -> 본문 -> 증감 순서로 돌아요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#34D399',
        mascot: {
          mood: 'happy',
          badge: 'STOP',
          badgeBg: '#059669',
          speech: isEn
            ? 'When i reaches 3, i < 3 becomes false and the loop stops!'
            : 'i가 3이 되면 i < 3이 false가 되어 반복이 끝나요!',
        },
        transition: 'iris',
        irisColor: '#34D399',
      },
      {
        bgColor: '#8B5CF6',
        mascot: {
          mood: 'happy',
          badge: '3-PART',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Remember the 3 slots: for (init; condition; step)!'
            : 'for (시작; 조건; 증감) 3구역만 기억하세요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, FOR_LOOP_TILES.length, metas);

  const s1Phase =
    sceneIndex === 1
      ? sceneLocalMs < 900
        ? 0
        : sceneLocalMs < 1800
          ? 1
          : sceneLocalMs < 2700
            ? 2
            : sceneLocalMs < 3600
              ? 3
              : 4
      : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p >= 0 && p <= 3) sfx.pop(480 + p * 70);
    if (p === 4) sfx.ding([523, 659]);
  });

  const s2Phase =
    sceneIndex === 2
      ? sceneLocalMs < 1100
        ? 0
        : sceneLocalMs < 2200
          ? 1
          : sceneLocalMs < 3300
            ? 2
            : 3
      : -1;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.boing();
    if (p === 3) sfx.ding([523, 659]);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(580);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={FOR_LOOP_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const iVal = s1Phase < 3 ? 0 : 1;
    const outLines = s1Phase >= 4 ? ['0', '1'] : s1Phase >= 2 ? ['0'] : ['...'];
    return (
      <SceneStage stageKey={`for-s1-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <LoopStepPill num="1" label={isEn ? 'Init' : '시작'} code="let i = 0" active={s1Phase === 0} color="#2563eb" />
          <span style={{ fontWeight: 900, color: '#ffffff' }}>→</span>
          <LoopStepPill num="2" label={isEn ? 'Cond' : '조건'} code="i < 3" active={s1Phase === 1} color="#059669" />
          <span style={{ fontWeight: 900, color: '#ffffff' }}>→</span>
          <LoopStepPill num="3" label={isEn ? 'Body' : '본문'} code="log(i)" active={s1Phase === 2 || s1Phase === 4} color="#f59e0b" />
          <span style={{ fontWeight: 900, color: '#ffffff' }}>→</span>
          <LoopStepPill num="4" label={isEn ? 'Step' : '증감'} code="i++" active={s1Phase === 3} color="#8b5cf6" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <MemoryBox label="i" value={String(iVal)} accent="#2563eb" active={s1Phase === 0 || s1Phase === 3} />
          <TerminalBox title="CONSOLE" lines={outLines} minWidth={180} />
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const iVal = s2Phase < 1 ? 2 : 3;
    const condFalse = s2Phase >= 2;
    return (
      <SceneStage stageKey={`for-s2-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <MemoryBox label="i" value={String(iVal)} accent={condFalse ? '#ef4444' : '#2563eb'} active={s2Phase === 1} />
          <StatusPill
            text={condFalse ? '3 < 3 -> false' : '2 < 3 -> true'}
            bg={condFalse ? '#ef4444' : '#10b981'}
            pulse={s2Phase === 2}
          />
          {s2Phase >= 3 && <StatusPill text={isEn ? 'Loop Exit!' : '반복 종료!'} bg="#0f172a" color="#4ade80" pulse />}
        </div>
        <TerminalBox title="CONSOLE" lines={['0', '1', '2']} minWidth={210} />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`for-s3-${sceneCycleKey}`} gap={14}>
      <JsCodeCard lines={['for (let i = 0; i < 3; i++) {', '  console.log(i);', '}']} minWidth={340} fontSize="1.02rem" />
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '610px' }}>
        {[
          { tag: isEn ? '1. Init' : '1. 시작', code: 'let i = 0', desc: isEn ? 'Runs once at start' : '처음 1번만 실행', color: '#2563eb' },
          { tag: isEn ? '2. Condition' : '2. 조건', code: 'i < 3', desc: isEn ? 'Loop while true' : '참일 때만 계속 반복', color: '#059669' },
          { tag: isEn ? '3. Step' : '3. 증감', code: 'i++', desc: isEn ? 'Runs after each turn' : '매 회차 끝에 갱신', color: '#f59e0b' },
        ].map((z, idx) => (
          <div
            key={z.tag}
            className={s3Phase >= 1 && idx === 1 ? 'cm-zoom-ring' : 'cm-card-rise'}
            style={{
              flex: 1,
              borderRadius: '15px',
              background: '#ffffff',
              border: `3px solid ${z.color}`,
              boxShadow: '0 8px 18px rgba(15,23,42,0.16)',
              padding: '11px 12px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
            }}
          >
            <div style={{ fontSize: '0.82rem', fontWeight: 900, color: z.color }}>{z.tag}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.96rem', fontWeight: 900, color: '#0f172a' }}>
              {z.code}
            </div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569' }}>{z.desc}</div>
          </div>
        ))}
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 5. JsFuncReturnConceptScene (Lv.22: function & return)
 * ============================================================================ */

const FUNC_RETURN_TILES = ['F', 'U', 'N', 'C'];

export function JsFuncReturnConceptScene({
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
        bgColor: '#38BDF8',
        mascot: {
          mood: 'happy',
          badge: 'CALL',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Arguments 3 and 4 enter add(a, b) and get computed!'
            : 'add(3, 4)를 호출하면 3과 4가 함수 상자로 들어가 계산돼요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#34D399',
        mascot: {
          mood: 'happy',
          badge: 'RETURN',
          badgeBg: '#059669',
          speech: isEn
            ? 'return sends 7 back to the call site and stores it in sum!'
            : 'return 7이 호출 자리로 되돌아와 변수 sum에 저장돼요!',
        },
        transition: 'iris',
        irisColor: '#34D399',
      },
      {
        bgColor: '#8B5CF6',
        mascot: {
          mood: 'happy',
          badge: 'FLOW',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Input parameters -> Function body -> return output!'
            : '입력(매개변수) -> 함수 처리 -> return 출력 3단계!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, FUNC_RETURN_TILES.length, metas);

  const s1Phase = sceneIndex === 1 ? (sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659]);
  });

  const s2Phase = sceneIndex === 2 ? (sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    if (p === 1) sfx.pop(700);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(580);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={FUNC_RETURN_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`fn-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <StatusPill text="add(3, 4)" bg="#0f172a" color="#fef08a" pulse={s1Phase === 0} />
          <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#ffffff' }}>→</span>
          <div
            className={s1Phase >= 1 ? 'cm-zoom-ring' : 'cm-card-rise'}
            style={{
              borderRadius: '18px',
              background: '#ffffff',
              border: '3px solid #2563eb',
              boxShadow: '0 10px 24px rgba(15,23,42,0.18)',
              padding: '12px 18px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem', fontWeight: 900, color: '#2563eb' }}>
              function add(a, b)
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <MemoryBox label="a" value={s1Phase >= 1 ? '3' : '?'} accent="#2563eb" />
              <MemoryBox label="b" value={s1Phase >= 1 ? '4' : '?'} accent="#0ea5e9" />
            </div>
            {s1Phase >= 2 && <StatusPill text="a + b = 7" bg="#10b981" pulse />}
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`fn-s2-${sceneCycleKey}`} gap={14}>
        <JsCodeCard
          lines={['function add(a, b) {', '  return a + b;', '}', 'const sum = add(3, 4);']}
          highlightLine={s2Phase === 0 ? 1 : 3}
          minWidth={300}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <StatusPill text="return 7" bg="#059669" pulse={s2Phase === 0} />
          <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#ffffff' }}>→</span>
          <MemoryBox
            label="const sum"
            value={s2Phase >= 1 ? '7' : '...'}
            accent="#2563eb"
            active={s2Phase >= 1}
            badge={s2Phase >= 2 ? 'SAVED' : undefined}
          />
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`fn-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', maxWidth: '630px' }}>
        {[
          {
            step: isEn ? '1. Input' : '1. 입력',
            code: 'add(3, 4)',
            desc: isEn ? 'Pass arguments to a, b' : '매개변수 a, b로 전달',
            color: '#2563eb',
          },
          {
            step: isEn ? '2. Process' : '2. 함수 처리',
            code: 'a + b',
            desc: isEn ? 'Compute inside function' : '함수 상자 안에서 계산',
            color: '#f59e0b',
          },
          {
            step: isEn ? '3. Return' : '3. return 출력',
            code: 'return 7',
            desc: isEn ? 'Send value back to caller' : '호출 자리로 결과 반환',
            color: '#10b981',
          },
        ].map((card, idx) => (
          <React.Fragment key={card.step}>
            <div
              className={s3Phase >= 1 && idx === 2 ? 'cm-zoom-ring' : 'cm-card-rise'}
              style={{
                flex: 1,
                borderRadius: '16px',
                background: '#ffffff',
                border: `3px solid ${card.color}`,
                boxShadow: '0 8px 20px rgba(15,23,42,0.16)',
                padding: '14px 12px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div style={{ fontSize: '0.84rem', fontWeight: 900, color: card.color }}>{card.step}</div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.96rem',
                  fontWeight: 900,
                  color: '#0f172a',
                  background: '#f1f5f9',
                  borderRadius: '8px',
                  padding: '5px 8px',
                }}
              >
                {card.code}
              </div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#475569' }}>{card.desc}</div>
            </div>
            {idx < 2 && <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>→</span>}
          </React.Fragment>
        ))}
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 6. JsClosureConceptScene (Lv.23: Scope & Closure Basics)
 * ============================================================================ */

const CLOSURE_TILES = ['S', 'C', 'O', 'P', 'E'];

export function JsClosureConceptScene({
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
        bgColor: '#38BDF8',
        mascot: {
          mood: 'happy',
          badge: 'SCOPE',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Even after outer ends, the inner function keeps count alive!'
            : '바깥 함수가 끝나도 안쪽 함수가 count를 계속 기억해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#34D399',
        mascot: {
          mood: 'happy',
          badge: 'MEMORY',
          badgeBg: '#059669',
          speech: isEn
            ? 'Each inc() call remembers count and grows 1 -> 2 -> 3!'
            : 'inc()를 부를 때마다 기억한 count가 1 -> 2 -> 3으로 유지돼요!',
        },
        transition: 'iris',
        irisColor: '#34D399',
      },
      {
        bgColor: '#8B5CF6',
        mascot: {
          mood: 'happy',
          badge: 'CLOSURE',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Closure = Function + Its Remembered Outer Variable!'
            : '클로저 = 함수 + 선언 당시 기억하는 외부 변수!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, CLOSURE_TILES.length, metas);

  const s1Phase = sceneIndex === 1 ? (sceneLocalMs < 1500 ? 0 : sceneLocalMs < 3000 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.ding([523, 659]);
  });

  const s2Phase =
    sceneIndex === 2
      ? sceneLocalMs < 1100
        ? 0
        : sceneLocalMs < 2300
          ? 1
          : sceneLocalMs < 3500
            ? 2
            : 3
      : -1;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.pop(740);
    if (p === 3) sfx.ding([523, 659, 784]);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(580);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={CLOSURE_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const outerDone = s1Phase >= 1;
    return (
      <SceneStage stageKey={`clo-s1-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <JsCodeCard
            label="MAKE COUNTER"
            lines={[
              'function makeCounter() {',
              '  let count = 0;',
              '  return () => ++count;',
              '}',
            ]}
            highlightLine={s1Phase === 0 ? 1 : 2}
            minWidth={260}
            fontSize="0.88rem"
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
            <StatusPill
              text={outerDone ? 'makeCounter() ENDED' : 'makeCounter() RUNNING'}
              bg={outerDone ? '#64748b' : '#2563eb'}
            />
            <div
              className={s1Phase >= 2 ? 'cm-zoom-ring' : 'cm-card-rise'}
              style={{
                borderRadius: '16px',
                background: '#ffffff',
                border: '3px dashed #8b5cf6',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 8px 20px rgba(15,23,42,0.16)',
              }}
            >
              <StatusPill text="inc()" bg="#8b5cf6" />
              <MemoryBox label="count" value="0" accent="#10b981" active={s1Phase >= 2} badge="KEPT" />
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const countVal = Math.min(3, s2Phase + 1);
    const outLines = Array.from({ length: countVal }, (_, idx) => String(idx + 1));
    return (
      <SceneStage stageKey={`clo-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {[1, 2, 3].map((step) => (
            <StatusPill
              key={step}
              text={`inc() -> ${step}`}
              bg={countVal >= step ? '#059669' : '#334155'}
              pulse={countVal === step}
            />
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <MemoryBox
            label="closure count"
            value={String(countVal)}
            accent="#8b5cf6"
            active
            badge="ALIVE"
          />
          <TerminalBox title="RETURNS" lines={outLines} minWidth={170} />
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`clo-s3-${sceneCycleKey}`} gap={14}>
      <div
        className={s3Phase >= 1 ? 'cm-zoom-ring' : 'cm-card-rise'}
        style={{
          width: '100%',
          maxWidth: '590px',
          borderRadius: '20px',
          background: '#ffffff',
          border: '3px solid #F4C427',
          boxShadow: '0 12px 26px rgba(15,23,42,0.2)',
          padding: '18px 22px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <StatusPill text={isEn ? 'CLOSURE FORMULA' : '클로저 한눈 도식'} bg="#8b5cf6" />
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <MemoryBox label={isEn ? 'Inner Function' : '반환된 함수'} value="() => ++count" accent="#2563eb" />
          <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#8b5cf6' }}>+</span>
          <MemoryBox label={isEn ? 'Outer Variable' : '기억하는 외부 변수'} value="count = 0" accent="#10b981" />
        </div>
        <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#334155', textAlign: 'center' }}>
          {isEn
            ? 'Private state stays safe and persists across every call!'
            : '함수가 선언될 때의 외부 변수를 품고 있어 호출할 때마다 상태가 유지돼요!'}
        </div>
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 7. JsMapForEachConceptScene (Lv.28: map() vs forEach())
 * ============================================================================ */

const MAP_FOREACH_TILES = ['M', 'A', 'P'];

export function JsMapForEachConceptScene({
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
        bgColor: '#38BDF8',
        mascot: {
          mood: 'happy',
          badge: 'map()',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'map() transforms every item and returns a brand-new array!'
            : 'map()은 각 요소를 변환해 새로운 배열을 반환해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#F59E0B',
        mascot: {
          mood: 'happy',
          badge: 'forEach()',
          badgeBg: '#d97706',
          speech: isEn
            ? 'forEach() runs an action per item, but returns undefined!'
            : 'forEach()는 순회 실행만 하고 반환값은 undefined예요!',
        },
        transition: 'iris',
        irisColor: '#F59E0B',
      },
      {
        bgColor: '#8B5CF6',
        mascot: {
          mood: 'happy',
          badge: 'COMPARE',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Need a new array? Use map(). Just running actions? Use forEach()!'
            : '새 배열이 필요하면 map(), 단순 실행만 하면 forEach()!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, MAP_FOREACH_TILES.length, metas);

  const s1Phase =
    sceneIndex === 1
      ? sceneLocalMs < 950
        ? 0
        : sceneLocalMs < 1900
          ? 1
          : sceneLocalMs < 2900
            ? 2
            : 3
      : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p >= 0 && p <= 2) sfx.pop(500 + p * 85);
    if (p === 3) sfx.ding([523, 659, 784]);
  });

  const s2Phase =
    sceneIndex === 2
      ? sceneLocalMs < 1000
        ? 0
        : sceneLocalMs < 2000
          ? 1
          : sceneLocalMs < 3000
            ? 2
            : 3
      : -1;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p >= 0 && p <= 2) sfx.pop(480 + p * 75);
    if (p === 3) sfx.pop(420);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(580);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={MAP_FOREACH_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const src = [1, 2, 3];
    const doneCount = Math.min(3, s1Phase + 1);
    return (
      <SceneStage stageKey={`map-s1-${sceneCycleKey}`} gap={12}>
        <JsCodeCard lines={['const res = [1, 2, 3].map(x => x * 2);']} highlightLine={0} minWidth={370} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            {src.map((n, idx) => (
              <MemoryBox
                key={n}
                label={`[${idx}]`}
                value={String(n)}
                accent="#2563eb"
                active={s1Phase === idx}
              />
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <StatusPill text="NEW ARRAY" bg="#10b981" />
          <div style={{ display: 'flex', gap: '8px' }}>
            {src.map((n, idx) => (
              <StatusPill
                key={n}
                text={idx < doneCount ? String(n * 2) : '?'}
                bg={idx < doneCount ? '#0f172a' : '#475569'}
                color={idx < doneCount ? '#4ade80' : '#cbd5e1'}
                pulse={s1Phase === idx}
              />
            ))}
          </div>
          {s1Phase >= 3 && <StatusPill text="[2, 4, 6]" bg="#F4C427" color="#0f172a" pulse />}
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const outCount = Math.min(3, s2Phase + 1);
    const printed = [2, 4, 6].slice(0, outCount).map(String);
    return (
      <SceneStage stageKey={`map-s2-${sceneCycleKey}`} gap={12}>
        <JsCodeCard lines={['const res = [1, 2, 3].forEach(x => console.log(x * 2));']} highlightLine={0} minWidth={420} fontSize="0.88rem" />
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <TerminalBox title="CONSOLE" lines={printed} minWidth={180} />
          <MemoryBox
            label="const res"
            value={s2Phase >= 3 ? 'undefined' : '...'}
            accent="#d97706"
            active={s2Phase >= 3}
            badge={s2Phase >= 3 ? 'NO RETURN' : undefined}
          />
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`map-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px', width: '100%', maxWidth: '610px' }}>
        <div
          className={s3Phase >= 1 ? 'cm-zoom-ring' : 'cm-card-rise'}
          style={{
            flex: 1,
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #2563eb',
            boxShadow: '0 0 0 4px rgba(59,130,246,0.28), 0 10px 24px rgba(15,23,42,0.18)',
            padding: '15px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.18rem', fontWeight: 900, color: '#2563eb' }}>
              map()
            </span>
            <StatusPill text={isEn ? 'New Array' : '새 배열 생성'} bg="#2563eb" />
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', color: '#334155', fontWeight: 700 }}>
            [1, 2, 3].map(x =&gt; x * 2)
            <br />
            {'// -> [2, 4, 6]'}
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#475569' }}>
            {isEn ? 'Transforms data into a new array' : '변환 결과를 새 배열로 돌려줌'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #f59e0b',
            boxShadow: '0 10px 24px rgba(15,23,42,0.18)',
            padding: '15px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.18rem', fontWeight: 900, color: '#d97706' }}>
              forEach()
            </span>
            <StatusPill text={isEn ? 'Loop Only' : '단순 순회'} bg="#f59e0b" color="#0f172a" />
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', color: '#334155', fontWeight: 700 }}>
            [1, 2, 3].forEach(log)
            <br />
            {'// -> undefined'}
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#475569' }}>
            {isEn ? 'Runs side effects, returns nothing' : '출력·실행만 하고 반환값 없음'}
          </div>
        </div>
      </div>
    </SceneStage>
  );
}
