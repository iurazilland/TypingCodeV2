'use client';

import React, { useEffect, useRef } from 'react';
import type { MotionSfxPlayer } from './motionSfx';
import type { ConceptSceneState } from './registry';

interface StringIndexConceptSceneProps {
  sceneIndex: number;
  sceneLocalMs: number;
  sceneCycleKey: number;
  isEn: boolean;
  sfx: MotionSfxPlayer;
  onSceneMetaChange: (meta: ConceptSceneState) => void;
}

const TITLE_TILES = [
  { ch: 'S', bg: '#F4C427', r0: '-22deg', r1: '6deg', r2: '-4deg', offsetY: 0, delay: 0.04 },
  { ch: 'T', bg: '#5BB7DF', r0: '20deg', r1: '-6deg', r2: '4deg', offsetY: -14, delay: 0.11 },
  { ch: 'R', bg: '#8BC34A', r0: '-18deg', r1: '5deg', r2: '-3deg', offsetY: 6, delay: 0.18 },
  { ch: 'I', bg: '#EF765E', r0: '16deg', r1: '-5deg', r2: '3deg', offsetY: -10, delay: 0.25 },
  { ch: 'N', bg: '#8B5CF6', r0: '-16deg', r1: '5deg', r2: '-3deg', offsetY: 8, delay: 0.32 },
  { ch: 'G', bg: '#F59E0B', r0: '18deg', r1: '-5deg', r2: '4deg', offsetY: -6, delay: 0.39 },
];

const DEFAULT_LETTERS = ['C', 'O', 'D', 'E'];
const CELL_COLORS = ['#2563eb', '#059669', '#7c3aed', '#d97706'];
const SC1_CODE = 'word = "CODE"';

function renderAssignCode(str: string) {
  let inQuote = false;
  return str.split('').map((ch, i) => {
    let color = '#1e293b';
    if (ch === '"') {
      inQuote = !inQuote;
      color = '#d97706';
    } else if (inQuote) {
      color = '#d97706';
    } else if (ch === '=') {
      color = '#2563eb';
    }
    return (
      <span key={i} style={{ color }}>
        {ch}
      </span>
    );
  });
}

/**
 * Horizontal character strip representing a string ("CODE") split into indexed slots.
 */
