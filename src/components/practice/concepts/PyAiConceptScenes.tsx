'use client';

import React, { useMemo } from 'react';
import {
  CodeCard,
  type ConceptSceneProps,
  KineticTitleStage,
  SceneStage,
  StatusPill,
  renderPyCode,
  usePhaseSfx,
  useSceneEntry,
} from './ConceptScenePrimitives';
import type { ConceptSceneState } from './registry';

/* ============================================================================
 * 1. Lv.1 — AiDotConceptScene (Feature Vector & Weighted Dot Product)
 * ========================================================================== */
const AI_DOT_TILES = ['D', 'O', 'T'];

export function AiDotConceptScene({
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
          badge: 'np.dot',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Multiply each feature by its weight, then sum them!'
            : '특징값과 가중치를 짝지어 곱한 뒤 모두 더해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'happy',
          badge: '+ b',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Add bias b to the dot product to get score z!'
            : '내적 합에 편향 b를 더해 최종 점수 z를 만들어요!',
        },
        transition: 'iris',
        irisColor: '#8B5CF6',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'z = x.w + b',
          badgeBg: '#059669',
          speech: isEn
            ? 'Weighted sum + bias is the core of every neuron!'
            : '특징 x 중요도 합 + 편향이 인공지능 계산의 기본이에요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, AI_DOT_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2300 ? 1 : sceneLocalMs < 3500 ? 2 : 3;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    else if (p === 2) sfx.pop(660);
    else if (p === 3) sfx.ding([523, 659, 784]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(640);
    else if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else if (p === 1) sfx.pop(660);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={AI_DOT_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const pairs = [
      { idx: 0, x: 2, w: 4, prod: 8, color: '#2563eb' },
      { idx: 1, x: 3, w: 5, prod: 15, color: '#7c3aed' },
    ];
    return (
      <SceneStage stageKey={`ai-dot-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', gap: '18px', alignItems: 'center', justifyContent: 'center' }}>
          {pairs.map((p, idx) => {
            const active = sc1Phase >= idx + 1;
            return (
              <div
                key={p.idx}
                className={active ? 'cm-zoom-ring' : 'cm-card-rise'}
                style={{
                  width: '215px',
                  borderRadius: '16px',
                  background: '#ffffff',
                  border: active ? `3px solid ${p.color}` : '2px solid #cbd5e1',
                  boxShadow: '0 8px 20px rgba(15, 23, 42, 0.12)',
                  padding: '12px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontWeight: 900 }}>
                  <span style={{ padding: '4px 10px', borderRadius: '8px', background: '#dbeafe', color: '#1d4ed8', fontSize: '1.05rem' }}>
                    x[{p.idx}]={p.x}
                  </span>
                  <span style={{ color: '#64748b', fontSize: '1rem' }}>x</span>
                  <span style={{ padding: '4px 10px', borderRadius: '8px', background: '#ede9fe', color: '#6d28d9', fontSize: '1.05rem' }}>
                    w[{p.idx}]={p.w}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.1rem',
                    fontWeight: 900,
                    color: active ? p.color : '#94a3b8',
                  }}
                >
                  {active ? `= ${p.prod}` : '= ?'}
                </div>
              </div>
            );
          })}
        </div>

        <div
          className={sc1Phase >= 3 ? 'cm-bubble-pop' : undefined}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 22px',
            borderRadius: '16px',
            background: sc1Phase >= 3 ? '#0f172a' : '#e2e8f0',
            color: sc1Phase >= 3 ? '#4ade80' : '#64748b',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.08rem',
            fontWeight: 900,
            boxShadow: '0 8px 18px rgba(15, 23, 42, 0.16)',
          }}
        >
          <span>np.dot(x, w)</span>
          <span>=</span>
          <span>{sc1Phase >= 3 ? '8 + 15 = 23' : '...'}</span>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`ai-dot-s2-${sceneCycleKey}`} gap={14}>
        <CodeCard
          lines={['x = np.array([2, 3])', 'w = np.array([4, 5])', 'z = np.dot(x, w) + 1']}
          highlightLine={sc2Phase >= 1 ? 2 : 0}
          minWidth={350}
          fontSize="0.98rem"
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
          <div
            className="cm-card-rise"
            style={{
              padding: '10px 18px',
              borderRadius: '14px',
              background: '#ffffff',
              border: '2.5px solid #2563eb',
              fontFamily: 'var(--font-mono)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#2563eb' }}>np.dot(x, w)</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a' }}>23</div>
          </div>

          <StatusPill text="+" bg="#7c3aed" color="#ffffff" />

          <div
            className={sc2Phase >= 1 ? 'cm-zoom-ring' : 'cm-card-rise'}
            style={{
              padding: '10px 18px',
              borderRadius: '14px',
              background: '#ffffff',
              border: sc2Phase >= 1 ? '3px solid #f59e0b' : '2.5px solid #cbd5e1',
              fontFamily: 'var(--font-mono)',
              textAlign: 'center',
              opacity: sc2Phase >= 1 ? 1 : 0.45,
            }}
          >
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#d97706' }}>bias b</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a' }}>1</div>
          </div>

          <StatusPill text="=" bg="#0f172a" color="#fef08a" />

          <div
            className={sc2Phase >= 2 ? 'cm-bubble-pop' : undefined}
            style={{
              padding: '10px 20px',
              borderRadius: '14px',
              background: sc2Phase >= 2 ? '#059669' : '#e2e8f0',
              color: sc2Phase >= 2 ? '#ffffff' : '#64748b',
              fontFamily: 'var(--font-mono)',
              textAlign: 'center',
              boxShadow: '0 8px 18px rgba(5, 150, 105, 0.28)',
            }}
          >
            <div style={{ fontSize: '0.72rem', fontWeight: 800 }}>score z</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 900 }}>{sc2Phase >= 2 ? '24' : '?'}</div>
          </div>
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`ai-dot-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          padding: '12px 28px',
          borderRadius: '18px',
          background: '#0f172a',
          color: '#fef08a',
          fontFamily: 'var(--font-mono)',
          fontSize: '1.45rem',
          fontWeight: 900,
          boxShadow: '0 10px 24px rgba(15, 23, 42, 0.22)',
          border: '2.5px solid #f59e0b',
        }}
      >
        z = x . w + b
      </div>

      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        {[
          {
            sym: 'x',
            title: isEn ? 'Features' : '특징 벡터',
            desc: isEn ? 'Input values' : '입력 데이터 값',
            color: '#2563eb',
          },
          {
            sym: 'w',
            title: isEn ? 'Weights' : '가중치(중요도)',
            desc: isEn ? 'Importance per feature' : '특징별 중요도 곱',
            color: '#7c3aed',
          },
          {
            sym: '+ b',
            title: isEn ? 'Bias' : '편향',
            desc: isEn ? 'Base score offset' : '기본 기준점 보정',
            color: '#059669',
          },
        ].map((item, idx) => (
          <div
            key={item.sym}
            className={sc3Phase >= idx ? 'cm-bubble-pop' : undefined}
            style={{
              width: '182px',
              borderRadius: '16px',
              background: '#ffffff',
              border: `2.5px solid ${item.color}`,
              padding: '12px 12px',
              textAlign: 'center',
              boxShadow: '0 8px 18px rgba(15, 23, 42, 0.12)',
              opacity: sc3Phase >= idx ? 1 : 0.35,
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 900, color: item.color }}>
              {item.sym}
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 900, color: '#0f172a', marginTop: '4px' }}>
              {item.title}
            </div>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, color: '#64748b', marginTop: '2px' }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 2. Lv.2 — AiBatchConceptScene (Batch Matrix Linear Combination X @ W + b)
 * ========================================================================== */
const AI_BATCH_TILES = ['B', 'A', 'T', 'C', 'H'];

export function AiBatchConceptScene({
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
          badge: 'X @ W',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Pack 3 samples into X and multiply by W at once!'
            : '여러 샘플을 묶은 X에 W를 한 번에 행렬 곱해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: '+ b',
          badgeBg: '#059669',
          speech: isEn
            ? 'Bias b broadcasts automatically to every row!'
            : '편향 b는 모든 샘플 행에 자동으로 더해져요!',
        },
        transition: 'iris',
        irisColor: '#10B981',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'X @ W + b',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'One matrix line scores an entire batch in parallel!'
            : 'X @ W + b 한 줄로 배치 전체를 동시에 계산해요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, AI_BATCH_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : sceneLocalMs < 3300 ? 2 : 3;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    else if (p === 2) sfx.pop(650);
    else if (p === 3) sfx.ding([523, 659, 784]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    else if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else if (p === 1) sfx.pop(660);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={AI_BATCH_TILES} cycleKey={sceneCycleKey} />;
  }

  const xRows = [
    [1, 2],
    [3, 1],
    [2, 4],
  ];
  const wRows = [
    [2, 1],
    [1, 3],
  ];
  const xwRows = [
    [4, 7],
    [7, 6],
    [8, 14],
  ];
  const zRows = [
    [5, 6],
    [8, 5],
    [9, 13],
  ];

  if (sceneIndex === 1) {
    const activeRow = sc1Phase === 0 ? -1 : sc1Phase - 1;
    return (
      <SceneStage stageKey={`ai-batch-s1-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', justifyContent: 'center' }}>
          {/* X (3x2) */}
          <div
            className="cm-card-rise"
            style={{
              background: '#ffffff',
              border: '2.5px solid #2563eb',
              borderRadius: '14px',
              padding: '10px 12px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 900, color: '#2563eb', marginBottom: '6px' }}>
              X (3x2)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {xRows.map((row, r) => (
                <div
                  key={r}
                  style={{
                    display: 'flex',
                    gap: '6px',
                    padding: '4px 8px',
                    borderRadius: '8px',
                    background: activeRow === r ? '#dbeafe' : '#f8fafc',
                    border: activeRow === r ? '2px solid #2563eb' : '1px solid #e2e8f0',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 900,
                    fontSize: '0.95rem',
                    color: '#0f172a',
                  }}
                >
                  <span style={{ width: '24px' }}>{row[0]}</span>
                  <span style={{ width: '24px' }}>{row[1]}</span>
                </div>
              ))}
            </div>
          </div>

          <StatusPill text="@" bg="#0f172a" color="#fef08a" />

          {/* W (2x2) */}
          <div
            className="cm-card-rise"
            style={{
              background: '#ffffff',
              border: '2.5px solid #7c3aed',
              borderRadius: '14px',
              padding: '10px 12px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 900, color: '#7c3aed', marginBottom: '6px' }}>
              W (2x2)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {wRows.map((row, r) => (
                <div
                  key={r}
                  style={{
                    display: 'flex',
                    gap: '6px',
                    padding: '4px 8px',
                    borderRadius: '8px',
                    background: '#f5f3ff',
                    border: '1px solid #ddd6fe',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 900,
                    fontSize: '0.95rem',
                    color: '#4c1d95',
                  }}
                >
                  <span style={{ width: '24px' }}>{row[0]}</span>
                  <span style={{ width: '24px' }}>{row[1]}</span>
                </div>
              ))}
            </div>
          </div>

          <StatusPill text="=" bg="#059669" color="#ffffff" />

          {/* X @ W (3x2) */}
          <div
            className="cm-card-rise"
            style={{
              background: '#ffffff',
              border: '2.5px solid #059669',
              borderRadius: '14px',
              padding: '10px 12px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 900, color: '#059669', marginBottom: '6px' }}>
              X @ W (3x2)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {xwRows.map((row, r) => {
                const filled = sc1Phase >= r + 1;
                return (
                  <div
                    key={r}
                    className={activeRow === r ? 'cm-bubble-pop' : undefined}
                    style={{
                      display: 'flex',
                      gap: '6px',
                      padding: '4px 8px',
                      borderRadius: '8px',
                      background: filled ? '#dcfce7' : '#f1f5f9',
                      border: activeRow === r ? '2px solid #059669' : '1px solid #cbd5e1',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 900,
                      fontSize: '0.95rem',
                      color: filled ? '#065f46' : '#94a3b8',
                    }}
                  >
                    <span style={{ width: '24px' }}>{filled ? row[0] : '?'}</span>
                    <span style={{ width: '24px' }}>{filled ? row[1] : '?'}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <StatusPill
          text={isEn ? '3 samples x 2 outputs computed together' : '샘플 3개의 출력 2개를 한 번에 계산'}
          bg="#0f172a"
          color="#38bdf8"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const broadcastOn = sc2Phase >= 1;
    const done = sc2Phase >= 2;
    return (
      <SceneStage stageKey={`ai-batch-s2-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', justifyContent: 'center' }}>
          {/* X @ W */}
          <div style={{ background: '#ffffff', border: '2.5px solid #2563eb', borderRadius: '14px', padding: '10px 12px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 900, color: '#2563eb', marginBottom: '6px' }}>
              X @ W
            </div>
            {xwRows.map((row, r) => (
              <div key={r} style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: '0.95rem', padding: '4px 8px', color: '#0f172a' }}>
                [{row[0]}, {row[1]}]
              </div>
            ))}
          </div>

          <StatusPill text="+" bg="#f59e0b" color="#0f172a" />

          {/* Broadcasted b */}
          <div
            className={broadcastOn ? 'cm-zoom-ring' : 'cm-card-rise'}
            style={{
              background: '#fffbeb',
              border: '2.5px dashed #f59e0b',
              borderRadius: '14px',
              padding: '10px 12px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 900, color: '#b45309', marginBottom: '6px' }}>
              b (broadcast)
            </div>
            {[0, 1, 2].map((r) => (
              <div
                key={r}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 900,
                  fontSize: '0.95rem',
                  padding: '4px 8px',
                  color: r === 0 || broadcastOn ? '#b45309' : '#cbd5e1',
                }}
              >
                {r === 0 || broadcastOn ? '[+1, -1]' : '...'}
              </div>
            ))}
          </div>

          <StatusPill text="=" bg="#059669" color="#ffffff" />

          {/* Final Z */}
          <div
            className={done ? 'cm-bubble-pop' : undefined}
            style={{
              background: done ? '#0f172a' : '#ffffff',
              border: '2.5px solid #059669',
              borderRadius: '14px',
              padding: '10px 12px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 900, color: '#4ade80', marginBottom: '6px' }}>
              Z = X @ W + b
            </div>
            {zRows.map((row, r) => (
              <div
                key={r}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 900,
                  fontSize: '0.95rem',
                  padding: '4px 8px',
                  color: done ? '#ffffff' : '#94a3b8',
                }}
              >
                {done ? `[${row[0]}, ${row[1]}]` : '[?, ?]'}
              </div>
            ))}
          </div>
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`ai-batch-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          padding: '12px 26px',
          borderRadius: '18px',
          background: '#0f172a',
          color: '#fef08a',
          fontFamily: 'var(--font-mono)',
          fontSize: '1.4rem',
          fontWeight: 900,
          border: '2.5px solid #8b5cf6',
        }}
      >
        Z = X @ W + b
      </div>

      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'center' }}>
        {[
          { shape: '(N, D)', label: isEn ? 'Batch X' : '배치 입력 X', color: '#2563eb' },
          { shape: '(D, K)', label: isEn ? 'Weights W' : '가중치 행렬 W', color: '#7c3aed' },
          { shape: '(K,)', label: isEn ? 'Broadcast b' : '모든 행 편향 b', color: '#d97706' },
          { shape: '(N, K)', label: isEn ? 'Batch Output Z' : '배치 출력 Z', color: '#059669' },
        ].map((item, idx) => (
          <div
            key={item.shape}
            className={sc3Phase >= Math.min(idx, 2) ? 'cm-bubble-pop' : undefined}
            style={{
              width: '140px',
              borderRadius: '14px',
              background: '#ffffff',
              border: `2.5px solid ${item.color}`,
              padding: '10px 8px',
              textAlign: 'center',
              boxShadow: '0 6px 14px rgba(15, 23, 42, 0.12)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.08rem', fontWeight: 900, color: item.color }}>
              {item.shape}
            </div>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0f172a', marginTop: '4px' }}>
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 3. Lv.8 — AiGradStepConceptScene (Gradient & Single Learning Rate Step)
 * ========================================================================== */
const AI_GRAD_TILES = ['G', 'R', 'A', 'D'];

export function AiGradStepConceptScene({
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
          badge: 'dw > 0',
          badgeBg: '#e11d48',
          speech: isEn
            ? 'The tangent slope dw tells which way climbs uphill!'
            : '접선의 기울기 dw는 손실이 커지는 방향을 알려줘요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: '- lr*dw',
          badgeBg: '#059669',
          speech: isEn
            ? 'Step opposite the slope by lr * dw toward the valley!'
            : '기울기 반대 방향으로 보폭 lr만큼 골짜기로 이동해요!',
        },
        transition: 'iris',
        irisColor: '#10B981',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'w -= lr*dw',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Subtract lr * dw to lower the loss one step at a time!'
            : 'w = w - lr * dw 공식으로 손실을 낮추는 방향으로 갱신해요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, AI_GRAD_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    else if (p === 2) sfx.pop(700);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.whoosh();
    else if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else if (p === 1) sfx.pop(660);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={AI_GRAD_TILES} cycleKey={sceneCycleKey} />;
  }

  // Parabola in SVG coords: x in [50..350], vertex at (200, 162)
  // y(x) = 162 - 0.0062 * (x - 200)^2
  const curveY = (x: number) => 162 - 0.0062 * (x - 200) * (x - 200);
  const startX = 310;
  const startY = curveY(startX); // ~87
  const nextX = 258;
  const nextY = curveY(nextX); // ~141

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`ai-grad-s1-${sceneCycleKey}`} gap={10}>
        <div
          className="cm-card-rise"
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            border: '2.5px solid #cbd5e1',
            padding: '10px 18px',
            boxShadow: '0 8px 22px rgba(15, 23, 42, 0.12)',
          }}
        >
          <svg width="420" height="190" viewBox="0 0 400 190">
            {/* Axes */}
            <line x1="34" y1="172" x2="375" y2="172" stroke="#94a3b8" strokeWidth="2" />
            <line x1="34" y1="18" x2="34" y2="172" stroke="#94a3b8" strokeWidth="2" />
            <text x="362" y="186" fontSize="12" fontWeight="800" fill="#475569" fontFamily="monospace">w</text>
            <text x="12" y="28" fontSize="12" fontWeight="800" fill="#475569" fontFamily="monospace">Loss</text>

            {/* U-shaped loss curve */}
            <path
              d="M 55 32 Q 200 292 345 32"
              fill="none"
              stroke="#2563eb"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Minimum marker */}
            <circle cx="200" cy="162" r="5" fill="#10b981" />
            <text x="176" y="185" fontSize="11" fontWeight="800" fill="#059669" fontFamily="monospace">min</text>

            {/* Tangent line at startX */}
            {sc1Phase >= 1 && (
              <line
                x1={startX - 42}
                y1={startY + 56}
                x2={startX + 42}
                y2={startY - 56}
                stroke="#e11d48"
                strokeWidth="3"
                strokeDasharray="6 4"
              />
            )}

            {/* Current point */}
            <circle cx={startX} cy={startY} r="9" fill="#e11d48" stroke="#ffffff" strokeWidth="3" />
            <text x={startX - 48} y={startY - 12} fontSize="12" fontWeight="900" fill="#be123c" fontFamily="monospace">
              w = 4.0
            </text>

            {sc1Phase >= 2 && (
              <g>
                <rect x="242" y="22" width="136" height="28" rx="10" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2" />
                <text x="310" y="40" textAnchor="middle" fontSize="12" fontWeight="900" fill="#be123c" fontFamily="monospace">
                  slope dw = +4.0
                </text>
              </g>
            )}
          </svg>
        </div>

        <StatusPill
          text={
            sc1Phase >= 2
              ? isEn
                ? 'Positive slope -> valley is to the LEFT (-)'
                : '기울기(+) -> 골짜기는 반대쪽 왼쪽(-)'
              : isEn
                ? 'Measuring slope at current weight w'
                : '현재 가중치 w에서 접선 기울기 측정'
          }
          bg="#0f172a"
          color="#fef08a"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const moved = sc2Phase >= 1;
    const curX = moved ? nextX : startX;
    const curY = moved ? nextY : startY;

    return (
      <SceneStage stageKey={`ai-grad-s2-${sceneCycleKey}`} gap={10}>
        <div
          className="cm-card-rise"
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            border: '2.5px solid #10b981',
            padding: '8px 18px',
            boxShadow: '0 8px 22px rgba(15, 23, 42, 0.12)',
          }}
        >
          <svg width="420" height="175" viewBox="0 0 400 185">
            <line x1="34" y1="168" x2="375" y2="168" stroke="#94a3b8" strokeWidth="2" />
            <path d="M 55 30 Q 200 288 345 30" fill="none" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
            <circle cx="200" cy="159" r="5" fill="#10b981" />

            {/* Ghost start point */}
            <circle cx={startX} cy={startY} r="7" fill="#fda4af" stroke="#e11d48" strokeWidth="2" strokeDasharray="3 2" />

            {/* Step arrow */}
            {moved && (
              <line
                x1={startX - 10}
                y1={startY + 12}
                x2={nextX + 10}
                y2={nextY - 8}
                stroke="#059669"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            )}

            {/* Moving point */}
            <circle
              cx={curX}
              cy={curY}
              r="10"
              fill={moved ? '#059669' : '#e11d48'}
              stroke="#ffffff"
              strokeWidth="3"
              style={{ transition: 'cx 0.65s ease, cy 0.65s ease' }}
            />
            <text
              x={moved ? nextX - 38 : startX - 32}
              y={moved ? nextY - 16 : startY - 16}
              fontSize="12"
              fontWeight="900"
              fill={moved ? '#047857' : '#be123c'}
              fontFamily="monospace"
            >
              {moved ? 'w = 3.6' : 'w = 4.0'}
            </text>
          </svg>
        </div>

        <div
          className={sc2Phase >= 2 ? 'cm-bubble-pop' : undefined}
          style={{
            padding: '10px 20px',
            borderRadius: '14px',
            background: '#0f172a',
            color: '#ffffff',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.98rem',
            fontWeight: 900,
          }}
        >
          {renderPyCode('w = 4.0 - 0.1 * 4.0  # 3.6', true)}
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`ai-grad-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          padding: '12px 26px',
          borderRadius: '18px',
          background: '#0f172a',
          color: '#fef08a',
          fontFamily: 'var(--font-mono)',
          fontSize: '1.42rem',
          fontWeight: 900,
          border: '2.5px solid #2563eb',
        }}
      >
        w = w - lr * dw
      </div>

      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        {[
          {
            sym: '-',
            title: isEn ? 'Opposite Sign' : '기울기 반대 방향',
            desc: isEn ? 'Move downhill' : '손실이 줄어드는 쪽',
            color: '#e11d48',
          },
          {
            sym: 'lr',
            title: isEn ? 'Learning Rate' : '학습률 (보폭)',
            desc: isEn ? 'Step size control' : '한 번에 이동할 크기',
            color: '#2563eb',
          },
          {
            sym: 'dw',
            title: isEn ? 'Gradient' : '기울기',
            desc: isEn ? 'Current slope' : '현재 위치의 경사도',
            color: '#059669',
          },
        ].map((item, idx) => (
          <div
            key={item.sym}
            className={sc3Phase >= idx ? 'cm-bubble-pop' : undefined}
            style={{
              width: '180px',
              borderRadius: '16px',
              background: '#ffffff',
              border: `2.5px solid ${item.color}`,
              padding: '12px',
              textAlign: 'center',
              boxShadow: '0 8px 18px rgba(15, 23, 42, 0.12)',
              opacity: sc3Phase >= idx ? 1 : 0.35,
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 900, color: item.color }}>
              {item.sym}
            </div>
            <div style={{ fontSize: '0.88rem', fontWeight: 900, color: '#0f172a', marginTop: '4px' }}>
              {item.title}
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', marginTop: '2px' }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 4. Lv.9 — AiEpochLoopConceptScene (Epoch Gradient Descent Training Loop)
 * ========================================================================== */
const AI_EPOCH_TILES = ['E', 'P', 'O', 'C', 'H'];

export function AiEpochLoopConceptScene({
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
          badge: '4-STEP',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Every epoch repeats Predict -> Loss -> Grad -> Update!'
            : '매 에포크마다 예측 -> 손실 -> 기울기 -> 갱신을 반복해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: 'EPOCH 1-3',
          badgeBg: '#059669',
          speech: isEn
            ? 'Watch the point roll down to the bottom as epochs run!'
            : '에포크가 돌수록 점이 손실 바닥으로 점점 내려가요!',
        },
        transition: 'iris',
        irisColor: '#10B981',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'LOOP',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Repeating this 4-step loop is how AI learns!'
            : '이 4단계 학습 루프의 반복이 바로 인공지능 학습이에요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, AI_EPOCH_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2000 ? 1 : sceneLocalMs < 3000 ? 2 : 3;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    sfx.pop(520 + p * 70);
  });

  const sc2Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p < 2) sfx.pop(580 + p * 90);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else if (p === 1) sfx.pop(660);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={AI_EPOCH_TILES} cycleKey={sceneCycleKey} />;
  }

  const loopSteps = [
    { num: '1', title: isEn ? 'Predict' : '예측', code: 'y_hat = x * w', color: '#2563eb' },
    { num: '2', title: isEn ? 'Loss' : '손실', code: 'err = y_hat - y', color: '#e11d48' },
    { num: '3', title: isEn ? 'Grad' : '기울기', code: 'dw = 2 * x * err', color: '#d97706' },
    { num: '4', title: isEn ? 'Update' : '갱신', code: 'w = w - lr * dw', color: '#059669' },
  ];

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`ai-epoch-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
          {loopSteps.map((st, idx) => {
            const active = sc1Phase === idx;
            const done = sc1Phase > idx;
            return (
              <React.Fragment key={st.num}>
                <div
                  className={active ? 'cm-zoom-ring' : 'cm-card-rise'}
                  style={{
                    width: '142px',
                    borderRadius: '14px',
                    background: active ? st.color : '#ffffff',
                    color: active ? '#ffffff' : '#0f172a',
                    border: `2.5px solid ${st.color}`,
                    padding: '10px 8px',
                    textAlign: 'center',
                    boxShadow: '0 6px 16px rgba(15, 23, 42, 0.12)',
                    opacity: active || done ? 1 : 0.45,
                  }}
                >
                  <div style={{ fontSize: '0.72rem', fontWeight: 900, opacity: 0.85 }}>STEP {st.num}</div>
                  <div style={{ fontSize: '1.02rem', fontWeight: 900, marginTop: '2px' }}>{st.title}</div>
                  <div
                    style={{
                      marginTop: '6px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '3px 5px',
                      borderRadius: '6px',
                      background: active ? 'rgba(15,23,42,0.25)' : '#f1f5f9',
                      color: active ? '#fef08a' : '#334155',
                    }}
                  >
                    {st.code}
                  </div>
                </div>
                {idx < 3 && (
                  <span style={{ fontWeight: 900, fontSize: '1.1rem', color: '#64748b' }}>-&gt;</span>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <StatusPill
          text={isEn ? 'for epoch in range(epochs): repeat all 4 steps' : 'for epoch in range(epochs): 4단계를 반복'}
          bg="#0f172a"
          color="#4ade80"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const epochs = [
      { ep: 1, x: 318, y: 66, loss: '9.00', bar: 92 },
      { ep: 2, x: 262, y: 126, loss: '3.24', bar: 42 },
      { ep: 3, x: 214, y: 156, loss: '0.64', bar: 14 },
    ];
    const cur = epochs[sc2Phase];

    return (
      <SceneStage stageKey={`ai-epoch-s2-${sceneCycleKey}`} gap={10}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', justifyContent: 'center' }}>
          <div
            className="cm-card-rise"
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              border: '2.5px solid #cbd5e1',
              padding: '8px 12px',
            }}
          >
            <svg width="360" height="180" viewBox="0 0 380 185">
              <line x1="28" y1="168" x2="360" y2="168" stroke="#94a3b8" strokeWidth="2" />
              <path d="M 50 28 Q 200 288 350 28" fill="none" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />

              {epochs.map((pt, idx) => (
                <circle
                  key={pt.ep}
                  cx={pt.x}
                  cy={pt.y}
                  r={idx === sc2Phase ? 10 : 5}
                  fill={idx <= sc2Phase ? (idx === 2 ? '#059669' : '#f59e0b') : '#cbd5e1'}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                />
              ))}

              <text x={cur.x - 24} y={cur.y - 15} fontSize="12" fontWeight="900" fill="#0f172a" fontFamily="monospace">
                Ep {cur.ep}
              </text>
            </svg>
          </div>

          <div
            className="cm-card-rise"
            style={{
              width: '180px',
              background: '#0f172a',
              borderRadius: '16px',
              padding: '14px',
              color: '#ffffff',
              fontFamily: 'var(--font-mono)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ fontSize: '0.82rem', fontWeight: 900, color: '#38bdf8' }}>
              EPOCH {cur.ep} / 3
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>
                loss = {cur.loss}
              </div>
              <div style={{ height: '14px', borderRadius: '999px', background: '#1e293b', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${cur.bar}%`,
                    height: '100%',
                    borderRadius: '999px',
                    background: sc2Phase === 2 ? '#4ade80' : '#f59e0b',
                    transition: 'width 0.5s ease',
                  }}
                />
              </div>
            </div>
            <div style={{ fontSize: '0.74rem', color: '#4ade80', fontWeight: 800 }}>
              {sc2Phase === 2
                ? isEn
                  ? 'Near minimum!'
                  : '바닥(최솟값) 도달!'
                : isEn
                  ? 'Loss decreasing...'
                  : '손실 감소 중...'}
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`ai-epoch-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '10px',
          width: '490px',
        }}
      >
        {loopSteps.map((st, idx) => (
          <div
            key={st.num}
            className={sc3Phase >= Math.min(idx, 2) ? 'cm-bubble-pop' : undefined}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: '#ffffff',
              borderRadius: '14px',
              border: `2.5px solid ${st.color}`,
              padding: '10px 14px',
              boxShadow: '0 6px 14px rgba(15, 23, 42, 0.1)',
            }}
          >
            <div
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '999px',
                background: st.color,
                color: '#ffffff',
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {st.num}
            </div>
            <div>
              <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#0f172a' }}>{st.title}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 800, color: '#64748b' }}>
                {st.code}
              </div>
            </div>
          </div>
        ))}
      </div>

      <StatusPill
        text={isEn ? 'Repeat 1 -> 2 -> 3 -> 4 every Epoch' : '1 -> 2 -> 3 -> 4 순환 반복 = 경사 하강 학습'}
        bg="#0f172a"
        color="#fef08a"
        pulse={sc3Phase >= 2}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 5. Lv.11 — AiSigmoidConceptScene (Sigmoid & Binary Classification Boundary)
 * ========================================================================== */
const AI_SIGMO_TILES = ['S', 'I', 'G', 'M', 'O'];

export function AiSigmoidConceptScene({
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
          badge: '0 ~ 1',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Sigmoid squashes any score z into a 0 to 1 probability!'
            : '시그모이드는 어떤 점수 z도 0~1 사이 확률로 압축해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'happy',
          badge: '>= 0.5',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'At 0.5 boundary: >= 0.5 predicts 1, below predicts 0!'
            : '0.5 기준선 이상이면 1, 미만이면 0으로 이진 분류해요!',
        },
        transition: 'iris',
        irisColor: '#8B5CF6',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: '0 or 1',
          badgeBg: '#059669',
          speech: isEn
            ? 'Score -> Sigmoid(0~1) -> 0.5 threshold makes binary AI!'
            : '점수 -> 확률(0~1) -> 0.5 기준 분류가 로지스틱 분류의 핵심이에요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, AI_SIGMO_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    sfx.pop(540 + p * 90);
  });

  const sc2Phase = sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(660);
    else if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else if (p === 1) sfx.pop(660);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={AI_SIGMO_TILES} cycleKey={sceneCycleKey} />;
  }

  // S-curve SVG: x in [50..350] (center 200), y=30 (p=1.0), y=95 (p=0.5), y=160 (p=0.0)
  const samples = [
    { z: '-2.0', p: '0.12', cx: 120, cy: 144, color: '#64748b' },
    { z: '0.0', p: '0.50', cx: 200, cy: 95, color: '#f59e0b' },
    { z: '+2.0', p: '0.88', cx: 280, cy: 46, color: '#059669' },
  ];

  if (sceneIndex === 1) {
    const cur = samples[sc1Phase];
    return (
      <SceneStage stageKey={`ai-sig-s1-${sceneCycleKey}`} gap={10}>
        <div
          className="cm-card-rise"
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            border: '2.5px solid #cbd5e1',
            padding: '8px 18px',
          }}
        >
          <svg width="420" height="182" viewBox="0 0 400 185">
            {/* Axes */}
            <line x1="40" y1="160" x2="365" y2="160" stroke="#94a3b8" strokeWidth="2" />
            <line x1="200" y1="20" x2="200" y2="168" stroke="#cbd5e1" strokeWidth="2" />
            <line x1="40" y1="30" x2="365" y2="30" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="40" y1="95" x2="365" y2="95" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />

            <text x="12" y="34" fontSize="11" fontWeight="800" fill="#475569" fontFamily="monospace">1.0</text>
            <text x="12" y="99" fontSize="11" fontWeight="800" fill="#475569" fontFamily="monospace">0.5</text>
            <text x="12" y="164" fontSize="11" fontWeight="800" fill="#475569" fontFamily="monospace">0.0</text>

            {/* Sigmoid S-curve */}
            <path
              d="M 55 156 C 145 156, 165 95, 200 95 C 235 95, 255 34, 345 34"
              fill="none"
              stroke="#2563eb"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Active dot */}
            <circle cx={cur.cx} cy={cur.cy} r="10" fill={cur.color} stroke="#ffffff" strokeWidth="3" />
            <text x={cur.cx - 34} y={cur.cy - 15} fontSize="12" fontWeight="900" fill={cur.color} fontFamily="monospace">
              z={cur.z} -&gt; {cur.p}
            </text>
          </svg>
        </div>

        <StatusPill text="p = 1 / (1 + np.exp(-z))" bg="#0f172a" color="#38bdf8" />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`ai-sig-s2-${sceneCycleKey}`} gap={10}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#ffffff', borderRadius: '16px', border: '2.5px solid #7c3aed', padding: '8px 12px' }}>
            <svg width="310" height="175" viewBox="0 0 340 180">
              {/* Threshold 0.5 line */}
              <line x1="30" y1="92" x2="320" y2="92" stroke="#f59e0b" strokeWidth="3" strokeDasharray="6 4" />
              <text x="242" y="84" fontSize="11" fontWeight="900" fill="#d97706" fontFamily="monospace">
                threshold 0.5
              </text>

              <path
                d="M 40 152 C 120 152, 140 92, 175 92 C 210 92, 230 32, 310 32"
                fill="none"
                stroke="#2563eb"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* High point -> Class 1 */}
              {sc2Phase >= 1 && (
                <g>
                  <circle cx="245" cy="44" r="9" fill="#059669" stroke="#ffffff" strokeWidth="2.5" />
                  <text x="206" y="25" fontSize="12" fontWeight="900" fill="#059669" fontFamily="monospace">
                    0.88 -&gt; 1
                  </text>
                </g>
              )}

              {/* Low point -> Class 0 */}
              {sc2Phase >= 2 && (
                <g>
                  <circle cx="105" cy="140" r="9" fill="#64748b" stroke="#ffffff" strokeWidth="2.5" />
                  <text x="58" y="168" fontSize="12" fontWeight="900" fill="#475569" fontFamily="monospace">
                    0.12 -&gt; 0
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '220px' }}>
            <div
              className={sc2Phase >= 1 ? 'cm-bubble-pop' : undefined}
              style={{
                padding: '10px 14px',
                borderRadius: '14px',
                background: '#dcfce7',
                border: '2px solid #059669',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                color: '#065f46',
                opacity: sc2Phase >= 1 ? 1 : 0.4,
              }}
            >
              p &gt;= 0.5  =&gt;  Class 1
            </div>
            <div
              className={sc2Phase >= 2 ? 'cm-bubble-pop' : undefined}
              style={{
                padding: '10px 14px',
                borderRadius: '14px',
                background: '#f1f5f9',
                border: '2px solid #64748b',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                color: '#334155',
                opacity: sc2Phase >= 2 ? 1 : 0.4,
              }}
            >
              p &lt; 0.5   =&gt;  Class 0
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`ai-sig-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
        {[
          {
            top: 'Score z',
            sub: isEn ? 'Any real number' : '임의의 실수 점수',
            color: '#2563eb',
          },
          {
            top: 'Sigmoid (0~1)',
            sub: isEn ? 'Probability p' : '0~1 확률 변환',
            color: '#7c3aed',
          },
          {
            top: 'p >= 0.5 ?',
            sub: isEn ? 'Binary 1 or 0' : '0.5 기준 이진 분류',
            color: '#059669',
          },
        ].map((box, idx) => (
          <React.Fragment key={box.top}>
            <div
              className={sc3Phase >= idx ? 'cm-bubble-pop' : undefined}
              style={{
                width: '176px',
                borderRadius: '16px',
                background: '#ffffff',
                border: `2.5px solid ${box.color}`,
                padding: '14px 10px',
                textAlign: 'center',
                boxShadow: '0 8px 18px rgba(15, 23, 42, 0.12)',
                opacity: sc3Phase >= idx ? 1 : 0.35,
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 900, color: box.color }}>
                {box.top}
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#334155', marginTop: '6px' }}>
                {box.sub}
              </div>
            </div>
            {idx < 2 && <span style={{ fontWeight: 900, fontSize: '1.2rem', color: '#64748b' }}>-&gt;</span>}
          </React.Fragment>
        ))}
      </div>

      <StatusPill text="pred = 1 if p >= 0.5 else 0" bg="#0f172a" color="#4ade80" pulse={sc3Phase >= 2} />
    </SceneStage>
  );
}

/* ============================================================================
 * 6. Lv.15 — AiSoftmaxConceptScene (Softmax Multi-Class Probabilities)
 * ========================================================================== */
const AI_SOFT_TILES = ['S', 'O', 'F', 'T'];

export function AiSoftmaxConceptScene({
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
          badge: 'SUM = 1.0',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Softmax turns raw scores into probabilities summing to 1.0!'
            : 'Softmax는 클래스 점수를 합이 1.0(100%)인 확률로 바꿔요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: 'argmax',
          badgeBg: '#059669',
          speech: isEn
            ? 'argmax picks the class index with the highest probability!'
            : 'argmax로 확률이 가장 높은 클래스를 최종 선택해요!',
        },
        transition: 'iris',
        irisColor: '#10B981',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'MULTI-CLASS',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Scores -> Sum-1.0 Probs -> argmax solves multi-class AI!'
            : '점수 -> 합 1.0 확률 분포 -> argmax 선택 3단계로 다중 분류해요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, AI_SOFT_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    else if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(660);
    else if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else if (p === 1) sfx.pop(660);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={AI_SOFT_TILES} cycleKey={sceneCycleKey} />;
  }

  const classes = [
    { name: 'Class 0', score: '2.0', scoreH: 108, prob: '0.66', pct: '66%', probH: 122, color: '#2563eb' },
    { name: 'Class 1', score: '1.0', scoreH: 62, prob: '0.24', pct: '24%', probH: 52, color: '#7c3aed' },
    { name: 'Class 2', score: '0.1', scoreH: 24, prob: '0.10', pct: '10%', probH: 24, color: '#0ea5e9' },
  ];

  if (sceneIndex === 1) {
    const converted = sc1Phase >= 1;
    return (
      <SceneStage stageKey={`ai-soft-s1-${sceneCycleKey}`} gap={12}>
        <div
          className="cm-card-rise"
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: '26px',
            height: '176px',
            padding: '16px 32px 12px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '2.5px solid #cbd5e1',
          }}
        >
          {classes.map((c) => (
            <div key={c.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 900, color: c.color }}>
                {converted ? `${c.prob} (${c.pct})` : c.score}
              </div>
              <div
                style={{
                  width: '74px',
                  height: `${converted ? c.probH : c.scoreH}px`,
                  borderRadius: '12px 12px 4px 4px',
                  background: c.color,
                  transition: 'height 0.55s ease',
                }}
              />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 900, color: '#334155' }}>
                {c.name}
              </div>
            </div>
          ))}
        </div>

        <StatusPill
          text={converted ? '0.66 + 0.24 + 0.10 = 1.00 (100%)' : 'scores = [2.0, 1.0, 0.1]'}
          bg={sc1Phase >= 2 ? '#059669' : '#0f172a'}
          color="#ffffff"
          pulse={sc1Phase >= 2}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const picked = sc2Phase >= 1;
    return (
      <SceneStage stageKey={`ai-soft-s2-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '24px', justifyContent: 'center' }}>
          {classes.map((c, idx) => {
            const isMax = idx === 0 && picked;
            return (
              <div
                key={c.name}
                className={isMax ? 'cm-zoom-ring' : 'cm-card-rise'}
                style={{
                  width: '132px',
                  borderRadius: '16px',
                  background: isMax ? '#ecfdf5' : '#ffffff',
                  border: isMax ? '3px solid #059669' : '2px solid #cbd5e1',
                  padding: '12px',
                  textAlign: 'center',
                  opacity: picked && idx !== 0 ? 0.5 : 1,
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 900, color: '#64748b' }}>
                  idx {idx}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.35rem', fontWeight: 900, color: isMax ? '#059669' : '#0f172a', margin: '4px 0' }}>
                  {c.pct}
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: isMax ? '#047857' : '#94a3b8' }}>
                  {isMax ? (isEn ? 'BEST PICK' : '최종 선택') : c.name}
                </div>
              </div>
            );
          })}
        </div>

        <CodeCard
          lines={['probs = softmax([2.0, 1.0, 0.1])', 'pred = int(np.argmax(probs))  # 0']}
          highlightLine={sc2Phase >= 2 ? 1 : 0}
          minWidth={380}
          fontSize="0.94rem"
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`ai-soft-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
        {[
          {
            step: '1',
            title: isEn ? 'Raw Scores' : '클래스 점수',
            code: '[2.0, 1.0, 0.1]',
            color: '#2563eb',
          },
          {
            step: '2',
            title: isEn ? 'Softmax (Sum=1)' : '합 1.0 확률 분포',
            code: '[0.66, 0.24, 0.10]',
            color: '#7c3aed',
          },
          {
            step: '3',
            title: isEn ? 'argmax Pick' : '최대 확률 선택',
            code: 'argmax -> 0',
            color: '#059669',
          },
        ].map((item, idx) => (
          <React.Fragment key={item.step}>
            <div
              className={sc3Phase >= idx ? 'cm-bubble-pop' : undefined}
              style={{
                width: '178px',
                borderRadius: '16px',
                background: '#ffffff',
                border: `2.5px solid ${item.color}`,
                padding: '12px 10px',
                textAlign: 'center',
                boxShadow: '0 8px 18px rgba(15, 23, 42, 0.12)',
                opacity: sc3Phase >= idx ? 1 : 0.35,
              }}
            >
              <div style={{ fontSize: '0.72rem', fontWeight: 900, color: item.color }}>STEP {item.step}</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 900, color: '#0f172a', marginTop: '3px' }}>
                {item.title}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 800, color: '#475569', marginTop: '6px' }}>
                {item.code}
              </div>
            </div>
            {idx < 2 && <span style={{ fontWeight: 900, fontSize: '1.15rem', color: '#64748b' }}>-&gt;</span>}
          </React.Fragment>
        ))}
      </div>

      <StatusPill
        text={isEn ? 'Softmax + argmax = Multi-Class Prediction' : 'Softmax + argmax = 다중 클래스 최종 예측'}
        bg="#0f172a"
        color="#fef08a"
        pulse={sc3Phase >= 2}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 7. Lv.16 — AiMlpForwardConceptScene (2-Layer MLP Forward Pass)
 * ========================================================================== */
