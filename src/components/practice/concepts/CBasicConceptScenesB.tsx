'use client';

import React, { useMemo } from 'react';
import type { ConceptSceneState } from './registry';
import {
  type ConceptSceneProps,
  KineticTitleStage,
  MemoryBox,
  SceneStage,
  StatusPill,
  TerminalBox,
  usePhaseSfx,
  useSceneEntry,
} from './ConceptScenePrimitives';

/* ============================================================================
 * Shared lightweight C syntax highlighter & compact code box
 * ========================================================================== */

const C_KEYWORDS = new Set([
  'int',
  'void',
  'char',
  'double',
  'float',
  'struct',
  'return',
  'if',
  'else',
  'for',
  'while',
  'sizeof',
  'const',
  'NULL',
]);

const C_FUNCS = new Set(['main', 'printf', 'malloc', 'free', 'change', 'fact', 'swap']);

function renderCLine(code: string, dark = false): React.ReactNode {
  const tokenRe =
    /("[^"]*"|'[^']*'|\b0x[0-9A-Fa-f]+\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|->|\+\+|--|==|!=|<=|>=|[=+\-*/<>!&|%:;,.\[\](){}])/g;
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
    } else if (/^(0x[0-9A-Fa-f]+|\d)/.test(tok)) {
      color = dark ? '#34d399' : '#059669';
      fontWeight = 800;
    } else if (C_KEYWORDS.has(tok)) {
      color = dark ? '#60a5fa' : '#2563eb';
      fontWeight = 800;
    } else if (C_FUNCS.has(tok)) {
      color = dark ? '#c084fc' : '#7c3aed';
      fontWeight = 800;
    } else if (/^(->|\+\+|--|==|!=|<=|>=|[=+\-*/<>!&|])$/.test(tok)) {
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

function CCodeBox({
  lines,
  dark = false,
  highlightLine = -1,
  minWidth = 260,
  fontSize = '0.92rem',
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
        padding: label ? '7px 14px 10px' : '9px 14px',
        fontFamily: 'var(--font-mono)',
        fontSize,
        fontWeight: 700,
        lineHeight: 1.48,
      }}
    >
      {label && (
        <div
          style={{
            fontSize: '0.66rem',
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
            {renderCLine(line, dark)}
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 1. Lv.32 — CCallByValueConceptScene (Call by Value)
 * ========================================================================== */

const CBV_TILES = ['V', 'A', 'L', 'U', 'E'];

export function CCallByValueConceptScene({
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
          badge: 'Call by Value',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Passing x copies its value 10 into a separate parameter box n!'
            : '함수에 x를 넘기면 값 10만 복사되어 별도의 매개변수 n 칸에 담겨요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'happy',
          badge: 'x = 10',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Changing n to 99 only edits the copy — x in main stays 10!'
            : '함수 안에서 n을 99로 바꿔도 복사본만 바뀌고 main의 x는 10 그대로예요!',
        },
        transition: 'iris',
        irisColor: '#8B5CF6',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'Safe Copy',
          badgeBg: '#059669',
          speech: isEn
            ? 'Call by Value modifies only the copy, keeping the original safe!'
            : '값 전달(Call by Value)은 복사본만 수정하므로 원본이 안전하게 유지돼요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, CBV_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(460);
    else if (p === 1) sfx.pop(600);
    else sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    else if (p === 1) sfx.pop(680);
    else sfx.ding([587, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={CBV_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`c-cbv-1-${sceneCycleKey}`} gap={14}>
        <CCodeBox
          lines={['int x = 10;', 'change(x);']}
          highlightLine={sc1Phase === 0 ? 0 : 1}
          minWidth={280}
          label="main()"
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#0369a1' }}>main()</span>
            <MemoryBox
              label="int x"
              value="10"
              accent="#0284c7"
              active={sc1Phase === 0}
              badge="0x100"
            />
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              opacity: sc1Phase >= 1 ? 1 : 0.25,
              transition: 'opacity 0.25s ease',
            }}
          >
            <StatusPill text="COPY 10" bg="#f59e0b" color="#0f172a" pulse={sc1Phase === 1} />
            <span style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0f172a' }}>───▶</span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              opacity: sc1Phase >= 2 ? 1 : 0.25,
              transition: 'opacity 0.25s ease',
            }}
          >
            <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#7c3aed' }}>change(int n)</span>
            <MemoryBox
              label="int n"
              value={sc1Phase >= 2 ? '10' : '?'}
              accent="#7c3aed"
              active={sc1Phase === 2}
              badge="0x200"
            />
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`c-cbv-2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
          <CCodeBox
            lines={['void change(int n) {', '  n = 99;', '}']}
            highlightLine={sc2Phase === 0 ? 0 : sc2Phase === 1 ? 1 : -1}
            minWidth={240}
            fontSize="0.88rem"
            label="change()"
          />
          <CCodeBox
            lines={['change(x);', 'printf("%d", x);']}
            highlightLine={sc2Phase === 2 ? 1 : -1}
            minWidth={210}
            fontSize="0.88rem"
            label="main()"
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <MemoryBox
            label="main: x"
            value="10"
            accent="#0284c7"
            active={sc2Phase === 2}
            badge={isEn ? 'SAFE' : '유지'}
          />

          <div
            style={{
              width: '3px',
              height: '64px',
              borderRadius: '999px',
              background: 'repeating-linear-gradient(to bottom, #94a3b8 0 6px, transparent 6px 12px)',
            }}
          />

          <MemoryBox
            label="change: n"
            value={sc2Phase >= 1 ? '99' : '10'}
            accent="#7c3aed"
            active={sc2Phase === 1}
            badge={sc2Phase >= 1 ? 'EDIT' : undefined}
          />

          {sc2Phase >= 2 && <TerminalBox lines={['10']} minWidth={140} />}
        </div>
      </SceneStage>
    );
  }

  // Scene 3: positive comparison summary
  return (
    <SceneStage stageKey={`c-cbv-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '280px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #7c3aed',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
          }}
        >
          <StatusPill text="change(int n)" bg="#7c3aed" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.15rem', fontWeight: 900, color: '#0f172a' }}>
            n: 10 → 99
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#475569', textAlign: 'center' }}>
            {isEn ? 'Edits only the local copy' : '함수 안의 복사본만 수정'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '280px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #059669',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
            opacity: sc3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <StatusPill text="main: int x" bg="#059669" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.15rem', fontWeight: 900, color: '#059669' }}>
            x: 10 (Unchanged)
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#475569', textAlign: 'center' }}>
            {isEn ? 'Original stays completely safe' : '원본 변수는 안전하게 유지'}
          </div>
        </div>
      </div>

      {sc3Phase >= 2 && (
        <StatusPill
          text={isEn ? 'Call by Value = Copy Edited, Original Safe' : '값 전달 = 복사본만 수정 · 원본 안전'}
          bg="#0f172a"
          color="#fef08a"
          pulse
        />
      )}
    </SceneStage>
  );
}

/* ============================================================================
 * 2. Lv.34 — CRecursionConceptScene (Recursion & Call Stack)
 * ========================================================================== */

const REC_TILES = ['S', 'T', 'A', 'C', 'K'];

export function CRecursionConceptScene({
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
          badge: 'Push Stack',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'fact(3) calls fact(2), then fact(1) — stacking frames until the base case!'
            : 'fact(3) → fact(2) → fact(1)로 호출 스택이 쌓이며 기저 조건에 도달해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#ECFDF5',
        mascot: {
          mood: 'happy',
          badge: 'Unwind 1→2→6',
          badgeBg: '#059669',
          speech: isEn
            ? 'From the base case, each frame returns 1 → 2 → 6 as the stack unwinds!'
            : '기저 조건에서 1을 반환하며 스택이 풀리고 1 → 2 → 6으로 결과가 완성돼요!',
        },
        transition: 'iris',
        irisColor: '#10B981',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: '2 Rules',
          badgeBg: '#059669',
          speech: isEn
            ? 'Every recursion needs two parts: a base case to stop, and a smaller call!'
            : '재귀 함수의 핵심 2요소: 멈추는 기저 조건 + 더 작은 문제 호출!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, REC_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2300 ? 1 : sceneLocalMs < 3500 ? 2 : 3;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(440);
    else if (p === 1) sfx.pop(540);
    else if (p === 2) sfx.pop(660);
    else sfx.ding([587, 784]);
  });

  const sc2Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else if (p === 1) sfx.pop(660);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={REC_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const frames = [
      { id: 2, title: 'fact(1)', body: 'n == 1 -> BASE CASE', accent: '#10b981' },
      { id: 1, title: 'fact(2)', body: '2 * fact(1)', accent: '#8b5cf6' },
      { id: 0, title: 'fact(3)', body: '3 * fact(2)', accent: '#0284c7' },
    ];
    return (
      <SceneStage stageKey={`c-rec-1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <CCodeBox
            lines={[
              'int fact(int n) {',
              '  if (n <= 1) return 1;',
              '  return n * fact(n - 1);',
              '}',
            ]}
            highlightLine={sc1Phase >= 2 ? 1 : 2}
            minWidth={260}
            fontSize="0.86rem"
          />

          <div
            style={{
              width: '250px',
              padding: '10px',
              borderRadius: '16px',
              background: 'rgba(15, 23, 42, 0.08)',
              border: '2px dashed #64748b',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#475569', textAlign: 'center' }}>
              CALL STACK (TOP ↑)
            </div>
            {frames.map((f) => {
              const visible = sc1Phase >= f.id;
              const isTop = (sc1Phase === 0 && f.id === 0) || (sc1Phase === 1 && f.id === 1) || (sc1Phase >= 2 && f.id === 2);
              return (
                <div
                  key={f.id}
                  className={visible && isTop ? 'cm-zoom-ring' : undefined}
                  style={{
                    opacity: visible ? 1 : 0.14,
                    borderRadius: '12px',
                    background: '#ffffff',
                    border: isTop ? `3px solid #f59e0b` : `2px solid ${f.accent}`,
                    padding: '7px 12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontFamily: 'var(--font-mono)',
                    transition: 'opacity 0.25s ease',
                  }}
                >
                  <span style={{ fontWeight: 900, color: f.accent, fontSize: '0.9rem' }}>{f.title}</span>
                  <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.8rem' }}>{f.body}</span>
                </div>
              );
            })}
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const unwindRows = [
      { id: 0, call: 'fact(1)', calc: 'return 1', result: '1', accent: '#10b981' },
      { id: 1, call: 'fact(2)', calc: '2 * 1', result: '2', accent: '#8b5cf6' },
      { id: 2, call: 'fact(3)', calc: '3 * 2', result: '6', accent: '#0284c7' },
    ];
    return (
      <SceneStage stageKey={`c-rec-2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '480px' }}>
          {unwindRows.map((row) => {
            const done = sc2Phase >= row.id;
            const active = sc2Phase === row.id;
            return (
              <div
                key={row.id}
                className={active ? 'cm-zoom-ring' : undefined}
                style={{
                  borderRadius: '14px',
                  background: done ? '#ffffff' : 'rgba(255,255,255,0.55)',
                  border: active ? '3px solid #f59e0b' : `2px solid ${row.accent}`,
                  padding: '9px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  boxShadow: done ? '0 8px 18px rgba(15,23,42,0.12)' : 'none',
                  opacity: done ? 1 : 0.4,
                  transition: 'opacity 0.25s ease',
                }}
              >
                <span style={{ fontWeight: 900, color: row.accent, fontSize: '0.98rem' }}>{row.call}</span>
                <span style={{ fontWeight: 800, color: '#475569', fontSize: '0.92rem' }}>{row.calc}</span>
                <StatusPill
                  text={`=> ${row.result}`}
                  bg={done ? row.accent : '#94a3b8'}
                  pulse={active}
                />
              </div>
            );
          })}
        </div>

        {sc2Phase >= 2 && (
          <StatusPill text="fact(3) = 6 (1 -> 2 -> 6)" bg="#0f172a" color="#4ade80" pulse />
        )}
      </SceneStage>
    );
  }

  // Scene 3: 2 core elements of recursion
  return (
    <SceneStage stageKey={`c-rec-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '285px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #10b981',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
          }}
        >
          <StatusPill text={isEn ? '1. Base Case' : '1. 기저 조건 (종료)'} bg="#10b981" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 900, color: '#0f172a' }}>
            if (n &lt;= 1) return 1;
          </div>
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#475569', textAlign: 'center' }}>
            {isEn ? 'Stops infinite calls cleanly' : '무한 호출을 멈추는 탈출구'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '285px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #2563eb',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
            opacity: sc3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <StatusPill text={isEn ? '2. Recursive Step' : '2. 작은 문제 호출'} bg="#2563eb" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 900, color: '#0f172a' }}>
            return n * fact(n - 1);
          </div>
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#475569', textAlign: 'center' }}>
            {isEn ? 'Shrinks input toward base case' : '문제를 더 작게 줄여 자기 호출'}
          </div>
        </div>
      </div>

      {sc3Phase >= 2 && (
        <StatusPill
          text={isEn ? 'Recursion = Base Case + Smaller Subproblem' : '재귀 2요소 = 기저 조건 + 작은 문제 호출'}
          bg="#0f172a"
          color="#fef08a"
          pulse
        />
      )}
    </SceneStage>
  );
}

