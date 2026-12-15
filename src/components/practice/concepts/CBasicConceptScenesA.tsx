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
 * Shared C Syntax Colorizer & Compact C Code Card
 * ============================================================================ */

const C_KEYWORDS = new Set([
  'int',
  'void',
  'char',
  'float',
  'double',
  'return',
  'if',
  'else',
  'switch',
  'case',
  'break',
  'default',
  'for',
  'while',
  'const',
  'printf',
  'scanf',
]);

function renderCLine(code: string, dark = false): React.ReactNode {
  const tokenRe =
    /(#include|<[a-zA-Z0-9_.]+\.h>|\/\/.*$|"[^"]*"|'[^']*'|\b0x[0-9A-Fa-f]+\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|==|!=|<=|>=|&&|\|\||\+\+|--|[=+\-*/<>!&|%:;,\[\](){}])/g;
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

    if (tok === '#include') {
      color = dark ? '#c084fc' : '#7c3aed';
      fontWeight = 800;
    } else if (tok.startsWith('<') && tok.endsWith('.h>')) {
      color = dark ? '#fbbf24' : '#d97706';
      fontWeight = 800;
    } else if (tok.startsWith('//')) {
      color = dark ? '#94a3b8' : '#64748b';
    } else if (tok.startsWith('"') || tok.startsWith("'")) {
      color = dark ? '#fbbf24' : '#d97706';
    } else if (/^(?:0x[0-9A-Fa-f]+|\d)/.test(tok)) {
      color = dark ? '#34d399' : '#059669';
    } else if (C_KEYWORDS.has(tok)) {
      color = dark ? '#60a5fa' : '#2563eb';
      fontWeight = 800;
    } else if (/^(==|!=|<=|>=|&&|\|\||\+\+|--|[=+\-*/<>!&|%]+)$/.test(tok)) {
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

function CCodeCard({
  lines,
  dark = false,
  highlightLine = -1,
  errorLine = -1,
  minWidth = 280,
  fontSize = '0.94rem',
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
        lineHeight: 1.48,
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
              minHeight: '1.42em',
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
 * 1. CHelloConceptScene (Lv.1: #include <stdio.h>, main(void), printf())
 * ============================================================================ */

const HELLO_TILES = ['H', 'E', 'L', 'L', 'O'];

export function CHelloConceptScene({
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
          badge: 'MAIN',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Load stdio.h tools first, then execution starts at main()!'
            : 'stdio.h 도구함을 먼저 불러오고, 실행은 main()에서 시작해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#10B981',
        mascot: {
          mood: 'happy',
          badge: 'RUN',
          badgeBg: '#047857',
          speech: isEn
            ? 'printf() prints to the screen, and return 0 ends cleanly!'
            : 'printf()로 화면에 출력하고, return 0;으로 깔끔하게 끝내요!',
        },
        transition: 'iris',
        irisColor: '#10B981',
      },
      {
        bgColor: '#6366F1',
        mascot: {
          mood: 'happy',
          badge: '3-STEP',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Header -> main() -> printf() & return 0: the C skeleton!'
            : '헤더 -> main() -> 출력·종료! C 프로그램의 3단 기본 골격이에요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, HELLO_TILES.length, metas);

  const s1Phase = sceneIndex === 1 ? (sceneLocalMs < 1500 ? 0 : sceneLocalMs < 3100 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.ding([523, 659]);
  });

  const s2Phase = sceneIndex === 2 ? (sceneLocalMs < 1600 ? 0 : sceneLocalMs < 3200 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    if (p === 1) sfx.pop(700);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={HELLO_TILES} cycleKey={sceneCycleKey} />;
  }

  const programLines = [
    '#include <stdio.h>',
    'int main(void) {',
    '    printf("Hello, C!\\n");',
    '    return 0;',
    '}',
  ];

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`c-hello-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <CCodeCard
            label="main.c"
            lines={programLines}
            highlightLine={s1Phase === 0 ? 0 : 1}
            minWidth={300}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
            <MemoryBox
              label="stdio.h"
              value="printf / scanf"
              accent="#7c3aed"
              active={s1Phase === 0}
              badge={isEn ? 'TOOLS' : '도구함'}
            />
            {s1Phase >= 1 && (
              <>
                <span style={{ fontWeight: 900, fontSize: '1.15rem', color: '#ffffff' }}>↓</span>
                <StatusPill
                  text={isEn ? 'START: main()' : '시작점: main()'}
                  bg="#0f172a"
                  color="#fef08a"
                  pulse={s1Phase >= 1}
                />
              </>
            )}
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`c-hello-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <CCodeCard
            label="main.c"
            lines={programLines}
            highlightLine={s2Phase === 0 ? 2 : 3}
            minWidth={300}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
            <TerminalBox
              title="TERMINAL"
              lines={s2Phase >= 0 ? ['Hello, C!'] : []}
              minWidth={200}
            />
            {s2Phase >= 1 && (
              <StatusPill
                text={isEn ? 'return 0 -> EXIT OK' : 'return 0 -> 정상 종료'}
                bg="#0f172a"
                color="#4ade80"
                pulse={s2Phase >= 2}
              />
            )}
          </div>
        </div>
      </SceneStage>
    );
  }

  const cards = [
    {
      step: '1',
      title: isEn ? 'Header' : '헤더 도구함',
      code: '#include <stdio.h>',
      desc: isEn ? 'Brings in printf & scanf' : '입출력 도구를 불러옴',
      color: '#7c3aed',
    },
    {
      step: '2',
      title: isEn ? 'Entry Point' : '실행 시작점',
      code: 'int main(void) { }',
      desc: isEn ? 'Program always starts here' : '코드가 처음 시작하는 곳',
      color: '#2563eb',
    },
    {
      step: '3',
      title: isEn ? 'Output & Exit' : '출력과 종료',
      code: 'printf("..."); return 0;',
      desc: isEn ? 'Print text & end with 0' : '화면 출력 후 0으로 종료',
      color: '#059669',
    },
  ];

  return (
    <SceneStage stageKey={`c-hello-s3-${sceneCycleKey}`} gap={12}>
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '660px' }}>
        {cards.map((c) => (
          <div
            key={c.step}
            className="cm-card-rise"
            style={{
              flex: 1,
              borderRadius: '16px',
              background: '#ffffff',
              border: `3px solid ${c.color}`,
              boxShadow: '0 10px 22px rgba(15,23,42,0.18)',
              padding: '14px 13px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.88rem', fontWeight: 900, color: c.color }}>{c.title}</span>
              <span
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '999px',
                  background: c.color,
                  color: '#ffffff',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {c.step}
              </span>
            </div>
            <div
              style={{
                borderRadius: '10px',
                background: '#0f172a',
                padding: '8px 9px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                fontWeight: 800,
                color: '#fef08a',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {c.code}
            </div>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#475569', lineHeight: 1.35 }}>
              {c.desc}
            </div>
          </div>
        ))}
      </div>
      <StatusPill
        text={isEn ? 'Every statement ends with ;' : 'C 문장의 끝에는 꼭 세미콜론(;)을 붙여요!'}
        bg="#0f172a"
        color="#fef08a"
        pulse={s3Phase >= 1}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 2. CScanfConceptScene (Lv.9: scanf() and &x address operator)
 * ============================================================================ */

const SCANF_TILES = ['S', 'C', 'A', 'N', 'F'];

export function CScanfConceptScene({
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
        bgColor: '#0EA5E9',
        mascot: {
          mood: 'happy',
          badge: 'INPUT',
          badgeBg: '#0369a1',
          speech: isEn
            ? 'Keyboard "42" goes through %d and lands at &x address 0x104!'
            : '키보드 입력 "42"가 %d를 지나 &x 주소(0x104) 칸에 직접 저장돼요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#F59E0B',
        mascot: {
          mood: 'neutral',
          badge: '&x',
          badgeBg: '#b45309',
          speech: isEn
            ? 'x is the value inside, while &x is the exact box address!'
            : 'x는 상자 속 값이고, &x는 상자가 놓인 메모리 주소예요!',
        },
        transition: 'iris',
        irisColor: '#F59E0B',
      },
      {
        bgColor: '#7C3AED',
        mascot: {
          mood: 'happy',
          badge: 'RULE',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Pass &x to scanf so it knows where to store the input!'
            : 'scanf에는 저장할 위치(&x), printf에는 꺼낼 값(x)을 넘겨요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, SCANF_TILES.length, metas);

  const s1Phase = sceneIndex === 1 ? (sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.ding([523, 659]);
  });

  const s2Phase = sceneIndex === 2 ? (sceneLocalMs < 1500 ? 0 : sceneLocalMs < 3100 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    if (p === 1) sfx.pop(680);
    if (p === 2) sfx.ding([523, 659]);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={SCANF_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`c-scanf-s1-${sceneCycleKey}`} gap={14}>
        <CCodeCard
          label="scanf.c"
          lines={['int x = 0;', 'scanf("%d", &x);']}
          highlightLine={s1Phase === 0 ? 0 : 1}
          minWidth={280}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <MemoryBox
            label="KEYBOARD"
            value='"42"'
            accent="#0f172a"
            active={s1Phase === 0}
          />
          <span style={{ fontWeight: 900, fontSize: '1.25rem', color: '#ffffff' }}>→</span>
          <StatusPill
            text={s1Phase >= 1 ? '%d -> 42' : '%d'}
            bg={s1Phase >= 1 ? '#10b981' : '#334155'}
            pulse={s1Phase === 1}
          />
          <span style={{ fontWeight: 900, fontSize: '1.25rem', color: '#ffffff' }}>→</span>
          <MemoryBox
            label="x  (0x104)"
            value={s1Phase >= 2 ? '42' : '0'}
            accent="#2563eb"
            active={s1Phase >= 2}
            badge="&x"
          />
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`c-scanf-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <MemoryBox
            label="x (VALUE)"
            value="42"
            accent="#64748b"
            active={s2Phase === 0}
            dim={s2Phase === 1}
          />
          <StatusPill
            text="vs"
            bg="#0f172a"
            color="#fef08a"
          />
          <MemoryBox
            label="&x (ADDR)"
            value="0x104"
            accent="#d97706"
            active={s2Phase >= 1}
            badge={isEn ? 'MAP' : '주소'}
          />
          {s2Phase >= 1 && (
            <>
              <span style={{ fontWeight: 900, fontSize: '1.25rem', color: '#ffffff' }}>→</span>
              <MemoryBox
                label="MEM 0x104"
                value="42"
                accent="#059669"
                active={s2Phase >= 2}
                badge="SAVED"
              />
            </>
          )}
        </div>
        {s2Phase >= 2 && (
          <TerminalBox title='printf("%d", x)' lines={['42']} minWidth={220} />
        )}
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`c-scanf-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px', width: '100%', maxWidth: '620px' }}>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #d97706',
            boxShadow: '0 10px 24px rgba(15,23,42,0.18)',
            padding: '16px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.15rem', fontWeight: 900, color: '#d97706' }}>
              scanf()
            </span>
            <StatusPill text={isEn ? 'Use &x' : '&x 필수'} bg="#d97706" />
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', color: '#0f172a', fontWeight: 800 }}>
            scanf(&quot;%d&quot;, &amp;x);
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#475569' }}>
            {isEn ? 'Needs address (&x) to write into memory' : '메모리 칸에 직접 써야 하므로 주소(&x) 전달'}
          </div>
        </div>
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
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.15rem', fontWeight: 900, color: '#2563eb' }}>
              printf()
            </span>
            <StatusPill text={isEn ? 'Use x' : 'x 그대로'} bg="#2563eb" />
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', color: '#0f172a', fontWeight: 800 }}>
            printf(&quot;%d&quot;, x);
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#475569' }}>
            {isEn ? 'Only reads the value stored inside x' : '상자 안의 값만 읽으므로 x를 그대로 전달'}
          </div>
        </div>
      </div>
      <StatusPill
        text="&x = address of x (0x104)"
        bg="#0f172a"
        color="#fef08a"
        pulse={s3Phase >= 1}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 3. CIfElseConceptScene (Lv.12: if () {} / else {})
 * ============================================================================ */

const BRANCH_TILES = ['B', 'R', 'A', 'N', 'C', 'H'];

export function CIfElseConceptScene({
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
        bgColor: '#10B981',
        mascot: {
          mood: 'happy',
          badge: 'TRUE (1)',
          badgeBg: '#047857',
          speech: isEn
            ? 'Condition is 1 (true) -> runs the if { } branch and skips else!'
            : '조건이 참(1)이면 if { } 길로 가고 else는 건너뛰어요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#F59E0B',
        mascot: {
          mood: 'happy',
          badge: 'FALSE (0)',
          badgeBg: '#b45309',
          speech: isEn
            ? 'Condition is 0 (false) -> skips if and runs the else { } branch!'
            : '조건이 거짓(0)이면 else { } 갈래가 실행돼요!',
        },
        transition: 'iris',
        irisColor: '#F59E0B',
      },
      {
        bgColor: '#4F46E5',
        mascot: {
          mood: 'happy',
          badge: 'IF-ELSE',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Exactly one of the two branches runs every time!'
            : 'if와 else 중 조건에 따라 딱 한 갈래만 실행돼요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, BRANCH_TILES.length, metas);

  const s1Phase = sceneIndex === 1 ? (sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    if (p === 1) sfx.pop(660);
    if (p === 2) sfx.ding([523, 659]);
  });

  const s2Phase = sceneIndex === 2 ? (sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.ding([523, 659]);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={BRANCH_TILES} cycleKey={sceneCycleKey} />;
  }

  const branchLines = [
    'if (score >= 60) {',
    '    printf("PASS");',
    '} else {',
    '    printf("RETRY");',
    '}',
  ];

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`c-if-s1-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <CCodeCard
            label="score = 85"
            lines={branchLines}
            highlightLine={s1Phase === 0 ? 0 : 1}
            minWidth={265}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
            <StatusPill
              text="85 >= 60  ->  1 (TRUE)"
              bg="#047857"
              pulse={s1Phase === 0}
            />
            <div style={{ display: 'flex', gap: '10px' }}>
              <MemoryBox
                label="if { }"
                value="PASS"
                accent="#059669"
                active={s1Phase >= 1}
                badge="GO"
              />
              <MemoryBox
                label="else { }"
                value="RETRY"
                accent="#64748b"
                dim
              />
            </div>
            {s1Phase >= 2 && <TerminalBox title="OUTPUT" lines={['PASS']} minWidth={210} />}
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`c-if-s2-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <CCodeCard
            label="score = 40"
            lines={branchLines}
            highlightLine={s2Phase === 0 ? 0 : 3}
            minWidth={265}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
            <StatusPill
              text="40 >= 60  ->  0 (FALSE)"
              bg="#b45309"
              pulse={s2Phase === 0}
            />
            <div style={{ display: 'flex', gap: '10px' }}>
              <MemoryBox
                label="if { }"
                value="PASS"
                accent="#64748b"
                dim
              />
              <MemoryBox
                label="else { }"
                value="RETRY"
                accent="#d97706"
                active={s2Phase >= 1}
                badge="GO"
              />
            </div>
            {s2Phase >= 2 && <TerminalBox title="OUTPUT" lines={['RETRY']} minWidth={210} />}
          </div>
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`c-if-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          width: '100%',
          maxWidth: '610px',
          borderRadius: '18px',
          background: '#ffffff',
          border: '3px solid #2563eb',
          boxShadow: '0 10px 24px rgba(15,23,42,0.2)',
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div
          style={{
            borderRadius: '12px',
            background: '#0f172a',
            padding: '10px 14px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.96rem',
            fontWeight: 800,
            color: '#e2e8f0',
            textAlign: 'center',
          }}
        >
          {renderCLine('if (cond) { /* TRUE (1) */ } else { /* FALSE (0) */ }', true)}
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div
            style={{
              flex: 1,
              borderRadius: '12px',
              background: '#ecfdf5',
              border: '2px solid #10b981',
              padding: '10px 12px',
            }}
          >
            <div style={{ fontWeight: 900, color: '#047857', fontSize: '0.9rem', marginBottom: '4px' }}>
              {isEn ? 'TRUE (non-zero / 1)' : '참 (1 / 0이 아닌 값)'}
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155' }}>
              {isEn ? 'Runs if { } block only' : 'if { } 블록만 실행'}
            </div>
          </div>
          <div
            style={{
              flex: 1,
              borderRadius: '12px',
              background: '#fffbeb',
              border: '2px solid #f59e0b',
              padding: '10px 12px',
            }}
          >
            <div style={{ fontWeight: 900, color: '#b45309', fontSize: '0.9rem', marginBottom: '4px' }}>
              {isEn ? 'FALSE (0)' : '거짓 (0)'}
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155' }}>
              {isEn ? 'Runs else { } block only' : 'else { } 블록만 실행'}
            </div>
          </div>
        </div>
      </div>
      <StatusPill
        text={isEn ? 'Parentheses ( ) for condition, braces { } for block' : '조건은 소괄호 ( ), 실행 묶음은 중괄호 { }'}
        bg="#0f172a"
        color="#fef08a"
        pulse={s3Phase >= 1}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 4. CSwitchConceptScene (Lv.15: switch / case / break)
 * ============================================================================ */

const SWITCH_TILES = ['S', 'W', 'I', 'T', 'C', 'H'];

export function CSwitchConceptScene({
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
          badge: 'JUMP',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'switch jumps straight to the matching case, then break exits!'
            : 'switch는 값이 같은 case로 바로 점프하고, break로 빠져나가요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#F59E0B',
        mascot: {
          mood: 'neutral',
          badge: 'BREAK',
          badgeBg: '#b45309',
          speech: isEn
            ? 'Without break, execution falls through into the next case!'
            : 'break가 없으면 아래 case까지 그대로 흘러내려 실행돼요!',
        },
        transition: 'iris',
        irisColor: '#F59E0B',
      },
      {
        bgColor: '#7C3AED',
        mascot: {
          mood: 'happy',
          badge: '4-KEY',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Remember the 4 parts: switch, case, break, default!'
            : 'switch · case · break · default 4가지 짝꿍을 기억해요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, SWITCH_TILES.length, metas);

  const s1Phase = sceneIndex === 1 ? (sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    if (p === 1) sfx.pop(660);
    if (p === 2) sfx.ding([523, 659]);
  });

  const s2Phase = sceneIndex === 2 ? (sceneLocalMs < 1500 ? 0 : sceneLocalMs < 3000 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    if (p === 1) sfx.boing();
    if (p === 2) sfx.pop(620);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={SWITCH_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const switchLines = [
      'switch (menu) {',
      '  case 1: printf("A"); break;',
      '  case 2: printf("B"); break;',
      '  default: printf("?");',
      '}',
    ];
    return (
      <SceneStage stageKey={`c-switch-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <CCodeCard
            label="menu = 2"
            lines={switchLines}
            highlightLine={s1Phase === 0 ? 0 : 2}
            minWidth={310}
            fontSize="0.88rem"
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
            <MemoryBox
              label="menu"
              value="2"
              accent="#2563eb"
              active={s1Phase === 0}
              badge="MATCH"
            />
            {s1Phase >= 1 && <TerminalBox title="OUTPUT" lines={['B']} minWidth={180} />}
            {s1Phase >= 2 && (
              <StatusPill
                text={isEn ? 'break -> EXIT!' : 'break -> 깔끔 탈출!'}
                bg="#10b981"
                pulse
              />
            )}
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`c-switch-s2-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', gap: '14px', width: '100%', maxWidth: '640px' }}>
          <div
            className="cm-card-rise"
            style={{
              flex: 1,
              borderRadius: '16px',
              background: '#ffffff',
              border: '3px solid #10b981',
              padding: '12px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <StatusPill text={isEn ? 'With break' : 'break 있음'} bg="#10b981" />
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 700, lineHeight: 1.5 }}>
              <div>{renderCLine('case 1: printf("A"); break;')}</div>
              <div style={{ opacity: 0.45 }}>{renderCLine('case 2: printf("B"); break;')}</div>
            </div>
            <TerminalBox title="menu = 1" lines={['A']} minWidth={160} />
          </div>
          <div
            className={s2Phase === 1 ? 'cm-confused-shake' : 'cm-card-rise'}
            style={{
              flex: 1,
              borderRadius: '16px',
              background: '#ffffff',
              border: '3px solid #ef4444',
              padding: '12px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <StatusPill text={isEn ? 'No break (fall-through)' : 'break 누락 (흘러내림)'} bg="#ef4444" />
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 700, lineHeight: 1.5 }}>
              <div style={{ background: 'rgba(239,68,68,0.14)', borderRadius: '6px', padding: '0 4px' }}>
                {renderCLine('case 1: printf("A");')}
              </div>
              <div
                style={{
                  background: s2Phase >= 1 ? 'rgba(239,68,68,0.22)' : 'transparent',
                  borderRadius: '6px',
                  padding: '0 4px',
                }}
              >
                {renderCLine('case 2: printf("B"); break;')}
              </div>
            </div>
            <TerminalBox title="menu = 1" lines={[s2Phase >= 1 ? 'AB' : 'A']} minWidth={160} />
          </div>
        </div>
      </SceneStage>
    );
  }

  const items = [
    { key: 'switch (v)', color: '#2563eb', desc: isEn ? 'Inspects integer/char value v' : '검사할 정수·문자 값 선택' },
    { key: 'case N:', color: '#059669', desc: isEn ? 'Entry label when v == N' : '값이 N과 같으면 점프' },
    { key: 'break;', color: '#d97706', desc: isEn ? 'Stops & exits the switch block' : 'switch 블록을 즉시 탈출' },
    { key: 'default:', color: '#7c3aed', desc: isEn ? 'Fallback when no case matches' : '일치하는 case 없을 때 실행' },
  ];

  return (
    <SceneStage stageKey={`c-switch-s3-${sceneCycleKey}`} gap={12}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          width: '100%',
          maxWidth: '610px',
        }}
      >
        {items.map((it) => (
          <div
            key={it.key}
            className="cm-card-rise"
            style={{
              borderRadius: '15px',
              background: '#ffffff',
              border: `3px solid ${it.color}`,
              boxShadow: '0 8px 18px rgba(15,23,42,0.16)',
              padding: '12px 15px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 900, color: it.color }}>
              {it.key}
            </span>
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#475569' }}>{it.desc}</span>
          </div>
        ))}
      </div>
      <StatusPill
        text={isEn ? 'Pair every case with break!' : '각 case 끝에는 break;를 잊지 마세요!'}
        bg="#0f172a"
        color="#fef08a"
        pulse={s3Phase >= 1}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 5. CForLoopConceptScene (Lv.17: for (int i = 0; i < 3; i++))
 * ============================================================================ */

const FOR_TILES = ['L', 'O', 'O', 'P'];

export function CForLoopConceptScene({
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
        bgColor: '#0EA5E9',
        mascot: {
          mood: 'happy',
          badge: '4-STEP',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'for runs in 4 steps: init -> check -> body -> increment!'
            : 'for문은 초기값 -> 조건검사 -> 본문 -> 증감 4단계로 돌아요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#10B981',
        mascot: {
          mood: 'happy',
          badge: 'TRACE',
          badgeBg: '#047857',
          speech: isEn
            ? 'i repeats 0, 1, 2, then stops when 3 < 3 becomes false!'
            : 'i가 0, 1, 2를 돌고, 3 < 3이 거짓이 되면 반복을 끝내요!',
        },
        transition: 'iris',
        irisColor: '#10B981',
      },
      {
        bgColor: '#6366F1',
        mascot: {
          mood: 'happy',
          badge: '3-ZONE',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Init, condition, and step live neatly in one header line!'
            : '초기화 · 조건 · 증감 3구역을 한 줄에 깔끔하게 적어요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, FOR_TILES.length, metas);

  const s1Phase =
    sceneIndex === 1
      ? sceneLocalMs < 1100
        ? 0
        : sceneLocalMs < 2200
          ? 1
          : sceneLocalMs < 3300
            ? 2
            : 3
      : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    sfx.pop(480 + p * 80);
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
    if (p < 3) sfx.pop(520 + p * 90);
    else sfx.ding([523, 659, 784]);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={FOR_TILES} cycleKey={sceneCycleKey} />;
  }

  const loopLines = [
    'for (int i = 0; i < 3; i++) {',
    '    printf("%d ", i);',
    '}',
  ];

  if (sceneIndex === 1) {
    const steps = [
      { label: '1. int i = 0', color: '#2563eb' },
      { label: '2. i < 3 ?', color: '#059669' },
      { label: '3. printf(i)', color: '#d97706' },
      { label: '4. i++', color: '#7c3aed' },
    ];
    return (
      <SceneStage stageKey={`c-for-s1-${sceneCycleKey}`} gap={14}>
        <CCodeCard
          label="loop.c"
          lines={loopLines}
          highlightLine={s1Phase === 2 ? 1 : 0}
          minWidth={330}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {steps.map((st, idx) => (
            <React.Fragment key={st.label}>
              <StatusPill
                text={st.label}
                bg={s1Phase === idx ? st.color : '#0f172a'}
                color={s1Phase === idx ? '#ffffff' : '#94a3b8'}
                pulse={s1Phase === idx}
              />
              {idx < steps.length - 1 && (
                <span style={{ color: '#ffffff', fontWeight: 900 }}>→</span>
              )}
            </React.Fragment>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <MemoryBox
            label="int i"
            value={s1Phase >= 3 ? '1' : '0'}
            accent="#2563eb"
            active={s1Phase === 0 || s1Phase === 3}
            badge={s1Phase === 3 ? 'i++' : undefined}
          />
          {s1Phase >= 2 && <TerminalBox title="OUTPUT" lines={['0 ']} minWidth={180} />}
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const iVal = s2Phase;
    const done = s2Phase >= 3;
    const out = s2Phase === 0 ? '0 ' : s2Phase === 1 ? '0 1 ' : '0 1 2 ';
    return (
      <SceneStage stageKey={`c-for-s2-${sceneCycleKey}`} gap={14}>
        <CCodeCard
          label="loop.c"
          lines={loopLines}
          highlightLine={done ? 0 : 1}
          minWidth={330}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <MemoryBox
            label="int i"
            value={String(iVal)}
            accent={done ? '#64748b' : '#059669'}
            active={!done}
            badge={done ? 'STOP' : `TURN ${iVal + 1}`}
          />
          <StatusPill
            text={done ? '3 < 3 -> 0 (EXIT)' : `${iVal} < 3 -> 1 (RUN)`}
            bg={done ? '#0f172a' : '#047857'}
            color={done ? '#fef08a' : '#ffffff'}
            pulse
          />
          <TerminalBox title="OUTPUT" lines={[out]} minWidth={180} />
        </div>
      </SceneStage>
    );
  }

  const zones = [
    {
      code: 'int i = 0',
      title: isEn ? '1. Init (Once)' : '1. 초기값 (1회)',
      desc: isEn ? 'Starts counter at 0' : '반복 전 딱 한 번 실행',
      color: '#2563eb',
    },
    {
      code: 'i < 3',
      title: isEn ? '2. Condition' : '2. 조건식',
      desc: isEn ? 'Repeats while true (1)' : '참(1)인 동안 계속 반복',
      color: '#059669',
    },
    {
      code: 'i++',
      title: isEn ? '3. Step' : '3. 증감식',
      desc: isEn ? 'Runs after each body turn' : '본문 실행 후 매번 갱신',
      color: '#d97706',
    },
  ];

  return (
    <SceneStage stageKey={`c-for-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '640px' }}>
        {zones.map((z) => (
          <div
            key={z.code}
            className="cm-card-rise"
            style={{
              flex: 1,
              borderRadius: '16px',
              background: '#ffffff',
              border: `3px solid ${z.color}`,
              boxShadow: '0 10px 22px rgba(15,23,42,0.18)',
              padding: '14px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <span style={{ fontSize: '0.84rem', fontWeight: 900, color: z.color }}>{z.title}</span>
            <div
              style={{
                borderRadius: '10px',
                background: '#0f172a',
                padding: '8px 10px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.96rem',
                fontWeight: 900,
                color: '#fef08a',
                textAlign: 'center',
              }}
            >
              {z.code}
            </div>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#475569' }}>{z.desc}</span>
          </div>
        ))}
      </div>
      <StatusPill
        text="for (init; cond; step) { ... }"
        bg="#0f172a"
        color="#4ade80"
        pulse={s3Phase >= 1}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 6. CArray1DConceptScene (Lv.24: 1D array int arr[4])
 * ============================================================================ */

const ARRAY_TILES = ['A', 'R', 'R', 'A', 'Y'];

export function CArray1DConceptScene({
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
          badge: 'MEMORY',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'int arr[4] reserves 4 side-by-side boxes in memory!'
            : 'int arr[4]는 메모리에 정수 4칸을 나란히 한 번에 잡아요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#10B981',
        mascot: {
          mood: 'happy',
          badge: 'INDEX',
          badgeBg: '#047857',
          speech: isEn
            ? 'Use arr[2] to jump straight to box #2 for reading or writing!'
            : 'arr[2]처럼 인덱스 번호로 원하는 칸에 바로 저장·조회해요!',
        },
        transition: 'iris',
        irisColor: '#10B981',
      },
      {
        bgColor: '#6366F1',
        mascot: {
          mood: 'happy',
          badge: '0..N-1',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Fixed size N, contiguous memory, indices 0 through N-1!'
            : '고정 크기 N, 연속 메모리, 번호는 항상 0부터 N-1까지!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, ARRAY_TILES.length, metas);

  const s1Phase = sceneIndex === 1 ? (sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2600 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p < 2) sfx.pop(500 + p * 120);
    else sfx.ding([523, 659]);
  });

  const s2Phase = sceneIndex === 2 ? (sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    if (p === 1) sfx.pop(680);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={ARRAY_TILES} cycleKey={sceneCycleKey} />;
  }

  const addrs = ['0x200', '0x204', '0x208', '0x20C'];

  if (sceneIndex === 1) {
    const vals = [10, 20, 30, 40];
    return (
      <SceneStage stageKey={`c-arr1d-s1-${sceneCycleKey}`} gap={14}>
        <CCodeCard
          label="array.c"
          lines={['int arr[4] = {10, 20, 30, 40};']}
          highlightLine={0}
          minWidth={350}
        />
        <div
          className="cm-card-rise"
          style={{
            display: 'flex',
            borderRadius: '16px',
            overflow: 'hidden',
            border: '3px solid #0f172a',
            boxShadow: '0 10px 24px rgba(15,23,42,0.2)',
            background: '#ffffff',
          }}
        >
          {vals.map((v, i) => (
            <div
              key={i}
              style={{
                width: '108px',
                borderRight: i < 3 ? '2px solid #cbd5e1' : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  width: '100%',
                  background: '#2563eb',
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                  textAlign: 'center',
                  padding: '4px 0',
                }}
              >
                arr[{i}]
              </div>
              <div
                style={{
                  padding: '12px 0',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  color: '#0f172a',
                  opacity: s1Phase >= 1 ? 1 : 0.2,
                  transition: 'opacity 0.25s ease',
                }}
              >
                {v}
              </div>
              <div
                style={{
                  width: '100%',
                  background: '#f1f5f9',
                  color: '#64748b',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  textAlign: 'center',
                  padding: '3px 0',
                }}
              >
                {addrs[i]}
              </div>
            </div>
          ))}
        </div>
        {s1Phase >= 2 && (
          <StatusPill
            text={isEn ? '4 contiguous int slots (+4 bytes each)' : '연속된 int 4칸 (주소 +4바이트씩 증가)'}
            bg="#0f172a"
            color="#fef08a"
          />
        )}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const vals = [10, 20, s2Phase >= 1 ? 99 : 30, 40];
    return (
      <SceneStage stageKey={`c-arr1d-s2-${sceneCycleKey}`} gap={14}>
        <CCodeCard
          label="array.c"
          lines={['arr[2] = 99;', 'printf("%d", arr[2]);']}
          highlightLine={s2Phase < 2 ? 0 : 1}
          minWidth={290}
        />
        <div style={{ display: 'flex', gap: '8px' }}>
          {vals.map((v, i) => (
            <MemoryBox
              key={i}
              label={`arr[${i}]`}
              value={String(v)}
              accent={i === 2 ? '#059669' : '#64748b'}
              active={i === 2 && s2Phase >= 1}
              dim={i !== 2}
              badge={i === 2 && s2Phase >= 1 ? 'WRITE' : undefined}
            />
          ))}
        </div>
        {s2Phase >= 2 && <TerminalBox title="OUTPUT" lines={['99']} minWidth={190} />}
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`c-arr1d-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          width: '100%',
          maxWidth: '610px',
          borderRadius: '18px',
          background: '#ffffff',
          border: '3px solid #2563eb',
          boxShadow: '0 10px 24px rgba(15,23,42,0.2)',
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 900, color: '#2563eb' }}>
            int arr[N];
          </span>
          <StatusPill text={isEn ? 'Fixed Size N' : '고정 크기 N'} bg="#2563eb" />
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{ flex: 1, borderRadius: '12px', background: '#eff6ff', padding: '10px 12px', border: '2px solid #93c5fd' }}>
            <div style={{ fontWeight: 900, color: '#1d4ed8', fontSize: '0.88rem' }}>
              {isEn ? 'Starts at index 0' : '인덱스는 0부터 시작'}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 800, color: '#334155', marginTop: '4px' }}>
              arr[0] ... arr[N - 1]
            </div>
          </div>
          <div style={{ flex: 1, borderRadius: '12px', background: '#ecfdf5', padding: '10px 12px', border: '2px solid #6ee7b7' }}>
            <div style={{ fontWeight: 900, color: '#047857', fontSize: '0.88rem' }}>
              {isEn ? 'Same type, side by side' : '같은 자료형 연속 배치'}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 800, color: '#334155', marginTop: '4px' }}>
              int arr[4] = &#123;10, 20, 30, 40&#125;;
            </div>
          </div>
        </div>
      </div>
      <StatusPill
        text={isEn ? 'Last valid index of arr[4] is arr[3]!' : 'arr[4]의 마지막 칸은 arr[3]이에요!'}
        bg="#0f172a"
        color="#fef08a"
        pulse={s3Phase >= 1}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 7. CArray2DConceptScene (Lv.26: 2D array int m[2][3])
 * ============================================================================ */

const GRID_TILES = ['G', 'R', 'I', 'D'];

export function CArray2DConceptScene({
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
        bgColor: '#0EA5E9',
        mascot: {
          mood: 'happy',
          badge: 'm[r][c]',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'int m[2][3] makes a 2-row by 3-column grid indexed by m[r][c]!'
            : 'int m[2][3]은 2행 3열 격자를 만들고 m[행][열]로 찾아요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#10B981',
        mascot: {
          mood: 'happy',
          badge: 'ROW-MAJOR',
          badgeBg: '#047857',
          speech: isEn
            ? 'In memory, Row 0 sits first, followed directly by Row 1!'
            : '실제 메모리에는 0행이 먼저, 그 바로 뒤에 1행이 연속으로 놓여요!',
        },
        transition: 'iris',
        irisColor: '#10B981',
      },
      {
        bgColor: '#7C3AED',
        mascot: {
          mood: 'happy',
          badge: 'GRID',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'First bracket is row, second bracket is column: m[row][col]!'
            : '앞 대괄호는 행(row), 뒤 대괄호는 열(col): m[행][열]!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, GRID_TILES.length, metas);

  const s1Phase = sceneIndex === 1 ? (sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2600 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p < 2) sfx.pop(520 + p * 110);
    else sfx.ding([523, 659]);
  });

  const s2Phase =
    sceneIndex === 2 ? Math.min(5, Math.floor(sceneLocalMs / 750)) : -1;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p < 5) sfx.pop(480 + p * 60);
    else sfx.ding([523, 659, 784]);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={GRID_TILES} cycleKey={sceneCycleKey} />;
  }

  const grid = [
    [1, 2, 3],
    [4, 5, 6],
  ];

  if (sceneIndex === 1) {
    const targets: [number, number][] = [
      [0, 0],
      [0, 2],
      [1, 1],
    ];
    const [tr, tc] = targets[Math.max(0, s1Phase)];
    return (
      <SceneStage stageKey={`c-arr2d-s1-${sceneCycleKey}`} gap={14}>
        <CCodeCard
          label="grid.c"
          lines={['int m[2][3] = { {1, 2, 3}, {4, 5, 6} };']}
          highlightLine={0}
          minWidth={390}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div
            className="cm-card-rise"
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              padding: '12px 16px',
              border: '3px solid #0f172a',
              boxShadow: '0 10px 22px rgba(15,23,42,0.18)',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '42px repeat(3, 62px)', gap: '6px', alignItems: 'center' }}>
              <div />
              {[0, 1, 2].map((c) => (
                <div
                  key={c}
                  style={{
                    textAlign: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.76rem',
                    fontWeight: 900,
                    color: '#2563eb',
                  }}
                >
                  c={c}
                </div>
              ))}
              {grid.map((row, r) => (
                <React.Fragment key={r}>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      fontWeight: 900,
                      color: '#059669',
                    }}
                  >
                    r={r}
                  </div>
                  {row.map((val, c) => {
                    const active = r === tr && c === tc;
                    return (
                      <div
                        key={c}
                        className={active ? 'cm-zoom-ring' : undefined}
                        style={{
                          height: '46px',
                          borderRadius: '10px',
                          background: active ? '#F4C427' : r === 0 ? '#eff6ff' : '#ecfdf5',
                          border: active ? '3px solid #0f172a' : '2px solid #cbd5e1',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '1.15rem',
                          fontWeight: 900,
                          color: '#0f172a',
                        }}
                      >
                        {val}
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
          <StatusPill
            text={`m[${tr}][${tc}] == ${grid[tr][tc]}`}
            bg="#0f172a"
            color="#fef08a"
            pulse
          />
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const flat = [
      { r: 0, c: 0, v: 1 },
      { r: 0, c: 1, v: 2 },
      { r: 0, c: 2, v: 3 },
      { r: 1, c: 0, v: 4 },
      { r: 1, c: 1, v: 5 },
      { r: 1, c: 2, v: 6 },
    ];
    const cur = flat[Math.max(0, s2Phase)];
    return (
      <SceneStage stageKey={`c-arr2d-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <StatusPill text={`r = ${cur.r}`} bg="#2563eb" />
          <StatusPill text={`c = ${cur.c}`} bg="#059669" />
          <StatusPill text={`m[${cur.r}][${cur.c}] = ${cur.v}`} bg="#0f172a" color="#fef08a" pulse />
        </div>
        <div
          className="cm-card-rise"
          style={{
            display: 'flex',
            borderRadius: '14px',
            overflow: 'hidden',
            border: '3px solid #0f172a',
            background: '#ffffff',
            boxShadow: '0 10px 22px rgba(15,23,42,0.2)',
          }}
        >
          {flat.map((cell, idx) => {
            const active = idx === s2Phase;
            const rowColor = cell.r === 0 ? '#2563eb' : '#059669';
            return (
              <div
                key={idx}
                style={{
                  width: '86px',
                  borderRight: idx < 5 ? '2px solid #cbd5e1' : 'none',
                  background: active ? '#fef08a' : '#ffffff',
                  transition: 'background 0.2s ease',
                }}
              >
                <div
                  style={{
                    background: rowColor,
                    color: '#ffffff',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 900,
                    textAlign: 'center',
                    padding: '4px 0',
                  }}
                >
                  m[{cell.r}][{cell.c}]
                </div>
                <div
                  style={{
                    padding: '12px 0',
                    textAlign: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.2rem',
                    fontWeight: 900,
                    color: '#0f172a',
                  }}
                >
                  {cell.v}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <StatusPill text={isEn ? 'Blue: Row 0' : '파랑: 0행 (m[0][*])'} bg="#2563eb" />
          <StatusPill text={isEn ? 'Green: Row 1' : '초록: 1행 (m[1][*])'} bg="#059669" />
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`c-arr2d-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          width: '100%',
          maxWidth: '610px',
          borderRadius: '18px',
          background: '#ffffff',
          border: '3px solid #7c3aed',
          boxShadow: '0 10px 24px rgba(15,23,42,0.2)',
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div
          style={{
            borderRadius: '12px',
            background: '#0f172a',
            padding: '10px 14px',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.1rem',
            fontWeight: 900,
            color: '#fef08a',
            textAlign: 'center',
          }}
        >
          int m[ROWS][COLS]; &nbsp;→&nbsp; m[r][c]
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ flex: 1, borderRadius: '12px', background: '#eff6ff', border: '2px solid #93c5fd', padding: '10px 12px' }}>
            <div style={{ fontWeight: 900, color: '#1d4ed8', fontSize: '0.88rem' }}>
              {isEn ? '[r] = Row (Outer for)' : '[r] = 행 (바깥 for문)'}
            </div>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#475569', marginTop: '4px' }}>
              {isEn ? 'Top to bottom: 0 .. ROWS-1' : '위에서 아래로 0 ~ 행-1'}
            </div>
          </div>
          <div style={{ flex: 1, borderRadius: '12px', background: '#ecfdf5', border: '2px solid #6ee7b7', padding: '10px 12px' }}>
            <div style={{ fontWeight: 900, color: '#047857', fontSize: '0.88rem' }}>
              {isEn ? '[c] = Column (Inner for)' : '[c] = 열 (안쪽 for문)'}
            </div>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#475569', marginTop: '4px' }}>
              {isEn ? 'Left to right: 0 .. COLS-1' : '왼쪽에서 오른쪽으로 0 ~ 열-1'}
            </div>
          </div>
        </div>
      </div>
      <StatusPill
        text={isEn ? 'int m[2][3] holds 2 x 3 = 6 ints!' : 'int m[2][3]은 총 2 × 3 = 6칸을 저장해요!'}
        bg="#0f172a"
        color="#4ade80"
        pulse={s3Phase >= 1}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 8. CStringNullConceptScene (Lv.27: char array & null terminator '\0')
 * ============================================================================ */

const CHAR_TILES = ['C', 'H', 'A', 'R'];

export function CStringNullConceptScene({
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
          mood: 'happy',
          badge: '\\0',
          badgeBg: '#b45309',
          speech: isEn
            ? '"CAT" needs 4 slots: \'C\', \'A\', \'T\', and end-marker \'\\0\'!'
            : '"CAT"은 4칸에 저장돼요: \'C\', \'A\', \'T\', 그리고 끝표시 \'\\0\'!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#10B981',
        mascot: {
          mood: 'happy',
          badge: '%s',
          badgeBg: '#047857',
          speech: isEn
            ? 'printf("%s", s) prints char by char and stops at \'\\0\'!'
            : '%s 출력 커서가 한 글자씩 읽다가 \'\\0\'을 만나면 딱 멈춰요!',
        },
        transition: 'iris',
        irisColor: '#10B981',
      },
      {
        bgColor: '#4F46E5',
        mascot: {
          mood: 'happy',
          badge: 'STR+1',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'C String = char[] + null \'\\0\'! Always reserve length + 1!'
            : 'C 문자열 = char 배열 + 끝표시 \'\\0\'! 항상 글자수 + 1칸!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, CHAR_TILES.length, metas);

  const s1Phase = sceneIndex === 1 ? (sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2600 ? 1 : 2) : -1;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p < 2) sfx.pop(500 + p * 120);
    else sfx.ding([523, 659]);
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
    if (p < 3) sfx.pop(520 + p * 90);
    else sfx.ding([523, 659, 784]);
  });

  const s3Phase = sceneIndex === 3 ? (sceneLocalMs < 1200 ? 0 : 1) : -1;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={CHAR_TILES} cycleKey={sceneCycleKey} />;
  }

  const chars = ["'C'", "'A'", "'T'", "'\\0'"];

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`c-str-s1-${sceneCycleKey}`} gap={14}>
        <CCodeCard
          label="string.c"
          lines={['char s[4] = "CAT";']}
          highlightLine={0}
          minWidth={280}
        />
        <div style={{ display: 'flex', gap: '10px' }}>
          {chars.map((ch, idx) => {
            const isNull = idx === 3;
            const visible = isNull ? s1Phase >= 2 : s1Phase >= 1;
            return (
              <MemoryBox
                key={idx}
                label={`s[${idx}]`}
                value={visible ? ch : '?'}
                accent={isNull ? '#d97706' : '#2563eb'}
                active={isNull && s1Phase >= 2}
                badge={isNull && s1Phase >= 2 ? 'END' : undefined}
              />
            );
          })}
        </div>
        {s1Phase >= 2 && (
          <StatusPill
            text={isEn ? "'\\0' marks the exact end of the string!" : "'\\0'(널 문자)가 문자열의 끝을 알려줘요!"}
            bg="#0f172a"
            color="#fef08a"
          />
        )}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const outText = s2Phase === 0 ? 'C' : s2Phase === 1 ? 'CA' : 'CAT';
    const stopped = s2Phase >= 3;
    return (
      <SceneStage stageKey={`c-str-s2-${sceneCycleKey}`} gap={14}>
        <CCodeCard
          label="string.c"
          lines={['printf("%s", s);']}
          highlightLine={0}
          minWidth={260}
        />
        <div style={{ display: 'flex', gap: '10px' }}>
          {chars.map((ch, idx) => {
            const isCur = idx === s2Phase;
            const isNull = idx === 3;
            return (
              <MemoryBox
                key={idx}
                label={`s[${idx}]`}
                value={ch}
                accent={isNull ? '#d97706' : '#059669'}
                active={isCur}
                dim={idx < s2Phase && !stopped}
                badge={isCur ? (isNull ? 'STOP!' : 'READ') : undefined}
              />
            );
          })}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <TerminalBox title='printf("%s", s)' lines={[outText]} minWidth={190} />
          {stopped && (
            <StatusPill
              text={isEn ? "Hit '\\0' -> STOP!" : "'\\0' 만나고 멈춤!"}
              bg="#0f172a"
              color="#fef08a"
              pulse
            />
          )}
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`c-str-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          width: '100%',
          maxWidth: '610px',
          borderRadius: '18px',
          background: '#ffffff',
          border: '3px solid #d97706',
          boxShadow: '0 10px 24px rgba(15,23,42,0.2)',
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div
          style={{
            borderRadius: '12px',
            background: '#0f172a',
            padding: '10px 14px',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.05rem',
            fontWeight: 900,
            color: '#fef08a',
            textAlign: 'center',
          }}
        >
          C String = char[] + &apos;\0&apos;
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ flex: 1, borderRadius: '12px', background: '#eff6ff', border: '2px solid #93c5fd', padding: '10px 12px' }}>
            <div style={{ fontWeight: 900, color: '#1d4ed8', fontSize: '0.88rem' }}>
              {isEn ? 'Buffer Size = len + 1' : '배열 크기 = 글자 수 + 1'}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 800, color: '#334155', marginTop: '4px' }}>
              &quot;CAT&quot; (3) -&gt; char s[4]
            </div>
          </div>
          <div style={{ flex: 1, borderRadius: '12px', background: '#fffbeb', border: '2px solid #fcd34d', padding: '10px 12px' }}>
            <div style={{ fontWeight: 900, color: '#b45309', fontSize: '0.88rem' }}>
              {isEn ? 'Null Terminator' : '끝표시 널 문자'}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 800, color: '#334155', marginTop: '4px' }}>
              &apos;\0&apos; stops %s output
            </div>
          </div>
        </div>
      </div>
      <StatusPill
        text={isEn ? 'Double quotes "CAT" auto-append \'\\0\'!' : '큰따옴표 "CAT"은 끝에 \'\\0\'을 자동으로 붙여줘요!'}
        bg="#0f172a"
        color="#4ade80"
        pulse={s3Phase >= 1}
      />
    </SceneStage>
  );
}
