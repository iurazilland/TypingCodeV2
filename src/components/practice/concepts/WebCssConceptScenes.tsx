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
 * Lightweight CSS syntax colorizer & compact browser preview helpers
 * ─────────────────────────────────────────────────────────────────────────── */

function renderCssLine(line: string, dark = false): React.ReactNode {
  const tokenRe = /([.#]?[a-zA-Z][a-zA-Z0-9_-]*(?=\s*\{)|\b[a-z-]+(?=\s*:)|:\s*[^;{}]+|[{}();])/g;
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
    if (tok.startsWith(':')) {
      color = dark ? '#fbbf24' : '#d97706';
      fontWeight = 800;
    } else if (tok.startsWith('.') || tok.startsWith('#')) {
      color = dark ? '#c084fc' : '#7c3aed';
      fontWeight = 900;
    } else if (tok === '{' || tok === '}' || tok === ';') {
      color = dark ? '#94a3b8' : '#64748b';
      fontWeight = 700;
    } else if (line.slice(tokenRe.lastIndex).trimStart().startsWith(':')) {
      color = dark ? '#38bdf8' : '#0284c7';
      fontWeight = 800;
    } else {
      color = dark ? '#60a5fa' : '#2563eb';
      fontWeight = 900;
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

function CssCodeBox({
  lines,
  dark = false,
  minWidth = 240,
  fontSize = '0.92rem',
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
        maxWidth: '620px',
        borderRadius: '14px',
        background: dark ? '#0f172a' : '#ffffff',
        border: dark ? '2px solid rgba(255,255,255,0.18)' : '2.5px solid rgba(15,23,42,0.12)',
        boxShadow: '0 8px 20px rgba(15, 23, 42, 0.14)',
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
            letterSpacing: '0.05em',
            color: dark ? '#94a3b8' : '#64748b',
            marginBottom: '4px',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </div>
      )}
      {lines.map((line, i) => {
        const isHi = i === highlightLine;
        return (
          <div
            key={i}
            style={{
              whiteSpace: 'pre',
              padding: '1px 6px',
              margin: '0 -6px',
              borderRadius: '6px',
              background: isHi
                ? dark
                  ? 'rgba(244, 196, 39, 0.22)'
                  : 'rgba(244, 196, 39, 0.34)'
                : 'transparent',
              borderLeft: isHi ? '3px solid #f59e0b' : '3px solid transparent',
            }}
          >
            {renderCssLine(line, dark)}
          </div>
        );
      })}
    </div>
  );
}

function PreviewFrame({
  title = 'style.css',
  width = 340,
  children,
}: {
  title?: string;
  width?: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className="cm-card-rise"
      style={{
        width: `${width}px`,
        borderRadius: '14px',
        background: '#ffffff',
        border: '2.5px solid rgba(15,23,42,0.16)',
        boxShadow: '0 10px 24px rgba(15, 23, 42, 0.14)',
        overflow: 'hidden',
        transition: 'width 0.38s ease',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '5px 12px',
          background: '#f1f5f9',
          borderBottom: '1.5px solid #e2e8f0',
        }}
      >
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444' }} />
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b' }} />
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
        <span
          style={{
            marginLeft: '6px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            fontWeight: 800,
            color: '#64748b',
          }}
        >
          {title}
        </span>
      </div>
      <div style={{ padding: '10px 12px' }}>{children}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. CssSelectorConceptScene (Lv.1: tag, .class, #id selectors)
 * ─────────────────────────────────────────────────────────────────────────── */

export function CssSelectorConceptScene({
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
          badge: 'p / .card',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Tag selects every matching tag; .class selects every element in that group!'
            : '태그 선택자는 같은 태그 전체를, .class는 같은 이름 묶음을 골라 색칠해요!',
        },
      },
      {
        bgColor: '#EDE9FE',
        transition: 'iris',
        irisColor: '#7c3aed',
        mascot: {
          mood: 'happy',
          badge: '#hero',
          badgeBg: '#7c3aed',
          speech: isEn
            ? '#id pinpoints one unique element on the page!'
            : '#id 선택자는 페이지에서 단 하나뿐인 고유 요소를 정확히 겨냥해요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'SELECT',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'tag for all, .class for a group, #id for one unique target!'
            : 'tag는 태그 전체, .class는 묶음, #id는 유일한 1개! 세 가지 선택자 끝!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 6, metas);

  const s1Phase = sceneLocalMs < 1800 ? 0 : sceneLocalMs < 3600 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1400 ? 0 : sceneLocalMs < 3000 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;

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
    return <KineticTitleStage tiles={['S', 'E', 'L', 'E', 'C', 'T']} cycleKey={sceneCycleKey} />;
  }

  const domItems = [
    { id: 'hero', tag: 'h1', cls: '', code: '<h1 id="hero">Title</h1>', text: 'Title' },
    { id: '', tag: 'p', cls: '', code: '<p>Intro</p>', text: 'Intro' },
    { id: '', tag: 'p', cls: 'card', code: '<p class="card">Item A</p>', text: 'Item A' },
    { id: '', tag: 'div', cls: 'card', code: '<div class="card">Item B</div>', text: 'Item B' },
  ];

  if (sceneIndex === 1) {
    const mode = s1Phase === 0 ? 'p' : '.card';
    const activeColor = mode === 'p' ? '#2563eb' : '#059669';
    const activeBg = mode === 'p' ? '#dbeafe' : '#d1fae5';

    return (
      <SceneStage stageKey={`css-sel-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <CssCodeBox
            label="CSS"
            minWidth={210}
            lines={
              mode === 'p'
                ? ['p {', '  color: blue;', '}']
                : ['.card {', '  color: green;', '}']
            }
            highlightLine={0}
          />
          <div style={{ fontSize: '1.35rem', fontWeight: 900, color: activeColor }}>→</div>
          <PreviewFrame title="page.html" width={310}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
              {domItems.map((el) => {
                const matched = mode === 'p' ? el.tag === 'p' : el.cls === 'card';
                return (
                  <div
                    key={el.code}
                    className={matched ? 'cm-zoom-ring' : undefined}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '6px 10px',
                      borderRadius: '10px',
                      background: matched ? activeBg : '#f8fafc',
                      border: matched ? `2.5px solid ${activeColor}` : '1.5px solid #e2e8f0',
                      opacity: matched ? 1 : 0.48,
                      transition: 'all 0.28s ease',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        color: matched ? activeColor : '#64748b',
                      }}
                    >
                      {el.code}
                    </span>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 900,
                        color: matched ? activeColor : '#94a3b8',
                      }}
                    >
                      {matched ? 'MATCH' : '-'}
                    </span>
                  </div>
                );
              })}
            </div>
          </PreviewFrame>
        </div>

        <StatusPill
          text={mode === 'p' ? 'p → 2 tags painted' : '.card → 2 group items painted'}
          bg={activeColor}
          pulse={s1Phase >= 2}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const locked = s2Phase >= 1;
    return (
      <SceneStage stageKey={`css-sel-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <CssCodeBox
            label="CSS"
            minWidth={220}
            dark
            lines={['#hero {', '  color: purple;', '}']}
            highlightLine={0}
          />
          <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#7c3aed' }}>→</div>
          <PreviewFrame title="page.html" width={310}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
              {domItems.map((el) => {
                const matched = locked && el.id === 'hero';
                return (
                  <div
                    key={el.code}
                    className={matched ? 'cm-zoom-ring' : undefined}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '6px 10px',
                      borderRadius: '10px',
                      background: matched ? '#f3e8ff' : '#f8fafc',
                      border: matched ? '2.5px solid #7c3aed' : '1.5px solid #e2e8f0',
                      opacity: locked ? (matched ? 1 : 0.35) : 0.85,
                      transition: 'all 0.28s ease',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        color: matched ? '#7c3aed' : '#64748b',
                      }}
                    >
                      {el.code}
                    </span>
                    {matched && (
                      <span
                        style={{
                          padding: '2px 7px',
                          borderRadius: '999px',
                          background: '#7c3aed',
                          color: '#ffffff',
                          fontSize: '0.68rem',
                          fontWeight: 900,
                        }}
                      >
                        ONLY 1
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </PreviewFrame>
        </div>

        <StatusPill
          text="#hero → 1 unique target"
          bg="#7c3aed"
          pulse={s2Phase >= 2}
        />
      </SceneStage>
    );
  }

  const cards = [
    {
      syntax: 'p { }',
      badge: 'tag',
      accent: '#2563eb',
      bg: '#eff6ff',
      role: isEn ? 'All matching tags' : '같은 태그 전체',
      example: '<p> ... </p>',
    },
    {
      syntax: '.card { }',
      badge: '.class',
      accent: '#059669',
      bg: '#ecfdf5',
      role: isEn ? 'Reusable group' : '여러 요소 묶음',
      example: 'class="card"',
    },
    {
      syntax: '#hero { }',
      badge: '#id',
      accent: '#7c3aed',
      bg: '#f5f3ff',
      role: isEn ? 'Single unique item' : '페이지 내 유일 1개',
      example: 'id="hero"',
    },
  ];

  return (
    <SceneStage stageKey={`css-sel-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', width: '620px' }}>
        {cards.map((c, idx) => (
          <div
            key={c.badge}
            className="cm-card-rise"
            style={{
              borderRadius: '16px',
              background: '#ffffff',
              border: `2.5px solid ${c.accent}`,
              boxShadow: '0 8px 20px rgba(15,23,42,0.12)',
              overflow: 'hidden',
              animationDelay: `${idx * 0.08}s`,
            }}
          >
            <div
              style={{
                background: c.accent,
                color: '#ffffff',
                padding: '7px 10px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.95rem',
                fontWeight: 900,
                textAlign: 'center',
              }}
            >
              {c.badge}
            </div>
            <div
              style={{
                padding: '12px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                background: c.bg,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.02rem',
                  fontWeight: 900,
                  color: '#0f172a',
                  padding: '4px 10px',
                  borderRadius: '8px',
                  background: '#ffffff',
                  border: '1.5px solid rgba(15,23,42,0.1)',
                }}
              >
                {c.syntax}
              </div>
              <div style={{ fontSize: '0.86rem', fontWeight: 900, color: c.accent }}>
                {c.role}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  color: '#475569',
                }}
              >
                {c.example}
              </div>
            </div>
          </div>
        ))}
      </div>

      <StatusPill text="tag  <  .class  <  #id" bg="#16a34a" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. CssBoxModelConceptScene (Lv.6: content / padding / border / margin)
 * ─────────────────────────────────────────────────────────────────────────── */

export function CssBoxModelConceptScene({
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
          badge: 'padding',
          badgeBg: '#059669',
          speech: isEn
            ? 'Padding adds space inside the border; border wraps around it!'
            : 'padding은 콘텐츠 안쪽 여백을 키우고, border가 테두리를 감싸요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: 'margin',
          badgeBg: '#ea580c',
          speech: isEn
            ? 'Margin adds space outside the border, pushing neighbors away!'
            : 'margin은 테두리 바깥 여백으로 옆 요소와의 거리를 벌려요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'BOX',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Four layers from inside out: content → padding → border → margin!'
            : '안쪽부터 content → padding → border → margin 4겹 구조를 기억하세요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 3, metas);

  const s1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;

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
    return <KineticTitleStage tiles={['B', 'O', 'X']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const hasPadding = s1Phase >= 1;
    const hasBorder = s1Phase >= 2;
    return (
      <SceneStage stageKey={`css-box-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <CssCodeBox
            label="CSS"
            minWidth={210}
            lines={[
              '.box {',
              '  padding: 20px;',
              '  border: 6px solid;',
              '}',
            ]}
            highlightLine={s1Phase === 1 ? 1 : s1Phase === 2 ? 2 : -1}
          />
          <div
            style={{
              padding: hasBorder ? '8px' : '0px',
              borderRadius: '18px',
              background: hasBorder ? '#f59e0b' : 'transparent',
              boxShadow: hasBorder ? '0 10px 24px rgba(245,158,11,0.28)' : 'none',
              transition: 'all 0.35s ease',
            }}
          >
            <div
              style={{
                padding: hasPadding ? '22px 28px' : '4px',
                borderRadius: '12px',
                background: hasPadding ? '#bbf7d0' : 'transparent',
                border: hasPadding ? '2px dashed #16a34a' : '2px dashed transparent',
                transition: 'all 0.35s ease',
                position: 'relative',
              }}
            >
              {hasPadding && (
                <span
                  style={{
                    position: 'absolute',
                    top: '4px',
                    left: '8px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    fontWeight: 900,
                    color: '#15803d',
                  }}
                >
                  padding
                </span>
              )}
              <div
                style={{
                  width: '126px',
                  height: '58px',
                  borderRadius: '8px',
                  background: '#2563eb',
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.96rem',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                content
              </div>
            </div>
          </div>
        </div>

        <StatusPill
          text={
            s1Phase === 0
              ? '1. content'
              : s1Phase === 1
                ? '2. + padding (inner space)'
                : '3. + border (frame)'
          }
          bg={s1Phase === 0 ? '#2563eb' : s1Phase === 1 ? '#16a34a' : '#d97706'}
          pulse={s1Phase >= 2}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const hasMargin = s2Phase >= 1;
    return (
      <SceneStage stageKey={`css-box-s2-${sceneCycleKey}`} gap={14}>
        <CssCodeBox
          label="CSS"
          minWidth={260}
          lines={['.box { margin: 24px; }']}
          highlightLine={hasMargin ? 0 : -1}
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '10px 18px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '2px solid rgba(15,23,42,0.12)',
            boxShadow: '0 8px 20px rgba(15,23,42,0.1)',
          }}
        >
          <div
            style={{
              padding: '14px 16px',
              borderRadius: '10px',
              background: '#e2e8f0',
              color: '#475569',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.84rem',
              fontWeight: 800,
            }}
          >
            Box A
          </div>

          <div
            style={{
              padding: hasMargin ? '16px 24px' : '0px',
              margin: '0 4px',
              borderRadius: '16px',
              background: hasMargin ? 'rgba(251, 146, 60, 0.25)' : 'transparent',
              border: hasMargin ? '2px dashed #ea580c' : '2px dashed transparent',
              position: 'relative',
              transition: 'all 0.38s ease',
            }}
          >
            {hasMargin && (
              <span
                style={{
                  position: 'absolute',
                  top: '2px',
                  left: '8px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  fontWeight: 900,
                  color: '#c2410c',
                }}
              >
                margin
              </span>
            )}
            <div
              style={{
                padding: '6px',
                borderRadius: '12px',
                background: '#f59e0b',
              }}
            >
              <div
                style={{
                  padding: '12px 18px',
                  borderRadius: '8px',
                  background: '#bbf7d0',
                  border: '2px solid #2563eb',
                  color: '#0f172a',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.88rem',
                  fontWeight: 900,
                }}
              >
                .box
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '14px 16px',
              borderRadius: '10px',
              background: '#e2e8f0',
              color: '#475569',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.84rem',
              fontWeight: 800,
            }}
          >
            Box C
          </div>
        </div>

        <StatusPill
          text={hasMargin ? 'margin pushes neighbors outward' : 'margin: 0 (touching)'}
          bg={hasMargin ? '#ea580c' : '#64748b'}
          pulse={s2Phase >= 2}
        />
      </SceneStage>
    );
  }

  const layers = [
    { name: 'content', color: '#2563eb', desc: isEn ? 'Text / Image' : '글자·이미지' },
    { name: 'padding', color: '#16a34a', desc: isEn ? 'Inner space' : '안쪽 여백' },
    { name: 'border', color: '#d97706', desc: isEn ? 'Box outline' : '테두리 선' },
    { name: 'margin', color: '#ea580c', desc: isEn ? 'Outer space' : '바깥 여백' },
  ];

  return (
    <SceneStage stageKey={`css-box-s3-${sceneCycleKey}`} gap={12}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div
          className="cm-card-rise"
          style={{
            padding: '16px 22px',
            borderRadius: '18px',
            background: '#ffedd5',
            border: '2.5px dashed #ea580c',
            position: 'relative',
          }}
        >
          <span style={{ position: 'absolute', top: '3px', left: '10px', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 900, color: '#c2410c' }}>
            margin
          </span>
          <div style={{ padding: '7px', borderRadius: '14px', background: '#f59e0b', marginTop: '8px' }}>
            <div style={{ padding: '16px 24px', borderRadius: '10px', background: '#bbf7d0', position: 'relative' }}>
              <span style={{ position: 'absolute', top: '2px', left: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.66rem', fontWeight: 900, color: '#15803d' }}>
                padding
              </span>
              <div
                style={{
                  marginTop: '6px',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  background: '#2563eb',
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.95rem',
                  fontWeight: 900,
                }}
              >
                content
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', minWidth: '230px' }}>
          {layers.map((ly) => (
            <div
              key={ly.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '7px 12px',
                borderRadius: '10px',
                background: '#ffffff',
                border: `2px solid ${ly.color}`,
                boxShadow: '0 4px 10px rgba(15,23,42,0.08)',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', fontWeight: 900, color: ly.color }}>
                {ly.name}
              </span>
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155' }}>
                {ly.desc}
              </span>
            </div>
          ))}
        </div>
      </div>

      <StatusPill text="content → padding → border → margin" bg="#16a34a" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. CssBoxSizingConceptScene (Lv.8: box-sizing: border-box)
 * ─────────────────────────────────────────────────────────────────────────── */

export function CssBoxSizingConceptScene({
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
        bgColor: '#FEF3C7',
        transition: 'diag',
        mascot: {
          mood: 'neutral',
          badge: 'content-box',
          badgeBg: '#d97706',
          speech: isEn
            ? 'With content-box, padding adds on top of 200px so the box grows to 240px!'
            : '기본 content-box는 200px에 padding 20px씩 더해져 240px로 커져요!',
        },
      },
      {
        bgColor: '#E0F2FE',
        transition: 'iris',
        irisColor: '#0284c7',
        mascot: {
          mood: 'happy',
          badge: 'border-box',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'With border-box, padding stays inside so total width stays exactly 200px!'
            : 'border-box를 쓰면 padding이 안쪽으로 들어가 전체 폭이 딱 200px로 유지돼요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'SIZING',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Set box-sizing: border-box to keep widths predictable!'
            : '원하는 크기를 정확히 맞추려면 box-sizing: border-box를 사용하세요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 6, metas);

  const s1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(520);
    if (p === 2) sfx.boing();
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
    return <KineticTitleStage tiles={['S', 'I', 'Z', 'I', 'N', 'G']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const padded = s1Phase >= 1;
    return (
      <SceneStage stageKey={`css-size-s1-${sceneCycleKey}`} gap={14}>
        <CssCodeBox
          label="DEFAULT: content-box"
          minWidth={280}
          lines={['width: 200px;', 'padding: 20px;']}
          highlightLine={padded ? 1 : 0}
        />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '200px',
              borderBottom: '2px dashed #64748b',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              fontWeight: 900,
              color: '#475569',
              paddingBottom: '2px',
            }}
          >
            target: 200px
          </div>

          <div
            style={{
              width: padded ? '240px' : '200px',
              height: '66px',
              borderRadius: '12px',
              background: padded ? '#fde68a' : '#dbeafe',
              border: padded ? '3px solid #d97706' : '3px solid #2563eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'width 0.38s ease, background 0.3s ease',
              boxShadow: '0 8px 18px rgba(15,23,42,0.14)',
            }}
          >
            <div
              style={{
                width: '200px',
                height: '44px',
                borderRadius: '8px',
                background: '#2563eb',
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.88rem',
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              content 200px
            </div>
          </div>
        </div>

        <StatusPill
          text={padded ? '20 + 200 + 20 = 240px!' : 'width: 200px'}
          bg={padded ? '#d97706' : '#2563eb'}
          pulse={s1Phase >= 2}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const fixed = s2Phase >= 1;
    return (
      <SceneStage stageKey={`css-size-s2-${sceneCycleKey}`} gap={14}>
        <CssCodeBox
          label="CSS"
          minWidth={300}
          dark
          lines={['width: 200px;', 'padding: 20px;', 'box-sizing: border-box;']}
          highlightLine={fixed ? 2 : -1}
        />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '200px',
              borderBottom: '2px dashed #0284c7',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              fontWeight: 900,
              color: '#0284c7',
              paddingBottom: '2px',
            }}
          >
            target: 200px
          </div>

          <div
            className={s2Phase >= 2 ? 'cm-zoom-ring' : undefined}
            style={{
              width: fixed ? '200px' : '240px',
              height: '66px',
              borderRadius: '12px',
              background: '#bbf7d0',
              border: '3px solid #16a34a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'width 0.4s ease',
              boxShadow: '0 8px 18px rgba(22,163,74,0.2)',
            }}
          >
            <div
              style={{
                width: fixed ? '160px' : '200px',
                height: '44px',
                borderRadius: '8px',
                background: '#0284c7',
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.84rem',
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'width 0.4s ease',
              }}
            >
              {fixed ? 'content 160px' : 'content 200px'}
            </div>
          </div>
        </div>

        <StatusPill
          text={fixed ? '20 + 160 + 20 = 200px EXACT' : '240px -> 200px'}
          bg="#16a34a"
          pulse={s2Phase >= 2}
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`css-size-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '580px' }}>
        <div
          className="cm-card-rise"
          style={{
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #d97706',
            boxShadow: '0 8px 20px rgba(15,23,42,0.1)',
            overflow: 'hidden',
          }}
        >
          <div style={{ background: '#d97706', color: '#ffffff', padding: '7px 12px', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 900, textAlign: 'center' }}>
            content-box
          </div>
          <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '210px', height: '46px', borderRadius: '8px', background: '#fde68a', border: '2px solid #d97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '166px', height: '30px', borderRadius: '6px', background: '#2563eb', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                200px
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem', fontWeight: 900, color: '#b45309' }}>
              200 + 40 = 240px
            </div>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#475569' }}>
              {isEn ? 'Padding adds outside' : 'padding만큼 바깥으로 팽창'}
            </div>
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #16a34a',
            boxShadow: '0 8px 20px rgba(22,163,74,0.16)',
            overflow: 'hidden',
          }}
        >
          <div style={{ background: '#16a34a', color: '#ffffff', padding: '7px 12px', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 900, textAlign: 'center' }}>
            border-box ★
          </div>
          <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '175px', height: '46px', borderRadius: '8px', background: '#bbf7d0', border: '2px solid #16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '132px', height: '30px', borderRadius: '6px', background: '#0284c7', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                160px
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem', fontWeight: 900, color: '#15803d' }}>
              160 + 40 = 200px
            </div>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#334155' }}>
              {isEn ? 'Total width stays exact' : '설정한 width 크기 딱 유지'}
            </div>
          </div>
        </div>
      </div>

      <StatusPill text="box-sizing: border-box;" bg="#16a34a" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 4. CssDisplayConceptScene (Lv.11: block / inline / inline-block)
 * ─────────────────────────────────────────────────────────────────────────── */

export function CssDisplayConceptScene({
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
          badge: 'block / inline',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'block stacks on new lines with size; inline flows in one line ignoring width/height!'
            : 'block은 줄바꿈+크기 지정 가능, inline은 한 줄에 흐르지만 크기 지정이 안 돼요!',
        },
      },
      {
        bgColor: '#EDE9FE',
        transition: 'iris',
        irisColor: '#7c3aed',
        mascot: {
          mood: 'happy',
          badge: 'inline-block',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'inline-block sits side by side on one line AND respects width and height!'
            : 'inline-block은 한 줄에 나란히 놓이면서도 width와 height가 적용돼요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'DISPLAY',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Compare block, inline, and inline-block at a glance!'
            : '줄바꿈 여부와 크기 지정 가능 여부로 3가지 display를 구분하세요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 7, metas);

  const s1Phase = sceneLocalMs < 1800 ? 0 : sceneLocalMs < 3500 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2900 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;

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
    return <KineticTitleStage tiles={['D', 'I', 'S', 'P', 'L', 'A', 'Y']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const isInline = s1Phase >= 1;
    return (
      <SceneStage stageKey={`css-disp-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <CssCodeBox
            label="CSS"
            minWidth={210}
            lines={
              isInline
                ? ['display: inline;', 'width: 120px;', 'height: 44px;']
                : ['display: block;', 'width: 120px;', 'height: 44px;']
            }
            highlightLine={0}
          />
          <PreviewFrame title="layout.html" width={310}>
            <div
              style={{
                display: isInline ? 'flex' : 'flex',
                flexDirection: isInline ? 'row' : 'column',
                gap: '8px',
                minHeight: '116px',
                alignItems: 'flex-start',
              }}
            >
              {['Box 1', 'Box 2'].map((lbl) => (
                <div
                  key={lbl}
                  style={{
                    width: isInline ? 'auto' : '120px',
                    height: isInline ? 'auto' : '44px',
                    padding: isInline ? '4px 10px' : '0',
                    borderRadius: '8px',
                    background: isInline ? '#fde68a' : '#dbeafe',
                    border: isInline ? '2px solid #d97706' : '2px solid #2563eb',
                    color: '#0f172a',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.84rem',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.35s ease',
                  }}
                >
                  {lbl}
                </div>
              ))}
            </div>
          </PreviewFrame>
        </div>

        <StatusPill
          text={isInline ? 'inline: same line, width/height ignored' : 'block: new line + width/height OK'}
          bg={isInline ? '#d97706' : '#2563eb'}
          pulse={s1Phase >= 2}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const sized = s2Phase >= 1;
    return (
      <SceneStage stageKey={`css-disp-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <CssCodeBox
            label="CSS"
            dark
            minWidth={230}
            lines={['display: inline-block;', 'width: 112px;', 'height: 54px;']}
            highlightLine={0}
          />
          <PreviewFrame title="layout.html" width={310}>
            <div style={{ display: 'flex', flexDirection: 'row', gap: '10px', minHeight: '86px', alignItems: 'center', justifyContent: 'center' }}>
              {['Box 1', 'Box 2'].map((lbl) => (
                <div
                  key={lbl}
                  className={s2Phase >= 2 ? 'cm-zoom-ring' : undefined}
                  style={{
                    width: sized ? '112px' : '64px',
                    height: sized ? '54px' : '30px',
                    borderRadius: '10px',
                    background: '#f3e8ff',
                    border: '2.5px solid #7c3aed',
                    color: '#5b21b6',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.88rem',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.35s ease',
                  }}
                >
                  {lbl}
                </div>
              ))}
            </div>
          </PreviewFrame>
        </div>

        <StatusPill text="inline-block: same line + width/height OK!" bg="#7c3aed" pulse={s2Phase >= 2} />
      </SceneStage>
    );
  }

  const rows = [
    { mode: 'block', accent: '#2563eb', line: isEn ? 'New line' : '줄바꿈 O', size: 'width / height O' },
    { mode: 'inline', accent: '#d97706', line: isEn ? 'Same line' : '한 줄 나란히', size: 'width / height X' },
    { mode: 'inline-block', accent: '#7c3aed', line: isEn ? 'Same line' : '한 줄 나란히', size: 'width / height O' },
  ];

  return (
    <SceneStage stageKey={`css-disp-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          width: '580px',
          borderRadius: '16px',
          background: '#ffffff',
          border: '2.5px solid rgba(15,23,42,0.14)',
          boxShadow: '0 10px 24px rgba(15,23,42,0.12)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr 1.2fr',
            background: '#0f172a',
            color: '#f8fafc',
            padding: '9px 14px',
            fontSize: '0.8rem',
            fontWeight: 900,
          }}
        >
          <span>display</span>
          <span>{isEn ? 'Line Flow' : '배치 방향'}</span>
          <span>{isEn ? 'Size Control' : '크기 지정'}</span>
        </div>
        {rows.map((r, i) => (
          <div
            key={r.mode}
            style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr 1.2fr',
              alignItems: 'center',
              padding: '11px 14px',
              background: i % 2 === 0 ? '#ffffff' : '#f8fafc',
              borderTop: '1.5px solid #e2e8f0',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', fontWeight: 900, color: r.accent }}>
              {r.mode}
            </span>
            <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#334155' }}>{r.line}</span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.84rem',
                fontWeight: 900,
                color: r.size.endsWith('O') ? '#15803d' : '#b45309',
              }}
            >
              {r.size}
            </span>
          </div>
        ))}
      </div>

      <StatusPill text="block  |  inline  |  inline-block" bg="#16a34a" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 5. CssPositionConceptScene (Lv.12: position: relative / absolute)
 * ─────────────────────────────────────────────────────────────────────────── */

export function CssPositionConceptScene({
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
          badge: 'relative',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'relative shifts from its own spot while keeping its original space!'
            : 'relative는 원래 자리를 유지한 채 자기 위치 기준으로 살짝 이동해요!',
        },
      },
      {
        bgColor: '#EDE9FE',
        transition: 'iris',
        irisColor: '#7c3aed',
        mascot: {
          mood: 'happy',
          badge: 'absolute',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'absolute floats out of flow and anchors to its relative parent!'
            : 'absolute는 흐름에서 떠올라 relative 부모 모서리를 기준으로 배치돼요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'POS',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Parent relative + child absolute is the golden combo for badges!'
            : '부모에 relative, 자식에 absolute! 배지·오버레이 배치의 핵심 공식이에요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 3, metas);

  const s1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;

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
    return <KineticTitleStage tiles={['P', 'O', 'S']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const moved = s1Phase >= 1;
    return (
      <SceneStage stageKey={`css-pos-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <CssCodeBox
            label="CSS"
            minWidth={210}
            lines={['.box-b {', '  position: relative;', '  top: 16px;', '  left: 24px;', '}']}
            highlightLine={moved ? 1 : -1}
          />
          <PreviewFrame title="relative.html" width={300}>
            <div style={{ display: 'flex', gap: '10px', height: '104px', alignItems: 'flex-start', paddingTop: '6px' }}>
              <div style={{ width: '72px', height: '54px', borderRadius: '10px', background: '#e2e8f0', color: '#475569', fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                A
              </div>
              <div style={{ position: 'relative', width: '72px', height: '54px' }}>
                <div style={{ position: 'absolute', inset: 0, borderRadius: '10px', border: '2px dashed #94a3b8', background: '#f8fafc' }} />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '10px',
                    background: '#0284c7',
                    color: '#ffffff',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.88rem',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: moved ? 'translate(22px, 18px)' : 'translate(0, 0)',
                    transition: 'transform 0.4s ease',
                    boxShadow: '0 8px 16px rgba(2,132,199,0.28)',
                    zIndex: 2,
                  }}
                >
                  B
                </div>
              </div>
              <div style={{ width: '72px', height: '54px', borderRadius: '10px', background: '#e2e8f0', color: '#475569', fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                C
              </div>
            </div>
          </PreviewFrame>
        </div>

        <StatusPill
          text={moved ? 'Original slot stays reserved!' : 'Normal position'}
          bg="#0284c7"
          pulse={s1Phase >= 2}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const pinned = s2Phase >= 1;
    return (
      <SceneStage stageKey={`css-pos-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <CssCodeBox
            label="CSS"
            dark
            minWidth={225}
            lines={['.card { position: relative; }', '.badge {', '  position: absolute;', '  top: 8px; right: 8px;', '}']}
            highlightLine={pinned ? 2 : 0}
          />
          <PreviewFrame title="absolute.html" width={290}>
            <div
              style={{
                position: 'relative',
                height: '112px',
                borderRadius: '12px',
                background: '#f5f3ff',
                border: '2.5px dashed #7c3aed',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              <span style={{ position: 'absolute', top: '6px', left: '10px', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 900, color: '#7c3aed' }}>
                .card (relative)
              </span>
              <div
                className={s2Phase >= 2 ? 'cm-zoom-ring' : undefined}
                style={{
                  position: 'absolute',
                  top: pinned ? '8px' : '44px',
                  right: pinned ? '8px' : '150px',
                  padding: '5px 10px',
                  borderRadius: '999px',
                  background: '#ef4444',
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  fontWeight: 900,
                  boxShadow: '0 6px 14px rgba(239,68,68,0.32)',
                  transition: 'all 0.42s ease',
                }}
              >
                NEW
              </div>
              <div style={{ padding: '10px 12px', borderRadius: '8px', background: '#ffffff', border: '1.5px solid #ddd6fe', fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 800, color: '#334155' }}>
                Card Content
              </div>
            </div>
          </PreviewFrame>
        </div>

        <StatusPill text="absolute anchors to relative parent" bg="#7c3aed" pulse={s2Phase >= 2} />
      </SceneStage>
    );
  }

  const pair = [
    {
      name: 'relative',
      accent: '#0284c7',
      anchor: isEn ? 'Own original spot' : '원래 자기 자리 기준',
      space: isEn ? 'Keeps space (in flow)' : '원래 공간 유지 O',
    },
    {
      name: 'absolute',
      accent: '#7c3aed',
      anchor: isEn ? 'Nearest relative parent' : 'relative 부모 기준',
      space: isEn ? 'Floats freely (out of flow)' : '원래 공간 제거 (둥둥)',
    },
  ];

  return (
    <SceneStage stageKey={`css-pos-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '580px' }}>
        {pair.map((p) => (
          <div
            key={p.name}
            className="cm-card-rise"
            style={{
              borderRadius: '16px',
              background: '#ffffff',
              border: `2.5px solid ${p.accent}`,
              boxShadow: '0 8px 20px rgba(15,23,42,0.1)',
              overflow: 'hidden',
            }}
          >
            <div style={{ background: p.accent, color: '#ffffff', padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: '0.96rem', fontWeight: 900, textAlign: 'center' }}>
              position: {p.name}
            </div>
            <div style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ fontSize: '0.86rem', fontWeight: 900, color: '#0f172a' }}>
                • {p.anchor}
              </div>
              <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#475569' }}>
                • {p.space}
              </div>
            </div>
          </div>
        ))}
      </div>

      <StatusPill text="Parent: relative  +  Child: absolute" bg="#16a34a" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 6. CssFlexAlignConceptScene (Lv.17: Flexbox main-axis & cross-axis alignment)
 * ─────────────────────────────────────────────────────────────────────────── */

export function CssFlexAlignConceptScene({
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
          badge: 'flex-direction',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'flex-direction sets the main axis: row (horizontal) or column (vertical)!'
            : 'flex-direction이 주축을 결정해요! row는 가로, column은 세로가 주축이에요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: 'justify / align',
          badgeBg: '#d97706',
          speech: isEn
            ? 'justify-content aligns along the main axis; align-items aligns the cross axis!'
            : 'justify-content는 주축 방향, align-items는 교차축 방향으로 항목을 정렬해요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'FLEX',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Main axis = justify-content, Cross axis = align-items!'
            : '주축은 justify-content, 교차축은 align-items! 정중앙 정렬 공식도 한눈에!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 4, metas);

  const s1Phase = sceneLocalMs < 1800 ? 0 : sceneLocalMs < 3500 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1500 ? 0 : sceneLocalMs < 3100 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;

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
    return <KineticTitleStage tiles={['F', 'L', 'E', 'X']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const isCol = s1Phase >= 1;
    return (
      <SceneStage stageKey={`css-flex-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <CssCodeBox
            label="CSS"
            minWidth={220}
            lines={['display: flex;', isCol ? 'flex-direction: column;' : 'flex-direction: row;']}
            highlightLine={1}
          />
          <PreviewFrame title="flex-axis.html" width={300}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 900 }}>
                <span style={{ color: '#2563eb' }}>MAIN: {isCol ? '↓ vertical' : '→ horizontal'}</span>
                <span style={{ color: '#db2777' }}>CROSS: {isCol ? '→' : '↓'}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: isCol ? 'column' : 'row',
                  gap: '8px',
                  height: '116px',
                  padding: '10px',
                  borderRadius: '10px',
                  background: '#f8fafc',
                  border: '2px dashed #2563eb',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {['1', '2', '3'].map((n) => (
                  <div
                    key={n}
                    style={{
                      width: isCol ? '120px' : '58px',
                      height: isCol ? '26px' : '54px',
                      borderRadius: '8px',
                      background: '#2563eb',
                      color: '#ffffff',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.9rem',
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.35s ease',
                    }}
                  >
                    {n}
                  </div>
                ))}
              </div>
            </div>
          </PreviewFrame>
        </div>

        <StatusPill
          text={isCol ? 'column → main axis rotates vertical ↓' : 'row → main axis is horizontal →'}
          bg="#0284c7"
          pulse={s1Phase >= 2}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const justify = s2Phase === 0 ? 'flex-start' : s2Phase === 1 ? 'space-between' : 'center';
    const align = s2Phase >= 2 ? 'center' : 'flex-start';
    return (
      <SceneStage stageKey={`css-flex-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <CssCodeBox
            label="CSS"
            dark
            minWidth={240}
            lines={[
              'display: flex;',
              `justify-content: ${justify};`,
              `align-items: ${align};`,
            ]}
            highlightLine={s2Phase >= 2 ? 2 : 1}
          />
          <PreviewFrame title="align.html" width={290}>
            <div
              style={{
                display: 'flex',
                justifyContent: justify,
                alignItems: align,
                gap: '8px',
                height: '112px',
                padding: '10px',
                borderRadius: '10px',
                background: '#fffbeb',
                border: '2px dashed #d97706',
              }}
            >
              {['A', 'B', 'C'].map((ch, idx) => (
                <div
                  key={ch}
                  style={{
                    width: '48px',
                    height: idx === 1 ? '44px' : '36px',
                    borderRadius: '8px',
                    background: ['#2563eb', '#d97706', '#16a34a'][idx],
                    color: '#ffffff',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.92rem',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.35s ease',
                  }}
                >
                  {ch}
                </div>
              ))}
            </div>
          </PreviewFrame>
        </div>

        <StatusPill
          text={`justify: ${justify}  |  align: ${align}`}
          bg="#d97706"
          pulse={s2Phase >= 2}
        />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`css-flex-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', width: '580px' }}>
        <div
          className="cm-card-rise"
          style={{
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #2563eb',
            boxShadow: '0 8px 20px rgba(15,23,42,0.1)',
            overflow: 'hidden',
          }}
        >
          <div style={{ background: '#2563eb', color: '#ffffff', padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: '0.92rem', fontWeight: 900, textAlign: 'center' }}>
            justify-content (→)
          </div>
          <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ fontSize: '0.86rem', fontWeight: 900, color: '#0f172a' }}>
              {isEn ? 'Main-axis alignment' : '주축 방향 정렬'}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 800, color: '#2563eb' }}>
              flex-start | center | space-between
            </div>
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #db2777',
            boxShadow: '0 8px 20px rgba(15,23,42,0.1)',
            overflow: 'hidden',
          }}
        >
          <div style={{ background: '#db2777', color: '#ffffff', padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: '0.92rem', fontWeight: 900, textAlign: 'center' }}>
            align-items (↓)
          </div>
          <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ fontSize: '0.86rem', fontWeight: 900, color: '#0f172a' }}>
              {isEn ? 'Cross-axis alignment' : '교차축 방향 정렬'}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 800, color: '#db2777' }}>
              flex-start | center | stretch
            </div>
          </div>
        </div>
      </div>

      <StatusPill text="justify-content: center; align-items: center;" bg="#16a34a" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 7. CssGridConceptScene (Lv.21: Grid container & 1fr tracks)
 * ─────────────────────────────────────────────────────────────────────────── */

export function CssGridConceptScene({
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
          badge: '1fr 1fr 1fr',
          badgeBg: '#0284c7',
          speech: isEn
            ? '1fr splits available space equally: 1fr 1fr 1fr makes 3 equal columns!'
            : '1fr은 남은 공간을 비율대로 나눠요! 1fr 1fr 1fr은 똑같은 3열 격자를 만들어요!',
        },
      },
      {
        bgColor: '#EDE9FE',
        transition: 'iris',
        irisColor: '#7c3aed',
        mascot: {
          mood: 'happy',
          badge: '1fr 2fr',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Change the numbers to control proportions: 1fr 2fr creates a 1:2 split!'
            : '숫자를 바꾸면 비율이 달라져요! 1fr 2fr은 1대2 비율로 칸을 나눠요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'GRID',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Use repeat(3, 1fr) for equal grids and 1fr 2fr for weighted layouts!'
            : '균등 분할은 repeat(3, 1fr), 비율 분할은 1fr 2fr로 깔끔하게 나누세요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 4, metas);

  const s1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;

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
    return <KineticTitleStage tiles={['G', 'R', 'I', 'D']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const isThree = s1Phase >= 1;
    return (
      <SceneStage stageKey={`css-grid-s1-${sceneCycleKey}`} gap={14}>
        <CssCodeBox
          label="CSS"
          minWidth={360}
          lines={['display: grid;', 'grid-template-columns: 1fr 1fr 1fr;']}
          highlightLine={isThree ? 1 : 0}
        />
        <PreviewFrame title="grid.html" width={420}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isThree ? '1fr 1fr 1fr' : '1fr',
              gap: '8px',
            }}
          >
            {['1', '2', '3', '4', '5', '6'].slice(0, isThree ? 6 : 3).map((cell) => (
              <div
                key={cell}
                className="cm-bubble-pop"
                style={{
                  height: '36px',
                  borderRadius: '8px',
                  background: '#dbeafe',
                  border: '2px solid #2563eb',
                  color: '#1d4ed8',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.88rem',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                1fr #{cell}
              </div>
            ))}
          </div>
        </PreviewFrame>

        <StatusPill text="1fr 1fr 1fr = repeat(3, 1fr)" bg="#0284c7" pulse={s1Phase >= 2} />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const split = s2Phase >= 1;
    return (
      <SceneStage stageKey={`css-grid-s2-${sceneCycleKey}`} gap={14}>
        <CssCodeBox
          label="CSS"
          dark
          minWidth={340}
          lines={['display: grid;', 'grid-template-columns: 1fr 2fr;']}
          highlightLine={split ? 1 : -1}
        />
        <PreviewFrame title="ratio.html" width={420}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: split ? '1fr 2fr' : '1fr 1fr',
              gap: '8px',
            }}
          >
            <div style={{ height: '74px', borderRadius: '10px', background: '#f3e8ff', border: '2.5px solid #7c3aed', color: '#5b21b6', fontFamily: 'var(--font-mono)', fontSize: '0.88rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              1fr (1/3)
            </div>
            <div style={{ height: '74px', borderRadius: '10px', background: '#dbeafe', border: '2.5px solid #2563eb', color: '#1d4ed8', fontFamily: 'var(--font-mono)', fontSize: '0.88rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {split ? '2fr (2/3)' : '1fr (1/2)'}
            </div>
          </div>
        </PreviewFrame>

        <StatusPill text="1fr : 2fr = 1 : 2 ratio" bg="#7c3aed" pulse={s2Phase >= 2} />
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`css-grid-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '580px' }}>
        <div
          className="cm-card-rise"
          style={{
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #0284c7',
            boxShadow: '0 8px 20px rgba(15,23,42,0.1)',
            padding: '12px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 900, color: '#0284c7', textAlign: 'center' }}>
            repeat(3, 1fr)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
            {['1fr', '1fr', '1fr'].map((t, i) => (
              <div key={i} style={{ height: '38px', borderRadius: '8px', background: '#dbeafe', border: '2px solid #0284c7', color: '#0369a1', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {t}
              </div>
            ))}
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155', textAlign: 'center' }}>
            {isEn ? '3 equal columns' : '똑같은 너비 3열 균등 분할'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #7c3aed',
            boxShadow: '0 8px 20px rgba(15,23,42,0.1)',
            padding: '12px 14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 900, color: '#7c3aed', textAlign: 'center' }}>
            1fr 2fr
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '6px' }}>
            <div style={{ height: '38px', borderRadius: '8px', background: '#f3e8ff', border: '2px solid #7c3aed', color: '#5b21b6', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              1fr
            </div>
            <div style={{ height: '38px', borderRadius: '8px', background: '#ede9fe', border: '2px solid #7c3aed', color: '#5b21b6', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              2fr
            </div>
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155', textAlign: 'center' }}>
            {isEn ? '1:2 proportional split' : '사이드바 + 본문 1:2 비율'}
          </div>
        </div>
      </div>

      <StatusPill text="fr = fraction of free space" bg="#16a34a" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 8. CssAutoFitConceptScene (Lv.24: auto-fit & minmax())
 * ─────────────────────────────────────────────────────────────────────────── */

export function CssAutoFitConceptScene({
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
          badge: 'auto-fit',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'As the screen shrinks, auto-fit reflows cards from 3 → 2 → 1 columns!'
            : '화면 폭이 줄어들면 auto-fit이 카드를 3열 → 2열 → 1열로 자동 재배치해요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: 'minmax()',
          badgeBg: '#d97706',
          speech: isEn
            ? 'minmax(120px, 1fr) keeps each card at least 120px and stretches to fill space!'
            : 'minmax(120px, 1fr)는 최소 120px를 지키면서 남는 폭을 1fr로 채워줘요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'FIT',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'One line of CSS builds a responsive card grid with zero media queries!'
            : '미디어 쿼리 없이 단 한 줄로 반응형 카드 그리드를 완성하는 핵심 공식이에요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 3, metas);

  const s1Phase = sceneLocalMs < 1500 ? 0 : sceneLocalMs < 3100 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1400 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;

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
    return <KineticTitleStage tiles={['F', 'I', 'T']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const cols = s1Phase === 0 ? 3 : s1Phase === 1 ? 2 : 1;
    const frameWidth = cols === 3 ? 460 : cols === 2 ? 320 : 190;
    const label = cols === 3 ? 'WIDE (3 cols)' : cols === 2 ? 'MEDIUM (2 cols)' : 'NARROW (1 col)';

    return (
      <SceneStage stageKey={`css-fit-s1-${sceneCycleKey}`} gap={14}>
        <CssCodeBox
          label="CSS"
          minWidth={460}
          fontSize="0.86rem"
          lines={['grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));']}
          highlightLine={0}
        />

        <PreviewFrame title={label} width={frameWidth}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              gap: '8px',
            }}
          >
            {['Card 1', 'Card 2', 'Card 3'].map((c) => (
              <div
                key={c}
                style={{
                  height: '44px',
                  borderRadius: '8px',
                  background: '#dbeafe',
                  border: '2px solid #2563eb',
                  color: '#1d4ed8',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {c}
              </div>
            ))}
          </div>
        </PreviewFrame>

        <StatusPill text={`3 cols → 2 cols → 1 col  (${cols} col now)`} bg="#0284c7" pulse={s1Phase >= 2} />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const stretched = s2Phase >= 1;
    return (
      <SceneStage stageKey={`css-fit-s2-${sceneCycleKey}`} gap={14}>
        <CssCodeBox
          label="RANGE"
          dark
          minWidth={300}
          lines={['minmax(120px, 1fr)']}
          highlightLine={0}
        />

        <div
          style={{
            width: '460px',
            padding: '14px',
            borderRadius: '14px',
            background: '#ffffff',
            border: '2px solid rgba(15,23,42,0.12)',
            boxShadow: '0 8px 20px rgba(15,23,42,0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 900 }}>
            <span style={{ color: '#d97706' }}>MIN: 120px floor</span>
            <span style={{ color: '#16a34a' }}>MAX: 1fr fill</span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['Card 1', 'Card 2'].map((c) => (
              <div
                key={c}
                style={{
                  width: stretched ? '50%' : '120px',
                  height: '50px',
                  borderRadius: '10px',
                  background: stretched ? '#dcfce7' : '#fef3c7',
                  border: stretched ? '2.5px solid #16a34a' : '2.5px solid #d97706',
                  color: '#0f172a',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.86rem',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.4s ease',
                }}
              >
                {stretched ? `${c} (1fr)` : '120px'}
              </div>
            ))}
          </div>
        </div>

        <StatusPill
          text={stretched ? '1fr stretches cleanly to fill row!' : 'Never narrower than 120px'}
          bg={stretched ? '#16a34a' : '#d97706'}
          pulse={s2Phase >= 2}
        />
      </SceneStage>
    );
  }

  const parts = [
    { token: 'auto-fit', accent: '#0284c7', desc: isEn ? 'Auto column count' : '남는 폭에 맞춰 열 수 자동 조절' },
    { token: '120px', accent: '#d97706', desc: isEn ? 'Minimum card width' : '카드 최소 너비 보장' },
    { token: '1fr', accent: '#16a34a', desc: isEn ? 'Fill remaining space' : '남은 공간 균등 확장' },
  ];

  return (
    <SceneStage stageKey={`css-fit-s3-${sceneCycleKey}`} gap={14}>
      <CssCodeBox
        label="RESPONSIVE GRID FORMULA"
        dark
        minWidth={520}
        fontSize="0.88rem"
        lines={['grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));']}
        highlightLine={0}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', width: '580px' }}>
        {parts.map((pt) => (
          <div
            key={pt.token}
            className="cm-card-rise"
            style={{
              borderRadius: '14px',
              background: '#ffffff',
              border: `2.5px solid ${pt.accent}`,
              padding: '10px 12px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 6px 14px rgba(15,23,42,0.08)',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.94rem', fontWeight: 900, color: pt.accent }}>
              {pt.token}
            </span>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#334155', textAlign: 'center' }}>
              {pt.desc}
            </span>
          </div>
        ))}
      </div>

      <StatusPill text="3 cols → 2 cols → 1 col  AUTO!" bg="#16a34a" pulse={s3Phase >= 2} />
    </SceneStage>
  );
}
