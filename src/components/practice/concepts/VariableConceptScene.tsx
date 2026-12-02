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
  { ch: 'A', bg: '#5BB7DF', r0: '20deg', r1: '-6deg', r2: '4deg', offsetY: -16, delay: 0.12 },
  { ch: 'L', bg: '#EF765E', r0: '-18deg', r1: '5deg', r2: '-3deg', offsetY: 8, delay: 0.20 },
  { ch: 'U', bg: '#8BC34A', r0: '22deg', r1: '-5deg', r2: '5deg', offsetY: -12, delay: 0.28 },
  { ch: 'E', bg: '#8B5CF6', r0: '-20deg', r1: '5deg', r2: '-4deg', offsetY: 4, delay: 0.36 },
];

const LINE1_CODE = 'hp = 100';
const LINE2_CODE = 'name = "Py"';
const USE_CODE = 'print(hp)';

/** Open-flap 2.5D vector storage box with front name tag and drop-in value token */
function StorageBox({
  label,
  value,
  filled,
  bodyColor,
  flapColor,
  innerColor,
  valBg,
  compact = false,
}: {
  label: string;
  value: string;
  filled: boolean;
  bodyColor: string;
  flapColor: string;
  innerColor: string;
  valBg: string;
  compact?: boolean;
}) {
  const w = compact ? 108 : 122;
  const h = compact ? 96 : 112;
  return (
    <div
      style={{
        position: 'relative',
        width: `${w}px`,
        height: `${h}px`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        flexShrink: 0,
      }}
    >
      {/* Value chip dropping cleanly into the open box top */}
      {filled && (
        <div
          className="cm-tile-drop"
          style={{
            position: 'absolute',
            top: compact ? '2px' : '4px',
            zIndex: 2,
            padding: compact ? '3px 10px' : '4px 12px',
            borderRadius: '10px',
            background: valBg,
            color: '#ffffff',
            fontFamily: 'var(--font-mono)',
            fontSize: compact ? '0.96rem' : '1.08rem',
            fontWeight: 900,
            boxShadow: '0 6px 14px rgba(15, 23, 42, 0.28)',
            border: '2px solid #ffffff',
            whiteSpace: 'nowrap',
          }}
        >
          {value}
        </div>
      )}

      {/* Open-top box illustration (SVG) */}
      <svg
        width={w}
        height={compact ? 74 : 86}
        viewBox="0 0 124 88"
        style={{ overflow: 'visible', zIndex: 3 }}
      >
        {/* Inside dark opening */}
        <polygon points="18,22 106,22 114,32 10,32" fill={innerColor} />
        {/* Left open flap */}
        <polygon points="18,22 6,12 16,32 24,32" fill={flapColor} />
        {/* Right open flap */}
        <polygon points="106,22 118,12 108,32 100,32" fill={flapColor} />
        {/* Front box body */}
        <rect
          x="12"
          y="28"
          width="100"
          height="56"
          rx="10"
          fill={bodyColor}
          stroke="#ffffff"
          strokeWidth="3"
        />
        {/* Subtle top rim highlight */}
        <line x1="18" y1="32" x2="106" y2="32" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" strokeLinecap="round" />
        {/* Front white name-tag sticker */}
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

function renderAssignTokens(str: string) {
  const eqIdx = str.indexOf('=');
  if (eqIdx === -1) return <span style={{ color: '#1e293b' }}>{str}</span>;
  const left = str.slice(0, eqIdx);
  const eq = str.slice(eqIdx, eqIdx + 1);
  const right = str.slice(eqIdx + 1);
  const isStringVal = right.includes('"');
  return (
    <>
      <span style={{ color: '#1e293b' }}>{left}</span>
      <span style={{ color: '#2563eb' }}>{eq}</span>
      <span style={{ color: isStringVal ? '#7c3aed' : '#059669' }}>{right}</span>
    </>
  );
}

function renderPrintTokens(str: string) {
  const openIdx = str.indexOf('(');
  if (openIdx === -1) return <span style={{ color: '#2563eb' }}>{str}</span>;
  const closeIdx = str.indexOf(')');
  const fn = str.slice(0, openIdx + 1);
  const inner = closeIdx === -1 ? str.slice(openIdx + 1) : str.slice(openIdx + 1, closeIdx);
  const tail = closeIdx === -1 ? '' : str.slice(closeIdx);
  return (
    <>
      <span style={{ color: '#2563eb' }}>{fn}</span>
      <span style={{ color: '#d97706' }}>{inner}</span>
      <span style={{ color: '#2563eb' }}>{tail}</span>
    </>
  );
}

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
  const box1DoneRef = useRef<boolean>(false);
  const box2DoneRef = useRef<boolean>(false);
  const printDoneRef = useRef<boolean>(false);

  // Scene 1:
  // 250..1050ms: types "hp = 100" (100ms/char) -> Box 1 catches "100" at 1150ms
  // 1450..2550ms: types 'name = "Py"' (100ms/char) -> Box 2 catches '"Py"' at 2650ms
  const line1Chars =
    sceneIndex === 1
      ? Math.max(0, Math.min(LINE1_CODE.length, Math.floor((sceneLocalMs - 250) / 100)))
      : LINE1_CODE.length;
  const box1Filled = sceneIndex === 1 && sceneLocalMs >= 1150;

  const line2Chars =
    sceneIndex === 1
      ? Math.max(0, Math.min(LINE2_CODE.length, Math.floor((sceneLocalMs - 1450) / 100)))
      : LINE2_CODE.length;
  const box2Filled = sceneIndex === 1 && sceneLocalMs >= 2650;

  // Scene 2:
  // 420..1590ms: types "print(hp)" (130ms/char) -> outputs "100 ✓" at 1850ms
  const useChars =
    sceneIndex === 2
      ? Math.max(0, Math.min(USE_CODE.length, Math.floor((sceneLocalMs - 420) / 130)))
      : USE_CODE.length;
  const isPrinted = sceneIndex === 2 && sceneLocalMs >= 1850;

  const activeTypedCount = sceneIndex === 1 ? line1Chars + line2Chars : sceneIndex === 2 ? useChars : 0;

  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    lastTypedStepRef.current = 0;
    box1DoneRef.current = false;
    box2DoneRef.current = false;
    printDoneRef.current = false;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(440 + i * 60, tile.delay));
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
    if (activeTypedCount > lastTypedStepRef.current) {
      lastTypedStepRef.current = activeTypedCount;
      sfx.pop(510 + (activeTypedCount % 8) * 26);
    }
  }, [sceneIndex, activeTypedCount, sfx]);

  useEffect(() => {
    if (sceneIndex === 1 && box1Filled && !box1DoneRef.current) {
      box1DoneRef.current = true;
      sfx.ding([523, 659]);
    }
    if (sceneIndex === 1 && box2Filled && !box2DoneRef.current) {
      box2DoneRef.current = true;
      onSceneMetaChange({
        bgColor: '#2F74D0',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#88C136' },
      });
      sfx.ding([587, 784]);
    }
    if (sceneIndex === 2 && isPrinted && !printDoneRef.current) {
      printDoneRef.current = true;
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#2F74D0' },
      });
      sfx.ding([523, 659]);
    }
  }, [sceneIndex, box1Filled, box2Filled, isPrinted, onSceneMetaChange, sfx]);

  // Scene 0: Kinetic Title "V A L U E"
  if (sceneIndex === 0) {
    return (
      <div
        key={`val-sc0-${sceneCycleKey}`}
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

  // Scene 1: Assign number & string into 2 open-top storage boxes (NO terminal here!)
  if (sceneIndex === 1) {
    const t1 = LINE1_CODE.slice(0, line1Chars);
    const t2 = LINE2_CODE.slice(0, line2Chars);
    const typingL1 = line1Chars < LINE1_CODE.length;
    const typingL2 = line1Chars === LINE1_CODE.length && line2Chars > 0 && line2Chars < LINE2_CODE.length;

    return (
      <div
        key={`val-sc1-${sceneCycleKey}`}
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
            gridTemplateColumns: '214px 28px 258px',
            gap: '12px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Fixed-size Left Code Card (hp = 100 / name = "Py") */}
          <div
            style={{
              width: '214px',
              height: '112px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '18px',
              border: '3.5px solid #ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: '0 20px',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.22rem',
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', minHeight: '26px' }}>
              {renderAssignTokens(t1)}
              {typingL1 && (
                <span style={{ display: 'inline-block', width: '2.5px', height: '20px', background: '#2563eb', marginLeft: '2px' }} />
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', minHeight: '26px' }}>
              {renderAssignTokens(t2)}
              {typingL2 && (
                <span style={{ display: 'inline-block', width: '2.5px', height: '20px', background: '#2563eb', marginLeft: '2px' }} />
              )}
            </div>
          </div>

          <span style={{ textAlign: 'center', color: '#ffffff', fontSize: '1.85rem', fontWeight: 900 }}>
            →
          </span>

          {/* Two Real Open-Flap Storage Boxes (Number box & String box!) */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '14px' }}>
            <StorageBox
              label="hp"
              value="100"
              filled={box1Filled}
              bodyColor="#F59E0B"
              flapColor="#FBBF24"
              innerColor="#92400E"
              valBg="#059669"
            />
            <StorageBox
              label="name"
              value='"Py"'
              filled={box2Filled}
              bodyColor="#8B5CF6"
              flapColor="#A78BFA"
              innerColor="#4C1D95"
              valBg="#EC4899"
            />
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
          {isEn ? '= puts numbers & text into named boxes!' : '= 는 숫자와 글자를 이름 상자에 담아요!'}
        </div>
      </div>
    );
  }

  // Scene 2: Calling the box name inside print(hp) pulls 100 out into the Terminal!
  if (sceneIndex === 2) {
    const typedUse = USE_CODE.slice(0, useChars);
    const typingUse = useChars < USE_CODE.length;

    return (
      <div
        key={`val-sc2-${sceneCycleKey}`}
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
            gridTemplateColumns: '198px 116px 26px 158px',
            gap: '10px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left Code Card */}
          <div
            style={{
              width: '198px',
              height: '108px',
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
              gap: '6px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.22rem',
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            <div>{renderAssignTokens(LINE1_CODE)}</div>
            <div style={{ display: 'flex', alignItems: 'center', minHeight: '26px' }}>
              {renderPrintTokens(typedUse)}
              {typingUse && (
                <span style={{ display: 'inline-block', width: '2.5px', height: '20px', background: '#2563eb', marginLeft: '2px' }} />
              )}
            </div>
          </div>

          {/* Middle: Visual Storage Box (hp = 100) */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <StorageBox
              label="hp"
              value="100"
              filled
              compact
              bodyColor="#F59E0B"
              flapColor="#FBBF24"
              innerColor="#92400E"
              valBg="#059669"
            />
          </div>

          <span
            style={{
              textAlign: 'center',
              color: isPrinted ? '#ffffff' : 'rgba(255,255,255,0.45)',
              fontSize: '1.7rem',
              fontWeight: 900,
              transition: 'color 0.25s ease',
            }}
          >
            →
          </span>

          {/* Right: Terminal printing 100 ✓ */}
          <div
            style={{
              width: '158px',
              height: '108px',
              boxSizing: 'border-box',
              background: '#0f172a',
              borderRadius: '18px',
              border: '4px solid #ffffff',
              padding: '12px 14px',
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

            {isPrinted ? (
              <div
                key="printed-hp"
                className="cm-zoom-ring"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.6rem',
                  fontWeight: 900,
                  color: '#34d399',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>100</span>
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
                  fontSize: '1.35rem',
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
            fontSize: '1.34rem',
            letterSpacing: '-0.02em',
            textShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
          }}
        >
          {isEn ? 'Call the box name to print its value!' : '이름을 부르면 상자 속 값이 나와요!'}
        </div>
      </div>
    );
  }

  // Scene 3: Number Box & Text Box Recap
  return (
    <div
      key={`val-sc3-${sceneCycleKey}`}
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
            background: 'rgba(255, 255, 255, 0.94)',
            borderRadius: '18px',
            padding: '12px 16px 14px',
            boxShadow: '0 12px 28px rgba(15, 23, 42, 0.16)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            animationDelay: '0.18s',
          }}
        >
          <StorageBox
            label="hp"
            value="100"
            filled
            compact
            bodyColor="#F59E0B"
            flapColor="#FBBF24"
            innerColor="#92400E"
            valBg="#059669"
          />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 900, color: '#334155' }}>
            hp = 100
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            background: 'rgba(255, 255, 255, 0.94)',
            borderRadius: '18px',
            padding: '12px 16px 14px',
            boxShadow: '0 12px 28px rgba(15, 23, 42, 0.16)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            animationDelay: '0.42s',
          }}
        >
          <StorageBox
            label="name"
            value='"Py"'
            filled
            compact
            bodyColor="#8B5CF6"
            flapColor="#A78BFA"
            innerColor="#4C1D95"
            valBg="#EC4899"
          />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.05rem', fontWeight: 900, color: '#334155' }}>
            name = &quot;Py&quot;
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
          animationDelay: '0.6s',
        }}
      >
        {isEn ? 'Variable = A named box holding a value!' : '변수 = 값을 담아두는 이름 상자!'}
      </div>
    </div>
  );
}
