'use client';

import React, { useMemo } from 'react';
import type { ConceptSceneState } from './registry';
import {
  type ConceptSceneProps,
  KineticTitleStage,
  SceneStage,
  StatusPill,
  useSceneEntry,
  usePhaseSfx,
} from './ConceptScenePrimitives';

/* ─────────────────────────────────────────────────────────────────────────────
 * Lightweight CSS / Tailwind code card & compact viewport helpers
 * ─────────────────────────────────────────────────────────────────────────── */

function renderCssLine(line: string, dark = true): React.ReactNode {
  const tokenRe = /(@[a-z-]+|\.[a-zA-Z0-9_-]+|:[a-z-]+|--[a-zA-Z0-9-]+|#[0-9a-fA-F]{3,6}|\b\d+(?:\.\d+)?(?:px|rem|em|vw|%|s|ms|deg|fr)?\b|"[^"]*")/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = tokenRe.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span key={k++} style={{ color: dark ? '#e2e8f0' : '#0f172a' }}>
          {line.slice(lastIndex, match.index)}
        </span>
      );
    }
    const tok = match[0];
    let color = dark ? '#e2e8f0' : '#0f172a';
    let fontWeight: number | undefined;
    if (tok.startsWith('@') || tok.startsWith(':')) {
      color = dark ? '#c084fc' : '#7c3aed';
      fontWeight = 800;
    } else if (tok.startsWith('--')) {
      color = dark ? '#38bdf8' : '#0284c7';
      fontWeight = 800;
    } else if (tok.startsWith('#')) {
      color = dark ? '#fbbf24' : '#d97706';
      fontWeight = 800;
    } else if (tok.startsWith('"')) {
      color = dark ? '#fbbf24' : '#d97706';
      fontWeight = 700;
    } else if (tok.startsWith('.')) {
      color = dark ? '#60a5fa' : '#2563eb';
      fontWeight = 800;
    } else if (/^\d/.test(tok)) {
      color = dark ? '#34d399' : '#059669';
      fontWeight = 800;
    }
    parts.push(
      <span key={k++} style={{ color, fontWeight }}>
        {tok}
      </span>
    );
    lastIndex = tokenRe.lastIndex;
  }
  if (lastIndex < line.length) {
    parts.push(
      <span key={k++} style={{ color: dark ? '#e2e8f0' : '#0f172a' }}>
        {line.slice(lastIndex)}
      </span>
    );
  }
  return parts;
}

