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

// 10 in binary = 1010
const BINARY_TEN = ['1', '0', '1', '0'];

// Exact 8-bit ASCII 'A' (65) = 01000001; 8-bit FP8 3.5 = 01000110
const TYPED_BINARY_ROWS = [
  {
    raw: '"A"',
    rawColor: '#db2777',
    typeTag: 'str',
    tagBg: '#db2777',
    bits: '01000001',
    tagMs: 650,
    bitsMs: 1050,
  },
  {
    raw: '3.5',
    rawColor: '#d97706',
    typeTag: 'float',
    tagBg: '#d97706',
    bits: '01000110',
    tagMs: 1650,
    bitsMs: 2050,
  },
];

const BIG_TYPES = [
  {
    typeName: 'int',
    ko: '정수',
    en: 'Integer',
    sample: '10',
    color: '#059669',
    softBg: '#d1fae5',
    delay: '0.14s',
  },
  {
    typeName: 'str',
    ko: '문자',
    en: 'String',
    sample: '"A"',
    color: '#db2777',
    softBg: '#fce7f3',
    delay: '0.32s',
  },
  {
    typeName: 'float',
    ko: '실수',
    en: 'Float',
    sample: '3.5',
    color: '#d97706',
    softBg: '#fef3c7',
    delay: '0.50s',
  },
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
  const bitStepRef = useRef<number>(0);
  const binDoneRef = useRef<boolean>(false);
  const rowStepRef = useRef<number>(0);

  // Scene 1: 4 bits of `10` -> `1 0 1 0` light up one by one (600..1500ms, 260ms/bit)
  const litBits =
    sceneIndex === 1
      ? Math.max(0, Math.min(BINARY_TEN.length, Math.floor((sceneLocalMs - 600) / 260) + 1))
      : BINARY_TEN.length;
  const sc1BitsShown = sceneIndex === 1 && sceneLocalMs < 600 ? 0 : litBits;
  const sc1Done = sceneIndex === 1 && sc1BitsShown === BINARY_TEN.length && sceneLocalMs >= 1680;

  // Scene 2: Stamp type tag first (`str` / `float`), then binary saves right after
  const sc2Step =
    sceneIndex === 2
      ? (sceneLocalMs >= 650 ? 1 : 0) +
        (sceneLocalMs >= 1050 ? 1 : 0) +
        (sceneLocalMs >= 1650 ? 1 : 0) +
        (sceneLocalMs >= 2050 ? 1 : 0)
      : 4;

  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    bitStepRef.current = 0;
    binDoneRef.current = false;
    rowStepRef.current = 0;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(440 + i * 65, tile.delay));
    } else if (sceneIndex === 1) {
      onSceneMetaChange({
        bgColor: '#2F74D0',
        transition: 'diag',
        mascot: { mood: 'neutral', badge: '01', badgeBg: '#F4C427' },
      });
      sfx.whoosh();
    } else if (sceneIndex === 2) {
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'neutral', badge: 'T', badgeBg: '#2F74D0' },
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
      const t1 = window.setTimeout(() => sfx.pop(520), 200);
      const t2 = window.setTimeout(() => sfx.pop(620), 380);
      const t3 = window.setTimeout(() => sfx.pop(720), 560);
      const t4 = window.setTimeout(() => sfx.ding([523, 659, 784]), 780);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.clearTimeout(t3);
        window.clearTimeout(t4);
      };
    }
  }, [sceneIndex, sceneCycleKey, sfx, onSceneMetaChange]);

  useEffect(() => {
    if (sceneIndex === 1 && sc1BitsShown > bitStepRef.current) {
      bitStepRef.current = sc1BitsShown;
      sfx.pop(490 + sc1BitsShown * 55);
    }
    if (sceneIndex === 1 && sc1Done && !binDoneRef.current) {
      binDoneRef.current = true;
      onSceneMetaChange({
        bgColor: '#2F74D0',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#88C136' },
      });
      sfx.ding([523, 659]);
    }
  }, [sceneIndex, sc1BitsShown, sc1Done, sfx, onSceneMetaChange]);

  useEffect(() => {
    if (sceneIndex === 2 && sc2Step > rowStepRef.current) {
      rowStepRef.current = sc2Step;
      sfx.pop(500 + sc2Step * 55);
      if (sc2Step === 4) {
        onSceneMetaChange({
          bgColor: '#88C136',
          mascot: { mood: 'happy', badge: '✓', badgeBg: '#2F74D0' },
        });
        sfx.ding([523, 659]);
      }
    }
  }, [sceneIndex, sc2Step, sfx, onSceneMetaChange]);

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

  // Scene 1: Numbers are converted into binary (0 & 1) to store (`10 -> 1 0 1 0`)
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
            gridTemplateColumns: '154px 36px 294px',
            gap: '14px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left: Decimal number card */}
          <div
            style={{
              width: '154px',
              height: '122px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '20px',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '2.65rem',
                fontWeight: 900,
                color: '#059669',
                lineHeight: 1,
              }}
            >
              10
            </span>
            <span
              style={{
                fontSize: '0.8rem',
                fontWeight: 800,
                color: '#64748b',
              }}
            >
              {isEn ? 'Number' : '숫자'}
            </span>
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

          {/* Right: Binary Memory Block (0 / 1 cells) */}
          <div
            style={{
              width: '294px',
              height: '122px',
              boxSizing: 'border-box',
              background: '#0f172a',
              borderRadius: '20px',
              border: '4px solid #ffffff',
              padding: '14px 18px',
              boxShadow: '0 14px 30px rgba(15, 23, 42, 0.28)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.72rem',
                fontWeight: 900,
                letterSpacing: '0.06em',
                color: '#94a3b8',
                fontFamily: 'var(--font-mono)',
              }}
            >
              <span>{isEn ? 'BINARY MEMORY' : '2진수 저장'}</span>
              <span style={{ color: sc1Done ? '#34d399' : '#64748b' }}>
                {sc1Done ? 'SAVED ✓' : '0 / 1'}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
              {BINARY_TEN.map((bit, idx) => {
                const shown = idx < sc1BitsShown;
                return (
                  <div
                    key={idx}
                    className={shown ? 'cm-zoom-ring' : undefined}
                    style={{
                      height: '58px',
                      borderRadius: '12px',
                      background: shown ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.04)',
                      border: shown
                        ? '2px solid rgba(255, 255, 255, 0.35)'
                        : '2px dashed rgba(255, 255, 255, 0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.85rem',
                      fontWeight: 900,
                      color: shown ? '#ffffff' : 'transparent',
                    }}
                  >
                    {bit}
                  </div>
                );
              })}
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
          {isEn ? 'Numbers are saved as binary (0 and 1)!' : '컴퓨터는 숫자를 2진수(0과 1)로 저장해요!'}
        </div>
      </div>
    );
  }

  // Scene 2: To store text & decimals in binary, set their type first, then store as 0/1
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
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
          {TYPED_BINARY_ROWS.map((row) => {
            const tagShown = sceneLocalMs >= row.tagMs;
            const bitsShown = sceneLocalMs >= row.bitsMs;
            return (
              <div
                key={row.typeTag}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '104px 24px 92px 24px 1fr',
                  gap: '8px',
                  alignItems: 'center',
                }}
              >
                {/* Raw Value */}
                <div
                  style={{
                    height: '62px',
                    background: '#ffffff',
                    borderRadius: '15px',
                    boxShadow: '0 10px 22px rgba(15, 23, 42, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.55rem',
                    fontWeight: 900,
                    color: row.rawColor,
                  }}
                >
                  {row.raw}
                </div>

                <span
                  style={{
                    textAlign: 'center',
                    color: tagShown ? '#ffffff' : 'rgba(255,255,255,0.45)',
                    fontSize: '1.4rem',
                    fontWeight: 900,
                    transition: 'color 0.2s ease',
                  }}
                >
                  →
                </span>

                {/* Type Tag Slot (? -> str / float) */}
                {tagShown ? (
                  <div
                    key={`${row.typeTag}-tag`}
                    className="cm-zoom-ring"
                    style={{
                      height: '44px',
                      background: row.tagBg,
                      border: '2.5px solid #ffffff',
                      borderRadius: '999px',
                      boxShadow: '0 8px 18px rgba(15, 23, 42, 0.22)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.12rem',
                      fontWeight: 900,
                      color: '#ffffff',
                    }}
                  >
                    {row.typeTag}
                  </div>
                ) : (
                  <div
                    style={{
                      height: '44px',
                      background: 'rgba(15, 23, 42, 0.22)',
                      border: '2.5px dashed rgba(255, 255, 255, 0.65)',
                      borderRadius: '999px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.12rem',
                      fontWeight: 900,
                      color: 'rgba(255, 255, 255, 0.85)',
                    }}
                  >
                    type?
                  </div>
                )}

                <span
                  style={{
                    textAlign: 'center',
                    color: bitsShown ? '#ffffff' : 'rgba(255,255,255,0.45)',
                    fontSize: '1.4rem',
                    fontWeight: 900,
                    transition: 'color 0.2s ease',
                  }}
                >
                  →
                </span>

                {/* Binary Storage Cell (uniform clean white bits) */}
                <div
                  style={{
                    height: '62px',
                    background: '#0f172a',
                    borderRadius: '15px',
                    border: '3px solid #ffffff',
                    boxShadow: '0 10px 24px rgba(15, 23, 42, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 12px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.22rem',
                    fontWeight: 900,
                    letterSpacing: '0.1em',
                  }}
                >
                  {bitsShown ? (
                    <span key={`${row.typeTag}-bits`} className="cm-zoom-ring" style={{ color: '#f8fafc' }}>
                      {row.bits}
                    </span>
                  ) : (
                    <span style={{ color: '#475569' }}>••••••••</span>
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
            fontSize: '1.26rem',
            letterSpacing: '-0.02em',
            textShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
          }}
        >
          {isEn
            ? 'Text & floats also set a type to be saved in binary!'
            : '문자와 실수도 2진수로 저장하기 위해 type을 정해요!'}
        </div>
      </div>
    );
  }

  // Scene 3: Bold Giant Type Cards (`int` 정수, `str` 문자, `float` 실수)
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
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', width: '100%' }}>
        {BIG_TYPES.map((item) => (
          <div
            key={item.typeName}
            className="cm-card-rise"
            style={{
              height: '164px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '20px',
              padding: '16px 12px',
              boxShadow: '0 14px 28px rgba(15, 23, 42, 0.18)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              animationDelay: item.delay,
            }}
          >
            <span
              style={{
                padding: '4px 12px',
                borderRadius: '999px',
                background: item.softBg,
                color: item.color,
                fontSize: '0.96rem',
                fontWeight: 900,
              }}
            >
              {isEn ? item.en : item.ko}
            </span>

            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: item.typeName === 'float' ? '2.15rem' : '2.45rem',
                fontWeight: 900,
                color: item.color,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
              }}
            >
              {item.typeName}
            </span>

            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.95rem',
                fontWeight: 800,
                color: '#64748b',
              }}
            >
              {item.sample}
            </span>
          </div>
        ))}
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
        {isEn ? 'Integer int · String str · Float float!' : '정수 int · 문자 str · 실수 float!'}
      </div>
    </div>
  );
}
