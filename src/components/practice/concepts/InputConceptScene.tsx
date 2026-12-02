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
const PRINT_LINE = 'print("Hi,", name)';

function InputStorageBox({
  label,
  value,
  filled,
}: {
  label: string;
  value: string;
  filled: boolean;
}) {
  return (
    <div
      style={{
        position: 'relative',
        width: '132px',
        height: '122px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        flexShrink: 0,
      }}
    >
      {filled && (
        <div
          className="cm-tile-drop"
          style={{
            position: 'absolute',
            top: '2px',
            zIndex: 2,
            padding: '4px 13px',
            borderRadius: '10px',
            background: '#EC4899',
            color: '#ffffff',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.12rem',
            fontWeight: 900,
            boxShadow: '0 6px 14px rgba(15, 23, 42, 0.28)',
            border: '2px solid #ffffff',
            whiteSpace: 'nowrap',
          }}
        >
          {value}
        </div>
      )}

      <svg width="132" height="94" viewBox="0 0 124 88" style={{ overflow: 'visible', zIndex: 3 }}>
        <polygon points="18,22 106,22 114,32 10,32" fill="#4C1D95" />
        <polygon points="18,22 6,12 16,32 24,32" fill="#A78BFA" />
        <polygon points="106,22 118,12 108,32 100,32" fill="#A78BFA" />
        <rect
          x="12"
          y="28"
          width="100"
          height="56"
          rx="10"
          fill="#8B5CF6"
          stroke="#ffffff"
          strokeWidth="3"
        />
        <line
          x1="18"
          y1="32"
          x2="106"
          y2="32"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect x="28" y="44" width="68" height="26" rx="7" fill="#ffffff" />
        <text
          x="62"
          y="61"
          textAnchor="middle"
          fill="#0f172a"
          fontFamily="monospace"
          fontSize="14"
          fontWeight="900"
        >
          {label}
        </text>
      </svg>
    </div>
  );
}

function renderInputAssign() {
  return (
    <>
      <span style={{ color: '#1e293b' }}>name </span>
      <span style={{ color: '#2563eb' }}>= </span>
      <span style={{ color: '#7c3aed' }}>input()</span>
    </>
  );
}

