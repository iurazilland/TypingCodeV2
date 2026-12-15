'use client';

import React, { useMemo } from 'react';
import {
  CodeCard,
  KineticTitleStage,
  SceneStage,
  StatusPill,
  usePhaseSfx,
  useSceneEntry,
  type ConceptSceneProps,
} from './ConceptScenePrimitives';
import type { ConceptSceneState } from './registry';

/* ============================================================================
 * 1. DlBackpropConceptScene (Lv.1: Computational Graph & Backpropagation)
 * ============================================================================ */

const GRAPH_TILES = ['G', 'R', 'A', 'P', 'H'];

function GraphOpNode({
  op,
  val,
  grad,
  active,
  mode,
}: {
  op: string;
  val: string;
  grad?: string;
  active: boolean;
  mode: 'fwd' | 'bwd';
}) {
  const borderColor = mode === 'fwd' ? '#0284c7' : '#e11d48';
  return (
    <div
      className={active ? 'cm-zoom-ring' : 'cm-bubble-pop'}
      style={{
        width: '78px',
        borderRadius: '16px',
        background: '#ffffff',
        border: `3px solid ${active ? '#F4C427' : borderColor}`,
        boxShadow: active
          ? '0 0 0 5px rgba(244,196,39,0.38), 0 8px 18px rgba(15,23,42,0.18)'
          : '0 6px 14px rgba(15,23,42,0.14)',
        textAlign: 'center',
        padding: '6px 4px',
        fontFamily: 'var(--font-mono)',
      }}
    >
      <div style={{ fontSize: '1.25rem', fontWeight: 900, color: borderColor, lineHeight: 1.1 }}>{op}</div>
      <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>{val}</div>
      {grad && (
        <div
          style={{
            marginTop: '3px',
            padding: '1px 4px',
            borderRadius: '6px',
            background: '#ffe4e6',
            color: '#be123c',
            fontSize: '0.72rem',
            fontWeight: 900,
          }}
        >
          {grad}
        </div>
      )}
    </div>
  );
}

