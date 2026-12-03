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

const MANUAL_LINES = [
  'print("Hello", 0)',
  'print("Hello", 1)',
  'print("Hello", 2)',
  'print("Hello", 3)',
  'print("Hello", 4)',
];
const LINE_LEN = MANUAL_LINES[0].length; // 17 chars each
const TOTAL_MANUAL_CHARS = LINE_LEN * MANUAL_LINES.length; // 85 chars

const RANGE_VALS = [0, 1, 2, 3, 4];
// Centers of 5 equal columns in a 360px SVG viewBox
const SLOT_X = [36, 108, 180, 252, 324];

function renderManualPrintLine(text: string) {
  if (!text) return null;
  const openIdx = text.indexOf('(');
  if (openIdx === -1) return <span style={{ color: '#2563eb' }}>{text}</span>;
  const commaIdx = text.indexOf(',');
  const closeIdx = text.indexOf(')');

  const fnPart = text.slice(0, openIdx + 1);
  if (commaIdx === -1) {
    const strPart = closeIdx === -1 ? text.slice(openIdx + 1) : text.slice(openIdx + 1, closeIdx);
    const tail = closeIdx === -1 ? '' : text.slice(closeIdx);
    return (
      <>
        <span style={{ color: '#2563eb' }}>{fnPart}</span>
        <span style={{ color: '#db2777' }}>{strPart}</span>
        <span style={{ color: '#2563eb' }}>{tail}</span>
      </>
    );
  }
  const strPart = text.slice(openIdx + 1, commaIdx);
  const comma = ',';
  const numPart = closeIdx === -1 ? text.slice(commaIdx + 1) : text.slice(commaIdx + 1, closeIdx);
  const tail = closeIdx === -1 ? '' : text.slice(closeIdx);
  return (
    <>
      <span style={{ color: '#2563eb' }}>{fnPart}</span>
      <span style={{ color: '#db2777' }}>{strPart}</span>
      <span style={{ color: '#64748b' }}>{comma}</span>
      <span style={{ color: '#059669' }}>{numPart}</span>
      <span style={{ color: '#2563eb' }}>{tail}</span>
    </>
  );
}