function StyleCodeBox({
  lines,
  dark = true,
  minWidth = 260,
  fontSize = '0.9rem',
  label,
  highlightLine = -1,
}: {
  lines: string[];
  dark?: boolean;
  minWidth?: number;
  fontSize?: string;
  label?: string;
  highlightLine?: number;
}) {
  return (
    <div
      className="cm-card-rise"
      style={{
        minWidth: `${minWidth}px`,
        maxWidth: '640px',
        borderRadius: '14px',
        background: dark ? '#0f172a' : '#ffffff',
        border: dark ? '2px solid rgba(255,255,255,0.18)' : '2.5px solid rgba(15,23,42,0.12)',
        boxShadow: '0 8px 20px rgba(15, 23, 42, 0.16)',
        padding: label ? '8px 14px 10px' : '10px 14px',
        fontFamily: 'var(--font-mono)',
        fontSize,
        fontWeight: 700,
        lineHeight: 1.48,
      }}
    >
      {label && (
        <div
          style={{
            fontSize: '0.66rem',
            fontWeight: 900,
            letterSpacing: '0.06em',
            color: dark ? '#94a3b8' : '#64748b',
            marginBottom: '4px',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </div>
      )}
      {lines.map((line, i) => {
        const isHi = highlightLine === i;
        return (
          <div
            key={i}
            style={{
              whiteSpace: 'pre',
              padding: '1px 6px',
              margin: '0 -6px',
              borderRadius: '6px',
              background: isHi ? 'rgba(56, 189, 248, 0.22)' : 'transparent',
              borderLeft: isHi ? '3px solid #38bdf8' : '3px solid transparent',
            }}
          >
            {renderCssLine(line, dark)}
          </div>
        );
      })}
    </div>
  );
}

function MiniViewport({
  title,
  badge,
  width,
  children,
}: {
  title: string;
  badge?: string;
  width: number;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        width: `${width}px`,
        borderRadius: '14px',
        background: '#ffffff',
        border: '2.5px solid rgba(15,23,42,0.16)',
        boxShadow: '0 10px 24px rgba(15, 23, 42, 0.14)',
        overflow: 'hidden',
        transition: 'width 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '5px 10px',
          background: '#f1f5f9',
          borderBottom: '1.5px solid #e2e8f0',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444' }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b' }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
          <span
            style={{
              marginLeft: '4px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              fontWeight: 800,
              color: '#64748b',
            }}
          >
            {title}
          </span>
        </div>
        {badge && (
          <span
            style={{
              padding: '2px 7px',
              borderRadius: '999px',
              background: '#0f172a',
              color: '#38bdf8',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.66rem',
              fontWeight: 900,
            }}
          >
            {badge}
          </span>
        )}
      </div>
      <div style={{ padding: '10px 12px' }}>{children}</div>
    </div>
  );
}

/* =============================================================================
 * WEB-TAILWIND (5 SCENES)
 * ============================================================================= */

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. TwSpacingConceptScene (Lv.1: p-* / m-* / space-y-*)
 * ─────────────────────────────────────────────────────────────────────────── */

export function TwSpacingConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'p-* / m-*',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'p-4 adds space INSIDE the box; m-4 adds space OUTSIDE!'
            : 'p-4는 안쪽 여백, m-4는 바깥쪽 여백을 만들어요!',
        },
      },
      {
        bgColor: '#F3E8FF',
        transition: 'iris',
        irisColor: '#9333ea',
        mascot: {
          mood: 'happy',
          badge: 'space-y-*',
          badgeBg: '#7e22ce',
          speech: isEn
            ? 'space-y-3 adds clean gaps ONLY between stacked children!'
            : 'space-y-3은 쌓인 자식들 사이에만 균일한 간격을 줘요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'SPACING',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Inside p-*, outside m-*, between children space-y-*!'
            : '안쪽 p-*, 바깥쪽 m-*, 자식 사이 space-y-* 3종 세트!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2200 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['S', 'P', 'A', 'C', 'E']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const hasP = s1Phase >= 1;
    const hasM = s1Phase >= 2;
    const cls = [hasP ? 'p-4' : '', hasM ? 'm-4' : ''].filter(Boolean).join(' ') || '(none)';

    return (
      <SceneStage stageKey={`tw-space-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <StatusPill text={`class="${cls}"`} bg="#0f172a" color="#38bdf8" />
          {hasP && <StatusPill text="p-4 = 16px" bg="#16a34a" color="#ffffff" />}
          {hasM && <StatusPill text="m-4 = 16px" bg="#d97706" color="#ffffff" />}
        </div>

        {/* Outer margin visualization */}
        <div
          style={{
            padding: hasM ? '22px' : '4px',
            borderRadius: '18px',
            background: hasM ? 'rgba(245, 158, 11, 0.28)' : 'transparent',
            border: hasM ? '2px dashed #d97706' : '2px dashed transparent',
            transition: 'all 0.4s ease',
            position: 'relative',
          }}
        >
          {hasM && (
            <span
              style={{
                position: 'absolute',
                top: '2px',
                left: '12px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                fontWeight: 900,
                color: '#b45309',
              }}
            >
              MARGIN (m-4)
            </span>
          )}

          {/* Border + Padding visualization */}
          <div
            style={{
              padding: hasP ? '22px' : '4px',
              borderRadius: '14px',
              background: hasP ? 'rgba(34, 197, 94, 0.28)' : '#e2e8f0',
              border: '3px solid #0f172a',
              boxShadow: '0 8px 18px rgba(15,23,42,0.14)',
              transition: 'all 0.4s ease',
              position: 'relative',
            }}
          >
            {hasP && (
              <span
                style={{
                  position: 'absolute',
                  top: '2px',
                  left: '10px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  fontWeight: 900,
                  color: '#15803d',
                }}
              >
                PADDING (p-4)
              </span>
            )}

            <div
              style={{
                width: '180px',
                height: '52px',
                borderRadius: '10px',
                background: '#ffffff',
                border: '2px solid #0284c7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '1.05rem',
                color: '#0f172a',
              }}
            >
              Card Content
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const hasSpaceY = s2Phase >= 1;
    const hasPad = s2Phase >= 2;
    const cls = hasPad ? 'p-4 space-y-3' : hasSpaceY ? 'space-y-3' : 'block';

    return (
      <SceneStage stageKey={`tw-space-s2-${sceneCycleKey}`} gap={14}>
        <StatusPill text={`<div class="${cls}">`} bg="#0f172a" color="#c084fc" />

        <div
          style={{
            width: '340px',
            padding: hasPad ? '16px' : '8px',
            borderRadius: '16px',
            background: hasPad ? 'rgba(34, 197, 94, 0.2)' : '#ffffff',
            border: hasPad ? '2.5px solid #16a34a' : '2.5px solid #94a3b8',
            boxShadow: '0 10px 22px rgba(15,23,42,0.12)',
            transition: 'all 0.35s ease',
          }}
        >
          {['Card 1', 'Card 2', 'Card 3'].map((item, idx) => (
            <React.Fragment key={item}>
              {idx > 0 && (
                <div
                  style={{
                    height: hasSpaceY ? '18px' : '2px',
                    background: hasSpaceY ? 'rgba(147, 51, 234, 0.24)' : 'transparent',
                    borderRadius: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    fontWeight: 900,
                    color: '#7e22ce',
                    overflow: 'hidden',
                    transition: 'height 0.35s ease',
                  }}
                >
                  {hasSpaceY ? 'space-y-3 (12px)' : ''}
                </div>
              )}
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: '#ffffff',
                  border: '2px solid #cbd5e1',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 800,
                  fontSize: '0.92rem',
                  color: '#0f172a',
                  textAlign: 'center',
                }}
              >
                {item}
              </div>
            </React.Fragment>
          ))}
        </div>
      </SceneStage>
    );
  }

  const cards = [
    {
      cls: 'p-4',
      title: isEn ? 'Inner Padding' : '안쪽 여백',
      sub: 'padding: 16px',
      accent: '#16a34a',
      bg: '#f0fdf4',
    },
    {
      cls: 'm-4',
      title: isEn ? 'Outer Margin' : '바깥쪽 여백',
      sub: 'margin: 16px',
      accent: '#d97706',
      bg: '#fffbeb',
    },
    {
      cls: 'space-y-3',
      title: isEn ? 'Child Gap' : '자식 사이 간격',
      sub: 'margin-top: 12px',
      accent: '#7e22ce',
      bg: '#faf5ff',
    },
  ];

  return (
    <SceneStage stageKey={`tw-space-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '640px' }}>
        {cards.map((c, idx) => (
          <div
            key={c.cls}
            className="cm-card-rise"
            style={{
              flex: 1,
              borderRadius: '16px',
              background: '#ffffff',
              border: `2.5px solid ${c.accent}`,
              boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
              overflow: 'hidden',
              opacity: s3Phase >= (idx === 0 ? 0 : 1) ? 1 : 0.35,
              transition: 'opacity 0.3s ease',
            }}
          >
            <div
              style={{
                background: c.accent,
                color: '#ffffff',
                padding: '7px 10px',
                fontFamily: 'var(--font-mono)',
                fontSize: '1.05rem',
                fontWeight: 900,
                textAlign: 'center',
              }}
            >
              {c.cls}
            </div>
            <div style={{ padding: '12px 10px', background: c.bg, textAlign: 'center' }}>
              <div style={{ fontWeight: 900, fontSize: '0.92rem', color: '#0f172a' }}>{c.title}</div>
              <div
                style={{
                  marginTop: '6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: c.accent,
                }}
              >
                {c.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
      <StatusPill text="1 unit = 4px  |  p-4 -> 16px  |  space-y-3 -> 12px" bg="#0f172a" color="#4ade80" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. TwFlexConceptScene (Lv.6: flex / items-* / justify-* / gap-*)
 * ─────────────────────────────────────────────────────────────────────────── */

export function TwFlexConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'flex',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'flex puts items in a row; items-center aligns them vertically!'
            : 'flex로 가로로 나열하고, items-center로 세로 중앙을 맞춰요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: 'justify + gap',
          badgeBg: '#d97706',
          speech: isEn
            ? 'justify-between spreads ends apart; gap-4 spaces siblings!'
            : 'justify-between으로 양끝 배치, gap-4로 항목 사이 간격을 줘요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'FLEX 4',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Master these 4 classes for almost any navbar or card row!'
            : 'flex · items · justify · gap 4가지면 네비바 정렬 끝!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 4, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2200 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(520);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['F', 'L', 'E', 'X']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const isFlex = s1Phase >= 1;
    const isCenter = s1Phase >= 2;
    const cls = isCenter ? 'flex items-center' : isFlex ? 'flex' : '(block)';

    return (
      <SceneStage stageKey={`tw-flex-s1-${sceneCycleKey}`} gap={14}>
        <StatusPill text={`<nav class="${cls}">`} bg="#0f172a" color="#38bdf8" />

        <MiniViewport title="navbar.html" width={460}>
          <div
            style={{
              position: 'relative',
              display: isFlex ? 'flex' : 'block',
              alignItems: isCenter ? 'center' : 'flex-start',
              gap: isFlex ? '12px' : '0px',
              minHeight: '110px',
              padding: '10px',
              borderRadius: '10px',
              background: '#f8fafc',
              border: '2px dashed #cbd5e1',
              transition: 'all 0.35s ease',
            }}
          >
            {isCenter && (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: '50%',
                  borderTop: '2px dashed #0284c7',
                  pointerEvents: 'none',
                }}
              />
            )}
            <div
              style={{
                padding: '12px 16px',
                borderRadius: '10px',
                background: '#0284c7',
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '1.05rem',
                marginBottom: isFlex ? 0 : '6px',
                zIndex: 1,
              }}
            >
              Logo
            </div>
            <div
              style={{
                padding: '5px 12px',
                borderRadius: '8px',
                background: '#e2e8f0',
                color: '#0f172a',
                fontFamily: 'var(--font-mono)',
                fontWeight: 800,
                fontSize: '0.84rem',
                marginBottom: isFlex ? 0 : '6px',
                zIndex: 1,
              }}
            >
              Docs
            </div>
            <div
              style={{
                padding: '8px 14px',
                borderRadius: '999px',
                background: '#0f172a',
                color: '#fef08a',
                fontFamily: 'var(--font-mono)',
                fontWeight: 800,
                fontSize: '0.85rem',
                zIndex: 1,
              }}
            >
              Login
            </div>
          </div>
        </MiniViewport>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const isBetween = s2Phase >= 1;
    const hasGap = s2Phase >= 2;
    const cls = hasGap
      ? 'flex items-center justify-between gap-4'
      : isBetween
        ? 'flex items-center justify-between'
        : 'flex items-center';

    return (
      <SceneStage stageKey={`tw-flex-s2-${sceneCycleKey}`} gap={14}>
        <StatusPill text={`class="${cls}"`} bg="#0f172a" color="#fbbf24" />

        <MiniViewport title="header.html" width={520}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: isBetween ? 'space-between' : 'flex-start',
              gap: hasGap ? '16px' : '4px',
              padding: '12px 14px',
              borderRadius: '12px',
              background: '#0f172a',
              transition: 'all 0.35s ease',
            }}
          >
            <div
              style={{
                padding: '7px 14px',
                borderRadius: '9px',
                background: '#38bdf8',
                color: '#0f172a',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '0.95rem',
              }}
            >
              Brand
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: hasGap ? '16px' : '4px',
                padding: '4px 8px',
                borderRadius: '8px',
                background: hasGap ? 'rgba(56, 189, 248, 0.16)' : 'transparent',
                border: hasGap ? '1.5px dashed #38bdf8' : '1.5px dashed transparent',
                transition: 'all 0.35s ease',
              }}
            >
              {['Home', 'Docs', 'Blog'].map((link) => (
                <span
                  key={link}
                  style={{
                    color: '#e2e8f0',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.84rem',
                    fontWeight: 800,
                  }}
                >
                  {link}
                </span>
              ))}
            </div>
            <div
              style={{
                padding: '7px 14px',
                borderRadius: '999px',
                background: '#f59e0b',
                color: '#0f172a',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '0.85rem',
              }}
            >
              Sign In
            </div>
          </div>
          <div
            style={{
              marginTop: '8px',
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 800,
              color: '#64748b',
            }}
          >
            <span>{isBetween ? '<-- justify-between -->' : 'left aligned'}</span>
            <span style={{ color: hasGap ? '#0284c7' : '#94a3b8' }}>
              {hasGap ? 'gap-4 = 16px' : 'gap: 0'}
            </span>
          </div>
        </MiniViewport>
      </SceneStage>
    );
  }

  const items = [
    { cls: 'flex', role: isEn ? 'Row container' : '가로 배치 시작', accent: '#0284c7' },
    { cls: 'items-center', role: isEn ? 'Vertical center' : '세로 중앙 정렬', accent: '#7c3aed' },
    { cls: 'justify-between', role: isEn ? 'Spread ends' : '양끝 균등 배치', accent: '#d97706' },
    { cls: 'gap-4', role: isEn ? '16px item gap' : '항목 사이 16px', accent: '#16a34a' },
  ];

  return (
    <SceneStage stageKey={`tw-flex-s3-${sceneCycleKey}`} gap={14}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          width: '100%',
          maxWidth: '580px',
        }}
      >
        {items.map((it) => (
          <div
            key={it.cls}
            className="cm-card-rise"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              borderRadius: '14px',
              background: '#ffffff',
              border: `2.5px solid ${it.accent}`,
              boxShadow: '0 6px 14px rgba(15,23,42,0.1)',
            }}
          >
            <span
              style={{
                padding: '4px 10px',
                borderRadius: '8px',
                background: it.accent,
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '0.88rem',
              }}
            >
              {it.cls}
            </span>
            <span style={{ fontWeight: 900, fontSize: '0.88rem', color: '#0f172a' }}>{it.role}</span>
          </div>
        ))}
      </div>
      <StatusPill text="flex items-center justify-between gap-4" bg="#0f172a" color="#4ade80" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. TwContainerConceptScene (Lv.8: w-full / max-w-* / mx-auto)
 * ─────────────────────────────────────────────────────────────────────────── */