function StringStrip({
  label,
  split,
  visiblePosIndices = 0,
  showNegIndices = false,
  activeSlot = null,
  activeMode = 'pos',
  locked = false,
  shake = false,
  newStringHighlight = false,
  letters = DEFAULT_LETTERS,
}: {
  label: string;
  split: boolean;
  visiblePosIndices?: number;
  showNegIndices?: boolean;
  activeSlot?: number | null;
  activeMode?: 'pos' | 'neg';
  locked?: boolean;
  shake?: boolean;
  newStringHighlight?: boolean;
  letters?: string[];
}) {
  return (
    <div
      className={shake ? 'cm-confused-shake' : undefined}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
      }}
    >
      {/* Top positive index badges [0]..[3] */}
      {split && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${letters.length}, 66px)`,
            gap: '8px',
            height: '28px',
            alignItems: 'center',
            paddingLeft: '84px',
          }}
        >
          {letters.map((_, idx) => {
            const visible = idx < visiblePosIndices;
            const isActive = activeSlot === idx && activeMode === 'pos';
            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                {visible && (
                  <span
                    className={isActive ? 'cm-zoom-ring' : 'cm-bubble-pop'}
                    style={{
                      padding: '2px 10px',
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
                    [{idx}]
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Tray: Variable label + quoted character slots */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 16px',
          borderRadius: '18px',
          background: newStringHighlight
            ? 'rgba(16, 185, 129, 0.22)'
            : 'rgba(15, 23, 42, 0.22)',
          border: newStringHighlight
            ? '3px solid #6ee7b7'
            : locked
              ? '3px solid rgba(255, 255, 255, 0.65)'
              : '3px solid rgba(255, 255, 255, 0.42)',
          boxShadow: '0 14px 28px rgba(15, 23, 42, 0.2)',
          transition: 'background 0.25s ease, border-color 0.25s ease',
        }}
      >
        {/* Variable name badge */}
        <div
          style={{
            minWidth: '64px',
            height: '44px',
            padding: '0 12px',
            borderRadius: '11px',
            background: '#ffffff',
            color: '#0f172a',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.05rem',
            fontWeight: 900,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 10px rgba(15, 23, 42, 0.14)',
            gap: '4px',
          }}
        >
          <span>{label}</span>
          {locked && <span style={{ fontSize: '0.85rem' }}>🔒</span>}
        </div>

        {/* Opening quote */}
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '1.8rem',
            fontWeight: 900,
            color: '#fef08a',
            lineHeight: 1,
          }}
        >
          &quot;
        </span>

        {/* Character cells OR solid unified word pill */}
        {!split ? (
          <div
            className="cm-card-rise"
            style={{
              width: '288px',
              height: '58px',
              borderRadius: '13px',
              background: '#f59e0b',
              border: '3px solid #ffffff',
              color: '#ffffff',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.65rem',
              fontWeight: 900,
              letterSpacing: '0.28em',
              paddingLeft: '0.28em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(15, 23, 42, 0.22)',
            }}
          >
            {letters.join('')}
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${letters.length}, 66px)`,
              gap: '8px',
            }}
          >
            {letters.map((ch, idx) => {
              const isActive = activeSlot === idx;
              const isEditedFirst = newStringHighlight && idx === 0;
              return (
                <div
                  key={`${idx}-${ch}`}
                  className={isActive || isEditedFirst ? 'cm-zoom-ring' : 'cm-bubble-pop'}
                  style={{
                    height: '58px',
                    borderRadius: '13px',
                    background: isEditedFirst ? '#059669' : CELL_COLORS[idx % CELL_COLORS.length],
                    border: isActive
                      ? '3px solid #F4C427'
                      : isEditedFirst
                        ? '3px solid #a7f3d0'
                        : '3px solid #ffffff',
                    boxShadow: isActive
                      ? '0 0 0 5px rgba(244, 196, 39, 0.45), 0 8px 16px rgba(15, 23, 42, 0.24)'
                      : '0 6px 14px rgba(15, 23, 42, 0.22)',
                    color: '#ffffff',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.55rem',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                  }}
                >
                  {ch}
                </div>
              );
            })}
          </div>
        )}

        {/* Closing quote */}
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '1.8rem',
            fontWeight: 900,
            color: '#fef08a',
            lineHeight: 1,
          }}
        >
          &quot;
        </span>
      </div>

      {/* Bottom negative index badges [-4]..[-1] */}
      {split && showNegIndices && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${letters.length}, 66px)`,
            gap: '8px',
            height: '28px',
            alignItems: 'center',
            paddingLeft: '84px',
          }}
        >
          {letters.map((_, idx) => {
            const negIdx = idx - letters.length;
            const isActive = activeSlot === idx && activeMode === 'neg';
            return (
              <div
                key={negIdx}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <span
                  className={isActive ? 'cm-zoom-ring' : 'cm-bubble-pop'}
                  style={{
                    padding: '2px 9px',
                    borderRadius: '999px',
                    background: isActive ? '#F4C427' : '#0f172a',
                    color: isActive ? '#0f172a' : '#e2e8f0',
                    border: isActive ? '2px solid #ffffff' : '2px solid rgba(255, 255, 255, 0.28)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    fontWeight: 900,
                    boxShadow: isActive
                      ? '0 4px 12px rgba(244, 196, 39, 0.55)'
                      : '0 3px 8px rgba(15, 23, 42, 0.16)',
                  }}
                >
                  [{negIdx}]
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function StringIndexConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: StringIndexConceptSceneProps) {
  const lastFiredKeyRef = useRef<string>('');
  const sc1SplitFiredRef = useRef<boolean>(false);
  const sc1IdxRef = useRef<number>(0);
  const sc2StepRef = useRef<number>(-1);
  const sc3PhaseRef = useRef<number>(0);

  // Scene 1: type `word = "CODE"` -> split into character cells -> show [0]..[3]
  const sc1TypedChars =
    sceneIndex === 1
      ? Math.max(0, Math.min(SC1_CODE.length, Math.floor((sceneLocalMs - 150) / 70)))
      : SC1_CODE.length;
  const sc1Split = sceneIndex === 1 ? sceneLocalMs >= 1500 : true;
  const sc1VisiblePos =
    sceneIndex === 1
      ? sceneLocalMs < 2100
        ? 0
        : sceneLocalMs < 2600
          ? 1
          : sceneLocalMs < 3100
            ? 2
            : sceneLocalMs < 3600
              ? 3
              : 4
      : 4;

  // Scene 2: positive & negative lookup -> [0], [2], [-1]
  const sc2Step =
    sceneIndex === 2
      ? sceneLocalMs < 700
        ? -1
        : sceneLocalMs < 2100
          ? 0
          : sceneLocalMs < 3500
            ? 1
            : 2
      : 2;

  // Scene 3: immutability -> Phase 1: error on word[0] = "M", Phase 2: new string word = "MODE"
  const sc3Phase =
    sceneIndex === 3
      ? sceneLocalMs < 550
        ? 0
        : sceneLocalMs < 1100
          ? 1
          : sceneLocalMs < 2750
            ? 2
            : 3
      : 3;

  const sc1Speech = isEn
    ? 'A string is a collection of characters in order!'
    : '문자열은 여러 문자들이 줄 서 있는 모음이에요!';
  const sc2Speech = isEn
    ? 'Just like a list, pick one character by index!'
    : '리스트처럼 번호로 한 글자씩 꺼낼 수 있어요!';
  const sc3Speech = isEn
    ? 'Strings cannot be edited! Build a new string instead!'
    : '문자열은 직접 수정 불가! 새 문자열로 만들어요!';

  // Scene entry meta + SFX
  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}:${isEn}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    sc1SplitFiredRef.current = false;
    sc1IdxRef.current = 0;
    sc2StepRef.current = -1;
    sc3PhaseRef.current = 0;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(440 + i * 65, tile.delay));
    } else if (sceneIndex === 1) {
      onSceneMetaChange({
        bgColor: '#5EC2F2',
        transition: 'diag',
        mascot: { mood: 'happy', badge: '" "', badgeBg: '#2F74D0', speech: sc1Speech },
      });
      sfx.whoosh();
    } else if (sceneIndex === 2) {
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'happy', badge: '[0]', badgeBg: '#2F74D0', speech: sc2Speech },
      });
      sfx.whoosh();
    } else {
      onSceneMetaChange({
        bgColor: '#F59352',
        transition: 'iris',
        irisColor: '#FFF7E0',
        mascot: { mood: 'neutral', badge: '🔒', badgeBg: '#2F74D0', speech: sc3Speech },
      });
      sfx.whoosh();
    }
  }, [sceneIndex, sceneCycleKey, isEn, sc1Speech, sc2Speech, sc3Speech, sfx, onSceneMetaChange]);

  // Scene 1: split pop + index badge pops
  useEffect(() => {
    if (sceneIndex !== 1) return;
    if (sc1Split && !sc1SplitFiredRef.current) {
      sc1SplitFiredRef.current = true;
      sfx.pop(480);
    }
    if (sc1VisiblePos > sc1IdxRef.current) {
      sc1IdxRef.current = sc1VisiblePos;
      if (sc1VisiblePos === 4) sfx.ding([523, 659, 784]);
      else sfx.pop(520 + sc1VisiblePos * 85);
    }
  }, [sceneIndex, sc1Split, sc1VisiblePos, sfx]);

  // Scene 2: lookup pops & ding
  useEffect(() => {
    if (sceneIndex !== 2) return;
    if (sc2Step > sc2StepRef.current) {
      sc2StepRef.current = sc2Step;
      if (sc2Step === 2) sfx.ding([523, 659, 784]);
      else if (sc2Step >= 0) sfx.pop(540 + sc2Step * 110);
    }
  }, [sceneIndex, sc2Step, sfx]);

  // Scene 3: error shake boing -> new string ding
  useEffect(() => {
    if (sceneIndex !== 3) return;
    if (sc3Phase <= sc3PhaseRef.current) return;
    sc3PhaseRef.current = sc3Phase;

    if (sc3Phase === 2) {
      onSceneMetaChange({
        bgColor: '#F59352',
        mascot: { mood: 'tired', badge: '✕', badgeBg: '#EF4444', speech: sc3Speech },
      });
      sfx.boing();
    } else if (sc3Phase === 3) {
      onSceneMetaChange({
        bgColor: '#F59352',
        mascot: { mood: 'happy', badge: '★', badgeBg: '#F4C427', speech: sc3Speech },
      });
      sfx.ding([523, 659, 784]);
    }
  }, [sceneIndex, sc3Phase, sc3Speech, sfx, onSceneMetaChange]);

  // ===========================================================================
  // Scene 0: Kinetic Title "s [ 0 ]"
  // ===========================================================================
  if (sceneIndex === 0) {
    return (
      <div
        key={`str-idx-sc0-${sceneCycleKey}`}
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

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', zIndex: 2 }}>
          {TITLE_TILES.map((tile, idx) => (
            <div
              key={idx}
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
  // Scene 1: String splits into indexed character cells [0][1][2][3]
  // ===========================================================================
  if (sceneIndex === 1) {
    const typedStr = SC1_CODE.slice(0, sc1TypedChars);
    return (
      <div
        key={`str-idx-sc1-${sceneCycleKey}`}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '88px 36px 20px 36px',
          gap: '18px',
        }}
      >
        <div
          className="cm-card-rise"
          style={{
            minWidth: '280px',
            height: '52px',
            boxSizing: 'border-box',
            background: '#ffffff',
            borderRadius: '16px',
            border: sc1VisiblePos === 4 ? '3px solid #2F74D0' : '3px solid #ffffff',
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
          <span>{renderAssignCode(typedStr)}</span>
          {sc1TypedChars < SC1_CODE.length && (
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

        <StringStrip
          label="word"
          split={sc1Split}
          visiblePosIndices={sc1VisiblePos}
        />
      </div>
    );
  }

  // ===========================================================================
  // Scene 2: Positive (0, 2) & Negative (-1) index lookup
  // ===========================================================================
  if (sceneIndex === 2) {
    const lookups = [
      { expr: 'word[0]', val: '"C"', slot: 0, mode: 'pos' as const, bg: '#2563eb' },
      { expr: 'word[2]', val: '"D"', slot: 2, mode: 'pos' as const, bg: '#7c3aed' },
      { expr: 'word[-1]', val: '"E"', slot: 3, mode: 'neg' as const, bg: '#d97706' },
    ];
    const current = sc2Step >= 0 ? lookups[sc2Step] : null;

    return (
      <div
        key={`str-idx-sc2-${sceneCycleKey}`}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '88px 36px 20px 36px',
          gap: '14px',
        }}
      >
        <StringStrip
          label="word"
          split
          visiblePosIndices={4}
          showNegIndices
          activeSlot={current ? current.slot : null}
          activeMode={current ? current.mode : 'pos'}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            flexWrap: 'wrap',
          }}
        >
          {lookups.map((item, idx) => {
            const show = sc2Step >= idx;
            const isCurrent = sc2Step === idx;
            return (
              <div
                key={item.expr}
                className={show ? 'cm-zoom-ring' : undefined}
                style={{
                  height: '44px',
                  boxSizing: 'border-box',
                  padding: '0 14px',
                  borderRadius: '14px',
                  background: show ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
                  border: show ? `3px solid ${item.bg}` : '2.5px dashed rgba(255, 255, 255, 0.8)',
                  boxShadow: isCurrent
                    ? `0 0 0 4px rgba(244, 196, 39, 0.45), 0 10px 22px rgba(15, 23, 42, 0.2)`
                    : show
                      ? '0 10px 22px rgba(15, 23, 42, 0.16)'
                      : 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 900,
                  fontSize: '0.98rem',
                  opacity: show ? 1 : 0.45,
                  transition: 'box-shadow 0.2s ease',
                }}
              >
                <span style={{ color: '#0f172a' }}>{item.expr}</span>
                <span style={{ color: '#94a3b8' }}>→</span>
                <span
                  style={{
                    padding: '2px 9px',
                    borderRadius: '999px',
                    background: show ? item.bg : '#cbd5e1',
                    color: '#ffffff',
                    fontSize: '0.92rem',
                  }}
                >
                  {item.val}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ===========================================================================
  // Scene 3: Immutability — cannot mutate word[0], must build a new string
  // ===========================================================================
  const isNewStringPhase = sc3Phase >= 3;
  return (
    <div
      key={`str-idx-sc3-${sceneCycleKey}`}
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '88px 36px 20px 36px',
        gap: '16px',
      }}
    >
      <StringStrip
        label="word"
        split
        visiblePosIndices={4}
        activeSlot={sc3Phase === 1 || sc3Phase === 2 ? 0 : null}
        activeMode="pos"
        locked={!isNewStringPhase}
        shake={sc3Phase === 2}
        newStringHighlight={isNewStringPhase}
        letters={isNewStringPhase ? ['M', 'O', 'D', 'E'] : DEFAULT_LETTERS}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
        }}
      >
        {/* Left card: direct mutation fails */}
        <div
          className={sc3Phase === 2 ? 'cm-confused-shake' : sc3Phase >= 1 ? 'cm-card-rise' : undefined}
          style={{
            minWidth: '250px',
            height: '58px',
            boxSizing: 'border-box',
            padding: '0 16px',
            borderRadius: '16px',
            background: '#ffffff',
            border: sc3Phase >= 2 ? '3px solid #ef4444' : '3px solid #cbd5e1',
            boxShadow: '0 10px 24px rgba(15, 23, 42, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            opacity: sc3Phase >= 1 ? 1 : 0,
            transition: 'opacity 0.2s ease, border-color 0.2s ease',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.06rem',
              fontWeight: 900,
              color: '#0f172a',
              textDecoration: sc3Phase >= 2 ? 'line-through' : 'none',
            }}
          >
            word[0] = &quot;M&quot;
          </span>
          <span
            style={{
              padding: '3px 9px',
              borderRadius: '999px',
              background: '#fee2e2',
              color: '#dc2626',
              fontSize: '0.78rem',
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            {isEn ? '✕ Error' : '✕ 수정 불가'}
          </span>
        </div>

        {/* Right card: assigning new string succeeds */}
        <div
          className={isNewStringPhase ? 'cm-zoom-ring' : undefined}
          style={{
            minWidth: '250px',
            height: '58px',
            boxSizing: 'border-box',
            padding: '0 16px',
            borderRadius: '16px',
            background: '#ffffff',
            border: isNewStringPhase ? '3px solid #10b981' : '3px dashed rgba(255, 255, 255, 0.65)',
            boxShadow: isNewStringPhase
              ? '0 0 0 4px rgba(16, 185, 129, 0.3), 0 12px 26px rgba(15, 23, 42, 0.22)'
              : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            opacity: isNewStringPhase ? 1 : 0.35,
            transition: 'opacity 0.25s ease, border-color 0.25s ease',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.06rem',
              fontWeight: 900,
              color: '#0f172a',
            }}
          >
            word = &quot;MODE&quot;
          </span>
          <span
            style={{
              padding: '3px 9px',
              borderRadius: '999px',
              background: '#d1fae5',
              color: '#059669',
              fontSize: '0.78rem',
              fontWeight: 900,
              whiteSpace: 'nowrap',
            }}
          >
            {isEn ? '✓ New str' : '✓ 새 문자열'}
          </span>
        </div>
      </div>
    </div>
  );
}
