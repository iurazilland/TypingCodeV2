'use client';

import React, { useEffect, useRef } from 'react';
import type { MotionSfxPlayer } from './motionSfx';
import type { ConceptSceneState } from './registry';
import { StorageBox } from './VariableConceptScene';

interface ListConceptSceneProps {
  sceneIndex: number;
  sceneLocalMs: number;
  sceneCycleKey: number;
  isEn: boolean;
  sfx: MotionSfxPlayer;
  onSceneMetaChange: (meta: ConceptSceneState) => void;
}

const TITLE_TILES = [
  { ch: 'L', bg: '#F4C427', r0: '-22deg', r1: '6deg', r2: '-4deg', offsetY: 0, delay: 0.05 },
  { ch: 'I', bg: '#5BB7DF', r0: '20deg', r1: '-6deg', r2: '4deg', offsetY: -14, delay: 0.14 },
  { ch: 'S', bg: '#8BC34A', r0: '-18deg', r1: '5deg', r2: '-3deg', offsetY: 6, delay: 0.23 },
  { ch: 'T', bg: '#EF765E', r0: '16deg', r1: '-5deg', r2: '3deg', offsetY: -8, delay: 0.32 },
];

const LIST_ITEMS = [
  { idx: 0, negIdx: '-3', val: '10', bg: '#2563eb' },
  { idx: 1, negIdx: '-2', val: '20', bg: '#059669' },
  { idx: 2, negIdx: '-1', val: '30', bg: '#7c3aed' },
];

const SC2_CODE = 'nums = [10, 20, 30]';

function renderListCode(str: string) {
  return str.split('').map((ch, i) => {
    let color = '#1e293b';
    if (ch === '[' || ch === ']') color = '#2563eb';
    else if (ch === '=') color = '#2563eb';
    else if (/\d/.test(ch)) color = '#059669';
    else if (ch === ',') color = '#64748b';
    return (
      <span key={i} style={{ color }}>
        {ch}
      </span>
    );
  });
}

/**
 * Connected long multi-compartment storage box matching VariableConceptScene's StorageBox style:
 * open left/right flaps, dark inner opening, divided slots, and a single shared name tag.
 */
