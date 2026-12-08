'use client';

import React, { useEffect, useRef } from 'react';
import type { MotionSfxPlayer } from './motionSfx';
import type { ConceptSceneState } from './registry';

interface WhileConceptSceneProps {
  sceneIndex: number;
  sceneLocalMs: number;
  sceneCycleKey: number;
  isEn: boolean;
  sfx: MotionSfxPlayer;
  onSceneMetaChange: (meta: ConceptSceneState) => void;
}

const TITLE_TILES = [
  { ch: 'W', bg: '#5BB7DF', r0: '-22deg', r1: '6deg', r2: '-4deg', offsetY: 0, delay: 0.05 },
  { ch: 'H', bg: '#F4C427', r0: '20deg', r1: '-6deg', r2: '4deg', offsetY: -14, delay: 0.14 },
  { ch: 'I', bg: '#8BC34A', r0: '-18deg', r1: '5deg', r2: '-3deg', offsetY: 6, delay: 0.23 },
  { ch: 'L', bg: '#EF765E', r0: '16deg', r1: '-5deg', r2: '3deg', offsetY: -8, delay: 0.32 },
  { ch: 'E', bg: '#8B5CF6', r0: '-14deg', r1: '4deg', r2: '-2deg', offsetY: 4, delay: 0.41 },
];

// Syntax colors for code on white cards
const C = {
  kw: '#7c3aed',
  v: '#d97706',
  fn: '#2563eb',
  num: '#059669',
  op: '#475569',
};

// ---------------------------------------------------------------------------
// Scene 1 timeline: n = 1; while n <= 3: print(n); n += 1
// Each iteration: check (500ms) -> print (450ms) -> increment (500ms)
// ---------------------------------------------------------------------------
const SC1_START = 500;
const SC1_ITER = 1450;
const SC1_EXIT = SC1_START + SC1_ITER * 3; // 4850ms: n = 4 -> False -> exit
const SC1_DONE = SC1_EXIT + 550;

type Sc1Phase = 'idle' | 'check' | 'print' | 'inc' | 'exit';

function getSc1State(ms: number): { phase: Sc1Phase; iter: number; n: number; printed: number; activeLine: number } {
  if (ms < SC1_START) return { phase: 'idle', iter: -1, n: 1, printed: 0, activeLine: 0 };
  if (ms >= SC1_EXIT) return { phase: 'exit', iter: 3, n: 4, printed: 3, activeLine: 1 };
  const t = ms - SC1_START;
  const k = Math.floor(t / SC1_ITER);
  const r = t - k * SC1_ITER;
  if (r < 500) return { phase: 'check', iter: k, n: k + 1, printed: k, activeLine: 1 };
  if (r < 950) return { phase: 'print', iter: k, n: k + 1, printed: k + 1, activeLine: 2 };
  return { phase: 'inc', iter: k, n: k + 2, printed: k + 1, activeLine: 3 };
}

// Scene 2: infinite loop prints "1" every 170ms forever
const SC2_START = 600;
const SC2_STEP = 170;
const SC2_TIRED_AT = 8;

function CodeLine({
  active,
  children,
  dim,
}: {
  active: boolean;
  children: React.ReactNode;
  dim?: boolean;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: '28px',
        padding: '2px 8px',
        borderRadius: '8px',
        background: active ? '#e0f2fe' : 'transparent',
        boxShadow: active ? 'inset 3px 0 0 #2F74D0' : 'none',
        opacity: dim ? 0.55 : 1,
        transition: 'background 0.18s ease, box-shadow 0.18s ease',
      }}
    >
      {children}
    </div>
  );
}

function ConditionBox({ n, result, pulse }: { n: number | null; result: boolean | null; pulse?: boolean }) {
  const isTrue = result === true;
  const isFalse = result === false;
  return (
    <div
      key={`cond-${n}-${String(result)}`}
      className={result !== null ? 'cm-zoom-ring' : undefined}
      style={{
        height: '48px',
        boxSizing: 'border-box',
        borderRadius: '14px',
        background: '#ffffff',
        border: isTrue ? '3px solid #22c55e' : isFalse ? '3px solid #ef4444' : '3px dashed #cbd5e1',
        boxShadow: pulse ? '0 0 0 6px rgba(34, 197, 94, 0.28)' : '0 8px 18px rgba(15, 23, 42, 0.18)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 10px 0 12px',
        fontFamily: 'var(--font-mono)',
        fontWeight: 900,
        fontSize: '1.02rem',
        transition: 'box-shadow 0.15s ease',
      }}
    >
      <span>
        <span style={{ color: C.v }}>{n === null ? 'n' : n}</span>
        <span style={{ color: C.op }}> &lt;= </span>
        <span style={{ color: C.num }}>3</span>
      </span>
      <span
        style={{
          padding: '3px 9px',
          borderRadius: '999px',
          background: isTrue ? '#22c55e' : isFalse ? '#ef4444' : '#e2e8f0',
          color: result === null ? '#64748b' : '#ffffff',
          fontSize: '0.78rem',
        }}
      >
        {isTrue ? 'True' : isFalse ? 'False' : '?'}
      </span>
    </div>
  );
}