export function TwContainerConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'max-w-md',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'w-full fills narrow screens, and max-w-md caps growth on wide screens!'
            : '좁은 화면에선 w-full로 꽉 차고, 넓어지면 max-w-md에서 멈춰요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: 'mx-auto',
          badgeBg: '#d97706',
          speech: isEn
            ? 'mx-auto splits remaining space evenly on left and right!'
            : 'mx-auto가 남은 좌우 여백을 똑같이 나눠 중앙 정렬해요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'CONTAINER',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Memorize the centered container trio: w-full max-w-md mx-auto!'
            : '중앙 컨테이너 공식 3종 세트: w-full max-w-md mx-auto!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2200 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(520);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['W', 'I', 'D', 'T', 'H']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const vpWidth = s1Phase === 0 ? 270 : 520;
    const isCentered = s1Phase >= 2;
    const vpLabel = s1Phase === 0 ? '360px (Mobile)' : '1024px (Desktop)';

    return (
      <SceneStage stageKey={`tw-cont-s1-${sceneCycleKey}`} gap={14}>
        <StatusPill
          text={isCentered ? 'w-full max-w-md mx-auto' : 'w-full max-w-md'}
          bg="#0f172a"
          color="#38bdf8"
        />

        <MiniViewport title="page.html" badge={vpLabel} width={vpWidth}>
          <div
            style={{
              width: '100%',
              background: '#f8fafc',
              borderRadius: '10px',
              padding: '12px 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: isCentered ? 'center' : 'flex-start',
              position: 'relative',
              minHeight: '92px',
            }}
          >
            {isCentered && (
              <div
                style={{
                  flex: 1,
                  textAlign: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  color: '#0284c7',
                }}
              >
                &lt;- auto -&gt;
              </div>
            )}
            <div
              style={{
                width: '100%',
                maxWidth: '250px',
                padding: '14px 12px',
                borderRadius: '12px',
                background: '#0284c7',
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '0.9rem',
                textAlign: 'center',
                boxShadow: '0 6px 14px rgba(2,132,199,0.28)',
              }}
            >
              <div>Container</div>
              <div style={{ fontSize: '0.72rem', opacity: 0.9, marginTop: '3px' }}>
                {s1Phase === 0 ? '100% (w-full)' : 'STOP at max-w-md (448px)'}
              </div>
            </div>
            {isCentered && (
              <div
                style={{
                  flex: 1,
                  textAlign: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 900,
                  color: '#0284c7',
                }}
              >
                &lt;- auto -&gt;
              </div>
            )}
          </div>
        </MiniViewport>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const showGood = s2Phase >= 1;
    return (
      <SceneStage stageKey={`tw-cont-s2-${sceneCycleKey}`} gap={12}>
        {/* Without max-w */}
        <div
          style={{
            width: '520px',
            borderRadius: '14px',
            background: '#ffffff',
            border: '2px solid #cbd5e1',
            padding: '10px 14px',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: 900,
              color: '#64748b',
              marginBottom: '6px',
            }}
          >
            w-full only
          </div>
          <div
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '8px',
              background: '#e2e8f0',
              color: '#475569',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              fontWeight: 800,
              textAlign: 'center',
            }}
          >
            Stretched too wide across big monitor...
          </div>
        </div>

        {/* With max-w + mx-auto */}
        {showGood && (
          <div
            className="cm-card-rise"
            style={{
              width: '520px',
              borderRadius: '14px',
              background: '#ffffff',
              border: '2.5px solid #16a34a',
              padding: '10px 14px',
              boxShadow: '0 8px 18px rgba(22,163,74,0.16)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 900,
                color: '#16a34a',
                marginBottom: '6px',
              }}
            >
              w-full max-w-md mx-auto
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div
                style={{
                  flex: 1,
                  height: '28px',
                  borderRadius: '6px',
                  background: 'rgba(245,158,11,0.2)',
                  border: '1.5px dashed #d97706',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  fontWeight: 900,
                  color: '#b45309',
                }}
              >
                ml-auto
              </div>
              <div
                style={{
                  width: '260px',
                  padding: '8px',
                  margin: '0 6px',
                  borderRadius: '8px',
                  background: '#16a34a',
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  fontWeight: 900,
                  textAlign: 'center',
                }}
              >
                Centered &amp; Readable!
              </div>
              <div
                style={{
                  flex: 1,
                  height: '28px',
                  borderRadius: '6px',
                  background: 'rgba(245,158,11,0.2)',
                  border: '1.5px dashed #d97706',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  fontWeight: 900,
                  color: '#b45309',
                }}
              >
                mr-auto
              </div>
            </div>
          </div>
        )}
      </SceneStage>
    );
  }

  const trio = [
    { cls: 'w-full', title: isEn ? 'Fill 100%' : '기본 100% 너비', sub: 'width: 100%', accent: '#0284c7' },
    { cls: 'max-w-md', title: isEn ? 'Max Cap' : '최대 폭 제한', sub: 'max-width: 28rem', accent: '#7c3aed' },
    { cls: 'mx-auto', title: isEn ? 'Center X' : '좌우 중앙 정렬', sub: 'margin-inline: auto', accent: '#16a34a' },
  ];

  return (
    <SceneStage stageKey={`tw-cont-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '620px' }}>
        {trio.map((t) => (
          <div
            key={t.cls}
            className="cm-card-rise"
            style={{
              flex: 1,
              borderRadius: '16px',
              background: '#ffffff',
              border: `2.5px solid ${t.accent}`,
              boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                background: t.accent,
                color: '#ffffff',
                padding: '7px 10px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '1rem',
                textAlign: 'center',
              }}
            >
              {t.cls}
            </div>
            <div style={{ padding: '12px 10px', textAlign: 'center' }}>
              <div style={{ fontWeight: 900, fontSize: '0.9rem', color: '#0f172a' }}>{t.title}</div>
              <div style={{ marginTop: '5px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 800, color: '#64748b' }}>
                {t.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
      <StatusPill text='class="w-full max-w-md mx-auto"' bg="#0f172a" color="#4ade80" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 4. TwBreakpointConceptScene (Lv.11: sm: / md: / lg: responsive prefixes)
 * ─────────────────────────────────────────────────────────────────────────── */

export function TwBreakpointConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'sm / md / lg',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'As screen width grows, md: and lg: prefixes override the grid!'
            : '화면 폭이 넓어지면 md:, lg: 접두사가 열 개수를 바꿔요!',
        },
      },
      {
        bgColor: '#F3E8FF',
        transition: 'iris',
        irisColor: '#9333ea',
        mascot: {
          mood: 'happy',
          badge: 'MOBILE FIRST',
          badgeBg: '#7e22ce',
          speech: isEn
            ? 'Unprefixed classes apply to mobile first, then larger screens layer on!'
            : '접두사 없는 클래스가 모바일 기본, 큰 화면 규칙이 위에 쌓여요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'BREAKPOINTS',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Base -> md: (768px) -> lg: (1024px) mobile-first order!'
            : '기본(모바일) -> md:(768px) -> lg:(1024px) 순서로 기억해요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2200 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    if (p === 2) sfx.ding([523, 659, 784]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['B', 'R', 'E', 'A', 'K']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const cols = s1Phase === 0 ? 1 : s1Phase === 1 ? 2 : 3;
    const vpW = s1Phase === 0 ? 250 : s1Phase === 1 ? 390 : 520;
    const widthLabel = s1Phase === 0 ? '375px (base)' : s1Phase === 1 ? '768px (md:)' : '1024px (lg:)';

    return (
      <SceneStage stageKey={`tw-bp-s1-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', gap: '8px' }}>
          {[
            { txt: 'grid-cols-1', active: s1Phase === 0, bg: '#0284c7' },
            { txt: 'md:grid-cols-2', active: s1Phase === 1, bg: '#7c3aed' },
            { txt: 'lg:grid-cols-3', active: s1Phase === 2, bg: '#16a34a' },
          ].map((b) => (
            <span
              key={b.txt}
              style={{
                padding: '5px 12px',
                borderRadius: '999px',
                background: b.active ? b.bg : '#e2e8f0',
                color: b.active ? '#ffffff' : '#64748b',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.84rem',
                fontWeight: 900,
                transform: b.active ? 'scale(1.06)' : 'scale(1)',
                transition: 'all 0.25s ease',
              }}
            >
              {b.txt}
            </span>
          ))}
        </div>

        <MiniViewport title="cards.html" badge={widthLabel} width={vpW}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              gap: '8px',
            }}
          >
            {['Card 1', 'Card 2', 'Card 3'].map((c, idx) => (
              <div
                key={c}
                style={{
                  padding: '12px 8px',
                  borderRadius: '10px',
                  background: ['#e0f2fe', '#ede9fe', '#dcfce7'][idx],
                  border: `2px solid ${['#0284c7', '#7c3aed', '#16a34a'][idx]}`,
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 900,
                  fontSize: '0.86rem',
                  color: '#0f172a',
                  textAlign: 'center',
                }}
              >
                {c}
              </div>
            ))}
          </div>
        </MiniViewport>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const layers = [
      { label: 'base (0px+)', cls: 'grid-cols-1', left: '0%', width: '100%', color: '#0284c7', show: true },
      { label: 'md: (768px+)', cls: 'md:grid-cols-2', left: '40%', width: '60%', color: '#7c3aed', show: s2Phase >= 1 },
      { label: 'lg: (1024px+)', cls: 'lg:grid-cols-3', left: '66%', width: '34%', color: '#16a34a', show: s2Phase >= 2 },
    ];

    return (
      <SceneStage stageKey={`tw-bp-s2-${sceneCycleKey}`} gap={14}>
        <div
          style={{
            width: '560px',
            padding: '16px 18px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid rgba(15,23,42,0.14)',
            boxShadow: '0 10px 22px rgba(15,23,42,0.12)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 900,
              color: '#64748b',
            }}
          >
            <span>0px</span>
            <span>640px (sm)</span>
            <span>768px (md)</span>
            <span>1024px (lg)</span>
          </div>

          {layers.map((ly) => (
            <div key={ly.label} style={{ position: 'relative', height: '34px', background: '#f1f5f9', borderRadius: '8px' }}>
              {ly.show && (
                <div
                  className="cm-card-rise"
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: ly.left,
                    width: ly.width,
                    borderRadius: '8px',
                    background: ly.color,
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 10px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    fontWeight: 900,
                  }}
                >
                  <span>{ly.cls}</span>
                </div>
              )}
            </div>
          ))}
        </div>
        <StatusPill
          text={isEn ? 'Mobile First: wider prefixes override narrower ones' : '모바일 우선: 넓어질수록 접두사 규칙이 덮어씀'}
          bg="#0f172a"
          color="#fef08a"
        />
      </SceneStage>
    );
  }

  const tiers = [
    { prefix: 'base', px: '0px+', device: isEn ? 'Mobile' : '모바일', ex: 'grid-cols-1', accent: '#0284c7' },
    { prefix: 'md:', px: '768px+', device: isEn ? 'Tablet' : '태블릿', ex: 'md:grid-cols-2', accent: '#7c3aed' },
    { prefix: 'lg:', px: '1024px+', device: isEn ? 'Desktop' : '데스크톱', ex: 'lg:grid-cols-3', accent: '#16a34a' },
  ];

  return (
    <SceneStage stageKey={`tw-bp-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '630px' }}>
        {tiers.map((t) => (
          <div
            key={t.prefix}
            className="cm-card-rise"
            style={{
              flex: 1,
              borderRadius: '16px',
              background: '#ffffff',
              border: `2.5px solid ${t.accent}`,
              boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                background: t.accent,
                color: '#ffffff',
                padding: '7px 10px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '1.05rem',
                textAlign: 'center',
              }}
            >
              {t.prefix}
            </div>
            <div style={{ padding: '10px', textAlign: 'center' }}>
              <div style={{ fontWeight: 900, fontSize: '0.9rem', color: '#0f172a' }}>{t.device}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 800, color: '#64748b', marginTop: '2px' }}>
                {t.px}
              </div>
              <div
                style={{
                  marginTop: '7px',
                  padding: '3px 8px',
                  borderRadius: '6px',
                  background: '#f1f5f9',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                  color: t.accent,
                }}
              >
                {t.ex}
              </div>
            </div>
          </div>
        ))}
      </div>
      <StatusPill text="sm: 640px  |  md: 768px  |  lg: 1024px" bg="#0f172a" color="#4ade80" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 5. TwStateConceptScene (Lv.12: hover: / focus: / active:)
 * ─────────────────────────────────────────────────────────────────────────── */

export function TwStateConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'hover / focus',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'hover: triggers on mouse-over; focus: highlights keyboard Tab!'
            : '마우스를 올리면 hover:, Tab으로 초점이 가면 focus:가 켜져요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: 'active:',
          badgeBg: '#d97706',
          speech: isEn
            ? 'active: reacts the instant you press down on the button!'
            : '버튼을 꾹 누르는 순간 active:scale-95가 반응해요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'STATES',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Combine hover:, focus:, and active: for tactile UI buttons!'
            : 'hover: · focus: · active: 3가지 상태로 살아있는 버튼을 만들어요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2200 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.boing();
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['S', 'T', 'A', 'T', 'E']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const isHover = s1Phase === 1;
    const isFocus = s1Phase === 2;

    return (
      <SceneStage stageKey={`tw-state-s1-${sceneCycleKey}`} gap={16}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <StatusPill text="bg-sky-500" bg="#0284c7" color="#ffffff" />
          <StatusPill
            text="hover:bg-sky-700"
            bg={isHover ? '#0369a1' : '#e2e8f0'}
            color={isHover ? '#ffffff' : '#64748b'}
          />
          <StatusPill
            text="focus:ring-4"
            bg={isFocus ? '#7c3aed' : '#e2e8f0'}
            color={isFocus ? '#ffffff' : '#64748b'}
          />
        </div>

        <div style={{ position: 'relative', padding: '24px 44px' }}>
          <div
            style={{
              padding: '14px 36px',
              borderRadius: '14px',
              background: isHover ? '#0369a1' : '#0ea5e9',
              color: '#ffffff',
              fontFamily: 'var(--font-mono)',
              fontWeight: 900,
              fontSize: '1.15rem',
              boxShadow: isFocus
                ? '0 0 0 6px rgba(124, 58, 237, 0.45), 0 10px 20px rgba(15,23,42,0.16)'
                : isHover
                  ? '0 12px 24px rgba(3, 105, 161, 0.35)'
                  : '0 6px 14px rgba(15,23,42,0.16)',
              transform: isHover ? 'translateY(-3px)' : 'translateY(0)',
              transition: 'all 0.25s ease',
            }}
          >
            Submit
          </div>

          {isHover && (
            <div
              className="cm-bubble-pop"
              style={{
                position: 'absolute',
                right: '14px',
                bottom: '4px',
                padding: '3px 9px',
                borderRadius: '999px',
                background: '#0f172a',
                color: '#fef08a',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                fontWeight: 900,
              }}
            >
              MOUSE OVER
            </div>
          )}
          {isFocus && (
            <div
              className="cm-bubble-pop"
              style={{
                position: 'absolute',
                left: '14px',
                top: '0px',
                padding: '3px 10px',
                borderRadius: '8px',
                background: '#7c3aed',
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                fontWeight: 900,
              }}
            >
              [Tab] FOCUS
            </div>
          )}
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const isPressed = s2Phase === 1;
    const isDone = s2Phase >= 2;

    return (
      <SceneStage stageKey={`tw-state-s2-${sceneCycleKey}`} gap={16}>
        <StatusPill
          text={isPressed ? 'active:scale-95 (CLICK!)' : 'active:scale-95'}
          bg={isPressed ? '#d97706' : '#0f172a'}
          color="#ffffff"
          pulse={isPressed}
        />

        <div
          style={{
            padding: '15px 40px',
            borderRadius: '14px',
            background: isPressed ? '#0369a1' : '#0ea5e9',
            color: '#ffffff',
            fontFamily: 'var(--font-mono)',
            fontWeight: 900,
            fontSize: '1.18rem',
            transform: isPressed ? 'scale(0.88)' : 'scale(1)',
            boxShadow: isPressed
              ? '0 2px 6px rgba(15,23,42,0.22)'
              : '0 10px 22px rgba(14,165,233,0.34)',
            transition: 'transform 0.16s ease, box-shadow 0.16s ease',
          }}
        >
          Click Me
        </div>

        {isDone && (
          <StyleCodeBox
            lines={['class="bg-sky-500 hover:bg-sky-700 focus:ring-2 active:scale-95"']}
            fontSize="0.82rem"
          />
        )}
      </SceneStage>
    );
  }

  const states = [
    {
      prefix: 'hover:',
      trigger: isEn ? 'Mouse Over' : '마우스 올림',
      ex: 'hover:bg-sky-700',
      accent: '#0284c7',
    },
    {
      prefix: 'focus:',
      trigger: isEn ? 'Tab / Input' : '키보드 초점',
      ex: 'focus:ring-2',
      accent: '#7c3aed',
    },
    {
      prefix: 'active:',
      trigger: isEn ? 'Click Press' : '클릭 누름',
      ex: 'active:scale-95',
      accent: '#d97706',
    },
  ];

  return (
    <SceneStage stageKey={`tw-state-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '630px' }}>
        {states.map((st) => (
          <div
            key={st.prefix}
            className="cm-card-rise"
            style={{
              flex: 1,
              borderRadius: '16px',
              background: '#ffffff',
              border: `2.5px solid ${st.accent}`,
              boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                background: st.accent,
                color: '#ffffff',
                padding: '7px 10px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '1.05rem',
                textAlign: 'center',
              }}
            >
              {st.prefix}
            </div>
            <div style={{ padding: '12px 10px', textAlign: 'center' }}>
              <div style={{ fontWeight: 900, fontSize: '0.9rem', color: '#0f172a' }}>{st.trigger}</div>
              <div
                style={{
                  marginTop: '7px',
                  padding: '3px 7px',
                  borderRadius: '6px',
                  background: '#f1f5f9',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  fontWeight: 900,
                  color: st.accent,
                }}
              >
                {st.ex}
              </div>
            </div>
          </div>
        ))}
      </div>
      <StatusPill text="state:utility  ->  hover: / focus: / active:" bg="#0f172a" color="#4ade80" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* =============================================================================
 * WEB-RESPONSIVE (6 SCENES)
 * ============================================================================= */