export function ForConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ForConceptSceneProps) {
  const lastFiredKeyRef = useRef<string>('');
  const sc1LineRef = useRef<number>(0);
  const sc1TiredRef = useRef<boolean>(false);
  const sc2StepRef = useRef<number>(0);
  const sc3StepRef = useRef<number>(-1);

  // Scene 1: Rapidly types all 5 lines `print("Hello", 0..4)` (500..3220ms, 32ms/char)
  const sc1Chars =
    sceneIndex === 1
      ? Math.max(0, Math.min(TOTAL_MANUAL_CHARS, Math.floor((sceneLocalMs - 500) / 32)))
      : TOTAL_MANUAL_CHARS;
  const sc1CompletedLines = Math.floor(sc1Chars / LINE_LEN);

  // Scene 2: Clean 2-line `for i in range(5):` runs 5 iterations (600, 1150, 1700, 2250, 2800ms)
  const sc2Count =
    sceneIndex === 2
      ? sceneLocalMs < 600
        ? 0
        : Math.min(5, Math.floor((sceneLocalMs - 600) / 550) + 1)
      : 5;

  // Scene 3: `range(5)` lights up [0, 1, 2, 3, 4] one by one (550, 1250, 1950, 2650, 3350ms) and sends each to `i`
  const sc3ActiveIdx =
    sceneIndex === 3
      ? sceneLocalMs < 550
        ? -1
        : Math.min(4, Math.floor((sceneLocalMs - 550) / 700))
      : 4;

  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    sc1LineRef.current = 0;
    sc1TiredRef.current = false;
    sc2StepRef.current = 0;
    sc3StepRef.current = -1;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(460 + i * 85, tile.delay));
    } else if (sceneIndex === 1) {
      onSceneMetaChange({
        bgColor: '#2F74D0',
        mascot: { mood: 'neutral', badge: 'x5', badgeBg: '#F4C427' },
      });
      sfx.whoosh();
    } else if (sceneIndex === 2) {
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'neutral', badge: 'for', badgeBg: '#2F74D0' },
      });
      sfx.pop(520, 0.05);
    } else {
      onSceneMetaChange({
        bgColor: '#5EC2F2',
        transition: 'iris',
        irisColor: '#FFF7E0',
        mascot: { mood: 'happy', badge: 'i', badgeBg: '#F4C427' },
      });
      sfx.whoosh();
    }
  }, [sceneIndex, sceneCycleKey, sfx, onSceneMetaChange]);

  // Scene 1 SFX & tired mascot reaction as tedious lines pile up
  useEffect(() => {
    if (sceneIndex !== 1) return;
    if (sc1CompletedLines > sc1LineRef.current) {
      sc1LineRef.current = sc1CompletedLines;
      sfx.pop(430 + sc1CompletedLines * 25);
    }
    if (sc1CompletedLines >= 3 && !sc1TiredRef.current) {
      sc1TiredRef.current = true;
      onSceneMetaChange({
        bgColor: '#2F74D0',
        mascot: { mood: 'tired', badge: '...', badgeBg: '#EF765E' },
      });
      sfx.boing();
    }
  }, [sceneIndex, sc1CompletedLines, sfx, onSceneMetaChange]);

  // Scene 2 SFX & happy mascot on 5th iteration
  useEffect(() => {
    if (sceneIndex !== 2) return;
    if (sc2Count > sc2StepRef.current) {
      sc2StepRef.current = sc2Count;
      if (sc2Count === 5) {
        onSceneMetaChange({
          bgColor: '#88C136',
          mascot: { mood: 'happy', badge: '✓', badgeBg: '#2F74D0' },
        });
        sfx.ding([523, 659, 784]);
      } else {
        sfx.pop(480 + sc2Count * 55);
      }
    }
  }, [sceneIndex, sc2Count, sfx, onSceneMetaChange]);

  // Scene 3 SFX as each slot [0..4] lights up and feeds into `i`
  useEffect(() => {
    if (sceneIndex !== 3) return;
    if (sc3ActiveIdx > sc3StepRef.current) {
      sc3StepRef.current = sc3ActiveIdx;
      if (sc3ActiveIdx === 4) {
        onSceneMetaChange({
          bgColor: '#5EC2F2',
          mascot: { mood: 'happy', badge: '★', badgeBg: '#F4C427' },
        });
        sfx.ding([523, 659, 784]);
      } else {
        sfx.pop(480 + sc3ActiveIdx * 60);
      }
    }
  }, [sceneIndex, sc3ActiveIdx, sfx, onSceneMetaChange]);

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

  // Scene 1: Typing 5 repetitive lines `print("Hello", 0)` .. `print("Hello", 4)`
  if (sceneIndex === 1) {
    const activeTypingLine = sc1Chars < TOTAL_MANUAL_CHARS ? Math.floor(sc1Chars / LINE_LEN) : -1;

    return (
      <div
        key={`for-sc1-${sceneCycleKey}`}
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
          style={{
            display: 'grid',
            gridTemplateColumns: '268px 30px 198px',
            gap: '12px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left Code Card: 5 repetitive print lines typed live */}
          <div
            style={{
              width: '268px',
              height: '164px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '18px',
              border: '3.5px solid #ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: '0 18px',
              gap: '4px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.96rem',
              fontWeight: 900,
              whiteSpace: 'pre',
            }}
          >
            {MANUAL_LINES.map((fullLine, idx) => {
              const lineStart = idx * LINE_LEN;
              const visibleCount = Math.max(0, Math.min(LINE_LEN, sc1Chars - lineStart));
              const slice = fullLine.slice(0, visibleCount);
              const showCaret = idx === activeTypingLine;
              return (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', minHeight: '24px' }}>
                  {renderManualPrintLine(slice)}
                  {showCaret && (
                    <span
                      style={{
                        display: 'inline-block',
                        width: '2.5px',
                        height: '16px',
                        background: '#2563eb',
                        marginLeft: '1px',
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <span
            style={{
              textAlign: 'center',
              color: sc1CompletedLines > 0 ? '#ffffff' : 'rgba(255,255,255,0.45)',
              fontSize: '1.85rem',
              fontWeight: 900,
              transition: 'color 0.2s ease',
            }}
          >
            →
          </span>

          {/* Right Terminal: 5 output lines */}
          <div
            style={{
              width: '198px',
              height: '164px',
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
            <div style={{ display: 'flex', gap: '6px' }}>
              <span style={{ width: '9px', height: '9px', borderRadius: '999px', background: '#f87171' }} />
              <span style={{ width: '9px', height: '9px', borderRadius: '999px', background: '#fbbf24' }} />
              <span style={{ width: '9px', height: '9px', borderRadius: '999px', background: '#34d399' }} />
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                gap: '1px',
                minHeight: '116px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.96rem',
                fontWeight: 900,
                lineHeight: 1.38,
              }}
            >
              {sc1CompletedLines === 0 ? (
                <span style={{ color: '#64748b', marginTop: '32px' }}>$ _</span>
              ) : (
                RANGE_VALS.slice(0, sc1CompletedLines).map((n) => (
                  <div key={n} className="cm-zoom-ring" style={{ color: '#e2e8f0' }}>
                    Hello {n}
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
            fontSize: '1.32rem',
            letterSpacing: '-0.02em',
            textShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
          }}
        >
          {isEn ? 'Do we really have to write 5 lines?' : '같은 코드를 5줄이나 반복해서 써야 할까요?'}
        </div>
      </div>
    );
  }

  // Scene 2: Clean 2-line `for i in range(5):` doing the exact same work!
  if (sceneIndex === 2) {
    const isDone = sc2Count === 5;

    return (
      <div
        key={`for-sc2-${sceneCycleKey}`}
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
          style={{
            display: 'grid',
            gridTemplateColumns: '268px 30px 198px',
            gap: '12px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left Code Card: Clean 2-line for loop */}
          <div
            style={{
              width: '268px',
              height: '164px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '18px',
              border: isDone ? '3.5px dashed #2F74D0' : '3.5px solid #ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              justifyContent: 'center',
              padding: '0 16px',
              gap: '12px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.06rem',
              fontWeight: 900,
              whiteSpace: 'pre',
            }}
          >
            {/* Line 1: for i in range(5): + live i pill */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '5px 6px',
                borderRadius: '8px',
                background: sc2Count > 0 ? '#eff6ff' : 'transparent',
                transition: 'background 0.2s ease',
              }}
            >
              <span>
                <span style={{ color: '#7c3aed' }}>for </span>
                <span style={{ color: '#d97706' }}>i </span>
                <span style={{ color: '#7c3aed' }}>in </span>
                <span style={{ color: '#2563eb' }}>range(</span>
                <span style={{ color: '#059669' }}>5</span>
                <span style={{ color: '#2563eb' }}>)</span>
                <span style={{ color: '#d97706' }}>:</span>
              </span>

              {sc2Count > 0 && (
                <span
                  key={`sc2-i-${sc2Count}`}
                  className="cm-zoom-ring"
                  style={{
                    padding: '1px 7px',
                    borderRadius: '999px',
                    background: '#d97706',
                    color: '#ffffff',
                    fontSize: '0.72rem',
                    fontWeight: 900,
                  }}
                >
                  i={sc2Count - 1}
                </span>
              )}
            </div>

            {/* Line 2:     print("Hello", i) */}
            <div
              style={{
                padding: '5px 6px',
                borderRadius: '8px',
                background: sc2Count > 0 ? '#dcfce7' : 'transparent',
                transition: 'background 0.2s ease',
              }}
            >
              <span>    </span>
              <span style={{ color: '#2563eb' }}>print(</span>
              <span style={{ color: '#db2777' }}>&quot;Hello&quot;</span>
              <span style={{ color: '#64748b' }}>, </span>
              <span style={{ color: '#d97706' }}>i</span>
              <span style={{ color: '#2563eb' }}>)</span>
            </div>
          </div>

          <span
            style={{
              textAlign: 'center',
              color: sc2Count > 0 ? '#ffffff' : 'rgba(255,255,255,0.45)',
              fontSize: '1.85rem',
              fontWeight: 900,
              transition: 'color 0.2s ease',
            }}
          >
            →
          </span>

          {/* Right Terminal: Same 5 outputs in emerald! */}
          <div
            style={{
              width: '198px',
              height: '164px',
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
                gap: '1px',
                minHeight: '116px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.96rem',
                fontWeight: 900,
                lineHeight: 1.38,
              }}
            >
              {sc2Count === 0 ? (
                <span style={{ color: '#64748b', marginTop: '32px' }}>$ _</span>
              ) : (
                RANGE_VALS.slice(0, sc2Count).map((n) => (
                  <div key={n} className="cm-zoom-ring" style={{ color: '#34d399' }}>
                    Hello {n}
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
          {isEn ? 'With a for loop, just 2 lines do it all!' : 'for문이면 단 2줄로 똑같이 실행돼요!'}
        </div>
      </div>
    );
  }

  // Scene 3: `range(5)` -> `[0, 1, 2, 3, 4]` lighting up one by one -> arrow into `i` -> triggers 5 loop runs!
  const hasActive = sc3ActiveIdx >= 0;
  const activeX = hasActive ? SLOT_X[sc3ActiveIdx] : 56;
  const activeVal = hasActive ? RANGE_VALS[sc3ActiveIdx] : null;
  const runNum = hasActive ? sc3ActiveIdx + 1 : 0;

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
        gap: '14px',
      }}
    >
      <div
        className="cm-card-rise"
        style={{
          width: '100%',
          boxSizing: 'border-box',
          background: '#ffffff',
          borderRadius: '22px',
          padding: '16px 22px 18px',
          boxShadow: '0 14px 30px rgba(15, 23, 42, 0.18)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
        }}
      >
        {/* Top label: range(5) -> [0, 1, 2, 3, 4] */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.12rem',
            fontWeight: 900,
            marginBottom: '6px',
          }}
        >
          <span style={{ color: '#2563eb' }}>
            range(<span style={{ color: '#059669' }}>5</span>)
          </span>
          <span style={{ color: '#94a3b8' }}>→</span>
          <span style={{ color: '#64748b' }}>[0, 1, 2, 3, 4]</span>
        </div>

        {/* 5 Number Tiles inside [ ... ] lighting up one by one */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            width: '100%',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '2rem', fontWeight: 900, color: '#94a3b8' }}>
            [
          </span>

          <div
            style={{
              width: '360px',
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '10px',
              alignItems: 'center',
            }}
          >
            {RANGE_VALS.map((num, idx) => {
              const isActive = idx === sc3ActiveIdx;
              const isPassed = idx < sc3ActiveIdx;
              return (
                <div
                  key={num}
                  style={{
                    height: '50px',
                    borderRadius: '14px',
                    background: isActive
                      ? '#F59E0B'
                      : isPassed
                        ? '#FEF3C7'
                        : '#f1f5f9',
                    border: isActive
                      ? '3px solid #D97706'
                      : isPassed
                        ? '2px solid #FBBF24'
                        : '2px solid #e2e8f0',
                    boxShadow: isActive
                      ? '0 0 18px rgba(245, 158, 11, 0.58), 0 6px 14px rgba(15, 23, 42, 0.16)'
                      : 'none',
                    transform: isActive ? 'scale(1.12)' : 'scale(1)',
                    transition: 'all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.52rem',
                    fontWeight: 900,
                    color: isActive ? '#ffffff' : isPassed ? '#B45309' : '#64748b',
                  }}
                >
                  {num}
                </div>
              );
            })}
          </div>

          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '2rem', fontWeight: 900, color: '#94a3b8' }}>
            ]
          </span>
        </div>

        {/* Dynamic Curved Arrow pointing from the lit tile straight into the `i` box on the left */}
        <svg width="360" height="40" viewBox="0 0 360 40" style={{ overflow: 'visible' }}>
          <defs>
            <marker
              id="for-arrow-head"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <polygon points="0 0, 8 4, 0 8" fill={hasActive ? '#D97706' : '#cbd5e1'} />
            </marker>
          </defs>
          {hasActive ? (
            <path
              key={`arrow-${sc3ActiveIdx}`}
              d={`M ${activeX} 2 C ${activeX} 22, 56 14, 56 34`}
              fill="none"
              stroke="#D97706"
              strokeWidth="4"
              strokeLinecap="round"
              markerEnd="url(#for-arrow-head)"
            />
          ) : (
            <line
              x1="56"
              y1="4"
              x2="56"
              y2="32"
              stroke="#cbd5e1"
              strokeWidth="3.5"
              strokeDasharray="5 5"
              markerEnd="url(#for-arrow-head)"
            />
          )}
        </svg>

        {/* Bottom Flow Row: `i = [val]` -> `print("Hello", val)` + Live 5-Repeat Counter (`1/5` .. `5/5 ✓`) */}
        <div
          style={{
            width: '360px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          {/* Left: `i` receiver pill */}
          <div
            style={{
              width: '112px',
              height: '46px',
              boxSizing: 'border-box',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              borderRadius: '13px',
              background: '#0f172a',
              border: '3px solid #F59E0B',
              boxShadow: '0 6px 14px rgba(15, 23, 42, 0.18)',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.22rem',
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            <span style={{ color: '#fbbf24' }}>i</span>
            <span style={{ color: '#94a3b8' }}>=</span>
            <span
              key={`i-val-${sc3ActiveIdx}`}
              className={hasActive ? 'cm-zoom-ring' : undefined}
              style={{
                display: 'inline-block',
                minWidth: '16px',
                textAlign: 'center',
                color: hasActive ? '#34d399' : '#64748b',
              }}
            >
              {hasActive ? activeVal : '?'}
            </span>
          </div>

          <span style={{ color: hasActive ? '#059669' : '#cbd5e1', fontSize: '1.35rem', fontWeight: 900 }}>
            →
          </span>

          {/* Right: Loop Body Execution + 5x Repeat Counter */}
          <div
            key={`run-card-${sc3ActiveIdx}`}
            className={hasActive ? 'cm-zoom-ring' : undefined}
            style={{
              flex: 1,
              height: '46px',
              boxSizing: 'border-box',
              padding: '0 12px',
              borderRadius: '13px',
              background: hasActive ? '#ecfdf5' : '#f8fafc',
              border: hasActive ? '2.5px solid #10b981' : '2px dashed #cbd5e1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '6px',
              whiteSpace: 'nowrap',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.94rem',
                fontWeight: 900,
                color: hasActive ? '#065f46' : '#94a3b8',
              }}
            >
              {hasActive ? `Hello ${activeVal}` : 'print(...)'}
            </span>

            <span
              style={{
                padding: '3px 9px',
                borderRadius: '999px',
                background: runNum === 5 ? '#059669' : hasActive ? '#10b981' : '#e2e8f0',
                color: hasActive ? '#ffffff' : '#64748b',
                fontSize: '0.78rem',
                fontWeight: 900,
                fontFamily: 'var(--font-mono)',
              }}
            >
              {isEn
                ? runNum === 5
                  ? '5/5 ✓'
                  : `↻ ${runNum}/5`
                : runNum === 5
                  ? '5회 반복 ✓'
                  : `↻ ${runNum}/5회`}
            </span>
          </div>
        </div>
      </div>

      <div
        className="cm-card-rise"
        style={{
          color: '#ffffff',
          fontWeight: 900,
          fontSize: '1.26rem',
          letterSpacing: '-0.02em',
          textShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
          animationDelay: '0.35s',
        }}
      >
        {isEn
          ? 'range(5) passes 0–4 to i, repeating 5 times!'
          : 'range(5)가 0~4를 하나씩 i에 넘기며 5번 반복해요!'}
      </div>
    </div>
  );
}
