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
 * Lightweight HTML syntax colorizer & compact browser preview helpers
 * ─────────────────────────────────────────────────────────────────────────── */

function renderHtmlLine(line: string, dark = false): React.ReactNode {
  const tokenRe = /(<\/?[A-Za-z][A-Za-z0-9]*|>|"[^"]*"|\b[a-zA-Z-]+=)/g;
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
    if (tok.startsWith('<') || tok === '>') {
      color = dark ? '#60a5fa' : '#2563eb';
      fontWeight = 800;
    } else if (tok.startsWith('"')) {
      color = dark ? '#fbbf24' : '#d97706';
      fontWeight = 700;
    } else if (tok.endsWith('=')) {
      color = dark ? '#c084fc' : '#7c3aed';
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

function HtmlCodeBox({
  lines,
  dark = false,
  minWidth = 280,
  fontSize = '0.96rem',
  label,
}: {
  lines: string[];
  dark?: boolean;
  minWidth?: number;
  fontSize?: string;
  label?: string;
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
        padding: label ? '8px 16px 11px' : '10px 16px',
        fontFamily: 'var(--font-mono)',
        fontSize,
        fontWeight: 700,
        lineHeight: 1.5,
      }}
    >
      {label && (
        <div
          style={{
            fontSize: '0.68rem',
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
      {lines.map((line, i) => (
        <div key={i} style={{ whiteSpace: 'pre' }}>
          {renderHtmlLine(line, dark)}
        </div>
      ))}
    </div>
  );
}

function BrowserFrame({
  title = 'index.html',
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
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 12px',
          background: '#f1f5f9',
          borderBottom: '1.5px solid #e2e8f0',
        }}
      >
        <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#ef4444' }} />
        <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#f59e0b' }} />
        <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#22c55e' }} />
        <span
          style={{
            marginLeft: '6px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            fontWeight: 800,
            color: '#64748b',
          }}
        >
          {title}
        </span>
      </div>
      <div style={{ padding: '12px 14px' }}>{children}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. HtmlHeadingConceptScene (Lv.1: <h1>~<h6> headings & <p> paragraph)
 * ─────────────────────────────────────────────────────────────────────────── */

export function HtmlHeadingConceptScene({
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
          badge: '<h1>',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Wrap text between an opening and closing tag!'
            : '여는 태그와 닫는 태그로 글자를 감싸면 화면에 그려져요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: 'h1 → h6',
          badgeBg: '#d97706',
          speech: isEn
            ? 'Bigger numbers make smaller headings; <p> makes paragraphs!'
            : '숫자가 클수록 제목이 작아지고, <p>는 문단을 나눠요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'HTML',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Remember <tag>text</tag>: <h1> for titles, <p> for text!'
            : '<tag>text</tag> 공식! 큰 제목은 <h1>, 본문은 <p>예요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 4, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2400 ? 1 : 2;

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
    return <KineticTitleStage tiles={['H', 'T', 'M', 'L']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const joined = s1Phase >= 1;
    const parts = [
      { code: '<h1>', label: 'OPEN', bg: '#2563eb', fg: '#ffffff' },
      { code: 'Hello', label: 'TEXT', bg: '#f8fafc', fg: '#0f172a', border: '#cbd5e1' },
      { code: '</h1>', label: 'CLOSE', bg: '#7c3aed', fg: '#ffffff' },
    ];
    return (
      <SceneStage stageKey={`html-h-s1-${sceneCycleKey}`} gap={16}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: joined ? '0px' : '12px',
            transition: 'gap 0.35s ease',
          }}
        >
          {parts.map((pt, idx) => (
            <div
              key={pt.label}
              className="cm-bubble-pop"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 900,
                  color: '#475569',
                  letterSpacing: '0.06em',
                  opacity: joined ? 0.55 : 1,
                }}
              >
                {pt.label}
              </span>
              <div
                style={{
                  padding: '10px 18px',
                  borderRadius: joined
                    ? idx === 0
                      ? '12px 0 0 12px'
                      : idx === 2
                        ? '0 12px 12px 0'
                        : '0px'
                    : '12px',
                  background: pt.bg,
                  color: pt.fg,
                  border: pt.border ? `2px solid ${pt.border}` : '2px solid rgba(255,255,255,0.25)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  boxShadow: '0 8px 18px rgba(15,23,42,0.14)',
                  transition: 'border-radius 0.3s ease',
                }}
              >
                {pt.code}
              </div>
            </div>
          ))}
        </div>

        {s1Phase >= 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0284c7' }}>↓</div>
            <BrowserFrame title="preview.html" width={320}>
              <div
                className="cm-zoom-ring"
                style={{
                  fontSize: '2.1rem',
                  fontWeight: 900,
                  color: '#0f172a',
                  lineHeight: 1.15,
                  textAlign: 'center',
                }}
              >
                Hello
              </div>
            </BrowserFrame>
          </div>
        )}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const headings = [
      { tag: '<h1>', text: 'Title', size: '1.65rem', color: '#dc2626', show: s2Phase >= 0 },
      { tag: '<h3>', text: 'Sub', size: '1.22rem', color: '#d97706', show: s2Phase >= 1 },
      { tag: '<h6>', text: 'Small', size: '0.88rem', color: '#0284c7', show: s2Phase >= 1 },
    ];
    return (
      <SceneStage stageKey={`html-h-s2-${sceneCycleKey}`} gap={14}>
        <BrowserFrame title="headings.html" width={460}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {headings.map((h) => (
              <div
                key={h.tag}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '4px 10px',
                  borderRadius: '10px',
                  background: '#f8fafc',
                  border: '1.5px solid #e2e8f0',
                  opacity: h.show ? 1 : 0.15,
                  transform: h.show ? 'translateX(0)' : 'translateX(-10px)',
                  transition: 'opacity 0.28s ease, transform 0.28s ease',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                    fontWeight: 900,
                    color: h.color,
                  }}
                >
                  {h.tag}
                </span>
                <span style={{ fontSize: h.size, fontWeight: 900, color: '#0f172a', lineHeight: 1.1 }}>
                  {h.text}
                </span>
              </div>
            ))}

            <div
              style={{
                marginTop: '4px',
                padding: '8px 10px',
                borderRadius: '10px',
                background: '#ecfdf5',
                border: '1.5px dashed #10b981',
                opacity: s2Phase >= 2 ? 1 : 0.15,
                transition: 'opacity 0.28s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 900, color: '#059669' }}>
                  &lt;p&gt;
                </span>
                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>First line.</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '4px',
                  paddingTop: '4px',
                  borderTop: '1px dashed #a7f3d0',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 900, color: '#059669' }}>
                  &lt;p&gt;
                </span>
                <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>Next line.</span>
              </div>
            </div>
          </div>
        </BrowserFrame>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`html-h-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 20px',
          borderRadius: '14px',
          background: '#0f172a',
          color: '#ffffff',
          fontFamily: 'var(--font-mono)',
          fontSize: '1.15rem',
          fontWeight: 900,
          boxShadow: '0 8px 20px rgba(15,23,42,0.2)',
        }}
      >
        <span style={{ color: '#60a5fa' }}>&lt;tag&gt;</span>
        <span style={{ color: '#fef08a' }}>text</span>
        <span style={{ color: '#c084fc' }}>&lt;/tag&gt;</span>
      </div>

      <div style={{ display: 'flex', gap: '16px', width: '100%', maxWidth: '580px' }}>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            background: '#ffffff',
            borderRadius: '16px',
            border: '2.5px solid #2563eb',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            opacity: s3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <StatusPill text="<h1> ~ <h6>" bg="#2563eb" />
          <div style={{ marginTop: '10px', fontSize: '1.35rem', fontWeight: 900, color: '#0f172a' }}>
            Big Title
          </div>
          <div style={{ marginTop: '4px', fontSize: '0.84rem', fontWeight: 700, color: '#475569' }}>
            {isEn ? '<h1> is the largest heading' : '<h1>이 가장 큰 제목'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            background: '#ffffff',
            borderRadius: '16px',
            border: '2.5px solid #16a34a',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            opacity: s3Phase >= 2 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <StatusPill text="<p>" bg="#16a34a" />
          <div style={{ marginTop: '10px', fontSize: '0.96rem', fontWeight: 700, color: '#0f172a' }}>
            Body paragraph text.
          </div>
          <div style={{ marginTop: '8px', fontSize: '0.84rem', fontWeight: 700, color: '#475569' }}>
            {isEn ? 'Auto line break per paragraph' : '본문 문단과 자동 줄바꿈'}
          </div>
        </div>
      </div>
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. HtmlDivSpanConceptScene (Lv.4: <div> block vs <span> inline)
 * ─────────────────────────────────────────────────────────────────────────── */

export function HtmlDivSpanConceptScene({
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
        bgColor: '#DBEAFE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: '<div>',
          badgeBg: '#2563eb',
          speech: isEn
            ? '<div> takes the full row and stacks vertically!'
            : '<div>는 한 줄 전체(100%)를 차지하며 위아래로 쌓여요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: '<span>',
          badgeBg: '#d97706',
          speech: isEn
            ? '<span> wraps only its text and flows side by side!'
            : '<span>은 내용 폭만큼만 차지해 가로로 나란히 흘러요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'div vs span',
          badgeBg: '#16a34a',
          speech: isEn
            ? '<div> = full-width block; <span> = inline piece!'
            : '<div>는 한 줄 블록, <span>은 줄 안의 인라인 조각!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2300 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['B', 'L', 'O', 'C', 'K']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`html-ds-s1-${sceneCycleKey}`} gap={14}>
        <HtmlCodeBox lines={['<div>Box A</div>', '<div>Box B</div>']} minWidth={280} />

        <BrowserFrame title="block.html" width={420}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div
              style={{
                width: '100%',
                padding: '8px 12px',
                borderRadius: '8px',
                background: '#dbeafe',
                border: '2px dashed #2563eb',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.95rem',
                fontWeight: 900,
                color: '#1e3a8a',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>Box A</span>
              <span style={{ fontSize: '0.72rem', color: '#2563eb' }}>← 100% →</span>
            </div>

            <div
              style={{
                width: '100%',
                padding: '8px 12px',
                borderRadius: '8px',
                background: '#e0e7ff',
                border: '2px dashed #4f46e5',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.95rem',
                fontWeight: 900,
                color: '#312e81',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                opacity: s1Phase >= 1 ? 1 : 0.15,
                transform: s1Phase >= 1 ? 'translateY(0)' : 'translateY(8px)',
                transition: 'opacity 0.28s ease, transform 0.28s ease',
              }}
            >
              <span>Box B</span>
              <span style={{ fontSize: '0.72rem', color: '#4f46e5' }}>← 100% →</span>
            </div>
          </div>
        </BrowserFrame>

        {s1Phase >= 2 && <StatusPill text="Block = 100% Width ↓" bg="#2563eb" pulse />}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`html-ds-s2-${sceneCycleKey}`} gap={14}>
        <HtmlCodeBox lines={['<span>Tag A</span> <span>Tag B</span>']} minWidth={340} />

        <BrowserFrame title="inline.html" width={420}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px',
              borderRadius: '8px',
              background: '#f8fafc',
              border: '1.5px solid #e2e8f0',
            }}
          >
            <span
              className="cm-bubble-pop"
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                background: '#fef3c7',
                border: '2px dashed #d97706',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.95rem',
                fontWeight: 900,
                color: '#92400e',
              }}
            >
              Tag A
            </span>
            <span
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                background: '#ffedd5',
                border: '2px dashed #ea580c',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.95rem',
                fontWeight: 900,
                color: '#9a3412',
                opacity: s2Phase >= 1 ? 1 : 0.15,
                transform: s2Phase >= 1 ? 'translateX(0)' : 'translateX(10px)',
                transition: 'opacity 0.28s ease, transform 0.28s ease',
              }}
            >
              Tag B
            </span>
            <span style={{ marginLeft: 'auto', fontSize: '0.74rem', fontWeight: 800, color: '#94a3b8' }}>
              same line →
            </span>
          </div>
        </BrowserFrame>

        {s2Phase >= 2 && <StatusPill text="Inline = Content Width →" bg="#d97706" pulse />}
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`html-ds-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px', width: '100%', maxWidth: '610px' }}>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            background: '#ffffff',
            borderRadius: '16px',
            border: '2.5px solid #2563eb',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <StatusPill text="<div> Block" bg="#2563eb" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ padding: '6px 10px', borderRadius: '6px', background: '#dbeafe', border: '1.5px dashed #2563eb', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 900, color: '#1e40af' }}>
              Box A (100%)
            </div>
            <div style={{ padding: '6px 10px', borderRadius: '6px', background: '#e0e7ff', border: '1.5px dashed #4f46e5', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 900, color: '#3730a3' }}>
              Box B (100%)
            </div>
          </div>
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#334155' }}>
            {isEn ? 'Full line width · Stacks vertically' : '한 줄 전체 · 세로로 쌓임'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            background: '#ffffff',
            borderRadius: '16px',
            border: '2.5px solid #d97706',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            opacity: s3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <StatusPill text="<span> Inline" bg="#d97706" />
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '14px 8px', borderRadius: '8px', background: '#f8fafc', border: '1.5px solid #e2e8f0' }}>
            <span style={{ padding: '5px 9px', borderRadius: '6px', background: '#fef3c7', border: '1.5px dashed #d97706', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 900, color: '#92400e' }}>
              Tag A
            </span>
            <span style={{ padding: '5px 9px', borderRadius: '6px', background: '#ffedd5', border: '1.5px dashed #ea580c', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 900, color: '#9a3412' }}>
              Tag B
            </span>
          </div>
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#334155' }}>
            {isEn ? 'Content width · Flows horizontally' : '내용 폭만 · 가로로 흐름'}
          </div>
        </div>
      </div>
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. HtmlTableConceptScene (Lv.8: <table>, <tr>, <th>, <td>)
 * ─────────────────────────────────────────────────────────────────────────── */