function LongListBox({
  label,
  filledCount,
  showIndices = false,
  activeSlot = null,
  showNegHint = false,
  glow = false,
}: {
  label: string;
  filledCount: number;
  showIndices?: boolean;
  activeSlot?: number | null;
  showNegHint?: boolean;
  glow?: boolean;
}) {
  const width = 372;
  const height = showIndices ? 148 : 130;

  return (
    <div
      style={{
        position: 'relative',
        width: `${width}px`,
        height: `${height}px`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        flexShrink: 0,
      }}
    >
      {/* Optional index badges above each compartment */}
      {showIndices && (
        <div
          style={{
            position: 'absolute',
            top: '0px',
            left: '28px',
            right: '28px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '8px',
            zIndex: 5,
          }}
        >
          {LIST_ITEMS.map((item) => {
            const isActive = activeSlot === item.idx;
            return (
              <div
                key={item.idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                }}
              >
                <span
                  className={isActive ? 'cm-zoom-ring' : undefined}
                  style={{
                    padding: '2px 9px',
                    borderRadius: '999px',
                    background: isActive ? '#F4C427' : '#ffffff',
                    color: isActive ? '#0f172a' : '#334155',
                    border: isActive ? '2px solid #ffffff' : '2px solid rgba(15, 23, 42, 0.14)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                    fontWeight: 900,
                    boxShadow: isActive
                      ? '0 4px 12px rgba(244, 196, 39, 0.55)'
                      : '0 3px 8px rgba(15, 23, 42, 0.12)',
                  }}
                >
                  [{item.idx}]
                </span>
                {showNegHint && item.idx === 2 && (
                  <span
                    className="cm-zoom-ring"
                    style={{
                      padding: '2px 7px',
                      borderRadius: '999px',
                      background: '#7c3aed',
                      color: '#ffffff',
                      border: '2px solid #ffffff',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      fontWeight: 900,
                      boxShadow: '0 4px 10px rgba(124, 58, 237, 0.4)',
                    }}
                  >
                    [-1]
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Value tokens dropping into each connected compartment */}
      <div
        style={{
          position: 'absolute',
          top: showIndices ? '32px' : '8px',
          left: '30px',
          right: '30px',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px',
          zIndex: 4,
          pointerEvents: 'none',
        }}
      >
        {LIST_ITEMS.map((item) => {
          const isFilled = item.idx < filledCount;
          const isActive = activeSlot === item.idx;
          return (
            <div
              key={item.idx}
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '38px',
              }}
            >
              {isFilled && (
                <div
                  className={isActive ? 'cm-zoom-ring' : 'cm-tile-drop'}
                  style={{
                    padding: '4px 16px',
                    borderRadius: '10px',
                    background: item.bg,
                    color: '#ffffff',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.1rem',
                    fontWeight: 900,
                    border: isActive ? '3px solid #F4C427' : '2.5px solid #ffffff',
                    boxShadow: isActive
                      ? '0 0 0 5px rgba(244, 196, 39, 0.35), 0 8px 16px rgba(15, 23, 42, 0.3)'
                      : '0 6px 14px rgba(15, 23, 42, 0.28)',
                    transform: isActive ? 'translateY(-4px) scale(1.06)' : 'none',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                >
                  {item.val}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Long connected 3-slot storage box SVG */}
      <svg
        width={width}
        height={98}
        viewBox="0 0 372 98"
        style={{
          overflow: 'visible',
          zIndex: 3,
          filter: glow
            ? 'drop-shadow(0 0 12px rgba(255, 255, 255, 0.55)) drop-shadow(0 12px 22px rgba(15, 23, 42, 0.26))'
            : 'drop-shadow(0 12px 22px rgba(15, 23, 42, 0.24))',
          transition: 'filter 0.25s ease',
        }}
      >
        {/* Dark inside opening across all 3 compartments */}
        <polygon points="28,18 344,18 354,30 18,30" fill="#92400e" />
        {/* Left & right open flaps */}
        <polygon points="28,18 10,8 22,30 34,30" fill="#fbbf24" />
        <polygon points="344,18 362,8 350,30 338,30" fill="#fbbf24" />
        {/* Main unified long crate body */}
        <rect
          x="18"
          y="26"
          width="336"
          height="66"
          rx="12"
          fill="#f59e0b"
          stroke="#ffffff"
          strokeWidth="3.5"
        />
        {/* Active compartment subtle highlight */}
        {activeSlot !== null && (
          <rect
            x={22 + activeSlot * 110}
            y="29"
            width="108"
            height="28"
            rx="6"
            fill="rgba(255, 255, 255, 0.28)"
          />
        )}
        {/* Compartment vertical dividers showing 3 joined boxes */}
        <line
          x1="130"
          y1="28"
          x2="130"
          y2="56"
          stroke="rgba(255, 255, 255, 0.78)"
          strokeWidth="3"
          strokeDasharray="4 3"
        />
        <line
          x1="242"
          y1="28"
          x2="242"
          y2="56"
          stroke="rgba(255, 255, 255, 0.78)"
          strokeWidth="3"
          strokeDasharray="4 3"
        />
        {/* Top rim highlight */}
        <line
          x1="26"
          y1="30"
          x2="346"
          y2="30"
          stroke="rgba(255, 255, 255, 0.45)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Shared front white name-tag sticker */}
        <rect x="120" y="57" width="132" height="27" rx="8" fill="#ffffff" />
        <text
          x="186"
          y="75"
          textAnchor="middle"
          fill="#0f172a"
          fontFamily="monospace"
          fontSize="15"
          fontWeight="900"
        >
          {label}
        </text>
      </svg>
    </div>
  );
}

export function ListConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ListConceptSceneProps) {
  const lastFiredKeyRef = useRef<string>('');
  const sc1PhaseRef = useRef<string>('');
  const sc2DropRef = useRef<number>(0);
  const sc2DoneRef = useRef<boolean>(false);
  const sc3StepRef = useRef<number>(-1);

  // Scene 1: 0..2400ms single variable box (✓) -> 2400..5600ms 4 separate boxes (?)
  const sc1Many = sceneIndex === 1 && sceneLocalMs >= 2400;
  const sc1VisibleBoxes =
    sceneIndex === 1
      ? sc1Many
        ? Math.min(4, Math.max(1, Math.floor((sceneLocalMs - 2400) / 300) + 1))
        : sceneLocalMs >= 550
          ? 1
          : 0
      : 4;
  const sc1Shake = sceneIndex === 1 && sceneLocalMs >= 3750;

  // Scene 2: type "nums = [10, 20, 30]" then drop 10, 20, 30 into the long connected box
  const sc2TypedChars =
    sceneIndex === 2
      ? Math.max(0, Math.min(SC2_CODE.length, Math.floor((sceneLocalMs - 250) / 70)))
      : SC2_CODE.length;
  const sc2FilledCount =
    sceneIndex === 2
      ? sceneLocalMs < 1850
        ? 0
        : sceneLocalMs < 2450
          ? 1
          : sceneLocalMs < 3050
            ? 2
            : 3
      : 3;
  const sc2Done = sceneIndex === 2 && sceneLocalMs >= 3350;

  // Scene 3: index lookup spotlight -> nums[0] (650ms) -> nums[-1] (1950ms) -> len(nums) (3250ms)
  const sc3Step =
    sceneIndex === 3
      ? sceneLocalMs < 650
        ? -1
        : sceneLocalMs < 1950
          ? 0
          : sceneLocalMs < 3250
            ? 1
            : 2
      : 2;

  const sc1SingleSpeech = isEn
    ? 'One variable box holds only 1 value!'
    : '변수 상자 하나엔 값이 딱 1개만 들어가요!';
  const sc1ManySpeech = isEn
    ? 'Many values? Making boxes one by one is messy!'
    : '값이 많아지면 상자를 매번 따로 만들까요?';
  const sc2StartSpeech = isEn
    ? 'Use [ ] to pack values in one long list box!'
    : '대괄호 [ ]로 여러 값을 긴 상자 묶음에 담아요!';
  const sc2DoneSpeech = isEn
    ? 'One name neatly stores multiple values in order!'
    : '이름 하나로 여러 값을 깔끔하게 보관해요!';
  const sc3Speech = isEn
    ? 'Slots start at 0! Pick any value by its index!'
    : '앞에서부터 0번 칸! 번호로 원하는 값을 꺼내요!';

  // Scene entry meta + SFX
  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}:${isEn}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    sc1PhaseRef.current = '';
    sc2DropRef.current = 0;
    sc2DoneRef.current = false;
    sc3StepRef.current = -1;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(460 + i * 80, tile.delay));
    } else if (sceneIndex === 1) {
      onSceneMetaChange({
        bgColor: '#2F74D0',
        transition: 'diag',
        mascot: { mood: 'neutral', badge: '=', badgeBg: '#F4C427', speech: sc1SingleSpeech },
      });
      sfx.whoosh();
    } else if (sceneIndex === 2) {
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'happy', badge: '[ ]', badgeBg: '#2F74D0', speech: sc2StartSpeech },
      });
      sfx.whoosh();
    } else {
      onSceneMetaChange({
        bgColor: '#5EC2F2',
        transition: 'iris',
        irisColor: '#FFF7E0',
        mascot: { mood: 'happy', badge: '★', badgeBg: '#F4C427', speech: sc3Speech },
      });
      sfx.whoosh();
    }
  }, [sceneIndex, sceneCycleKey, isEn, sc1SingleSpeech, sc2StartSpeech, sc3Speech, sfx, onSceneMetaChange]);

  // Scene 1 phase switch: single box -> 4 cluttered boxes
  useEffect(() => {
    if (sceneIndex !== 1) return;
    const phaseKey = sc1Many ? `many-${sc1VisibleBoxes}-${sc1Shake}` : `one-${sc1VisibleBoxes}`;
    if (phaseKey === sc1PhaseRef.current) return;
    sc1PhaseRef.current = phaseKey;

    if (!sc1Many && sc1VisibleBoxes === 1) {
      sfx.pop(560);
    } else if (sc1Many && sc1VisibleBoxes === 1 && !sc1Shake) {
      onSceneMetaChange({
        bgColor: '#F59352',
        mascot: { mood: 'tired', badge: '?', badgeBg: '#EF4444', speech: sc1ManySpeech },
      });
      sfx.pop(480);
    } else if (sc1Many && !sc1Shake) {
      sfx.pop(480 + sc1VisibleBoxes * 55);
    } else if (sc1Shake) {
      sfx.boing();
    }
  }, [sceneIndex, sc1Many, sc1VisibleBoxes, sc1Shake, sc1ManySpeech, sfx, onSceneMetaChange]);

  // Scene 2 drop-in pops + completion ding
  useEffect(() => {
    if (sceneIndex !== 2) return;
    if (sc2FilledCount > sc2DropRef.current) {
      sc2DropRef.current = sc2FilledCount;
      sfx.pop(500 + sc2FilledCount * 90);
    }
    if (sc2Done && !sc2DoneRef.current) {
      sc2DoneRef.current = true;
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#2F74D0', speech: sc2DoneSpeech },
      });
      sfx.ding([523, 659, 784]);
    }
  }, [sceneIndex, sc2FilledCount, sc2Done, sc2DoneSpeech, sfx, onSceneMetaChange]);

  // Scene 3 index lookup SFX
  useEffect(() => {
    if (sceneIndex !== 3) return;
    if (sc3Step > sc3StepRef.current) {
      sc3StepRef.current = sc3Step;
      if (sc3Step === 2) sfx.ding([523, 659, 784]);
      else sfx.pop(540 + sc3Step * 110);
    }
  }, [sceneIndex, sc3Step, sfx]);

  // ===========================================================================
  // Scene 0: Kinetic Title "L I S T"
  // ===========================================================================
  if (sceneIndex === 0) {
    return (
      <div
        key={`list-sc0-${sceneCycleKey}`}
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
          style={{ position: 'absolute', width: '340px', height: '340px', pointerEvents: 'none' }}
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
                  width: '78px',
                  height: '78px',
                  borderRadius: '18px',
                  background: tile.bg,
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '2.55rem',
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

  // ===========================================================================
  // Scene 1: Variable (1 box = 1 value) vs Many values (too many separate boxes!)
  // ===========================================================================
  if (sceneIndex === 1) {
    const manyVars = [
      { label: 'a', val: '10', body: '#f59e0b', flap: '#fbbf24', inner: '#92400e', valBg: '#2563eb' },
      { label: 'b', val: '20', body: '#38bdf8', flap: '#7dd3fc', inner: '#0369a1', valBg: '#059669' },
      { label: 'c', val: '30', body: '#a855f7', flap: '#c084fc', inner: '#6b21a8', valBg: '#d97706' },
      { label: 'd', val: '40', body: '#fb7185', flap: '#fda4af', inner: '#9f1239', valBg: '#2563eb' },
    ];

    return (
      <div
        key={`list-sc1-${sceneCycleKey}`}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '84px 36px 24px 36px',
        }}
      >
        {!sc1Many ? (
          <div
            className="cm-card-rise"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '22px',
            }}
          >
            <div
              style={{
                background: '#ffffff',
                borderRadius: '18px',
                padding: '16px 24px',
                boxShadow: '0 14px 28px rgba(15, 23, 42, 0.22)',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '1.55rem',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <span>
                <span style={{ color: '#1e293b' }}>a</span>
                <span style={{ color: '#2563eb' }}> = </span>
                <span style={{ color: '#059669' }}>10</span>
              </span>
              <span
                style={{
                  padding: '3px 10px',
                  borderRadius: '999px',
                  background: '#dcfce7',
                  color: '#15803d',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.84rem',
                  fontWeight: 900,
                }}
              >
                {isEn ? '1 value ✓' : '값 1개 ✓'}
              </span>
            </div>

            <span style={{ color: '#ffffff', fontSize: '2rem', fontWeight: 900 }}>→</span>

            <StorageBox
              label="a"
              value="10"
              filled={sc1VisibleBoxes >= 1}
              bodyColor="#f59e0b"
              flapColor="#fbbf24"
              innerColor="#92400e"
              valBg="#2563eb"
            />
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            {/* Cluttered separate variable assignments */}
            <div
              className={sc1Shake ? 'cm-confused-shake' : 'cm-card-rise'}
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                padding: '10px 18px',
                boxShadow: '0 12px 26px rgba(15, 23, 42, 0.22)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontFamily: 'var(--font-mono)',
                fontSize: '1.05rem',
                fontWeight: 900,
              }}
            >
              {manyVars.slice(0, sc1VisibleBoxes).map((item, idx) => (
                <span
                  key={item.label}
                  className="cm-zoom-ring"
                  style={{
                    padding: '4px 10px',
                    borderRadius: '10px',
                    background: '#f8fafc',
                    border: '2px solid #e2e8f0',
                  }}
                >
                  <span style={{ color: '#1e293b' }}>{item.label}</span>
                  <span style={{ color: '#2563eb' }}>=</span>
                  <span style={{ color: '#059669' }}>{item.val}</span>
                  {idx === sc1VisibleBoxes - 1 && sc1VisibleBoxes === 4 && (
                    <span style={{ color: '#ef4444', marginLeft: '4px' }}>…</span>
                  )}
                </span>
              ))}
            </div>

            {/* 4 separate boxes piling up */}
            <div
              className={sc1Shake ? 'cm-confused-shake' : undefined}
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              {manyVars.slice(0, sc1VisibleBoxes).map((item) => (
                <StorageBox
                  key={item.label}
                  label={item.label}
                  value={item.val}
                  filled
                  compact
                  bodyColor={item.body}
                  flapColor={item.flap}
                  innerColor={item.inner}
                  valBg={item.valBg}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ===========================================================================
  // Scene 2: One long connected list box holds multiple values at once!
  // ===========================================================================
  if (sceneIndex === 2) {
    const typedStr = SC2_CODE.slice(0, sc2TypedChars);
    return (
      <div
        key={`list-sc2-${sceneCycleKey}`}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '84px 36px 24px 36px',
          gap: '16px',
        }}
      >
        {/* Code card: nums = [10, 20, 30] */}
        <div
          className="cm-card-rise"
          style={{
            minWidth: '330px',
            height: '54px',
            boxSizing: 'border-box',
            background: '#ffffff',
            borderRadius: '16px',
            border: sc2Done ? '3px solid #2F74D0' : '3px solid #ffffff',
            boxShadow: '0 12px 26px rgba(15, 23, 42, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 22px',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.42rem',
            fontWeight: 900,
            whiteSpace: 'pre',
          }}
        >
          <span>{renderListCode(typedStr)}</span>
          {sc2TypedChars < SC2_CODE.length && (
            <span
              style={{
                display: 'inline-block',
                width: '3px',
                height: '1.2em',
                background: '#2563eb',
                marginLeft: '2px',
              }}
            />
          )}
        </div>

        {/* Long connected box bundle */}
        <LongListBox label="nums" filledCount={sc2FilledCount} glow={sc2Done} />
      </div>
    );
  }

  // ===========================================================================
  // Scene 3: Index tabs [0][1][2] + instant lookup + len()
  // ===========================================================================
  const activeSlot = sc3Step === 0 ? 0 : sc3Step === 1 ? 2 : null;
  return (
    <div
      key={`list-sc3-${sceneCycleKey}`}
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '82px 36px 20px 36px',
        gap: '12px',
      }}
    >
      <LongListBox
        label="nums"
        filledCount={3}
        showIndices
        activeSlot={activeSlot}
        showNegHint={sc3Step >= 1}
        glow={sc3Step >= 2}
      />

      {/* Index lookup pills + len(nums) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          flexWrap: 'wrap',
        }}
      >
        {[
          {
            show: sc3Step >= 0,
            expr: 'nums[0]',
            val: '10',
            accent: '#2563eb',
          },
          {
            show: sc3Step >= 1,
            expr: 'nums[-1]',
            val: '30',
            accent: '#7c3aed',
          },
          {
            show: sc3Step >= 2,
            expr: 'len(nums)',
            val: '3',
            accent: '#059669',
          },
        ].map((card) => (
          <div
            key={card.expr}
            className={card.show ? 'cm-zoom-ring' : undefined}
            style={{
              height: '46px',
              boxSizing: 'border-box',
              padding: '0 14px',
              borderRadius: '14px',
              background: card.show ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
              border: card.show ? `3px solid ${card.accent}` : '2.5px dashed rgba(255, 255, 255, 0.8)',
              boxShadow: card.show ? '0 10px 22px rgba(15, 23, 42, 0.18)' : 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontWeight: 900,
              fontSize: '1.02rem',
              opacity: card.show ? 1 : 0.45,
            }}
          >
            <span style={{ color: '#0f172a' }}>{card.expr}</span>
            <span style={{ color: '#94a3b8' }}>→</span>
            <span
              style={{
                padding: '2px 9px',
                borderRadius: '999px',
                background: card.show ? card.accent : '#cbd5e1',
                color: '#ffffff',
                fontSize: '0.94rem',
              }}
            >
              {card.val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