/* ─────────────────────────────────────────────────────────────────────────────
 * 6. RespClampConceptScene (Lv.2: clamp(min, val, max))
 * ─────────────────────────────────────────────────────────────────────────── */

export function RespClampConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'clamp()',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'clamp() scales smoothly between a minimum floor and maximum ceiling!'
            : 'clamp()는 최소~최대 경계 안에서만 글자 크기를 부드럽게 키워요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: '16px ~ 32px',
          badgeBg: '#d97706',
          speech: isEn
            ? 'One line of CSS handles mobile, tablet, and desktop sizes!'
            : '미디어 쿼리 없이 한 줄로 모든 화면 크기에 맞출 수 있어요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'CLAMP 3',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Remember the 3 arguments: clamp(MIN, PREFERRED, MAX)!'
            : '순서 기억: clamp(최소값, 기본값, 최대값) 3가지 인자!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2200 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['C', 'L', 'A', 'M', 'P']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    // Smooth progress 0 -> 1 across 3.8s
    const t = Math.max(0, Math.min(1, (sceneLocalMs - 300) / 3400));
    const vw = Math.round(300 + t * 900); // 300px -> 1200px
    const rawPx = vw * 0.04;
    const clampedPx = Math.max(16, Math.min(32, Math.round(rawPx)));
    const dotX = 36 + t * 288; // 36 -> 324
    // y: 16px -> y=104, 32px -> y=32
    const dotY = 104 - ((clampedPx - 16) / 16) * 72;
    const zone = clampedPx <= 16 ? 'MIN LOCK' : clampedPx >= 32 ? 'MAX LOCK' : 'FLUID (4vw)';

    return (
      <SceneStage stageKey={`resp-clamp-s1-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <StatusPill text="font-size: clamp(16px, 4vw, 32px)" bg="#0f172a" color="#38bdf8" />
          <StatusPill text={zone} bg={zone === 'FLUID (4vw)' ? '#16a34a' : '#d97706'} color="#ffffff" />
        </div>

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          {/* Clamp curve SVG */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: '14px',
              border: '2.5px solid rgba(15,23,42,0.14)',
              padding: '10px 14px',
              boxShadow: '0 8px 18px rgba(15,23,42,0.1)',
            }}
          >
            <svg width="360" height="132" viewBox="0 0 360 132">
              {/* Guides */}
              <line x1="36" y1="32" x2="334" y2="32" stroke="#fca5a5" strokeDasharray="4 4" strokeWidth="1.5" />
              <line x1="36" y1="104" x2="334" y2="104" stroke="#93c5fd" strokeDasharray="4 4" strokeWidth="1.5" />
              <text x="6" y="36" fontSize="10" fontWeight="800" fill="#dc2626">32px</text>
              <text x="6" y="108" fontSize="10" fontWeight="800" fill="#0284c7">16px</text>
              {/* Clamped polyline: 300..400 flat at 16px, 400..800 slope, 800..1200 flat at 32px */}
              <polyline
                points="36,104 68,104 196,32 324,32"
                fill="none"
                stroke="#0284c7"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Active dot */}
              <circle cx={dotX} cy={dotY} r="7" fill="#f59e0b" stroke="#0f172a" strokeWidth="2.5" />
              <text x="36" y="126" fontSize="10" fontWeight="800" fill="#64748b">300px</text>
              <text x="172" y="126" fontSize="10" fontWeight="800" fill="#64748b">800px</text>
              <text x="296" y="126" fontSize="10" fontWeight="800" fill="#64748b">1200px</text>
            </svg>
          </div>

          {/* Live text size preview */}
          <div
            style={{
              width: '170px',
              height: '154px',
              borderRadius: '14px',
              background: '#0f172a',
              color: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: '0 8px 18px rgba(15,23,42,0.18)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#94a3b8', fontWeight: 800 }}>
              vw: {vw}px
            </div>
            <div style={{ fontSize: `${clampedPx}px`, fontWeight: 900, color: '#38bdf8', lineHeight: 1.1 }}>
              Title
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: '#4ade80', fontWeight: 900 }}>
              {clampedPx}px
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const samples = [
      { screen: '320px', result: '16px', tag: 'MIN', size: '16px', color: '#0284c7', show: true },
      { screen: '600px', result: '24px', tag: '4vw', size: '24px', color: '#16a34a', show: s2Phase >= 1 },
      { screen: '1100px', result: '32px', tag: 'MAX', size: '32px', color: '#d97706', show: s2Phase >= 2 },
    ];

    return (
      <SceneStage stageKey={`resp-clamp-s2-${sceneCycleKey}`} gap={14}>
        <StyleCodeBox lines={['h1 { font-size: clamp(16px, 4vw, 32px); }']} fontSize="0.92rem" />
        <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '610px' }}>
          {samples.map((s) => (
            <div
              key={s.screen}
              className="cm-card-rise"
              style={{
                flex: 1,
                borderRadius: '14px',
                background: '#ffffff',
                border: `2.5px solid ${s.color}`,
                padding: '12px 10px',
                textAlign: 'center',
                opacity: s.show ? 1 : 0.25,
                transition: 'opacity 0.3s ease',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 900, color: '#64748b' }}>
                Viewport {s.screen}
              </div>
              <div
                style={{
                  height: '46px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: s.size,
                  fontWeight: 900,
                  color: '#0f172a',
                }}
              >
                Hello
              </div>
              <span
                style={{
                  display: 'inline-block',
                  padding: '2px 9px',
                  borderRadius: '999px',
                  background: s.color,
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  fontWeight: 900,
                }}
              >
                {s.tag} = {s.result}
              </span>
            </div>
          ))}
        </div>
      </SceneStage>
    );
  }

  const args = [
    { val: '16px', role: isEn ? 'Minimum' : '최솟값 (하한)', accent: '#0284c7' },
    { val: '4vw', role: isEn ? 'Preferred' : '유동 기본값', accent: '#16a34a' },
    { val: '32px', role: isEn ? 'Maximum' : '최댓값 (상한)', accent: '#d97706' },
  ];

  return (
    <SceneStage stageKey={`resp-clamp-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '600px' }}>
        {args.map((a) => (
          <div
            key={a.val}
            className="cm-card-rise"
            style={{
              flex: 1,
              borderRadius: '16px',
              background: '#ffffff',
              border: `2.5px solid ${a.accent}`,
              overflow: 'hidden',
              boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            }}
          >
            <div
              style={{
                background: a.accent,
                color: '#ffffff',
                padding: '7px 10px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '1.1rem',
                textAlign: 'center',
              }}
            >
              {a.val}
            </div>
            <div style={{ padding: '12px 10px', textAlign: 'center', fontWeight: 900, fontSize: '0.9rem', color: '#0f172a' }}>
              {a.role}
            </div>
          </div>
        ))}
      </div>
      <StatusPill text="clamp(min, preferred, max)" bg="#0f172a" color="#4ade80" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 7. RespMediaConceptScene (Lv.3: @media (min-width))
 * ─────────────────────────────────────────────────────────────────────────── */

