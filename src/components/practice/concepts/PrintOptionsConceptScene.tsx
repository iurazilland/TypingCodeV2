'use client';

import React, { useEffect, useRef } from 'react';
import type { MotionSfxPlayer } from './motionSfx';
import type { ConceptSceneState } from './registry';

interface PrintOptionsConceptSceneProps {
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
  { ch: 'S', bg: '#F4C427', r0: '-22deg', r1: '6deg', r2: '-4deg', offsetY: 0, delay: 0.04 },
  { ch: 'E', bg: '#5BB7DF', r0: '18deg', r1: '-5deg', r2: '4deg', offsetY: -14, delay: 0.12 },
  { ch: 'P', bg: '#EF765E', r0: '-16deg', r1: '5deg', r2: '-3deg', offsetY: 6, delay: 0.20 },
  { ch: 'E', bg: '#8BC34A', r0: '20deg', r1: '-6deg', r2: '5deg', offsetY: -12, delay: 0.30 },
  { ch: 'N', bg: '#8B5CF6', r0: '-18deg', r1: '5deg', r2: '-4deg', offsetY: 4, delay: 0.38 },
  { ch: 'D', bg: '#0EA5E9', r0: '16deg', r1: '-4deg', r2: '3deg', offsetY: -8, delay: 0.46 },
];

const SEP_TYPED = ', sep="-"';
const END_TYPED = ', end="!"';

