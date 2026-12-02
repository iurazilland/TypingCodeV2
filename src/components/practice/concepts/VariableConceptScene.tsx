'use client';

import React, { useEffect, useRef } from 'react';
import type { MotionSfxPlayer } from './motionSfx';
import type { ConceptSceneState } from './registry';

interface VariableConceptSceneProps {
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
  { ch: 'V', bg: '#F4C427', r0: '-22deg', r1: '6deg', r2: '-4deg', offsetY: 0, delay: 0.04 },
  { ch: 'A', bg: '#5BB7DF', r0: '20deg', r1: '-6deg', r2: '4deg', offsetY: -16, delay: 0.13 },
  { ch: 'R', bg: '#EF765E', r0: '-18deg', r1: '5deg', r2: '-3deg', offsetY: 6, delay: 0.22 },
  { ch: '=', bg: '#8BC34A', r0: '22deg', r1: '-5deg', r2: '5deg', offsetY: -10, delay: 0.31 },
];

const ASSIGN_CODE = 'score = 10';
const USE_CODE = 'print(score)';

export function VariableConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: VariableConceptSceneProps) {
  const lastFiredKeyRef = useRef<string>('');
  const lastTypedStepRef = useRef<number>(0);
  const doneFlagRef = useRef<boolean>(false);

  // Scene 1: types "score = 10" (400ms..1700ms, 130ms/char), stored >= 1950ms
  const assignChars =
    sceneIndex === 1
      ? Math.max(0, Math.min(ASSIGN_CODE.length, Math.floor((sceneLocalMs - 400) / 130)))
      : ASSIGN_CODE.length;
  const isStored = sceneIndex === 1 && sceneLocalMs >= 1950;

  // Scene 2: types "print(score)" (420ms..1980ms, 130ms/char), outputs >= 2150ms
  const useChars =
    sceneIndex === 2
      ? Math.max(0, Math.min(USE_CODE.length, Math.floor((sceneLocalMs - 420) / 130)))
      : USE_CODE.length;
  const isPrinted = sceneIndex === 2 && sceneLocalMs >= 2150;

  const activeTypedChars = sceneIndex === 1 ? assignChars : sceneIndex === 2 ? useChars : 0;

  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    lastTypedStepRef.current = 0;
    doneFlagRef.current = false;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(440 + i * 70, tile.delay));
    } else if (sceneIndex === 1) {
      onSceneMetaChange({
        bgColor: '#2F74D0',
        transition: 'diag',
        mascot: { mood: 'neutral', badge: '=', badgeBg: '#F4C427' },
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
    if (activeTypedChars > lastTypedStepRef.current) {
      lastTypedStepRef.current = activeTypedChars;
      sfx.pop(510 + activeTypedChars * 22);
    }
  }, [sceneIndex, activeTypedChars, sfx]);

  useEffect(() => {
    if (sceneIndex === 1 && isStored && !doneFlagRef.current) {
      doneFlagRef.current = true;
      onSceneMetaChange({
        bgColor: '#2F74D0',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#88C136' },
      });
      sfx.ding([523, 659]);
    } else if (sceneIndex === 2 && isPrinted && !doneFlagRef.current) {
      doneFlagRef.current = true;
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#2F74D0' },
      });
      sfx.ding([523, 659]);
    }
  }, [sceneIndex, isStored, isPrinted, onSceneMetaChange, sfx]);

  // Scene 0: Kinetic Title "V A R ="
  if (sceneIndex === 0) {
    return (
      <div
        key={`var-sc0-${sceneCycleKey}`}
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
            <line x1="100" y1="190" x2="100" y2="166" stroke="#F4B41A" />
            <line x1="36" y1="164" x2="53" y2="147" stroke="#4DB6E5" />
            <line x1="10" y1="100" x2="34" y2="100" stroke="#EF765E" />
            <line x1="36" y1="36" x2="53" y2="53" stroke="#8BC34A" />
          </g>
        </svg>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', zIndex: 2 }}>
          {TITLE_TILES.map((tile) => (
            <div
              key={tile.ch}
              className="cm-tile-drop"
              style={
                {
                  width: '70px',
                  height: '70px',
                  borderRadius: '18px',
                  background: tile.bg,
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '2.35rem',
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

  // Scene 1 & Scene 2: Identical fixed-geometry grid (Assign -> Use)
  if (sceneIndex === 1 || sceneIndex === 2) {
    const isAssign = sceneIndex === 1;
    const typedAssign = ASSIGN_CODE.slice(0, assignChars);
    const isTypingAssign = isAssign && assignChars > 0 && assignChars < ASSIGN_CODE.length;

    const typedUse = USE_CODE.slice(0, useChars);
    const isTypingUse = !isAssign && useChars > 0 && useChars < USE_CODE.length;

    const isReady = isAssign ? isStored : isPrinted;

    const renderAssignTokens = (str: string) => {
      // Colorize "score", " = ", "10" cleanly with zero background pills
      const eqIdx = str.indexOf('=');
      if (eqIdx === -1) {
        return <span style={{ color: '#1e293b' }}>{str}</span>;
      }
      const left = str.slice(0, eqIdx);
      const eq = str.slice(eqIdx, eqIdx + 1);
      const right = str.slice(eqIdx + 1);
      return (
        <>
          <span style={{ color: '#1e293b' }}>{left}</span>
          <span style={{ color: '#2563eb' }}>{eq}</span>
          <span style={{ color: '#059669' }}>{right}</span>
        </>
      );
    };

    const renderUseTokens = (str: string) => {
      const openIdx = str.indexOf('(');
      if (openIdx === -1) {
        return <span style={{ color: '#2563eb' }}>{str}</span>;
      }
      const closeIdx = str.indexOf(')');
      const fn = str.slice(0, openIdx + 1);
      const inner = closeIdx === -1 ? str.slice(openIdx + 1) : str.slice(openIdx + 1, closeIdx);
      const tail = closeIdx === -1 ? '' : str.slice(closeIdx);
      return (
        <>
          <span style={{ color: '#2563eb' }}>{fn}</span>
          <span style={{ color: '#7c3aed' }}>{inner}</span>
          <span style={{ color: '#2563eb' }}>{tail}</span>
        </>
      );
    };

    return (
      <div
        key={`var-sc12-${sceneCycleKey}`}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '0 132px 0 36px',
          gap: '20px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '264px 36px 210px',
            gap: '14px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Fixed-size Left Code Card */}
          <div
            style={{
              width: '264px',
              height: '108px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '18px',
              border: isReady ? '3.5px dashed #2F74D0' : '3.5px solid #ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: '0 24px',
              gap: '4px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.38rem',
              fontWeight: 900,
              whiteSpace: 'nowrap',
              transition: 'border-color 0.25s ease',
            }}
          >
            {isAssign ? (
              <div style={{ display: 'flex', alignItems: 'center', minHeight: '30px' }}>
                {renderAssignTokens(typedAssign)}
                {(isTypingAssign || assignChars === 0) && (
                  <span
                    style={{
                      display: 'inline-block',
                      width: '2.5px',
                      height: '24px',
                      background: '#2563eb',
                      marginLeft: '2px',
                    }}
                  />
                )}
              </div>
            ) : (
              <>
                <div>{renderAssignTokens(ASSIGN_CODE)}</div>
                <div style={{ display: 'flex', alignItems: 'center', minHeight: '30px' }}>
                  {renderUseTokens(typedUse)}
                  {(isTypingUse || useChars === 0) && (
                    <span
                      style={{
                        display: 'inline-block',
                        width: '2.5px',
                        height: '24px',
                        background: '#2563eb',
                        marginLeft: '2px',
                      }}
                    />
                  )}
                </div>
              </>
            )}
          </div>

          {/* Center Arrow */}
          <span
            style={{
              textAlign: 'center',
              color: isReady ? '#ffffff' : 'rgba(255, 255, 255, 0.45)',
              fontSize: '2rem',
              fontWeight: 900,
              transition: 'color 0.25s ease',
            }}
          >
            →
          </span>

          {/* Fixed-size Right Panel: Scene 1 = Named Memory Box, Scene 2 = Terminal Output */}
          {isAssign ? (
            <div
              style={{
                width: '210px',
                height: '108px',
                boxSizing: 'border-box',
                background: '#0f172a',
                borderRadius: '18px',
                border: isStored ? '4px solid #fbbf24' : '4px solid #ffffff',
                padding: '12px 16px',
                boxShadow: '0 14px 30px rgba(15, 23, 42, 0.28)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'border-color 0.25s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span
                  style={{
                    padding: '2px 10px',
                    borderRadius: '8px',
                    background: '#2563eb',
                    color: '#ffffff',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                    fontWeight: 900,
                  }}
                >
                  score
                </span>
                <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#94a3b8' }}>RAM</span>
              </div>

              {isStored ? (
                <div
                  key="stored-val"
                  className="cm-zoom-ring"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.85rem',
                    fontWeight: 900,
                    color: '#fbbf24',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>10</span>
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '999px',
                      background: '#88C136',
                      color: '#ffffff',
                      fontSize: '1rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    ✓
                  </span>
                </div>
              ) : (
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: '#475569',
                  }}
                >
                  —
                </div>
              )}
            </div>
          ) : (
            <div
              style={{
                width: '210px',
                height: '108px',
                boxSizing: 'border-box',
                background: '#0f172a',
                borderRadius: '18px',
                border: '4px solid #ffffff',
                padding: '12px 16px',
                boxShadow: '0 14px 30px rgba(15, 23, 42, 0.28)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '5px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#f87171' }} />
                  <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#fbbf24' }} />
                  <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#34d399' }} />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    color: '#7dd3fc',
                  }}
                >
                  score:10
                </span>
              </div>

              {isPrinted ? (
                <div
                  key="printed-val"
                  className="cm-zoom-ring"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.75rem',
                    fontWeight: 900,
                    color: '#34d399',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>10</span>
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '999px',
                      background: '#88C136',
                      color: '#ffffff',
                      fontSize: '1rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    ✓
                  </span>
                </div>
              ) : (
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.42rem',
                    fontWeight: 800,
                    color: '#64748b',
                  }}
                >
                  $ _
                </div>
              )}
            </div>
          )}
        </div>

        {/* Fixed-height 1-line punchline */}
        <div
          key={`var-cap-${sceneIndex}`}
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
          {isAssign
            ? isEn
              ? '= stores a value in a named box!'
              : '= 는 값을 이름 상자에 담아요!'
            : isEn
              ? 'Use the name to get its value!'
              : '이름을 부르면 담긴 값이 나와요!'}
        </div>
      </div>
    );
  }

  // Scene 3: Number & String variables summary
  return (
    <div
      key={`var-sc3-${sceneCycleKey}`}
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '0 132px 0 36px',
        gap: '18px',
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', width: '100%' }}>
        <div
          className="cm-card-rise"
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '16px 16px',
            boxShadow: '0 12px 28px rgba(15, 23, 42, 0.16)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            animationDelay: '0.2s',
          }}
        >
          <span
            style={{
              padding: '2px 11px',
              borderRadius: '999px',
              background: '#2F74D0',
              color: '#ffffff',
              fontSize: '0.72rem',
              fontWeight: 900,
            }}
          >
            {isEn ? 'Number' : '숫자'}
          </span>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 900, color: '#334155' }}>
            hp = 100
          </div>
          <div
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#0f172a',
              borderRadius: '10px',
              padding: '6px 12px',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#94a3b8' }}>hp</span>
            <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#7dd3fc' }}>100</span>
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '16px 16px',
            boxShadow: '0 12px 28px rgba(15, 23, 42, 0.16)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            animationDelay: '0.44s',
          }}
        >
          <span
            style={{
              padding: '2px 11px',
              borderRadius: '999px',
              background: '#8B5CF6',
              color: '#ffffff',
              fontSize: '0.72rem',
              fontWeight: 900,
            }}
          >
            {isEn ? 'Text' : '글자'}
          </span>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 900, color: '#334155' }}>
            name = &quot;Py&quot;
          </div>
          <div
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#0f172a',
              borderRadius: '10px',
              padding: '6px 12px',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#94a3b8' }}>name</span>
            <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#c4b5fd' }}>&quot;Py&quot;</span>
          </div>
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
          animationDelay: '0.62s',
        }}
      >
        {isEn ? 'Variable = A named box for values!' : '변수 = 값을 담아두는 이름 상자!'}
      </div>
    </div>
  );
}