export function RespMediaConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: '@media',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Once width passes 768px, @media (min-width: 768px) switches on!'
            : '화면 폭이 768px을 넘으면 @media 규칙이 켜져 2열로 바뀌어요!',
        },
      },
      {
        bgColor: '#F3E8FF',
        transition: 'iris',
        irisColor: '#9333ea',
        mascot: {
          mood: 'happy',
          badge: 'MOBILE FIRST',
          badgeBg: '#7e22ce',
          speech: isEn
            ? 'Mobile base styles run first; @media only overrides what changes!'
            : '모바일 기본 스타일 위에 @media가 바뀌는 속성만 덮어써요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'MIN-WIDTH',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Base 1-column first, then @media (min-width: 768px) for 2 columns!'
            : '기본 1열 작성 후, @media (min-width: 768px)로 확장해요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2200 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['M', 'E', 'D', 'I', 'A']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const isWide = s1Phase >= 1;
    const widthPx = s1Phase === 0 ? 480 : s1Phase === 1 ? 768 : 920;
    const pct = Math.min(96, Math.round((widthPx / 1000) * 100));

    return (
      <SceneStage stageKey={`resp-media-s1-${sceneCycleKey}`} gap={12}>
        {/* Width ruler */}
        <div
          style={{
            width: '500px',
            background: '#ffffff',
            borderRadius: '12px',
            padding: '10px 14px',
            border: '2px solid rgba(15,23,42,0.14)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: 900,
              marginBottom: '6px',
            }}
          >
            <span style={{ color: '#0f172a' }}>width: {widthPx}px</span>
            <span style={{ color: isWide ? '#16a34a' : '#64748b' }}>
              @media (min-width: 768px) {isWide ? 'ON' : 'OFF'}
            </span>
          </div>
          <div style={{ position: 'relative', height: '14px', background: '#e2e8f0', borderRadius: '999px' }}>
            <div
              style={{
                width: `${pct}%`,
                height: '100%',
                borderRadius: '999px',
                background: isWide ? '#16a34a' : '#0284c7',
                transition: 'width 0.45s ease, background 0.3s ease',
              }}
            />
            {/* 768px gate marker */}
            <div
              style={{
                position: 'absolute',
                left: '76.8%',
                top: '-4px',
                bottom: '-4px',
                width: '3px',
                background: '#dc2626',
                borderRadius: '2px',
              }}
            />
          </div>
        </div>

        <MiniViewport title="layout.css" badge={isWide ? '2 Columns' : '1 Column'} width={isWide ? 460 : 270}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isWide ? '1fr 1fr' : '1fr',
              gap: '8px',
            }}
          >
            {['Box A', 'Box B'].map((b, idx) => (
              <div
                key={b}
                style={{
                  padding: '16px 10px',
                  borderRadius: '10px',
                  background: idx === 0 ? '#e0f2fe' : '#dcfce7',
                  border: `2px solid ${idx === 0 ? '#0284c7' : '#16a34a'}`,
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 900,
                  fontSize: '0.92rem',
                  color: '#0f172a',
                  textAlign: 'center',
                }}
              >
                {b}
              </div>
            ))}
          </div>
        </MiniViewport>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const showMedia = s2Phase >= 1;
    return (
      <SceneStage stageKey={`resp-media-s2-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', gap: '14px', alignItems: 'stretch' }}>
          <StyleCodeBox
            label="1. BASE (MOBILE)"
            lines={['.grid {', '  display: grid;', '  grid-template-columns: 1fr;', '}']}
            minWidth={265}
            fontSize="0.82rem"
          />
          {showMedia && (
            <StyleCodeBox
              label="2. >= 768px OVERRIDE"
              lines={[
                '@media (min-width: 768px) {',
                '  .grid {',
                '    grid-template-columns: 1fr 1fr;',
                '  }',
                '}',
              ]}
              minWidth={285}
              fontSize="0.82rem"
              highlightLine={2}
            />
          )}
        </div>
        {s2Phase >= 2 && (
          <StatusPill
            text="display: grid (kept) + 1fr 1fr (overridden)"
            bg="#7e22ce"
            color="#ffffff"
          />
        )}
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`resp-media-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '14px', width: '100%', maxWidth: '620px' }}>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #0284c7',
            overflow: 'hidden',
          }}
        >
          <div style={{ background: '#0284c7', color: '#ffffff', padding: '7px 12px', fontWeight: 900, fontSize: '0.9rem' }}>
            1. {isEn ? 'Base CSS (Mobile)' : '기본 CSS (모바일)'}
          </div>
          <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 800, color: '#0f172a' }}>
            .grid {'{'} grid-template-columns: 1fr; {'}'}
          </div>
        </div>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #16a34a',
            overflow: 'hidden',
          }}
        >
          <div style={{ background: '#16a34a', color: '#ffffff', padding: '7px 12px', fontWeight: 900, fontSize: '0.9rem' }}>
            2. {isEn ? 'Expand with @media' : '@media로 확장'}
          </div>
          <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 800, color: '#0f172a' }}>
            @media (min-width: 768px) {'{'} ... {'}'}
          </div>
        </div>
      </div>
      <StatusPill text="Mobile First: small base -> min-width rules" bg="#0f172a" color="#4ade80" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 8. RespVarConceptScene (Lv.6: :root & var(--*))
 * ─────────────────────────────────────────────────────────────────────────── */

