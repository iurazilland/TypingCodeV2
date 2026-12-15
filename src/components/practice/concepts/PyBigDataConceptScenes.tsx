'use client';

import React, { useMemo } from 'react';
import {
  CodeCard,
  type ConceptSceneProps,
  KineticTitleStage,
  MemoryBox,
  SceneStage,
  StatusPill,
  TerminalBox,
  renderPyCode,
  usePhaseSfx,
  useSceneEntry,
} from './ConceptScenePrimitives';
import type { ConceptSceneState } from './registry';

/* ============================================================================
 * Shared compact visual helpers for NumPy / pandas matrix & table scenes
 * ========================================================================== */

function MatrixGrid({
  rows,
  title,
  accent = '#2563eb',
  highlightRow = -1,
  highlightCol = -1,
  rowColors,
  colColors,
  cellWidth = 42,
  cellHeight = 36,
}: {
  rows: (string | number)[][];
  title?: string;
  accent?: string;
  highlightRow?: number;
  highlightCol?: number;
  rowColors?: string[];
  colColors?: string[];
  cellWidth?: number;
  cellHeight?: number;
}) {
  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px',
      }}
    >
      {title && (
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            fontWeight: 900,
            color: accent,
          }}
        >
          {title}
        </div>
      )}
      <div
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          gap: '5px',
          padding: '8px 10px',
          borderRadius: '14px',
          background: '#ffffff',
          border: `2.5px solid ${accent}`,
          boxShadow: '0 8px 18px rgba(15, 23, 42, 0.12)',
        }}
      >
        {rows.map((row, r) => (
          <div key={r} style={{ display: 'flex', gap: '5px' }}>
            {row.map((val, c) => {
              const isRowHi = highlightRow === r;
              const isColHi = highlightCol === c;
              const isBoth = isRowHi && isColHi;
              const customBg = rowColors?.[r] ?? colColors?.[c];
              const bg = isBoth
                ? '#F4C427'
                : isRowHi
                  ? '#DBEAFE'
                  : isColHi
                    ? '#FEF3C7'
                    : customBg ?? '#F8FAFC';
              const border = isBoth
                ? '2px solid #D97706'
                : isRowHi
                  ? '2px solid #2563EB'
                  : isColHi
                    ? '2px solid #F59E0B'
                    : '1.5px solid #CBD5E1';
              return (
                <div
                  key={c}
                  className={isRowHi || isColHi ? 'cm-zoom-ring' : undefined}
                  style={{
                    width: `${cellWidth}px`,
                    height: `${cellHeight}px`,
                    borderRadius: '8px',
                    background: bg,
                    border,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.96rem',
                    fontWeight: 900,
                    color: '#0f172a',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {val}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 1. Lv.1 — BdNumpy1DConceptScene (NumPy 1D Array & Vectorization)
 * ========================================================================== */
const NUMPY_TILES = ['N', 'U', 'M', 'P', 'Y'];

export function BdNumpy1DConceptScene({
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
          badge: 'np.array',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Lists loop one by one, while NumPy packs numbers tightly!'
            : '파이썬 리스트는 반복문이 필요하지만, NumPy는 한 번에 다뤄요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: 'arr * 2',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Vectorized ops apply * 2 to every cell at the same time!'
            : 'arr * 2 한 줄이면 모든 칸에 동시에 2가 곱해져요!',
        },
        transition: 'iris',
        irisColor: '#22C55E',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'NumPy',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Remember np.array, .shape, and .dtype for 1D arrays!'
            : 'np.array 생성, .shape 크기, .dtype 자료형 3가지만 기억하세요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, NUMPY_TILES.length, metas);

  const sc1Phase =
    sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2100 ? 1 : sceneLocalMs < 3100 ? 2 : 3;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p <= 2) sfx.pop(480 + p * 70);
    else sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(660);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2000 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={NUMPY_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const vals = [10, 20, 30];
    const loopIdx = Math.min(sc1Phase, 2);
    const showNp = sc1Phase >= 3;

    return (
      <SceneStage stageKey={`bd-np-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', gap: '18px', alignItems: 'stretch', justifyContent: 'center' }}>
          {/* Python list with for-loop */}
          <div
            className="cm-card-rise"
            style={{
              width: '306px',
              borderRadius: '18px',
              background: '#ffffff',
              border: '2.5px solid #f59e0b',
              boxShadow: '0 10px 22px rgba(15, 23, 42, 0.12)',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <StatusPill
              text={isEn ? 'Python list (for loop)' : 'Python list (반복문 필요)'}
              bg="#FEF3C7"
              color="#92400E"
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              {vals.map((v, i) => {
                const done = i <= loopIdx;
                const active = i === loopIdx && !showNp;
                return (
                  <div
                    key={i}
                    className={active ? 'cm-zoom-ring' : undefined}
                    style={{
                      width: '66px',
                      padding: '8px 0',
                      borderRadius: '10px',
                      background: active ? '#FEF3C7' : done ? '#FFFBEB' : '#F8FAFC',
                      border: active ? '2.5px solid #F59E0B' : '2px solid #CBD5E1',
                      textAlign: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 900,
                      color: '#0f172a',
                    }}
                  >
                    <div style={{ fontSize: '0.68rem', color: '#64748b' }}>[{i}]</div>
                    <div style={{ fontSize: '1.05rem' }}>{done ? v * 2 : v}</div>
                  </div>
                );
              })}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.82rem',
                fontWeight: 700,
                background: '#F8FAFC',
                padding: '6px 10px',
                borderRadius: '8px',
                border: '1.5px solid #E2E8F0',
              }}
            >
              {renderPyCode('[x * 2 for x in nums]')}
            </div>
          </div>

          {/* NumPy ndarray */}
          <div
            className="cm-card-rise"
            style={{
              width: '306px',
              borderRadius: '18px',
              background: '#ffffff',
              border: showNp ? '3px solid #0284c7' : '2.5px solid #CBD5E1',
              boxShadow: showNp
                ? '0 0 0 4px rgba(2, 132, 199, 0.2), 0 10px 22px rgba(15, 23, 42, 0.14)'
                : '0 10px 22px rgba(15, 23, 42, 0.1)',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
              opacity: showNp ? 1 : 0.65,
              transition: 'all 0.25s ease',
            }}
          >
            <StatusPill
              text={isEn ? 'NumPy ndarray (1 step)' : 'NumPy 배열 (한 번에!)'}
              bg="#0284c7"
              color="#ffffff"
            />
            <div
              className={showNp ? 'cm-zoom-ring' : undefined}
              style={{
                display: 'flex',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '2.5px solid #0284c7',
              }}
            >
              {vals.map((v, i) => (
                <div
                  key={i}
                  style={{
                    width: '72px',
                    padding: '8px 0',
                    background: showNp ? '#E0F2FE' : '#F8FAFC',
                    borderRight: i < 2 ? '2px solid #7DD3FC' : 'none',
                    textAlign: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 900,
                    color: '#0f172a',
                  }}
                >
                  <div style={{ fontSize: '0.68rem', color: '#0369a1' }}>int64</div>
                  <div style={{ fontSize: '1.08rem' }}>{showNp ? v * 2 : v}</div>
                </div>
              ))}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.86rem',
                fontWeight: 800,
                background: '#0f172a',
                padding: '6px 12px',
                borderRadius: '8px',
              }}
            >
              {renderPyCode('arr * 2', true)}
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const base = [10, 20, 30];
    const showOp = sc2Phase >= 1;
    const showOut = sc2Phase >= 2;

    return (
      <SceneStage stageKey={`bd-np-s2-${sceneCycleKey}`} gap={12}>
        <CodeCard
          lines={['arr = np.array([10, 20, 30])', 'res = arr * 2']}
          highlightLine={showOp ? 1 : 0}
          minWidth={370}
          fontSize="0.96rem"
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            {base.map((v, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <div
                  style={{
                    width: '76px',
                    height: '44px',
                    borderRadius: '12px',
                    background: '#ffffff',
                    border: '2.5px solid #0284c7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.12rem',
                    fontWeight: 900,
                    color: '#0f172a',
                  }}
                >
                  {v}
                </div>
                <div
                  className={showOp ? 'cm-bubble-pop' : undefined}
                  style={{
                    opacity: showOp ? 1 : 0.2,
                    padding: '2px 10px',
                    borderRadius: '999px',
                    background: '#16a34a',
                    color: '#ffffff',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    fontWeight: 900,
                  }}
                >
                  * 2 ↓
                </div>
                <div
                  className={showOut ? 'cm-zoom-ring' : undefined}
                  style={{
                    width: '76px',
                    height: '46px',
                    borderRadius: '12px',
                    background: showOut ? '#DCFCE7' : '#F1F5F9',
                    border: showOut ? '3px solid #16a34a' : '2px dashed #94A3B8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.18rem',
                    fontWeight: 900,
                    color: showOut ? '#14532D' : '#94A3B8',
                  }}
                >
                  {showOut ? v * 2 : '?'}
                </div>
              </div>
            ))}
          </div>

          {showOut && <TerminalBox lines={['[20 40 60]']} title="print(res)" minWidth={170} />}
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`bd-np-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
        <MemoryBox
          label="np.array([...])"
          value="[20, 40, 60]"
          accent="#2563eb"
          active={sc3Phase >= 0}
          badge={isEn ? 'Vector' : '벡터 연산'}
        />
        <MemoryBox
          label="arr.shape"
          value="(3,)"
          accent="#16a34a"
          active={sc3Phase >= 1}
          badge={isEn ? 'Size' : '크기'}
        />
        <MemoryBox
          label="arr.dtype"
          value="int64"
          accent="#7c3aed"
          active={sc3Phase >= 2}
          badge={isEn ? 'Type' : '자료형'}
        />
      </div>
      <StatusPill
        text={
          isEn
            ? 'No loop needed: arr * 2 -> [20, 40, 60] at once!'
            : '반복문 없이 arr * 2 한 줄로 모든 원소를 동시에 계산!'
        }
        bg="#0f172a"
        color="#fef08a"
        pulse={sc3Phase >= 2}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 2. Lv.6 — BdReshapeTConceptScene (2D reshape & Transpose .T)
 * ========================================================================== */
const SHAPE_TILES = ['S', 'H', 'A', 'P', 'E'];

export function BdReshapeTConceptScene({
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
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'neutral',
          badge: 'reshape',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'reshape keeps the 1..6 order and only changes rows x cols!'
            : 'reshape는 1~6 순서를 유지한 채 행×열 틀만 바꿔요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#E0F2FE',
        mascot: {
          mood: 'happy',
          badge: '.T',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Transpose .T swaps rows and columns directly!'
            : '전치 .T는 행과 열의 위치 자체를 맞바꿔요!',
        },
        transition: 'iris',
        irisColor: '#0EA5E9',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'reshape vs .T',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'reshape refills in order, while .T flips rows and columns!'
            : 'reshape는 순서대로 모양 변경, .T는 행↔열 뒤집기!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, SHAPE_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(660);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else if (p === 1) sfx.pop(660);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={SHAPE_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`bd-sh-s1-${sceneCycleKey}`} gap={14}>
        <StatusPill text="a = np.array([1, 2, 3, 4, 5, 6])" bg="#0f172a" color="#e2e8f0" />

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <MatrixGrid
            rows={[[1, 2, 3, 4, 5, 6]]}
            title="(6,)"
            accent="#64748b"
            cellWidth={34}
            cellHeight={34}
          />

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 900,
              fontSize: '0.85rem',
              color: '#7c3aed',
              textAlign: 'center',
            }}
          >
            <div>.reshape(2, 3)</div>
            <div style={{ fontSize: '1.2rem' }}>→</div>
          </div>

          <div style={{ opacity: sc1Phase >= 1 ? 1 : 0.25, transition: 'opacity 0.25s ease' }}>
            <MatrixGrid
              rows={[
                [1, 2, 3],
                [4, 5, 6],
              ]}
              title="(2, 3)"
              accent="#7c3aed"
              highlightRow={sc1Phase === 1 ? 0 : -1}
              cellWidth={38}
              cellHeight={34}
            />
          </div>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 900,
              fontSize: '0.85rem',
              color: '#2563eb',
              textAlign: 'center',
              opacity: sc1Phase >= 2 ? 1 : 0.25,
            }}
          >
            <div>.reshape(3, 2)</div>
            <div style={{ fontSize: '1.2rem' }}>→</div>
          </div>

          <div style={{ opacity: sc1Phase >= 2 ? 1 : 0.25, transition: 'opacity 0.25s ease' }}>
            <MatrixGrid
              rows={[
                [1, 2],
                [3, 4],
                [5, 6],
              ]}
              title="(3, 2)"
              accent="#2563eb"
              cellWidth={38}
              cellHeight={32}
            />
          </div>
        </div>

        <StatusPill
          text={isEn ? 'Order stays 1 -> 2 -> 3 -> 4 -> 5 -> 6' : '값 순서 1 -> 2 -> 3 -> 4 -> 5 -> 6 그대로 재배치'}
          bg="#EDE9FE"
          color="#5B21B6"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const flipped = sc2Phase >= 1;
    const done = sc2Phase >= 2;

    return (
      <SceneStage stageKey={`bd-sh-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <MatrixGrid
            rows={[
              [1, 2, 3],
              [4, 5, 6],
            ]}
            title="A  shape (2, 3)"
            accent="#0284c7"
            rowColors={['#DBEAFE', '#FFEDD5']}
            cellWidth={48}
            cellHeight={40}
          />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <StatusPill text="A.T" bg="#0284c7" color="#ffffff" pulse={flipped} />
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 900, color: '#0369a1' }}>
              (r, c) ↔ (c, r)
            </div>
          </div>

          <div style={{ opacity: flipped ? 1 : 0.25, transition: 'opacity 0.25s ease' }}>
            <MatrixGrid
              rows={[
                [1, 4],
                [2, 5],
                [3, 6],
              ]}
              title="A.T  shape (3, 2)"
              accent="#ea580c"
              colColors={['#DBEAFE', '#FFEDD5']}
              cellWidth={48}
              cellHeight={36}
            />
          </div>
        </div>

        <StatusPill
          text={
            done
              ? isEn
                ? 'Row 0 [1, 2, 3] became Col 0!  A[0, 2] == A.T[2, 0] == 3'
                : '0행 [1, 2, 3]이 0열로!  A[0, 2] == A.T[2, 0] == 3'
              : isEn
                ? 'Rows turn into columns (color tracks each row)'
                : '같은 색의 행이 그대로 세로 열로 이동해요'
          }
          bg={done ? '#0f172a' : '#E0F2FE'}
          color={done ? '#fef08a' : '#0369a1'}
          pulse={done}
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`bd-sh-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'stretch' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '294px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '2.5px solid #7c3aed',
            padding: '12px 16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <StatusPill text="A.reshape(3, 2)" bg="#7c3aed" color="#ffffff" />
          <MatrixGrid
            rows={[
              [1, 2],
              [3, 4],
              [5, 6],
            ]}
            accent="#7c3aed"
            cellWidth={42}
            cellHeight={30}
          />
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#4c1d95', textAlign: 'center' }}>
            {isEn ? 'Refill 1..6 in order (shape only)' : '1~6 순서 유지 · 모양만 변경'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '294px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '2.5px solid #0284c7',
            padding: '12px 16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <StatusPill text="A.T" bg="#0284c7" color="#ffffff" pulse={sc3Phase >= 2} />
          <MatrixGrid
            rows={[
              [1, 4],
              [2, 5],
              [3, 6],
            ]}
            accent="#0284c7"
            colColors={['#DBEAFE', '#FFEDD5']}
            cellWidth={42}
            cellHeight={30}
          />
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#075985', textAlign: 'center' }}>
            {isEn ? 'Swap rows <-> columns (transpose)' : '행 ↔ 열 좌표 뒤집기 (전치)'}
          </div>
        </div>
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 3. Lv.7 — BdAxisConceptScene (axis=0 vs axis=1 Aggregation)
 * ========================================================================== */
const AXIS_TILES = ['A', 'X', 'I', 'S'];

export function BdAxisConceptScene({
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
        bgColor: '#DBEAFE',
        mascot: {
          mood: 'neutral',
          badge: 'axis=0 ↓',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'axis=0 squeezes vertically down each column!'
            : 'axis=0은 세로(↓) 방향으로 위아래를 압축해 열별 집계해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: 'axis=1 →',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'axis=1 squeezes horizontally across each row!'
            : 'axis=1은 가로(→) 방향으로 좌우를 압축해 행별 집계해요!',
        },
        transition: 'iris',
        irisColor: '#22C55E',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'axis 0 vs 1',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'axis=0 goes down (columns), axis=1 goes across (rows)!'
            : 'axis=0은 세로 ↓(열별), axis=1은 가로 →(행별) 방향!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, AXIS_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    if (p === 2) sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={AXIS_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const showArrows = sc1Phase >= 1;
    const showSum = sc1Phase >= 2;

    return (
      <SceneStage stageKey={`bd-ax-s1-${sceneCycleKey}`} gap={10}>
        <StatusPill text="M.sum(axis=0)" bg="#2563eb" color="#ffffff" />

        <MatrixGrid
          rows={[
            [1, 2, 3],
            [4, 5, 6],
          ]}
          accent="#2563eb"
          colColors={showArrows ? ['#DBEAFE', '#E0E7FF', '#EDE9FE'] : undefined}
          cellWidth={56}
          cellHeight={40}
        />

        <div style={{ display: 'flex', gap: '34px', opacity: showArrows ? 1 : 0.2 }}>
          {['1+4 ↓', '2+5 ↓', '3+6 ↓'].map((txt, i) => (
            <span
              key={i}
              className={showArrows ? 'cm-bubble-pop' : undefined}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.84rem',
                fontWeight: 900,
                color: '#1d4ed8',
              }}
            >
              {txt}
            </span>
          ))}
        </div>

        <div
          className={showSum ? 'cm-zoom-ring' : undefined}
          style={{
            display: 'flex',
            gap: '10px',
            padding: '8px 14px',
            borderRadius: '14px',
            background: showSum ? '#1d4ed8' : '#CBD5E1',
            color: '#ffffff',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.1rem',
            fontWeight: 900,
            opacity: showSum ? 1 : 0.35,
          }}
        >
          <span>[</span>
          <span style={{ width: '44px', textAlign: 'center' }}>5</span>
          <span style={{ width: '44px', textAlign: 'center' }}>7</span>
          <span style={{ width: '44px', textAlign: 'center' }}>9</span>
          <span>]</span>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const showArrows = sc2Phase >= 1;
    const showSum = sc2Phase >= 2;

    return (
      <SceneStage stageKey={`bd-ax-s2-${sceneCycleKey}`} gap={14}>
        <StatusPill text="M.sum(axis=1)" bg="#16a34a" color="#ffffff" />

        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <MatrixGrid
            rows={[
              [1, 2, 3],
              [4, 5, 6],
            ]}
            accent="#16a34a"
            rowColors={showArrows ? ['#DCFCE7', '#FEF3C7'] : undefined}
            cellWidth={52}
            cellHeight={42}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              opacity: showArrows ? 1 : 0.2,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88rem',
              fontWeight: 900,
              color: '#15803d',
            }}
          >
            <div className={showArrows ? 'cm-bubble-pop' : undefined}>1+2+3 →</div>
            <div className={showArrows ? 'cm-bubble-pop' : undefined}>4+5+6 →</div>
          </div>

          <div
            className={showSum ? 'cm-zoom-ring' : undefined}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              padding: '10px 14px',
              borderRadius: '14px',
              background: showSum ? '#15803d' : '#CBD5E1',
              color: '#ffffff',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.1rem',
              fontWeight: 900,
              opacity: showSum ? 1 : 0.35,
            }}
          >
            <div>6</div>
            <div>15</div>
          </div>
        </div>

        {showSum && <StatusPill text="Result: [6, 15]  shape (2,)" bg="#0f172a" color="#4ade80" />}
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`bd-ax-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'stretch' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '296px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '2.5px solid #2563eb',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <StatusPill text="axis=0  ↓" bg="#2563eb" color="#ffffff" />
          <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#1e3a8a' }}>
            {isEn ? 'Vertical (Per Column)' : '세로 방향 ↓ (열별 집계)'}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              fontWeight: 800,
              color: '#0f172a',
              background: '#EFF6FF',
              padding: '6px 12px',
              borderRadius: '10px',
            }}
          >
            (2, 3) → [5, 7, 9]
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '296px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '2.5px solid #16a34a',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <StatusPill text="axis=1  →" bg="#16a34a" color="#ffffff" pulse={sc3Phase >= 2} />
          <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#14532d' }}>
            {isEn ? 'Horizontal (Per Row)' : '가로 방향 → (행별 집계)'}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              fontWeight: 800,
              color: '#0f172a',
              background: '#F0FDF4',
              padding: '6px 12px',
              borderRadius: '10px',
            }}
          >
            (2, 3) → [6, 15]
          </div>
        </div>
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 4. Lv.8 — BdMatmulConceptScene (Matrix Multiplication A @ B)
 * ========================================================================== */
const MATMUL_TILES = ['M', 'A', 'T', 'M', 'U', 'L'];

export function BdMatmulConceptScene({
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
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'neutral',
          badge: 'Row x Col',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Multiply a row of A by a column of B and sum to fill 1 cell!'
            : '왼쪽 한 행과 오른쪽 한 열을 곱해 더해 결과 한 칸을 채워요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: '(2,3)@(3,2)',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Inner dimensions must match (3 == 3), outer becomes (2, 2)!'
            : '안쪽 숫자(3)가 같아야 곱할 수 있고, 결과는 바깥쪽 (2, 2)!',
        },
        transition: 'iris',
        irisColor: '#22C55E',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'A @ B',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Row x Col dot product & (m, k) @ (k, n) = (m, n)!'
            : '행 × 열 내적과 (m, k) @ (k, n) = (m, n) 공식만 기억하세요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, MATMUL_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(660);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else if (p === 1) sfx.pop(660);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={MATMUL_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const targetCol = sc1Phase >= 2 ? 1 : 0;
    const c00 = sc1Phase >= 1 ? 4 : '?';
    const c01 = sc1Phase >= 2 ? 5 : '?';

    return (
      <SceneStage stageKey={`bd-mm-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <MatrixGrid
            rows={[
              [1, 2, 3],
              [4, 5, 6],
            ]}
            title="A (2, 3)"
            accent="#2563eb"
            highlightRow={0}
            cellWidth={38}
            cellHeight={34}
          />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.3rem', fontWeight: 900, color: '#7c3aed' }}>
            @
          </span>
          <MatrixGrid
            rows={[
              [1, 0],
              [0, 1],
              [1, 1],
            ]}
            title="B (3, 2)"
            accent="#d97706"
            highlightCol={targetCol}
            cellWidth={38}
            cellHeight={30}
          />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.3rem', fontWeight: 900, color: '#0f172a' }}>
            =
          </span>
          <MatrixGrid
            rows={[
              [c00, c01],
              ['.', '.'],
            ]}
            title="C (2, 2)"
            accent="#7c3aed"
            highlightRow={0}
            highlightCol={targetCol}
            cellWidth={40}
            cellHeight={34}
          />
        </div>

        <StatusPill
          text={
            sc1Phase === 0
              ? 'Row 0 [1, 2, 3]  ·  Col 0 [1, 0, 1]'
              : sc1Phase === 1
                ? '1*1 + 2*0 + 3*1 = 4  ->  C[0, 0]'
                : '1*0 + 2*1 + 3*1 = 5  ->  C[0, 1]'
          }
          bg="#0f172a"
          color="#fef08a"
          pulse={sc1Phase >= 1}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const matched = sc2Phase >= 1;
    const showRes = sc2Phase >= 2;

    return (
      <SceneStage stageKey={`bd-mm-s2-${sceneCycleKey}`} gap={16}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.35rem',
            fontWeight: 900,
          }}
        >
          <div
            style={{
              padding: '10px 16px',
              borderRadius: '14px',
              background: '#ffffff',
              border: '2.5px solid #2563eb',
              display: 'flex',
              gap: '4px',
            }}
          >
            <span>(</span>
            <span style={{ color: '#2563eb' }}>2</span>
            <span>,</span>
            <span
              className={matched ? 'cm-zoom-ring' : undefined}
              style={{
                padding: '0 6px',
                borderRadius: '6px',
                background: matched ? '#DCFCE7' : 'transparent',
                color: '#16a34a',
              }}
            >
              3
            </span>
            <span>)</span>
          </div>

          <span style={{ color: '#7c3aed' }}>@</span>

          <div
            style={{
              padding: '10px 16px',
              borderRadius: '14px',
              background: '#ffffff',
              border: '2.5px solid #d97706',
              display: 'flex',
              gap: '4px',
            }}
          >
            <span>(</span>
            <span
              className={matched ? 'cm-zoom-ring' : undefined}
              style={{
                padding: '0 6px',
                borderRadius: '6px',
                background: matched ? '#DCFCE7' : 'transparent',
                color: '#16a34a',
              }}
            >
              3
            </span>
            <span>,</span>
            <span style={{ color: '#d97706' }}>2</span>
            <span>)</span>
          </div>

          <span style={{ color: '#0f172a' }}>→</span>

          <div
            className={showRes ? 'cm-zoom-ring' : undefined}
            style={{
              padding: '10px 16px',
              borderRadius: '14px',
              background: showRes ? '#7c3aed' : '#E2E8F0',
              color: showRes ? '#ffffff' : '#64748b',
              display: 'flex',
              gap: '4px',
            }}
          >
            <span>(</span>
            <span>2</span>
            <span>,</span>
            <span>2</span>
            <span>)</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <StatusPill
            text={isEn ? 'Inner 3 == 3 OK!' : '안쪽 3 == 3 일치!'}
            bg={matched ? '#16a34a' : '#64748b'}
            color="#ffffff"
          />
          {showRes && (
            <MatrixGrid
              rows={[
                [4, 5],
                [10, 11],
              ]}
              title="A @ B"
              accent="#7c3aed"
              cellWidth={46}
              cellHeight={34}
            />
          )}
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`bd-mm-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          borderRadius: '20px',
          background: '#ffffff',
          border: '3px solid #7c3aed',
          boxShadow: '0 12px 26px rgba(15, 23, 42, 0.14)',
          padding: '18px 28px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <StatusPill
          text={isEn ? 'Row x Col Dot Product (A @ B)' : '행 × 열 내적 (A @ B)'}
          bg="#7c3aed"
          color="#ffffff"
        />
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '1.32rem',
            fontWeight: 900,
            color: '#0f172a',
          }}
        >
          (<span style={{ color: '#2563eb' }}>m</span>, <span style={{ color: '#16a34a' }}>k</span>) @ (
          <span style={{ color: '#16a34a' }}>k</span>, <span style={{ color: '#d97706' }}>n</span>) = (
          <span style={{ color: '#2563eb' }}>m</span>, <span style={{ color: '#d97706' }}>n</span>)
        </div>
        <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#475569' }}>
          {isEn
            ? 'Inner k must match · Outer (m, n) is the output shape'
            : '안쪽 k는 반드시 일치 · 바깥쪽 (m, n)이 결과 행렬 크기'}
        </div>
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 5. Lv.13 — BdDataFrameConceptScene (DataFrame Creation & Structure)
 * ========================================================================== */
const TABLE_TILES = ['T', 'A', 'B', 'L', 'E'];

export function BdDataFrameConceptScene({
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
          badge: 'DataFrame',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Dict columns assemble into a labeled table with row indices!'
            : '딕셔너리 열 데이터가 행 인덱스(0,1,2)와 열 이름이 붙은 표로 조립돼요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: '.shape',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Check table size with .shape and column names with .columns!'
            : '.shape로 행×열 크기를, .columns로 열 이름 목록을 바로 확인해요!',
        },
        transition: 'iris',
        irisColor: '#22C55E',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: '3 Parts',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'A DataFrame = Index (rows) + Columns (headers) + Values (cells)!'
            : 'DataFrame은 Index(행), Columns(열), Values(셀) 3요소로 이루어져요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, TABLE_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2000 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  const rows = [
    { idx: 0, name: 'Ana', score: 85 },
    { idx: 1, name: 'Ben', score: 92 },
    { idx: 2, name: 'Cho', score: 78 },
  ];

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={TABLE_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const showCols = sc1Phase >= 1;
    const showIdx = sc1Phase >= 2;

    return (
      <SceneStage stageKey={`bd-df-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <CodeCard
            lines={[
              'data = {',
              '  "name": ["Ana", "Ben", "Cho"],',
              '  "score": [85, 92, 78]',
              '}',
              'df = pd.DataFrame(data)',
            ]}
            highlightLine={sc1Phase === 0 ? 1 : sc1Phase === 1 ? 2 : 4}
            minWidth={308}
            fontSize="0.82rem"
          />

          <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0284c7' }}>→</div>

          <div
            className="cm-card-rise"
            style={{
              borderRadius: '16px',
              background: '#ffffff',
              border: '2.5px solid #0284c7',
              overflow: 'hidden',
              boxShadow: '0 10px 22px rgba(15, 23, 42, 0.14)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88rem',
            }}
          >
            <div style={{ display: 'flex', background: '#0284c7', color: '#ffffff', fontWeight: 900 }}>
              <div style={{ width: '44px', padding: '7px 0', textAlign: 'center', opacity: showIdx ? 1 : 0.25 }}>
                idx
              </div>
              <div style={{ width: '80px', padding: '7px 0', textAlign: 'center', opacity: showCols ? 1 : 0.25 }}>
                name
              </div>
              <div style={{ width: '80px', padding: '7px 0', textAlign: 'center', opacity: showCols ? 1 : 0.25 }}>
                score
              </div>
            </div>
            {rows.map((r) => (
              <div key={r.idx} style={{ display: 'flex', borderTop: '1.5px solid #E2E8F0' }}>
                <div
                  className={showIdx ? 'cm-bubble-pop' : undefined}
                  style={{
                    width: '44px',
                    padding: '7px 0',
                    textAlign: 'center',
                    fontWeight: 900,
                    background: showIdx ? '#FEF3C7' : '#F8FAFC',
                    color: '#92400E',
                    opacity: showIdx ? 1 : 0.2,
                  }}
                >
                  {r.idx}
                </div>
                <div
                  style={{
                    width: '80px',
                    padding: '7px 0',
                    textAlign: 'center',
                    fontWeight: 800,
                    color: '#0f172a',
                    opacity: showCols ? 1 : 0.2,
                  }}
                >
                  {r.name}
                </div>
                <div
                  style={{
                    width: '80px',
                    padding: '7px 0',
                    textAlign: 'center',
                    fontWeight: 800,
                    color: '#0f172a',
                    opacity: showCols ? 1 : 0.2,
                  }}
                >
                  {r.score}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const hiCols = sc2Phase === 1;
    const hiShape = sc2Phase >= 2;

    return (
      <SceneStage stageKey={`bd-df-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div
            style={{
              borderRadius: '16px',
              background: '#ffffff',
              border: hiShape ? '3px solid #16a34a' : '2.5px solid #0284c7',
              overflow: 'hidden',
              boxShadow: '0 10px 22px rgba(15, 23, 42, 0.14)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
            }}
          >
            <div
              className={hiCols ? 'cm-zoom-ring' : undefined}
              style={{
                display: 'flex',
                background: hiCols ? '#F4C427' : '#0284c7',
                color: hiCols ? '#0f172a' : '#ffffff',
                fontWeight: 900,
              }}
            >
              <div style={{ width: '48px', padding: '8px 0', textAlign: 'center' }}>idx</div>
              <div style={{ width: '88px', padding: '8px 0', textAlign: 'center' }}>name</div>
              <div style={{ width: '88px', padding: '8px 0', textAlign: 'center' }}>score</div>
            </div>
            {rows.map((r) => (
              <div
                key={r.idx}
                style={{
                  display: 'flex',
                  borderTop: '1.5px solid #E2E8F0',
                  background: hiShape ? '#F0FDF4' : '#ffffff',
                }}
              >
                <div style={{ width: '48px', padding: '8px 0', textAlign: 'center', fontWeight: 900, color: '#64748b' }}>
                  {r.idx}
                </div>
                <div style={{ width: '88px', padding: '8px 0', textAlign: 'center', fontWeight: 800 }}>{r.name}</div>
                <div style={{ width: '88px', padding: '8px 0', textAlign: 'center', fontWeight: 800 }}>{r.score}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <MemoryBox
              label="df.columns"
              value="['name', 'score']"
              accent="#d97706"
              active={hiCols}
            />
            <MemoryBox
              label="df.shape"
              value="(3, 2)"
              accent="#16a34a"
              active={hiShape}
              badge={isEn ? '3 rows x 2 cols' : '3행 × 2열'}
            />
          </div>
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`bd-df-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
        <MemoryBox
          label="Index"
          value="0, 1, 2"
          accent="#d97706"
          active={sc3Phase >= 0}
          badge={isEn ? 'Rows' : '행 번호'}
        />
        <MemoryBox
          label="Columns"
          value="name, score"
          accent="#0284c7"
          active={sc3Phase >= 1}
          badge={isEn ? 'Headers' : '열 이름'}
        />
        <MemoryBox
          label="Values"
          value="Ana, 85 ..."
          accent="#16a34a"
          active={sc3Phase >= 2}
          badge={isEn ? 'Cells' : '셀 데이터'}
        />
      </div>
      <StatusPill
        text={
          isEn
            ? 'DataFrame = Index + Columns + Values  |  df.shape -> (3, 2)'
            : 'DataFrame 3요소: Index(행) · Columns(열) · Values(셀)'
        }
        bg="#0f172a"
        color="#fef08a"
        pulse={sc3Phase >= 2}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 6. Lv.15 — BdFilterMaskConceptScene (Boolean Masking & Multi-Condition &)
 * ========================================================================== */
const FILTER_TILES = ['F', 'I', 'L', 'T', 'E', 'R'];

export function BdFilterMaskConceptScene({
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
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'neutral',
          badge: 'True/False',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Each condition makes a True/False mask, then & combines them!'
            : '조건식마다 True/False 마스크를 만들고 &로 동시에 만족하는 행을 찾아요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: 'df[mask]',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Pass the mask into df[...] to keep only the True rows!'
            : '완성된 마스크를 df[...]에 넣으면 True인 행만 깔끔하게 추출돼요!',
        },
        transition: 'iris',
        irisColor: '#22C55E',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'Masking',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Wrap each condition in ( ) and join with & or | inside df[...]!'
            : 'df[(cond1) & (cond2)] — 괄호로 조건을 묶고 &로 필터링!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, FILTER_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2000 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  const data = [
    { name: 'Ana', score: 90, age: 22, c1: true, c2: true, both: true },
    { name: 'Ben', score: 70, age: 25, c1: false, c2: true, both: false },
    { name: 'Cho', score: 88, age: 18, c1: true, c2: false, both: false },
    { name: 'Dan', score: 95, age: 21, c1: true, c2: true, both: true },
  ];

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={FILTER_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`bd-fl-s1-${sceneCycleKey}`} gap={10}>
        <div
          style={{
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #7c3aed',
            overflow: 'hidden',
            boxShadow: '0 10px 22px rgba(15, 23, 42, 0.14)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.82rem',
          }}
        >
          <div style={{ display: 'flex', background: '#0f172a', color: '#ffffff', fontWeight: 900 }}>
            <div style={{ width: '64px', padding: '7px 0', textAlign: 'center' }}>name</div>
            <div style={{ width: '62px', padding: '7px 0', textAlign: 'center' }}>score</div>
            <div style={{ width: '54px', padding: '7px 0', textAlign: 'center' }}>age</div>
            <div style={{ width: '98px', padding: '7px 0', textAlign: 'center', color: '#93c5fd' }}>score&gt;=80</div>
            <div
              style={{
                width: '88px',
                padding: '7px 0',
                textAlign: 'center',
                color: '#fcd34d',
                opacity: sc1Phase >= 1 ? 1 : 0.25,
              }}
            >
              age&gt;=20
            </div>
            <div
              style={{
                width: '92px',
                padding: '7px 0',
                textAlign: 'center',
                color: '#4ade80',
                opacity: sc1Phase >= 2 ? 1 : 0.25,
              }}
            >
              c1 &amp; c2
            </div>
          </div>

          {data.map((r, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                borderTop: '1.5px solid #E2E8F0',
                background: sc1Phase >= 2 && r.both ? '#F0FDF4' : '#ffffff',
              }}
            >
              <div style={{ width: '64px', padding: '7px 0', textAlign: 'center', fontWeight: 800 }}>{r.name}</div>
              <div style={{ width: '62px', padding: '7px 0', textAlign: 'center', fontWeight: 700 }}>{r.score}</div>
              <div style={{ width: '54px', padding: '7px 0', textAlign: 'center', fontWeight: 700 }}>{r.age}</div>
              <div
                style={{
                  width: '98px',
                  padding: '7px 0',
                  textAlign: 'center',
                  fontWeight: 900,
                  color: r.c1 ? '#16a34a' : '#dc2626',
                }}
              >
                {r.c1 ? 'True' : 'False'}
              </div>
              <div
                style={{
                  width: '88px',
                  padding: '7px 0',
                  textAlign: 'center',
                  fontWeight: 900,
                  color: r.c2 ? '#16a34a' : '#dc2626',
                  opacity: sc1Phase >= 1 ? 1 : 0.15,
                }}
              >
                {r.c2 ? 'True' : 'False'}
              </div>
              <div
                className={sc1Phase >= 2 && r.both ? 'cm-zoom-ring' : undefined}
                style={{
                  width: '92px',
                  padding: '7px 0',
                  textAlign: 'center',
                  fontWeight: 900,
                  color: r.both ? '#15803d' : '#94a3b8',
                  opacity: sc1Phase >= 2 ? 1 : 0.15,
                }}
              >
                {r.both ? 'True' : 'False'}
              </div>
            </div>
          ))}
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const dimFalse = sc2Phase >= 1;
    const showFiltered = sc2Phase >= 2;

    return (
      <SceneStage stageKey={`bd-fl-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              borderRadius: '14px',
              background: '#ffffff',
              border: '2px solid #94a3b8',
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
            }}
          >
            <div style={{ display: 'flex', background: '#334155', color: '#ffffff', fontWeight: 900 }}>
              <div style={{ width: '58px', padding: '6px 0', textAlign: 'center' }}>name</div>
              <div style={{ width: '54px', padding: '6px 0', textAlign: 'center' }}>score</div>
              <div style={{ width: '62px', padding: '6px 0', textAlign: 'center' }}>mask</div>
            </div>
            {data.map((r, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  borderTop: '1px solid #E2E8F0',
                  opacity: dimFalse && !r.both ? 0.28 : 1,
                  background: r.both ? '#DCFCE7' : '#ffffff',
                  transition: 'opacity 0.25s ease',
                }}
              >
                <div style={{ width: '58px', padding: '6px 0', textAlign: 'center', fontWeight: 800 }}>{r.name}</div>
                <div style={{ width: '54px', padding: '6px 0', textAlign: 'center', fontWeight: 700 }}>{r.score}</div>
                <div
                  style={{
                    width: '62px',
                    padding: '6px 0',
                    textAlign: 'center',
                    fontWeight: 900,
                    color: r.both ? '#15803d' : '#dc2626',
                  }}
                >
                  {r.both ? 'True' : 'False'}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <StatusPill text="df[mask]" bg="#16a34a" color="#ffffff" pulse={dimFalse} />
            <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#16a34a' }}>→</span>
          </div>

          <div
            className={showFiltered ? 'cm-card-rise' : undefined}
            style={{
              borderRadius: '14px',
              background: '#ffffff',
              border: '3px solid #16a34a',
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.86rem',
              opacity: showFiltered ? 1 : 0.25,
              boxShadow: '0 10px 22px rgba(22, 163, 74, 0.2)',
            }}
          >
            <div style={{ display: 'flex', background: '#16a34a', color: '#ffffff', fontWeight: 900 }}>
              <div style={{ width: '64px', padding: '7px 0', textAlign: 'center' }}>name</div>
              <div style={{ width: '60px', padding: '7px 0', textAlign: 'center' }}>score</div>
              <div style={{ width: '50px', padding: '7px 0', textAlign: 'center' }}>age</div>
            </div>
            {data
              .filter((r) => r.both)
              .map((r, i) => (
                <div key={i} style={{ display: 'flex', borderTop: '1px solid #DCFCE7', background: '#F0FDF4' }}>
                  <div style={{ width: '64px', padding: '8px 0', textAlign: 'center', fontWeight: 900 }}>{r.name}</div>
                  <div style={{ width: '60px', padding: '8px 0', textAlign: 'center', fontWeight: 800 }}>{r.score}</div>
                  <div style={{ width: '50px', padding: '8px 0', textAlign: 'center', fontWeight: 800 }}>{r.age}</div>
                </div>
              ))}
          </div>
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`bd-fl-s3-${sceneCycleKey}`} gap={14}>
      <StatusPill text="df[(cond1) & (cond2)]" bg="#0f172a" color="#fef08a" pulse={sc3Phase >= 2} />
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        <MemoryBox
          label="1. Mask"
          value="True / False"
          accent="#7c3aed"
          active={sc3Phase >= 0}
        />
        <MemoryBox
          label="2. Combine"
          value="(c1) & (c2)"
          accent="#2563eb"
          active={sc3Phase >= 1}
        />
        <MemoryBox
          label="3. Filter"
          value="True rows"
          accent="#16a34a"
          active={sc3Phase >= 2}
        />
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 7. Lv.20 — BdGroupByConceptScene (groupby Split -> Apply -> Combine)
 * ========================================================================== */
const GROUP_TILES = ['G', 'R', 'O', 'U', 'P'];

export function BdGroupByConceptScene({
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
          badge: '1. Split',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'First, groupby("team") splits rows into matching team buckets!'
            : '먼저 groupby("team")으로 같은 팀 행끼리 묶어요 (Split)!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: '2-3. Apply',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Apply .mean() to each group and combine into 1 summary row each!'
            : '각 그룹 평균을 구하고(Apply) 요약표 1행씩 합쳐요(Combine)!',
        },
        transition: 'iris',
        irisColor: '#22C55E',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'groupby',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Split -> Apply -> Combine is the core pattern of groupby()!'
            : 'Split → Apply → Combine 3단계가 groupby()의 핵심 공식이에요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, GROUP_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2000 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  const rawRows = [
    { team: 'A', score: 80 },
    { team: 'B', score: 70 },
    { team: 'A', score: 90 },
    { team: 'B', score: 90 },
  ];

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={GROUP_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const split = sc1Phase >= 1;

    return (
      <SceneStage stageKey={`bd-gb-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Raw table */}
          <div
            style={{
              borderRadius: '14px',
              background: '#ffffff',
              border: '2px solid #64748b',
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.86rem',
            }}
          >
            <div style={{ display: 'flex', background: '#334155', color: '#ffffff', fontWeight: 900 }}>
              <div style={{ width: '64px', padding: '6px 0', textAlign: 'center' }}>team</div>
              <div style={{ width: '68px', padding: '6px 0', textAlign: 'center' }}>score</div>
            </div>
            {rawRows.map((r, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  borderTop: '1px solid #E2E8F0',
                  background: r.team === 'A' ? '#EFF6FF' : '#FFFBEB',
                }}
              >
                <div
                  style={{
                    width: '64px',
                    padding: '6px 0',
                    textAlign: 'center',
                    fontWeight: 900,
                    color: r.team === 'A' ? '#1d4ed8' : '#b45309',
                  }}
                >
                  {r.team}
                </div>
                <div style={{ width: '68px', padding: '6px 0', textAlign: 'center', fontWeight: 800 }}>
                  {r.score}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <StatusPill text="SPLIT" bg="#0284c7" color="#ffffff" pulse={split} />
            <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0284c7' }}>→</span>
          </div>

          {/* Two grouped buckets */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', opacity: split ? 1 : 0.25 }}>
            <div
              className={split ? 'cm-bubble-pop' : undefined}
              style={{
                borderRadius: '14px',
                background: '#EFF6FF',
                border: '2.5px solid #2563eb',
                padding: '8px 14px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.88rem',
                fontWeight: 900,
                color: '#1e3a8a',
              }}
            >
              Group A: [80, 90]
            </div>
            <div
              className={split ? 'cm-bubble-pop' : undefined}
              style={{
                borderRadius: '14px',
                background: '#FFFBEB',
                border: '2.5px solid #d97706',
                padding: '8px 14px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.88rem',
                fontWeight: 900,
                color: '#92400e',
              }}
            >
              Group B: [70, 90]
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const applied = sc2Phase >= 1;
    const combined = sc2Phase >= 2;

    return (
      <SceneStage stageKey={`bd-gb-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              style={{
                borderRadius: '12px',
                background: '#EFF6FF',
                border: '2px solid #2563eb',
                padding: '8px 12px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.86rem',
                fontWeight: 900,
                color: '#1e3a8a',
              }}
            >
              A: [80, 90]
            </div>
            <div
              style={{
                borderRadius: '12px',
                background: '#FFFBEB',
                border: '2px solid #d97706',
                padding: '8px 12px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.86rem',
                fontWeight: 900,
                color: '#92400e',
              }}
            >
              B: [70, 90]
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              opacity: applied ? 1 : 0.2,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.84rem',
              fontWeight: 900,
              color: '#15803d',
            }}
          >
            <div className={applied ? 'cm-bubble-pop' : undefined}>.mean() → 85.0</div>
            <div className={applied ? 'cm-bubble-pop' : undefined}>.mean() → 80.0</div>
          </div>

          <div
            className={combined ? 'cm-zoom-ring' : undefined}
            style={{
              borderRadius: '14px',
              background: '#ffffff',
              border: '3px solid #16a34a',
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              opacity: combined ? 1 : 0.25,
              boxShadow: '0 10px 22px rgba(22, 163, 74, 0.2)',
            }}
          >
            <div style={{ display: 'flex', background: '#16a34a', color: '#ffffff', fontWeight: 900 }}>
              <div style={{ width: '64px', padding: '7px 0', textAlign: 'center' }}>team</div>
              <div style={{ width: '76px', padding: '7px 0', textAlign: 'center' }}>mean</div>
            </div>
            <div style={{ display: 'flex', borderTop: '1px solid #DCFCE7' }}>
              <div style={{ width: '64px', padding: '8px 0', textAlign: 'center', fontWeight: 900, color: '#1d4ed8' }}>
                A
              </div>
              <div style={{ width: '76px', padding: '8px 0', textAlign: 'center', fontWeight: 900 }}>85.0</div>
            </div>
            <div style={{ display: 'flex', borderTop: '1px solid #DCFCE7' }}>
              <div style={{ width: '64px', padding: '8px 0', textAlign: 'center', fontWeight: 900, color: '#b45309' }}>
                B
              </div>
              <div style={{ width: '76px', padding: '8px 0', textAlign: 'center', fontWeight: 900 }}>80.0</div>
            </div>
          </div>
        </div>

        <StatusPill
          text={isEn ? 'APPLY .mean()  ->  COMBINE summary table' : 'APPLY 평균 계산 → COMBINE 요약표 완성'}
          bg="#0f172a"
          color="#4ade80"
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`bd-gb-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <MemoryBox
          label="1. SPLIT"
          value={isEn ? 'Group keys' : '팀별 묶기'}
          accent="#0284c7"
          active={sc3Phase >= 0}
        />
        <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#64748b' }}>→</span>
        <MemoryBox
          label="2. APPLY"
          value="mean / sum"
          accent="#7c3aed"
          active={sc3Phase >= 1}
        />
        <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#64748b' }}>→</span>
        <MemoryBox
          label="3. COMBINE"
          value={isEn ? '1 row each' : '요약표 합치기'}
          accent="#16a34a"
          active={sc3Phase >= 2}
        />
      </div>
      <StatusPill
        text='df.groupby("team")["score"].mean()'
        bg="#0f172a"
        color="#fef08a"
        pulse={sc3Phase >= 2}
      />
    </SceneStage>
  );
}

/* ============================================================================
 * 8. Lv.21 — BdMergeConceptScene (pd.merge inner vs left)
 * ========================================================================== */
const MERGE_TILES = ['M', 'E', 'R', 'G', 'E'];

export function BdMergeConceptScene({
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
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'neutral',
          badge: 'inner',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'how="inner" keeps only rows with matching keys in both tables!'
            : 'how="inner"는 양쪽 표에 공통 키 짝이 있는 행만 남겨요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#E0F2FE',
        mascot: {
          mood: 'happy',
          badge: 'left',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'how="left" keeps all left rows and fills missing matches with NaN!'
            : 'how="left"는 왼쪽 행을 전부 유지하고 짝이 없으면 NaN으로 채워요!',
        },
        transition: 'iris',
        irisColor: '#0EA5E9',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'inner vs left',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'inner = matched pairs only, left = all left rows (+ NaN)!'
            : 'inner는 짝 있는 행만, left는 왼쪽 전부 유지(+ NaN)!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, MERGE_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(540);
    else if (p === 1) sfx.pop(660);
    else sfx.ding([523, 659, 784]);
  });

  const leftTbl = [
    { id: 1, name: 'Ana', match: true },
    { id: 2, name: 'Ben', match: true },
    { id: 3, name: 'Cho', match: false },
  ];
  const rightTbl = [
    { id: 1, score: 90, match: true },
    { id: 2, score: 85, match: true },
    { id: 4, score: 70, match: false },
  ];

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={MERGE_TILES} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const link = sc1Phase >= 1;
    const showRes = sc1Phase >= 2;

    return (
      <SceneStage stageKey={`bd-mg-s1-${sceneCycleKey}`} gap={12}>
        <StatusPill text='pd.merge(users, scores, on="id", how="inner")' bg="#7c3aed" color="#ffffff" />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Left table */}
          <div
            style={{
              borderRadius: '12px',
              background: '#ffffff',
              border: '2px solid #2563eb',
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
            }}
          >
            <div style={{ display: 'flex', background: '#2563eb', color: '#ffffff', fontWeight: 900 }}>
              <div style={{ width: '34px', padding: '5px 0', textAlign: 'center' }}>id</div>
              <div style={{ width: '54px', padding: '5px 0', textAlign: 'center' }}>name</div>
            </div>
            {leftTbl.map((r) => (
              <div
                key={r.id}
                style={{
                  display: 'flex',
                  borderTop: '1px solid #E2E8F0',
                  background: link && r.match ? '#DCFCE7' : '#ffffff',
                  opacity: link && !r.match ? 0.35 : 1,
                }}
              >
                <div style={{ width: '34px', padding: '5px 0', textAlign: 'center', fontWeight: 900 }}>{r.id}</div>
                <div style={{ width: '54px', padding: '5px 0', textAlign: 'center', fontWeight: 700 }}>{r.name}</div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              fontWeight: 900,
              color: '#16a34a',
              opacity: link ? 1 : 0.25,
            }}
          >
            <div>1 ↔ 1</div>
            <div>2 ↔ 2</div>
            <div style={{ color: '#94a3b8' }}>3 ✕ 4</div>
          </div>

          {/* Right table */}
          <div
            style={{
              borderRadius: '12px',
              background: '#ffffff',
              border: '2px solid #d97706',
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
            }}
          >
            <div style={{ display: 'flex', background: '#d97706', color: '#ffffff', fontWeight: 900 }}>
              <div style={{ width: '34px', padding: '5px 0', textAlign: 'center' }}>id</div>
              <div style={{ width: '56px', padding: '5px 0', textAlign: 'center' }}>score</div>
            </div>
            {rightTbl.map((r) => (
              <div
                key={r.id}
                style={{
                  display: 'flex',
                  borderTop: '1px solid #E2E8F0',
                  background: link && r.match ? '#DCFCE7' : '#ffffff',
                  opacity: link && !r.match ? 0.35 : 1,
                }}
              >
                <div style={{ width: '34px', padding: '5px 0', textAlign: 'center', fontWeight: 900 }}>{r.id}</div>
                <div style={{ width: '56px', padding: '5px 0', textAlign: 'center', fontWeight: 700 }}>{r.score}</div>
              </div>
            ))}
          </div>

          <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#7c3aed' }}>→</span>

          {/* Inner result */}
          <div
            className={showRes ? 'cm-zoom-ring' : undefined}
            style={{
              borderRadius: '12px',
              background: '#ffffff',
              border: '3px solid #7c3aed',
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              opacity: showRes ? 1 : 0.25,
            }}
          >
            <div style={{ display: 'flex', background: '#7c3aed', color: '#ffffff', fontWeight: 900 }}>
              <div style={{ width: '34px', padding: '6px 0', textAlign: 'center' }}>id</div>
              <div style={{ width: '54px', padding: '6px 0', textAlign: 'center' }}>name</div>
              <div style={{ width: '56px', padding: '6px 0', textAlign: 'center' }}>score</div>
            </div>
            <div style={{ display: 'flex', borderTop: '1px solid #EDE9FE' }}>
              <div style={{ width: '34px', padding: '6px 0', textAlign: 'center', fontWeight: 900 }}>1</div>
              <div style={{ width: '54px', padding: '6px 0', textAlign: 'center', fontWeight: 800 }}>Ana</div>
              <div style={{ width: '56px', padding: '6px 0', textAlign: 'center', fontWeight: 800 }}>90</div>
            </div>
            <div style={{ display: 'flex', borderTop: '1px solid #EDE9FE' }}>
              <div style={{ width: '34px', padding: '6px 0', textAlign: 'center', fontWeight: 900 }}>2</div>
              <div style={{ width: '54px', padding: '6px 0', textAlign: 'center', fontWeight: 800 }}>Ben</div>
              <div style={{ width: '56px', padding: '6px 0', textAlign: 'center', fontWeight: 800 }}>85</div>
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const showNan = sc2Phase >= 1;
    const showRes = sc2Phase >= 2;

    return (
      <SceneStage stageKey={`bd-mg-s2-${sceneCycleKey}`} gap={12}>
        <StatusPill text='pd.merge(users, scores, on="id", how="left")' bg="#0284c7" color="#ffffff" />

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              borderRadius: '12px',
              background: '#ffffff',
              border: '2.5px solid #0284c7',
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
            }}
          >
            <div style={{ display: 'flex', background: '#0284c7', color: '#ffffff', fontWeight: 900 }}>
              <div style={{ width: '36px', padding: '6px 0', textAlign: 'center' }}>id</div>
              <div style={{ width: '60px', padding: '6px 0', textAlign: 'center' }}>name</div>
            </div>
            {leftTbl.map((r) => (
              <div key={r.id} style={{ display: 'flex', borderTop: '1px solid #E2E8F0', background: '#E0F2FE' }}>
                <div style={{ width: '36px', padding: '6px 0', textAlign: 'center', fontWeight: 900 }}>{r.id}</div>
                <div style={{ width: '60px', padding: '6px 0', textAlign: 'center', fontWeight: 800 }}>{r.name}</div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '7px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              fontWeight: 900,
              color: '#0369a1',
            }}
          >
            <div>1 → 90</div>
            <div>2 → 85</div>
            <div style={{ color: '#d97706', opacity: showNan ? 1 : 0.25 }}>3 → NaN</div>
          </div>

          <div
            className={showRes ? 'cm-zoom-ring' : undefined}
            style={{
              borderRadius: '14px',
              background: '#ffffff',
              border: '3px solid #0284c7',
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.84rem',
              opacity: showRes ? 1 : 0.3,
              boxShadow: '0 10px 22px rgba(2, 132, 199, 0.2)',
            }}
          >
            <div style={{ display: 'flex', background: '#0284c7', color: '#ffffff', fontWeight: 900 }}>
              <div style={{ width: '36px', padding: '6px 0', textAlign: 'center' }}>id</div>
              <div style={{ width: '58px', padding: '6px 0', textAlign: 'center' }}>name</div>
              <div style={{ width: '64px', padding: '6px 0', textAlign: 'center' }}>score</div>
            </div>
            <div style={{ display: 'flex', borderTop: '1px solid #E0F2FE' }}>
              <div style={{ width: '36px', padding: '6px 0', textAlign: 'center', fontWeight: 900 }}>1</div>
              <div style={{ width: '58px', padding: '6px 0', textAlign: 'center', fontWeight: 800 }}>Ana</div>
              <div style={{ width: '64px', padding: '6px 0', textAlign: 'center', fontWeight: 800 }}>90.0</div>
            </div>
            <div style={{ display: 'flex', borderTop: '1px solid #E0F2FE' }}>
              <div style={{ width: '36px', padding: '6px 0', textAlign: 'center', fontWeight: 900 }}>2</div>
              <div style={{ width: '58px', padding: '6px 0', textAlign: 'center', fontWeight: 800 }}>Ben</div>
              <div style={{ width: '64px', padding: '6px 0', textAlign: 'center', fontWeight: 800 }}>85.0</div>
            </div>
            <div style={{ display: 'flex', borderTop: '1px solid #E0F2FE', background: '#FEF3C7' }}>
              <div style={{ width: '36px', padding: '6px 0', textAlign: 'center', fontWeight: 900 }}>3</div>
              <div style={{ width: '58px', padding: '6px 0', textAlign: 'center', fontWeight: 800 }}>Cho</div>
              <div style={{ width: '64px', padding: '6px 0', textAlign: 'center', fontWeight: 900, color: '#b45309' }}>
                NaN
              </div>
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`bd-mg-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'stretch' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '296px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '2.5px solid #7c3aed',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <StatusPill text='how="inner"' bg="#7c3aed" color="#ffffff" />
          <div style={{ fontSize: '0.94rem', fontWeight: 900, color: '#4c1d95', textAlign: 'center' }}>
            {isEn ? 'Keep matched keys only' : '양쪽 짝이 있는 행만 유지'}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.86rem',
              fontWeight: 800,
              background: '#F5F3FF',
              padding: '6px 12px',
              borderRadius: '10px',
              color: '#0f172a',
            }}
          >
            id: 1, 2 (2 rows)
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '296px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '2.5px solid #0284c7',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <StatusPill text='how="left"' bg="#0284c7" color="#ffffff" pulse={sc3Phase >= 2} />
          <div style={{ fontSize: '0.94rem', fontWeight: 900, color: '#075985', textAlign: 'center' }}>
            {isEn ? 'Keep all left rows (missing -> NaN)' : '왼쪽 전부 유지 (짝 없으면 NaN)'}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.86rem',
              fontWeight: 800,
              background: '#F0F9FF',
              padding: '6px 12px',
              borderRadius: '10px',
              color: '#0f172a',
            }}
          >
            id: 1, 2, 3 (+ NaN)
          </div>
        </div>
      </div>
    </SceneStage>
  );
}
