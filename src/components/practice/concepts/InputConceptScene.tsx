'use client';

import React, { useEffect, useRef } from 'react';
import type { MotionSfxPlayer } from './motionSfx';
import type { ConceptSceneState } from './registry';

interface InputConceptSceneProps {
  sceneIndex: number;
  sceneLocalMs: number;
  sceneCycleKey: number;
  isEn: boolean;
  sfx: MotionSfxPlayer;
  onSceneMetaChange: (meta: ConceptSceneState) => void;
}

const TITLE_TILES: Array<{
  ch: string;
  bg: string;
  r0: string;
  r1: string;
  r2: string;
  offsetY: number;
  delay: number;
}> = [
  { ch: 'I', bg: '#5BB7DF', r0: '-22deg', r1: '6deg', r2: '-4deg', offsetY: 0, delay: 0.04 },
  { ch: 'N', bg: '#F4C427', r0: '20deg', r1: '-6deg', r2: '4deg', offsetY: -16, delay: 0.12 },
  { ch: 'P', bg: '#EF765E', r0: '-18deg', r1: '5deg', r2: '-3deg', offsetY: 8, delay: 0.20 },
  { ch: 'U', bg: '#8BC34A', r0: '22deg', r1: '-5deg', r2: '5deg', offsetY: -12, delay: 0.28 },
  { ch: 'T', bg: '#8B5CF6', r0: '-20deg', r1: '5deg', r2: '-4deg', offsetY: 4, delay: 0.36 },
];

const USER_TYPED = 'Alex';

function renderInputLine() {
  return (
    <>
      <span style={{ color: '#1e293b' }}>name </span>
      <span style={{ color: '#2563eb' }}>= </span>
      <span style={{ color: '#7c3aed' }}>input()</span>
    </>
  );
}

function renderPrintLine() {
  return (
    <>
      <span style={{ color: '#2563eb' }}>print(</span>
      <span style={{ color: '#d97706' }}>name</span>
      <span style={{ color: '#2563eb' }}>)</span>
    </>
  );
}