export function RespVarConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: ':root',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Define --brand once in :root and reuse it with var(--brand)!'
            : ':root에 --brand를 한 번 선언하면 여러 곳에서 var(--brand)로 꺼내 써요!',
        },
      },
      {
        bgColor: '#FCE7F3',
        transition: 'iris',
        irisColor: '#db2777',
        mascot: {
          mood: 'happy',
          badge: '1 -> ALL',
          badgeBg: '#be185d',
          speech: isEn
            ? 'Change just ONE line in :root and every element updates together!'
            : ':root 값 딱 1줄만 바꾸면 제목·버튼·테두리가 동시에 변신해요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'CSS VARS',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Declare with --name in :root, read anywhere with var(--name)!'
            : '선언은 --name, 사용은 var(--name) 공식으로 기억해요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 4, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2200 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['V', 'A', 'R', 'S']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1 || sceneIndex === 2) {
    const palette =
      sceneIndex === 1
        ? { hex: '#38bdf8', text: '#0284c7', active: s1Phase >= 1 }
        : s2Phase === 0
          ? { hex: '#38bdf8', text: '#0284c7', active: true }
          : s2Phase === 1
            ? { hex: '#ec4899', text: '#db2777', active: true }
            : { hex: '#10b981', text: '#059669', active: true };

    return (
      <SceneStage stageKey={`resp-var-s${sceneIndex}-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <StyleCodeBox
            lines={[`:root { --brand: ${palette.hex}; }`]}
            highlightLine={0}
            fontSize="0.92rem"
          />
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: palette.hex,
              border: '3px solid #0f172a',
              boxShadow: '0 4px 12px rgba(15,23,42,0.2)',
              transition: 'background 0.35s ease',
            }}
          />
        </div>

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 900, color: palette.text }}>
          ↓ var(--brand) ↓
        </div>

        <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '580px' }}>
          {/* 1. Title */}
          <div
            style={{
              flex: 1,
              borderRadius: '14px',
              background: '#ffffff',
              border: '2px solid #cbd5e1',
              padding: '12px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#64748b', fontWeight: 800 }}>
              color: var(--brand)
            </div>
            <div
              style={{
                marginTop: '8px',
                fontSize: '1.35rem',
                fontWeight: 900,
                color: palette.active ? palette.text : '#94a3b8',
                transition: 'color 0.35s ease',
              }}
            >
              Heading
            </div>
          </div>

          {/* 2. Button */}
          <div
            style={{
              flex: 1,
              borderRadius: '14px',
              background: '#ffffff',
              border: '2px solid #cbd5e1',
              padding: '12px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#64748b', fontWeight: 800 }}>
              background: var(--brand)
            </div>
            <div
              style={{
                marginTop: '8px',
                display: 'inline-block',
                padding: '6px 18px',
                borderRadius: '999px',
                background: palette.active ? palette.hex : '#cbd5e1',
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '0.9rem',
                transition: 'background 0.35s ease',
              }}
            >
              Button
            </div>
          </div>

          {/* 3. Border */}
          <div
            style={{
              flex: 1,
              borderRadius: '14px',
              background: '#ffffff',
              border: `3.5px solid ${palette.active ? palette.hex : '#cbd5e1'}`,
              padding: '12px',
              textAlign: 'center',
              transition: 'border-color 0.35s ease',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#64748b', fontWeight: 800 }}>
              border-color: var(--brand)
            </div>
            <div style={{ marginTop: '8px', fontWeight: 900, fontSize: '0.96rem', color: '#0f172a' }}>
              Card Box
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`resp-var-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '14px', width: '100%', maxWidth: '610px' }}>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #0284c7',
            overflow: 'hidden',
          }}
        >
          <div style={{ background: '#0284c7', color: '#ffffff', padding: '7px 12px', fontWeight: 900, fontSize: '0.92rem' }}>
            1. {isEn ? 'Declare (--name)' : '선언 (--name)'}
          </div>
          <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.86rem', fontWeight: 800, color: '#0f172a' }}>
            :root {'{'} --brand: #38bdf8; {'}'}
          </div>
        </div>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #16a34a',
            overflow: 'hidden',
          }}
        >
          <div style={{ background: '#16a34a', color: '#ffffff', padding: '7px 12px', fontWeight: 900, fontSize: '0.92rem' }}>
            2. {isEn ? 'Use (var(--name))' : '사용 (var(--name))'}
          </div>
          <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.86rem', fontWeight: 800, color: '#0f172a' }}>
            color: var(--brand);
          </div>
        </div>
      </div>
      <StatusPill text=":root --name  +  var(--name)" bg="#0f172a" color="#4ade80" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 9. RespTransitionConceptScene (Lv.11: transition & timing functions)
 * ─────────────────────────────────────────────────────────────────────────── */

