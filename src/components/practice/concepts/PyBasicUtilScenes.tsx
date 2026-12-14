'use client';

import React, { useMemo } from 'react';
import type { ConceptSceneState } from './registry';
import {
  type ConceptSceneProps,
  KineticTitleStage,
  SceneStage,
  CodeCard,
  TerminalBox,
  MemoryBox,
  StatusPill,
  useSceneEntry,
  usePhaseSfx,
} from './ConceptScenePrimitives';

/* ─────────────────────────────────────────────────────────────────────────────
 * 1. StrJoinConceptScene (Lv.96: .join() & .split() roundtrip)
 * ─────────────────────────────────────────────────────────────────────────── */

export function StrJoinConceptScene({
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
          badge: '.join()',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Glue list strings together with a separator!'
            : '구분자를 접착제처럼 끼워 한 문자열로 합쳐요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'iris',
        irisColor: '#22c55e',
        mascot: {
          mood: 'happy',
          badge: 'split ↔ join',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'split() breaks a string; join() puts it back!'
            : 'split()으로 쪼개고, join()으로 다시 합쳐요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'split ↔ join',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'split() turns text to list, join() turns list to text!'
            : 'split()은 쪼개서 리스트로, join()은 묶어서 문자열로!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs < 950 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2600 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    if (p === 2) sfx.ding([523, 659]);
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
    return (
      <KineticTitleStage
        tiles={['J', 'O', 'I', 'N']}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    const items = ['"a"', '"b"', '"c"'];
    return (
      <SceneStage stageKey={`join-s1-${sceneCycleKey}`} gap={14}>
        <CodeCard lines={['"-".join(["a", "b", "c"])']} minWidth={300} fontSize="1.02rem" />

        <div style={{ display: 'flex', alignItems: 'center', gap: s1Phase >= 2 ? '0px' : '10px', transition: 'gap 0.3s ease' }}>
          {items.map((item, idx) => (
            <React.Fragment key={item}>
              <div
                className="cm-bubble-pop"
                style={{
                  padding: '8px 16px',
                  borderRadius: s1Phase >= 2 ? '8px' : '12px',
                  background: '#ffffff',
                  border: '2.5px solid #0284c7',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.1rem',
                  fontWeight: 900,
                  color: '#0f172a',
                  boxShadow: '0 6px 14px rgba(15,23,42,0.12)',
                }}
              >
                {item}
              </div>
              {idx < items.length - 1 && s1Phase >= 1 && (
                <StatusPill text='"-"' bg="#f59e0b" color="#0f172a" pulse={s1Phase === 1} />
              )}
            </React.Fragment>
          ))}
        </div>

        {s1Phase >= 2 && <TerminalBox lines={['"a-b-c"']} title="RESULT" minWidth={200} />}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`join-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <MemoryBox label="str" value='"a,b,c"' accent="#0284c7" active={s2Phase === 0 || s2Phase === 2} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ opacity: s2Phase >= 1 ? 1 : 0.25, transition: 'opacity 0.25s ease' }}>
              <StatusPill text='.split(",") →' bg="#16a34a" pulse={s2Phase === 1} />
            </div>
            <div style={{ opacity: s2Phase >= 2 ? 1 : 0.25, transition: 'opacity 0.25s ease' }}>
              <StatusPill text='← ",".join()' bg="#7c3aed" pulse={s2Phase === 2} />
            </div>
          </div>

          <MemoryBox
            label="list"
            value='["a", "b", "c"]'
            accent="#16a34a"
            active={s2Phase === 1}
            dim={s2Phase === 0}
          />
        </div>

        <CodeCard
          lines={['parts = "a,b,c".split(",")', 'text = ",".join(parts)']}
          highlightLine={s2Phase === 1 ? 0 : s2Phase === 2 ? 1 : -1}
          minWidth={330}
          fontSize="0.96rem"
        />
      </SceneStage>
    );
  }

  // Scene 3: Bidirectional split <-> join summary card
  return (
    <SceneStage stageKey={`join-s3-${sceneCycleKey}`} gap={14}>
      <div
        className="cm-card-rise"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          padding: '18px 22px',
          borderRadius: '20px',
          background: '#ffffff',
          border: '3px solid #16a34a',
          boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
        }}
      >
        <MemoryBox
          label="str"
          value='"a-b-c"'
          accent="#0284c7"
          active={s3Phase >= 2}
        />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', minWidth: '188px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', width: '100%' }}>
            <StatusPill text='.split("-")' bg="#16a34a" color="#ffffff" pulse={s3Phase === 1} />
            <svg width="176" height="18" viewBox="0 0 176 18" style={{ display: 'block' }}>
              <line x1="8" y1="9" x2="160" y2="9" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
              <polygon points="170,9 156,2 156,16" fill="#16a34a" />
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', width: '100%' }}>
            <svg width="176" height="18" viewBox="0 0 176 18" style={{ display: 'block' }}>
              <line x1="16" y1="9" x2="168" y2="9" stroke="#7c3aed" strokeWidth="3.5" strokeLinecap="round" />
              <polygon points="6,9 20,2 20,16" fill="#7c3aed" />
            </svg>
            <StatusPill text='"-".join(...)' bg="#7c3aed" color="#ffffff" pulse={s3Phase === 2} />
          </div>
        </div>

        <MemoryBox
          label="list"
          value='["a", "b", "c"]'
          accent="#7c3aed"
          active={s3Phase >= 1}
        />
      </div>

      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        <StatusPill text='str  ->  .split("-")  ->  list' bg="#0f172a" color="#4ade80" />
        <StatusPill text='list  ->  "-".join()  ->  str' bg="#0f172a" color="#c4b5fd" />
      </div>
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 2. FStringSpecConceptScene (Lv.99: f-string format specifiers)
 * ─────────────────────────────────────────────────────────────────────────── */

export function FStringSpecConceptScene({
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
          badge: ':.2f',
          badgeBg: '#7c3aed',
          speech: isEn
            ? ':.2f rounds a float to 2 decimal places!'
            : ':.2f 필터로 소수 둘째 자리까지 깔끔하게 반올림!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: ':,',
          badgeBg: '#d97706',
          speech: isEn
            ? ':, inserts thousand-separator commas!'
            : ':, 필터를 거치면 천 단위 콤마가 자동으로 붙어요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'f"{x:...}"',
          badgeBg: '#0284c7',
          speech: isEn
            ? ':.2f decimals · :, commas · :03d zero-pad!'
            : ':.2f 소수점 · :, 콤마 · :03d 0채움, 서식 3대장!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 4, metas);

  const s1Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2300 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2300 ? 1 : 2;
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
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={['S', 'P', 'E', 'C']}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`fspec-s1-${sceneCycleKey}`} gap={14}>
        <CodeCard lines={['pi = 3.14159', 'print(f"{pi:.2f}")']} highlightLine={s1Phase >= 1 ? 1 : 0} minWidth={290} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <MemoryBox label="pi" value="3.14159" accent="#64748b" active={s1Phase === 0} />
          <StatusPill text=":.2f →" bg={s1Phase >= 1 ? '#7c3aed' : '#94a3b8'} pulse={s1Phase === 1} />
          {s1Phase >= 2 ? (
            <TerminalBox lines={['"3.14"']} title="OUTPUT" minWidth={140} />
          ) : (
            <MemoryBox label="result" value="..." accent="#7c3aed" dim />
          )}
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`fspec-s2-${sceneCycleKey}`} gap={14}>
        <CodeCard lines={['price = 12000', 'print(f"{price:,}")']} highlightLine={s2Phase >= 1 ? 1 : 0} minWidth={290} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <MemoryBox label="price" value="12000" accent="#64748b" active={s2Phase === 0} />
          <StatusPill text=":, →" bg={s2Phase >= 1 ? '#d97706' : '#94a3b8'} pulse={s2Phase === 1} />
          {s2Phase >= 2 ? (
            <TerminalBox lines={['"12,000"']} title="OUTPUT" minWidth={150} />
          ) : (
            <MemoryBox label="result" value="..." accent="#d97706" dim />
          )}
        </div>
      </SceneStage>
    );
  }

  // Scene 3: 3-column f-string format cheatsheet summary cards
  const specs = [
    {
      spec: ':.2f',
      label: isEn ? '2 DECIMALS' : '소수 둘째 자리',
      code: 'f"{3.1415:.2f}"',
      output: '"3.14"',
      accent: '#7c3aed',
      tagBg: '#ede9fe',
    },
    {
      spec: ':,',
      label: isEn ? 'COMMAS' : '천 단위 콤마',
      code: 'f"{12000:,}"',
      output: '"12,000"',
      accent: '#d97706',
      tagBg: '#fef3c7',
    },
    {
      spec: ':03d',
      label: isEn ? 'ZERO-PAD' : '0 채움 3자리',
      code: 'f"{7:03d}"',
      output: '"007"',
      accent: '#0284c7',
      tagBg: '#e0f2fe',
    },
  ];

  return (
    <SceneStage stageKey={`fspec-s3-${sceneCycleKey}`} gap={12}>
      <div style={{ display: 'flex', gap: '12px', width: '100%', justifyContent: 'center' }}>
        {specs.map((item, idx) => (
          <div
            key={item.spec}
            className={s3Phase >= 2 && idx === 2 ? 'cm-zoom-ring' : 'cm-card-rise'}
            style={{
              width: '206px',
              borderRadius: '16px',
              background: '#ffffff',
              border: `3px solid ${item.accent}`,
              padding: '12px 12px 14px',
              boxShadow: '0 8px 20px rgba(15,23,42,0.14)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '9px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.96rem',
                  fontWeight: 900,
                  color: '#ffffff',
                  background: item.accent,
                  padding: '2px 9px',
                  borderRadius: '999px',
                }}
              >
                {item.spec}
              </span>
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 900,
                  color: item.accent,
                  background: item.tagBg,
                  padding: '2px 7px',
                  borderRadius: '999px',
                }}
              >
                {item.label}
              </span>
            </div>

            <div
              style={{
                width: '100%',
                textAlign: 'center',
                padding: '9px 6px',
                borderRadius: '10px',
                background: '#f8fafc',
                border: '1.5px solid #e2e8f0',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.86rem',
                fontWeight: 800,
                color: '#0f172a',
              }}
            >
              {item.code}
            </div>

            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 900, color: item.accent, lineHeight: 1 }}>
              ↓
            </div>

            <div
              style={{
                width: '100%',
                textAlign: 'center',
                padding: '7px 8px',
                borderRadius: '10px',
                background: '#0f172a',
                color: '#4ade80',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.96rem',
                fontWeight: 900,
              }}
            >
              {item.output}
            </div>
          </div>
        ))}
      </div>
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 3. BuiltinMapConceptScene (Lv.103: map() batch transform)
 * ─────────────────────────────────────────────────────────────────────────── */

export function BuiltinMapConceptScene({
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
          badge: 'map()',
          badgeBg: '#0284c7',
          speech: isEn
            ? 'Each item passes through the int() tunnel!'
            : '원소마다 int() 변환 터널을 차례로 통과해요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'happy',
          badge: 'list(map())',
          badgeBg: '#d97706',
          speech: isEn
            ? 'Wrap with list() to see the final list!'
            : 'list()로 감싸야 최종 리스트로 완성돼요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'input + map',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Split input text, then map(int) in one line!'
            : 'split() 후 map(int)로 두 숫자를 한 번에 받아요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 4, metas);

  const s1Phase = sceneLocalMs < 800 ? 0 : sceneLocalMs < 1600 ? 1 : sceneLocalMs < 2400 ? 2 : 3;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2100 ? 1 : sceneLocalMs < 3200 ? 2 : 3;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(500);
    if (p === 2) sfx.pop(580);
    if (p === 3) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    if (p === 2) sfx.pop(620);
    if (p === 3) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={['M', 'A', 'P']}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    const raw = ['"1"', '"2"', '"3"'];
    const converted = ['1', '2', '3'];
    return (
      <SceneStage stageKey={`map-s1-${sceneCycleKey}`} gap={14}>
        <CodeCard lines={['map(int, ["1", "2", "3"])']} minWidth={300} fontSize="1.02rem" />

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            {raw.map((v, i) => (
              <div
                key={v}
                style={{
                  padding: '8px 12px',
                  borderRadius: '10px',
                  background: '#ffffff',
                  border: '2px solid #d97706',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 900,
                  color: '#d97706',
                  opacity: s1Phase > i ? 0.35 : 1,
                  transition: 'opacity 0.25s ease',
                }}
              >
                {v}
              </div>
            ))}
          </div>

          <StatusPill text="int() →" bg="#0284c7" pulse={s1Phase >= 1 && s1Phase <= 3} />

          <div style={{ display: 'flex', gap: '8px' }}>
            {converted.map((v, i) => (
              <div
                key={v}
                className={s1Phase > i ? 'cm-bubble-pop' : undefined}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: s1Phase > i ? '#059669' : 'rgba(15,23,42,0.08)',
                  color: s1Phase > i ? '#ffffff' : '#94a3b8',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.1rem',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {s1Phase > i ? v : '?'}
              </div>
            ))}
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`map-s2-${sceneCycleKey}`} gap={14}>
        <CodeCard
          lines={[
            'm = map(int, ["1", "2", "3"])',
            'nums = list(m)',
          ]}
          highlightLine={s2Phase === 0 ? 0 : 1}
          minWidth={340}
          fontSize="0.98rem"
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <MemoryBox label="m" value="<map object>" accent="#d97706" active={s2Phase === 0} />
          {s2Phase >= 1 && <StatusPill text="list() →" bg="#2563eb" pulse={s2Phase === 1} />}
          {s2Phase >= 2 && <TerminalBox lines={['[1, 2, 3]']} title="nums" minWidth={150} />}
        </div>
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`map-s3-${sceneCycleKey}`} gap={12}>
      <CodeCard lines={['a, b = map(int, input().split())']} minWidth={380} fontSize="0.98rem" />

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <MemoryBox label="input()" value='"10 20"' accent="#64748b" active={s3Phase === 0} />
        {s3Phase >= 1 && <StatusPill text=".split() →" bg="#0284c7" pulse={s3Phase === 1} />}
        {s3Phase >= 1 && (
          <MemoryBox label="str list" value='["10", "20"]' accent="#d97706" active={s3Phase === 1} />
        )}
        {s3Phase >= 2 && <StatusPill text="map(int) →" bg="#16a34a" pulse={s3Phase === 2} />}
      </div>

      {s3Phase >= 3 && (
        <div style={{ display: 'flex', gap: '16px' }}>
          <MemoryBox label="a" value="10" accent="#16a34a" active />
          <MemoryBox label="b" value="20" accent="#16a34a" active />
        </div>
      )}
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 4. BuiltinZipConceptScene (Lv.105: zip() parallel pairing)
 * ─────────────────────────────────────────────────────────────────────────── */

export function BuiltinZipConceptScene({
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
          badge: 'zip()',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'zip() pairs items at the same index like a zipper!'
            : '두 리스트의 같은 위치 원소를 지퍼처럼 짝지어요!',
        },
      },
      {
        bgColor: '#FEF3C7',
        transition: 'iris',
        irisColor: '#f59e0b',
        mascot: {
          mood: 'neutral',
          badge: 'short cut',
          badgeBg: '#d97706',
          speech: isEn
            ? 'If lengths differ, zip() stops at the shorter list!'
            : '길이가 다르면 짧은 리스트에 맞춰 남는 값은 잘려요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'dict(zip())',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Wrap zip(keys, vals) with dict() to build a dict!'
            : 'dict(zip(keys, vals))로 딕셔너리를 한 번에 만들어요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 4, metas);

  const s1Phase = sceneLocalMs < 800 ? 0 : sceneLocalMs < 1600 ? 1 : sceneLocalMs < 2400 ? 2 : 3;
  const s2Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2300 ? 1 : 2;
  const s3Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2300 ? 1 : 2;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(500);
    if (p === 2) sfx.pop(580);
    if (p === 3) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.boing();
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={['Z', 'I', 'P']}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    const names = ['"A"', '"B"', '"C"'];
    const scores = ['90', '80', '70'];
    return (
      <SceneStage stageKey={`zip-s1-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', gap: '16px' }}>
          {names.map((n, i) => {
            const zipped = s1Phase > i;
            return (
              <div
                key={n}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: zipped ? '4px' : '12px',
                  padding: '8px 12px',
                  borderRadius: '14px',
                  background: zipped ? 'rgba(124, 58, 237, 0.14)' : 'transparent',
                  border: zipped ? '2.5px solid #7c3aed' : '2.5px dashed rgba(15,23,42,0.16)',
                  transition: 'all 0.28s ease',
                }}
              >
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: '8px',
                    background: '#ffffff',
                    border: '2px solid #2563eb',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 900,
                    color: '#0f172a',
                  }}
                >
                  {n}
                </span>
                <span style={{ fontSize: '0.85rem', fontWeight: 900, color: '#7c3aed' }}>
                  {zipped ? '⛓' : '↓'}
                </span>
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: '8px',
                    background: '#ffffff',
                    border: '2px solid #059669',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 900,
                    color: '#0f172a',
                  }}
                >
                  {scores[i]}
                </span>
              </div>
            );
          })}
        </div>

        <TerminalBox
          lines={[
            `[${names
              .slice(0, s1Phase)
              .map((n, i) => `(${n}, ${scores[i]})`)
              .join(', ')}]`,
          ]}
          title="list(zip(...))"
          minWidth={320}
        />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`zip-s2-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
          <MemoryBox label="idx 0" value='("A", 90)' accent="#16a34a" active={s2Phase >= 1} />
          <MemoryBox label="idx 1" value='("B", 80)' accent="#16a34a" active={s2Phase >= 1} />
          <MemoryBox
            label="idx 2"
            value='"C" + ?'
            accent="#dc2626"
            dim={s2Phase >= 1}
            shake={s2Phase === 1}
            badge={s2Phase >= 1 ? 'CUT' : undefined}
          />
        </div>

        {s2Phase >= 2 && (
          <TerminalBox lines={['[("A", 90), ("B", 80)]']} title="RESULT (LEN 2)" minWidth={280} />
        )}
      </SceneStage>
    );
  }

  return (
    <SceneStage stageKey={`zip-s3-${sceneCycleKey}`} gap={12}>
      <CodeCard
        lines={[
          'keys = ["A", "B"]',
          'vals = [90, 80]',
          'score = dict(zip(keys, vals))',
        ]}
        highlightLine={s3Phase === 0 ? 0 : s3Phase === 1 ? 2 : 2}
        minWidth={340}
        fontSize="0.96rem"
      />

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {s3Phase >= 1 && <StatusPill text='zip → ("A",90), ("B",80)' bg="#7c3aed" pulse={s3Phase === 1} />}
        {s3Phase >= 2 && <TerminalBox lines={['{"A": 90, "B": 80}']} title="dict" minWidth={200} />}
      </div>
    </SceneStage>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 * 5. ArgsLambdaConceptScene (Lv.107: *args / **kwargs & lambda)
 * ─────────────────────────────────────────────────────────────────────────── */

export function ArgsLambdaConceptScene({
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
          badge: '*args / **kw',
          badgeBg: '#0284c7',
          speech: isEn
            ? '*args packs values into a tuple; **kwargs into a dict!'
            : '*args는 튜플 주머니로, **kwargs는 딕셔너리로 모여요!',
        },
      },
      {
        bgColor: '#EDE9FE',
        transition: 'iris',
        irisColor: '#8b5cf6',
        mascot: {
          mood: 'happy',
          badge: 'lambda',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Compress a simple def into a one-line lambda!'
            : '짧은 def 함수를 한 줄 lambda로 압축할 수 있어요!',
        },
      },
      {
        bgColor: '#DCFCE7',
        transition: 'diag',
        mascot: {
          mood: 'happy',
          badge: 'sorted(key=)',
          badgeBg: '#16a34a',
          speech: isEn
            ? 'Use lambda as key= to pick what sorted() compares!'
            : 'sorted()의 key=lambda로 정렬 기준 값을 콕 집어요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 6, metas);

  const s1Phase = sceneLocalMs < 1000 ? 0 : sceneLocalMs < 2300 ? 1 : 2;
  const s2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2400 ? 1 : 2;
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
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={['L', 'A', 'M', 'B', 'D', 'A']}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`args-s1-${sceneCycleKey}`} gap={14}>
        <CodeCard lines={['fn(1, 2, 3, k=4, m=5)']} minWidth={300} fontSize="1.02rem" />

        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <MemoryBox
            label="*args (tuple)"
            value="(1, 2, 3)"
            accent="#0284c7"
            active={s1Phase === 1}
            dim={s1Phase === 0}
          />
          <MemoryBox
            label="**kwargs (dict)"
            value='{"k": 4, "m": 5}'
            accent="#7c3aed"
            active={s1Phase === 2}
            dim={s1Phase < 2}
          />
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`args-s2-${sceneCycleKey}`} gap={12}>
        <CodeCard
          label="def"
          lines={['def add(x):', '    return x + 1']}
          minWidth={280}
          fontSize="0.98rem"
        />

        {s2Phase >= 1 && <StatusPill text="↓ 1-line lambda" bg="#7c3aed" pulse={s2Phase === 1} />}

        {s2Phase >= 1 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <CodeCard lines={['add = lambda x: x + 1']} minWidth={280} fontSize="0.98rem" />
            {s2Phase >= 2 && <StatusPill text="add(5) → 6" bg="#16a34a" pulse />}
          </div>
        )}
      </SceneStage>
    );
  }

  const unsorted = [
    { item: '("b", 2)', k: '2' },
    { item: '("a", 1)', k: '1' },
    { item: '("c", 3)', k: '3' },
  ];
  const ordered = s3Phase >= 2 ? [unsorted[1], unsorted[0], unsorted[2]] : unsorted;

  return (
    <SceneStage stageKey={`args-s3-${sceneCycleKey}`} gap={14}>
      <CodeCard
        lines={['sorted(items, key=lambda x: x[1])']}
        highlightLine={s3Phase >= 1 ? 0 : -1}
        minWidth={370}
        fontSize="0.96rem"
      />

      <div style={{ display: 'flex', gap: '14px' }}>
        {ordered.map((entry) => (
          <MemoryBox
            key={entry.item}
            label={s3Phase >= 1 ? `key = ${entry.k}` : 'item'}
            value={entry.item}
            accent={s3Phase >= 2 ? '#16a34a' : '#2563eb'}
            active={s3Phase >= 1}
          />
        ))}
      </div>

      {s3Phase >= 2 && <StatusPill text="Sorted by x[1]: 1 → 2 → 3" bg="#16a34a" pulse />}
    </SceneStage>
  );
}
