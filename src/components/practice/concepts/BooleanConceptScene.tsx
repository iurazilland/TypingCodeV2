'use client';

import React, { useEffect, useRef } from 'react';
import type { MotionSfxPlayer } from './motionSfx';
import type { ConceptSceneState } from './registry';

interface BooleanConceptSceneProps {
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
  { ch: 'B', bg: '#5BB7DF', r0: '-22deg', r1: '6deg', r2: '-4deg', offsetY: 0, delay: 0.04 },
  { ch: 'O', bg: '#8BC34A', r0: '20deg', r1: '-6deg', r2: '4deg', offsetY: -16, delay: 0.13 },
  { ch: 'O', bg: '#EF765E', r0: '-18deg', r1: '5deg', r2: '-3deg', offsetY: 8, delay: 0.22 },
  { ch: 'L', bg: '#F4C427', r0: '22deg', r1: '-5deg', r2: '5deg', offsetY: -12, delay: 0.31 },
];

const COMPARE_ROWS = [
  {
    exprLeft: '10',
    op: '==',
    exprRight: '10',
    result: 'True',
    isTrue: true,
    exprMs: 350,
    resMs: 1150,
  },
  {
    exprLeft: '10',
    op: '==',
    exprRight: '5',
    result: 'False',
    isTrue: false,
    exprMs: 1750,
    resMs: 2550,
  },
];