export function DlBackpropConceptScene({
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
        bgColor: '#0284C7',
        mascot: {
          mood: 'happy',
          badge: 'FWD ->',
          badgeBg: '#0369a1',
          speech: isEn
            ? 'Forward pass computes values from left to right!'
            : '순전파는 왼쪽에서 오른쪽으로 값을 계산해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#E11D48',
        mascot: {
          mood: 'happy',
          badge: '<- BWD',
          badgeBg: '#9f1239',
          speech: isEn
            ? 'Backprop flows right to left; multiply swaps inputs!'
            : '역전파는 기울기를 역류시키며 곱셈에서 반대편 값을 곱해요!',
        },
        transition: 'iris',
        irisColor: '#E11D48',
      },
      {
        bgColor: '#7C3AED',
        mascot: {
          mood: 'happy',
          badge: 'GRAPH',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Forward computes output; backward delivers gradients!'
            : '순전파로 값을 구하고 역전파로 기울기를 전달해요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, GRAPH_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p < 2) sfx.pop(500 + p * 80);
    else sfx.ding([523, 659, 784]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p < 2) sfx.pop(660 - p * 80);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : 1;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={GRAPH_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`dl-backprop-1-${sceneCycleKey}`} gap={14}>
        <CodeCard
          lines={['z = x * y      # 3 * 4 = 12', 'out = z + b    # 12 + 2 = 14']}
          highlightLine={sc1Phase === 0 ? -1 : sc1Phase === 1 ? 0 : 1}
          minWidth={350}
          fontSize="0.98rem"
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <StatusPill text="x = 3" bg="#0f172a" color="#38bdf8" pulse={sc1Phase === 0} />
            <StatusPill text="y = 4" bg="#0f172a" color="#34d399" pulse={sc1Phase === 0} />
          </div>
          <span style={{ color: '#ffffff', fontWeight: 900, fontSize: '1.3rem' }}>→</span>
          <GraphOpNode op="*" val={sc1Phase >= 1 ? 'z = 12' : 'z = ?'} active={sc1Phase === 1} mode="fwd" />
          <span style={{ color: '#ffffff', fontWeight: 900, fontSize: '1.3rem' }}>→</span>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <GraphOpNode op="+" val={sc1Phase >= 2 ? 'out = 14' : 'out = ?'} active={sc1Phase === 2} mode="fwd" />
            <span
              style={{
                padding: '2px 10px',
                borderRadius: '999px',
                background: 'rgba(15,23,42,0.85)',
                color: '#fef08a',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                fontWeight: 800,
              }}
            >
              b = 2
            </span>
          </div>
          <span style={{ color: '#ffffff', fontWeight: 900, fontSize: '1.3rem' }}>→</span>
          <StatusPill
            text={sc1Phase >= 2 ? 'out = 14' : '...'}
            bg={sc1Phase >= 2 ? '#10b981' : '#334155'}
            color="#ffffff"
            pulse={sc1Phase === 2}
          />
        </div>

        <StatusPill
          text={isEn ? 'Forward: Values flow left -> right' : '순전파: 값이 왼쪽 -> 오른쪽으로 계산'}
          bg="#0f172a"
          color="#bae6fd"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`dl-backprop-2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <StatusPill
              text={sc2Phase >= 2 ? 'dx = 1 * 4 = 4' : 'x = 3'}
              bg={sc2Phase >= 2 ? '#be123c' : '#0f172a'}
              color={sc2Phase >= 2 ? '#fef08a' : '#38bdf8'}
              pulse={sc2Phase === 2}
            />
            <StatusPill
              text={sc2Phase >= 2 ? 'dy = 1 * 3 = 3' : 'y = 4'}
              bg={sc2Phase >= 2 ? '#be123c' : '#0f172a'}
              color={sc2Phase >= 2 ? '#fef08a' : '#34d399'}
              pulse={sc2Phase === 2}
            />
          </div>
          <span style={{ color: '#fef08a', fontWeight: 900, fontSize: '1.35rem' }}>←</span>
          <GraphOpNode
            op="*"
            val="x=3, y=4"
            grad={sc2Phase >= 1 ? 'dz = 1.0' : undefined}
            active={sc2Phase === 2}
            mode="bwd"
          />
          <span style={{ color: '#fef08a', fontWeight: 900, fontSize: '1.35rem' }}>←</span>
          <GraphOpNode
            op="+"
            val="pass grad"
            grad={sc2Phase >= 1 ? 'db = 1.0' : undefined}
            active={sc2Phase === 1}
            mode="bwd"
          />
          <span style={{ color: '#fef08a', fontWeight: 900, fontSize: '1.35rem' }}>←</span>
          <StatusPill text="dout = 1.0" bg="#0f172a" color="#fef08a" pulse={sc2Phase === 0} />
        </div>

        <CodeCard
          dark
          lines={[
            'dz = dout * 1       # add: pass grad as-is',
            'dx = dz * y         # mul: swap -> 1.0 * 4 = 4.0',
            'dy = dz * x         # mul: swap -> 1.0 * 3 = 3.0',
          ]}
          highlightLine={sc2Phase === 0 ? -1 : sc2Phase === 1 ? 0 : 1}
          minWidth={440}
          fontSize="0.9rem"
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`dl-backprop-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px', width: '100%', maxWidth: '610px' }}>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #0284c7',
            padding: '16px',
            boxShadow: '0 10px 22px rgba(15,23,42,0.16)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 900, color: '#0284c7' }}>
            FORWARD →
          </div>
          <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>
            {isEn ? 'Compute Output Values' : '값 계산 (왼쪽 → 오른쪽)'}
          </div>
          <div
            style={{
              marginTop: '10px',
              padding: '8px 10px',
              borderRadius: '10px',
              background: '#f0f9ff',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.84rem',
              fontWeight: 800,
              color: '#0369a1',
              lineHeight: 1.55,
            }}
          >
            x, y → z = x * y → out
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #e11d48',
            padding: '16px',
            boxShadow: '0 10px 22px rgba(15,23,42,0.16)',
            animationDelay: '0.12s',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 900, color: '#e11d48' }}>
            ← BACKWARD
          </div>
          <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>
            {isEn ? 'Deliver Gradients' : '기울기 전달 (오른쪽 → 왼쪽)'}
          </div>
          <div
            style={{
              marginTop: '10px',
              padding: '8px 10px',
              borderRadius: '10px',
              background: '#fff1f2',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.84rem',
              fontWeight: 800,
              color: '#be123c',
              lineHeight: 1.55,
            }}
          >
            + : pass | * : swap &amp; mul
          </div>
        </div>
      </div>

      <StatusPill
        text={isEn ? 'Chain Rule = Upstream Grad * Local Grad' : '연쇄 법칙 = 상위 기울기 * 국소 기울기'}
        bg="#0f172a"
        color="#fef08a"
        pulse={sc3Phase === 1}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 2. DlLinearGradConceptScene (Lv.2: Linear Layer Backprop dW, db, dX)
 * ============================================================================ */

const DELTA_TILES = ['D', 'E', 'L', 'T', 'A'];

export function DlLinearGradConceptScene({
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
        bgColor: '#2563EB',
        mascot: {
          mood: 'happy',
          badge: '3-WAY',
          badgeBg: '#1d4ed8',
          speech: isEn
            ? 'Upstream dZ splits into 3 gradients: dW, db, and dX!'
            : '상위 기울기 dZ가 선형 계층에서 dW, db, dX 세 갈래로 갈라져요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#0D9488',
        mascot: {
          mood: 'happy',
          badge: 'SHAPE',
          badgeBg: '#0f766e',
          speech: isEn
            ? 'Each gradient matches the exact shape of W, b, and X!'
            : '각 기울기는 원래 W, b, X의 행렬 크기(shape)와 정확히 일치해요!',
        },
        transition: 'iris',
        irisColor: '#0D9488',
      },
      {
        bgColor: '#6D28D9',
        mascot: {
          mood: 'happy',
          badge: 'LINEAR',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Remember the 3 linear backprop formulas: dW, db, dX!'
            : '선형 계층 역전파 3대 공식 dW, db, dX를 한눈에 기억해요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, DELTA_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2300 ? 1 : sceneLocalMs < 3500 ? 2 : 3;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p < 3) sfx.pop(480 + p * 75);
    else sfx.ding([523, 659, 784]);
  });

  const sc2Phase = sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p < 2) sfx.pop(520 + p * 85);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1000 ? 0 : 1;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={DELTA_TILES} cycleKey={sceneCycleKey} />;
  }

  const branches = [
    {
      name: 'dW',
      formula: 'X.T @ dZ',
      shape: '(D, H)',
      role: isEn ? 'Update weights' : '가중치 W 갱신',
      color: '#f59e0b',
    },
    {
      name: 'db',
      formula: 'sum(dZ, axis=0)',
      shape: '(H,)',
      role: isEn ? 'Update bias' : '편향 b 갱신',
      color: '#10b981',
    },
    {
      name: 'dX',
      formula: 'dZ @ W.T',
      shape: '(N, D)',
      role: isEn ? 'Send to prev layer' : '이전 층으로 전달',
      color: '#ec4899',
    },
  ];

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`dl-linear-1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {branches.map((b, idx) => {
              const active = sc1Phase >= idx + 1;
              return (
                <div
                  key={b.name}
                  className={sc1Phase === idx + 1 ? 'cm-zoom-ring' : 'cm-bubble-pop'}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 14px',
                    borderRadius: '12px',
                    background: active ? '#ffffff' : 'rgba(255,255,255,0.22)',
                    border: `2.5px solid ${active ? b.color : 'rgba(255,255,255,0.35)'}`,
                    minWidth: '250px',
                    fontFamily: 'var(--font-mono)',
                    opacity: active ? 1 : 0.45,
                    transition: 'all 0.22s ease',
                  }}
                >
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: '8px',
                      background: b.color,
                      color: '#ffffff',
                      fontWeight: 900,
                      fontSize: '0.88rem',
                    }}
                  >
                    {b.name}
                  </span>
                  <span style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a' }}>{b.formula}</span>
                </div>
              );
            })}
          </div>

          <span style={{ color: '#fef08a', fontWeight: 900, fontSize: '1.5rem' }}>←</span>

          <div
            style={{
              padding: '16px 14px',
              borderRadius: '16px',
              background: '#0f172a',
              border: '3px solid #F4C427',
              color: '#ffffff',
              fontFamily: 'var(--font-mono)',
              textAlign: 'center',
              minWidth: '126px',
            }}
          >
            <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 800 }}>LINEAR</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#fef08a', marginTop: '4px' }}>
              Z = X @ W + b
            </div>
          </div>

          <span style={{ color: '#fef08a', fontWeight: 900, fontSize: '1.5rem' }}>←</span>

          <StatusPill text="dZ" bg="#e11d48" color="#ffffff" pulse={sc1Phase === 0} />
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`dl-linear-2-${sceneCycleKey}`} gap={14}>
        <CodeCard
          dark
          lines={[
            'dW = X.T @ dZ               # (D, N) @ (N, H) -> (D, H)',
            'db = np.sum(dZ, axis=0)     # (N, H) -> (H,)',
            'dX = dZ @ W.T               # (N, H) @ (H, D) -> (N, D)',
          ]}
          highlightLine={sc2Phase}
          minWidth={510}
          fontSize="0.88rem"
        />

        <div style={{ display: 'flex', gap: '12px' }}>
          {branches.map((b, idx) => (
            <div
              key={b.name}
              className={sc2Phase === idx ? 'cm-zoom-ring' : undefined}
              style={{
                padding: '10px 14px',
                borderRadius: '14px',
                background: '#ffffff',
                border: `3px solid ${sc2Phase === idx ? '#F4C427' : b.color}`,
                minWidth: '165px',
                textAlign: 'center',
                opacity: sc2Phase === idx ? 1 : 0.65,
                transition: 'opacity 0.2s ease',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: '1rem', color: b.color }}>
                {b.name} {b.shape}
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155', marginTop: '4px' }}>{b.role}</div>
            </div>
          ))}
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`dl-linear-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '640px' }}>
        {branches.map((b, idx) => (
          <div
            key={b.name}
            className="cm-card-rise"
            style={{
              flex: 1,
              borderRadius: '16px',
              background: '#ffffff',
              border: `3px solid ${b.color}`,
              padding: '14px 12px',
              textAlign: 'center',
              boxShadow: '0 10px 20px rgba(15,23,42,0.16)',
              animationDelay: `${idx * 0.08}s`,
            }}
          >
            <div
              style={{
                display: 'inline-block',
                padding: '3px 12px',
                borderRadius: '999px',
                background: b.color,
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '0.96rem',
              }}
            >
              {b.name}
            </div>
            <div
              style={{
                marginTop: '10px',
                padding: '7px 6px',
                borderRadius: '10px',
                background: '#f8fafc',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '0.84rem',
                color: '#0f172a',
              }}
            >
              {b.formula}
            </div>
            <div style={{ marginTop: '8px', fontSize: '0.8rem', fontWeight: 800, color: '#475569' }}>{b.role}</div>
          </div>
        ))}
      </div>

      <StatusPill
        text={isEn ? 'Linear Backprop: Always check matrix shapes!' : '선형 역전파: dW, db, dX 모두 원래 shape과 일치!'}
        bg="#0f172a"
        color="#fef08a"
        pulse={sc3Phase === 1}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 3. DlDropoutConceptScene (Lv.8: Inverted Dropout train vs eval)
 * ============================================================================ */

