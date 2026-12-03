'use client';

import React, { useEffect, useRef } from 'react';
import type { MotionSfxPlayer } from './motionSfx';
import type { ConceptSceneState } from './registry';

interface ForConceptSceneProps {
  sceneIndex: number;
  sceneLocalMs: number;
  sceneCycleKey: number;
  isEn: boolean;
  sfx: MotionSfxPlayer;
  onSceneMetaChange: (meta: ConceptSceneState) => void;
}

const TITLE_TILES = [
  { ch: 'F', bg: '#5BB7DF', r0: '-22deg', r1: '6deg', r2: '-4deg', offsetY: 0, delay: 0.05 },
  { ch: 'O', bg: '#F4C427', r0: '20deg', r1: '-6deg', r2: '4deg', offsetY: -14, delay: 0.16 },
  { ch: 'R', bg: '#8BC34A', r0: '-18deg', r1: '5deg', r2: '-3deg', offsetY: 6, delay: 0.27 },
];

const RANGE_ITEMS = [
  { num: '0', ko: '1번째', en: '1st', bg: '#2563EB', delay: '0.16s' },
  { num: '1', ko: '2번째', en: '2nd', bg: '#059669', delay: '0.34s' },
  { num: '2', ko: '3번째', en: '3rd', bg: '#D97706', delay: '0.52s' },
];

