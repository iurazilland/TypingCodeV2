'use client';

import React, { useMemo } from 'react';
import {
  CodeCard,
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
 * 1. LogicOpsConceptScene (Lv.24: Logical Operators `and` / `or`)
 * ============================================================================ */

const LOGIC_TILES = ['L', 'O', 'G', 'I', 'C'];

function GateNode({
  label,
  isOpen,
  highlighted,
}: {
  label: string;
  isOpen: boolean;
  highlighted: boolean;
}) {
  return (
    <div
      className={highlighted ? (isOpen ? 'cm-zoom-ring' : 'cm-confused-shake') : 'cm-bubble-pop'}
      style={{
        width: '124px',
        borderRadius: '14px',
        background: '#ffffff',
        border: `3px solid ${isOpen ? '#10b981' : '#ef4444'}`,
        boxShadow: highlighted
          ? `0 0 0 5px ${isOpen ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}, 0 8px 18px rgba(15,23,42,0.16)`
          : '0 6px 14px rgba(15,23,42,0.14)',
        overflow: 'hidden',
        textAlign: 'center',
        transition: 'transform 0.2s ease, border-color 0.2s ease',
      }}
    >
      <div
        style={{
          background: isOpen ? '#10b981' : '#ef4444',
          color: '#ffffff',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.74rem',
          fontWeight: 900,
          padding: '4px 8px',
          letterSpacing: '0.03em',
        }}
      >
        {label}
      </div>
      <div
        style={{
          padding: '9px 8px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.96rem',
          fontWeight: 900,
          color: isOpen ? '#047857' : '#b91c1c',
        }}
      >
        {isOpen ? 'True (OPEN)' : 'False (LOCK)'}
      </div>
    </div>
  );
}

export function LogicOpsConceptScene({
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
          badge: 'and',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'and passes only when BOTH gates are True!'
            : 'and는 두 문이 모두 열려야(True) 통과해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#34D399',
        mascot: {
          mood: 'happy',
          badge: 'or',
          badgeBg: '#059669',
          speech: isEn
            ? 'or passes if AT LEAST ONE gate is True!'
            : 'or는 둘 중 하나만 True여도 통과해요!',
        },
        transition: 'iris',
        irisColor: '#34D399',
      },
      {
        bgColor: '#8B5CF6',
        mascot: {
          mood: 'happy',
          badge: 'TABLE',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'and needs BOTH True; or needs ANY True!'
            : 'and는 둘 다 True, or는 하나만 True면 통과!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, LOGIC_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2600 ? 1 : sceneLocalMs < 3900 ? 2 : 3;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    else if (p === 1) sfx.boing();
    else if (p === 2) sfx.pop(620);
    else sfx.ding([523, 659, 784]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2600 ? 1 : sceneLocalMs < 3900 ? 2 : 3;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.ding([523, 659, 784]);
    else if (p === 2) sfx.pop(420);
    else sfx.boing();
  });

  const sc3Rows = Math.min(4, Math.floor(sceneLocalMs / 900) + 1);
  usePhaseSfx(sceneIndex === 3, sc3Rows, sceneCycleKey, (p) => {
    if (p < 4) sfx.pop(460 + p * 60);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={LOGIC_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const case2 = sc1Phase >= 2;
    const gateAOpen = true;
    const gateBOpen = case2;
    const passed = sc1Phase === 3;
    const blocked = sc1Phase === 1;

    return (
      <SceneStage stageKey={`logic-1-${sceneCycleKey}`} gap={18}>
        <CodeCard
          lines={[case2 ? 'True and True  # -> True' : 'True and False  # -> False']}
          highlightLine={0}
          minWidth={340}
          fontSize="1.05rem"
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <StatusPill text="START" bg="#0f172a" color="#fef08a" />
          <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#ffffff' }}>→</span>
          <GateNode label="GATE 1" isOpen={gateAOpen} highlighted={sc1Phase === 0 || sc1Phase === 2} />
          <StatusPill text="and" bg="#1d4ed8" color="#ffffff" />
          <GateNode label="GATE 2" isOpen={gateBOpen} highlighted={blocked || passed} />
          <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#ffffff' }}>→</span>
          <StatusPill
            text={passed ? 'True' : blocked ? 'False' : '...'}
            bg={passed ? '#10b981' : blocked ? '#ef4444' : '#334155'}
            color="#ffffff"
            pulse={passed}
          />
        </div>

        <StatusPill
          text={
            case2
              ? 'Both OPEN -> PASS (True)'
              : 'One LOCKED -> BLOCKED (False)'
          }
          bg={case2 ? '#047857' : '#b91c1c'}
          color="#ffffff"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const case2 = sc2Phase >= 2;
    const topOpen = false;
    const bottomOpen = !case2;
    const passed = sc2Phase === 1;
    const blocked = sc2Phase === 3;

    return (
      <SceneStage stageKey={`logic-2-${sceneCycleKey}`} gap={14}>
        <CodeCard
          lines={[case2 ? 'False or False  # -> False' : 'False or True  # -> True']}
          highlightLine={0}
          minWidth={340}
          fontSize="1.05rem"
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <StatusPill text="START" bg="#0f172a" color="#fef08a" />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#ffffff' }}>↗</span>
              <GateNode label="PATH A" isOpen={topOpen} highlighted={blocked} />
              <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#ffffff' }}>↘</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#ffffff' }}>↘</span>
              <GateNode label="PATH B" isOpen={bottomOpen} highlighted={passed || blocked} />
              <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#ffffff' }}>↗</span>
            </div>
          </div>

          <StatusPill
            text={passed ? 'True' : blocked ? 'False' : '...'}
            bg={passed ? '#059669' : blocked ? '#ef4444' : '#334155'}
            color="#ffffff"
            pulse={passed}
          />
        </div>

        <StatusPill
          text={case2 ? 'Both LOCKED -> False' : 'Path B OPEN -> PASS (True)'}
          bg={case2 ? '#b91c1c' : '#047857'}
          color="#ffffff"
        />
      </SceneStage>
    );
  }

  const truthRows: Array<{ a: string; b: string; andRes: boolean; orRes: boolean }> = [
    { a: 'True', b: 'True', andRes: true, orRes: true },
    { a: 'True', b: 'False', andRes: false, orRes: true },
    { a: 'False', b: 'True', andRes: false, orRes: true },
    { a: 'False', b: 'False', andRes: false, orRes: false },
  ];

  return (
    <SceneStage stageKey={`logic-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '18px', alignItems: 'stretch' }}>
        {(['and', 'or'] as const).map((op) => (
          <div
            key={op}
            className="cm-card-rise"
            style={{
              width: '286px',
              borderRadius: '16px',
              background: '#ffffff',
              border: `3px solid ${op === 'and' ? '#2563eb' : '#059669'}`,
              boxShadow: '0 10px 24px rgba(15,23,42,0.2)',
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <div
              style={{
                background: op === 'and' ? '#2563eb' : '#059669',
                color: '#ffffff',
                padding: '8px 14px',
                fontWeight: 900,
                fontSize: '0.95rem',
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span>A {op} B</span>
              <span style={{ opacity: 0.9 }}>{op === 'and' ? 'ALL True' : 'ANY True'}</span>
            </div>
            <div style={{ padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {truthRows.slice(0, sc3Rows).map((row, idx) => {
                const res = op === 'and' ? row.andRes : row.orRes;
                const isKeyRow = (op === 'and' && idx === 0) || (op === 'or' && idx === 3);
                return (
                  <div
                    key={idx}
                    className="cm-bubble-pop"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '5px 10px',
                      borderRadius: '8px',
                      background: isKeyRow ? '#fef3c7' : '#f8fafc',
                      border: isKeyRow ? '2px solid #f59e0b' : '1px solid #e2e8f0',
                      fontSize: '0.86rem',
                      fontWeight: 800,
                      color: '#0f172a',
                    }}
                  >
                    <span>
                      {row.a} {op} {row.b}
                    </span>
                    <span
                      style={{
                        color: '#ffffff',
                        background: res ? '#10b981' : '#ef4444',
                        padding: '2px 8px',
                        borderRadius: '999px',
                        fontSize: '0.78rem',
                      }}
                    >
                      {res ? 'True' : 'False'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 2. NestedForConceptScene (Lv.39: Nested `for` Loops & 2D Grid)
 * ============================================================================ */

const NESTED_FOR_TILES = ['N', 'E', 'S', 'T', 'E', 'D'];

export function NestedForConceptScene({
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
        bgColor: '#60A5FA',
        mascot: {
          mood: 'happy',
          badge: '2D',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Outer r fixes the row; inner c sweeps every column!'
            : '바깥 r이 행을 잡으면, 안쪽 c가 열을 0→1→2 돌아요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#F59E0B',
        mascot: {
          mood: 'happy',
          badge: '*',
          badgeBg: '#d97706',
          speech: isEn
            ? 'Inner loop prints stars across; outer loop starts a new row!'
            : '안쪽 루프가 별을 가로로 찍고, 바깥 루프가 줄을 바꿔요!',
        },
        transition: 'iris',
        irisColor: '#F59E0B',
      },
      {
        bgColor: '#8B5CF6',
        mascot: {
          mood: 'happy',
          badge: '2D',
          badgeBg: '#10b981',
          speech: isEn
            ? 'Outer for controls rows, inner for controls columns!'
            : '바깥 for는 행(줄), 안쪽 for는 열(칸)을 담당해요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, NESTED_FOR_TILES.length, metas);

  // Scene 1: 6 steps across 2x3 grid
  const gridStep = Math.min(5, Math.floor(sceneLocalMs / 820));
  usePhaseSfx(sceneIndex === 1, gridStep, sceneCycleKey, (p) => {
    if (p < 5) sfx.pop(460 + p * 50);
    else sfx.ding([523, 659, 784]);
  });

  // Scene 2: 12 stars (3 rows x 4 cols)
  const starCount = Math.min(12, Math.floor(sceneLocalMs / 360) + 1);
  const starBatch = Math.floor((starCount - 1) / 2);
  usePhaseSfx(sceneIndex === 2, starBatch, sceneCycleKey, (p) => {
    if (p < 5) sfx.pop(500 + p * 45);
    else sfx.ding([523, 659, 784]);
  });

  // Scene 3: Summary card (Outer = rows, Inner = cols + 2x3 mini grid)
  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={NESTED_FOR_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const activeR = Math.floor(gridStep / 3);
    const activeC = gridStep % 3;

    return (
      <SceneStage stageKey={`nested-1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
            <CodeCard
              lines={[
                'for r in range(2):',
                '    for c in range(3):',
                '        print(r, c)',
              ]}
              highlightLine={activeC === 0 ? 0 : 1}
              minWidth={268}
              fontSize="0.96rem"
            />
            <div style={{ display: 'flex', gap: '10px' }}>
              <StatusPill text={`r = ${activeR}`} bg="#2563eb" color="#ffffff" />
              <StatusPill text={`c = ${activeC}`} bg="#f59e0b" color="#0f172a" />
            </div>
          </div>

          <div
            className="cm-card-rise"
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              padding: '14px 16px',
              border: '3px solid rgba(15,23,42,0.14)',
              boxShadow: '0 10px 24px rgba(15,23,42,0.18)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '42px repeat(3, 66px)',
                gap: '8px',
                alignItems: 'center',
                marginBottom: '6px',
                textAlign: 'center',
                fontSize: '0.76rem',
                fontWeight: 900,
                color: '#d97706',
              }}
            >
              <span />
              <span>c=0</span>
              <span>c=1</span>
              <span>c=2</span>
            </div>
            {[0, 1].map((r) => (
              <div
                key={r}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '42px repeat(3, 66px)',
                  gap: '8px',
                  alignItems: 'center',
                  marginBottom: r === 0 ? '8px' : 0,
                }}
              >
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 900,
                    color: r === activeR ? '#2563eb' : '#64748b',
                    textAlign: 'right',
                    paddingRight: '4px',
                  }}
                >
                  r={r}
                </span>
                {[0, 1, 2].map((c) => {
                  const idx = r * 3 + c;
                  const isCurrent = idx === gridStep;
                  const isVisited = idx < gridStep;
                  return (
                    <div
                      key={c}
                      className={isCurrent ? 'cm-zoom-ring' : undefined}
                      style={{
                        height: '52px',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 900,
                        fontSize: '0.92rem',
                        background: isCurrent
                          ? '#F4C427'
                          : isVisited
                            ? '#dbeafe'
                            : '#f1f5f9',
                        color: isCurrent ? '#0f172a' : isVisited ? '#1d4ed8' : '#94a3b8',
                        border: isCurrent
                          ? '3px solid #0f172a'
                          : isVisited
                            ? '2px solid #60a5fa'
                            : '2px dashed #cbd5e1',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      ({r},{c})
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const rows: string[] = [];
    for (let r = 0; r < 3; r++) {
      const filled = Math.max(0, Math.min(4, starCount - r * 4));
      if (filled > 0) rows.push('*'.repeat(filled));
    }
    const justFinishedRow = starCount % 4 === 0;

    return (
      <SceneStage stageKey={`nested-2-${sceneCycleKey}`} gap={16}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <CodeCard
            lines={[
              'for r in range(3):',
              '    for c in range(4):',
              '        print("*", end="")',
              '    print()',
            ]}
            highlightLine={justFinishedRow ? 3 : 2}
            minWidth={300}
            fontSize="0.95rem"
          />

          <TerminalBox
            title="PATTERN (3 x 4)"
            lines={rows.length > 0 ? rows : [' ']}
            minWidth={210}
          />
        </div>
        <StatusPill
          text={justFinishedRow ? 'print() -> NEW LINE' : 'end="" -> SAME LINE'}
          bg={justFinishedRow ? '#7c3aed' : '#0f172a'}
          color="#fef08a"
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`nested-3-${sceneCycleKey}`} gap={12}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '286px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '3px solid #2563eb',
            padding: '10px 14px',
            boxShadow: '0 8px 20px rgba(15,23,42,0.16)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '7px',
          }}
        >
          <StatusPill text="OUTER  for r" bg="#2563eb" color="#ffffff" />
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              fontWeight: 900,
              color: '#0f172a',
              background: '#eff6ff',
              padding: '4px 12px',
              borderRadius: '8px',
              border: '1.5px solid #bfdbfe',
            }}
          >
            for r in range(2):
          </div>
          <div style={{ fontSize: '0.84rem', fontWeight: 900, color: '#1d4ed8' }}>
            {isEn ? 'Rows (vertical ↓) : r = 0, 1' : '행 / 줄 (세로 ↓) : r = 0, 1'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '286px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '3px solid #d97706',
            padding: '10px 14px',
            boxShadow: '0 8px 20px rgba(15,23,42,0.16)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '7px',
          }}
        >
          <StatusPill text="INNER  for c" bg="#d97706" color="#ffffff" />
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              fontWeight: 900,
              color: '#0f172a',
              background: '#fffbeb',
              padding: '4px 12px',
              borderRadius: '8px',
              border: '1.5px solid #fde68a',
            }}
          >
            for c in range(3):
          </div>
          <div style={{ fontSize: '0.84rem', fontWeight: 900, color: '#b45309' }}>
            {isEn ? 'Cols (horizontal →) : c = 0, 1, 2' : '열 / 칸 (가로 →) : c = 0, 1, 2'}
          </div>
        </div>
      </div>

      <div
        className={sc3Phase >= 2 ? 'cm-zoom-ring' : 'cm-card-rise'}
        style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '10px 18px',
          border: sc3Phase >= 2 ? '3px solid #10b981' : '2.5px solid rgba(15,23,42,0.16)',
          boxShadow: '0 8px 20px rgba(15,23,42,0.16)',
          display: 'flex',
          alignItems: 'center',
          gap: '18px',
          fontFamily: 'var(--font-mono)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {[0, 1].map((r) => (
            <div key={r} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span
                style={{
                  width: '34px',
                  fontSize: '0.76rem',
                  fontWeight: 900,
                  color: '#2563eb',
                  textAlign: 'right',
                }}
              >
                r={r}
              </span>
              {[0, 1, 2].map((c) => (
                <div
                  key={c}
                  style={{
                    width: '60px',
                    height: '32px',
                    borderRadius: '8px',
                    background: r === 0 ? '#dbeafe' : '#fef3c7',
                    border: `2px solid ${r === 0 ? '#60a5fa' : '#f59e0b'}`,
                    color: '#0f172a',
                    fontSize: '0.82rem',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  ({r},{c})
                </div>
              ))}
            </div>
          ))}
        </div>

        <StatusPill
          text="2 x 3 = 6"
          bg="#10b981"
          color="#ffffff"
          pulse={sc3Phase >= 2}
        />
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 3. ListSlicingConceptScene (Lv.43: List Slicing `[a:b]`)
 * ============================================================================ */

const SLICE_TILES = ['S', 'L', 'I', 'C', 'E'];
const SLICE_NUMS = [10, 20, 30, 40, 50];

function IndexedListRow({
  items,
  selectedIndices,
  excludedIndex = -1,
  activeIndex = -1,
}: {
  items: number[];
  selectedIndices: Set<number>;
  excludedIndex?: number;
  activeIndex?: number;
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', fontFamily: 'var(--font-mono)' }}>
      {items.map((val, idx) => {
        const isSel = selectedIndices.has(idx);
        const isExcl = excludedIndex === idx;
        const isAct = activeIndex === idx;
        return (
          <div
            key={idx}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <span
              style={{
                fontSize: '0.76rem',
                fontWeight: 900,
                padding: '2px 7px',
                borderRadius: '999px',
                background: isExcl ? '#ef4444' : isSel ? '#F4C427' : 'rgba(15,23,42,0.72)',
                color: isExcl ? '#ffffff' : isSel ? '#0f172a' : '#e2e8f0',
              }}
            >
              [{idx}]{isExcl ? ' X' : ''}
            </span>
            <div
              className={isAct ? 'cm-zoom-ring' : isExcl ? 'cm-confused-shake' : undefined}
              style={{
                width: '72px',
                height: '58px',
                borderRadius: '14px',
                background: isSel ? '#fef08a' : '#ffffff',
                border: isExcl
                  ? '3px dashed #ef4444'
                  : isSel
                    ? '3px solid #eab308'
                    : '2.5px solid rgba(15,23,42,0.18)',
                boxShadow: isSel
                  ? '0 0 0 4px rgba(244,196,39,0.35), 0 8px 18px rgba(15,23,42,0.16)'
                  : '0 5px 12px rgba(15,23,42,0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.18rem',
                fontWeight: 900,
                color: '#0f172a',
                opacity: selectedIndices.size > 0 && !isSel ? 0.5 : 1,
                transform: isSel ? 'translateY(-4px)' : 'none',
                transition: 'all 0.25s ease',
              }}
            >
              {val}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ListSlicingConceptScene({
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
          badge: 'a:b',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'nums[1:4] grabs index 1 to 3 — stop index 4 is excluded!'
            : 'nums[1:4]는 1~3번만 잘라요! 끝 인덱스 4는 제외!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#34D399',
        mascot: {
          mood: 'happy',
          badge: '[:]',
          badgeBg: '#059669',
          speech: isEn
            ? 'Omit start for the beginning; omit stop for the end!'
            : '앞을 비우면 처음부터, 뒤를 비우면 끝까지 잘라요!',
        },
        transition: 'iris',
        irisColor: '#34D399',
      },
      {
        bgColor: '#A78BFA',
        mascot: {
          mood: 'happy',
          badge: '[a:b]',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'nums[start:end] — stop index is always excluded!'
            : 'nums[시작:끝] — 끝 번호는 포함되지 않는 핵심 3패턴!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, SLICE_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2900 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(480);
    else if (p === 1) sfx.pop(620);
    else sfx.ding([523, 659, 784]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : sceneLocalMs < 4000 ? 2 : 3;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0 || p === 2) sfx.pop(540);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Rows = Math.min(3, Math.floor(sceneLocalMs / 850) + 1);
  usePhaseSfx(sceneIndex === 3, sc3Rows, sceneCycleKey, (p) => {
    if (p < 3) sfx.pop(500 + p * 70);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={SLICE_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const selected = sc1Phase >= 1 ? new Set([1, 2, 3]) : new Set<number>();
    return (
      <SceneStage stageKey={`slice-1-${sceneCycleKey}`} gap={14}>
        <CodeCard
          lines={['nums = [10, 20, 30, 40, 50]', 'sub = nums[1:4]']}
          highlightLine={sc1Phase >= 1 ? 1 : 0}
          minWidth={350}
          fontSize="1rem"
        />

        <IndexedListRow
          items={SLICE_NUMS}
          selectedIndices={selected}
          excludedIndex={sc1Phase >= 1 ? 4 : -1}
        />

        {sc1Phase >= 2 ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <StatusPill text="STOP 4 EXCLUDED" bg="#ef4444" color="#ffffff" />
            <StatusPill text="sub = [20, 30, 40]" bg="#0f172a" color="#fef08a" pulse />
          </div>
        ) : (
          <StatusPill
            text={sc1Phase === 1 ? 'Window: index 1, 2, 3 (stop at 4)' : 'Original list: 5 items'}
            bg="#0f172a"
            color="#ffffff"
          />
        )}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const secondHalf = sc2Phase >= 2;
    const selected = secondHalf ? new Set([2, 3, 4]) : new Set([0, 1, 2]);
    return (
      <SceneStage stageKey={`slice-2-${sceneCycleKey}`} gap={16}>
        <CodeCard
          lines={[
            secondHalf ? 'nums[2:]  # index 2 to end' : 'nums[:3]  # start to index 2',
          ]}
          highlightLine={0}
          minWidth={360}
          fontSize="1.05rem"
        />

        <IndexedListRow items={SLICE_NUMS} selectedIndices={selected} />

        <StatusPill
          text={secondHalf ? 'nums[2:] -> [30, 40, 50]' : 'nums[:3] -> [10, 20, 30]'}
          bg="#0f172a"
          color="#4ade80"
          pulse={sc2Phase === 1 || sc2Phase === 3}
        />
      </SceneStage>
    );
  }

  const slicePatterns = [
    {
      expr: 'nums[1:4]',
      result: '[20, 30, 40]',
      note: isEn ? 'idx 1..3 (4 excl.)' : '1~3번 (4 제외)',
      accent: '#2563eb',
      bg: '#eff6ff',
    },
    {
      expr: 'nums[:3]',
      result: '[10, 20, 30]',
      note: isEn ? 'start to idx 2' : '처음부터 3개',
      accent: '#059669',
      bg: '#ecfdf5',
    },
    {
      expr: 'nums[2:]',
      result: '[30, 40, 50]',
      note: isEn ? 'idx 2 to end' : '2번부터 끝까지',
      accent: '#7c3aed',
      bg: '#f5f3ff',
    },
  ];

  return (
    <SceneStage stageKey={`slice-3-${sceneCycleKey}`} gap={12}>
      <div
        className="cm-card-rise"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '7px 16px',
          borderRadius: '14px',
          background: '#0f172a',
          border: '2px solid rgba(255,255,255,0.22)',
          fontFamily: 'var(--font-mono)',
          fontWeight: 900,
          color: '#ffffff',
          fontSize: '0.92rem',
        }}
      >
        <span style={{ color: '#94a3b8' }}>nums = [</span>
        {SLICE_NUMS.map((val, idx) => (
          <span
            key={idx}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '2px 8px',
              borderRadius: '8px',
              background: 'rgba(255,255,255,0.1)',
            }}
          >
            <span style={{ color: '#fef08a', fontSize: '0.72rem' }}>[{idx}]</span>
            <span>{val}</span>
          </span>
        ))}
        <span style={{ color: '#94a3b8' }}>]</span>
      </div>

      <div
        className="cm-card-rise"
        style={{
          width: '586px',
          borderRadius: '16px',
          background: '#ffffff',
          border: '3px solid #7c3aed',
          boxShadow: '0 10px 24px rgba(15,23,42,0.18)',
          padding: '12px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          fontFamily: 'var(--font-mono)',
        }}
      >
        {slicePatterns.slice(0, sc3Rows).map((row, idx) => (
          <div
            key={row.expr}
            className="cm-bubble-pop"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              padding: '8px 12px',
              borderRadius: '12px',
              background: row.bg,
              border: `2px solid ${row.accent}`,
            }}
          >
            <span
              style={{
                minWidth: '104px',
                fontSize: '0.96rem',
                fontWeight: 900,
                color: row.accent,
              }}
            >
              {row.expr}
            </span>
            <span style={{ fontSize: '0.95rem', fontWeight: 900, color: '#64748b' }}>→</span>
            <span
              style={{
                flex: 1,
                fontSize: '0.96rem',
                fontWeight: 900,
                color: '#0f172a',
              }}
            >
              {row.result}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-sans, sans-serif)',
                fontSize: '0.76rem',
                fontWeight: 800,
                color: '#ffffff',
                background: row.accent,
                padding: '3px 10px',
                borderRadius: '999px',
                whiteSpace: 'nowrap',
              }}
            >
              {row.note}
            </span>
            {idx === 2 && sc3Rows >= 3 && (
              <span style={{ color: '#10b981', fontWeight: 900, fontSize: '0.95rem' }}>✓</span>
            )}
          </div>
        ))}
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 4. FStringConceptScene (Lv.54: `f-string` Formatting)
 * ============================================================================ */

const FSTR_TILES = ['F', 'O', 'R', 'M', 'A', 'T'];

export function FStringConceptScene({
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
          badge: 'f""',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'f-strings drop variable values right into { } slots!'
            : 'f-string은 {변수} 자리에 값을 쏙 채워 문자열을 만들어요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#F59E0B',
        mascot: {
          mood: 'happy',
          badge: '{a+b}',
          badgeBg: '#d97706',
          speech: isEn
            ? 'Expressions inside { } are calculated on the spot!'
            : '중괄호 { } 안에 수식을 넣으면 바로 계산해서 넣어요!',
        },
        transition: 'iris',
        irisColor: '#F59E0B',
      },
      {
        bgColor: '#34D399',
        mascot: {
          mood: 'happy',
          badge: 'f"{}"',
          badgeBg: '#059669',
          speech: isEn
            ? 'Inside f"...", {var} and {expr} turn into values!'
            : 'f"..." 안의 {변수}와 {수식}은 값으로 자동 치환돼요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, FSTR_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2400 ? 1 : sceneLocalMs < 3600 ? 2 : 3;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p < 3) sfx.pop(480 + p * 80);
    else sfx.ding([523, 659, 784]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2600 ? 1 : sceneLocalMs < 3800 ? 2 : 3;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p < 3) sfx.pop(500 + p * 75);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={FSTR_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const nameFilled = sc1Phase >= 1;
    const scoreFilled = sc1Phase >= 2;

    return (
      <SceneStage stageKey={`fstr-1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', gap: '18px' }}>
          <MemoryBox label="name" value='"Ada"' accent="#2563eb" active={sc1Phase === 1} />
          <MemoryBox label="score" value="95" accent="#059669" active={sc1Phase === 2} />
        </div>

        <div
          className="cm-card-rise"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '12px 20px',
            borderRadius: '16px',
            background: '#0f172a',
            border: '2.5px solid rgba(255,255,255,0.22)',
            boxShadow: '0 10px 24px rgba(15,23,42,0.24)',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.18rem',
            fontWeight: 900,
            color: '#fbbf24',
          }}
        >
          <span style={{ color: '#60a5fa' }}>f</span>
          <span>&quot;</span>
          <span
            className={nameFilled ? 'cm-bubble-pop' : undefined}
            style={{
              padding: '3px 10px',
              borderRadius: '8px',
              background: nameFilled ? '#2563eb' : 'rgba(96,165,250,0.2)',
              color: '#ffffff',
              border: '2px dashed #60a5fa',
            }}
          >
            {nameFilled ? 'Ada' : '{name}'}
          </span>
          <span>: </span>
          <span
            className={scoreFilled ? 'cm-bubble-pop' : undefined}
            style={{
              padding: '3px 10px',
              borderRadius: '8px',
              background: scoreFilled ? '#059669' : 'rgba(52,211,153,0.2)',
              color: '#ffffff',
              border: '2px dashed #34d399',
            }}
          >
            {scoreFilled ? '95' : '{score}'}
          </span>
          <span>&quot;</span>
        </div>

        {sc1Phase >= 3 && <TerminalBox title="RESULT" lines={['Ada: 95']} minWidth={240} />}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const slotText =
      sc2Phase === 0 ? '{a + b}' : sc2Phase === 1 ? '{10 + 20}' : '30';

    return (
      <SceneStage stageKey={`fstr-2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <MemoryBox label="a" value="10" accent="#2563eb" active={sc2Phase === 1} />
          <MemoryBox label="b" value="20" accent="#7c3aed" active={sc2Phase === 1} />
        </div>

        <div
          className="cm-card-rise"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 22px',
            borderRadius: '16px',
            background: '#0f172a',
            border: '2.5px solid rgba(255,255,255,0.22)',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.15rem',
            fontWeight: 900,
            color: '#fbbf24',
          }}
        >
          <span style={{ color: '#60a5fa' }}>f</span>
          <span>&quot;sum = </span>
          <span
            key={slotText}
            className="cm-bubble-pop"
            style={{
              padding: '3px 12px',
              borderRadius: '8px',
              background: sc2Phase >= 2 ? '#10b981' : '#d97706',
              color: '#ffffff',
            }}
          >
            {slotText}
          </span>
          <span>&quot;</span>
        </div>

        {sc2Phase >= 3 && <TerminalBox title="OUTPUT" lines={['sum = 30']} minWidth={240} />}
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`fstr-3-${sceneCycleKey}`} gap={12}>
      <div style={{ display: 'flex', gap: '10px', fontFamily: 'var(--font-mono)' }}>
        <StatusPill text='name = "Ada"' bg="#0f172a" color="#93c5fd" />
        <StatusPill text="a = 10" bg="#0f172a" color="#fde68a" />
        <StatusPill text="b = 5" bg="#0f172a" color="#fde68a" />
      </div>

      <div style={{ display: 'flex', gap: '18px', alignItems: 'stretch' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '286px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '3px solid #2563eb',
            padding: '12px 16px',
            boxShadow: '0 10px 22px rgba(15,23,42,0.16)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <StatusPill text={isEn ? 'VARIABLE  {var}' : '변수 치환  {var}'} bg="#2563eb" color="#ffffff" />
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.12rem',
              fontWeight: 900,
              color: '#0f172a',
              background: '#eff6ff',
              border: '2px solid #93c5fd',
              borderRadius: '10px',
              padding: '6px 14px',
            }}
          >
            f&quot;{'{name}'}&quot;
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 900, color: '#059669' }}>
            ↓
          </span>
          <div
            className={sc3Phase >= 1 ? 'cm-bubble-pop' : undefined}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.12rem',
              fontWeight: 900,
              color: '#047857',
              background: '#dcfce7',
              border: '2px solid #10b981',
              borderRadius: '10px',
              padding: '5px 18px',
            }}
          >
            &quot;Ada&quot;
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '286px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '3px solid #7c3aed',
            padding: '12px 16px',
            boxShadow: '0 10px 22px rgba(15,23,42,0.16)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <StatusPill text={isEn ? 'EXPRESSION  {expr}' : '수식 계산  {expr}'} bg="#7c3aed" color="#ffffff" />
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.12rem',
              fontWeight: 900,
              color: '#0f172a',
              background: '#f5f3ff',
              border: '2px solid #c4b5fd',
              borderRadius: '10px',
              padding: '6px 14px',
            }}
          >
            f&quot;{'{a + b}'}&quot;
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 900, color: '#059669' }}>
            ↓
          </span>
          <div
            className={sc3Phase >= 2 ? 'cm-bubble-pop' : undefined}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.12rem',
              fontWeight: 900,
              color: '#047857',
              background: '#dcfce7',
              border: '2px solid #10b981',
              borderRadius: '10px',
              padding: '5px 18px',
            }}
          >
            &quot;15&quot;
          </div>
        </div>
      </div>

      <StatusPill
        text='✓  f"..." + { }  ->  OK'
        bg="#059669"
        color="#ffffff"
        pulse={sc3Phase >= 2}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 5. StrSplitConceptScene (Lv.56: `.split()` String Splitting)
 * ============================================================================ */