export function BooleanConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: BooleanConceptSceneProps) {
  const lastFiredKeyRef = useRef<string>('');
  const sc1StepRef = useRef<number>(0);
  const sc2StepRef = useRef<number>(0);

  // Scene 1: True card at 400ms, False card at 1250ms
  const sc1Shown =
    sceneIndex === 1
      ? (sceneLocalMs >= 400 ? 1 : 0) + (sceneLocalMs >= 1250 ? 1 : 0)
      : 2;

  // Scene 2: 4 beats (expr1 -> True -> expr2 -> False)
  const sc2Step =
    sceneIndex === 2
      ? (sceneLocalMs >= 350 ? 1 : 0) +
        (sceneLocalMs >= 1150 ? 1 : 0) +
        (sceneLocalMs >= 1750 ? 1 : 0) +
        (sceneLocalMs >= 2550 ? 1 : 0)
      : 4;

  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    sc1StepRef.current = 0;
    sc2StepRef.current = 0;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(440 + i * 65, tile.delay));
    } else if (sceneIndex === 1) {
      onSceneMetaChange({
        bgColor: '#2F74D0',
        transition: 'diag',
        mascot: { mood: 'neutral', badge: 'O/X', badgeBg: '#F4C427' },
      });
      sfx.whoosh();
    } else if (sceneIndex === 2) {
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'neutral', badge: '==', badgeBg: '#2F74D0' },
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
      const t1 = window.setTimeout(() => sfx.pop(540), 220);
      const t2 = window.setTimeout(() => sfx.pop(660), 460);
      const t3 = window.setTimeout(() => sfx.ding([523, 659, 784]), 720);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.clearTimeout(t3);
      };
    }
  }, [sceneIndex, sceneCycleKey, sfx, onSceneMetaChange]);

  useEffect(() => {
    if (sceneIndex === 1 && sc1Shown > sc1StepRef.current) {
      sc1StepRef.current = sc1Shown;
      sfx.pop(sc1Shown === 1 ? 560 : 440);
      if (sc1Shown === 2) {
        onSceneMetaChange({
          bgColor: '#2F74D0',
          mascot: { mood: 'happy', badge: '✓', badgeBg: '#88C136' },
        });
      }
    }
  }, [sceneIndex, sc1Shown, sfx, onSceneMetaChange]);

  useEffect(() => {
    if (sceneIndex === 2 && sc2Step > sc2StepRef.current) {
      sc2StepRef.current = sc2Step;
      if (sc2Step === 2) {
        sfx.ding([523, 659]);
      } else if (sc2Step === 4) {
        onSceneMetaChange({
          bgColor: '#88C136',
          mascot: { mood: 'happy', badge: '✓', badgeBg: '#2F74D0' },
        });
        sfx.pop(460);
      } else {
        sfx.pop(520);
      }
    }
  }, [sceneIndex, sc2Step, sfx, onSceneMetaChange]);

  // Scene 0: Kinetic Title "B O O L"
  if (sceneIndex === 0) {
    return (
      <div
        key={`bool-sc0-${sceneCycleKey}`}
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
          {TITLE_TILES.map((tile, idx) => (
            <div
              key={`${tile.ch}-${idx}`}
              className="cm-tile-drop"
              style={
                {
                  width: '72px',
                  height: '72px',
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

  // Scene 1: True (참 / O) vs False (거짓 / X)
  if (sceneIndex === 1) {
    const cards = [
      {
        mark: 'O',
        value: 'True',
        ko: '참',
        en: 'Yes',
        accent: '#059669',
        softBg: '#d1fae5',
      },
      {
        mark: 'X',
        value: 'False',
        ko: '거짓',
        en: 'No',
        accent: '#ef4444',
        softBg: '#fee2e2',
      },
    ];

    return (
      <div
        key={`bool-sc1-${sceneCycleKey}`}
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
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px', width: '100%' }}>
          {cards.map((card, idx) => {
            const visible = idx < sc1Shown;
            return (
              <div
                key={card.value}
                className={visible ? 'cm-tile-drop' : undefined}
                style={{
                  height: '154px',
                  boxSizing: 'border-box',
                  background: '#ffffff',
                  borderRadius: '22px',
                  boxShadow: '0 14px 28px rgba(15, 23, 42, 0.22)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  opacity: visible ? 1 : 0,
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '999px',
                    background: card.softBg,
                    color: card.accent,
                    fontSize: '1.55rem',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {card.mark}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '2.1rem',
                    fontWeight: 900,
                    color: card.accent,
                    lineHeight: 1.05,
                  }}
                >
                  {card.value}
                </div>
                <div style={{ fontSize: '0.94rem', fontWeight: 900, color: '#64748b' }}>
                  {isEn ? card.en : card.ko}
                </div>
              </div>
            );
          })}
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
          {isEn ? 'True means yes, False means no! (bool)' : '참은 True, 거짓은 False! (bool)'}
        </div>
      </div>
    );
  }

  // Scene 2: Comparisons return True or False (`10 == 10 -> True`, `10 == 5 -> False`)
  if (sceneIndex === 2) {
    return (
      <div
        key={`bool-sc2-${sceneCycleKey}`}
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' }}>
          {COMPARE_ROWS.map((row, idx) => {
            const exprShown = sceneLocalMs >= row.exprMs;
            const resShown = sceneLocalMs >= row.resMs;
            return (
              <div
                key={idx}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '214px 36px 214px',
                  gap: '12px',
                  alignItems: 'center',
                  opacity: exprShown ? 1 : 0,
                  transition: 'opacity 0.22s ease',
                }}
              >
                {/* Comparison Code */}
                <div
                  className={exprShown ? 'cm-card-rise' : undefined}
                  style={{
                    height: '66px',
                    background: '#ffffff',
                    borderRadius: '16px',
                    boxShadow: '0 10px 24px rgba(15, 23, 42, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.55rem',
                    fontWeight: 900,
                  }}
                >
                  <span style={{ color: '#0f172a' }}>{row.exprLeft}</span>
                  <span style={{ color: '#2563eb' }}>{row.op}</span>
                  <span style={{ color: '#0f172a' }}>{row.exprRight}</span>
                </div>

                <span
                  style={{
                    textAlign: 'center',
                    color: resShown ? '#ffffff' : 'rgba(255,255,255,0.45)',
                    fontSize: '1.7rem',
                    fontWeight: 900,
                    transition: 'color 0.2s ease',
                  }}
                >
                  →
                </span>

                {/* Result Badge in Dark Terminal Card */}
                <div
                  style={{
                    height: '66px',
                    background: '#0f172a',
                    borderRadius: '16px',
                    border: '3.5px solid #ffffff',
                    boxShadow: '0 12px 26px rgba(15, 23, 42, 0.24)',
                    padding: '0 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 900,
                  }}
                >
                  {resShown ? (
                    <div
                      key={`res-${idx}`}
                      className="cm-zoom-ring"
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '1.5rem',
                        color: row.isTrue ? '#34d399' : '#f87171',
                      }}
                    >
                      <span>{row.result}</span>
                      <span
                        style={{
                          width: '26px',
                          height: '26px',
                          borderRadius: '999px',
                          background: row.isTrue ? '#10b981' : '#ef4444',
                          color: '#ffffff',
                          fontSize: '0.95rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {row.isTrue ? 'O' : 'X'}
                      </span>
                    </div>
                  ) : (
                    <span style={{ color: '#64748b', fontSize: '1.3rem' }}>?</span>
                  )}
                </div>
              </div>
            );
          })}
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
          {isEn ? 'Comparing values gives True or False!' : '비교하면 결과는 True 또는 False!'}
        </div>
      </div>
    );
  }

  // Scene 3: True & False can also be stored in variables!
  return (
    <div
      key={`bool-sc3-${sceneCycleKey}`}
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
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '100%' }}>
        {/* Variable storing True */}
        <div
          className="cm-card-rise"
          style={{
            height: '154px',
            boxSizing: 'border-box',
            background: '#ffffff',
            borderRadius: '20px',
            padding: '18px 16px',
            boxShadow: '0 14px 28px rgba(15, 23, 42, 0.18)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
            animationDelay: '0.16s',
          }}
        >
          {/* Visual ON switch */}
          <div
            style={{
              width: '66px',
              height: '34px',
              borderRadius: '999px',
              background: '#10b981',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              boxShadow: 'inset 0 2px 6px rgba(15, 23, 42, 0.18)',
            }}
          >
            <div style={{ width: '26px', height: '26px', borderRadius: '999px', background: '#ffffff' }} />
          </div>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.16rem',
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ color: '#1e293b' }}>is_open </span>
            <span style={{ color: '#2563eb' }}>= </span>
            <span style={{ color: '#059669' }}>True</span>
          </div>
        </div>

        {/* Variable storing False */}
        <div
          className="cm-card-rise"
          style={{
            height: '154px',
            boxSizing: 'border-box',
            background: '#ffffff',
            borderRadius: '20px',
            padding: '18px 16px',
            boxShadow: '0 14px 28px rgba(15, 23, 42, 0.18)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
            animationDelay: '0.38s',
          }}
        >
          {/* Visual OFF switch */}
          <div
            style={{
              width: '66px',
              height: '34px',
              borderRadius: '999px',
              background: '#cbd5e1',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              boxShadow: 'inset 0 2px 6px rgba(15, 23, 42, 0.16)',
            }}
          >
            <div style={{ width: '26px', height: '26px', borderRadius: '999px', background: '#ffffff' }} />
          </div>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.16rem',
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ color: '#1e293b' }}>is_done </span>
            <span style={{ color: '#2563eb' }}>= </span>
            <span style={{ color: '#ef4444' }}>False</span>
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
          animationDelay: '0.58s',
        }}
      >
        {isEn ? 'You can store True & False in variables too!' : 'True와 False도 변수에 담을 수 있어요!'}
      </div>
    </div>
  );
}