/* ============================================================================
 * 3. Lv.36 — CPointerBasicConceptScene (Pointer Declaration & Dereference *p)
 * ========================================================================== */

const PTR_TILES = ['P', 'T', 'R'];

export function CPointerBasicConceptScene({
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
          badge: 'int *p = &x',
          badgeBg: '#0284c7',
          speech: isEn
            ? '&x gets the memory address 0x100, and pointer p stores that address!'
            : '&x로 변수 x의 주소(0x100)를 얻어 포인터 p에 저장하고 연결해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'happy',
          badge: '*p = 20',
          badgeBg: '#7c3aed',
          speech: isEn
            ? '*p follows the arrow to 0x100 and updates x directly to 20!'
            : '*p = 20은 화살표를 따라가 주소 0x100의 x 값을 20으로 직접 바꿔요!',
        },
        transition: 'iris',
        irisColor: '#8B5CF6',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: '& vs *',
          badgeBg: '#059669',
          speech: isEn
            ? 'Remember the pair: &x gets the address, *p follows it to access the value!'
            : '&x는 주소 얻기, *p는 주소를 따라가 값 조작하기 — 둘을 짝으로 기억해요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, PTR_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(460);
    else if (p === 1) sfx.pop(600);
    else sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    else if (p === 1) sfx.pop(700);
    else sfx.ding([587, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={PTR_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`c-ptr-1-${sceneCycleKey}`} gap={14}>
        <CCodeBox
          lines={['int x = 10;', 'int *p = &x;']}
          highlightLine={sc1Phase === 0 ? 0 : 1}
          minWidth={260}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <StatusPill text="addr: 0x100" bg="#0f172a" color="#38bdf8" />
            <MemoryBox
              label="int x"
              value="10"
              accent="#0284c7"
              active={sc1Phase === 0}
              badge={isEn ? 'VALUE' : '값'}
            />
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              opacity: sc1Phase >= 1 ? 1 : 0.2,
              transition: 'opacity 0.25s ease',
            }}
          >
            <StatusPill text="&x = 0x100" bg="#f59e0b" color="#0f172a" pulse={sc1Phase === 1} />
            <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#7c3aed' }}>◀───</span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              opacity: sc1Phase >= 2 ? 1 : 0.2,
              transition: 'opacity 0.25s ease',
            }}
          >
            <StatusPill text="addr: 0x200" bg="#475569" color="#e2e8f0" />
            <MemoryBox
              label="int *p"
              value={sc1Phase >= 2 ? '0x100' : '?'}
              accent="#7c3aed"
              active={sc1Phase === 2}
              badge="PTR"
            />
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`c-ptr-2-${sceneCycleKey}`} gap={14}>
        <CCodeBox
          lines={['*p = 20;', 'printf("%d", x);']}
          highlightLine={sc2Phase < 2 ? 0 : 1}
          minWidth={260}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <MemoryBox
            label="int *p"
            value="0x100"
            accent="#7c3aed"
            active={sc2Phase === 0}
          />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <StatusPill
              text={sc2Phase >= 1 ? '*p = 20' : 'FOLLOW *p'}
              bg="#ec4899"
              pulse={sc2Phase === 1}
            />
            <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#ec4899' }}>───▶</span>
          </div>

          <MemoryBox
            label="int x (0x100)"
            value={sc2Phase >= 1 ? '20' : '10'}
            accent={sc2Phase >= 1 ? '#059669' : '#0284c7'}
            active={sc2Phase >= 1}
            badge={sc2Phase >= 1 ? 'UPDATED' : undefined}
          />

          {sc2Phase >= 2 && <TerminalBox lines={['20']} minWidth={120} />}
        </div>
      </SceneStage>
    );
  }

  // Scene 3: &x vs *p contrast card
  return (
    <SceneStage stageKey={`c-ptr-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '280px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #0284c7',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
          }}
        >
          <StatusPill text="&x" bg="#0284c7" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.08rem', fontWeight: 900, color: '#0f172a' }}>
            &amp;x =&gt; 0x100
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#475569', textAlign: 'center' }}>
            {isEn ? 'Address-of: get memory address' : '주소 연산자: 변수의 메모리 주소 얻기'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '280px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #7c3aed',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
            opacity: sc3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <StatusPill text="*p" bg="#7c3aed" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.08rem', fontWeight: 900, color: '#0f172a' }}>
            *p = 20 =&gt; x is 20
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#475569', textAlign: 'center' }}>
            {isEn ? 'Dereference: follow & edit value' : '역참조 연산자: 주소 따라가 값 조작'}
          </div>
        </div>
      </div>

      {sc3Phase >= 2 && (
        <StatusPill
          text={isEn ? '&x = Get Address   |   *p = Access Value' : '&x = 주소 얻기   |   *p = 주소 따라가 값 조작'}
          bg="#0f172a"
          color="#fef08a"
          pulse
        />
      )}
    </SceneStage>
  );
}

/* ============================================================================
 * 4. Lv.37 — CPointerSwapConceptScene (Pointer swap(&a, &b))
 * ========================================================================== */

const SWAP_TILES = ['S', 'W', 'A', 'P'];

export function CPointerSwapConceptScene({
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
          badge: 'swap(&a, &b)',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'swap(&a, &b) passes both original addresses so *x and *y point to a and b!'
            : 'swap(&a, &b)로 원본 주소를 넘기면 *x, *y가 a와 b 칸을 직접 가리켜요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#ECFDF5',
        mascot: {
          mood: 'happy',
          badge: 'temp -> Swap',
          badgeBg: '#059669',
          speech: isEn
            ? 'Using temp, *x and *y trade values directly inside main memory: 3 and 7 swap!'
            : 'temp를 거쳐 *x와 *y가 원본 메모리 칸의 값(3 ↔ 7)을 실제로 맞바꿔요!',
        },
        transition: 'iris',
        irisColor: '#10B981',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'Value vs &',
          badgeBg: '#059669',
          speech: isEn
            ? 'Passing values leaves originals unchanged; passing addresses with & swaps them!'
            : '값 전달은 원본이 안 바뀌지만, 주소 전달(&)은 원본 두 값을 완벽히 교환해요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, SWAP_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(460);
    else if (p === 1) sfx.pop(600);
    else sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2300 ? 1 : sceneLocalMs < 3500 ? 2 : 3;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(480);
    else if (p === 1) sfx.pop(600);
    else if (p === 2) sfx.pop(720);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={SWAP_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`c-swap-1-${sceneCycleKey}`} gap={14}>
        <CCodeBox
          lines={['int a = 3, b = 7;', 'swap(&a, &b);']}
          highlightLine={sc1Phase === 0 ? 0 : 1}
          minWidth={280}
          label="main()"
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <MemoryBox label="a (0x100)" value="3" accent="#0284c7" active={sc1Phase === 0} />
            <MemoryBox label="b (0x104)" value="7" accent="#0d9488" active={sc1Phase === 0} />
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              alignItems: 'center',
              opacity: sc1Phase >= 1 ? 1 : 0.2,
              transition: 'opacity 0.25s ease',
            }}
          >
            <StatusPill text="&a -> x" bg="#0284c7" pulse={sc1Phase === 1} />
            <StatusPill text="&b -> y" bg="#0d9488" pulse={sc1Phase === 1} />
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              opacity: sc1Phase >= 2 ? 1 : 0.2,
              transition: 'opacity 0.25s ease',
            }}
          >
            <MemoryBox label="int *x" value="0x100" accent="#7c3aed" active={sc1Phase === 2} />
            <MemoryBox label="int *y" value="0x104" accent="#7c3aed" active={sc1Phase === 2} />
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const aVal = sc2Phase >= 1 ? '7' : '3';
    const bVal = sc2Phase >= 2 ? '3' : '7';
    const tempVal = sc2Phase >= 0 ? '3' : '?';
    return (
      <SceneStage stageKey={`c-swap-2-${sceneCycleKey}`} gap={14}>
        <CCodeBox
          lines={['int temp = *x;', '*x = *y;', '*y = temp;']}
          highlightLine={sc2Phase < 3 ? sc2Phase : -1}
          minWidth={260}
          label="swap(int *x, int *y)"
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <MemoryBox
            label="a (*x)"
            value={aVal}
            accent={sc2Phase >= 1 ? '#059669' : '#0284c7'}
            active={sc2Phase === 1 || sc2Phase === 3}
            badge={sc2Phase >= 1 ? '7' : undefined}
          />

          <MemoryBox
            label="temp"
            value={tempVal}
            accent="#f59e0b"
            active={sc2Phase === 0}
            badge="SAVE"
          />

          <MemoryBox
            label="b (*y)"
            value={bVal}
            accent={sc2Phase >= 2 ? '#059669' : '#0d9488'}
            active={sc2Phase === 2 || sc2Phase === 3}
            badge={sc2Phase >= 2 ? '3' : undefined}
          />
        </div>

        {sc2Phase >= 3 && (
          <StatusPill text="a = 7, b = 3 (Swapped!)" bg="#059669" pulse />
        )}
      </SceneStage>
    );
  }

  // Scene 3: Value vs Address comparison card (positive, no shake/error)
  return (
    <SceneStage stageKey={`c-swap-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '280px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #64748b',
            boxShadow: '0 10px 22px rgba(15,23,42,0.12)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
          }}
        >
          <StatusPill text="swap(a, b)" bg="#64748b" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 900, color: '#475569' }}>
            a = 3, b = 7
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#475569', textAlign: 'center' }}>
            {isEn ? 'Call by Value: originals stay same' : '값 전달: 복사본만 바뀌고 원본 유지'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '280px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #059669',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
            opacity: sc3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <StatusPill text="swap(&a, &b)" bg="#059669" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 900, color: '#059669' }}>
            a = 7, b = 3
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0f172a', textAlign: 'center' }}>
            {isEn ? 'Pass Address &: originals swapped!' : '주소 전달 &: 원본 두 값 교환 성공!'}
          </div>
        </div>
      </div>

      {sc3Phase >= 2 && (
        <StatusPill
          text={isEn ? 'Need to change originals? Pass addresses with &!' : '원본을 바꾸려면 주소(&)를 전달하세요!'}
          bg="#0f172a"
          color="#fef08a"
          pulse
        />
      )}
    </SceneStage>
  );
}

