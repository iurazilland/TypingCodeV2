'use client';

import React, { useEffect, useRef } from 'react';
import type { MotionSfxPlayer } from './motionSfx';
import type { ConceptSceneState } from './registry';

interface IfConceptSceneProps {
  sceneIndex: number;
  sceneLocalMs: number;
  sceneCycleKey: number;
  isEn: boolean;
  sfx: MotionSfxPlayer;
  onSceneMetaChange: (meta: ConceptSceneState) => void;
}

const TITLE_TILES = [
  { ch: 'I', bg: '#5BB7DF', r0: '-22deg', r1: '6deg', r2: '-4deg', offsetY: 0, delay: 0.06 },
  { ch: 'F', bg: '#8BC34A', r0: '20deg', r1: '-6deg', r2: '4deg', offsetY: -12, delay: 0.18 },
];

/** Crisp font-independent space bar glyph (␣) aligned flush with the bottom of the text line */
function SpaceGlyph({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const w = size === 'sm' ? 9 : 12;
  const h = size === 'sm' ? 5 : 6;
  const boxH = size === 'sm' ? 18 : 28;
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        height: `${boxH}px`,
        margin: '0 2px',
        transform: size === 'sm' ? 'translateY(3px)' : 'translateY(4px)',
      }}
    >
      <span
        style={{
          display: 'block',
          width: `${w}px`,
          height: `${h}px`,
          borderBottom: '2.5px solid #2563eb',
          borderLeft: '2px solid #2563eb',
          borderRight: '2px solid #2563eb',
          borderBottomLeftRadius: '2px',
          borderBottomRightRadius: '2px',
        }}
      />
    </span>
  );
}

