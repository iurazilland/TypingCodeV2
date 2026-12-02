'use client';

import React, { useEffect, useRef } from 'react';
import type { MotionSfxPlayer } from './motionSfx';
import type { ConceptSceneState } from './registry';

interface TypeConceptSceneProps {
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
  { ch: 'T', bg: '#F4C427', r0: '-22deg', r1: '6deg', r2: '-4deg', offsetY: 0, delay: 0.04 },
  { ch: 'Y', bg: '#5BB7DF', r0: '20deg', r1: '-6deg', r2: '4deg', offsetY: -16, delay: 0.13 },
  { ch: 'P', bg: '#EF765E', r0: '-18deg', r1: '5deg', r2: '-3deg', offsetY: 8, delay: 0.22 },
  { ch: 'E', bg: '#8BC34A', r0: '22deg', r1: '-5deg', r2: '5deg', offsetY: -12, delay: 0.31 },
];

const TYPE_CARDS = [
  { value: '10', typeName: 'int', ko: '정수', en: 'Integer', accent: '#059669', badgeBg: '#d1fae5' },
  { value: '3.14', typeName: 'float', ko: '실수', en: 'Float', accent: '#d97706', badgeBg: '#fef3c7' },
  { value: '"10"', typeName: 'str', ko: '문자열', en: 'String', accent: '#db2777', badgeBg: '#fce7f3' },
];