/* ============================================================================
 * 5. Lv.38 — CPointerArithConceptScene (Array & Pointer Arithmetic p++)
 * ========================================================================== */

const STEP_TILES = ['S', 'T', 'E', 'P'];
const ARR_ITEMS = [
  { idx: 0, addr: '0x100', val: '10' },
  { idx: 1, addr: '0x104', val: '20' },
  { idx: 2, addr: '0x108', val: '30' },
];

export function CPointerArithConceptScene({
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
          badge: 'p++ (+4B)',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Each p++ jumps by +4 bytes (one int slot): 0x100 -> 0x104 -> 0x108!'
            : 'p++할 때마다 int 한 칸(+4바이트)씩 0x100 → 0x104 → 0x108로 점프해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'happy',
          badge: '*(arr + i)',
          badgeBg: '#7c3aed',
          speech: isEn
            ? '*(arr + i) steps i slots forward and reads the exact same value as arr[i]!'
            : '*(arr + i)는 i칸 이동해 값을 읽으며 arr[i]와 완전히 똑같이 동작해요!',
        },
        transition: 'iris',
        irisColor: '#8B5CF6',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'Formula',
          badgeBg: '#059669',
          speech: isEn
            ? 'p + i moves i elements forward, and *(p + i) equals arr[i]!'
            : 'p + i는 i칸 이동, *(p + i)는 arr[i] — 배열과 포인터의 황금 공식이에요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, STEP_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(480);
    else if (p === 1) sfx.pop(600);
    else sfx.ding([587, 784]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(480);
    else if (p === 1) sfx.pop(620);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={STEP_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const cur = ARR_ITEMS[sc1Phase];
    return (
      <SceneStage stageKey={`c-arith-1-${sceneCycleKey}`} gap={14}>
        <CCodeBox
          lines={['int arr[3] = {10, 20, 30};', 'int *p = arr;  // p++ -> +4 bytes']}
          highlightLine={1}
          minWidth={360}
        />

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '14px' }}>
          {ARR_ITEMS.map((item) => {
            const active = sc1Phase === item.idx;
            return (
              <div key={item.idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <div style={{ height: '26px', display: 'flex', alignItems: 'center' }}>
                  {active && <StatusPill text="p ▼" bg="#ec4899" pulse />}
                </div>
                <MemoryBox
                  label={`arr[${item.idx}]`}
                  value={item.val}
                  accent={active ? '#ec4899' : '#0284c7'}
                  active={active}
                  badge={item.addr}
                />
              </div>
            );
          })}
        </div>

        <StatusPill
          text={`p = ${cur.addr}   (*p = ${cur.val})   [+4 bytes / int]`}
          bg="#0f172a"
          color="#38bdf8"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const cur = ARR_ITEMS[sc2Phase];
    return (
      <SceneStage stageKey={`c-arith-2-${sceneCycleKey}`} gap={14}>
        <CCodeBox
          lines={[`*(arr + ${cur.idx})  ==  arr[${cur.idx}]  // ${cur.val}`]}
          highlightLine={0}
          minWidth={360}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {ARR_ITEMS.map((item) => {
            const active = sc2Phase === item.idx;
            return (
              <MemoryBox
                key={item.idx}
                label={`arr + ${item.idx}`}
                value={item.val}
                accent={active ? '#7c3aed' : '#64748b'}
                active={active}
                dim={!active && item.idx > sc2Phase}
                badge={item.addr}
              />
            );
          })}
        </div>

        <TerminalBox lines={[`i=${cur.idx} -> *(arr + ${cur.idx}) = ${cur.val}`]} minWidth={280} />
      </SceneStage>
    );
  }

  // Scene 3: p + i and *(p + i) formula card
  return (
    <SceneStage stageKey={`c-arith-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '280px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #0284c7',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
          }}
        >
          <StatusPill text="p + i" bg="#0284c7" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 900, color: '#0f172a' }}>
            + (i * sizeof(int))
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#475569', textAlign: 'center' }}>
            {isEn ? 'Moves pointer i slots forward' : '자료형 크기만큼 i칸 주소 이동'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '280px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #7c3aed',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
            opacity: sc3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <StatusPill text="*(p + i)" bg="#7c3aed" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 900, color: '#7c3aed' }}>
            *(p + i) == arr[i]
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#475569', textAlign: 'center' }}>
            {isEn ? 'Reads the i-th array element' : 'i번째 배열 원소의 값을 바로 조회'}
          </div>
        </div>
      </div>

      {sc3Phase >= 2 && (
        <StatusPill
          text={isEn ? 'p + i = Move i Slots   |   *(p + i) = arr[i]' : 'p + i = i칸 이동   |   *(p + i) = arr[i]'}
          bg="#0f172a"
          color="#fef08a"
          pulse
        />
      )}
    </SceneStage>
  );
}

/* ============================================================================
 * 6. Lv.42 — CStructConceptScene (struct & Member Dot .)
 * ========================================================================== */

const STRUCT_TILES = ['S', 'T', 'R', 'U', 'C', 'T'];

export function CStructConceptScene({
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
          badge: 'struct Hero',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'struct bundles separate name, hp, and lv variables into one Hero box!'
            : '흩어진 name, hp, lv 변수를 struct Hero 하나의 묶음 박스로 조립해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'happy',
          badge: 'h.hp',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Use the dot (.) operator like h.hp to pick or update a member inside!'
            : '점(.) 연산자로 h.hp처럼 구조체 안의 원하는 멤버를 콕 집어 꺼내요!',
        },
        transition: 'iris',
        irisColor: '#8B5CF6',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'struct + .',
          badgeBg: '#059669',
          speech: isEn
            ? 'struct groups related data together, and dot (.) accesses each member!'
            : 'struct로 관련 데이터를 하나로 묶고, 점(.)으로 멤버에 접근하세요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, STRUCT_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(460);
    else if (p === 1) sfx.pop(600);
    else sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([587, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={STRUCT_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const grouped = sc1Phase >= 1;
    return (
      <SceneStage stageKey={`c-struct-1-${sceneCycleKey}`} gap={14}>
        <CCodeBox
          lines={['struct Hero { char name[8]; int hp; int lv; };', 'struct Hero h = {"Neo", 100, 5};']}
          highlightLine={sc1Phase === 0 ? 0 : 1}
          minWidth={440}
          fontSize="0.86rem"
        />

        <div
          style={{
            padding: grouped ? '14px 18px' : '6px',
            borderRadius: '20px',
            background: grouped ? 'rgba(2, 132, 199, 0.12)' : 'transparent',
            border: grouped ? '3px solid #0284c7' : '3px dashed transparent',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
            transition: 'all 0.3s ease',
          }}
        >
          {grouped && <StatusPill text="struct Hero h" bg="#0284c7" pulse={sc1Phase === 2} />}
          <div style={{ display: 'flex', gap: grouped ? '10px' : '28px', transition: 'gap 0.3s ease' }}>
            <MemoryBox label="name" value='"Neo"' accent="#0284c7" active={sc1Phase === 0} />
            <MemoryBox label="hp" value="100" accent="#059669" active={sc1Phase === 0} />
            <MemoryBox label="lv" value="5" accent="#7c3aed" active={sc1Phase === 0} />
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const hpVal = sc2Phase >= 2 ? '120' : '100';
    return (
      <SceneStage stageKey={`c-struct-2-${sceneCycleKey}`} gap={14}>
        <CCodeBox
          lines={['printf("%d", h.hp);', 'h.hp = 120;']}
          highlightLine={sc2Phase < 2 ? 0 : 1}
          minWidth={260}
        />

        <div
          style={{
            padding: '12px 18px',
            borderRadius: '20px',
            background: '#ffffff',
            border: '3px solid #7c3aed',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <StatusPill text="h  (struct Hero)" bg="#7c3aed" />
          <div style={{ display: 'flex', gap: '12px' }}>
            <MemoryBox label="h.name" value='"Neo"' accent="#64748b" dim={sc2Phase >= 1} />
            <MemoryBox
              label="h.hp"
              value={hpVal}
              accent="#059669"
              active={sc2Phase >= 1}
              badge={sc2Phase >= 2 ? '120' : '.hp'}
            />
            <MemoryBox label="h.lv" value="5" accent="#64748b" dim={sc2Phase >= 1} />
          </div>
        </div>

        {sc2Phase >= 1 && (
          <TerminalBox lines={[sc2Phase >= 2 ? 'h.hp -> 120' : '100']} minWidth={180} />
        )}
      </SceneStage>
    );
  }

  // Scene 3: struct + dot summary
  return (
    <SceneStage stageKey={`c-struct-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '280px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #0284c7',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
          }}
        >
          <StatusPill text="struct Hero" bg="#0284c7" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.96rem', fontWeight: 900, color: '#0f172a' }}>
            {'{ name, hp, lv }'}
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#475569', textAlign: 'center' }}>
            {isEn ? 'Groups related fields as one type' : '관련 데이터를 하나의 자료형으로 묶음'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '280px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #7c3aed',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            padding: '14px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
            opacity: sc3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <StatusPill text="Dot ( . )" bg="#7c3aed" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.96rem', fontWeight: 900, color: '#7c3aed' }}>
            h.name, h.hp, h.lv
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#475569', textAlign: 'center' }}>
            {isEn ? 'Accesses or modifies each member' : '구조체 안의 멤버를 읽고 수정'}
          </div>
        </div>
      </div>

      {sc3Phase >= 2 && (
        <StatusPill
          text={isEn ? 'struct (Bundle Data)  +  . (Member Access)' : 'struct (데이터 묶음)  +  . (멤버 접근)'}
          bg="#0f172a"
          color="#fef08a"
          pulse
        />
      )}
    </SceneStage>
  );
}

/* ============================================================================
 * 7. Lv.45 — CMallocFreeConceptScene (malloc Heap Allocation & free)
 * ========================================================================== */

const HEAP_TILES = ['H', 'E', 'A', 'P'];

export function CMallocFreeConceptScene({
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
          badge: 'malloc()',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'malloc creates a new block on the Heap and links pointer p to it!'
            : 'malloc이 힙 영역에 새 메모리 블록을 만들고 포인터 p로 연결해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#ECFDF5',
        mascot: {
          mood: 'happy',
          badge: 'free + NULL',
          badgeBg: '#059669',
          speech: isEn
            ? 'When done, call free(p) to return the Heap block and set p = NULL!'
            : '사용이 끝나면 free(p)로 메모리를 반납하고 p = NULL로 깔끔히 정리해요!',
        },
        transition: 'iris',
        irisColor: '#10B981',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'Lifecycle',
          badgeBg: '#059669',
          speech: isEn
            ? 'Always follow the 3-step lifecycle: malloc (allocate) -> use -> free (return)!'
            : '동적 메모리 3단계 수명 주기: malloc(할당) → 사용 → free(반납)!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, HEAP_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(480);
    else if (p === 1) sfx.pop(620);
    else sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([587, 784]);
  });

  const sc3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2000 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    else if (p === 1) sfx.pop(620);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={HEAP_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`c-heap-1-${sceneCycleKey}`} gap={14}>
        <CCodeBox
          lines={['int *p = (int *)malloc(sizeof(int));', '*p = 42;']}
          highlightLine={sc1Phase < 2 ? 0 : 1}
          minWidth={380}
          fontSize="0.88rem"
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <StatusPill text="STACK" bg="#475569" />
            <MemoryBox
              label="int *p"
              value={sc1Phase >= 1 ? '0x500' : '?'}
              accent="#7c3aed"
              active={sc1Phase === 1}
            />
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              opacity: sc1Phase >= 1 ? 1 : 0.2,
              transition: 'opacity 0.25s ease',
            }}
          >
            <StatusPill text="NEW BLOCK" bg="#0284c7" pulse={sc1Phase === 1} />
            <span style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0284c7' }}>───▶</span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              opacity: sc1Phase >= 1 ? 1 : 0.2,
              transition: 'opacity 0.25s ease',
            }}
          >
            <StatusPill text="HEAP" bg="#059669" />
            <MemoryBox
              label="0x500 (4B)"
              value={sc1Phase >= 2 ? '42' : '...'}
              accent="#059669"
              active={sc1Phase === 2}
              badge={sc1Phase >= 2 ? '*p = 42' : 'ALLOC'}
            />
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const freed = sc2Phase >= 1;
    const nulled = sc2Phase >= 2;
    return (
      <SceneStage stageKey={`c-heap-2-${sceneCycleKey}`} gap={14}>
        <CCodeBox
          lines={['free(p);', 'p = NULL;']}
          highlightLine={sc2Phase === 0 ? -1 : sc2Phase === 1 ? 0 : 1}
          minWidth={240}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <StatusPill text="STACK" bg="#475569" />
            <MemoryBox
              label="int *p"
              value={nulled ? 'NULL' : '0x500'}
              accent={nulled ? '#059669' : '#7c3aed'}
              active={nulled}
              badge={nulled ? 'CLEAN' : undefined}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <StatusPill
              text={nulled ? 'SAFE' : freed ? 'FREED' : 'LINKED'}
              bg={freed ? '#059669' : '#0284c7'}
              pulse={freed}
            />
            <span style={{ fontSize: '1.25rem', fontWeight: 900, color: freed ? '#94a3b8' : '#0284c7' }}>
              {freed ? '- - x - -' : '───▶'}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <StatusPill text="HEAP" bg={freed ? '#64748b' : '#059669'} />
            <MemoryBox
              label="0x500 (4B)"
              value={freed ? 'FREE' : '42'}
              accent={freed ? '#94a3b8' : '#059669'}
              dim={freed}
              badge={freed ? 'OS' : undefined}
            />
          </div>
        </div>
      </SceneStage>
    );
  }

  // Scene 3: 3-step lifecycle card
  const steps = [
    { num: '1', title: 'malloc()', desc: isEn ? 'Allocate on Heap' : '힙 메모리 할당', accent: '#0284c7' },
    { num: '2', title: '*p = 42', desc: isEn ? 'Read & Write' : '포인터로 사용', accent: '#7c3aed' },
    { num: '3', title: 'free(p)', desc: isEn ? 'Return & p = NULL' : '반납 후 NULL 정리', accent: '#059669' },
  ];

  return (
    <SceneStage stageKey={`c-heap-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {steps.map((st, idx) => (
          <React.Fragment key={st.num}>
            <div
              className="cm-card-rise"
              style={{
                width: '182px',
                borderRadius: '16px',
                background: '#ffffff',
                border: `3px solid ${st.accent}`,
                boxShadow: '0 8px 18px rgba(15,23,42,0.14)',
                padding: '12px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '7px',
                opacity: sc3Phase >= idx ? 1 : 0.35,
                transition: 'opacity 0.25s ease',
              }}
            >
              <StatusPill text={`${st.num}. ${st.title}`} bg={st.accent} />
              <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#334155', textAlign: 'center' }}>
                {st.desc}
              </div>
            </div>
            {idx < 2 && (
              <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#475569' }}>→</span>
            )}
          </React.Fragment>
        ))}
      </div>

      {sc3Phase >= 2 && (
        <StatusPill
          text={isEn ? 'malloc (Allocate) -> Use -> free (Return)' : 'malloc(할당) → 사용 → free(반납)'}
          bg="#0f172a"
          color="#fef08a"
          pulse
        />
      )}
    </SceneStage>
  );
}