export function PrintOptionsConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: PrintOptionsConceptSceneProps) {
  const lastFiredKeyRef = useRef<string>('');
  const lastTypedStepRef = useRef<number>(0);
  const doneFlagRef = useRef<boolean>(false);

  // Scene 1 (sep) progressive typing: 650ms..1910ms (140ms/char), result >= 2100ms
  const sepChars =
    sceneIndex === 1
      ? Math.max(0, Math.min(SEP_TYPED.length, Math.floor((sceneLocalMs - 650) / 140)))
      : SEP_TYPED.length;
  const showSepResult = sceneIndex === 1 && sceneLocalMs >= 2100;

  // Scene 2 (end) progressive typing: 650ms..1910ms (140ms/char), result >= 2100ms
  const endChars =
    sceneIndex === 2
      ? Math.max(0, Math.min(END_TYPED.length, Math.floor((sceneLocalMs - 650) / 140)))
      : END_TYPED.length;
  const showEndResult = sceneIndex === 2 && sceneLocalMs >= 2100;

  const activeTypedChars = sceneIndex === 1 ? sepChars : sceneIndex === 2 ? endChars : 0;

  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    lastTypedStepRef.current = 0;
    doneFlagRef.current = false;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(440 + i * 55, tile.delay));
    } else if (sceneIndex === 1) {
      onSceneMetaChange({
        bgColor: '#2F74D0',
        transition: 'diag',
        mascot: { mood: 'neutral', badge: 'sep', badgeBg: '#F4C427' },
      });
      sfx.whoosh();
    } else if (sceneIndex === 2) {
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'neutral', badge: 'end', badgeBg: '#2F74D0' },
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

  // Crisp keystroke pops while typing , sep="-" or , end=" "
  useEffect(() => {
    if (sceneIndex !== 1 && sceneIndex !== 2) return;
    if (activeTypedChars > lastTypedStepRef.current) {
      lastTypedStepRef.current = activeTypedChars;
      sfx.pop(520 + activeTypedChars * 24);
    }
  }, [sceneIndex, activeTypedChars, sfx]);

  // Mascot celebration + chime when output transforms in Scene 1 & Scene 2
  useEffect(() => {
    if (sceneIndex === 1 && showSepResult && !doneFlagRef.current) {
      doneFlagRef.current = true;
      onSceneMetaChange({
        bgColor: '#2F74D0',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#88C136' },
      });
      sfx.ding([523, 659]);
    } else if (sceneIndex === 2 && showEndResult && !doneFlagRef.current) {
      doneFlagRef.current = true;
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#2F74D0' },
      });
      sfx.ding([523, 659]);
    }
  }, [sceneIndex, showSepResult, showEndResult, onSceneMetaChange, sfx]);

  // Scene 0: Kinetic Title "S E P  &  E N D"
  if (sceneIndex === 0) {
    return (
      <div
        key={`sep-sc0-${sceneCycleKey}`}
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
          style={{ position: 'absolute', width: '320px', height: '320px', pointerEvents: 'none' }}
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

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', zIndex: 2 }}>
          {TITLE_TILES.slice(0, 3).map((tile, idx) => (
            <div
              key={`sep-${idx}`}
              className="cm-tile-drop"
              style={
                {
                  width: '60px',
                  height: '60px',
                  borderRadius: '16px',
                  background: tile.bg,
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 20px rgba(15, 23, 42, 0.16)',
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

          <span
            className="cm-bubble-pop"
            style={{
              fontSize: '1.75rem',
              fontWeight: 900,
              color: '#64748b',
              margin: '0 6px',
              animationDelay: '0.24s',
            }}
          >
            &amp;
          </span>

          {TITLE_TILES.slice(3).map((tile, idx) => (
            <div
              key={`end-${idx}`}
              className="cm-tile-drop"
              style={
                {
                  width: '60px',
                  height: '60px',
                  borderRadius: '16px',
                  background: tile.bg,
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 20px rgba(15, 23, 42, 0.16)',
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

  // Scene 1 & Scene 2: Identical fixed-geometry grid so code card & terminal stay 100% stationary
  if (sceneIndex === 1 || sceneIndex === 2) {
    const isSep = sceneIndex === 1;
    const typedOpt = isSep ? SEP_TYPED.slice(0, sepChars) : END_TYPED.slice(0, endChars);
    const isTyping = isSep
      ? sepChars > 0 && sepChars < SEP_TYPED.length
      : endChars > 0 && endChars < END_TYPED.length;
    const isResultReady = isSep ? showSepResult : showEndResult;

    return (
      <div
        key={`sep-sc12-${sceneCycleKey}`}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '0 132px 0 34px',
          gap: '20px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '296px 32px 186px',
            gap: '12px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Fixed-size Left Code Card (no background pill on typed option!) */}
          <div
            style={{
              width: '296px',
              height: '108px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '18px',
              border: isResultReady ? '3.5px dashed #2F74D0' : '3.5px solid #ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: '0 20px',
              gap: '4px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.16rem',
              fontWeight: 900,
              whiteSpace: 'nowrap',
              transition: 'border-color 0.25s ease',
            }}
          >
            {isSep ? (
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ color: '#1e293b' }}>print(1, 2, 3</span>
                {typedOpt && <span style={{ color: '#2563eb' }}>{typedOpt}</span>}
                {isTyping && (
                  <span
                    style={{
                      display: 'inline-block',
                      width: '2.5px',
                      height: '20px',
                      background: '#2563eb',
                      marginLeft: '1px',
                    }}
                  />
                )}
                <span style={{ color: '#1e293b' }}>)</span>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span style={{ color: '#1e293b' }}>print(</span>
                  <span style={{ color: '#7c3aed' }}>&quot;Hi&quot;</span>
                  {typedOpt && <span style={{ color: '#2563eb' }}>{typedOpt}</span>}
                  {isTyping && (
                    <span
                      style={{
                        display: 'inline-block',
                        width: '2.5px',
                        height: '20px',
                        background: '#2563eb',
                        marginLeft: '1px',
                      }}
                    />
                  )}
                  <span style={{ color: '#1e293b' }}>)</span>
                </div>
                <div>
                  <span style={{ color: '#1e293b' }}>print(</span>
                  <span style={{ color: '#7c3aed' }}>&quot;Py&quot;</span>
                  <span style={{ color: '#1e293b' }}>)</span>
                </div>
              </>
            )}
          </div>

          {/* Center Arrow */}
          <span
            style={{
              textAlign: 'center',
              color: isResultReady ? '#ffffff' : 'rgba(255, 255, 255, 0.55)',
              fontSize: '1.85rem',
              fontWeight: 900,
              transition: 'color 0.25s ease',
            }}
          >
            →
          </span>

          {/* Fixed-size Right Terminal Card */}
          <div
            style={{
              width: '186px',
              height: '108px',
              boxSizing: 'border-box',
              background: '#0f172a',
              borderRadius: '18px',
              border: '4px solid #ffffff',
              padding: '11px 15px',
              boxShadow: '0 14px 30px rgba(15, 23, 42, 0.26)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#f87171' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#fbbf24' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#34d399' }} />
            </div>

            {isSep ? (
              showSepResult ? (
                <div
                  key="sep-out"
                  className="cm-zoom-ring"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.42rem',
                    fontWeight: 900,
                    color: '#34d399',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>
                    1<span style={{ color: '#fbbf24' }}>-</span>2<span style={{ color: '#fbbf24' }}>-</span>3
                  </span>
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
              ) : (
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.42rem',
                    fontWeight: 800,
                    color: '#cbd5e1',
                  }}
                >
                  1 2 3
                </div>
              )
            ) : showEndResult ? (
              <div
                key="end-out"
                className="cm-zoom-ring"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.38rem',
                  fontWeight: 900,
                  color: '#34d399',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>
                  Hi<span style={{ color: '#fbbf24' }}>!</span>Py
                </span>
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
            ) : (
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.18rem',
                  fontWeight: 800,
                  color: '#cbd5e1',
                  lineHeight: 1.25,
                }}
              >
                <div>Hi</div>
                <div>Py</div>
              </div>
            )}
          </div>
        </div>

        {/* Fixed-height 1-line punchline */}
        <div
          key={`cap-${sceneIndex}`}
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
          {isSep
            ? isEn
              ? 'sep = Change separator between values'
              : 'sep = 값 사이의 구분자 바꾸기'
            : isEn
              ? 'end = Replace line break at the end'
              : 'end = 줄바꿈 대신 끝 문자 바꾸기'}
        </div>
      </div>
    );
  }

  // Scene 3: Crisp 2-Card Summary (sep vs end)
  return (
    <div
      key={`sep-sc3-${sceneCycleKey}`}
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
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              fontWeight: 900,
            }}
          >
            sep
          </span>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.96rem', fontWeight: 900, color: '#475569' }}>
            print(1, 2, sep=&quot;-&quot;)
          </div>
          <div
            style={{
              width: '100%',
              textAlign: 'center',
              background: '#0f172a',
              color: '#7dd3fc',
              borderRadius: '10px',
              padding: '6px 0',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.22rem',
              fontWeight: 900,
            }}
          >
            1-2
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
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              fontWeight: 900,
            }}
          >
            end
          </span>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.96rem', fontWeight: 900, color: '#475569' }}>
            print(&quot;A&quot;, end=&quot;!&quot;)
          </div>
          <div
            style={{
              width: '100%',
              textAlign: 'center',
              background: '#0f172a',
              color: '#c4b5fd',
              borderRadius: '10px',
              padding: '6px 0',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.22rem',
              fontWeight: 900,
            }}
          >
            A!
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
        {isEn ? 'sep = Between · end = At the end!' : 'sep은 사이 · end는 끝!'}
      </div>
    </div>
  );
}