export function TypeConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: TypeConceptSceneProps) {
  const lastFiredKeyRef = useRef<string>('');
  const revealedCountRef = useRef<number>(0);
  const castDoneRef = useRef<boolean>(false);
  const resolvedRef = useRef<boolean>(false);

  // Scene 1: 3 type cards pop in at 350ms, 1000ms, 1650ms
  const revealedTypes =
    sceneIndex === 1
      ? (sceneLocalMs >= 350 ? 1 : 0) +
        (sceneLocalMs >= 1000 ? 1 : 0) +
        (sceneLocalMs >= 1650 ? 1 : 0)
      : 3;

  // Scene 2:
  // 0..1250ms: `a = "10"` / `print(a + 5)` -> Terminal shows `TypeError`
  // 1300..1750ms: wraps `"10"` into `int("10")`
  // 1950ms+: Terminal outputs `15 ✓`
  const isWrapped = sceneIndex === 2 && sceneLocalMs >= 1350;
  const isResolved = sceneIndex === 2 && sceneLocalMs >= 1900;

  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    revealedCountRef.current = 0;
    castDoneRef.current = false;
    resolvedRef.current = false;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(440 + i * 65, tile.delay));
    } else if (sceneIndex === 1) {
      onSceneMetaChange({
        bgColor: '#2F74D0',
        transition: 'diag',
        mascot: { mood: 'neutral', badge: 'T', badgeBg: '#F4C427' },
      });
      sfx.whoosh();
    } else if (sceneIndex === 2) {
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'tired', badge: '!', badgeBg: '#EF4444' },
      });
      sfx.boing();
    } else {
      onSceneMetaChange({
        bgColor: '#5EC2F2',
        transition: 'iris',
        irisColor: '#FFF7E0',
        mascot: { mood: 'happy', badge: '★', badgeBg: '#F4C427' },
      });
      sfx.whoosh();
      const t1 = window.setTimeout(() => sfx.pop(520), 220);
      const t2 = window.setTimeout(() => sfx.pop(620), 420);
      const t3 = window.setTimeout(() => sfx.pop(720), 620);
      const t4 = window.setTimeout(() => sfx.ding([523, 659, 784]), 840);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.clearTimeout(t3);
        window.clearTimeout(t4);
      };
    }
  }, [sceneIndex, sceneCycleKey, sfx, onSceneMetaChange]);

  useEffect(() => {
    if (sceneIndex === 1 && revealedTypes > revealedCountRef.current) {
      revealedCountRef.current = revealedTypes;
      sfx.pop(480 + revealedTypes * 80);
      if (revealedTypes === 3) {
        onSceneMetaChange({
          bgColor: '#2F74D0',
          mascot: { mood: 'happy', badge: '✓', badgeBg: '#88C136' },
        });
      }
    }
  }, [sceneIndex, revealedTypes, sfx, onSceneMetaChange]);

  useEffect(() => {
    if (sceneIndex === 2 && isWrapped && !castDoneRef.current) {
      castDoneRef.current = true;
      sfx.pop(640);
    }
    if (sceneIndex === 2 && isResolved && !resolvedRef.current) {
      resolvedRef.current = true;
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#2F74D0' },
      });
      sfx.ding([523, 659]);
    }
  }, [sceneIndex, isWrapped, isResolved, onSceneMetaChange, sfx]);

  // Scene 0: Kinetic Title "T Y P E"
  if (sceneIndex === 0) {
    return (
      <div
        key={`type-sc0-${sceneCycleKey}`}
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

  // Scene 1: 3 Core Data Types (`int`, `float`, `str`)
  if (sceneIndex === 1) {
    return (
      <div
        key={`type-sc1-${sceneCycleKey}`}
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
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '14px',
            width: '100%',
          }}
        >
          {TYPE_CARDS.map((card, idx) => {
            const visible = idx < revealedTypes;
            return (
              <div
                key={card.typeName}
                className={visible ? 'cm-tile-drop' : undefined}
                style={{
                  height: '132px',
                  boxSizing: 'border-box',
                  background: '#ffffff',
                  borderRadius: '18px',
                  boxShadow: '0 12px 26px rgba(15, 23, 42, 0.22)',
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
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.65rem',
                    fontWeight: 900,
                    color: '#0f172a',
                  }}
                >
                  {card.value}
                </div>
                <div
                  style={{
                    padding: '3px 12px',
                    borderRadius: '999px',
                    background: card.badgeBg,
                    color: card.accent,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1rem',
                    fontWeight: 900,
                  }}
                >
                  {card.typeName}
                </div>
                <div
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    color: '#64748b',
                  }}
                >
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
          {isEn ? 'Every value has its own data type!' : '값마다 정해진 자료형이 있어요!'}
        </div>
      </div>
    );
  }

  // Scene 2: Why Casting Matters (`a = "10"` -> `TypeError` -> `a = int("10")` -> `15 ✓`)
  if (sceneIndex === 2) {
    return (
      <div
        key={`type-sc2-${sceneCycleKey}`}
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
            gridTemplateColumns: '252px 32px 212px',
            gap: '14px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left Code Card */}
          <div
            style={{
              width: '252px',
              height: '118px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '18px',
              border: isResolved ? '3.5px dashed #2F74D0' : '3.5px solid #ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: '0 22px',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.3rem',
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            <div>
              <span style={{ color: '#1e293b' }}>a </span>
              <span style={{ color: '#2563eb' }}>= </span>
              {isWrapped && (
                <span className="cm-zoom-ring" style={{ display: 'inline-block', color: '#7c3aed' }}>
                  int(
                </span>
              )}
              <span style={{ color: '#db2777' }}>&quot;10&quot;</span>
              {isWrapped && (
                <span className="cm-zoom-ring" style={{ display: 'inline-block', color: '#7c3aed' }}>
                  )
                </span>
              )}
            </div>
            <div>
              <span style={{ color: '#2563eb' }}>print(</span>
              <span style={{ color: '#1e293b' }}>a + </span>
              <span style={{ color: '#059669' }}>5</span>
              <span style={{ color: '#2563eb' }}>)</span>
            </div>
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

          {/* Right Terminal */}
          <div
            style={{
              width: '212px',
              height: '118px',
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

            {isResolved ? (
              <div
                key="cast-ok"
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
                <span>15</span>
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
                key="cast-err"
                className="cm-confused-shake"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.22rem',
                  fontWeight: 900,
                  color: '#f87171',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>TypeError</span>
                <span
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '999px',
                    background: '#ef4444',
                    color: '#ffffff',
                    fontSize: '0.9rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  ✕
                </span>
              </div>
            )}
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
          {isEn ? 'Use int() to turn text into a number!' : 'int()로 글자를 숫자로 바꿔 계산해요!'}
        </div>
      </div>
    );
  }

  // Scene 3: 3-Card Summary (`type()`, `int()`, `float()`)
  return (
    <div
      key={`type-sc3-${sceneCycleKey}`}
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
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', width: '100%' }}>
        {[
          { code: 'type(10)', out: 'int', color: '#2563eb', delay: '0.14s' },
          { code: 'int("10")', out: '10', color: '#059669', delay: '0.32s' },
          { code: 'float("3.5")', out: '3.5', color: '#d97706', delay: '0.50s' },
        ].map((item) => (
          <div
            key={item.code}
            className="cm-card-rise"
            style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '16px',
              padding: '16px 10px',
              boxShadow: '0 12px 26px rgba(15, 23, 42, 0.16)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontWeight: 900,
              animationDelay: item.delay,
            }}
          >
            <span style={{ fontSize: '0.92rem', color: '#334155', whiteSpace: 'nowrap' }}>{item.code}</span>
            <span style={{ fontSize: '0.9rem', color: '#94a3b8' }}>↓</span>
            <span style={{ fontSize: '1.25rem', color: item.color }}>{item.out}</span>
          </div>
        ))}
      </div>

      <div
        className="cm-card-rise"
        style={{
          color: '#ffffff',
          fontWeight: 900,
          fontSize: '1.32rem',
          letterSpacing: '-0.02em',
          textShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
          animationDelay: '0.62s',
        }}
      >
        {isEn ? 'type() check · int() integer · float() float!' : 'type() 확인 · int() 정수 · float() 실수!'}
      </div>
    </div>
  );
}
