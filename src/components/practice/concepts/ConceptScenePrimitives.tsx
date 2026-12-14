'use client';

import React, { useEffect, useRef } from 'react';
import type { MotionSfxPlayer } from './motionSfx';
import type { ConceptSceneState } from './registry';

export interface ConceptSceneProps {
  sceneIndex: number;
  sceneLocalMs: number;
  sceneCycleKey: number;
  isEn: boolean;
  sfx: MotionSfxPlayer;
  onSceneMetaChange: (meta: ConceptSceneState) => void;
}

const TILE_PALETTE = ['#F4C427', '#5BB7DF', '#8BC34A', '#EF765E', '#8B5CF6', '#F59E0B', '#EC4899', '#14B8A6'];
const TILE_OFFSETS = [0, -12, 8, -8, 10, -6, 6, -10];
const TILE_ROTATIONS: [string, string, string][] = [
  ['-20deg', '6deg', '-4deg'],
  ['18deg', '-6deg', '4deg'],
  ['-16deg', '5deg', '-3deg'],
  ['16deg', '-5deg', '3deg'],
];

const PY_KEYWORDS = new Set([
  'and', 'or', 'not', 'for', 'in', 'range', 'if', 'else', 'elif', 'def', 'return',
  'global', 'class', 'self', 'super', 'try', 'except', 'finally', 'as', 'lambda',
  'True', 'False', 'None', 'print', 'len', 'int', 'str', 'list', 'dict', 'set',
  'tuple', 'map', 'zip', 'sorted', 'input', 'pass', 'break', 'continue',
]);

/**
 * Lightweight Python syntax colorizer for animated code cards.
 */
export function renderPyCode(code: string, dark = false): React.ReactNode {
  const tokenRe = /("[^"]*"|'[^']*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[=+\-*/<>!&|%:,\[\](){}])/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = tokenRe.exec(code)) !== null) {
    if (match.index > lastIndex) {
      parts.push(code.slice(lastIndex, match.index));
    }
    const tok = match[0];
    let color = dark ? '#e2e8f0' : '#1e293b';
    if (tok.startsWith('"') || tok.startsWith("'")) {
      color = dark ? '#fbbf24' : '#d97706';
    } else if (/^\d/.test(tok)) {
      color = dark ? '#34d399' : '#059669';
    } else if (PY_KEYWORDS.has(tok)) {
      color = dark ? '#60a5fa' : '#2563eb';
    } else if (/^[=+\-*/<>!&|%]+$/.test(tok)) {
      color = dark ? '#f472b6' : '#db2777';
    }
    parts.push(
      <span key={k++} style={{ color, fontWeight: PY_KEYWORDS.has(tok) ? 800 : undefined }}>
        {tok}
      </span>
    );
    lastIndex = tokenRe.lastIndex;
  }
  if (lastIndex < code.length) {
    parts.push(code.slice(lastIndex));
  }
  return parts;
}

/**
 * Shared Scene 0 kinetic tile burst matching the existing 11 Python Basic concept scenes.
 */