export function RespTransitionConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'transition',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Without transition it snaps instantly; with transition it glides!'
            : 'transition이 없으면 뚝 끊기고, 넣으면 중간 과정을 부드럽게 채워요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: 'TIMING',
          badgeBg: '#d97706',
          speech: isEn
            ? 'linear moves at constant speed; ease-in-out accelerates & softens!'
            : 'linear는 일정 속도, ease-in-out은 부드럽게 가속·감속해요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: '3 PARTS',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Write transition in 3 parts: property, duration, timing curve!'
            : 'transition: 속성 · 시간 · 곡선 3요소만 기억해요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 4, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2200 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['E', 'A', 'S', 'E']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    // Looping ping-pong progress every 2.2s
    const cycle = ((sceneLocalMs - 400) % 2400 + 2400) % 2400;
    const forward = cycle < 1200;
    const rawT = forward ? Math.min(1, cycle / 900) : Math.max(0, 1 - (cycle - 1200) / 900);
    const snapX = forward ? 290 : 0;
    const easeT = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;
    const smoothX = Math.round(easeT * 290);

    return (
      <SceneStage stageKey={`resp-tr-s1-${sceneCycleKey}`} gap={14}>
        {/* Track 1: Instant snap */}
        <div
          style={{
            width: '460px',
            padding: '12px 16px',
            borderRadius: '14px',
            background: '#ffffff',
            border: '2px solid #cbd5e1',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 900, color: '#64748b', marginBottom: '8px' }}>
            transition: none (0ms jump)
          </div>
          <div style={{ position: 'relative', height: '38px', background: '#f1f5f9', borderRadius: '10px', padding: '4px' }}>
            <div
              style={{
                width: '120px',
                height: '30px',
                borderRadius: '8px',
                background: '#94a3b8',
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `translateX(${snapX}px)`,
              }}
            >
              Snap!
            </div>
          </div>
        </div>

        {/* Track 2: Smooth transition */}
        <div
          style={{
            width: '460px',
            padding: '12px 16px',
            borderRadius: '14px',
            background: '#ffffff',
            border: '2.5px solid #0284c7',
            boxShadow: '0 8px 18px rgba(2,132,199,0.16)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 900, color: '#0284c7', marginBottom: '8px' }}>
            transition: transform 0.3s ease-in-out
          </div>
          <div style={{ position: 'relative', height: '38px', background: '#e0f2fe', borderRadius: '10px', padding: '4px' }}>
            <div
              style={{
                width: '120px',
                height: '30px',
                borderRadius: '8px',
                background: '#0284c7',
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `translateX(${smoothX}px)`,
              }}
            >
              Smooth
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    // Speed race: linear vs ease-in-out (repeats every 2.4s)
    const cycle = (sceneLocalMs % 2400) / 1800;
    const t = Math.min(1, cycle);
    const linearX = Math.round(t * 320);
    const easeInOutT = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const easeX = Math.round(easeInOutT * 320);

    return (
      <SceneStage stageKey={`resp-tr-s2-${sceneCycleKey}`} gap={14}>
        <StatusPill text="Speed Race: linear vs ease-in-out" bg="#0f172a" color="#fbbf24" />
        <div
          style={{
            width: '500px',
            padding: '14px 18px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid rgba(15,23,42,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          {/* linear */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 900, color: '#0284c7', marginBottom: '6px' }}>
              linear (constant speed)
            </div>
            <div style={{ height: '34px', background: '#f1f5f9', borderRadius: '999px', padding: '3px', position: 'relative' }}>
              <div
                style={{
                  width: '130px',
                  height: '28px',
                  borderRadius: '999px',
                  background: '#0284c7',
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `translateX(${linearX}px)`,
                }}
              >
                linear
              </div>
            </div>
          </div>

          {/* ease-in-out */}
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 900, color: '#d97706', marginBottom: '6px' }}>
              ease-in-out (slow -&gt; fast -&gt; slow)
            </div>
            <div style={{ height: '34px', background: '#fef3c7', borderRadius: '999px', padding: '3px', position: 'relative' }}>
              <div
                style={{
                  width: '130px',
                  height: '28px',
                  borderRadius: '999px',
                  background: '#d97706',
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `translateX(${easeX}px)`,
                }}
              >
                ease-in-out
              </div>
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  const parts = [
    { tok: 'transform', title: isEn ? 'Property' : '바뀔 속성', accent: '#0284c7' },
    { tok: '0.3s', title: isEn ? 'Duration' : '걸리는 시간', accent: '#7c3aed' },
    { tok: 'ease-in-out', title: isEn ? 'Timing Curve' : '속도 곡선', accent: '#16a34a' },
  ];

  return (
    <SceneStage stageKey={`resp-tr-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '610px' }}>
        {parts.map((p) => (
          <div
            key={p.tok}
            className="cm-card-rise"
            style={{
              flex: 1,
              borderRadius: '16px',
              background: '#ffffff',
              border: `2.5px solid ${p.accent}`,
              overflow: 'hidden',
              boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            }}
          >
            <div
              style={{
                background: p.accent,
                color: '#ffffff',
                padding: '7px 10px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '0.96rem',
                textAlign: 'center',
              }}
            >
              {p.tok}
            </div>
            <div style={{ padding: '12px 10px', textAlign: 'center', fontWeight: 900, fontSize: '0.9rem', color: '#0f172a' }}>
              {p.title}
            </div>
          </div>
        ))}
      </div>
      <StatusPill text="transition: transform 0.3s ease-in-out;" bg="#0f172a" color="#4ade80" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 10. RespTransformConceptScene (Lv.12: translate / scale / rotate)
 * ─────────────────────────────────────────────────────────────────────────── */

export function RespTransformConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'translate / scale',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'translate moves and scale resizes while the original slot stays!'
            : '원래 점선 자리를 유지한 채 translate로 이동, scale로 확대해요!',
        },
      },
      {
        bgColor: '#F3E8FF',
        transition: 'iris',
        irisColor: '#9333ea',
        mascot: {
          mood: 'happy',
          badge: 'rotate()',
          badgeBg: '#7e22ce',
          speech: isEn
            ? 'rotate(12deg) spins the element—and you can chain all three!'
            : 'rotate(12deg)로 회전하고, 세 변형을 한 줄에 조합할 수도 있어요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'TRANSFORM',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'translate (move), scale (size), rotate (spin) without layout shift!'
            : '이동(translate) · 크기(scale) · 회전(rotate) 3대 변형 정리!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 4, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2200 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['M', 'O', 'V', 'E']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const tf =
      s1Phase === 0
        ? 'none'
        : s1Phase === 1
          ? 'translateX(44px)'
          : 'scale(1.22)';
    const label =
      s1Phase === 0
        ? 'transform: none;'
        : s1Phase === 1
          ? 'transform: translateX(44px);'
          : 'transform: scale(1.22);';

    return (
      <SceneStage stageKey={`resp-tf-s1-${sceneCycleKey}`} gap={18}>
        <StatusPill text={label} bg="#0f172a" color="#38bdf8" />

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div
            style={{
              width: '74px',
              height: '74px',
              borderRadius: '12px',
              background: '#e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-mono)',
              fontWeight: 900,
              color: '#64748b',
            }}
          >
            Prev
          </div>

          {/* Dashed origin box */}
          <div
            style={{
              position: 'relative',
              width: '120px',
              height: '86px',
              borderRadius: '14px',
              border: '2.5px dashed #94a3b8',
              background: 'rgba(148,163,184,0.12)',
            }}
          >
            <span
              style={{
                position: 'absolute',
                bottom: '-22px',
                left: '50%',
                transform: 'translateX(-50%)',
                whiteSpace: 'nowrap',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                fontWeight: 800,
                color: '#64748b',
              }}
            >
              origin slot
            </span>
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '12px',
                background: s1Phase === 2 ? '#7c3aed' : '#0284c7',
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 22px rgba(15,23,42,0.2)',
                transform: tf,
                transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease',
              }}
            >
              Box
            </div>
          </div>

          <div
            style={{
              width: '74px',
              height: '74px',
              borderRadius: '12px',
              background: '#e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-mono)',
              fontWeight: 900,
              color: '#64748b',
            }}
          >
            Next
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const tf =
      s2Phase === 0
        ? 'rotate(12deg)'
        : 'translateX(20px) scale(1.12) rotate(12deg)';
    const label =
      s2Phase === 0
        ? 'transform: rotate(12deg);'
        : 'transform: translateX(20px) scale(1.12) rotate(12deg);';

    return (
      <SceneStage stageKey={`resp-tf-s2-${sceneCycleKey}`} gap={18}>
        <StatusPill text={label} bg="#0f172a" color="#c084fc" />

        <div
          style={{
            position: 'relative',
            width: '150px',
            height: '92px',
            borderRadius: '14px',
            border: '2.5px dashed #94a3b8',
            background: 'rgba(148,163,184,0.12)',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
              color: '#ffffff',
              fontFamily: 'var(--font-mono)',
              fontWeight: 900,
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 12px 24px rgba(124,58,237,0.32)',
              transform: tf,
              transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            Card
          </div>
        </div>

        {s2Phase >= 2 && (
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 900, color: '#7e22ce' }}>
            {isEn ? 'Neighbors stay put — zero layout shift!' : '주변 요소는 밀리지 않고 원래 자리를 지켜요!'}
          </div>
        )}
      </SceneStage>
    );
  }

  const transforms = [
    { fn: 'translate(x, y)', role: isEn ? 'Move Position' : '위치 이동', accent: '#0284c7' },
    { fn: 'scale(1.2)', role: isEn ? 'Resize Scale' : '크기 확대·축소', accent: '#7c3aed' },
    { fn: 'rotate(12deg)', role: isEn ? 'Spin Angle' : '각도 회전', accent: '#d97706' },
  ];

  return (
    <SceneStage stageKey={`resp-tf-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '630px' }}>
        {transforms.map((t) => (
          <div
            key={t.fn}
            className="cm-card-rise"
            style={{
              flex: 1,
              borderRadius: '16px',
              background: '#ffffff',
              border: `2.5px solid ${t.accent}`,
              overflow: 'hidden',
              boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            }}
          >
            <div
              style={{
                background: t.accent,
                color: '#ffffff',
                padding: '7px 8px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 900,
                fontSize: '0.9rem',
                textAlign: 'center',
              }}
            >
              {t.fn}
            </div>
            <div style={{ padding: '12px 10px', textAlign: 'center', fontWeight: 900, fontSize: '0.9rem', color: '#0f172a' }}>
              {t.role}
            </div>
          </div>
        ))}
      </div>
      <StatusPill text="transform: translate() scale() rotate();" bg="#0f172a" color="#4ade80" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 11. RespKeyframesConceptScene (Lv.13: @keyframes & animation)
 * ─────────────────────────────────────────────────────────────────────────── */

export function RespKeyframesConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<[ConceptSceneState, ConceptSceneState, ConceptSceneState]>(
    () => [
      {
        bgColor: '#E0F2FE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: '@keyframes',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'The playhead moves from 0% -> 50% -> 100%, interpolating every step!'
            : '타임라인이 0% -> 50% -> 100%를 지나며 위치와 투명도를 부드럽게 바꿔요!',
        },
      },
      {
        bgColor: '#F3E8FF',
        transition: 'iris',
        irisColor: '#9333ea',
        mascot: {
          mood: 'happy',
          badge: 'animation',
          badgeBg: '#7e22ce',
          speech: isEn
            ? 'Define the motion with @keyframes, then attach it with animation!'
            : '@keyframes로 동작을 정의하고, animation 속성으로 요소에 연결해요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: '2 STEPS',
          badgeBg: '#16a34a',
          speech: isEn
            ? '2-step recipe: 1) @keyframes name  2) animation: name time!'
            : '2단계 공식: 1) @keyframes 정의 -> 2) animation으로 적용!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2200 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['F', 'R', 'A', 'M', 'E']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    // Looping timeline 0% -> 100% every 3.0s
    const pct = Math.min(100, Math.round(((sceneLocalMs % 3000) / 2600) * 100));
    // Interpolate 0% (y=18, op=0.25) -> 50% (y=-14, op=1) -> 100% (y=0, op=1)
    let ty = 0;
    let op = 1;
    if (pct <= 50) {
      const k = pct / 50;
      ty = 18 + (-14 - 18) * k;
      op = 0.25 + 0.75 * k;
    } else {
      const k = (pct - 50) / 50;
      ty = -14 + (0 - -14) * k;
      op = 1;
    }

    return (
      <SceneStage stageKey={`resp-kf-s1-${sceneCycleKey}`} gap={14}>
        {/* Animated preview stage */}
        <div
          style={{
            width: '480px',
            height: '110px',
            borderRadius: '16px',
            background: '#0f172a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            boxShadow: '0 10px 22px rgba(15,23,42,0.2)',
          }}
        >
          <div
            style={{
              padding: '12px 28px',
              borderRadius: '12px',
              background: '#38bdf8',
              color: '#0f172a',
              fontFamily: 'var(--font-mono)',
              fontWeight: 900,
              fontSize: '1.05rem',
              transform: `translateY(${ty.toFixed(1)}px)`,
              opacity: op,
            }}
          >
            Pop Card
          </div>
          <span
            style={{
              position: 'absolute',
              top: '8px',
              right: '12px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              fontWeight: 900,
              color: '#4ade80',
            }}
          >
            {pct}%
          </span>
        </div>

        {/* Timeline scrubber */}
        <div
          style={{
            width: '480px',
            padding: '12px 16px',
            borderRadius: '14px',
            background: '#ffffff',
            border: '2px solid rgba(15,23,42,0.14)',
          }}
        >
          <div style={{ position: 'relative', height: '12px', background: '#e2e8f0', borderRadius: '999px' }}>
            <div
              style={{
                width: `${pct}%`,
                height: '100%',
                borderRadius: '999px',
                background: 'linear-gradient(90deg, #0284c7, #7c3aed)',
              }}
            />
          </div>
          <div
            style={{
              marginTop: '8px',
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              fontWeight: 900,
            }}
          >
            <span style={{ color: pct < 25 ? '#0284c7' : '#64748b' }}>0% (fade in)</span>
            <span style={{ color: pct >= 35 && pct <= 65 ? '#7c3aed' : '#64748b' }}>50% (bounce up)</span>
            <span style={{ color: pct > 80 ? '#16a34a' : '#64748b' }}>100% (settle)</span>
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const showApply = s2Phase >= 1;
    return (
      <SceneStage stageKey={`resp-kf-s2-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <StyleCodeBox
            label="1. DEFINE"
            lines={[
              '@keyframes floatUp {',
              '  0%   { opacity: 0; }',
              '  50%  { transform: translateY(-10px); }',
              '  100% { opacity: 1; }',
              '}',
            ]}
            minWidth={285}
            fontSize="0.78rem"
            highlightLine={0}
          />
          {showApply && (
            <>
              <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#7c3aed' }}>-&gt;</div>
              <StyleCodeBox
                label="2. APPLY"
                lines={['.card {', '  animation: floatUp 1.5s infinite;', '}']}
                minWidth={245}
                fontSize="0.78rem"
                highlightLine={1}
              />
            </>
          )}
        </div>
        {s2Phase >= 2 && (
          <StatusPill text="Match the exact name: floatUp" bg="#7e22ce" color="#ffffff" />
        )}
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`resp-kf-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '14px', width: '100%', maxWidth: '620px' }}>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #0284c7',
            overflow: 'hidden',
          }}
        >
          <div style={{ background: '#0284c7', color: '#ffffff', padding: '7px 12px', fontWeight: 900, fontSize: '0.92rem' }}>
            1. {isEn ? 'Define Steps' : '@keyframes 정의'}
          </div>
          <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 800, color: '#0f172a' }}>
            @keyframes pop {'{'} 0% ... 100% {'}'}
          </div>
        </div>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #16a34a',
            overflow: 'hidden',
          }}
        >
          <div style={{ background: '#16a34a', color: '#ffffff', padding: '7px 12px', fontWeight: 900, fontSize: '0.92rem' }}>
            2. {isEn ? 'Attach Animation' : 'animation 적용'}
          </div>
          <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 800, color: '#0f172a' }}>
            animation: pop 1.5s ease infinite;
          </div>
        </div>
      </div>
      <StatusPill text="@keyframes name  +  animation: name duration" bg="#0f172a" color="#4ade80" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}