function renderPrintGreeting(str: string) {
  const openIdx = str.indexOf('(');
  if (openIdx === -1) return <span style={{ color: '#2563eb' }}>{str}</span>;
  const commaIdx = str.indexOf(',');
  const closeIdx = str.indexOf(')');

  const fnPart = str.slice(0, openIdx + 1);
  if (commaIdx === -1) {
    const strPart = closeIdx === -1 ? str.slice(openIdx + 1) : str.slice(openIdx + 1, closeIdx);
    const tail = closeIdx === -1 ? '' : str.slice(closeIdx);
    return (
      <>
        <span style={{ color: '#2563eb' }}>{fnPart}</span>
        <span style={{ color: '#059669' }}>{strPart}</span>
        <span style={{ color: '#2563eb' }}>{tail}</span>
      </>
    );
  }

  const strPart = str.slice(openIdx + 1, commaIdx);
  const comma = ',';
  const varPart = closeIdx === -1 ? str.slice(commaIdx + 1) : str.slice(commaIdx + 1, closeIdx);
  const tail = closeIdx === -1 ? '' : str.slice(closeIdx);

  return (
    <>
      <span style={{ color: '#2563eb' }}>{fnPart}</span>
      <span style={{ color: '#059669' }}>{strPart}</span>
      <span style={{ color: '#64748b' }}>{comma}</span>
      <span style={{ color: '#d97706' }}>{varPart}</span>
      <span style={{ color: '#2563eb' }}>{tail}</span>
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
  const enterHitRef = useRef<boolean>(false);
  const storedRef = useRef<boolean>(false);
  const printedRef = useRef<boolean>(false);

  // Scene 1:
  // 550..1350ms: user types "Alex" on keyboard input bar (200ms/char)
  // 1650ms: Enter key pressed
  // 2000ms: "Alex" drops into `name` storage box
  const userChars =
    sceneIndex === 1
      ? Math.max(0, Math.min(USER_TYPED.length, Math.floor((sceneLocalMs - 550) / 200)))
      : USER_TYPED.length;
  const enterPressed = sceneIndex === 1 && sceneLocalMs >= 1650;
  const boxFilled = sceneIndex === 1 && sceneLocalMs >= 2000;

  // Scene 2:
  // 350..1790ms: types `print("Hi,", name)` (80ms/char) -> terminal prints `Hi, Alex ✓` at 2050ms
  const printChars =
    sceneIndex === 2
      ? Math.max(0, Math.min(PRINT_LINE.length, Math.floor((sceneLocalMs - 350) / 80)))
      : PRINT_LINE.length;
  const isPrinted = sceneIndex === 2 && sceneLocalMs >= 2050;

  const activeTypedCount = sceneIndex === 1 ? userChars : sceneIndex === 2 ? printChars : 0;

  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    lastTypedStepRef.current = 0;
    enterHitRef.current = false;
    storedRef.current = false;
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
      sfx.pop(500 + (activeTypedCount % 8) * 26);
    }
  }, [sceneIndex, activeTypedCount, sfx]);

  useEffect(() => {
    if (sceneIndex === 1 && enterPressed && !enterHitRef.current) {
      enterHitRef.current = true;
      sfx.pop(740);
    }
    if (sceneIndex === 1 && boxFilled && !storedRef.current) {
      storedRef.current = true;
      onSceneMetaChange({
        bgColor: '#2F74D0',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#88C136' },
      });
      sfx.ding([523, 659]);
    }
    if (sceneIndex === 2 && isPrinted && !printedRef.current) {
      printedRef.current = true;
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#2F74D0' },
      });
      sfx.ding([523, 659]);
    }
  }, [sceneIndex, enterPressed, boxFilled, isPrinted, onSceneMetaChange, sfx]);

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

  // Scene 1: Keyboard Input -> Stored in `name` variable box
  if (sceneIndex === 1) {
    const typedUser = USER_TYPED.slice(0, userChars);
    const showCaret = !enterPressed;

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
            gridTemplateColumns: '274px 36px 180px',
            gap: '14px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left column: Code Card + Live Keyboard Typing Bar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '274px' }}>
            <div
              style={{
                width: '274px',
                height: '62px',
                boxSizing: 'border-box',
                background: '#ffffff',
                borderRadius: '16px',
                boxShadow: '0 10px 24px rgba(15, 23, 42, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '1.3rem',
                fontWeight: 900,
                whiteSpace: 'nowrap',
              }}
            >
              {renderInputAssign()}
            </div>

            {/* Keyboard input strip */}
            <div
              style={{
                width: '274px',
                height: '52px',
                boxSizing: 'border-box',
                background: 'rgba(15, 23, 42, 0.86)',
                borderRadius: '14px',
                border: enterPressed ? '2.5px solid #34d399' : '2.5px solid rgba(255,255,255,0.45)',
                padding: '0 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 10px 22px rgba(15, 23, 42, 0.24)',
                transition: 'border-color 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 900,
                    color: '#93c5fd',
                    letterSpacing: '0.04em',
                    padding: '2px 7px',
                    borderRadius: '6px',
                    background: 'rgba(59, 130, 246, 0.25)',
                  }}
                >
                  KEY
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.22rem',
                    fontWeight: 900,
                    color: '#ffffff',
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  {typedUser}
                  {showCaret && (
                    <span
                      style={{
                        display: 'inline-block',
                        width: '2.5px',
                        height: '19px',
                        background: '#38bdf8',
                        marginLeft: '2px',
                      }}
                    />
                  )}
                </span>
              </div>

              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                  padding: '4px 9px',
                  borderRadius: '8px',
                  background: enterPressed ? '#10b981' : 'rgba(255, 255, 255, 0.14)',
                  color: '#ffffff',
                  transform: enterPressed ? 'scale(0.94)' : 'scale(1)',
                  transition: 'background 0.18s ease, transform 0.18s ease',
                }}
              >
                Enter ↵
              </span>
            </div>
          </div>

          <span
            style={{
              textAlign: 'center',
              color: boxFilled ? '#ffffff' : 'rgba(255,255,255,0.45)',
              fontSize: '1.9rem',
              fontWeight: 900,
              transition: 'color 0.25s ease',
            }}
          >
            →
          </span>

          {/* Right: Open-Flap `name` Storage Box catching `"Alex"` */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <InputStorageBox label="name" value='"Alex"' filled={boxFilled} />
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
          {isEn ? 'input() stores what you type into a variable!' : 'input()은 키보드로 입력한 값을 변수에 담아요!'}
        </div>
      </div>
    );
  }

  // Scene 2: Code + Terminal only (`name = input()` + `print("Hi,", name)` -> `Hi, Alex ✓`)
  if (sceneIndex === 2) {
    const typedPrint = PRINT_LINE.slice(0, printChars);
    const typingPrint = printChars < PRINT_LINE.length;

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
            gridTemplateColumns: '266px 32px 212px',
            gap: '12px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left Code Card */}
          <div
            style={{
              width: '266px',
              height: '118px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '18px',
              border: isPrinted ? '3.5px dashed #2F74D0' : '3.5px solid #ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: '0 18px',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.18rem',
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            <div>{renderInputAssign()}</div>
            <div style={{ display: 'flex', alignItems: 'center', minHeight: '26px' }}>
              {renderPrintGreeting(typedPrint)}
              {typingPrint && (
                <span
                  style={{
                    display: 'inline-block',
                    width: '2.5px',
                    height: '20px',
                    background: '#2563eb',
                    marginLeft: '2px',
                  }}
                />
              )}
            </div>
          </div>

          <span
            style={{
              textAlign: 'center',
              color: isPrinted ? '#ffffff' : 'rgba(255,255,255,0.45)',
              fontSize: '1.85rem',
              fontWeight: 900,
              transition: 'color 0.25s ease',
            }}
          >
            →
          </span>

          {/* Right Terminal showing typed input + printed output */}
          <div
            style={{
              width: '212px',
              height: '118px',
              boxSizing: 'border-box',
              background: '#0f172a',
              borderRadius: '18px',
              border: '4px solid #ffffff',
              padding: '12px 16px',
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
                fontSize: '0.98rem',
                fontWeight: 800,
                color: '#93c5fd',
              }}
            >
              &gt; Alex
            </div>

            {isPrinted ? (
              <div
                key="printed-input-greeting"
                className="cm-zoom-ring"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.26rem',
                  fontWeight: 900,
                  color: '#34d399',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  whiteSpace: 'nowrap',
                }}
              >
                <span>Hi, Alex</span>
                <span
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '999px',
                    background: '#88C136',
                    color: '#ffffff',
                    fontSize: '0.9rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  ✓
                </span>
              </div>
            ) : (
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.15rem',
                  fontWeight: 800,
                  color: '#64748b',
                }}
              >
                $ _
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
            fontSize: '1.32rem',
            letterSpacing: '-0.02em',
            textShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
          }}
        >
          {isEn ? 'Print the saved input using the variable!' : '저장된 입력값은 변수 이름으로 바로 출력해요!'}
        </div>
      </div>
    );
  }

  // Scene 3: Summary — `input()` ALWAYS returns a string (even for digits like "15")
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
            padding: '18px 18px',
            boxShadow: '0 12px 28px rgba(15, 23, 42, 0.16)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            animationDelay: '0.18s',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 900, color: '#334155' }}>
            name = <span style={{ color: '#7c3aed' }}>input()</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontWeight: 900 }}>
            <span style={{ padding: '4px 10px', borderRadius: '8px', background: '#0f172a', color: '#93c5fd', fontSize: '0.96rem' }}>
              Alex
            </span>
            <span style={{ color: '#94a3b8' }}>→</span>
            <span style={{ padding: '4px 10px', borderRadius: '8px', background: '#fce7f3', color: '#db2777', fontSize: '1.05rem' }}>
              &quot;Alex&quot;
            </span>
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '18px',
            padding: '18px 18px',
            boxShadow: '0 12px 28px rgba(15, 23, 42, 0.16)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            animationDelay: '0.42s',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 900, color: '#334155' }}>
            age = <span style={{ color: '#7c3aed' }}>input()</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontWeight: 900 }}>
            <span style={{ padding: '4px 10px', borderRadius: '8px', background: '#0f172a', color: '#93c5fd', fontSize: '0.96rem' }}>
              15
            </span>
            <span style={{ color: '#94a3b8' }}>→</span>
            <span style={{ padding: '4px 10px', borderRadius: '8px', background: '#fce7f3', color: '#db2777', fontSize: '1.05rem' }}>
              &quot;15&quot;
            </span>
          </div>
        </div>
      </div>

      <div
        className="cm-card-rise"
        style={{
          color: '#ffffff',
          fontWeight: 900,
          fontSize: '1.32rem',
          letterSpacing: '-0.02em',
          textShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
          animationDelay: '0.6s',
        }}
      >
        {isEn ? 'input() always saves everything as text (str)!' : 'input()은 숫자도 모두 문자열(글자)로 받아요!'}
      </div>
    </div>
  );
}