const AI_MLP_TILES = ['M', 'L', 'P'];

export function AiMlpForwardConceptScene({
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
          badge: 'W1 + ReLU',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Hidden layer multiplies W1, then ReLU clips negatives to 0!'
            : '은닉층에서 W1을 곱하고 ReLU로 음수를 0으로 잘라요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'happy',
          badge: 'W2 -> OUT',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Active hidden signals flow through W2 to infer the class!'
            : '살아남은 은닉 신호가 W2를 거쳐 최종 클래스를 추론해요!',
        },
        transition: 'iris',
        irisColor: '#8B5CF6',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: '2-LAYER MLP',
          badgeBg: '#059669',
          speech: isEn
            ? 'Input -> Linear+ReLU -> Linear -> Output is a 2-layer MLP!'
            : '입력 -> 선형+ReLU -> 선형 -> 출력이 2층 신경망 순전파예요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, AI_MLP_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    else if (p === 2) sfx.pop(720);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(640);
    else if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else if (p === 1) sfx.pop(660);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={AI_MLP_TILES} cycleKey={sceneCycleKey} />;
  }

  // Node positions in 440x185 SVG
  const inNodes = [
    { x: 65, y: 60, label: 'x1' },
    { x: 65, y: 125, label: 'x2' },
  ];
  const hidNodes = [
    { x: 220, y: 36, pre: '+1.8', post: '1.8', clipped: false },
    { x: 220, y: 92, pre: '-0.6', post: '0.0', clipped: true },
    { x: 220, y: 148, pre: '+0.9', post: '0.9', clipped: false },
  ];
  const outNodes = [
    { x: 375, y: 60, label: 'C0', score: '0.25', win: false },
    { x: 375, y: 125, label: 'C1', score: '0.75', win: true },
  ];

  if (sceneIndex === 1) {
    const reluOn = sc1Phase >= 2;
    return (
      <SceneStage stageKey={`ai-mlp-s1-${sceneCycleKey}`} gap={10}>
        <div
          className="cm-card-rise"
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            border: '2.5px solid #cbd5e1',
            padding: '8px 18px',
          }}
        >
          <svg width="440" height="184" viewBox="0 0 440 184">
            {/* W1 edges */}
            {inNodes.map((n1, i) =>
              hidNodes.map((n2, j) => (
                <line
                  key={`${i}-${j}`}
                  x1={n1.x}
                  y1={n1.y}
                  x2={n2.x}
                  y2={n2.y}
                  stroke={sc1Phase >= 1 ? '#60a5fa' : '#e2e8f0'}
                  strokeWidth={sc1Phase >= 1 ? 2.5 : 1.5}
                />
              ))
            )}
            {/* W2 dim edges */}
            {hidNodes.map((n1, i) =>
              outNodes.map((n2, j) => (
                <line key={`o-${i}-${j}`} x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y} stroke="#f1f5f9" strokeWidth="1.5" />
              ))
            )}

            {/* Layer labels */}
            <text x="65" y="175" textAnchor="middle" fontSize="11" fontWeight="900" fill="#2563eb" fontFamily="monospace">Input</text>
            <text x="220" y="175" textAnchor="middle" fontSize="11" fontWeight="900" fill="#7c3aed" fontFamily="monospace">Hidden (ReLU)</text>
            <text x="375" y="175" textAnchor="middle" fontSize="11" fontWeight="900" fill="#94a3b8" fontFamily="monospace">Output</text>

            {/* Input nodes */}
            {inNodes.map((n) => (
              <g key={n.label}>
                <circle cx={n.x} cy={n.y} r="18" fill="#2563eb" />
                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="900" fill="#ffffff" fontFamily="monospace">
                  {n.label}
                </text>
              </g>
            ))}

            {/* Hidden nodes */}
            {hidNodes.map((n, idx) => {
              const isClipped = reluOn && n.clipped;
              return (
                <g key={idx}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="20"
                    fill={isClipped ? '#cbd5e1' : sc1Phase >= 1 ? '#7c3aed' : '#e2e8f0'}
                    stroke={isClipped ? '#ef4444' : '#ffffff'}
                    strokeWidth={isClipped ? 2.5 : 2}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="900"
                    fill={isClipped ? '#475569' : sc1Phase >= 1 ? '#ffffff' : '#64748b'}
                    fontFamily="monospace"
                  >
                    {sc1Phase === 0 ? '?' : reluOn ? n.post : n.pre}
                  </text>
                </g>
              );
            })}

            {/* Output dim nodes */}
            {outNodes.map((n) => (
              <circle key={n.label} cx={n.x} cy={n.y} r="16" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
            ))}
          </svg>
        </div>

        <StatusPill
          text={reluOn ? 'ReLU(-0.6) -> 0.0 (negative clipped!)' : 'h = np.maximum(0, x @ W1 + b1)'}
          bg="#0f172a"
          color={reluOn ? '#fef08a' : '#38bdf8'}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const outActive = sc2Phase >= 1;
    const winPicked = sc2Phase >= 2;
    return (
      <SceneStage stageKey={`ai-mlp-s2-${sceneCycleKey}`} gap={10}>
        <div
          className="cm-card-rise"
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            border: '2.5px solid #7c3aed',
            padding: '8px 18px',
          }}
        >
          <svg width="440" height="184" viewBox="0 0 440 184">
            {/* W1 dim edges */}
            {inNodes.map((n1, i) =>
              hidNodes.map((n2, j) => (
                <line key={`i-${i}-${j}`} x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y} stroke="#e2e8f0" strokeWidth="1.5" />
              ))
            )}
            {/* W2 edges (active only from non-zero hidden nodes) */}
            {hidNodes.map((n1, i) =>
              outNodes.map((n2, j) => (
                <line
                  key={`o-${i}-${j}`}
                  x1={n1.x}
                  y1={n1.y}
                  x2={n2.x}
                  y2={n2.y}
                  stroke={n1.clipped ? '#e2e8f0' : outActive ? '#8b5cf6' : '#cbd5e1'}
                  strokeWidth={n1.clipped ? 1.2 : outActive ? 2.8 : 1.5}
                  strokeDasharray={n1.clipped ? '4 4' : undefined}
                />
              ))
            )}

            <text x="65" y="175" textAnchor="middle" fontSize="11" fontWeight="900" fill="#94a3b8" fontFamily="monospace">Input</text>
            <text x="220" y="175" textAnchor="middle" fontSize="11" fontWeight="900" fill="#7c3aed" fontFamily="monospace">Hidden</text>
            <text x="375" y="175" textAnchor="middle" fontSize="11" fontWeight="900" fill="#059669" fontFamily="monospace">Output (W2)</text>

            {inNodes.map((n) => (
              <circle key={n.label} cx={n.x} cy={n.y} r="16" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2" />
            ))}

            {hidNodes.map((n, idx) => (
              <g key={idx}>
                <circle cx={n.x} cy={n.y} r="19" fill={n.clipped ? '#cbd5e1' : '#7c3aed'} />
                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="900" fill={n.clipped ? '#475569' : '#ffffff'} fontFamily="monospace">
                  {n.post}
                </text>
              </g>
            ))}

            {outNodes.map((n) => {
              const highlight = winPicked && n.win;
              return (
                <g key={n.label}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={highlight ? 22 : 19}
                    fill={highlight ? '#059669' : outActive ? '#1e293b' : '#e2e8f0'}
                    stroke={highlight ? '#f59e0b' : '#ffffff'}
                    strokeWidth={highlight ? 3.5 : 2}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="900"
                    fill={outActive ? '#ffffff' : '#64748b'}
                    fontFamily="monospace"
                  >
                    {outActive ? n.score : n.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <StatusPill
          text={winPicked ? 'z = h @ W2 + b2  ->  Class 1 (0.75)' : 'Forwarding hidden signal through W2...'}
          bg={winPicked ? '#059669' : '#0f172a'}
          color="#ffffff"
          pulse={winPicked}
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`ai-mlp-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
        {[
          { label: 'Input', sub: 'x', color: '#2563eb' },
          { label: 'Linear+ReLU', sub: 'W1, b1', color: '#7c3aed' },
          { label: 'Linear', sub: 'W2, b2', color: '#d97706' },
          { label: 'Output', sub: 'class', color: '#059669' },
        ].map((stage, idx) => (
          <React.Fragment key={stage.label}>
            <div
              className={sc3Phase >= Math.min(idx, 2) ? 'cm-bubble-pop' : undefined}
              style={{
                width: '132px',
                borderRadius: '14px',
                background: '#ffffff',
                border: `2.5px solid ${stage.color}`,
                padding: '10px 8px',
                textAlign: 'center',
                boxShadow: '0 6px 14px rgba(15, 23, 42, 0.12)',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', fontWeight: 900, color: stage.color }}>
                {stage.label}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 800, color: '#64748b', marginTop: '4px' }}>
                {stage.sub}
              </div>
            </div>
            {idx < 3 && <span style={{ fontWeight: 900, color: '#64748b' }}>-&gt;</span>}
          </React.Fragment>
        ))}
      </div>

      <CodeCard
        lines={['h = np.maximum(0, x @ W1 + b1)', 'z = h @ W2 + b2']}
        dark
        minWidth={370}
        fontSize="0.95rem"
      />
    </SceneStage>
  );
}
