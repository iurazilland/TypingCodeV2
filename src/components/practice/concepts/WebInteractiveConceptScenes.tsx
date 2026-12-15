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
 * Lightweight JS syntax colorizer & compact interactive UI helpers
 * ─────────────────────────────────────────────────────────────────────────── */

const JS_KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'true', 'false',
  'null', 'document', 'window', 'localStorage', 'JSON',
]);

function renderJsLine(line: string, dark = false): React.ReactNode {
  const tokenRe = /('[^']*'|"[^"]*"|\b\d+\b|\b[A-Za-z_$][A-Za-z0-9_$]*\b|=>|[=+\-!<>|&?:.,;()[\]{}])/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = tokenRe.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const tok = match[0];
    let color = dark ? '#e2e8f0' : '#0f172a';
    let fontWeight: number | undefined;
    if (tok.startsWith("'") || tok.startsWith('"')) {
      color = dark ? '#fbbf24' : '#d97706';
      fontWeight = 700;
    } else if (/^\d+$/.test(tok)) {
      color = dark ? '#34d399' : '#059669';
      fontWeight = 800;
    } else if (JS_KEYWORDS.has(tok)) {
      color = dark ? '#60a5fa' : '#2563eb';
      fontWeight = 800;
    } else if (tok === '=>' || tok === '++' || tok === '!' || tok === '===') {
      color = dark ? '#f472b6' : '#db2777';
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
    parts.push(line.slice(lastIndex));
  }
  return parts;
}

function JsCodeBox({
  lines,
  dark = false,
  highlightLine = -1,
  minWidth = 280,
  fontSize = '0.88rem',
  label,
}: {
  lines: string[];
  dark?: boolean;
  highlightLine?: number;
  minWidth?: number;
  fontSize?: string;
  label?: string;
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
        boxShadow: '0 8px 20px rgba(15, 23, 42, 0.14)',
        padding: label ? '8px 14px 10px' : '10px 14px',
        fontFamily: 'var(--font-mono)',
        fontSize,
        fontWeight: 700,
        lineHeight: 1.5,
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
        const isHi = highlightLine === i;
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
            {renderJsLine(line, dark)}
          </div>
        );
      })}
    </div>
  );
}