export function KineticTitleStage({
  tiles,
  subtitle,
  cycleKey,
}: {
  tiles: string[];
  subtitle?: string;
  cycleKey: number;
}) {
  const compact = tiles.length >= 7;
  const tileSize = compact ? 58 : 70;
  const fontSize = compact ? '1.85rem' : '2.25rem';

  return (
    <div
      key={`title-${cycleKey}`}
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '20px',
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

      <div style={{ display: 'flex', alignItems: 'center', gap: compact ? '7px' : '10px', zIndex: 2 }}>
        {tiles.map((ch, idx) => {
          const [r0, r1, r2] = TILE_ROTATIONS[idx % TILE_ROTATIONS.length];
          return (
            <div
              key={idx}
              className="cm-tile-drop"
              style={
                {
                  width: `${tileSize}px`,
                  height: `${tileSize}px`,
                  borderRadius: '16px',
                  background: TILE_PALETTE[idx % TILE_PALETTE.length],
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: ch.length > 1 ? '1.35rem' : fontSize,
                  fontFamily: 'var(--font-mono)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 12px 24px rgba(15, 23, 42, 0.16)',
                  marginTop: `${TILE_OFFSETS[idx % TILE_OFFSETS.length]}px`,
                  animationDelay: `${0.04 + idx * 0.065}s`,
                  '--r0': r0,
                  '--r1': r1,
                  '--r2': r2,
                } as React.CSSProperties
              }
            >
              {ch}
            </div>
          );
        })}
      </div>

      {subtitle && (
        <div
          className="cm-bubble-pop"
          style={{
            zIndex: 2,
            padding: '6px 16px',
            borderRadius: '999px',
            background: '#0f172a',
            color: '#fef08a',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.92rem',
            fontWeight: 800,
            boxShadow: '0 6px 16px rgba(15, 23, 42, 0.16)',
            animationDelay: '0.32s',
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
}

/**
 * Standard centered stage container for Scenes 1-3 (leaves top room for mascot speech bubble).
 */
export function SceneStage({
  stageKey,
  gap = 16,
  children,
}: {
  stageKey: string;
  gap?: number;
  children: React.ReactNode;
}) {
  return (
    <div
      key={stageKey}
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '84px 28px 22px 28px',
        gap: `${gap}px`,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Code card supporting progressive typing and line highlighting.
 */
export function CodeCard({
  lines,
  dark = false,
  highlightLine = -1,
  errorLine = -1,
  typedChars,
  minWidth = 300,
  fontSize = '1.05rem',
  label,
}: {
  lines: string[];
  dark?: boolean;
  highlightLine?: number;
  errorLine?: number;
  typedChars?: number;
  minWidth?: number;
  fontSize?: string;
  label?: string;
}) {
  let remaining = typedChars ?? Infinity;

  return (
    <div
      className="cm-card-rise"
      style={{
        minWidth: `${minWidth}px`,
        maxWidth: '620px',
        borderRadius: '16px',
        background: dark ? '#0f172a' : '#ffffff',
        border: dark ? '2px solid rgba(255,255,255,0.18)' : '2.5px solid rgba(15,23,42,0.12)',
        boxShadow: '0 10px 26px rgba(15, 23, 42, 0.18)',
        padding: label ? '10px 18px 14px' : '12px 18px',
        fontFamily: 'var(--font-mono)',
        fontSize,
        fontWeight: 700,
        lineHeight: 1.55,
      }}
    >
      {label && (
        <div
          style={{
            fontSize: '0.72rem',
            fontWeight: 900,
            letterSpacing: '0.04em',
            color: dark ? '#94a3b8' : '#64748b',
            marginBottom: '6px',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </div>
      )}
      {lines.map((line, i) => {
        const sliceLen = Math.max(0, Math.min(line.length, remaining));
        const visibleText = typedChars === undefined ? line : line.slice(0, sliceLen);
        remaining = Math.max(0, remaining - line.length);
        const isHi = highlightLine === i;
        const isErr = errorLine === i;
        return (
          <div
            key={i}
            className={isErr ? 'cm-confused-shake' : undefined}
            style={{
              padding: '2px 8px',
              margin: '0 -8px',
              borderRadius: '8px',
              whiteSpace: 'pre',
              background: isErr
                ? 'rgba(239, 68, 68, 0.2)'
                : isHi
                  ? dark
                    ? 'rgba(244, 196, 39, 0.22)'
                    : 'rgba(244, 196, 39, 0.34)'
                  : 'transparent',
              borderLeft: isErr
                ? '3px solid #ef4444'
                : isHi
                  ? '3px solid #f59e0b'
                  : '3px solid transparent',
              minHeight: '1.5em',
            }}
          >
            {renderPyCode(visibleText, dark)}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Compact dark terminal output box.
 */
export function TerminalBox({
  lines,
  title = 'OUTPUT',
  minWidth = 220,
}: {
  lines: string[];
  title?: string;
  minWidth?: number;
}) {
  return (
    <div
      className="cm-bubble-pop"
      style={{
        minWidth: `${minWidth}px`,
        borderRadius: '14px',
        background: '#0f172a',
        border: '2px solid rgba(255,255,255,0.2)',
        boxShadow: '0 8px 22px rgba(15, 23, 42, 0.26)',
        padding: '10px 16px',
        fontFamily: 'var(--font-mono)',
      }}
    >
      <div
        style={{
          fontSize: '0.68rem',
          fontWeight: 900,
          color: '#38bdf8',
          letterSpacing: '0.08em',
          marginBottom: '4px',
        }}
      >
        &gt; {title}
      </div>
      {lines.map((ln, idx) => (
        <div
          key={idx}
          className="cm-bubble-pop"
          style={{
            color: '#4ade80',
            fontSize: '1.05rem',
            fontWeight: 800,
            whiteSpace: 'pre',
            lineHeight: 1.45,
          }}
        >
          {ln}
        </div>
      ))}
    </div>
  );
}

/**
 * Memory box / variable / key-value slot widget.
 */
export function MemoryBox({
  label,
  value,
  accent = '#2563eb',
  active = false,
  dim = false,
  shake = false,
  badge,
}: {
  label: string;
  value: string;
  accent?: string;
  active?: boolean;
  dim?: boolean;
  shake?: boolean;
  badge?: string;
}) {
  return (
    <div
      className={shake ? 'cm-confused-shake' : active ? 'cm-zoom-ring' : undefined}
      style={{
        position: 'relative',
        minWidth: '108px',
        borderRadius: '14px',
        background: '#ffffff',
        border: active ? `3px solid #F4C427` : `2.5px solid ${accent}`,
        boxShadow: active
          ? '0 0 0 5px rgba(244, 196, 39, 0.4), 0 8px 18px rgba(15, 23, 42, 0.18)'
          : '0 6px 14px rgba(15, 23, 42, 0.14)',
        overflow: 'hidden',
        opacity: dim ? 0.42 : 1,
        transition: 'opacity 0.22s ease, transform 0.22s ease',
      }}
    >
      <div
        style={{
          background: accent,
          color: '#ffffff',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.78rem',
          fontWeight: 900,
          padding: '4px 10px',
          textAlign: 'center',
        }}
      >
        {label}
      </div>
      <div
        style={{
          padding: '10px 14px',
          fontFamily: 'var(--font-mono)',
          fontSize: '1.12rem',
          fontWeight: 900,
          color: '#0f172a',
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}
      >
        {value}
      </div>
      {badge && (
        <span
          style={{
            position: 'absolute',
            top: '-8px',
            right: '-8px',
            padding: '2px 7px',
            borderRadius: '999px',
            background: '#F4C427',
            color: '#0f172a',
            fontSize: '0.7rem',
            fontWeight: 900,
            boxShadow: '0 2px 6px rgba(15,23,42,0.2)',
          }}
        >
          {badge}
        </span>
      )}
    </div>
  );
}

/**
 * Pill badge for status, operators, and boolean outcomes.
 */
export function StatusPill({
  text,
  bg = '#0f172a',
  color = '#ffffff',
  pulse = false,
}: {
  text: string;
  bg?: string;
  color?: string;
  pulse?: boolean;
}) {
  return (
    <span
      className={pulse ? 'cm-zoom-ring' : 'cm-bubble-pop'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6px 15px',
        borderRadius: '999px',
        background: bg,
        color,
        fontFamily: 'var(--font-mono)',
        fontSize: '0.96rem',
        fontWeight: 900,
        boxShadow: '0 6px 14px rgba(15, 23, 42, 0.16)',
        border: '2px solid rgba(255,255,255,0.45)',
      }}
    >
      {text}
    </span>
  );
}

/**
 * Fires scene entry meta + SFX once per (sceneIndex, sceneCycleKey, isEn) tuple.
 */
export function useSceneEntry(
  sceneIndex: number,
  sceneCycleKey: number,
  isEn: boolean,
  sfx: MotionSfxPlayer,
  onSceneMetaChange: (meta: ConceptSceneState) => void,
  tileCount: number,
  metas: [ConceptSceneState, ConceptSceneState, ConceptSceneState]
) {
  const firedRef = useRef<string>('');
  const metasRef = useRef(metas);
  metasRef.current = metas;

  useEffect(() => {
    const key = `${sceneIndex}:${sceneCycleKey}:${isEn}`;
    if (firedRef.current === key) return;
    firedRef.current = key;

    if (sceneIndex === 0) {
      onSceneMetaChange({ bgColor: '#FFF7E0' });
      for (let i = 0; i < tileCount; i++) {
        sfx.pop(440 + i * 55, 0.04 + i * 0.065);
      }
    } else if (sceneIndex === 1) {
      onSceneMetaChange(metasRef.current[0]);
      sfx.whoosh();
    } else if (sceneIndex === 2) {
      onSceneMetaChange(metasRef.current[1]);
      sfx.whoosh();
    } else {
      onSceneMetaChange(metasRef.current[2]);
      sfx.whoosh();
    }
  }, [sceneIndex, sceneCycleKey, isEn, tileCount, sfx, onSceneMetaChange]);
}

/**
 * Fires SFX callbacks cleanly as an integer phase advances within a scene.
 */
export function usePhaseSfx(
  active: boolean,
  phase: number,
  sceneCycleKey: number,
  onAdvance: (nextPhase: number) => void
) {
  const prevRef = useRef<number>(-1);
  const keyRef = useRef<string>('');
  const cbRef = useRef(onAdvance);
  cbRef.current = onAdvance;

  useEffect(() => {
    const k = `${active}:${sceneCycleKey}`;
    if (keyRef.current !== k) {
      keyRef.current = k;
      prevRef.current = -1;
    }
    if (!active) return;
    if (phase > prevRef.current) {
      prevRef.current = phase;
      cbRef.current(phase);
    }
  }, [active, phase, sceneCycleKey]);
}