function TerminalBox({
  lines,
  lineColor,
  footer,
  shake,
}: {
  lines: string[];
  lineColor: string;
  footer?: React.ReactNode;
  shake?: boolean;
}) {
  return (
    <div
      className={shake ? 'cm-confused-shake' : undefined}
      style={{
        height: '108px',
        boxSizing: 'border-box',
        background: '#0f172a',
        borderRadius: '16px',
        border: '4px solid #ffffff',
        padding: '8px 14px',
        boxShadow: '0 14px 30px rgba(15, 23, 42, 0.26)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
        <div style={{ display: 'flex', gap: '5px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#f87171' }} />
          <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#fbbf24' }} />
          <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#34d399' }} />
        </div>
        {footer}
      </div>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.92rem',
          fontWeight: 900,
          lineHeight: 1.3,
          overflow: 'hidden',
        }}
      >
        {lines.length === 0 ? (
          <span style={{ color: '#94a3b8' }}>$ _</span>
        ) : (
          lines.map((line, idx) => (
            <div key={`${idx}-${line}`} style={{ color: lineColor }}>
              {line}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function WhileConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: WhileConceptSceneProps) {
  const lastFiredKeyRef = useRef<string>('');
  const sc1StepRef = useRef<string>('');
  const sc2CountRef = useRef<number>(0);
  const sc2TiredRef = useRef<boolean>(false);
  const sc3StepRef = useRef<number>(-1);

  const sc1 = sceneIndex === 1 ? getSc1State(sceneLocalMs) : getSc1State(SC1_DONE);
  const sc1Done = sceneIndex === 1 ? sceneLocalMs >= SC1_DONE : true;

  const sc2Count =
    sceneIndex === 2 ? Math.max(0, Math.floor((sceneLocalMs - SC2_START) / SC2_STEP) + 1) : 0;

  // Scene 3: True branch (600ms) -> False branch (1400ms) -> step tip (2300ms)
  const sc3Step =
    sceneIndex === 3
      ? sceneLocalMs < 600
        ? -1
        : sceneLocalMs < 1400
          ? 0
          : sceneLocalMs < 2300
            ? 1
            : 2
      : 2;

  // Scene entry meta + SFX
  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;
    sc1StepRef.current = '';
    sc2CountRef.current = 0;
    sc2TiredRef.current = false;
    sc3StepRef.current = -1;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(440 + i * 70, tile.delay));
    } else if (sceneIndex === 1) {
      onSceneMetaChange({
        bgColor: '#2F74D0',
        mascot: { mood: 'neutral', badge: 'while', badgeBg: '#F4C427' },
      });
      sfx.whoosh();
    } else if (sceneIndex === 2) {
      onSceneMetaChange({
        bgColor: '#F59352',
        mascot: { mood: 'neutral', badge: '?', badgeBg: '#2F74D0' },
      });
      sfx.whoosh();
    } else {
      onSceneMetaChange({
        bgColor: '#5EC2F2',
        transition: 'iris',
        irisColor: '#FFF7E0',
        mascot: { mood: 'happy', badge: '★', badgeBg: '#F4C427' },
      });
      sfx.whoosh();
    }
  }, [sceneIndex, sceneCycleKey, sfx, onSceneMetaChange]);

  // Scene 1 SFX per step: check -> print -> increment -> exit
  useEffect(() => {
    if (sceneIndex !== 1) return;
    const stepKey = sc1Done ? 'done' : `${sc1.iter}-${sc1.phase}`;
    if (stepKey === sc1StepRef.current) return;
    sc1StepRef.current = stepKey;

    if (stepKey === 'done') {
      onSceneMetaChange({
        bgColor: '#2F74D0',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#88C136' },
      });
      sfx.ding([523, 659, 784]);
    } else if (sc1.phase === 'check') {
      sfx.pop(520 + sc1.iter * 40);
    } else if (sc1.phase === 'print') {
      sfx.pop(640 + sc1.iter * 40);
    } else if (sc1.phase === 'inc') {
      sfx.pop(420 + sc1.iter * 30);
    } else if (sc1.phase === 'exit') {
      sfx.boing();
    }
  }, [sceneIndex, sc1.iter, sc1.phase, sc1Done, sfx, onSceneMetaChange]);

  // Scene 2 SFX: endless ticking, mascot gets tired
  useEffect(() => {
    if (sceneIndex !== 2) return;
    if (sc2Count > sc2CountRef.current) {
      sc2CountRef.current = sc2Count;
      if (sc2Count % 2 === 1) sfx.pop(Math.min(980, 520 + sc2Count * 22));
    }
    if (sc2Count >= SC2_TIRED_AT && !sc2TiredRef.current) {
      sc2TiredRef.current = true;
      onSceneMetaChange({
        bgColor: '#F59352',
        mascot: { mood: 'tired', badge: '∞', badgeBg: '#EF4444' },
      });
      sfx.boing();
    }
  }, [sceneIndex, sc2Count, sfx, onSceneMetaChange]);

  // Scene 3 SFX
  useEffect(() => {
    if (sceneIndex !== 3) return;
    if (sc3Step > sc3StepRef.current) {
      sc3StepRef.current = sc3Step;
      if (sc3Step === 2) sfx.ding([523, 659, 784]);
      else sfx.pop(500 + sc3Step * 90);
    }
  }, [sceneIndex, sc3Step, sfx]);

  // ===========================================================================
  // Scene 0: Kinetic Title "W H I L E"
  // ===========================================================================
  if (sceneIndex === 0) {
    return (
      <div
        key={`while-sc0-${sceneCycleKey}`}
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

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', zIndex: 2 }}>
          {TITLE_TILES.map((tile) => (
            <div
              key={tile.ch}
              className="cm-tile-drop"
              style={
                {
                  width: '74px',
                  height: '74px',
                  borderRadius: '18px',
                  background: tile.bg,
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '2.45rem',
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
  // Scene 1: while checks the condition every loop -> True repeats, False stops
  // ===========================================================================
  if (sceneIndex === 1) {
    const condResult: boolean | null =
      sc1.phase === 'idle' ? null : sc1.phase === 'exit' ? false : sc1.phase === 'check' ? true : null;
    const condN = sc1.phase === 'idle' ? null : sc1.phase === 'exit' ? 4 : sc1.phase === 'check' ? sc1.n : null;
    const outLines = [1, 2, 3].slice(0, sc1.printed).map(String);

    return (
      <div
        key={`while-sc1-${sceneCycleKey}`}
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
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '268px 30px 198px',
            gap: '12px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left: 4-line while loop with live active line */}
          <div
            style={{
              width: '268px',
              height: '164px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '18px',
              border: sc1Done ? '3.5px dashed #2F74D0' : '3.5px solid #ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '0 10px',
              gap: '3px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.02rem',
              fontWeight: 900,
              whiteSpace: 'pre',
            }}
          >
            <CodeLine active={sc1.activeLine === 0 && sc1.phase === 'idle'}>
              <span>
                <span style={{ color: C.v }}>n</span>
                <span style={{ color: C.op }}> = </span>
                <span style={{ color: C.num }}>1</span>
              </span>
              <span
                key={`n-chip-${sc1.n}`}
                className="cm-zoom-ring"
                style={{
                  padding: '1px 8px',
                  borderRadius: '999px',
                  background: '#d97706',
                  color: '#ffffff',
                  fontSize: '0.72rem',
                }}
              >
                n={sc1.n}
              </span>
            </CodeLine>
            <CodeLine active={sc1.activeLine === 1 && sc1.phase !== 'idle'}>
              <span>
                <span style={{ color: C.kw }}>while </span>
                <span style={{ color: C.v }}>n</span>
                <span style={{ color: C.op }}> &lt;= </span>
                <span style={{ color: C.num }}>3</span>
                <span style={{ color: C.v }}>:</span>
              </span>
            </CodeLine>
            <CodeLine active={sc1.activeLine === 2} dim={sc1.phase === 'exit'}>
              <span>
                <span>    </span>
                <span style={{ color: C.fn }}>print(</span>
                <span style={{ color: C.v }}>n</span>
                <span style={{ color: C.fn }}>)</span>
              </span>
            </CodeLine>
            <CodeLine active={sc1.activeLine === 3} dim={sc1.phase === 'exit'}>
              <span>
                <span>    </span>
                <span style={{ color: C.v }}>n</span>
                <span style={{ color: C.op }}> += </span>
                <span style={{ color: C.num }}>1</span>
              </span>
            </CodeLine>
          </div>

          <span
            style={{
              textAlign: 'center',
              color: sc1.phase !== 'idle' ? '#ffffff' : 'rgba(255,255,255,0.45)',
              fontSize: '1.85rem',
              fontWeight: 900,
              transition: 'color 0.2s ease',
            }}
          >
            →
          </span>

          {/* Right: live condition check + terminal */}
          <div style={{ width: '198px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <ConditionBox n={condN} result={condResult} />
            <TerminalBox
              lines={outLines}
              lineColor="#34d399"
              footer={
                sc1Done ? (
                  <span
                    className="cm-zoom-ring"
                    style={{
                      padding: '1px 8px',
                      borderRadius: '999px',
                      background: '#ef4444',
                      color: '#ffffff',
                      fontSize: '0.68rem',
                      fontWeight: 900,
                    }}
                  >
                    {isEn ? 'STOP' : '반복 종료'}
                  </span>
                ) : null
              }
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
            fontSize: '1.3rem',
            letterSpacing: '-0.02em',
            textShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
          }}
        >
          {isEn ? 'while repeats as long as the condition is True!' : '조건이 True인 동안 계속 반복해요!'}
        </div>
      </div>
    );
  }

  // ===========================================================================
  // Scene 2: Forget n += 1 -> condition stays True -> infinite loop!
  // ===========================================================================
  if (sceneIndex === 2) {
    const isRunning = sc2Count > 0;
    const isTired = sc2Count >= SC2_TIRED_AT;
    const visibleLines = Array.from({ length: Math.min(5, sc2Count) }, () => '1');
    const counterLabel = sc2Count >= 14 ? '∞' : String(sc2Count);

    return (
      <div
        key={`while-sc2-${sceneCycleKey}`}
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
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '268px 30px 198px',
            gap: '12px',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left: same loop but the step line is missing */}
          <div
            style={{
              width: '268px',
              height: '164px',
              boxSizing: 'border-box',
              background: '#ffffff',
              borderRadius: '18px',
              border: '3.5px solid #ffffff',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '0 10px',
              gap: '3px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.02rem',
              fontWeight: 900,
              whiteSpace: 'pre',
            }}
          >
            <CodeLine active={false}>
              <span>
                <span style={{ color: C.v }}>n</span>
                <span style={{ color: C.op }}> = </span>
                <span style={{ color: C.num }}>1</span>
              </span>
              <span
                style={{
                  padding: '1px 8px',
                  borderRadius: '999px',
                  background: '#d97706',
                  color: '#ffffff',
                  fontSize: '0.72rem',
                }}
              >
                n=1
              </span>
            </CodeLine>
            <CodeLine active={isRunning && sc2Count % 2 === 1}>
              <span>
                <span style={{ color: C.kw }}>while </span>
                <span style={{ color: C.v }}>n</span>
                <span style={{ color: C.op }}> &lt;= </span>
                <span style={{ color: C.num }}>3</span>
                <span style={{ color: C.v }}>:</span>
              </span>
            </CodeLine>
            <CodeLine active={isRunning && sc2Count % 2 === 0}>
              <span>
                <span>    </span>
                <span style={{ color: C.fn }}>print(</span>
                <span style={{ color: C.v }}>n</span>
                <span style={{ color: C.fn }}>)</span>
              </span>
            </CodeLine>
            {/* Missing step line */}
            <div
              style={{
                margin: '1px 8px 0 40px',
                height: '26px',
                borderRadius: '8px',
                border: '2.5px dashed #ef4444',
                background: '#fef2f2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                color: '#ef4444',
                fontSize: '0.86rem',
              }}
            >
              <span style={{ textDecoration: 'line-through', opacity: 0.7 }}>n += 1</span>
              <span>?</span>
            </div>
          </div>

          <span
            style={{
              textAlign: 'center',
              color: isRunning ? '#ffffff' : 'rgba(255,255,255,0.45)',
              fontSize: '1.85rem',
              fontWeight: 900,
            }}
          >
            ↻
          </span>

          {/* Right: always True + flooding terminal */}
          <div style={{ width: '198px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <ConditionBox n={isRunning ? 1 : null} result={isRunning ? true : null} pulse={isRunning && sc2Count % 2 === 1} />
            <TerminalBox
              lines={visibleLines}
              lineColor="#fbbf24"
              shake={isTired}
              footer={
                isRunning ? (
                  <span
                    style={{
                      padding: '1px 8px',
                      borderRadius: '999px',
                      background: isTired ? '#ef4444' : '#334155',
                      color: '#ffffff',
                      fontSize: '0.7rem',
                      fontWeight: 900,
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    ↻ {counterLabel}
                  </span>
                ) : null
              }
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
            fontSize: '1.3rem',
            letterSpacing: '-0.02em',
            textShadow: '0 2px 8px rgba(15, 23, 42, 0.22)',
          }}
        >
          {isEn ? 'If it stays True, it loops forever!' : '조건이 계속 True면 무한 반복돼요!'}
        </div>
      </div>
    );
  }

  // ===========================================================================
  // Scene 3: Summary -> while condition: True = repeat / False = stop
  // ===========================================================================
  return (
    <div
      key={`while-sc3-${sceneCycleKey}`}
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
      <div
        className="cm-card-rise"
        style={{
          width: '100%',
          boxSizing: 'border-box',
          background: '#ffffff',
          borderRadius: '22px',
          padding: '18px 22px 20px',
          boxShadow: '0 14px 30px rgba(15, 23, 42, 0.18)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '14px',
        }}
      >
        {/* while [condition] : */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontFamily: 'var(--font-mono)',
            fontWeight: 900,
            fontSize: '1.7rem',
          }}
        >
          <span style={{ color: C.kw }}>while</span>
          <span
            style={{
              padding: '4px 14px',
              borderRadius: '12px',
              background: '#FEF3C7',
              border: '2.5px solid #F59E0B',
              color: '#92400e',
              fontSize: '1.15rem',
              fontFamily: 'var(--font-sans)',
            }}
          >
            {isEn ? 'condition' : '조건'}
          </span>
          <span style={{ color: C.v }}>:</span>
        </div>

        {/* True / False branches */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', width: '100%' }}>
          {[
            {
              show: sc3Step >= 0,
              tag: 'True',
              tagBg: '#22c55e',
              border: '#22c55e',
              bg: '#f0fdf4',
              icon: '↻',
              label: isEn ? 'Repeat' : '계속 반복',
              color: '#15803d',
            },
            {
              show: sc3Step >= 1,
              tag: 'False',
              tagBg: '#ef4444',
              border: '#ef4444',
              bg: '#fef2f2',
              icon: '■',
              label: isEn ? 'Stop' : '반복 종료',
              color: '#b91c1c',
            },
          ].map((b) => (
            <div
              key={b.tag}
              className={b.show ? 'cm-zoom-ring' : undefined}
              style={{
                height: '62px',
                borderRadius: '16px',
                border: b.show ? `3px solid ${b.border}` : '2.5px dashed #cbd5e1',
                background: b.show ? b.bg : '#f8fafc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                opacity: b.show ? 1 : 0.5,
              }}
            >
              <span
                style={{
                  padding: '3px 10px',
                  borderRadius: '999px',
                  background: b.show ? b.tagBg : '#e2e8f0',
                  color: b.show ? '#ffffff' : '#64748b',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 900,
                  fontSize: '0.86rem',
                }}
              >
                {b.tag}
              </span>
              <span style={{ color: b.show ? b.color : '#94a3b8', fontWeight: 900, fontSize: '1.12rem' }}>
                {b.icon} {b.label}
              </span>
            </div>
          ))}
        </div>

        {/* Step tip: n += 1 changes the condition */}
        <div
          className={sc3Step >= 2 ? 'cm-zoom-ring' : undefined}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            borderRadius: '999px',
            background: sc3Step >= 2 ? '#e0f2fe' : '#f8fafc',
            border: sc3Step >= 2 ? '2px solid #2F74D0' : '2px dashed #cbd5e1',
            opacity: sc3Step >= 2 ? 1 : 0.45,
            fontWeight: 900,
            fontSize: '0.92rem',
            color: '#1e3a8a',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)' }}>
            <span style={{ color: C.v }}>n</span>
            <span style={{ color: C.op }}> += </span>
            <span style={{ color: C.num }}>1</span>
          </span>
          <span>→ {isEn ? 'eventually False' : '언젠가 False'}</span>
        </div>
      </div>

      <div
        className="cm-card-rise"
        style={{
          color: '#ffffff',
          fontWeight: 900,
          fontSize: '1.28rem',
          letterSpacing: '-0.02em',
          textShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
          animationDelay: '0.35s',
        }}
      >
        {isEn ? 'while = repeat until the condition is False!' : 'while = 조건이 False가 될 때까지 반복!'}
      </div>
    </div>
  );
}