function MiniBrowser({
  title = 'app.html',
  width = 280,
  reloading = false,
  children,
}: {
  title?: string;
  width?: number;
  reloading?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className="cm-card-rise"
      style={{
        width: `${width}px`,
        borderRadius: '14px',
        background: '#ffffff',
        border: reloading ? '2.5px solid #ef4444' : '2.5px solid rgba(15,23,42,0.16)',
        boxShadow: '0 10px 22px rgba(15, 23, 42, 0.14)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
          padding: '6px 10px',
          background: reloading ? '#fef2f2' : '#f1f5f9',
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
            color: reloading ? '#dc2626' : '#64748b',
          }}
        >
          {reloading ? 'RELOADING...' : title}
        </span>
      </div>
      <div style={{ padding: '10px 12px' }}>{children}</div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. InterClickStateConceptScene (Lv.1: Event -> State -> DOM loop)
 * ─────────────────────────────────────────────────────────────────────────── */

export function InterClickStateConceptScene({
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
          badge: 'click',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'A button click triggers the listener, updates state, then paints the DOM!'
            : '버튼을 클릭하면 리스너가 상태를 바꾸고 화면(DOM)을 갱신해요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: 'count++',
          badgeBg: '#d97706',
          speech: isEn
            ? 'Every click repeats the same 3-step cycle: Event -> State -> DOM!'
            : '클릭할 때마다 이벤트 → 상태 → 화면 3단계 루프가 반복돼요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'LOOP',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Event -> State -> DOM is the core loop of interactive web UI!'
            : 'Event → State → DOM! 모든 인터랙티브 UI의 핵심 3단계예요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2300 ? 1 : sceneLocalMs < 3500 ? 2 : 3;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : sceneLocalMs < 3300 ? 2 : 3;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2000 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(520);
    if (p === 2) sfx.pop(640);
    if (p === 3) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    if (p === 2) sfx.pop(640);
    if (p === 3) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['E', 'V', 'E', 'N', 'T']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const countVal = s1Phase >= 2 ? 1 : 0;
    const domVal = s1Phase >= 3 ? 1 : 0;
    const steps = [
      {
        title: '1. EVENT',
        code: "btn.addEventListener('click')",
        body: '+1 Click',
        accent: '#0284c7',
        active: s1Phase === 1,
        done: s1Phase > 1,
      },
      {
        title: '2. STATE',
        code: 'count++',
        body: `count = ${countVal}`,
        accent: '#d97706',
        active: s1Phase === 2,
        done: s1Phase > 2,
      },
      {
        title: '3. DOM',
        code: 'num.textContent = count',
        body: `<span>${domVal}</span>`,
        accent: '#16a34a',
        active: s1Phase === 3,
        done: false,
      },
    ];

    return (
      <SceneStage stageKey={`inter-click-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {steps.map((st, idx) => (
            <React.Fragment key={st.title}>
              <div
                className={st.active ? 'cm-zoom-ring' : 'cm-card-rise'}
                style={{
                  width: '188px',
                  borderRadius: '14px',
                  background: '#ffffff',
                  border: st.active
                    ? '3px solid #F4C427'
                    : st.done
                      ? `2.5px solid ${st.accent}`
                      : '2px solid rgba(15,23,42,0.14)',
                  boxShadow: st.active
                    ? '0 0 0 5px rgba(244,196,39,0.35), 0 10px 20px rgba(15,23,42,0.16)'
                    : '0 6px 14px rgba(15,23,42,0.1)',
                  overflow: 'hidden',
                  opacity: s1Phase === 0 && idx > 0 ? 0.55 : 1,
                  transition: 'all 0.25s ease',
                }}
              >
                <div
                  style={{
                    background: st.accent,
                    color: '#ffffff',
                    padding: '5px 10px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    fontWeight: 900,
                    textAlign: 'center',
                  }}
                >
                  {st.title}
                </div>
                <div style={{ padding: '10px 10px 12px', textAlign: 'center' }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.08rem',
                      fontWeight: 900,
                      color: '#0f172a',
                      marginBottom: '6px',
                    }}
                  >
                    {st.body}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      color: '#64748b',
                      background: '#f8fafc',
                      borderRadius: '6px',
                      padding: '3px 6px',
                    }}
                  >
                    {st.code}
                  </div>
                </div>
              </div>
              {idx < 2 && (
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '1.35rem',
                    fontWeight: 900,
                    color: s1Phase > idx ? '#0f172a' : '#94a3b8',
                  }}
                >
                  →
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        <StatusPill
          text={
            s1Phase === 0
              ? isEn
                ? 'Waiting for click...'
                : '버튼 클릭 대기 중...'
              : s1Phase === 1
                ? '1. click -> listener runs!'
                : s1Phase === 2
                  ? '2. count: 0 -> 1'
                  : '3. textContent updated -> 1'
          }
          bg={s1Phase === 3 ? '#16a34a' : s1Phase === 2 ? '#d97706' : '#0284c7'}
          pulse={s1Phase === 3}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const clicks = s2Phase;
    const hiLine = s2Phase === 0 ? -1 : s2Phase === 1 ? 1 : s2Phase === 2 ? 2 : 3;
    return (
      <SceneStage stageKey={`inter-click-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <MiniBrowser title="counter.html" width={225}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  color: '#64748b',
                }}
              >
                COUNT DISPLAY
              </div>
              <div
                key={`cnt-${clicks}`}
                className={clicks > 0 ? 'cm-bubble-pop' : undefined}
                style={{
                  width: '92px',
                  height: '52px',
                  borderRadius: '12px',
                  background: '#fef9c3',
                  border: '2.5px solid #eab308',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.7rem',
                  fontWeight: 900,
                  color: '#0f172a',
                }}
              >
                {clicks}
              </div>
              <div
                className={clicks > 0 ? 'cm-zoom-ring' : undefined}
                style={{
                  padding: '6px 20px',
                  borderRadius: '10px',
                  background: '#2563eb',
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.9rem',
                  fontWeight: 900,
                  boxShadow: '0 4px 10px rgba(37,99,235,0.32)',
                }}
              >
                +1 Click
              </div>
            </div>
          </MiniBrowser>

          <JsCodeBox
            dark
            label="app.js"
            minWidth={355}
            fontSize="0.82rem"
            highlightLine={hiLine}
            lines={[
              'let count = 0;',
              "btn.addEventListener('click', () => {",
              '  count++;',
              '  num.textContent = count;',
              '});',
            ]}
          />
        </div>

        <StatusPill
          text={`Click #${clicks}  |  state: ${clicks}  ->  DOM: "${clicks}"`}
          bg="#0f172a"
          color="#fef08a"
        />
      </SceneStage>
    );
  }

  // Scene 3: Positive summary card (Event -> State -> DOM)
  const cards = [
    {
      step: '1. Event',
      api: "addEventListener('click')",
      desc: isEn ? 'Detect user action' : '사용자 동작 감지',
      bg: '#eff6ff',
      border: '#3b82f6',
      accent: '#1d4ed8',
    },
    {
      step: '2. State',
      api: 'count++',
      desc: isEn ? 'Update JS data' : 'JS 상태 변수 갱신',
      bg: '#fffbeb',
      border: '#f59e0b',
      accent: '#b45309',
    },
    {
      step: '3. DOM',
      api: 'el.textContent = count',
      desc: isEn ? 'Reflect on screen' : '화면에 결과 반영',
      bg: '#f0fdf4',
      border: '#22c55e',
      accent: '#15803d',
    },
  ];

  return (
    <SceneStage stageKey={`inter-click-s3-${sceneCycleKey}`} gap={16}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {cards.map((c, idx) => (
          <React.Fragment key={c.step}>
            <div
              className="cm-card-rise"
              style={{
                width: '190px',
                borderRadius: '16px',
                background: c.bg,
                border: `2.5px solid ${c.border}`,
                boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
                padding: '14px 12px',
                textAlign: 'center',
                animationDelay: `${idx * 0.08}s`,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.96rem',
                  fontWeight: 900,
                  color: c.accent,
                  marginBottom: '8px',
                }}
              >
                {c.step}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  color: '#0f172a',
                  background: '#ffffff',
                  borderRadius: '8px',
                  padding: '6px 6px',
                  border: '1.5px solid rgba(15,23,42,0.08)',
                  marginBottom: '8px',
                }}
              >
                {c.api}
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155' }}>
                {c.desc}
              </div>
            </div>
            {idx < 2 && (
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.3rem', fontWeight: 900, color: '#15803d' }}>
                →
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      <StatusPill
        text={isEn ? 'Core Loop: Event -> State -> DOM' : '핵심 루프: Event → State → DOM'}
        bg="#16a34a"
        pulse={s3Phase >= 2}
      />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. InterTabPatternConceptScene (Lv.6: Tab switching with querySelectorAll + forEach)
 * ─────────────────────────────────────────────────────────────────────────── */

export function InterTabPatternConceptScene({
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
        bgColor: '#EDE9FE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'forEach',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'First clear .active from all tabs, then activate only the clicked one!'
            : '먼저 forEach로 모든 탭의 .active를 지우고, 클릭한 탭만 켜요!',
        },
      },
      {
        bgColor: '#E0F2FE',
        transition: 'iris',
        irisColor: '#0284c7',
        mascot: {
          mood: 'happy',
          badge: '.active',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Sync the matching panel with the same .active pattern!'
            : '대응하는 패널도 똑같이 초기화 후 선택 패널만 .active를 켜요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: '2-STEP',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Reset all -> Activate one! The classic tab UI pattern!'
            : '전체 초기화 → 선택만 활성화! 실무 탭 메뉴의 황금 공식이에요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 4, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2000 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(480);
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
    return <KineticTitleStage tiles={['T', 'A', 'B', 'S']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    // Phase 0: Tab 1 active; Phase 1: all cleared (forEach remove); Phase 2: Tab 2 active
    const activeTab = s1Phase === 0 ? 0 : s1Phase === 1 ? -1 : 1;
    const tabLabels = ['Tab 1', 'Tab 2', 'Tab 3'];

    return (
      <SceneStage stageKey={`inter-tab-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', gap: '12px' }}>
          {tabLabels.map((lbl, idx) => {
            const isOn = activeTab === idx;
            const isClearing = s1Phase === 1;
            return (
              <div
                key={lbl}
                className={isOn && s1Phase === 2 ? 'cm-zoom-ring' : undefined}
                style={{
                  width: '132px',
                  padding: '12px 10px',
                  borderRadius: '14px',
                  background: isOn ? '#7c3aed' : '#ffffff',
                  color: isOn ? '#ffffff' : '#64748b',
                  border: isOn
                    ? '3px solid #F4C427'
                    : isClearing
                      ? '2.5px dashed #94a3b8'
                      : '2px solid #cbd5e1',
                  boxShadow: isOn
                    ? '0 8px 18px rgba(124,58,237,0.3)'
                    : '0 4px 10px rgba(15,23,42,0.08)',
                  textAlign: 'center',
                  fontFamily: 'var(--font-mono)',
                  transition: 'all 0.25s ease',
                }}
              >
                <div style={{ fontSize: '0.96rem', fontWeight: 900 }}>{lbl}</div>
                <div
                  style={{
                    marginTop: '6px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: '999px',
                    display: 'inline-block',
                    background: isOn ? 'rgba(255,255,255,0.22)' : '#f1f5f9',
                    color: isOn ? '#fef08a' : '#94a3b8',
                  }}
                >
                  {isOn ? '.active' : 'off'}
                </div>
              </div>
            );
          })}
        </div>

        <JsCodeBox
          dark
          minWidth={470}
          fontSize="0.82rem"
          highlightLine={s1Phase === 1 ? 0 : s1Phase === 2 ? 1 : -1}
          lines={[
            "tabs.forEach(t => t.classList.remove('active'));",
            "clickedTab.classList.add('active');",
          ]}
        />

        <StatusPill
          text={
            s1Phase === 0
              ? isEn
                ? 'Click Tab 2!'
                : 'Tab 2 클릭!'
              : s1Phase === 1
                ? "Step 1: forEach -> remove('active')"
                : "Step 2: Tab 2 -> add('active')"
          }
          bg={s1Phase === 2 ? '#7c3aed' : s1Phase === 1 ? '#475569' : '#0284c7'}
          pulse={s1Phase === 2}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    // Sync tabs and panels: Phase 0 -> Tab 1, Phase 1 -> Tab 2, Phase 2 -> Tab 3
    const activeIdx = s2Phase;
    const tabs = ['Home', 'Docs', 'FAQ'];
    const panels = ['Panel 1: Welcome!', 'Panel 2: API Guide', 'Panel 3: Q & A'];

    return (
      <SceneStage stageKey={`inter-tab-s2-${sceneCycleKey}`} gap={14}>
        <MiniBrowser title="tabs-ui.html" width={460}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
            {tabs.map((t, idx) => {
              const on = idx === activeIdx;
              return (
                <div
                  key={t}
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    padding: '7px 8px',
                    borderRadius: '10px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.84rem',
                    fontWeight: 900,
                    background: on ? '#0284c7' : '#f1f5f9',
                    color: on ? '#ffffff' : '#64748b',
                    border: on ? '2px solid #0369a1' : '2px solid transparent',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {t} {on ? '★' : ''}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {panels.map((p, idx) => {
              const on = idx === activeIdx;
              return (
                <div
                  key={p}
                  className={on ? 'cm-bubble-pop' : undefined}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '10px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: on ? '#e0f2fe' : '#f8fafc',
                    color: on ? '#0c4a6e' : '#94a3b8',
                    border: on ? '2px solid #0284c7' : '1.5px dashed #cbd5e1',
                    opacity: on ? 1 : 0.52,
                    transition: 'all 0.25s ease',
                  }}
                >
                  <span>{p}</span>
                  <span style={{ fontSize: '0.7rem' }}>{on ? '.active (show)' : 'hidden'}</span>
                </div>
              );
            })}
          </div>
        </MiniBrowser>

        <StatusPill
          text={`tabs[${activeIdx}] + panels[${activeIdx}]  ->  .active`}
          bg="#0284c7"
        />
      </SceneStage>
    );
  }

  // Scene 3: 2-step summary card (Reset all -> Activate selected)
  return (
    <SceneStage stageKey={`inter-tab-s3-${sceneCycleKey}`} gap={16}>
      <div style={{ display: 'flex', alignItems: 'stretch', gap: '14px' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '275px',
            borderRadius: '16px',
            background: '#f8fafc',
            border: '2.5px solid #64748b',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 900, color: '#334155', marginBottom: '6px' }}>
            {isEn ? 'STEP 1. Reset All' : '1단계. 전체 초기화'}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              fontWeight: 800,
              background: '#0f172a',
              color: '#e2e8f0',
              borderRadius: '8px',
              padding: '8px 10px',
              marginBottom: '8px',
            }}
          >
            {renderJsLine("items.forEach(el =>", true)}
            <br />
            {renderJsLine("  el.classList.remove('active'));", true)}
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569' }}>
            {isEn ? 'Clear every tab & panel first' : '모든 탭·패널의 .active를 일괄 제거'}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 900, color: '#16a34a' }}>
          →
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '275px',
            borderRadius: '16px',
            background: '#f0fdf4',
            border: '2.5px solid #22c55e',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            animationDelay: '0.1s',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 900, color: '#15803d', marginBottom: '6px' }}>
            {isEn ? 'STEP 2. Activate Target' : '2단계. 선택만 활성화'}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              fontWeight: 800,
              background: '#0f172a',
              color: '#e2e8f0',
              borderRadius: '8px',
              padding: '8px 10px',
              marginBottom: '8px',
            }}
          >
            {renderJsLine("tab.classList.add('active');", true)}
            <br />
            {renderJsLine("panel.classList.add('active');", true)}
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#166534' }}>
            {isEn ? 'Light up only the clicked pair' : '클릭한 탭과 대응 패널만 점등'}
          </div>
        </div>
      </div>

      <StatusPill
        text={isEn ? 'Reset All (forEach) -> Activate Selected' : '전체 초기화 (forEach) → 선택만 활성화'}
        bg="#16a34a"
        pulse={s3Phase >= 2}
      />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. InterBubbleConceptScene (Lv.9: Event Bubbling, stopPropagation, contains)
 * ─────────────────────────────────────────────────────────────────────────── */

export function InterBubbleConceptScene({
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
          badge: 'BUBBLE',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'A click rises up like a bubble: button -> menu -> document!'
            : '클릭 이벤트는 거품처럼 button → menu → document로 위로 올라가요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: 'GUARD',
          badgeBg: '#d97706',
          speech: isEn
            ? 'Use stopPropagation() to block bubbling, or contains() to detect outside clicks!'
            : 'stopPropagation()으로 전파를 막거나, contains()로 바깥 클릭을 판별해요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'SUMMARY',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Bubbling goes up! Control it with stopPropagation() and contains()!'
            : '위로 올라가는 버블링! stopPropagation과 contains로 깔끔하게 제어해요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 6, metas);

  const s1Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2100 ? 1 : sceneLocalMs < 3200 ? 2 : 3;
  const s2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2000 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(480);
    if (p === 2) sfx.pop(600);
    if (p === 3) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['B', 'U', 'B', 'B', 'L', 'E']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const docActive = s1Phase >= 3;
    const menuActive = s1Phase >= 2;
    const btnActive = s1Phase >= 1;

    return (
      <SceneStage stageKey={`inter-bubble-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Nested DOM Layers */}
          <div
            style={{
              width: '320px',
              padding: '12px 14px',
              borderRadius: '16px',
              background: docActive ? '#dbeafe' : '#f8fafc',
              border: docActive ? '3px solid #2563eb' : '2px solid #94a3b8',
              transition: 'all 0.25s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 900, color: '#1d4ed8', marginBottom: '8px' }}>
              <span>document</span>
              <span>{docActive ? '3. REACHED ↑' : ''}</span>
            </div>

            <div
              style={{
                padding: '12px 14px',
                borderRadius: '12px',
                background: menuActive ? '#fef3c7' : '#ffffff',
                border: menuActive ? '3px solid #f59e0b' : '2px solid #cbd5e1',
                transition: 'all 0.25s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 900, color: '#b45309', marginBottom: '8px' }}>
                <span>div.menu</span>
                <span>{menuActive ? '2. BUBBLED ↑' : ''}</span>
              </div>

              <div
                className={s1Phase === 1 ? 'cm-zoom-ring' : undefined}
                style={{
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: btnActive ? '#2563eb' : '#e2e8f0',
                  color: btnActive ? '#ffffff' : '#334155',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.88rem',
                  fontWeight: 900,
                  textAlign: 'center',
                }}
              >
                button.btn {btnActive ? '(1. CLICK!)' : ''}
              </div>
            </div>
          </div>

          {/* Upward path indicator */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '170px' }}>
            {[
              { name: '3. document', on: docActive, bg: '#2563eb' },
              { name: '2. div.menu', on: menuActive, bg: '#d97706' },
              { name: '1. button.btn', on: btnActive, bg: '#0284c7' },
            ].map((item) => (
              <div
                key={item.name}
                className={item.on ? 'cm-bubble-pop' : undefined}
                style={{
                  padding: '7px 12px',
                  borderRadius: '10px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: 900,
                  background: item.on ? item.bg : '#ffffff',
                  color: item.on ? '#ffffff' : '#94a3b8',
                  border: item.on ? '2px solid rgba(255,255,255,0.4)' : '2px solid #cbd5e1',
                  textAlign: 'center',
                }}
              >
                {item.name}
              </div>
            ))}
          </div>
        </div>

        <StatusPill
          text={
            s1Phase === 0
              ? 'Click button.btn'
              : s1Phase === 1
                ? '1. button.btn clicked'
                : s1Phase === 2
                  ? '2. rises to div.menu'
                  : '3. rises to document!'
          }
          bg="#0284c7"
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const blocked = s2Phase >= 1;
    const outsideChecked = s2Phase >= 2;

    return (
      <SceneStage stageKey={`inter-bubble-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', gap: '14px', alignItems: 'stretch' }}>
          {/* Left: stopPropagation */}
          <div
            className="cm-card-rise"
            style={{
              width: '290px',
              borderRadius: '16px',
              background: '#ffffff',
              border: blocked ? '2.5px solid #f59e0b' : '2px solid #cbd5e1',
              padding: '12px 14px',
              boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 900, color: '#b45309', marginBottom: '8px' }}>
              A. e.stopPropagation()
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 800 }}>
              <div style={{ padding: '6px 10px', borderRadius: '8px', background: '#f1f5f9', color: '#94a3b8', textAlign: 'center' }}>
                document (not called)
              </div>
              <div
                className={blocked ? 'cm-bubble-pop' : undefined}
                style={{
                  padding: '5px 10px',
                  borderRadius: '8px',
                  background: blocked ? '#fef3c7' : '#f8fafc',
                  border: blocked ? '2px solid #f59e0b' : '1.5px dashed #cbd5e1',
                  color: '#b45309',
                  textAlign: 'center',
                }}
              >
                {blocked ? 'STOP! e.stopPropagation()' : '↑ bubble path'}
              </div>
              <div style={{ padding: '7px 10px', borderRadius: '8px', background: '#2563eb', color: '#ffffff', textAlign: 'center' }}>
                button.btn (click)
              </div>
            </div>
          </div>

          {/* Right: contains() outside click */}
          <div
            className="cm-card-rise"
            style={{
              width: '300px',
              borderRadius: '16px',
              background: '#ffffff',
              border: outsideChecked ? '2.5px solid #16a34a' : '2px solid #cbd5e1',
              padding: '12px 14px',
              boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 900, color: '#15803d', marginBottom: '8px' }}>
              B. menu.contains(e.target)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 800 }}>
              <div style={{ padding: '7px 10px', borderRadius: '8px', background: '#eff6ff', border: '1.5px solid #93c5fd', color: '#1d4ed8' }}>
                inside click → true (keep open)
              </div>
              <div
                className={outsideChecked ? 'cm-zoom-ring' : undefined}
                style={{
                  padding: '7px 10px',
                  borderRadius: '8px',
                  background: outsideChecked ? '#dcfce7' : '#f8fafc',
                  border: outsideChecked ? '2px solid #22c55e' : '1.5px solid #cbd5e1',
                  color: '#15803d',
                }}
              >
                outside click → false (close!)
              </div>
              <div style={{ fontSize: '0.7rem', color: '#475569', textAlign: 'center' }}>
                if (!menu.contains(e.target)) close();
              </div>
            </div>
          </div>
        </div>

        <StatusPill
          text={
            s2Phase === 0
              ? 'Control bubbling two ways'
              : s2Phase === 1
                ? 'stopPropagation() stops upward travel'
                : 'contains() detects outside clicks!'
          }
          bg={outsideChecked ? '#16a34a' : '#d97706'}
        />
      </SceneStage>
    );
  }

  // Scene 3: Bubbling path + stopPropagation vs contains summary card
  return (
    <SceneStage stageKey={`inter-bubble-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          padding: '8px 18px',
          borderRadius: '999px',
          background: '#0f172a',
          color: '#fef08a',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.86rem',
          fontWeight: 900,
        }}
      >
        Bubbling Path: button → menu → document
      </div>

      <div style={{ display: 'flex', gap: '14px' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '285px',
            borderRadius: '16px',
            background: '#fffbeb',
            border: '2.5px solid #f59e0b',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 900, color: '#b45309', marginBottom: '6px' }}>
            e.stopPropagation()
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155', marginBottom: '8px' }}>
            {isEn ? 'Stop event from reaching parents' : '부모 요소로 이벤트 전파 차단'}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 800, background: '#ffffff', padding: '6px 8px', borderRadius: '8px', color: '#0f172a' }}>
            btn -&gt; X (blocks document)
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '285px',
            borderRadius: '16px',
            background: '#f0fdf4',
            border: '2.5px solid #22c55e',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            animationDelay: '0.1s',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 900, color: '#15803d', marginBottom: '6px' }}>
            box.contains(e.target)
          </div>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#334155', marginBottom: '8px' }}>
            {isEn ? 'Check inside vs outside click' : '영역 안/바깥 클릭 안전 판별'}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 800, background: '#ffffff', padding: '6px 8px', borderRadius: '8px', color: '#0f172a' }}>
            !menu.contains(target) -&gt; close
          </div>
        </div>
      </div>

      <StatusPill
        text={isEn ? 'Bubbling + stopPropagation + contains' : '버블링 경로 + stopPropagation / contains'}
        bg="#16a34a"
        pulse={s3Phase >= 2}
      />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 4. InterSubmitConceptScene (Lv.12: form submit & e.preventDefault())
 * ─────────────────────────────────────────────────────────────────────────── */

export function InterSubmitConceptScene({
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
        bgColor: '#FEE2E2',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'submit',
          badgeBg: '#dc2626',
          speech: isEn
            ? 'Default form submit reloads the page! e.preventDefault() stops it!'
            : '기본 폼 제출은 페이지를 새로고침해요! e.preventDefault()로 막아줘요!',
        },
      },
      {
        bgColor: '#E0F2FE',
        transition: 'iris',
        irisColor: '#0284c7',
        mascot: {
          mood: 'happy',
          badge: 'CHECK',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Without reload, JS validates the input value cleanly right away!'
            : '새로고침 없이 JS가 입력값을 검사하고 바로 안내를 띄워줘요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'VALID',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'submit + e.preventDefault() -> JS validation! Smooth form UX!'
            : 'submit + e.preventDefault() → JS 검증! 매끄러운 폼 제어 공식이에요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 6, metas);

  const s1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2000 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.boing();
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={['S', 'U', 'B', 'M', 'I', 'T']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const defaultReload = s1Phase >= 1;
    const prevented = s1Phase >= 2;

    return (
      <SceneStage stageKey={`inter-submit-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'stretch' }}>
          {/* Left: Default Submit (Reloads!) */}
          <MiniBrowser title="default-form.html" width={270} reloading={defaultReload && !prevented}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 900, color: '#dc2626', marginBottom: '8px' }}>
              {isEn ? 'Default submit' : '기본 submit (방치)'}
            </div>
            <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
              <div style={{ flex: 1, padding: '5px 8px', borderRadius: '7px', border: '1.5px solid #cbd5e1', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: defaultReload ? '#94a3b8' : '#0f172a' }}>
                {defaultReload ? '(wiped!)' : 'alice'}
              </div>
              <div style={{ padding: '5px 10px', borderRadius: '7px', background: '#ef4444', color: '#ffffff', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 900 }}>
                Send
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 800, color: defaultReload ? '#dc2626' : '#64748b', textAlign: 'center', padding: '5px', borderRadius: '8px', background: defaultReload ? '#fef2f2' : '#f8fafc' }}>
              {defaultReload ? '↻ Page Reloaded!' : 'Click Send...'}
            </div>
          </MiniBrowser>

          {/* Right: With e.preventDefault() */}
          <MiniBrowser title="js-form.html" width={290}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 900, color: '#15803d', marginBottom: '8px' }}>
              e.preventDefault()
            </div>
            <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
              <div style={{ flex: 1, padding: '5px 8px', borderRadius: '7px', border: '1.5px solid #22c55e', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#0f172a', background: '#f0fdf4' }}>
                alice
              </div>
              <div style={{ padding: '5px 10px', borderRadius: '7px', background: '#16a34a', color: '#ffffff', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 900 }}>
                Send
              </div>
            </div>
            <div
              className={prevented ? 'cm-bubble-pop' : undefined}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                fontWeight: 900,
                color: prevented ? '#15803d' : '#64748b',
                textAlign: 'center',
                padding: '5px',
                borderRadius: '8px',
                background: prevented ? '#dcfce7' : '#f8fafc',
              }}
            >
              {prevented ? 'No Reload! Ready for JS' : 'Waiting...'}
            </div>
          </MiniBrowser>
        </div>

        <StatusPill
          text={
            s1Phase === 0
              ? 'Form submit event fires'
              : s1Phase === 1
                ? 'Default: Page reloads & state lost!'
                : 'e.preventDefault() -> Stay on page!'
          }
          bg={prevented ? '#16a34a' : '#dc2626'}
          pulse={prevented}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    // Phase 0: empty input; Phase 1: JS catches empty -> warn; Phase 2: valid 'alice' -> OK!
    const inputText = s2Phase < 2 ? '' : 'alice';
    const hiLine = s2Phase === 0 ? 1 : s2Phase === 1 ? 2 : 3;

    return (
      <SceneStage stageKey={`inter-submit-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <MiniBrowser title="validate.html" width={235}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 800, color: '#64748b', marginBottom: '4px' }}>
              USERNAME
            </div>
            <div
              style={{
                padding: '7px 10px',
                borderRadius: '8px',
                border: s2Phase === 1 ? '2px solid #f59e0b' : s2Phase === 2 ? '2px solid #22c55e' : '2px solid #cbd5e1',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.86rem',
                fontWeight: 800,
                color: inputText ? '#0f172a' : '#94a3b8',
                marginBottom: '8px',
              }}
            >
              {inputText || '(empty)'}
            </div>
            <div
              key={`msg-${s2Phase}`}
              className={s2Phase > 0 ? 'cm-bubble-pop' : undefined}
              style={{
                padding: '6px 8px',
                borderRadius: '8px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                fontWeight: 900,
                textAlign: 'center',
                background: s2Phase === 1 ? '#fef3c7' : s2Phase === 2 ? '#dcfce7' : '#f1f5f9',
                color: s2Phase === 1 ? '#b45309' : s2Phase === 2 ? '#15803d' : '#64748b',
              }}
            >
              {s2Phase === 0
                ? 'Submit clicked'
                : s2Phase === 1
                  ? 'Name required!'
                  : 'OK: Welcome, alice!'}
            </div>
          </MiniBrowser>

          <JsCodeBox
            dark
            label="form.js"
            minWidth={355}
            fontSize="0.8rem"
            highlightLine={hiLine}
            lines={[
              "form.addEventListener('submit', (e) => {",
              '  e.preventDefault();',
              "  if (!input.value.trim()) return warn();",
              "  showSuccess(input.value);",
              '});',
            ]}
          />
        </div>

        <StatusPill
          text={
            s2Phase === 0
              ? '1. e.preventDefault() stops reload'
              : s2Phase === 1
                ? '2. Empty value -> inline warning'
                : '3. Valid value -> submit success!'
          }
          bg={s2Phase === 2 ? '#16a34a' : '#0284c7'}
        />
      </SceneStage>
    );
  }

  // Scene 3: submit + e.preventDefault() -> JS validation summary card
  const flow = [
    { title: '1. submit', code: "form.addEventListener('submit')", bg: '#eff6ff', border: '#3b82f6', accent: '#1d4ed8' },
    { title: '2. Prevent', code: 'e.preventDefault()', bg: '#fffbeb', border: '#f59e0b', accent: '#b45309' },
    { title: '3. Validate', code: 'if (!val.trim()) ...', bg: '#f0fdf4', border: '#22c55e', accent: '#15803d' },
  ];

  return (
    <SceneStage stageKey={`inter-submit-s3-${sceneCycleKey}`} gap={16}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {flow.map((f, idx) => (
          <React.Fragment key={f.title}>
            <div
              className="cm-card-rise"
              style={{
                width: '190px',
                borderRadius: '16px',
                background: f.bg,
                border: `2.5px solid ${f.border}`,
                padding: '14px 12px',
                textAlign: 'center',
                boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
                animationDelay: `${idx * 0.08}s`,
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.94rem', fontWeight: 900, color: f.accent, marginBottom: '8px' }}>
                {f.title}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  background: '#ffffff',
                  color: '#0f172a',
                  borderRadius: '8px',
                  padding: '7px 6px',
                  border: '1.5px solid rgba(15,23,42,0.08)',
                }}
              >
                {f.code}
              </div>
            </div>
            {idx < 2 && (
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.3rem', fontWeight: 900, color: '#15803d' }}>
                →
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      <StatusPill
        text={isEn ? 'submit + preventDefault() -> Clean JS Validation' : 'submit + preventDefault() → 새로고침 없는 JS 검증'}
        bg="#16a34a"
        pulse={s3Phase >= 2}
      />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 5. InterDelegateConceptScene (Lv.16: Event Delegation & closest())
 * ─────────────────────────────────────────────────────────────────────────── */

export function InterDelegateConceptScene({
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
        bgColor: '#EDE9FE',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: '<ul>',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Attach ONE listener to parent <ul>! Even newly added items work!'
            : '부모 <ul>에 리스너 1개만 달면 동적 추가된 항목 클릭도 잡아요!',
        },
      },
      {
        bgColor: '#E0F2FE',
        transition: 'iris',
        irisColor: '#0284c7',
        mascot: {
          mood: 'happy',
          badge: 'closest()',
          badgeBg: '#0284c7',
          speech: isEn
            ? "e.target.closest('li') finds the clicked item's <li> and removes it!"
            : "e.target.closest('li')로 해당 항목 <li>를 찾아 깔끔히 삭제해요!",
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'DELEGATE',
          badgeBg: '#16a34a',
          speech: isEn
            ? '1 parent listener + closest() = clean event delegation!'
            : '부모 1곳 리스너 + closest()! 동적 리스트의 핵심 이벤트 위임이에요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 7, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2000 ? 1 : 2;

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
    return <KineticTitleStage tiles={['C', 'L', 'O', 'S', 'E', 'S', 'T']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    const added = s1Phase >= 1;
    const clickedNew = s1Phase >= 2;
    const items = added ? ['Item 1', 'Item 2', 'Item 3 (NEW)'] : ['Item 1', 'Item 2'];

    return (
      <SceneStage stageKey={`inter-del-s1-${sceneCycleKey}`} gap={14}>
        <div
          style={{
            width: '440px',
            borderRadius: '16px',
            background: '#ffffff',
            border: clickedNew ? '3px solid #7c3aed' : '2.5px solid #8b5cf6',
            boxShadow: clickedNew
              ? '0 0 0 5px rgba(139,92,246,0.28), 0 10px 22px rgba(15,23,42,0.14)'
              : '0 8px 18px rgba(15,23,42,0.12)',
            padding: '12px 14px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 900, color: '#6d28d9' }}>
              &lt;ul id=&quot;list&quot;&gt;
            </span>
            <span
              style={{
                padding: '3px 10px',
                borderRadius: '999px',
                background: '#7c3aed',
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                fontWeight: 900,
              }}
            >
              1 Listener HERE {clickedNew ? '← CAUGHT!' : ''}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {items.map((item, idx) => {
              const isNew = idx === 2;
              return (
                <div
                  key={item}
                  className={isNew ? 'cm-bubble-pop' : undefined}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '7px 12px',
                    borderRadius: '10px',
                    background: isNew ? '#f5f3ff' : '#f8fafc',
                    border: isNew ? '2px solid #8b5cf6' : '1.5px solid #e2e8f0',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    color: '#0f172a',
                  }}
                >
                  <span>&lt;li&gt; {item} &lt;/li&gt;</span>
                  <span
                    className={isNew && clickedNew ? 'cm-zoom-ring' : undefined}
                    style={{
                      padding: '3px 9px',
                      borderRadius: '7px',
                      background: isNew && clickedNew ? '#ef4444' : '#e2e8f0',
                      color: isNew && clickedNew ? '#ffffff' : '#475569',
                      fontSize: '0.74rem',
                      fontWeight: 900,
                    }}
                  >
                    [x]
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <StatusPill
          text={
            s1Phase === 0
              ? '<ul> has 1 click listener'
              : s1Phase === 1
                ? '+ Dynamically added Item 3'
                : 'Click [x] -> bubbles up to <ul>!'
          }
          bg="#7c3aed"
          pulse={clickedNew}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    // Phase 0: e.target is button.del; Phase 1: closest('li') highlights Item 3; Phase 2: Item 3 removed!
    const foundLi = s2Phase === 1;
    const removed = s2Phase >= 2;
    const visibleItems = removed ? ['Item 1', 'Item 2'] : ['Item 1', 'Item 2', 'Item 3'];

    return (
      <SceneStage stageKey={`inter-del-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '240px',
              borderRadius: '14px',
              background: '#ffffff',
              border: '2.5px solid #0284c7',
              padding: '10px 12px',
              boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 900, color: '#0369a1', marginBottom: '8px' }}>
              &lt;ul&gt; list
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {visibleItems.map((it, idx) => {
                const isTarget = idx === 2;
                return (
                  <div
                    key={it}
                    className={isTarget && foundLi ? 'cm-zoom-ring' : undefined}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '6px 10px',
                      borderRadius: '9px',
                      background: isTarget && foundLi ? '#fef3c7' : '#f8fafc',
                      border: isTarget && foundLi ? '2.5px solid #f59e0b' : '1.5px solid #cbd5e1',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      color: '#0f172a',
                    }}
                  >
                    <span>{it}</span>
                    <span style={{ padding: '2px 7px', borderRadius: '6px', background: isTarget ? '#ef4444' : '#e2e8f0', color: isTarget ? '#fff' : '#475569', fontSize: '0.7rem' }}>
                      x
                    </span>
                  </div>
                );
              })}
              {removed && (
                <div className="cm-bubble-pop" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 900, color: '#16a34a', textAlign: 'center', padding: '4px' }}>
                  Item 3 removed!
                </div>
              )}
            </div>
          </div>

          <JsCodeBox
            dark
            label="delegate.js"
            minWidth={365}
            fontSize="0.79rem"
            highlightLine={s2Phase === 0 ? 1 : s2Phase === 1 ? 2 : 3}
            lines={[
              "list.addEventListener('click', (e) => {",
              "  if (!e.target.matches('.del')) return;",
              "  const li = e.target.closest('li');",
              '  li.remove();',
              '});',
            ]}
          />
        </div>

        <StatusPill
          text={
            s2Phase === 0
              ? 'e.target -> button.del'
              : s2Phase === 1
                ? "e.target.closest('li') -> Item 3 <li>"
                : 'li.remove() -> cleanly deleted!'
          }
          bg={removed ? '#16a34a' : '#0284c7'}
        />
      </SceneStage>
    );
  }

  // Scene 3: Delegation summary card
  return (
    <SceneStage stageKey={`inter-del-s3-${sceneCycleKey}`} gap={16}>
      <div style={{ display: 'flex', gap: '14px' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '285px',
            borderRadius: '16px',
            background: '#f5f3ff',
            border: '2.5px solid #8b5cf6',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 900, color: '#6d28d9', marginBottom: '6px' }}>
            {isEn ? '1. Single Parent Listener' : '1. 부모 1곳에만 리스너'}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 800, background: '#ffffff', padding: '7px 9px', borderRadius: '8px', color: '#0f172a', marginBottom: '8px' }}>
            ul.addEventListener(&apos;click&apos;, ...)
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#475569' }}>
            {isEn ? 'Handles future dynamic items automatically' : '나중에 추가된 자식 항목도 자동 처리'}
          </div>
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '285px',
            borderRadius: '16px',
            background: '#f0fdf4',
            border: '2.5px solid #22c55e',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            animationDelay: '0.1s',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 900, color: '#15803d', marginBottom: '6px' }}>
            {isEn ? "2. Find Item with closest()" : "2. closest('li')로 항목 탐색"}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 800, background: '#ffffff', padding: '7px 9px', borderRadius: '8px', color: '#0f172a', marginBottom: '8px' }}>
            e.target.closest(&apos;li&apos;).remove()
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#166534' }}>
            {isEn ? 'Walks up from clicked button to its <li>' : '클릭된 버튼에서 가장 가까운 <li> 제어'}
          </div>
        </div>
      </div>

      <StatusPill
        text={isEn ? 'Event Delegation = Parent Listener + closest()' : '이벤트 위임 = 부모 리스너 1개 + closest()'}
        bg="#16a34a"
        pulse={s3Phase >= 2}
      />
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 6. InterStorageConceptScene (Lv.18: localStorage & JSON stringify / parse)
 * ─────────────────────────────────────────────────────────────────────────── */

export function InterStorageConceptScene({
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
          mood: 'happy',
          badge: 'SAVE',
          badgeBg: '#d97706',
          speech: isEn
            ? 'localStorage only stores strings! Pack arrays with JSON.stringify()!'
            : 'localStorage는 문자열만 저장해요! 배열을 JSON.stringify()로 포장해요!',
        },
      },
      {
        bgColor: '#E0F2FE',
        transition: 'iris',
        irisColor: '#0284c7',
        mascot: {
          mood: 'happy',
          badge: 'LOAD',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'After reload, read the string and unpack it back with JSON.parse()!'
            : '새로고침 후 문자열을 꺼내 JSON.parse()로 원래 배열로 복원해요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'JSON',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Save with stringify(), restore with parse()! Your data survives reloads!'
            : '저장은 stringify(), 복원은 parse()! 새로고침에도 데이터가 살아있어요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s3Phase = sceneLocalMs < 900 ? 0 : sceneLocalMs < 2000 ? 1 : 2;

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
    return <KineticTitleStage tiles={['S', 'T', 'O', 'R', 'E']} cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    // Save: JS Array -> JSON.stringify() -> localStorage
    return (
      <SceneStage stageKey={`inter-store-s1-${sceneCycleKey}`} gap={16}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            className="cm-card-rise"
            style={{
              width: '175px',
              borderRadius: '14px',
              background: '#ffffff',
              border: '2.5px solid #2563eb',
              padding: '12px 10px',
              textAlign: 'center',
              boxShadow: '0 6px 14px rgba(15,23,42,0.12)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 900, color: '#2563eb', marginBottom: '6px' }}>
              JS ARRAY
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', fontWeight: 900, color: '#0f172a' }}>
              [&apos;Buy&apos;, &apos;Run&apos;]
            </div>
          </div>

          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 900, color: '#b45309' }}>→</span>

          <div
            className={s1Phase === 1 ? 'cm-zoom-ring' : undefined}
            style={{
              width: '170px',
              borderRadius: '14px',
              background: s1Phase >= 1 ? '#f59e0b' : '#ffffff',
              color: s1Phase >= 1 ? '#ffffff' : '#64748b',
              border: '2.5px solid #d97706',
              padding: '12px 10px',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              boxShadow: '0 6px 14px rgba(15,23,42,0.12)',
            }}
          >
            <div style={{ fontSize: '0.78rem', fontWeight: 900 }}>JSON.stringify()</div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, marginTop: '4px', opacity: 0.92 }}>
              Array → String
            </div>
          </div>

          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 900, color: '#15803d' }}>→</span>

          <div
            className={s1Phase >= 2 ? 'cm-zoom-ring' : undefined}
            style={{
              width: '205px',
              borderRadius: '14px',
              background: '#0f172a',
              border: s1Phase >= 2 ? '3px solid #22c55e' : '2px solid #475569',
              padding: '10px 10px',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              boxShadow: '0 8px 18px rgba(15,23,42,0.2)',
            }}
          >
            <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#38bdf8', marginBottom: '5px' }}>
              localStorage[&apos;todos&apos;]
            </div>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: s1Phase >= 2 ? '#4ade80' : '#64748b' }}>
              {s1Phase >= 2 ? '\'["Buy","Run"]\'' : '(empty)'}
            </div>
          </div>
        </div>

        <JsCodeBox
          dark
          minWidth={480}
          fontSize="0.82rem"
          highlightLine={s1Phase >= 1 ? 0 : -1}
          lines={["localStorage.setItem('todos', JSON.stringify(todos));"]}
        />

        <StatusPill
          text={
            s1Phase === 0
              ? 'Array in JS memory'
              : s1Phase === 1
                ? 'Convert array to JSON string'
                : 'Saved safely in localStorage!'
          }
          bg={s1Phase >= 2 ? '#16a34a' : '#d97706'}
          pulse={s1Phase >= 2}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    // Reload & Restore: localStorage -> JSON.parse() -> JS Array
    return (
      <SceneStage stageKey={`inter-store-s2-${sceneCycleKey}`} gap={16}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            className="cm-card-rise"
            style={{
              width: '205px',
              borderRadius: '14px',
              background: '#0f172a',
              border: '2.5px solid #38bdf8',
              padding: '10px 10px',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              boxShadow: '0 8px 18px rgba(15,23,42,0.2)',
            }}
          >
            <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#38bdf8', marginBottom: '5px' }}>
              ↻ RELOADED · localStorage
            </div>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#fbbf24' }}>
              &apos;[&quot;Buy&quot;,&quot;Run&quot;]&apos;
            </div>
          </div>

          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 900, color: '#0284c7' }}>→</span>

          <div
            className={s2Phase === 1 ? 'cm-zoom-ring' : undefined}
            style={{
              width: '155px',
              borderRadius: '14px',
              background: s2Phase >= 1 ? '#0284c7' : '#ffffff',
              color: s2Phase >= 1 ? '#ffffff' : '#64748b',
              border: '2.5px solid #0369a1',
              padding: '12px 10px',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              boxShadow: '0 6px 14px rgba(15,23,42,0.12)',
            }}
          >
            <div style={{ fontSize: '0.78rem', fontWeight: 900 }}>JSON.parse()</div>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, marginTop: '4px', opacity: 0.92 }}>
              String → Array
            </div>
          </div>

          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 900, color: '#15803d' }}>→</span>

          <div
            className={s2Phase >= 2 ? 'cm-zoom-ring' : undefined}
            style={{
              width: '185px',
              borderRadius: '14px',
              background: s2Phase >= 2 ? '#f0fdf4' : '#ffffff',
              border: s2Phase >= 2 ? '3px solid #22c55e' : '2px solid #cbd5e1',
              padding: '12px 10px',
              textAlign: 'center',
              fontFamily: 'var(--font-mono)',
              boxShadow: '0 6px 14px rgba(15,23,42,0.12)',
            }}
          >
            <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#15803d', marginBottom: '6px' }}>
              RESTORED ARRAY
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 900, color: s2Phase >= 2 ? '#0f172a' : '#94a3b8' }}>
              {s2Phase >= 2 ? "['Buy', 'Run']" : '...'}
            </div>
          </div>
        </div>

        <JsCodeBox
          dark
          minWidth={480}
          fontSize="0.82rem"
          highlightLine={s2Phase >= 1 ? 0 : -1}
          lines={["const todos = JSON.parse(localStorage.getItem('todos')) || [];"]}
        />

        <StatusPill
          text={
            s2Phase === 0
              ? 'Page reloaded -> read saved string'
              : s2Phase === 1
                ? 'JSON.parse() unpacks string'
                : 'Array restored! Ready to render!'
          }
          bg={s2Phase >= 2 ? '#16a34a' : '#0284c7'}
          pulse={s2Phase >= 2}
        />
      </SceneStage>
    );
  }

  // Scene 3: Save (stringify) <-> Restore (parse) round-trip cheat sheet card
  return (
    <SceneStage stageKey={`inter-store-s3-${sceneCycleKey}`} gap={16}>
      <div style={{ display: 'flex', alignItems: 'stretch', gap: '14px' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '280px',
            borderRadius: '16px',
            background: '#fffbeb',
            border: '2.5px solid #f59e0b',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 900, color: '#b45309', marginBottom: '6px' }}>
            {isEn ? 'SAVE · stringify()' : '저장 · stringify()'}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 800, background: '#0f172a', color: '#e2e8f0', borderRadius: '8px', padding: '8px 10px', marginBottom: '8px' }}>
            {renderJsLine("localStorage.setItem('k',", true)}
            <br />
            {renderJsLine('  JSON.stringify(data));', true)}
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#78350f' }}>
            {isEn ? 'Object / Array -> JSON String' : '객체·배열 → 문자열로 변환해 저장'}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 900, color: '#16a34a' }}>
          ↔
        </div>

        <div
          className="cm-card-rise"
          style={{
            width: '280px',
            borderRadius: '16px',
            background: '#f0fdf4',
            border: '2.5px solid #22c55e',
            padding: '14px 16px',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
            animationDelay: '0.1s',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 900, color: '#15803d', marginBottom: '6px' }}>
            {isEn ? 'LOAD · parse()' : '복원 · parse()'}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 800, background: '#0f172a', color: '#e2e8f0', borderRadius: '8px', padding: '8px 10px', marginBottom: '8px' }}>
            {renderJsLine("const raw = localStorage.getItem('k');", true)}
            <br />
            {renderJsLine('const data = JSON.parse(raw) || [];', true)}
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#166534' }}>
            {isEn ? 'JSON String -> Object / Array' : '문자열 → 원래 객체·배열로 복원'}
          </div>
        </div>
      </div>

      <StatusPill
        text={isEn ? 'Save: stringify()  <->  Load: parse()' : '저장: stringify()  ↔  복원: parse()'}
        bg="#16a34a"
        pulse={s3Phase >= 2}
      />
    </SceneStage>
  );
}