const SPLIT_TILES = ['S', 'P', 'L', 'I', 'T'];

export function StrSplitConceptScene({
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
        bgColor: '#34D399',
        mascot: {
          mood: 'happy',
          badge: 'split',
          badgeBg: '#059669',
          speech: isEn
            ? '.split() cuts a string at spaces into a list!'
            : '.split()은 공백 자리를 싹둑 잘라 리스트로 만들어요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#60A5FA',
        mascot: {
          mood: 'happy',
          badge: '","',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Pass a separator to cut right at that character!'
            : '괄호 안에 구분자를 넣으면 그 기호 자리에서 잘라요!',
        },
        transition: 'iris',
        irisColor: '#60A5FA',
      },
      {
        bgColor: '#A78BFA',
        mascot: {
          mood: 'happy',
          badge: 'a, b',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Unpack input().split() directly into two variables!'
            : 'input().split()으로 한 줄 입력을 변수 2개에 바로 담아요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, SPLIT_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(480);
    else if (p === 1) sfx.pop(660);
    else sfx.ding([523, 659, 784]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    else if (p === 1) sfx.pop(680);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(480);
    else if (p === 1) sfx.pop(620);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={SPLIT_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const words = ['red', 'blue', 'green'];
    return (
      <SceneStage stageKey={`split-1-${sceneCycleKey}`} gap={16}>
        <CodeCard lines={['"red blue green".split()']} highlightLine={0} minWidth={340} fontSize="1.05rem" />

        {sc1Phase < 2 ? (
          <div
            className="cm-card-rise"
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '12px 22px',
              borderRadius: '16px',
              background: '#ffffff',
              border: '3px solid #0f172a',
              boxShadow: '0 10px 22px rgba(15,23,42,0.18)',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.22rem',
              fontWeight: 900,
              color: '#0f172a',
              gap: '4px',
            }}
          >
            <span>&quot;red</span>
            <span
              className={sc1Phase === 1 ? 'cm-bubble-pop' : undefined}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2px 8px',
                borderRadius: '8px',
                background: sc1Phase === 1 ? '#fef08a' : '#e2e8f0',
                border: sc1Phase === 1 ? '2px dashed #ef4444' : '1px solid #cbd5e1',
                color: '#dc2626',
                fontSize: '1rem',
              }}
            >
              {sc1Phase === 1 ? '✂' : '␣'}
            </span>
            <span>blue</span>
            <span
              className={sc1Phase === 1 ? 'cm-bubble-pop' : undefined}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2px 8px',
                borderRadius: '8px',
                background: sc1Phase === 1 ? '#fef08a' : '#e2e8f0',
                border: sc1Phase === 1 ? '2px dashed #ef4444' : '1px solid #cbd5e1',
                color: '#dc2626',
                fontSize: '1rem',
              }}
            >
              {sc1Phase === 1 ? '✂' : '␣'}
            </span>
            <span>green&quot;</span>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontFamily: 'var(--font-mono)' }}>
            <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a' }}>[</span>
            {words.map((w, idx) => (
              <div
                key={w}
                className="cm-bubble-pop"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 900,
                    color: '#ffffff',
                    background: '#0f172a',
                    padding: '2px 7px',
                    borderRadius: '999px',
                  }}
                >
                  [{idx}]
                </span>
                <div
                  style={{
                    padding: '10px 16px',
                    borderRadius: '12px',
                    background: '#ffffff',
                    border: '3px solid #059669',
                    color: '#d97706',
                    fontSize: '1.08rem',
                    fontWeight: 900,
                    boxShadow: '0 6px 14px rgba(15,23,42,0.16)',
                  }}
                >
                  &quot;{w}&quot;
                </div>
              </div>
            ))}
            <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a' }}>]</span>
          </div>
        )}

        <StatusPill
          text={sc1Phase < 2 ? 'Default separator: whitespace' : 'Result: 3-item list'}
          bg="#0f172a"
          color="#fef08a"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const items = ['a', 'b', 'c'];
    return (
      <SceneStage stageKey={`split-2-${sceneCycleKey}`} gap={16}>
        <CodeCard lines={['"a,b,c".split(",")']} highlightLine={0} minWidth={320} fontSize="1.05rem" />

        {sc2Phase < 2 ? (
          <div
            className="cm-card-rise"
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '12px 24px',
              borderRadius: '16px',
              background: '#ffffff',
              border: '3px solid #1d4ed8',
              boxShadow: '0 10px 22px rgba(15,23,42,0.18)',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.28rem',
              fontWeight: 900,
              color: '#0f172a',
              gap: '6px',
            }}
          >
            <span>&quot;a</span>
            <span
              className={sc2Phase === 1 ? 'cm-bubble-pop' : undefined}
              style={{
                padding: '2px 8px',
                borderRadius: '8px',
                background: '#fef08a',
                border: sc2Phase === 1 ? '2px dashed #ef4444' : '2px solid #f59e0b',
                color: '#dc2626',
              }}
            >
              {sc2Phase === 1 ? '✂' : ','}
            </span>
            <span>b</span>
            <span
              className={sc2Phase === 1 ? 'cm-bubble-pop' : undefined}
              style={{
                padding: '2px 8px',
                borderRadius: '8px',
                background: '#fef08a',
                border: sc2Phase === 1 ? '2px dashed #ef4444' : '2px solid #f59e0b',
                color: '#dc2626',
              }}
            >
              {sc2Phase === 1 ? '✂' : ','}
            </span>
            <span>c&quot;</span>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontFamily: 'var(--font-mono)' }}>
            <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#ffffff' }}>[</span>
            {items.map((ch, idx) => (
              <div
                key={ch}
                className="cm-bubble-pop"
                style={{
                  padding: '10px 18px',
                  borderRadius: '12px',
                  background: '#ffffff',
                  border: '3px solid #2563eb',
                  color: '#d97706',
                  fontSize: '1.15rem',
                  fontWeight: 900,
                  boxShadow: '0 6px 14px rgba(15,23,42,0.16)',
                }}
              >
                &quot;{ch}&quot;
                <span style={{ fontSize: '0.72rem', color: '#64748b', marginLeft: '6px' }}>[{idx}]</span>
              </div>
            ))}
            <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#ffffff' }}>]</span>
          </div>
        )}

        <StatusPill
          text={sc2Phase < 2 ? 'Cut at every ","' : '["a", "b", "c"]'}
          bg="#0f172a"
          color="#4ade80"
          pulse={sc2Phase === 2}
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`split-3-${sceneCycleKey}`} gap={14}>
      <CodeCard lines={['a, b = input().split()']} highlightLine={0} minWidth={340} fontSize="1.06rem" />

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <TerminalBox title="INPUT" lines={['10 20']} minWidth={130} />
        <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#ffffff' }}>→</span>
        <StatusPill
          text={sc3Phase >= 1 ? '["10", "20"]' : '.split()'}
          bg={sc3Phase >= 1 ? '#0f172a' : '#475569'}
          color="#fef08a"
          pulse={sc3Phase === 1}
        />
        {sc3Phase >= 2 && (
          <>
            <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#ffffff' }}>→</span>
            <div style={{ display: 'flex', gap: '10px' }}>
              <MemoryBox label="a" value='"10"' accent="#2563eb" active />
              <MemoryBox label="b" value='"20"' accent="#059669" active />
            </div>
          </>
        )}
      </div>

      <StatusPill
        text="Note: split() returns str items!"
        bg="#0f172a"
        color="#38bdf8"
      />
    </SceneStage>
  );
}