export function IfConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: IfConceptSceneProps) {
  const lastFiredKeyRef = useRef<string>('');
  const step1DoneRef = useRef<boolean>(false);
  const step2DoneRef = useRef<boolean>(false);
  const sc3ColonDoneRef = useRef<boolean>(false);
  const sc3SpaceStepRef = useRef<number>(0);
  const sc3FinishDoneRef = useRef<boolean>(false);

  // Scene 1 (True path) & Scene 2 (False path) share the same 2-beat cadence:
  // 550ms: condition evaluates (`True` or `False`)
  // 1450ms: body executes (`Pass ✓`) or skips (`SKIP`)
  const condChecked = (sceneIndex === 1 || sceneIndex === 2) && sceneLocalMs >= 550;
  const bodySettled = (sceneIndex === 1 || sceneIndex === 2) && sceneLocalMs >= 1450;

  // Scene 3 (Syntax typing focus):
  // 700ms: types `:` at end of `if True`
  // 1250..1850ms: types 4 space symbols (`␣␣␣␣`, 200ms each) pushing `print("Pass")` right
  const sc3ColonTyped = sceneIndex === 3 && sceneLocalMs >= 700;
  const sc3SpacesTyped =
    sceneIndex === 3
      ? sceneLocalMs < 1250
        ? 0
        : Math.min(4, Math.floor((sceneLocalMs - 1250) / 200) + 1)
      : 4;
  const sc3Done = sceneIndex === 3 && sc3SpacesTyped === 4 && sceneLocalMs >= 2100;

  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    step1DoneRef.current = false;
    step2DoneRef.current = false;
    sc3ColonDoneRef.current = false;
    sc3SpaceStepRef.current = 0;
    sc3FinishDoneRef.current = false;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(480 + i * 110, tile.delay));
    } else if (sceneIndex === 1) {
      onSceneMetaChange({
        bgColor: '#2F74D0',
        transition: 'diag',
        mascot: { mood: 'neutral', badge: 'if', badgeBg: '#F4C427' },
      });
      sfx.whoosh();
    } else if (sceneIndex === 2) {
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'neutral', badge: 'if', badgeBg: '#2F74D0' },
      });
      sfx.pop(520, 0.05);
    } else {
      onSceneMetaChange({
        bgColor: '#5EC2F2',
        transition: 'iris',
        irisColor: '#FFF7E0',
        mascot: { mood: 'neutral', badge: ':', badgeBg: '#F59E0B' },
      });
      sfx.whoosh();
    }
  }, [sceneIndex, sceneCycleKey, sfx, onSceneMetaChange]);

  useEffect(() => {
    if (sceneIndex === 1) {
      if (condChecked && !step1DoneRef.current) {
        step1DoneRef.current = true;
        sfx.pop(620);
      }
      if (bodySettled && !step2DoneRef.current) {
        step2DoneRef.current = true;
        onSceneMetaChange({
          bgColor: '#2F74D0',
          mascot: { mood: 'happy', badge: '✓', badgeBg: '#88C136' },
        });
        sfx.ding([523, 659]);
      }
    } else if (sceneIndex === 2) {
      if (condChecked && !step1DoneRef.current) {
        step1DoneRef.current = true;
        sfx.boing();
      }
      if (bodySettled && !step2DoneRef.current) {
        step2DoneRef.current = true;
        onSceneMetaChange({
          bgColor: '#88C136',
          mascot: { mood: 'neutral', badge: 'X', badgeBg: '#EF4444' },
        });
        sfx.pop(400);
      }
    } else if (sceneIndex === 3) {
      if (sc3ColonTyped && !sc3ColonDoneRef.current) {
        sc3ColonDoneRef.current = true;
        sfx.pop(680);
      }
      if (sc3SpacesTyped > sc3SpaceStepRef.current) {
        sc3SpaceStepRef.current = sc3SpacesTyped;
        sfx.pop(520 + sc3SpacesTyped * 45);
      }
      if (sc3Done && !sc3FinishDoneRef.current) {
        sc3FinishDoneRef.current = true;
        onSceneMetaChange({
          bgColor: '#5EC2F2',
          mascot: { mood: 'happy', badge: '★', badgeBg: '#F4C427' },
        });
        sfx.ding([523, 659, 784]);
      }
    }
  }, [sceneIndex, condChecked, bodySettled, sc3ColonTyped, sc3SpacesTyped, sc3Done, sfx, onSceneMetaChange]);

  // Scene 0: Kinetic Title "I F"
  if (sceneIndex === 0) {
    return (
      <div
        key={`if-sc0-${sceneCycleKey}`}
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

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', zIndex: 2 }}>
          {TITLE_TILES.map((tile) => (
            <div
              key={tile.ch}
              className="cm-tile-drop"
              style={
                {
                  width: '90px',
                  height: '90px',
                  borderRadius: '22px',
                  background: tile.bg,
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '3.1rem',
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

  // Scene 1 (`if True:` -> Run) & Scene 2 (`if False:` -> Skip) on pixel-locked identical grid
  if (sceneIndex === 1 || sceneIndex === 2) {
    const isTrueCase = sceneIndex === 1;

    return (
      <div
        key={`if-sc${sceneIndex}-${sceneCycleKey}`}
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
            gridTemplateColumns: '264px 32px 200px',
            gap: '12px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left Code Card */}
          <div
            style={{
              width: '264px',
              height: '124px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '18px',
              border: '3.5px solid #ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              justifyContent: 'center',
              padding: '0 18px',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.22rem',
              fontWeight: 900,
              whiteSpace: 'pre',
            }}
          >
            {/* Line 1: if True: / if False: */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '4px 8px',
                borderRadius: '8px',
                background: condChecked
                  ? isTrueCase
                    ? '#ecfdf5'
                    : '#fef2f2'
                  : 'transparent',
                transition: 'background 0.2s ease',
              }}
            >
              <span>
                <span style={{ color: '#7c3aed' }}>if </span>
                <span style={{ color: isTrueCase ? '#059669' : '#ef4444' }}>
                  {isTrueCase ? 'True' : 'False'}
                </span>
                <span style={{ color: '#d97706' }}>:</span>
              </span>

              {condChecked && (
                <span
                  key={`cond-${sceneIndex}`}
                  className="cm-zoom-ring"
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '999px',
                    background: isTrueCase ? '#10b981' : '#ef4444',
                    color: '#ffffff',
                    fontSize: '0.82rem',
                    fontWeight: 900,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isTrueCase ? 'O' : 'X'}
                </span>
              )}
            </div>

            {/* Line 2:     print("Pass") */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '4px 8px',
                borderRadius: '8px',
                background: bodySettled && isTrueCase ? '#dcfce7' : 'transparent',
                opacity: bodySettled && !isTrueCase ? 0.35 : 1,
                textDecoration: bodySettled && !isTrueCase ? 'line-through' : 'none',
                transition: 'opacity 0.25s ease, background 0.25s ease',
              }}
            >
              <span>
                <span>    </span>
                <span style={{ color: '#2563eb' }}>print(</span>
                <span style={{ color: '#db2777' }}>&quot;Pass&quot;</span>
                <span style={{ color: '#2563eb' }}>)</span>
              </span>

              {bodySettled && !isTrueCase && (
                <span
                  className="cm-zoom-ring"
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 900,
                    color: '#ef4444',
                    textDecoration: 'none',
                  }}
                >
                  SKIP
                </span>
              )}
            </div>
          </div>

          <span
            style={{
              textAlign: 'center',
              color: bodySettled ? '#ffffff' : 'rgba(255,255,255,0.45)',
              fontSize: '1.85rem',
              fontWeight: 900,
              transition: 'color 0.25s ease',
            }}
          >
            →
          </span>

          {/* Right Terminal */}
          <div
            style={{
              width: '200px',
              height: '124px',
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

            {bodySettled && isTrueCase ? (
              <div
                key="if-pass"
                className="cm-zoom-ring"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.55rem',
                  fontWeight: 900,
                  color: '#34d399',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>Pass</span>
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
                  fontSize: '1.3rem',
                  fontWeight: 800,
                  color: '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>$ _</span>
                {bodySettled && !isTrueCase && (
                  <span
                    className="cm-zoom-ring"
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                    }}
                  >
                    {isEn ? 'empty' : '출력 없음'}
                  </span>
                )}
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
          {isTrueCase
            ? isEn
              ? 'When True, Python runs the code inside!'
              : '조건이 True면 안쪽 코드를 실행해요!'
            : isEn
              ? 'When False, Python skips right over it!'
              : '조건이 False면 그대로 건너뛰어요!'}
        </div>
      </div>
    );
  }

  // Scene 3: Clean typing focus for `:` (text color only) and bottom-aligned 4-space indentation (`␣␣␣␣`)
  const caretOnColon = !sc3ColonTyped;
  const caretOnIndent = sc3ColonTyped && sc3SpacesTyped < 4;

  return (
    <div
      key={`if-sc3-${sceneCycleKey}`}
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '0 132px 0 34px',
        gap: '14px',
      }}
    >
      {/* Clean Code Card with preserved spaces & live typing motion for `:` and `␣␣␣␣` */}
      <div
        className="cm-card-rise"
        style={{
          width: '100%',
          boxSizing: 'border-box',
          background: '#ffffff',
          borderRadius: '20px',
          padding: '22px 28px',
          boxShadow: '0 14px 30px rgba(15, 23, 42, 0.18)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          fontFamily: 'var(--font-mono)',
          fontSize: '1.52rem',
          fontWeight: 900,
          whiteSpace: 'pre',
        }}
      >
        {/* Line 1: if True: */}
        <div style={{ display: 'flex', alignItems: 'center', minHeight: '32px' }}>
          <span style={{ color: '#7c3aed' }}>if </span>
          <span style={{ color: '#059669' }}>True</span>
          {sc3ColonTyped && (
            <span
              key="typed-colon"
              className="cm-zoom-ring"
              style={{ display: 'inline-block', color: '#D97706', fontWeight: 900 }}
            >
              :
            </span>
          )}
          {caretOnColon && (
            <span
              style={{
                display: 'inline-block',
                width: '3px',
                height: '24px',
                background: '#D97706',
                marginLeft: '2px',
              }}
            />
          )}
        </div>

        {/* Line 2: ␣␣␣␣print("Pass") */}
        <div style={{ display: 'flex', alignItems: 'center', minHeight: '32px' }}>
          {Array.from({ length: sc3SpacesTyped }).map((_, i) => (
            <span key={`sp-${i}`} className="cm-zoom-ring" style={{ display: 'inline-flex', alignItems: 'flex-end' }}>
              <SpaceGlyph size="md" />
            </span>
          ))}
          {caretOnIndent && (
            <span
              style={{
                display: 'inline-block',
                width: '3px',
                height: '24px',
                background: '#2563eb',
                marginRight: '2px',
              }}
            />
          )}
          <span style={{ color: '#2563eb' }}>print(</span>
          <span style={{ color: '#db2777' }}>&quot;Pass&quot;</span>
          <span style={{ color: '#2563eb' }}>)</span>
        </div>
      </div>

      {/* Two Minimal Rule Chips */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', width: '100%' }}>
        <div
          className="cm-card-rise"
          style={{
            background: 'rgba(255, 255, 255, 0.94)',
            borderRadius: '14px',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: '0 8px 18px rgba(15, 23, 42, 0.14)',
            animationDelay: '0.2s',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 900,
              fontSize: '1.25rem',
              color: '#D97706',
            }}
          >
            :
          </span>
          <span style={{ fontSize: '0.98rem', fontWeight: 900, color: '#1e293b' }}>
            {isEn ? 'Colon at the end' : '조건 끝엔 콜론(:)'}
          </span>
        </div>

        <div
          className="cm-card-rise"
          style={{
            background: 'rgba(255, 255, 255, 0.94)',
            borderRadius: '14px',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: '0 8px 18px rgba(15, 23, 42, 0.14)',
            animationDelay: '0.35s',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'flex-end' }}>
            <SpaceGlyph size="sm" />
            <SpaceGlyph size="sm" />
            <SpaceGlyph size="sm" />
            <SpaceGlyph size="sm" />
          </span>
          <span style={{ fontSize: '0.98rem', fontWeight: 900, color: '#1e293b' }}>
            {isEn ? '4-space indent' : '4칸 들여쓰기'}
          </span>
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
          animationDelay: '0.5s',
        }}
      >
        {isEn ? 'Colon (:) and 4 spaces make an if block!' : '콜론(:)과 4칸 들여쓰기를 꼭 지켜요!'}
      </div>
    </div>
  );
}