export function HtmlTableConceptScene({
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
          badge: '<table>',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Inside <table>, stack horizontal <tr> rows!'
            : '<table> 큰 틀 안에 <tr> 가로 행을 차곡차곡 쌓아요!',
        },
      },
      {
        bgColor: '#EDE9FE',
        transition: 'iris',
        irisColor: '#8b5cf6',
        mascot: {
          mood: 'happy',
          badge: '<th> / <td>',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Fill each row with bold <th> headers and <td> data cells!'
            : '제목 셀은 <th>, 데이터 셀은 <td>로 칸을 채워요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'Table Tree',
          badgeBg: '#16a34a',
          speech: isEn
            ? '3 layers: <table> → <tr> rows → <th> & <td> cells!'
            : '<table> → <tr>(행) → <th>(제목)/<td>(데이터) 3단계!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2400 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(590);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['T', 'A', 'B', 'L', 'E']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`html-tbl-s1-${sceneCycleKey}`} gap={14}>
        <div
          className="cm-card-rise"
          style={{
            width: '440px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '3px solid #0284c7',
            padding: '14px 16px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', fontWeight: 900, color: '#0284c7' }}>
              &lt;table&gt;
            </span>
            <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#64748b' }}>
              {isEn ? 'Outer table frame' : '표 전체 외곽 틀'}
            </span>
          </div>

          <div
            style={{
              padding: '12px 14px',
              borderRadius: '10px',
              background: '#e0f2fe',
              border: '2px dashed #0284c7',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.95rem',
              fontWeight: 900,
              color: '#0369a1',
              display: 'flex',
              justifyContent: 'space-between',
              opacity: s1Phase >= 1 ? 1 : 0.15,
              transform: s1Phase >= 1 ? 'translateY(0)' : 'translateY(-8px)',
              transition: 'opacity 0.28s ease, transform 0.28s ease',
            }}
          >
            <span>&lt;tr&gt; Row 1 &lt;/tr&gt;</span>
            <span>───</span>
          </div>

          <div
            style={{
              padding: '12px 14px',
              borderRadius: '10px',
              background: '#ede9fe',
              border: '2px dashed #7c3aed',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.95rem',
              fontWeight: 900,
              color: '#5b21b6',
              display: 'flex',
              justifyContent: 'space-between',
              opacity: s1Phase >= 2 ? 1 : 0.15,
              transform: s1Phase >= 2 ? 'translateY(0)' : 'translateY(-8px)',
              transition: 'opacity 0.28s ease, transform 0.28s ease',
            }}
          >
            <span>&lt;tr&gt; Row 2 &lt;/tr&gt;</span>
            <span>───</span>
          </div>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', fontWeight: 900, color: '#0284c7' }}>
            &lt;/table&gt;
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`html-tbl-s2-${sceneCycleKey}`} gap={14}>
        <div
          className="cm-card-rise"
          style={{
            width: '480px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #7c3aed',
            padding: '14px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {['Name', 'Score'].map((h) => (
              <div
                key={h}
                className="cm-bubble-pop"
                style={{
                  padding: '10px 12px',
                  borderRadius: '10px',
                  background: '#ede9fe',
                  border: '2px solid #7c3aed',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 900, color: '#6d28d9' }}>
                  &lt;th&gt;
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0f172a' }}>{h}</div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '8px',
              opacity: s2Phase >= 1 ? 1 : 0.15,
              transition: 'opacity 0.28s ease',
            }}
          >
            {['Ada', '95'].map((d) => (
              <div
                key={d}
                style={{
                  padding: '10px 12px',
                  borderRadius: '10px',
                  background: '#f8fafc',
                  border: '2px solid #cbd5e1',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 900, color: '#0284c7' }}>
                  &lt;td&gt;
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>{d}</div>
              </div>
            ))}
          </div>
        </div>

        {s2Phase >= 2 && <StatusPill text="<th> Bold Header  ·  <td> Data Cell" bg="#7c3aed" pulse />}
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`html-tbl-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '100%', maxWidth: '620px' }}>
        <div
          className="cm-card-rise"
          style={{
            flex: 1.2,
            background: '#ffffff',
            borderRadius: '16px',
            border: '2.5px solid #16a34a',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <StatusPill text="<table>" bg="#0284c7" />
            <span style={{ fontSize: '0.86rem', fontWeight: 800, color: '#334155' }}>
              {isEn ? 'Whole table' : '표 전체'}
            </span>
          </div>
          <div style={{ paddingLeft: '16px', display: 'flex', alignItems: 'center', gap: '10px', opacity: s3Phase >= 1 ? 1 : 0.35, transition: 'opacity 0.25s ease' }}>
            <span style={{ fontWeight: 900, color: '#94a3b8' }}>↳</span>
            <StatusPill text="<tr>" bg="#7c3aed" />
            <span style={{ fontSize: '0.86rem', fontWeight: 800, color: '#334155' }}>
              {isEn ? 'Table row' : '가로 행'}
            </span>
          </div>
          <div style={{ paddingLeft: '32px', display: 'flex', alignItems: 'center', gap: '8px', opacity: s3Phase >= 2 ? 1 : 0.35, transition: 'opacity 0.25s ease' }}>
            <span style={{ fontWeight: 900, color: '#94a3b8' }}>↳</span>
            <StatusPill text="<th>" bg="#d97706" />
            <StatusPill text="<td>" bg="#16a34a" />
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155' }}>
              {isEn ? 'Header / Data' : '제목 / 데이터'}
            </span>
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            flex: 0.85,
            background: '#ffffff',
            borderRadius: '14px',
            border: '2px solid #cbd5e1',
            overflow: 'hidden',
            boxShadow: '0 8px 18px rgba(15,23,42,0.1)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.9rem',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', background: '#fef3c7', fontWeight: 900, color: '#92400e', borderBottom: '2px solid #cbd5e1' }}>
            <div style={{ padding: '10px', borderRight: '1.5px solid #cbd5e1', textAlign: 'center' }}>Name</div>
            <div style={{ padding: '10px', textAlign: 'center' }}>Score</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', fontWeight: 700, color: '#0f172a' }}>
            <div style={{ padding: '10px', borderRight: '1.5px solid #cbd5e1', textAlign: 'center' }}>Ada</div>
            <div style={{ padding: '10px', textAlign: 'center' }}>95</div>
          </div>
        </div>
      </div>
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 4. HtmlTableSpanConceptScene (Lv.9: colspan & rowspan)
 * ─────────────────────────────────────────────────────────────────────────── */

export function HtmlTableSpanConceptScene({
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
        bgColor: '#DBEAFE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'colspan',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'colspan="2" merges 2 cells horizontally!'
            : 'colspan="2"는 가로로 2칸을 하나로 합쳐요!',
        },
      },
      {
        bgColor: '#FCE7F3',
        transition: 'iris',
        irisColor: '#ec4899',
        mascot: {
          mood: 'happy',
          badge: 'rowspan',
          badgeBg: '#db2777',
          speech: isEn
            ? 'rowspan="2" merges 2 rows vertically!'
            : 'rowspan="2"는 세로로 2줄을 하나로 합쳐요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'col vs row',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'colspan merges left-right (↔); rowspan merges up-down (↕)!'
            : 'colspan은 가로(↔) 병합, rowspan은 세로(↕) 병합!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 4, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2300 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['S', 'P', 'A', 'N']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const merged = s1Phase >= 2;
    return (
      <SceneStage stageKey={`html-span-s1-${sceneCycleKey}`} gap={14}>
        <HtmlCodeBox lines={['<th colspan="2">Total</th>']} minWidth={300} />

        <div
          className="cm-card-rise"
          style={{
            width: '320px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '6px',
            padding: '10px',
            borderRadius: '14px',
            background: '#ffffff',
            border: '2.5px solid #2563eb',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            fontFamily: 'var(--font-mono)',
            fontWeight: 900,
          }}
        >
          {merged ? (
            <div
              className="cm-zoom-ring"
              style={{
                gridColumn: '1 / span 2',
                padding: '12px',
                borderRadius: '10px',
                background: '#2563eb',
                color: '#ffffff',
                textAlign: 'center',
                fontSize: '1.05rem',
              }}
            >
              ← Total (2 cols) →
            </div>
          ) : (
            <>
              <div
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  background: s1Phase >= 1 ? '#bfdbfe' : '#f1f5f9',
                  border: s1Phase >= 1 ? '2px dashed #2563eb' : '2px solid #cbd5e1',
                  textAlign: 'center',
                  color: '#1e3a8a',
                }}
              >
                Col 1
              </div>
              <div
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  background: s1Phase >= 1 ? '#bfdbfe' : '#f1f5f9',
                  border: s1Phase >= 1 ? '2px dashed #2563eb' : '2px solid #cbd5e1',
                  textAlign: 'center',
                  color: '#1e3a8a',
                }}
              >
                Col 2
              </div>
            </>
          )}
          <div style={{ padding: '10px', borderRadius: '8px', background: '#f8fafc', border: '1.5px solid #cbd5e1', textAlign: 'center', color: '#334155' }}>
            10
          </div>
          <div style={{ padding: '10px', borderRadius: '8px', background: '#f8fafc', border: '1.5px solid #cbd5e1', textAlign: 'center', color: '#334155' }}>
            20
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const merged = s2Phase >= 2;
    return (
      <SceneStage stageKey={`html-span-s2-${sceneCycleKey}`} gap={14}>
        <HtmlCodeBox lines={['<td rowspan="2">A</td>']} minWidth={280} />

        <div
          className="cm-card-rise"
          style={{
            width: '320px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gridTemplateRows: '1fr 1fr',
            gap: '6px',
            padding: '10px',
            borderRadius: '14px',
            background: '#ffffff',
            border: '2.5px solid #db2777',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            fontFamily: 'var(--font-mono)',
            fontWeight: 900,
          }}
        >
          {merged ? (
            <>
              <div
                className="cm-zoom-ring"
                style={{
                  gridRow: '1 / span 2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '10px',
                  background: '#db2777',
                  color: '#ffffff',
                  fontSize: '1.05rem',
                }}
              >
                ↕ A (2 rows)
              </div>
              <div style={{ padding: '10px', borderRadius: '8px', background: '#f8fafc', border: '1.5px solid #cbd5e1', textAlign: 'center', color: '#334155' }}>
                10
              </div>
              <div style={{ padding: '10px', borderRadius: '8px', background: '#f8fafc', border: '1.5px solid #cbd5e1', textAlign: 'center', color: '#334155' }}>
                20
              </div>
            </>
          ) : (
            <>
              <div
                style={{
                  padding: '10px',
                  borderRadius: '10px',
                  background: s2Phase >= 1 ? '#fbcfe8' : '#f1f5f9',
                  border: s2Phase >= 1 ? '2px dashed #db2777' : '2px solid #cbd5e1',
                  textAlign: 'center',
                  color: '#831843',
                }}
              >
                A
              </div>
              <div style={{ padding: '10px', borderRadius: '8px', background: '#f8fafc', border: '1.5px solid #cbd5e1', textAlign: 'center', color: '#334155' }}>
                10
              </div>
              <div
                style={{
                  padding: '10px',
                  borderRadius: '10px',
                  background: s2Phase >= 1 ? '#fbcfe8' : '#f1f5f9',
                  border: s2Phase >= 1 ? '2px dashed #db2777' : '2px solid #cbd5e1',
                  textAlign: 'center',
                  color: '#831843',
                }}
              >
                Row 2
              </div>
              <div style={{ padding: '10px', borderRadius: '8px', background: '#f8fafc', border: '1.5px solid #cbd5e1', textAlign: 'center', color: '#334155' }}>
                20
              </div>
            </>
          )}
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`html-span-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '16px', width: '100%', maxWidth: '600px' }}>
        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            background: '#ffffff',
            borderRadius: '16px',
            border: '2.5px solid #2563eb',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <StatusPill text='colspan="2"' bg="#2563eb" />
          <div style={{ width: '170px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 900 }}>
            <div style={{ gridColumn: '1 / span 2', padding: '8px', borderRadius: '7px', background: '#2563eb', color: '#ffffff', textAlign: 'center' }}>
              ← Total →
            </div>
            <div style={{ padding: '7px', borderRadius: '6px', background: '#f1f5f9', textAlign: 'center', color: '#334155' }}>10</div>
            <div style={{ padding: '7px', borderRadius: '6px', background: '#f1f5f9', textAlign: 'center', color: '#334155' }}>20</div>
          </div>
          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1e3a8a' }}>
            {isEn ? 'Horizontal merge (↔)' : '가로 ↔ 병합'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            flex: 1,
            background: '#ffffff',
            borderRadius: '16px',
            border: '2.5px solid #db2777',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
            opacity: s3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <StatusPill text='rowspan="2"' bg="#db2777" />
          <div style={{ width: '170px', display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '5px', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 900 }}>
            <div style={{ gridRow: '1 / span 2', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '7px', background: '#db2777', color: '#ffffff' }}>
              ↕ A
            </div>
            <div style={{ padding: '7px', borderRadius: '6px', background: '#f1f5f9', textAlign: 'center', color: '#334155' }}>10</div>
            <div style={{ padding: '7px', borderRadius: '6px', background: '#f1f5f9', textAlign: 'center', color: '#334155' }}>20</div>
          </div>
          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#831843' }}>
            {isEn ? 'Vertical merge (↕)' : '세로 ↕ 병합'}
          </div>
        </div>
      </div>
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 5. HtmlFormConceptScene (Lv.11: <form>, <input>, <label for>)
 * ─────────────────────────────────────────────────────────────────────────── */

export function HtmlFormConceptScene({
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
          badge: '<form>',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Group <label> and <input> inside a <form> card!'
            : '<form> 영역 안에 <label>과 <input>을 함께 담아요!',
        },
      },
      {
        bgColor: '#EDE9FE',
        transition: 'iris',
        irisColor: '#8b5cf6',
        mascot: {
          mood: 'happy',
          badge: 'for ↔ id',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Match for="mail" and id="mail": clicking label focuses input!'
            : 'for와 id 이름을 맞추면 라벨 클릭 시 입력창에 포커스돼요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'Form Link',
          badgeBg: '#16a34a',
          speech: isEn
            ? '<form> wraps inputs; <label for="x"> links to <input id="x">!'
            : '<form>으로 묶고, <label for="x"> ↔ <input id="x"> 연결!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 4, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2400 ? 1 : 2;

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
    return <KineticTitleStage tiles={['F', 'O', 'R', 'M']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`html-form-s1-${sceneCycleKey}`} gap={14}>
        <div
          className="cm-card-rise"
          style={{
            width: '430px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '3px solid #0284c7',
            padding: '16px 20px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', fontWeight: 900, color: '#0284c7' }}>
              &lt;form&gt;
            </span>
            <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#64748b' }}>
              {isEn ? 'Input group' : '입력 묶음 카드'}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 12px',
              borderRadius: '10px',
              background: '#f0f9ff',
              border: '1.5px solid #bae6fd',
              opacity: s1Phase >= 1 ? 1 : 0.15,
              transform: s1Phase >= 1 ? 'translateY(0)' : 'translateY(-6px)',
              transition: 'opacity 0.28s ease, transform 0.28s ease',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 800, color: '#0369a1' }}>
              &lt;label&gt;
            </span>
            <span style={{ fontSize: '0.98rem', fontWeight: 900, color: '#0f172a' }}>Email</span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
              opacity: s1Phase >= 2 ? 1 : 0.15,
              transform: s1Phase >= 2 ? 'translateY(0)' : 'translateY(6px)',
              transition: 'opacity 0.28s ease, transform 0.28s ease',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 800, color: '#7c3aed' }}>
              &lt;input type=&quot;text&quot;&gt;
            </span>
            <div
              style={{
                padding: '9px 12px',
                borderRadius: '10px',
                background: '#f8fafc',
                border: '2px solid #94a3b8',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.92rem',
                color: '#64748b',
              }}
            >
              ada@web.dev
            </div>
          </div>

          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', fontWeight: 900, color: '#0284c7' }}>
            &lt;/form&gt;
          </span>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const linked = s2Phase >= 1;
    const focused = s2Phase >= 2;
    return (
      <SceneStage stageKey={`html-form-s2-${sceneCycleKey}`} gap={12}>
        <HtmlCodeBox
          lines={['<label for="mail">Email</label>', '<input id="mail" type="text">']}
          minWidth={380}
          fontSize="0.92rem"
        />

        <div
          className="cm-card-rise"
          style={{
            width: '440px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid rgba(15,23,42,0.14)',
            padding: '16px 20px',
            boxShadow: '0 10px 22px rgba(15,23,42,0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <div
              className={linked && !focused ? 'cm-zoom-ring' : undefined}
              style={{
                padding: '8px 16px',
                borderRadius: '10px',
                background: linked ? '#ede9fe' : '#f1f5f9',
                border: linked ? '2.5px solid #7c3aed' : '2px solid #cbd5e1',
                fontWeight: 900,
                color: '#0f172a',
              }}
            >
              Email {linked ? '👆' : ''}
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 900, color: '#7c3aed' }}>
              for=&quot;mail&quot;
            </span>
          </div>

          <div
            style={{
              flex: 1,
              borderTop: linked ? '3px dashed #2563eb' : '2px dashed #cbd5e1',
              position: 'relative',
              textAlign: 'center',
              paddingTop: '4px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              fontWeight: 900,
              color: linked ? '#2563eb' : '#94a3b8',
            }}
          >
            {linked ? 'mail ──▶' : '···'}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <div
              className={focused ? 'cm-zoom-ring' : undefined}
              style={{
                width: '150px',
                padding: '9px 12px',
                borderRadius: '10px',
                background: focused ? '#eff6ff' : '#f8fafc',
                border: focused ? '3px solid #2563eb' : '2px solid #94a3b8',
                boxShadow: focused ? '0 0 0 5px rgba(37, 99, 235, 0.25)' : 'none',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.92rem',
                fontWeight: 800,
                color: focused ? '#1d4ed8' : '#64748b',
                transition: 'all 0.25s ease',
              }}
            >
              {focused ? 'ada|' : 'type here...'}
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 900, color: '#2563eb' }}>
              id=&quot;mail&quot;
            </span>
          </div>
        </div>

        {focused && <StatusPill text="FOCUS ON INPUT!" bg="#2563eb" pulse />}
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`html-form-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          width: '100%',
          maxWidth: '580px',
          background: '#ffffff',
          borderRadius: '18px',
          border: '3px solid #16a34a',
          padding: '16px 20px',
          boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '14px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <StatusPill text="<form>" bg="#0284c7" />
          <span style={{ fontSize: '0.92rem', fontWeight: 900, color: '#0f172a' }}>
            {isEn ? 'Groups user inputs together' : '사용자 입력 요소를 하나로 묶음'}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            borderRadius: '14px',
            background: '#f8fafc',
            border: '2px dashed #cbd5e1',
            opacity: s3Phase >= 1 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          <div
            style={{
              padding: '8px 14px',
              borderRadius: '10px',
              background: '#ede9fe',
              border: '2px solid #7c3aed',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.94rem',
              fontWeight: 900,
              color: '#5b21b6',
            }}
          >
            &lt;label <span style={{ background: '#fef08a', color: '#0f172a', padding: '1px 4px', borderRadius: '4px' }}>for=&quot;x&quot;</span>&gt;
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#16a34a' }}>↔</span>
          <div
            style={{
              padding: '8px 14px',
              borderRadius: '10px',
              background: '#dbeafe',
              border: '2px solid #2563eb',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.94rem',
              fontWeight: 900,
              color: '#1e40af',
            }}
          >
            &lt;input <span style={{ background: '#fef08a', color: '#0f172a', padding: '1px 4px', borderRadius: '4px' }}>id=&quot;x&quot;</span>&gt;
          </div>
        </div>

        <div
          style={{
            fontSize: '0.88rem',
            fontWeight: 800,
            color: '#166534',
            opacity: s3Phase >= 2 ? 1 : 0.35,
            transition: 'opacity 0.25s ease',
          }}
        >
          {isEn ? 'Same value ("x") connects label click to input focus!' : '같은 이름("x")으로 연결하면 라벨 클릭 시 입력창 포커스!'}
        </div>
      </div>
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 6. HtmlSemanticConceptScene (Lv.17: <header>, <nav>, <main>, <footer>)
 * ─────────────────────────────────────────────────────────────────────────── */

export function HtmlSemanticConceptScene({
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
        bgColor: '#F1F5F9',
        transition: 'diag',
        mascot: {
          mood: 'neutral',
          badge: '<div> × 4',
          badgeBg: '#64748b',
          speech: isEn
            ? 'All gray <div> boxes look identical — hard to tell roles!'
            : '<div>만 쌓으면 어느 구역이 어떤 역할인지 한눈에 알기 어려워요!',
        },
      },
      {
        bgColor: '#EDE9FE',
        transition: 'iris',
        irisColor: '#8b5cf6',
        mascot: {
          mood: 'happy',
          badge: 'Semantic',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Give each area a meaningful tag: header, nav, main, footer!'
            : '구역마다 의미 있는 시맨틱 태그를 붙이면 구조가 또렷해져요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'Layout Map',
          badgeBg: '#16a34a',
          speech: isEn
            ? '4 core semantic areas: <header>, <nav>, <main>, <footer>!'
            : '웹페이지 4대 시맨틱 구획: header · nav · main · footer!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 6, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2400 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(480);
    if (p === 2) sfx.pop(520);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['L', 'A', 'Y', 'O', 'U', 'T']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const boxes = [
      { id: 0, h: 36, show: true },
      { id: 1, h: 30, show: true },
      { id: 2, h: 68, show: s1Phase >= 1 },
      { id: 3, h: 32, show: s1Phase >= 1 },
    ];
    return (
      <SceneStage stageKey={`html-sem-s1-${sceneCycleKey}`} gap={12}>
        <BrowserFrame title="divs.html" width={360}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {boxes.map((b) => (
              <div
                key={b.id}
                style={{
                  height: `${b.h}px`,
                  borderRadius: '8px',
                  background: '#e2e8f0',
                  border: '2px dashed #94a3b8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 12px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.88rem',
                  fontWeight: 900,
                  color: '#475569',
                  opacity: b.show ? 1 : 0.15,
                  transition: 'opacity 0.28s ease',
                }}
              >
                <span>&lt;div&gt; ... &lt;/div&gt;</span>
                {s1Phase >= 2 && <span style={{ color: '#64748b' }}>?</span>}
              </div>
            ))}
          </div>
        </BrowserFrame>
      </SceneStage>
    );
  }

  const zones = [
    {
      tag: '<header>',
      roleKo: '상단 제목 · 로고',
      roleEn: 'Top banner & title',
      bg: '#fef3c7',
      border: '#d97706',
      color: '#92400e',
      h: 38,
      active: s2Phase >= 0,
    },
    {
      tag: '<nav>',
      roleKo: '메뉴 · 이동 링크',
      roleEn: 'Navigation menu',
      bg: '#e0f2fe',
      border: '#0284c7',
      color: '#075985',
      h: 32,
      active: s2Phase >= 0,
    },
    {
      tag: '<main>',
      roleKo: '핵심 본문 영역',
      roleEn: 'Main page content',
      bg: '#dcfce7',
      border: '#16a34a',
      color: '#166534',
      h: 68,
      active: s2Phase >= 1,
    },
    {
      tag: '<footer>',
      roleKo: '하단 저작권 · 정보',
      roleEn: 'Bottom info & links',
      bg: '#ede9fe',
      border: '#7c3aed',
      color: '#5b21b6',
      h: 34,
      active: s2Phase >= 2,
    },
  ];

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`html-sem-s2-${sceneCycleKey}`} gap={12}>
        <BrowserFrame title="semantic.html" width={400}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {zones.map((z) => (
              <div
                key={z.tag}
                style={{
                  height: `${z.h}px`,
                  borderRadius: '8px',
                  background: z.active ? z.bg : '#e2e8f0',
                  border: z.active ? `2.5px solid ${z.border}` : '2px dashed #94a3b8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 12px',
                  transition: 'all 0.3s ease',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.9rem',
                    fontWeight: 900,
                    color: z.active ? z.color : '#64748b',
                  }}
                >
                  {z.active ? z.tag : '<div>'}
                </span>
                {z.active && (
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: z.color }}>
                    {isEn ? z.roleEn : z.roleKo}
                  </span>
                )}
              </div>
            ))}
          </div>
        </BrowserFrame>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`html-sem-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '18px', width: '100%', maxWidth: '610px' }}>
        <BrowserFrame title="layout.html" width={250}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {zones.map((z) => (
              <div
                key={z.tag}
                style={{
                  height: `${Math.round(z.h * 0.85)}px`,
                  borderRadius: '7px',
                  background: z.bg,
                  border: `2px solid ${z.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 900,
                  color: z.color,
                }}
              >
                {z.tag}
              </div>
            ))}
          </div>
        </BrowserFrame>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {zones.map((z, idx) => (
            <div
              key={z.tag}
              className="cm-card-rise"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '7px 12px',
                borderRadius: '12px',
                background: '#ffffff',
                border: `2px solid ${z.border}`,
                boxShadow: '0 4px 12px rgba(15,23,42,0.08)',
                opacity: s3Phase >= (idx < 2 ? 0 : idx === 2 ? 1 : 2) ? 1 : 0.4,
                transition: 'opacity 0.25s ease',
              }}
            >
              <span
                style={{
                  minWidth: '86px',
                  textAlign: 'center',
                  padding: '3px 8px',
                  borderRadius: '999px',
                  background: z.border,
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                }}
              >
                {z.tag}
              </span>
              <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#1e293b' }}>
                {isEn ? z.roleEn : z.roleKo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SceneStage>
  );
}