export function InputConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: InputConceptSceneProps) {
  const lastFiredKeyRef = useRef<string>('');
  const lastTypedStepRef = useRef<number>(0);
  const inputDoneRef = useRef<boolean>(false);
  const printedRef = useRef<boolean>(false);

  // Scene 1: Terminal-only typing "Alex" (650..1650ms, 250ms/char) -> confirmed at 1950ms
  const sc1Chars =
    sceneIndex === 1
      ? Math.max(0, Math.min(USER_TYPED.length, Math.floor((sceneLocalMs - 650) / 250)))
      : USER_TYPED.length;
  const sc1Done = sceneIndex === 1 && sceneLocalMs >= 1950;

  // Scene 2: Terminal-only typing "Alex" (450..1250ms, 200ms/char) -> outputs "Alex ✓" at 1650ms
  const sc2Chars =
    sceneIndex === 2
      ? Math.max(0, Math.min(USER_TYPED.length, Math.floor((sceneLocalMs - 450) / 200)))
      : USER_TYPED.length;
  const sc2Printed = sceneIndex === 2 && sceneLocalMs >= 1650;

  const activeTypedCount = sceneIndex === 1 ? sc1Chars : sceneIndex === 2 ? sc2Chars : 0;

  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    lastTypedStepRef.current = 0;
    inputDoneRef.current = false;
    printedRef.current = false;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(440 + i * 60, tile.delay));
    } else if (sceneIndex === 1) {
      onSceneMetaChange({
        bgColor: '#2F74D0',
        transition: 'diag',
        mascot: { mood: 'neutral', badge: 'IN', badgeBg: '#F4C427' },
      });
      sfx.whoosh();
    } else if (sceneIndex === 2) {
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'neutral' },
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
      const t1 = window.setTimeout(() => sfx.pop(540), 260);
      const t2 = window.setTimeout(() => sfx.pop(660), 500);
      const t3 = window.setTimeout(() => sfx.ding([523, 659, 784]), 760);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.clearTimeout(t3);
      };
    }
  }, [sceneIndex, sceneCycleKey, sfx, onSceneMetaChange]);

  useEffect(() => {
    if (sceneIndex !== 1 && sceneIndex !== 2) return;
    if (activeTypedCount > lastTypedStepRef.current) {
      lastTypedStepRef.current = activeTypedCount;
      sfx.pop(510 + (activeTypedCount % 8) * 32);
    }
  }, [sceneIndex, activeTypedCount, sfx]);

  useEffect(() => {
    if (sceneIndex === 1 && sc1Done && !inputDoneRef.current) {
      inputDoneRef.current = true;
      onSceneMetaChange({
        bgColor: '#2F74D0',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#88C136' },
      });
      sfx.ding([523, 659]);
    }
    if (sceneIndex === 2 && sc2Printed && !printedRef.current) {
      printedRef.current = true;
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#2F74D0' },
      });
      sfx.ding([523, 659]);
    }
  }, [sceneIndex, sc1Done, sc2Printed, onSceneMetaChange, sfx]);

  // Scene 0: Kinetic Title "I N P U T"
  if (sceneIndex === 0) {
    return (
      <div
        key={`in-sc0-${sceneCycleKey}`}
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

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', zIndex: 2 }}>
          {TITLE_TILES.map((tile) => (
            <div
              key={tile.ch}
              className="cm-tile-drop"
              style={
                {
                  width: '66px',
                  height: '66px',
                  borderRadius: '18px',
                  background: tile.bg,
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '2.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 22px rgba(15, 23, 42, 0.16)',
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

  // Scene 1: Static `name = input()` + Terminal live typing ONLY
  if (sceneIndex === 1) {
    const typed = USER_TYPED.slice(0, sc1Chars);

    return (
      <div
        key={`in-sc1-${sceneCycleKey}`}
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
            gridTemplateColumns: '248px 34px 214px',
            gap: '14px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left Code Card (static) */}
          <div
            style={{
              width: '248px',
              height: '116px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '18px',
              border: '3.5px solid #ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.3rem',
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            {renderInputLine()}
          </div>

          <span
            style={{
              textAlign: 'center',
              color: '#ffffff',
              fontSize: '1.9rem',
              fontWeight: 900,
            }}
          >
            →
          </span>

          {/* Right Terminal: Typing input ONLY */}
          <div
            style={{
              width: '214px',
              height: '116px',
              boxSizing: 'border-box',
              background: '#0f172a',
              borderRadius: '18px',
              border: '4px solid #ffffff',
              padding: '14px 18px',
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
                fontFamily: 'var(--font-mono)',
                fontSize: '1.5rem',
                fontWeight: 900,
                color: '#38bdf8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                <span style={{ color: '#64748b', marginRight: '8px' }}>&gt;</span>
                <span>{typed}</span>
                {!sc1Done && (
                  <span
                    style={{
                      display: 'inline-block',
                      width: '3px',
                      height: '22px',
                      background: '#38bdf8',
                      marginLeft: '3px',
                    }}
                  />
                )}
              </span>

              {sc1Done && (
                <span
                  className="cm-zoom-ring"
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 900,
                    padding: '3px 8px',
                    borderRadius: '8px',
                    background: '#10b981',
                    color: '#ffffff',
                  }}
                >
                  ↵
                </span>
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
          {isEn ? 'Type directly in the terminal!' : '터미널에 직접 입력해요!'}
        </div>
      </div>
    );
  }

  // Scene 2: Static `name = input()` + `print(name)` -> Terminal typing THEN output
  if (sceneIndex === 2) {
    const typed = USER_TYPED.slice(0, sc2Chars);

    return (
      <div
        key={`in-sc2-${sceneCycleKey}`}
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
            gridTemplateColumns: '248px 34px 214px',
            gap: '14px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left Code Card (static) */}
          <div
            style={{
              width: '248px',
              height: '116px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '18px',
              border: sc2Printed ? '3.5px dashed #2F74D0' : '3.5px solid #ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: '0 24px',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.3rem',
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            <div>{renderInputLine()}</div>
            <div>{renderPrintLine()}</div>
          </div>

          <span
            style={{
              textAlign: 'center',
              color: sc2Printed ? '#ffffff' : 'rgba(255,255,255,0.55)',
              fontSize: '1.9rem',
              fontWeight: 900,
              transition: 'color 0.25s ease',
            }}
          >
            →
          </span>

          {/* Right Terminal: Typing input -> Printed output */}
          <div
            style={{
              width: '214px',
              height: '116px',
              boxSizing: 'border-box',
              background: '#0f172a',
              borderRadius: '18px',
              border: '4px solid #ffffff',
              padding: '12px 18px',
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
                fontFamily: 'var(--font-mono)',
                fontSize: '1.15rem',
                fontWeight: 900,
                color: '#38bdf8',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span style={{ color: '#64748b', marginRight: '8px' }}>&gt;</span>
              <span>{typed}</span>
              {!sc2Printed && (
                <span
                  style={{
                    display: 'inline-block',
                    width: '2.5px',
                    height: '18px',
                    background: '#38bdf8',
                    marginLeft: '3px',
                  }}
                />
              )}
            </div>

            <div style={{ minHeight: '30px', display: 'flex', alignItems: 'center' }}>
              {sc2Printed && (
                <div
                  key="printed-alex"
                  className="cm-zoom-ring"
                  style={{
                    width: '100%',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.45rem',
                    fontWeight: 900,
                    color: '#34d399',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>Alex</span>
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '999px',
                      background: '#88C136',
                      color: '#ffffff',
                      fontSize: '0.95rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    ✓
                  </span>
                </div>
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
          {isEn ? 'Use your input with a variable!' : '입력값을 변수로 사용할 수 있어요!'}
        </div>
      </div>
    );
  }

  // Scene 3: Minimal Summary (`input()` always returns a string)
  return (
    <div
      key={`in-sc3-${sceneCycleKey}`}
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '0 132px 0 36px',
        gap: '16px',
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '100%' }}>
        <div
          className="cm-card-rise"
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '18px',
            padding: '20px 18px',
            boxShadow: '0 12px 28px rgba(15, 23, 42, 0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            fontFamily: 'var(--font-mono)',
            fontWeight: 900,
            animationDelay: '0.18s',
          }}
        >
          <span style={{ padding: '6px 12px', borderRadius: '10px', background: '#0f172a', color: '#38bdf8', fontSize: '1.15rem' }}>
            Alex
          </span>
          <span style={{ color: '#94a3b8', fontSize: '1.2rem' }}>→</span>
          <span style={{ color: '#db2777', fontSize: '1.28rem' }}>&quot;Alex&quot;</span>
        </div>

        <div
          className="cm-card-rise"
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '18px',
            padding: '20px 18px',
            boxShadow: '0 12px 28px rgba(15, 23, 42, 0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            fontFamily: 'var(--font-mono)',
            fontWeight: 900,
            animationDelay: '0.42s',
          }}
        >
          <span style={{ padding: '6px 12px', borderRadius: '10px', background: '#0f172a', color: '#38bdf8', fontSize: '1.15rem' }}>
            15
          </span>
          <span style={{ color: '#94a3b8', fontSize: '1.2rem' }}>→</span>
          <span style={{ color: '#db2777', fontSize: '1.28rem' }}>&quot;15&quot;</span>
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
          animationDelay: '0.6s',
        }}
      >
        {isEn ? 'Input is always saved as a string (text)!' : '입력값은 항상 문자열(글자)로 저장돼요!'}
      </div>
    </div>
  );
}