export function ForConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ForConceptSceneProps) {
  const lastFiredKeyRef = useRef<string>('');
  const sc1StepRef = useRef<number>(0);
  const sc2StepRef = useRef<number>(0);

  // Scene 1: 3 repetitions of `print("Hi")` at 850ms, 1650ms, 2450ms
  const sc1Count =
    sceneIndex === 1
      ? (sceneLocalMs >= 850 ? 1 : 0) +
        (sceneLocalMs >= 1650 ? 1 : 0) +
        (sceneLocalMs >= 2450 ? 1 : 0)
      : 3;

  // Scene 2: `i` counts 0 -> 1 -> 2 at 700ms, 1600ms, 2500ms
  const sc2Count =
    sceneIndex === 2
      ? (sceneLocalMs >= 700 ? 1 : 0) +
        (sceneLocalMs >= 1600 ? 1 : 0) +
        (sceneLocalMs >= 2500 ? 1 : 0)
      : 3;

  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    sc1StepRef.current = 0;
    sc2StepRef.current = 0;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(460 + i * 85, tile.delay));
    } else if (sceneIndex === 1) {
      onSceneMetaChange({
        bgColor: '#2F74D0',
        mascot: { mood: 'neutral', badge: 'x3', badgeBg: '#F4C427' },
      });
      sfx.whoosh();
    } else if (sceneIndex === 2) {
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'neutral', badge: 'i', badgeBg: '#2F74D0' },
      });
      sfx.pop(520, 0.05);
    } else {
      onSceneMetaChange({
        bgColor: '#5EC2F2',
        transition: 'iris',
        irisColor: '#FFF7E0',
        mascot: { mood: 'happy', badge: '★', badgeBg: '#F4C427' },
      });
      sfx.whoosh();
      const t1 = window.setTimeout(() => sfx.pop(520), 220);
      const t2 = window.setTimeout(() => sfx.pop(620), 400);
      const t3 = window.setTimeout(() => sfx.pop(720), 580);
      const t4 = window.setTimeout(() => sfx.ding([523, 659, 784]), 800);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.clearTimeout(t3);
        window.clearTimeout(t4);
      };
    }
  }, [sceneIndex, sceneCycleKey, sfx, onSceneMetaChange]);

  useEffect(() => {
    if (sceneIndex === 1 && sc1Count > sc1StepRef.current) {
      sc1StepRef.current = sc1Count;
      if (sc1Count === 3) {
        onSceneMetaChange({
          bgColor: '#2F74D0',
          mascot: { mood: 'happy', badge: '✓', badgeBg: '#88C136' },
        });
        sfx.ding([523, 659]);
      } else {
        sfx.pop(500 + sc1Count * 75);
      }
    }
  }, [sceneIndex, sc1Count, sfx, onSceneMetaChange]);

  useEffect(() => {
    if (sceneIndex === 2 && sc2Count > sc2StepRef.current) {
      sc2StepRef.current = sc2Count;
      if (sc2Count === 3) {
        onSceneMetaChange({
          bgColor: '#88C136',
          mascot: { mood: 'happy', badge: '✓', badgeBg: '#2F74D0' },
        });
        sfx.ding([523, 659]);
      } else {
        sfx.pop(500 + sc2Count * 75);
      }
    }
  }, [sceneIndex, sc2Count, sfx, onSceneMetaChange]);

  // Scene 0: Kinetic Title "F O R"
  if (sceneIndex === 0) {
    return (
      <div
        key={`for-sc0-${sceneCycleKey}`}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          className="cm-burst-anim"
          style={{ position: 'absolute', width: '310px', height: '310px', pointerEvents: 'none' }}
          viewBox="0 0 200 200"
        >
          <g strokeWidth="4" strokeLinecap="round">
            <line x1="100" y1="10" x2="100" y2="34" stroke="#F4B41A" />
            <line x1="164" y1="36" x2="147" y2="53" stroke="#4DB6E5" />
            <line x1="190" y1="100" x2="166" y2="100" stroke="#EF765E" />
            <line x1="164" y1="164" x2="147" y2="147" stroke="#8BC34A" />
            <line x1="100" y1="190" x2="100" y2="166" stroke="#8B5CF6" />
            <line x1="36" y1="164" x2="53" y2="147" stroke="#4DB6E5" />
            <line x1="10" y1="100" x2="34" y2="100" stroke="#EF765E" />
            <line x1="36" y1="36" x2="53" y2="53" stroke="#8BC34A" />
          </g>
        </svg>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', zIndex: 2 }}>
          {TITLE_TILES.map((tile) => (
            <div
              key={tile.ch}
              className="cm-tile-drop"
              style={
                {
                  width: '82px',
                  height: '82px',
                  borderRadius: '20px',
                  background: tile.bg,
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '2.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 12px 24px rgba(15, 23, 42, 0.16)',
                  marginTop: `${tile.offsetY}px`,
                  animationDelay: `${tile.delay}s`,
                  '--r0': tile.r0,
                  '--r1': tile.r1,
                  '--r2': tile.r2,
                } as React.CSSProperties
              }
            >
              {tile.ch}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Scene 1 (`print("Hi")` x3) & Scene 2 (`print(i)` -> 0, 1, 2) on pixel-locked identical grid
  if (sceneIndex === 1 || sceneIndex === 2) {
    const isCountScene = sceneIndex === 2;
    const stepCount = isCountScene ? sc2Count : sc1Count;
    const isDone = stepCount === 3;
    const outputs = isCountScene
      ? ['0', '1', '2'].slice(0, stepCount)
      : ['Hi', 'Hi', 'Hi'].slice(0, stepCount);

    return (
      <div
        key={`for-sc${sceneIndex}-${sceneCycleKey}`}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '0 132px 0 34px',
          gap: '18px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '266px 32px 198px',
            gap: '12px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left Code Card */}
          <div
            style={{
              width: '266px',
              height: '136px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '18px',
              border: '3.5px solid #ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              justifyContent: 'center',
              padding: '0 16px',
              gap: '10px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.12rem',
              fontWeight: 900,
              whiteSpace: 'pre',
            }}
          >
            {/* Line 1: for i in range(3): + live loop pill */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '4px 6px',
                borderRadius: '8px',
                background: stepCount > 0 ? '#eff6ff' : 'transparent',
                transition: 'background 0.2s ease',
              }}
            >
              <span>
                <span style={{ color: '#7c3aed' }}>for </span>
                <span style={{ color: '#d97706' }}>i </span>
                <span style={{ color: '#7c3aed' }}>in </span>
                <span style={{ color: '#2563eb' }}>range(</span>
                <span style={{ color: '#059669' }}>3</span>
                <span style={{ color: '#2563eb' }}>)</span>
                <span style={{ color: '#d97706' }}>:</span>
              </span>

              {stepCount > 0 && (
                <span
                  key={`loop-pill-${sceneIndex}-${stepCount}`}
                  className="cm-zoom-ring"
                  style={{
                    padding: '1px 7px',
                    borderRadius: '999px',
                    background: isCountScene ? '#d97706' : '#2563eb',
                    color: '#ffffff',
                    fontSize: '0.72rem',
                    fontWeight: 900,
                  }}
                >
                  {isCountScene ? `i=${stepCount - 1}` : `${stepCount}/3`}
                </span>
              )}
            </div>

            {/* Line 2:     print("Hi") /     print(i) */}
            <div
              key={`body-pulse-${sceneIndex}-${stepCount}`}
              style={{
                padding: '4px 6px',
                borderRadius: '8px',
                background: stepCount > 0 ? '#dcfce7' : 'transparent',
                transition: 'background 0.2s ease',
              }}
            >
              <span>    </span>
              <span style={{ color: '#2563eb' }}>print(</span>
              {isCountScene ? (
                <span style={{ color: '#d97706' }}>i</span>
              ) : (
                <span style={{ color: '#db2777' }}>&quot;Hi&quot;</span>
              )}
              <span style={{ color: '#2563eb' }}>)</span>
            </div>
          </div>

          <span
            style={{
              textAlign: 'center',
              color: stepCount > 0 ? '#ffffff' : 'rgba(255,255,255,0.45)',
              fontSize: '1.85rem',
              fontWeight: 900,
              transition: 'color 0.25s ease',
            }}
          >
            →
          </span>

          {/* Right Terminal showing 3 stacked outputs */}
          <div
            style={{
              width: '198px',
              height: '136px',
              boxSizing: 'border-box',
              background: '#0f172a',
              borderRadius: '18px',
              border: '4px solid #ffffff',
              padding: '10px 16px',
              boxShadow: '0 14px 30px rgba(15, 23, 42, 0.26)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ width: '9px', height: '9px', borderRadius: '999px', background: '#f87171' }} />
                <span style={{ width: '9px', height: '9px', borderRadius: '999px', background: '#fbbf24' }} />
                <span style={{ width: '9px', height: '9px', borderRadius: '999px', background: '#34d399' }} />
              </div>
              {isDone && (
                <span
                  className="cm-zoom-ring"
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '999px',
                    background: '#88C136',
                    color: '#ffffff',
                    fontSize: '0.82rem',
                    fontWeight: 900,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  ✓
                </span>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                gap: '2px',
                minHeight: '82px',
                fontFamily: 'var(--font-mono)',
                fontSize: '1.18rem',
                fontWeight: 900,
                lineHeight: 1.35,
              }}
            >
              {outputs.length === 0 ? (
                <span style={{ color: '#64748b', marginTop: '20px' }}>$ _</span>
              ) : (
                outputs.map((line, idx) => (
                  <div
                    key={`${sceneIndex}-out-${idx}`}
                    className="cm-zoom-ring"
                    style={{ color: isCountScene ? '#fbbf24' : '#34d399' }}
                  >
                    {line}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            color: '#ffffff',
            fontWeight: 900,
            fontSize: '1.34rem',
            letterSpacing: '-0.02em',
            textShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
          }}
        >
          {isCountScene
            ? isEn
              ? 'i starts at 0 and counts up one by one!'
              : 'i에는 0부터 1씩 커지며 차례로 들어가요!'
            : isEn
              ? 'range(3) repeats the code inside 3 times!'
              : 'range(3)은 안쪽 코드를 3번 반복해요!'}
        </div>
      </div>
    );
  }

  // Scene 3: Visual Summary — `range(3)` produces `0, 1, 2` (3 numbers starting from 0)
  return (
    <div
      key={`for-sc3-${sceneCycleKey}`}
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '0 132px 0 34px',
        gap: '16px',
      }}
    >
      <div
        className="cm-card-rise"
        style={{
          width: '100%',
          boxSizing: 'border-box',
          background: '#ffffff',
          borderRadius: '22px',
          padding: '20px 24px',
          boxShadow: '0 14px 30px rgba(15, 23, 42, 0.18)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '14px',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '1.5rem',
            fontWeight: 900,
            color: '#2563eb',
          }}
        >
          range(<span style={{ color: '#059669' }}>3</span>)
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', width: '100%' }}>
          {RANGE_ITEMS.map((item) => (
            <div
              key={item.num}
              className="cm-tile-drop"
              style={{
                borderRadius: '16px',
                background: '#f8fafc',
                border: '2px solid #e2e8f0',
                padding: '12px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                animationDelay: item.delay,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '2.1rem',
                  fontWeight: 900,
                  color: item.bg,
                  lineHeight: 1.05,
                }}
              >
                {item.num}
              </span>
              <span style={{ fontSize: '0.84rem', fontWeight: 900, color: '#64748b' }}>
                {isEn ? item.en : item.ko}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="cm-card-rise"
        style={{
          color: '#ffffff',
          fontWeight: 900,
          fontSize: '1.34rem',
          letterSpacing: '-0.02em',
          textShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
          animationDelay: '0.58s',
        }}
      >
        {isEn ? 'range(3) makes 3 numbers from 0: 0, 1, 2!' : 'range(3)은 0부터 3개(0, 1, 2)를 만들어요!'}
      </div>
    </div>
  );
}
