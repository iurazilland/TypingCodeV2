'use client';

import React, { useEffect, useRef } from 'react';
import type { MotionSfxPlayer } from './motionSfx';
import type { ConceptSceneState } from './registry';

interface PrintConceptSceneProps {
  /** 0..3 active scene index */
  sceneIndex: number;
  /** Monotonic key that increments whenever a scene re-enters (for replay animation restart) */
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
  { ch: 'P', bg: '#F4C427', r0: '-24deg', r1: '6deg', r2: '-5deg', offsetY: 0, delay: 0.04 },
  { ch: 'R', bg: '#5BB7DF', r0: '20deg', r1: '-6deg', r2: '4deg', offsetY: -18, delay: 0.12 },
  { ch: 'I', bg: '#EF765E', r0: '-18deg', r1: '5deg', r2: '-3deg', offsetY: 8, delay: 0.20 },
  { ch: 'N', bg: '#8BC34A', r0: '22deg', r1: '-5deg', r2: '5deg', offsetY: -12, delay: 0.28 },
  { ch: 'T', bg: '#8B5CF6', r0: '-20deg', r1: '5deg', r2: '-4deg', offsetY: 4, delay: 0.36 },
];

export function PrintConceptScene({
  sceneIndex,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: PrintConceptSceneProps) {
  const lastFiredKeyRef = useRef<string>('');

  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}`;
    if (lastFiredKeyRef.current === key) return;
    lastFiredKeyRef.current = key;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      TITLE_TILES.forEach((tile, i) => sfx.pop(440 + i * 65, tile.delay));
    } else if (sceneIndex === 1) {
      onSceneMetaChange({
        bgColor: '#2F74D0',
        transition: 'diag',
        mascot: { mood: 'tired', badge: '?', badgeBg: '#F59352' },
      });
      sfx.whoosh();
      const t = window.setTimeout(() => sfx.boing(), 420);
      return () => window.clearTimeout(t);
    } else if (sceneIndex === 2) {
      onSceneMetaChange({
        bgColor: '#88C136',
        mascot: { mood: 'happy', badge: '✓', badgeBg: '#2F74D0' },
      });
      sfx.pop(560, 0.06);
      const t = window.setTimeout(() => sfx.ding([523, 659]), 380);
      return () => window.clearTimeout(t);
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

  // Scene 0: Kinetic Title "P R I N T" (0 lines of prose)
  if (sceneIndex === 0) {
    return (
      <div
        key={`sc0-${sceneCycleKey}`}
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
                  width: '68px',
                  height: '68px',
                  borderRadius: '18px',
                  background: tile.bg,
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '2.25rem',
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

  // Scene 1: Just writing "Hello" -> Empty Screen (1 short line)
  if (sceneIndex === 1) {
    return (
      <div
        key={`sc1-${sceneCycleKey}`}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '0 132px 0 36px',
          gap: '20px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', width: '100%' }}>
          {/* Raw string floating alone */}
          <div
            className="cm-card-rise"
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              padding: '20px 26px',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.22)',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.75rem',
              fontWeight: 900,
              color: '#1e293b',
              flexShrink: 0,
            }}
          >
            &quot;Hello&quot;
          </div>

          <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '2rem', fontWeight: 900 }}>
            →
          </span>

          {/* Empty monitor screen shaking */}
          <div
            className="cm-confused-shake"
            style={{
              flex: 1,
              minWidth: '170px',
              background: '#0f172a',
              borderRadius: '18px',
              border: '4px solid #ffffff',
              padding: '14px 18px',
              boxShadow: '0 14px 30px rgba(15, 23, 42, 0.28)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div style={{ display: 'flex', gap: '5px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#f87171' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#fbbf24' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#34d399' }} />
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '1.35rem',
                fontWeight: 800,
                color: '#64748b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '4px 0',
              }}
            >
              <span>$ _</span>
              <span
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '999px',
                  background: '#F59352',
                  color: '#ffffff',
                  fontSize: '1rem',
                  fontWeight: 900,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                ?
              </span>
            </div>
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            color: '#ffffff',
            fontWeight: 900,
            fontSize: '1.35rem',
            letterSpacing: '-0.02em',
            textShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
            animationDelay: '0.12s',
          }}
        >
          {isEn ? 'Alone, nothing shows up' : '그냥 쓰면 화면엔 안 보여요'}
        </div>
      </div>
    );
  }

  // Scene 2: Wrap with print( ) -> Hello ✓ on Screen (0 lines of prose)
  if (sceneIndex === 2) {
    return (
      <div
        key={`sc2-${sceneCycleKey}`}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          padding: '0 132px 0 34px',
          gap: '16px',
        }}
      >
        {/* Spotlight print("Hello") */}
        <div
          className="cm-zoom-ring"
          style={{
            background: '#ffffff',
            borderRadius: '22px',
            border: '4px dashed #2F74D0',
            padding: '18px 22px',
            boxShadow: '0 14px 30px rgba(15, 23, 42, 0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.55rem',
            fontWeight: 900,
            flexShrink: 0,
          }}
        >
          <span
            style={{
              background: '#2F74D0',
              color: '#ffffff',
              padding: '3px 10px',
              borderRadius: '10px',
            }}
          >
            print(
          </span>
          <span style={{ color: '#7c3aed', padding: '0 2px' }}>&quot;Hello&quot;</span>
          <span
            style={{
              background: '#2F74D0',
              color: '#ffffff',
              padding: '3px 8px',
              borderRadius: '10px',
            }}
          >
            )
          </span>
        </div>

        <span style={{ color: '#ffffff', fontSize: '2rem', fontWeight: 900 }}>→</span>

        {/* Terminal outputting Hello ✓ */}
        <div
          className="cm-zoom-ring"
          style={{
            flex: 1,
            minWidth: '170px',
            background: '#0f172a',
            borderRadius: '18px',
            border: '4px solid #ffffff',
            padding: '14px 18px',
            boxShadow: '0 14px 30px rgba(15, 23, 42, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            animationDelay: '0.18s',
          }}
        >
          <div style={{ display: 'flex', gap: '5px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#f87171' }} />
            <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#fbbf24' }} />
            <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#34d399' }} />
          </div>
          <div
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
            <span>Hello</span>
            <span
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '999px',
                background: '#88C136',
                color: '#ffffff',
                fontSize: '1.05rem',
                fontWeight: 900,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ✓
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Scene 3: Text & Numbers both work + 1-line punchline
  return (
    <div
      key={`sc3-${sceneCycleKey}`}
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
            padding: '16px 18px',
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
              padding: '2px 10px',
              borderRadius: '999px',
              background: '#8B5CF6',
              color: '#ffffff',
              fontSize: '0.72rem',
              fontWeight: 900,
            }}
          >
            {isEn ? 'Text' : '글자'}
          </span>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.15rem', fontWeight: 900, color: '#475569' }}>
            print(&quot;Hi&quot;)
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
              fontSize: '1.25rem',
              fontWeight: 900,
            }}
          >
            Hi
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            background: '#ffffff',
            borderRadius: '18px',
            padding: '16px 18px',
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
              padding: '2px 10px',
              borderRadius: '999px',
              background: '#2F74D0',
              color: '#ffffff',
              fontSize: '0.72rem',
              fontWeight: 900,
            }}
          >
            {isEn ? 'Number' : '숫자'}
          </span>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.15rem', fontWeight: 900, color: '#475569' }}>
            print(100)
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
              fontSize: '1.25rem',
              fontWeight: 900,
            }}
          >
            100
          </div>
        </div>
      </div>

      <div
        className="cm-card-rise"
        style={{
          color: '#ffffff',
          fontWeight: 900,
          fontSize: '1.38rem',
          letterSpacing: '-0.02em',
          textShadow: '0 2px 8px rgba(15, 23, 42, 0.2)',
          animationDelay: '0.62s',
        }}
      >
        {isEn ? 'print( ) = Show on screen!' : 'print( ) = 화면에 보여주기!'}
      </div>
    </div>
  );
}