const DROP_TILES = ['D', 'R', 'O', 'P'];

export function DlDropoutConceptScene({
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
        bgColor: '#EA580C',
        mascot: {
          mood: 'happy',
          badge: 'TRAIN',
          badgeBg: '#c2410c',
          speech: isEn
            ? 'In train mode, random neurons drop out and survivors scale by / p!'
            : '학습(train) 때는 일부 뉴런을 끄고, 남은 뉴런을 / p로 키워 보정해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#059669',
        mascot: {
          mood: 'happy',
          badge: 'EVAL',
          badgeBg: '#047857',
          speech: isEn
            ? 'In eval mode, 100% of neurons stay active with zero scaling!'
            : '추론(eval) 때는 모든 뉴런을 100% 그대로 통과시켜요!',
        },
        transition: 'iris',
        irisColor: '#059669',
      },
      {
        bgColor: '#4F46E5',
        mascot: {
          mood: 'happy',
          badge: 'DROPOUT',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Train masks and scales (/ p); Eval passes everything through!'
            : 'Train은 마스킹 + / p 보정, Eval은 전체 통과로 기억해요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, DROP_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    else if (p === 1) sfx.pop(420);
    else sfx.ding([523, 659, 784]);
  });

  const sc2Phase = sceneLocalMs < 1600 ? 0 : 1;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : 1;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={DROP_TILES} cycleKey={sceneCycleKey} />;
  }

  const baseVals = [2, 4, 6, 8];
  const mask = [1, 0, 1, 0];

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`dl-drop-1-${sceneCycleKey}`} gap={14}>
        <CodeCard
          lines={[
            'mask = [1, 0, 1, 0]       # keep p = 0.5',
            'out = (x * mask) / 0.5    # scale survivors x2',
          ]}
          highlightLine={sc1Phase === 0 ? -1 : sc1Phase === 1 ? 0 : 1}
          minWidth={410}
          fontSize="0.94rem"
        />

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          {baseVals.map((v, i) => {
            const dropped = sc1Phase >= 1 && mask[i] === 0;
            const scaled = sc1Phase >= 2 && mask[i] === 1;
            const displayVal = dropped ? '0' : scaled ? `${v * 2}` : `${v}`;
            return (
              <div
                key={i}
                className={scaled ? 'cm-zoom-ring' : 'cm-bubble-pop'}
                style={{
                  width: '82px',
                  height: '82px',
                  borderRadius: '50%',
                  background: dropped ? '#1e293b' : '#ffffff',
                  border: `4px solid ${dropped ? '#64748b' : scaled ? '#F4C427' : '#38bdf8'}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  opacity: dropped ? 0.5 : 1,
                  boxShadow: scaled ? '0 0 0 5px rgba(244,196,39,0.4)' : '0 6px 14px rgba(15,23,42,0.18)',
                  transition: 'all 0.25s ease',
                }}
              >
                <span style={{ fontSize: '0.68rem', fontWeight: 900, color: dropped ? '#94a3b8' : '#64748b' }}>
                  {dropped ? 'OFF' : scaled ? '/ 0.5' : `h${i}`}
                </span>
                <span style={{ fontSize: '1.25rem', fontWeight: 900, color: dropped ? '#94a3b8' : '#0f172a' }}>
                  {displayVal}
                </span>
              </div>
            );
          })}
        </div>

        <StatusPill
          text={
            sc1Phase === 0
              ? 'Input sum = 2 + 4 + 6 + 8 = 20'
              : sc1Phase === 1
                ? 'Mask [1, 0, 1, 0] -> 2 + 0 + 6 + 0 = 8'
                : 'Scale / 0.5 -> 4 + 0 + 12 + 0 = 16 (Balanced!)'
          }
          bg="#0f172a"
          color="#fef08a"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`dl-drop-2-${sceneCycleKey}`} gap={16}>
        <CodeCard
          lines={['# Eval mode: no mask, no / p scaling', 'out = x   # 100% neurons active']}
          highlightLine={1}
          minWidth={400}
          fontSize="0.96rem"
        />

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          {baseVals.map((v, i) => (
            <div
              key={i}
              className={sc2Phase === 1 ? 'cm-zoom-ring' : 'cm-bubble-pop'}
              style={{
                width: '82px',
                height: '82px',
                borderRadius: '50%',
                background: '#ffffff',
                border: '4px solid #34d399',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                boxShadow: '0 8px 18px rgba(15,23,42,0.16)',
              }}
            >
              <span style={{ fontSize: '0.68rem', fontWeight: 900, color: '#059669' }}>ON</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a' }}>{v}</span>
            </div>
          ))}
        </div>

        <StatusPill
          text={isEn ? 'Eval: All 4 neurons active -> Stable prediction!' : 'Eval: 4개 뉴런 모두 활성 -> 안정적인 예측!'}
          bg="#0f172a"
          color="#6ee7b7"
          pulse={sc2Phase === 1}
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`dl-drop-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px', width: '100%', maxWidth: '610px' }}>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #f97316',
            padding: '16px',
            boxShadow: '0 10px 22px rgba(15,23,42,0.16)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.96rem', fontWeight: 900, color: '#ea580c' }}>
            TRAIN MODE
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>
            {isEn ? 'Random Mask + / p Scale' : '랜덤 마스킹 + / p 스케일 보정'}
          </div>
          <div
            style={{
              marginTop: '10px',
              padding: '8px 10px',
              borderRadius: '10px',
              background: '#fff7ed',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.84rem',
              fontWeight: 800,
              color: '#c2410c',
            }}
          >
            out = (x * mask) / p
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #10b981',
            padding: '16px',
            boxShadow: '0 10px 22px rgba(15,23,42,0.16)',
            animationDelay: '0.12s',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.96rem', fontWeight: 900, color: '#059669' }}>
            EVAL MODE
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>
            {isEn ? '100% Pass-Through' : '모든 뉴런 100% 통과'}
          </div>
          <div
            style={{
              marginTop: '10px',
              padding: '8px 10px',
              borderRadius: '10px',
              background: '#ecfdf5',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.84rem',
              fontWeight: 800,
              color: '#047857',
            }}
          >
            out = x
          </div>
        </div>
      </div>

      <StatusPill
        text={isEn ? 'Inverted Dropout prevents overfitting cleanly!' : 'Inverted Dropout으로 과적합을 깔끔하게 방지!'}
        bg="#0f172a"
        color="#fef08a"
        pulse={sc3Phase === 1}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 4. DlAdamConceptScene (Lv.11: Adam Optimizer m & v)
 * ============================================================================ */

const ADAM_TILES = ['A', 'D', 'A', 'M'];

export function DlAdamConceptScene({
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
        bgColor: '#0F766E',
        mascot: {
          mood: 'happy',
          badge: 'PATH',
          badgeBg: '#115e59',
          speech: isEn
            ? 'SGD zigzags in steep valleys, while Adam glides straight to the minimum!'
            : 'SGD는 지그재그로 흔들리지만 Adam은 최솟값으로 매끈하게 이동해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#1D4ED8',
        mascot: {
          mood: 'happy',
          badge: 'm + v',
          badgeBg: '#1e40af',
          speech: isEn
            ? 'Adam combines momentum (m) with adaptive step size (v)!'
            : 'Adam은 방향 관성 m과 보폭 조절 v를 하나로 합쳐요!',
        },
        transition: 'iris',
        irisColor: '#1D4ED8',
      },
      {
        bgColor: '#7C3AED',
        mascot: {
          mood: 'happy',
          badge: 'ADAM',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'm keeps smooth direction; v scales each parameter step!'
            : 'm(관성) + v(적응 보폭) = 빠르고 안정적인 Adam!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, ADAM_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p < 2) sfx.pop(480 + p * 90);
    else sfx.ding([523, 659, 784]);
  });

  const sc2Phase = sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p < 2) sfx.pop(520 + p * 85);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : 1;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={ADAM_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const sgdPts =
      sc1Phase === 0
        ? '52,85 110,36 160,136'
        : sc1Phase === 1
          ? '52,85 110,36 160,136 225,44 285,126'
          : '52,85 110,36 160,136 225,44 285,126 350,62 410,98';
    const adamPts =
      sc1Phase === 0
        ? '52,85 155,84'
        : sc1Phase === 1
          ? '52,85 155,84 285,85'
          : '52,85 155,84 285,85 435,85';

    return (
      <SceneStage stageKey={`dl-adam-1-${sceneCycleKey}`} gap={12}>
        <div
          style={{
            background: '#0f172a',
            borderRadius: '18px',
            border: '2.5px solid rgba(255,255,255,0.2)',
            padding: '12px 18px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.28)',
          }}
        >
          <svg width="490" height="170" viewBox="0 0 490 170">
            <ellipse cx="435" cy="85" rx="220" ry="68" fill="none" stroke="rgba(148,163,184,0.25)" strokeWidth="2" />
            <ellipse cx="435" cy="85" rx="140" ry="44" fill="none" stroke="rgba(148,163,184,0.32)" strokeWidth="2" />
            <ellipse cx="435" cy="85" rx="65" ry="22" fill="none" stroke="rgba(244,196,39,0.45)" strokeWidth="2" />
            <circle cx="435" cy="85" r="8" fill="#F4C427" />
            <text x="418" y="114" fill="#fef08a" fontSize="12" fontWeight="900" fontFamily="monospace">
              MIN
            </text>

            <polyline
              points={sgdPts}
              fill="none"
              stroke="#fb7185"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="7 5"
            />
            <polyline
              points={adamPts}
              fill="none"
              stroke="#34d399"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="52" cy="85" r="6" fill="#ffffff" />
          </svg>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <StatusPill text="SGD: Zigzag" bg="#be123c" color="#ffffff" />
          <StatusPill text="Adam: Smooth -> MIN" bg="#059669" color="#ffffff" pulse={sc1Phase === 2} />
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`dl-adam-2-${sceneCycleKey}`} gap={14}>
        <CodeCard
          dark
          lines={[
            'm = b1 * m + (1 - b1) * g          # 1st moment (direction)',
            'v = b2 * v + (1 - b2) * (g ** 2)   # 2nd moment (step scale)',
            'w -= lr * m_hat / (sqrt(v_hat) + eps)',
          ]}
          highlightLine={sc2Phase}
          minWidth={520}
          fontSize="0.88rem"
        />

        <div style={{ display: 'flex', gap: '14px' }}>
          <div
            className={sc2Phase === 0 ? 'cm-zoom-ring' : undefined}
            style={{
              padding: '10px 16px',
              borderRadius: '14px',
              background: '#ffffff',
              border: `3px solid ${sc2Phase === 0 ? '#F4C427' : '#38bdf8'}`,
              minWidth: '210px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#0284c7', fontSize: '0.96rem' }}>
              m (Momentum)
            </div>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#334155', marginTop: '4px' }}>
              {isEn ? 'Smooths gradient direction' : '기울기 방향 평균(관성)'}
            </div>
          </div>

          <div
            className={sc2Phase === 1 ? 'cm-zoom-ring' : undefined}
            style={{
              padding: '10px 16px',
              borderRadius: '14px',
              background: '#ffffff',
              border: `3px solid ${sc2Phase === 1 ? '#F4C427' : '#10b981'}`,
              minWidth: '210px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#059669', fontSize: '0.96rem' }}>
              v (Adaptive Step)
            </div>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#334155', marginTop: '4px' }}>
              {isEn ? 'Damps steep axes via / sqrt(v)' : '큰 기울기 축 보폭 자동 축소'}
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`dl-adam-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', maxWidth: '640px' }}>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '16px',
            background: '#ffffff',
            border: '3px solid #38bdf8',
            padding: '14px 12px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: '1.1rem', color: '#0284c7' }}>
            m
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a', marginTop: '4px' }}>
            {isEn ? 'Momentum' : '1차 관성 (방향)'}
          </div>
        </div>

        <span style={{ color: '#fef08a', fontWeight: 900, fontSize: '1.4rem' }}>+</span>

        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '16px',
            background: '#ffffff',
            border: '3px solid #10b981',
            padding: '14px 12px',
            textAlign: 'center',
            animationDelay: '0.08s',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: '1.1rem', color: '#059669' }}>
            v
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a', marginTop: '4px' }}>
            {isEn ? 'Adaptive Step' : '2차 크기 (보폭)'}
          </div>
        </div>

        <span style={{ color: '#fef08a', fontWeight: 900, fontSize: '1.4rem' }}>=</span>

        <div
          className="cm-card-rise"
          style={{
            flex: 1.2,
            borderRadius: '16px',
            background: '#0f172a',
            border: '3px solid #F4C427',
            padding: '14px 12px',
            textAlign: 'center',
            animationDelay: '0.16s',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: '1.1rem', color: '#F4C427' }}>
            ADAM
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#e2e8f0', marginTop: '4px' }}>
            {isEn ? 'Fast & Smooth' : '빠르고 안정적 수렴'}
          </div>
        </div>
      </div>

      <StatusPill
        text="w -= lr * m_hat / (sqrt(v_hat) + eps)"
        bg="#0f172a"
        color="#6ee7b7"
        pulse={sc3Phase === 1}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 5. DlConv2DConceptScene (Lv.13: 2D Convolution & Zero Padding)
 * ============================================================================ */

const CONV_TILES = ['C', 'O', 'N', 'V'];

const PADDED_GRID = [
  [0, 0, 0, 0, 0],
  [0, 1, 2, 1, 0],
  [0, 0, 1, 2, 0],
  [0, 2, 1, 0, 0],
  [0, 0, 0, 0, 0],
];

const SLIDE_STEPS: Array<{ r: number; c: number; out: number }> = [
  { r: 0, c: 0, out: 4 },
  { r: 0, c: 1, out: 7 },
  { r: 1, c: 1, out: 10 },
  { r: 2, c: 2, out: 5 },
];

export function DlConv2DConceptScene({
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
        bgColor: '#0284C7',
        mascot: {
          mood: 'happy',
          badge: 'PAD=1',
          badgeBg: '#0369a1',
          speech: isEn
            ? 'Zero padding wraps a border of 0s so the output keeps its size!'
            : '제로 패딩은 바깥에 0 테두리를 둘러 출력 크기를 유지해줘요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#D97706',
        mascot: {
          mood: 'happy',
          badge: '3x3',
          badgeBg: '#b45309',
          speech: isEn
            ? 'The 3x3 kernel slides across and sums element-wise products!'
            : '3x3 커널이 한 칸씩 미끄러지며 곱의 합으로 특징맵을 채워요!',
        },
        transition: 'iris',
        irisColor: '#D97706',
      },
      {
        bgColor: '#6D28D9',
        mascot: {
          mood: 'happy',
          badge: 'CONV2D',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Zero Padding preserves size; Kernel Sliding extracts features!'
            : 'Zero Padding(크기 유지) + Kernel Sliding(특징 추출)!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, CONV_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1700 ? 0 : 1;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(480);
    else sfx.ding([523, 659, 784]);
  });

  const sc2Step = Math.min(3, Math.floor(sceneLocalMs / 1150));
  usePhaseSfx(sceneIndex === 2, sc2Step, sceneCycleKey, (p) => {
    if (p < 3) sfx.pop(500 + p * 65);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : 1;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={CONV_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`dl-conv-1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 34px)',
              gap: '4px',
              padding: '8px',
              borderRadius: '14px',
              background: '#0f172a',
            }}
          >
            {PADDED_GRID.map((row, r) =>
              row.map((val, c) => {
                const isPad = r === 0 || r === 4 || c === 0 || c === 4;
                const showPad = sc1Phase === 1;
                return (
                  <div
                    key={`${r}-${c}`}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '7px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 900,
                      fontSize: '0.88rem',
                      background: isPad
                        ? showPad
                          ? '#334155'
                          : 'transparent'
                        : '#38bdf8',
                      color: isPad ? (showPad ? '#fef08a' : 'transparent') : '#0f172a',
                      border: isPad
                        ? showPad
                          ? '1.5px dashed #fef08a'
                          : '1.5px solid transparent'
                        : '1.5px solid #ffffff',
                      transition: 'all 0.28s ease',
                    }}
                  >
                    {val}
                  </div>
                );
              })
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <CodeCard
              lines={['np.pad(img, pad_width=1,', '       constant_values=0)']}
              highlightLine={sc1Phase}
              minWidth={260}
              fontSize="0.88rem"
            />
            <StatusPill
              text={sc1Phase === 0 ? 'Input: 3 x 3' : 'Padded: 5 x 5 -> Output: 3 x 3'}
              bg={sc1Phase === 1 ? '#10b981' : '#0f172a'}
              color="#ffffff"
              pulse={sc1Phase === 1}
            />
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const cur = SLIDE_STEPS[sc2Step];
    return (
      <SceneStage stageKey={`dl-conv-2-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 32px)',
              gap: '3px',
              padding: '7px',
              borderRadius: '14px',
              background: '#0f172a',
            }}
          >
            {PADDED_GRID.map((row, r) =>
              row.map((val, c) => {
                const inWin = r >= cur.r && r < cur.r + 3 && c >= cur.c && c < cur.c + 3;
                const isPad = r === 0 || r === 4 || c === 0 || c === 4;
                return (
                  <div
                    key={`${r}-${c}`}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 900,
                      fontSize: '0.84rem',
                      background: inWin ? '#F4C427' : isPad ? '#334155' : '#e2e8f0',
                      color: inWin ? '#0f172a' : isPad ? '#94a3b8' : '#0f172a',
                      border: inWin ? '2px solid #ffffff' : '1px solid transparent',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {val}
                  </div>
                );
              })
            )}
          </div>

          <div style={{ textAlign: 'center', color: '#ffffff', fontFamily: 'var(--font-mono)', fontWeight: 900 }}>
            <div style={{ fontSize: '0.78rem', color: '#fef08a' }}>3x3 sum(patch*K)</div>
            <div style={{ fontSize: '1.4rem' }}>→</div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 44px)',
              gap: '5px',
              padding: '8px',
              borderRadius: '14px',
              background: '#0f172a',
              border: '2.5px solid #34d399',
            }}
          >
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => {
                const matchIdx = SLIDE_STEPS.findIndex((s) => s.r === r && s.c === c);
                const isCur = cur.r === r && cur.c === c;
                const filled = matchIdx !== -1 && matchIdx <= sc2Step;
                return (
                  <div
                    key={`${r}-${c}`}
                    className={isCur ? 'cm-zoom-ring' : undefined}
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 900,
                      fontSize: '0.96rem',
                      background: isCur ? '#10b981' : filled ? '#065f46' : '#1e293b',
                      color: filled ? '#ffffff' : '#64748b',
                    }}
                  >
                    {filled ? SLIDE_STEPS[matchIdx].out : '.'}
                  </div>
                );
              })
            )}
          </div>
        </div>

        <StatusPill
          text={`Window (${cur.r}, ${cur.c}) -> Feature Map[${cur.r}][${cur.c}] = ${cur.out}`}
          bg="#0f172a"
          color="#fef08a"
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`dl-conv-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px', width: '100%', maxWidth: '610px' }}>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #0284c7',
            padding: '16px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#0284c7', fontSize: '0.94rem' }}>
            ZERO PADDING
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>
            {isEn ? 'Border of 0s keeps spatial size' : '0 테두리로 출력 크기 유지'}
          </div>
          <div
            style={{
              marginTop: '10px',
              padding: '7px 10px',
              borderRadius: '10px',
              background: '#f0f9ff',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              fontWeight: 800,
              color: '#0369a1',
            }}
          >
            3x3 + pad(1) → 3x3
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #d97706',
            padding: '16px',
            animationDelay: '0.1s',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#d97706', fontSize: '0.94rem' }}>
            KERNEL SLIDING
          </div>
          <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>
            {isEn ? 'Dot-product sums extract features' : '곱의 합으로 지역 특징 추출'}
          </div>
          <div
            style={{
              marginTop: '10px',
              padding: '7px 10px',
              borderRadius: '10px',
              background: '#fffbeb',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              fontWeight: 800,
              color: '#b45309',
            }}
          >
            out[r, c] = sum(patch * K)
          </div>
        </div>
      </div>

      <StatusPill
        text={isEn ? 'Conv2D = Zero Padding + Sliding Kernel!' : '2D 합성곱 = 제로 패딩 + 커널 슬라이딩!'}
        bg="#0f172a"
        color="#fef08a"
        pulse={sc3Phase === 1}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 6. DlAttentionConceptScene (Lv.15: Scaled Dot-Product Self-Attention Q·K·V)
 * ============================================================================ */

const ATTN_TILES = ['A', 'T', 'T', 'N'];

const ATTN_TOKENS = [
  { word: 'cat', score: '2.4', weight: '0.70', bar: 70, v: 'V_cat' },
  { word: 'sat', score: '1.1', weight: '0.20', bar: 20, v: 'V_sat' },
  { word: 'it', score: '0.4', weight: '0.10', bar: 10, v: 'V_it' },
];

export function DlAttentionConceptScene({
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
        bgColor: '#2563EB',
        mascot: {
          mood: 'happy',
          badge: 'Q @ K',
          badgeBg: '#1d4ed8',
          speech: isEn
            ? 'Query Q compares against all Keys K, then Softmax turns scores into weights!'
            : '질문 Q가 모든 키 K와 유사도를 구하고 Softmax로 비중을 만들어요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#059669',
        mascot: {
          mood: 'happy',
          badge: 'x V',
          badgeBg: '#047857',
          speech: isEn
            ? 'Multiply each Value V by its weight and sum to build the context vector!'
            : '가중치를 각 값 V에 곱해 더하면 문맥 벡터가 완성돼요!',
        },
        transition: 'iris',
        irisColor: '#059669',
      },
      {
        bgColor: '#7C3AED',
        mascot: {
          mood: 'happy',
          badge: 'ATTN',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Q·K relevance -> Softmax weights -> weighted sum of V!'
            : 'Q·K(관련도) -> Softmax(비중) -> x V(문맥 합산) 3단계!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, ATTN_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p < 2) sfx.pop(500 + p * 85);
    else sfx.ding([523, 659, 784]);
  });

  const sc2Phase = sceneLocalMs < 1500 ? 0 : 1;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : 1;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={ATTN_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`dl-attn-1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            className={sc1Phase === 0 ? 'cm-zoom-ring' : undefined}
            style={{
              padding: '14px 16px',
              borderRadius: '16px',
              background: '#0f172a',
              border: '3px solid #F4C427',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 800 }}>QUERY</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#F4C427', marginTop: '2px' }}>Q(&quot;it&quot;)</div>
          </div>

          <span style={{ color: '#ffffff', fontWeight: 900, fontSize: '1.4rem' }}>→</span>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '340px' }}>
            {ATTN_TOKENS.map((t, idx) => (
              <div
                key={t.word}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '7px 12px',
                  borderRadius: '12px',
                  background: '#ffffff',
                  border: `2.5px solid ${sc1Phase === 2 && idx === 0 ? '#F4C427' : '#cbd5e1'}`,
                  fontFamily: 'var(--font-mono)',
                }}
              >
                <span style={{ minWidth: '72px', fontWeight: 900, fontSize: '0.86rem', color: '#1d4ed8' }}>
                  K(&quot;{t.word}&quot;)
                </span>
                <span style={{ minWidth: '58px', fontWeight: 800, fontSize: '0.84rem', color: '#475569' }}>
                  {sc1Phase >= 1 ? `s=${t.score}` : 's=...'}
                </span>
                <div
                  style={{
                    flex: 1,
                    height: '14px',
                    borderRadius: '999px',
                    background: '#e2e8f0',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: sc1Phase >= 2 ? `${t.bar}%` : '0%',
                      height: '100%',
                      background: idx === 0 ? '#10b981' : '#38bdf8',
                      transition: 'width 0.4s ease',
                    }}
                  />
                </div>
                <span style={{ minWidth: '42px', textAlign: 'right', fontWeight: 900, fontSize: '0.84rem', color: '#0f172a' }}>
                  {sc1Phase >= 2 ? t.weight : '--'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <StatusPill
          text={
            sc1Phase === 0
              ? 'scores = (Q @ K.T) / sqrt(d_k)'
              : sc1Phase === 1
                ? 'Dot-product similarity scores computed!'
                : 'Softmax([2.4, 1.1, 0.4]) -> [0.70, 0.20, 0.10]'
          }
          bg="#0f172a"
          color="#fef08a"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`dl-attn-2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {ATTN_TOKENS.map((t, idx) => (
            <React.Fragment key={t.word}>
              <div
                className={sc2Phase === 0 && idx === 0 ? 'cm-zoom-ring' : 'cm-bubble-pop'}
                style={{
                  padding: '10px 14px',
                  borderRadius: '14px',
                  background: '#ffffff',
                  border: `3px solid ${idx === 0 ? '#F4C427' : '#34d399'}`,
                  textAlign: 'center',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                <div style={{ fontSize: '0.86rem', fontWeight: 900, color: '#059669' }}>{t.weight}</div>
                <div style={{ fontSize: '0.96rem', fontWeight: 900, color: '#0f172a', marginTop: '2px' }}>
                  × {t.v}
                </div>
              </div>
              {idx < ATTN_TOKENS.length - 1 && (
                <span style={{ color: '#ffffff', fontWeight: 900, fontSize: '1.25rem' }}>+</span>
              )}
            </React.Fragment>
          ))}
          <span style={{ color: '#fef08a', fontWeight: 900, fontSize: '1.35rem' }}>→</span>
          <div
            className={sc2Phase === 1 ? 'cm-zoom-ring' : undefined}
            style={{
              padding: '12px 16px',
              borderRadius: '16px',
              background: '#0f172a',
              border: '3px solid #F4C427',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 800 }}>CONTEXT</div>
            <div style={{ fontSize: '1rem', fontWeight: 900, color: '#fef08a' }}>Out(&quot;it&quot;)</div>
          </div>
        </div>

        <CodeCard
          dark
          lines={[
            'weights = softmax((Q @ K.T) / sqrt(d_k))',
            'context = weights @ V    # 70% focused on "cat"',
          ]}
          highlightLine={sc2Phase}
          minWidth={460}
          fontSize="0.9rem"
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`dl-attn-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', maxWidth: '640px' }}>
        {[
          { step: '1. Q @ K.T', desc: isEn ? 'Relevance' : '관련도 점수', color: '#2563eb' },
          { step: '2. Softmax', desc: isEn ? 'Weights (sum=1)' : '비중 변환 (합=1)', color: '#d97706' },
          { step: '3. @ V', desc: isEn ? 'Context Sum' : '문맥 벡터 합산', color: '#059669' },
        ].map((item, idx) => (
          <React.Fragment key={item.step}>
            <div
              className="cm-card-rise"
              style={{
                flex: 1,
                borderRadius: '16px',
                background: '#ffffff',
                border: `3px solid ${item.color}`,
                padding: '14px 10px',
                textAlign: 'center',
                animationDelay: `${idx * 0.08}s`,
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, fontSize: '0.95rem', color: item.color }}>
                {item.step}
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>
                {item.desc}
              </div>
            </div>
            {idx < 2 && <span style={{ color: '#fef08a', fontWeight: 900, fontSize: '1.3rem' }}>→</span>}
          </React.Fragment>
        ))}
      </div>

      <StatusPill
        text="Attention(Q, K, V) = softmax(Q @ K.T / sqrt(d_k)) @ V"
        bg="#0f172a"
        color="#fef08a"
        pulse={sc3Phase === 1}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 7. DlCausalMaskConceptScene (Lv.16: Causal Mask Self-Attention)
 * ============================================================================ */

const MASK_TILES = ['M', 'A', 'S', 'K'];
const TOK_LABELS = ['T0', 'T1', 'T2', 'T3'];

const MASKED_PROBS = [
  ['1.00', '0.00', '0.00', '0.00'],
  ['0.45', '0.55', '0.00', '0.00'],
  ['0.20', '0.35', '0.45', '0.00'],
  ['0.15', '0.25', '0.30', '0.30'],
];

export function DlCausalMaskConceptScene({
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
        bgColor: '#E11D48',
        mascot: {
          mood: 'happy',
          badge: '-inf',
          badgeBg: '#9f1239',
          speech: isEn
            ? 'Mask future tokens (upper-right) with -inf before Softmax!'
            : '오른쪽 위 미래 토큰 칸을 -inf로 가려 시선을 차단해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#0D9488',
        mascot: {
          mood: 'happy',
          badge: '0.00',
          badgeBg: '#0f766e',
          speech: isEn
            ? 'After Softmax, -inf becomes 0.00 so tokens only attend past & present!'
            : 'Softmax를 거치면 -inf가 0.0이 되어 과거·현재 토큰만 참고해요!',
        },
        transition: 'iris',
        irisColor: '#0D9488',
      },
      {
        bgColor: '#4F46E5',
        mascot: {
          mood: 'happy',
          badge: 'CAUSAL',
          badgeBg: '#F4C427',
          speech: isEn
            ? 'Lower triangle allowed (past+now); upper triangle blocked (0.0)!'
            : '하삼각 허용(과거+현재) · 상삼각 차단(미래=0) 인과 마스크!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, MASK_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1600 ? 0 : 1;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(500);
    else sfx.ding([523, 659, 784]);
  });

  const sc2Row = Math.min(3, Math.floor(sceneLocalMs / 1100));
  usePhaseSfx(sceneIndex === 2, sc2Row, sceneCycleKey, (p) => {
    if (p < 3) sfx.pop(500 + p * 65);
    else sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : 1;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(560);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={MASK_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`dl-mask-1-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div
            style={{
              padding: '10px',
              borderRadius: '16px',
              background: '#0f172a',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '32px repeat(4, 52px)', gap: '4px', marginBottom: '4px' }}>
              <div />
              {TOK_LABELS.map((t) => (
                <div key={t} style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.76rem', fontWeight: 900 }}>
                  {t}
                </div>
              ))}
            </div>
            {TOK_LABELS.map((rowTok, r) => (
              <div
                key={rowTok}
                style={{ display: 'grid', gridTemplateColumns: '32px repeat(4, 52px)', gap: '4px', marginBottom: '4px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', color: '#fef08a', fontSize: '0.76rem', fontWeight: 900 }}>
                  {rowTok}
                </div>
                {TOK_LABELS.map((_, c) => {
                  const isFuture = c > r;
                  const masked = sc1Phase === 1 && isFuture;
                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        height: '34px',
                        borderRadius: '7px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.78rem',
                        fontWeight: 900,
                        background: masked ? '#be123c' : '#1e293b',
                        color: masked ? '#ffffff' : '#38bdf8',
                        border: masked ? '1.5px solid #fda4af' : '1.5px solid #334155',
                        transition: 'all 0.25s ease',
                      }}
                    >
                      {masked ? '-inf' : '1.2'}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <CodeCard
            lines={[
              'mask = np.triu(ones, k=1)',
              'scores[mask == 1] = -np.inf',
            ]}
            highlightLine={sc1Phase}
            minWidth={265}
            fontSize="0.86rem"
          />
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`dl-mask-2-${sceneCycleKey}`} gap={12}>
        <div
          style={{
            padding: '10px 14px',
            borderRadius: '16px',
            background: '#0f172a',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '34px repeat(4, 58px)', gap: '5px', marginBottom: '4px' }}>
            <div />
            {TOK_LABELS.map((t) => (
              <div key={t} style={{ textAlign: 'center', color: '#94a3b8', fontSize: '0.76rem', fontWeight: 900 }}>
                {t}
              </div>
            ))}
          </div>
          {TOK_LABELS.map((rowTok, r) => {
            const activeRow = r === sc2Row;
            return (
              <div
                key={rowTok}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '34px repeat(4, 58px)',
                  gap: '5px',
                  marginBottom: '4px',
                  padding: '2px',
                  borderRadius: '9px',
                  background: activeRow ? 'rgba(244,196,39,0.2)' : 'transparent',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', color: '#fef08a', fontSize: '0.78rem', fontWeight: 900 }}>
                  {rowTok}
                </div>
                {MASKED_PROBS[r].map((prob, c) => {
                  const isFuture = c > r;
                  return (
                    <div
                      key={`${r}-${c}`}
                      style={{
                        height: '32px',
                        borderRadius: '7px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.8rem',
                        fontWeight: 900,
                        background: isFuture ? '#1e293b' : activeRow ? '#10b981' : '#065f46',
                        color: isFuture ? '#64748b' : '#ffffff',
                      }}
                    >
                      {prob}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        <StatusPill
          text={`${TOK_LABELS[sc2Row]} -> attends [${TOK_LABELS.slice(0, sc2Row + 1).join(', ')}] (Future = 0.00)`}
          bg="#0f172a"
          color="#6ee7b7"
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`dl-mask-3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', maxWidth: '610px' }}>
        <div
          className="cm-card-rise"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 34px)',
            gap: '4px',
            padding: '10px',
            borderRadius: '16px',
            background: '#0f172a',
            border: '2.5px solid #F4C427',
          }}
        >
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const allowed = c <= r;
              return (
                <div
                  key={`${r}-${c}`}
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '7px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 900,
                    fontSize: '0.82rem',
                    background: allowed ? '#10b981' : '#334155',
                    color: allowed ? '#ffffff' : '#94a3b8',
                  }}
                >
                  {allowed ? 'OK' : '0'}
                </div>
              );
            })
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
          <div
            className="cm-card-rise"
            style={{
              borderRadius: '14px',
              background: '#ffffff',
              border: '3px solid #10b981',
              padding: '10px 14px',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#059669', fontSize: '0.88rem' }}>
              LOWER TRIANGLE (c &lt;= r)
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>
              {isEn ? 'Past + Current tokens allowed' : '과거 + 현재 토큰 참조 허용'}
            </div>
          </div>

          <div
            className="cm-card-rise"
            style={{
              borderRadius: '14px',
              background: '#ffffff',
              border: '3px solid #64748b',
              padding: '10px 14px',
              animationDelay: '0.1s',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#475569', fontSize: '0.88rem' }}>
              UPPER TRIANGLE (c &gt; r)
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>
              {isEn ? 'Future tokens blocked (-inf -> 0.0)' : '미래 토큰 차단 (-inf -> 0.0)'}
            </div>
          </div>
        </div>
      </div>

      <StatusPill
        text={isEn ? 'Causal Mask keeps GPT autoregressive generation honest!' : '인과 마스크로 미래를 보지 않고 다음 토큰을 예측!'}
        bg="#0f172a"
        color="#fef08a"
        pulse={sc3Phase === 1}
      />
    </SceneStage>
  );
}
