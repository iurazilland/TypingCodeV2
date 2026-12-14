'use client';

import React, { useId, useMemo } from 'react';
import {
  CodeCard,
  type ConceptSceneProps,
  KineticTitleStage,
  MemoryBox,
  SceneStage,
  StatusPill,
  TerminalBox,
  renderPyCode,
  usePhaseSfx,
  useSceneEntry,
} from './ConceptScenePrimitives';

/* ============================================================================
 * 1. FuncDefConceptScene (Lv.66: def & function calls)
 * ============================================================================ */

export function FuncDefConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<
    [
      { bgColor: string; mascot: { mood: 'neutral'; badge: string; badgeBg: string; speech: string } },
      { bgColor: string; mascot: { mood: 'happy'; badge: string; badgeBg: string; speech: string } },
      { bgColor: string; mascot: { mood: 'happy'; badge: string; badgeBg: string; speech: string } },
    ]
  >(
    () => [
      {
        bgColor: '#5BB7DF',
        mascot: {
          mood: 'neutral',
          badge: 'def',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'def packs code into a recipe box — it does NOT run yet!'
            : 'def는 코드를 레시피 상자에 저장할 뿐, 아직 실행 안 돼요!',
        },
      },
      {
        bgColor: '#F4C427',
        mascot: {
          mood: 'happy',
          badge: 'CALL',
          badgeBg: '#059669',
          speech: isEn
            ? 'Calling greet() jumps into the box, runs it, and comes back!'
            : 'greet()를 호출하면 상자 안으로 점프해 실행하고 돌아와요!',
        },
      },
      {
        bgColor: '#8BC34A',
        mascot: {
          mood: 'happy',
          badge: 'x3',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Define once, then call it as many times as you need!'
            : '한 번 정의해두면 몇 번이든 불러서 재사용해요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs >= 2800 ? 2 : sceneLocalMs >= 1300 ? 1 : 0;
  const s2Phase = sceneLocalMs >= 3600 ? 3 : sceneLocalMs >= 2300 ? 2 : sceneLocalMs >= 1100 ? 1 : 0;
  const s3Phase = sceneLocalMs >= 4000 ? 3 : sceneLocalMs >= 2900 ? 2 : sceneLocalMs >= 1800 ? 1 : sceneLocalMs >= 700 ? 0 : -1;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.boing();
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.pop(740);
    if (p === 3) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p >= 0 && p <= 2) sfx.pop(540 + p * 90);
    if (p === 3) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={['F', 'U', 'N', 'C']}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    const wrapped = s1Phase >= 1;
    const showEmpty = s1Phase >= 2;
    return (
      <SceneStage stageKey={`def-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', width: '100%', justifyContent: 'center' }}>
          <div
            className={wrapped ? 'cm-zoom-ring' : 'cm-card-rise'}
            style={{
              borderRadius: '18px',
              background: wrapped ? '#eff6ff' : 'transparent',
              border: wrapped ? '3px dashed #2563eb' : '3px dashed transparent',
              padding: wrapped ? '12px 16px 14px' : '0px',
              transition: 'all 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              alignItems: 'center',
            }}
          >
            {wrapped && (
              <div
                className="cm-bubble-pop"
                style={{
                  padding: '3px 12px',
                  borderRadius: '999px',
                  background: '#2563eb',
                  color: '#ffffff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                }}
              >
                RECIPE BOX: greet()
              </div>
            )}
            <CodeCard
              minWidth={260}
              fontSize="0.98rem"
              lines={
                wrapped
                  ? ['def greet():', '    print("Hi!")', '    print("Ready!")']
                  : ['print("Hi!")', 'print("Ready!")']
              }
              highlightLine={wrapped ? 0 : -1}
            />
          </div>

          {showEmpty && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
              <TerminalBox title="OUTPUT" minWidth={190} lines={['(empty)']} />
              <StatusPill
                text={isEn ? 'Saved only - Not run!' : '저장만 됨 - 실행 안 됨!'}
                bg="#dc2626"
                color="#ffffff"
              />
            </div>
          )}
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const hiLine = s2Phase === 1 ? 1 : s2Phase === 2 ? 2 : 4;
    const outLines = s2Phase >= 2 ? ['Hi!', 'Ready!'] : s2Phase >= 1 ? ['Hi!'] : ['...'];
    return (
      <SceneStage stageKey={`def-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', justifyContent: 'center' }}>
          <div style={{ position: 'relative' }}>
            <CodeCard
              minWidth={260}
              fontSize="0.96rem"
              lines={['def greet():', '    print("Hi!")', '    print("Ready!")', '', 'greet()']}
              highlightLine={hiLine}
            />
            <svg
              width="48"
              height="148"
              viewBox="0 0 48 148"
              style={{ position: 'absolute', left: '-42px', top: '14px', overflow: 'visible' }}
            >
              {s2Phase >= 1 && s2Phase <= 2 && (
                <path
                  d="M 40 124 C 4 124, 4 36, 40 36"
                  fill="none"
                  stroke="#059669"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray="6 4"
                />
              )}
              {s2Phase >= 1 && s2Phase <= 2 && (
                <polygon points="42,36 31,30 31,42" fill="#059669" />
              )}
              {s2Phase === 3 && (
                <>
                  <path
                    d="M 40 62 C 6 62, 6 124, 40 124"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <polygon points="42,124 31,118 31,130" fill="#2563eb" />
                </>
              )}
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <StatusPill
              text={
                s2Phase === 0
                  ? '1. greet() call'
                  : s2Phase <= 2
                    ? '2. Jump & Run!'
                    : '3. Return to caller!'
              }
              bg={s2Phase === 3 ? '#2563eb' : '#059669'}
              pulse={s2Phase >= 1}
            />
            <TerminalBox title="OUTPUT" minWidth={195} lines={outLines} />
          </div>
        </div>
      </SceneStage>
    );
  }

  // Scene 3: Reuse multiple times
  const callCount = Math.min(3, Math.max(0, s3Phase + 1));
  const outLines = callCount === 0 ? ['...'] : Array.from({ length: callCount }, () => 'Hi!');

  return (
    <SceneStage stageKey={`def-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '18px', justifyContent: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
          <CodeCard
            minWidth={230}
            fontSize="0.94rem"
            label="DEFINED ONCE"
            lines={['def greet():', '    print("Hi!")']}
            highlightLine={callCount > 0 && s3Phase < 3 ? 1 : -1}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            {[0, 1, 2].map((idx) => {
              const active = idx === s3Phase;
              const done = idx < callCount;
              return (
                <div
                  key={idx}
                  className={active ? 'cm-zoom-ring' : undefined}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '10px',
                    background: active ? '#F4C427' : done ? '#0f172a' : 'rgba(15,23,42,0.18)',
                    color: active ? '#0f172a' : '#ffffff',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.84rem',
                    fontWeight: 900,
                    border: '2px solid rgba(255,255,255,0.5)',
                  }}
                >
                  greet()
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a' }}>-&gt;</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
          <TerminalBox title="OUTPUT" minWidth={185} lines={outLines} />
          {s3Phase >= 3 && (
            <StatusPill text="1 def -> 3 calls!" bg="#7c3aed" pulse />
          )}
        </div>
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 2. FuncReturnConceptScene (Lv.68: print vs return)
 * ============================================================================ */

export function FuncReturnConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<
    [
      { bgColor: string; mascot: { mood: 'tired'; badge: string; badgeBg: string; speech: string } },
      { bgColor: string; mascot: { mood: 'happy'; badge: string; badgeBg: string; speech: string } },
      { bgColor: string; mascot: { mood: 'happy'; badge: string; badgeBg: string; speech: string } },
    ]
  >(
    () => [
      {
        bgColor: '#EF765E',
        mascot: {
          mood: 'tired',
          badge: 'None',
          badgeBg: '#dc2626',
          speech: isEn
            ? 'print() only shows on screen and leaves None in res!'
            : 'print()는 화면에 출력만 하고 변수에는 None을 남겨요!',
        },
      },
      {
        bgColor: '#5BB7DF',
        mascot: {
          mood: 'happy',
          badge: 'return',
          badgeBg: '#059669',
          speech: isEn
            ? 'return hands the value back so res can store & reuse it!'
            : 'return은 결과값을 되돌려 변수 res에 담을 수 있어요!',
        },
      },
      {
        bgColor: '#8B5CF6',
        mascot: {
          mood: 'happy',
          badge: 'VS',
          badgeBg: '#f59e0b',
          speech: isEn
            ? 'print is for display; return is for saving & calculating!'
            : '화면 출력은 print, 값 저장과 재계산은 return!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 6, metas);

  const s1Phase = sceneLocalMs >= 2800 ? 2 : sceneLocalMs >= 1400 ? 1 : 0;
  const s2Phase = sceneLocalMs >= 2900 ? 2 : sceneLocalMs >= 1400 ? 1 : 0;
  const s3Phase = sceneLocalMs >= 3000 ? 2 : sceneLocalMs >= 1500 ? 1 : 0;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    if (p === 2) sfx.boing();
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(660);
    if (p === 2) sfx.ding([587, 880]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.boing();
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={['R', 'E', 'T', 'U', 'R', 'N']}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`ret-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', justifyContent: 'center' }}>
          <CodeCard
            minWidth={255}
            fontSize="0.96rem"
            lines={['def show(x):', '    print(x * 2)', '', 'res = show(5)']}
            highlightLine={s1Phase === 1 ? 1 : s1Phase === 2 ? 3 : -1}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
            <TerminalBox title="SCREEN" minWidth={185} lines={s1Phase >= 1 ? ['10'] : ['...']} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <MemoryBox
                label="res"
                value={s1Phase >= 2 ? 'None' : '?'}
                accent={s1Phase >= 2 ? '#dc2626' : '#64748b'}
                shake={s1Phase >= 2}
                badge={s1Phase >= 2 ? 'EMPTY' : undefined}
              />
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`ret-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', justifyContent: 'center' }}>
          <CodeCard
            minWidth={255}
            fontSize="0.96rem"
            lines={['def calc(x):', '    return x * 2', '', 'res = calc(5)']}
            highlightLine={s2Phase === 1 ? 1 : s2Phase === 2 ? 3 : -1}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
            {s2Phase >= 1 && (
              <StatusPill text="return 10 ->" bg="#059669" pulse={s2Phase === 1} />
            )}
            <MemoryBox
              label="res"
              value={s2Phase >= 2 ? '10' : '?'}
              accent="#059669"
              active={s2Phase >= 2}
              badge={s2Phase >= 2 ? 'SAVED' : undefined}
            />
            {s2Phase >= 2 && (
              <StatusPill text="res + 5 == 15" bg="#0f172a" color="#4ade80" />
            )}
          </div>
        </div>
      </SceneStage>
    );
  }

  // Scene 3: print vs return side-by-side comparison
  return (
    <SceneStage stageKey={`ret-s3-${sceneCycleKey}`} gap={12}>
      <div style={{ display: 'flex', gap: '16px', width: '100%', justifyContent: 'center' }}>
        <div
          className={s3Phase === 1 ? 'cm-confused-shake' : 'cm-card-rise'}
          style={{
            flex: 1,
            maxWidth: '295px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '3px solid #ef4444',
            padding: '12px 14px',
            boxShadow: '0 10px 22px rgba(15,23,42,0.18)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#dc2626', fontSize: '0.95rem' }}>
              print(x * 2)
            </span>
            <span style={{ fontSize: '0.72rem', fontWeight: 900, background: '#fee2e2', color: '#dc2626', padding: '2px 8px', borderRadius: '999px' }}>
              {isEn ? 'DISPLAY' : '출력만'}
            </span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem', background: '#f8fafc', padding: '8px 10px', borderRadius: '10px', lineHeight: 1.5 }}>
            <div>{renderPyCode('res = show(5)')}</div>
            <div style={{ color: '#64748b' }}>res == None</div>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 800, color: s3Phase >= 1 ? '#dc2626' : '#94a3b8' }}>
            {s3Phase >= 1 ? 'X  res + 1 -> TypeError' : '... res + 1'}
          </div>
        </div>

        <div
          className={s3Phase >= 2 ? 'cm-zoom-ring' : 'cm-card-rise'}
          style={{
            flex: 1,
            maxWidth: '295px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '3px solid #10b981',
            padding: '12px 14px',
            boxShadow: '0 10px 22px rgba(15,23,42,0.18)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#059669', fontSize: '0.95rem' }}>
              return x * 2
            </span>
            <span style={{ fontSize: '0.72rem', fontWeight: 900, background: '#d1fae5', color: '#059669', padding: '2px 8px', borderRadius: '999px' }}>
              {isEn ? 'REUSABLE' : '저장/재계산'}
            </span>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem', background: '#f8fafc', padding: '8px 10px', borderRadius: '10px', lineHeight: 1.5 }}>
            <div>{renderPyCode('res = calc(5)')}</div>
            <div style={{ color: '#059669', fontWeight: 800 }}>res == 10</div>
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 800, color: s3Phase >= 2 ? '#059669' : '#94a3b8' }}>
            {s3Phase >= 2 ? 'OK res + 1 -> 11' : '... res + 1'}
          </div>
        </div>
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 3. VarScopeConceptScene (Lv.71: local & global scope)
 * ============================================================================ */

export function VarScopeConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<
    [
      { bgColor: string; mascot: { mood: 'neutral'; badge: string; badgeBg: string; speech: string } },
      { bgColor: string; mascot: { mood: 'happy'; badge: string; badgeBg: string; speech: string } },
      { bgColor: string; mascot: { mood: 'happy'; badge: string; badgeBg: string; speech: string } },
    ]
  >(
    () => [
      {
        bgColor: '#5BB7DF',
        mascot: {
          mood: 'neutral',
          badge: 'LOCAL',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Local variables live inside the function box and vanish when it ends!'
            : '지역변수는 함수 점선 상자 안에서만 살다 끝나면 사라져요!',
        },
      },
      {
        bgColor: '#F4C427',
        mascot: {
          mood: 'happy',
          badge: 'x != x',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Even with the same name x, changing local x keeps global x safe!'
            : '같은 이름 x라도 함수 안 수정은 바깥 전역 x를 건드리지 않아요!',
        },
      },
      {
        bgColor: '#8BC34A',
        mascot: {
          mood: 'happy',
          badge: 'global',
          badgeBg: '#059669',
          speech: isEn
            ? 'global x connects directly to the outer global box!'
            : 'global x를 선언하면 바깥 전역 상자를 직접 수정해요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const s1Phase = sceneLocalMs >= 3000 ? 2 : sceneLocalMs >= 1300 ? 1 : 0;
  const s2Phase = sceneLocalMs >= 3100 ? 2 : sceneLocalMs >= 1400 ? 1 : 0;
  const s3Phase = sceneLocalMs >= 3000 ? 2 : sceneLocalMs >= 1400 ? 1 : 0;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.boing();
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(660);
    if (p === 2) sfx.ding([587, 784, 988]);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={['S', 'C', 'O', 'P', 'E']}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    const localAlive = s1Phase === 1;
    const localGone = s1Phase === 2;
    return (
      <SceneStage stageKey={`scope-s1-${sceneCycleKey}`} gap={12}>
        <div
          style={{
            width: '560px',
            borderRadius: '20px',
            background: 'rgba(255,255,255,0.92)',
            border: '3px solid #1e3a8a',
            padding: '12px 18px 16px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.16)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 900, color: '#1e3a8a' }}>
            GLOBAL SCOPE
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: '16px' }}>
            <MemoryBox label="g" value="10" accent="#1e3a8a" />

            <div
              style={{
                minWidth: '280px',
                borderRadius: '16px',
                border: localGone ? '2.5px dashed #94a3b8' : '2.5px dashed #7c3aed',
                background: localGone ? 'rgba(148,163,184,0.12)' : 'rgba(124,58,237,0.08)',
                padding: '10px 14px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.3s ease',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 900, color: localGone ? '#64748b' : '#7c3aed' }}>
                def f(): (LOCAL)
              </div>
              {s1Phase === 0 && (
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#64748b', padding: '14px 0' }}>
                  waiting for f()...
                </div>
              )}
              {localAlive && (
                <MemoryBox label="a" value="5" accent="#7c3aed" active badge="ALIVE" />
              )}
              {localGone && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <MemoryBox label="a" value="gone" accent="#94a3b8" dim shake />
                  <StatusPill text="print(a) -> NameError" bg="#dc2626" />
                </div>
              )}
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`scope-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'center' }}>
          <CodeCard
            minWidth={225}
            fontSize="0.92rem"
            lines={['x = 10', 'def edit():', '    x = 99', 'edit()', 'print(x)']}
            highlightLine={s2Phase === 0 ? 0 : s2Phase === 1 ? 2 : 4}
          />
          <div
            style={{
              borderRadius: '18px',
              background: 'rgba(255,255,255,0.92)',
              border: '3px solid #1e3a8a',
              padding: '12px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              alignItems: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 900, color: '#1e3a8a' }}>
              GLOBAL SCOPE
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <MemoryBox
                label="x (global)"
                value="10"
                accent="#1e3a8a"
                active={s2Phase === 2}
                badge={s2Phase === 2 ? 'SAFE' : undefined}
              />
              <div
                style={{
                  borderRadius: '14px',
                  border: '2.5px dashed #7c3aed',
                  background: 'rgba(124,58,237,0.08)',
                  padding: '8px 12px',
                  opacity: s2Phase >= 1 ? 1 : 0.35,
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 900, color: '#7c3aed', marginBottom: '6px', textAlign: 'center' }}>
                  edit() LOCAL
                </div>
                <MemoryBox
                  label="x (local)"
                  value={s2Phase >= 1 ? '99' : '-'}
                  accent="#7c3aed"
                  active={s2Phase === 1}
                  dim={s2Phase === 2}
                />
              </div>
            </div>
            {s2Phase === 2 && (
              <StatusPill text="print(x) -> 10" bg="#0f172a" color="#4ade80" />
            )}
          </div>
        </div>
      </SceneStage>
    );
  }

  // Scene 3: global x mutating outer box
  return (
    <SceneStage stageKey={`scope-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'center' }}>
        <CodeCard
          minWidth={225}
          fontSize="0.92rem"
          lines={['x = 10', 'def edit():', '    global x', '    x = 99', 'edit()']}
          highlightLine={s3Phase === 0 ? 0 : s3Phase === 1 ? 2 : 3}
        />
        <div
          style={{
            position: 'relative',
            borderRadius: '18px',
            background: 'rgba(255,255,255,0.94)',
            border: '3px solid #059669',
            padding: '12px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            alignItems: 'center',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 900, color: '#059669' }}>
            GLOBAL SCOPE
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <MemoryBox
              label="x (global)"
              value={s3Phase >= 2 ? '99' : '10'}
              accent="#059669"
              active={s3Phase >= 2}
              badge={s3Phase >= 2 ? 'UPDATED' : undefined}
            />

            <svg width="42" height="36" viewBox="0 0 42 36" style={{ overflow: 'visible' }}>
              <line
                x1="40"
                y1="18"
                x2="8"
                y2="18"
                stroke={s3Phase >= 1 ? '#059669' : '#cbd5e1'}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={s3Phase === 1 ? '5 4' : undefined}
              />
              <polygon
                points="2,18 13,11 13,25"
                fill={s3Phase >= 1 ? '#059669' : '#cbd5e1'}
              />
            </svg>

            <div
              style={{
                borderRadius: '14px',
                border: '2.5px dashed #059669',
                background: 'rgba(5,150,105,0.08)',
                padding: '10px 12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 900, color: '#059669' }}>
                edit() LOCAL
              </div>
              <StatusPill
                text="global x"
                bg={s3Phase >= 1 ? '#059669' : '#64748b'}
                pulse={s3Phase === 1}
              />
            </div>
          </div>
        </div>
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 4. SetOpsConceptScene (Lv.90: Set operations &, |, -)
 * ============================================================================ */

function SetVennSvg({
  mode,
  active,
}: {
  mode: 'intersection' | 'union' | 'difference';
  active: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const clipAId = `clipA-${uid}`;
  const maskDiffId = `maskDiff-${uid}`;

  const aOnlyActive = active && (mode === 'union' || mode === 'difference');
  const bothActive = active && (mode === 'intersection' || mode === 'union');
  const bOnlyActive = active && mode === 'union';

  return (
    <svg width="310" height="178" viewBox="0 0 320 184" style={{ display: 'block' }}>
      <defs>
        <clipPath id={clipAId}>
          <circle cx="116" cy="96" r="66" />
        </clipPath>
        <mask id={maskDiffId}>
          <rect x="0" y="0" width="320" height="184" fill="white" />
          <circle cx="204" cy="96" r="66" fill="black" />
        </mask>
      </defs>

      {/* Base translucent circles */}
      <circle
        cx="116"
        cy="96"
        r="66"
        fill={active && mode === 'union' ? 'rgba(56, 189, 248, 0.72)' : 'rgba(255, 255, 255, 0.45)'}
        stroke="#0f172a"
        strokeWidth="3"
      />
      <circle
        cx="204"
        cy="96"
        r="66"
        fill={active && mode === 'union' ? 'rgba(56, 189, 248, 0.72)' : 'rgba(255, 255, 255, 0.45)'}
        stroke="#0f172a"
        strokeWidth="3"
        strokeDasharray={active && mode === 'difference' ? '6 5' : undefined}
        opacity={active && mode === 'difference' ? 0.55 : 1}
      />

      {/* Intersection highlight (&) */}
      {active && mode === 'intersection' && (
        <circle
          cx="204"
          cy="96"
          r="66"
          clipPath={`url(#${clipAId})`}
          fill="#F4C427"
          stroke="#b45309"
          strokeWidth="3"
        />
      )}

      {/* Difference highlight (A - B left crescent) */}
      {active && mode === 'difference' && (
        <circle
          cx="116"
          cy="96"
          r="66"
          mask={`url(#${maskDiffId})`}
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="3"
        />
      )}

      {/* Set labels */}
      <text x="64" y="22" fontSize="15" fontWeight="900" fill="#0f172a" fontFamily="monospace">
        A = &#123;1,2,3&#125;
      </text>
      <text x="176" y="22" fontSize="15" fontWeight="900" fill="#0f172a" fontFamily="monospace">
        B = &#123;2,3,4&#125;
      </text>

      {/* Elements */}
      <text
        x="82"
        y="103"
        textAnchor="middle"
        fontSize="24"
        fontWeight="900"
        fontFamily="monospace"
        fill={aOnlyActive ? '#0f172a' : 'rgba(15,23,42,0.35)'}
      >
        1
      </text>
      <text
        x="160"
        y="86"
        textAnchor="middle"
        fontSize="24"
        fontWeight="900"
        fontFamily="monospace"
        fill={bothActive ? '#0f172a' : 'rgba(15,23,42,0.35)'}
      >
        2
      </text>
      <text
        x="160"
        y="120"
        textAnchor="middle"
        fontSize="24"
        fontWeight="900"
        fontFamily="monospace"
        fill={bothActive ? '#0f172a' : 'rgba(15,23,42,0.35)'}
      >
        3
      </text>
      <text
        x="238"
        y="103"
        textAnchor="middle"
        fontSize="24"
        fontWeight="900"
        fontFamily="monospace"
        fill={bOnlyActive ? '#0f172a' : 'rgba(15,23,42,0.35)'}
      >
        4
      </text>
    </svg>
  );
}

function MiniVennSvg({
  mode,
}: {
  mode: 'intersection' | 'union' | 'difference';
}) {
  const uid = useId().replace(/:/g, '');
  const clipAId = `miniClipA-${uid}`;
  const maskDiffId = `miniMaskDiff-${uid}`;

  const aOnlyActive = mode === 'union' || mode === 'difference';
  const bothActive = mode === 'intersection' || mode === 'union';
  const bOnlyActive = mode === 'union';

  return (
    <svg width="160" height="92" viewBox="0 0 180 104" style={{ display: 'block' }}>
      <defs>
        <clipPath id={clipAId}>
          <circle cx="66" cy="56" r="36" />
        </clipPath>
        <mask id={maskDiffId}>
          <rect x="0" y="0" width="180" height="104" fill="white" />
          <circle cx="114" cy="56" r="36" fill="black" />
        </mask>
      </defs>

      <circle
        cx="66"
        cy="56"
        r="36"
        fill={mode === 'union' ? 'rgba(56, 189, 248, 0.72)' : 'rgba(241, 245, 249, 0.85)'}
        stroke="#0f172a"
        strokeWidth="2.4"
      />
      <circle
        cx="114"
        cy="56"
        r="36"
        fill={mode === 'union' ? 'rgba(56, 189, 248, 0.72)' : 'rgba(241, 245, 249, 0.85)'}
        stroke="#0f172a"
        strokeWidth="2.4"
        strokeDasharray={mode === 'difference' ? '4 4' : undefined}
        opacity={mode === 'difference' ? 0.5 : 1}
      />

      {mode === 'intersection' && (
        <circle
          cx="114"
          cy="56"
          r="36"
          clipPath={`url(#${clipAId})`}
          fill="#F4C427"
          stroke="#b45309"
          strokeWidth="2.4"
        />
      )}

      {mode === 'difference' && (
        <circle
          cx="66"
          cy="56"
          r="36"
          mask={`url(#${maskDiffId})`}
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="2.4"
        />
      )}

      <text x="42" y="15" textAnchor="middle" fontSize="12" fontWeight="900" fill="#475569" fontFamily="monospace">
        A
      </text>
      <text x="138" y="15" textAnchor="middle" fontSize="12" fontWeight="900" fill="#475569" fontFamily="monospace">
        B
      </text>

      <text
        x="48"
        y="61"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fontFamily="monospace"
        fill={aOnlyActive ? '#0f172a' : 'rgba(15,23,42,0.28)'}
      >
        1
      </text>
      <text
        x="90"
        y="50"
        textAnchor="middle"
        fontSize="15"
        fontWeight="900"
        fontFamily="monospace"
        fill={bothActive ? '#0f172a' : 'rgba(15,23,42,0.28)'}
      >
        2
      </text>
      <text
        x="90"
        y="71"
        textAnchor="middle"
        fontSize="15"
        fontWeight="900"
        fontFamily="monospace"
        fill={bothActive ? '#0f172a' : 'rgba(15,23,42,0.28)'}
      >
        3
      </text>
      <text
        x="132"
        y="61"
        textAnchor="middle"
        fontSize="16"
        fontWeight="900"
        fontFamily="monospace"
        fill={bOnlyActive ? '#0f172a' : 'rgba(15,23,42,0.28)'}
      >
        4
      </text>
    </svg>
  );
}

export function SetOpsConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<
    [
      { bgColor: string; mascot: { mood: 'happy'; badge: string; badgeBg: string; speech: string } },
      { bgColor: string; mascot: { mood: 'happy'; badge: string; badgeBg: string; speech: string } },
      { bgColor: string; mascot: { mood: 'happy'; badge: string; badgeBg: string; speech: string } },
    ]
  >(
    () => [
      {
        bgColor: '#5BB7DF',
        mascot: {
          mood: 'happy',
          badge: 'A & B',
          badgeBg: '#d97706',
          speech: isEn
            ? '& (intersection) picks only the overlapping items!'
            : '& 교집합은 두 집합이 겹치는 원소만 쏙 뽑아내요!',
        },
      },
      {
        bgColor: '#8B5CF6',
        mascot: {
          mood: 'happy',
          badge: 'A | B',
          badgeBg: '#0284c7',
          speech: isEn
            ? '| (union) combines both sets with duplicates removed!'
            : '| 합집합은 두 집합을 중복 없이 전부 합쳐요!',
        },
      },
      {
        bgColor: '#8BC34A',
        mascot: {
          mood: 'happy',
          badge: '& | -',
          badgeBg: '#059669',
          speech: isEn
            ? '& intersect · | union · - diff — all 3 at a glance!'
            : '& 교집합 · | 합집합 · - 차집합, 3가지 연산 한눈에!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 5, metas);

  const phase = sceneLocalMs >= 2800 ? 2 : sceneLocalMs >= 1300 ? 1 : 0;

  usePhaseSfx(sceneIndex === 1, phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.ding([523, 659]);
  });
  usePhaseSfx(sceneIndex === 2, phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(680);
    if (p === 2) sfx.ding([587, 784]);
  });
  usePhaseSfx(sceneIndex === 3, phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={['S', 'E', 'T', 'S']}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1 || sceneIndex === 2) {
    const mode = sceneIndex === 1 ? 'intersection' : 'union';
    const expr = sceneIndex === 1 ? 'A & B' : 'A | B';
    const result = sceneIndex === 1 ? '{2, 3}' : '{1, 2, 3, 4}';
    const accent = sceneIndex === 1 ? '#d97706' : '#0284c7';

    return (
      <SceneStage stageKey={`set-s${sceneIndex}-${sceneCycleKey}`} gap={12}>
        <div
          className="cm-card-rise"
          style={{
            borderRadius: '20px',
            background: 'rgba(255,255,255,0.92)',
            border: '2.5px solid rgba(15,23,42,0.14)',
            padding: '10px 22px',
            boxShadow: '0 10px 24px rgba(15,23,42,0.16)',
          }}
        >
          <SetVennSvg mode={mode} active={phase >= 1} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <StatusPill text={expr} bg={accent} pulse={phase === 1} />
          {phase >= 2 && (
            <StatusPill text={`-> ${result}`} bg="#0f172a" color="#4ade80" pulse />
          )}
        </div>
      </SceneStage>
    );
  }

  // Scene 3: 3-column mini Venn summary cards
  const summaryCards: Array<{
    mode: 'intersection' | 'union' | 'difference';
    expr: string;
    result: string;
    accent: string;
    tagBg: string;
    label: string;
  }> = [
    {
      mode: 'intersection',
      expr: 'A & B',
      result: '{2, 3}',
      accent: '#d97706',
      tagBg: '#fef3c7',
      label: isEn ? 'INTERSECT' : '교집합',
    },
    {
      mode: 'union',
      expr: 'A | B',
      result: '{1, 2, 3, 4}',
      accent: '#0284c7',
      tagBg: '#e0f2fe',
      label: isEn ? 'UNION' : '합집합',
    },
    {
      mode: 'difference',
      expr: 'A - B',
      result: '{1}',
      accent: '#be123c',
      tagBg: '#ffe4e6',
      label: isEn ? 'DIFF' : '차집합',
    },
  ];

  return (
    <SceneStage stageKey={`set-s3-${sceneCycleKey}`} gap={10}>
      <StatusPill text="A = {1, 2, 3}   |   B = {2, 3, 4}" bg="#0f172a" color="#f8fafc" />

      <div style={{ display: 'flex', gap: '12px', width: '100%', justifyContent: 'center' }}>
        {summaryCards.map((card, idx) => (
          <div
            key={card.mode}
            className={phase >= 2 && idx === 2 ? 'cm-zoom-ring' : 'cm-card-rise'}
            style={{
              width: '204px',
              borderRadius: '16px',
              background: '#ffffff',
              border: `3px solid ${card.accent}`,
              padding: '10px 10px 11px',
              boxShadow: '0 8px 20px rgba(15,23,42,0.16)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.92rem',
                  fontWeight: 900,
                  color: card.accent,
                }}
              >
                {card.expr}
              </span>
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 900,
                  background: card.tagBg,
                  color: card.accent,
                  padding: '2px 7px',
                  borderRadius: '999px',
                }}
              >
                {card.label}
              </span>
            </div>

            <MiniVennSvg mode={card.mode} />

            <div
              style={{
                width: '100%',
                textAlign: 'center',
                padding: '5px 8px',
                borderRadius: '9px',
                background: '#0f172a',
                color: '#4ade80',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.84rem',
                fontWeight: 900,
              }}
            >
              {`${card.expr} = ${card.result}`}
            </div>
          </div>
        ))}
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 5. ListCompConceptScene (Lv.92: List Comprehension)
 * ============================================================================ */

export function ListCompConceptScene({
  sceneIndex,
  sceneLocalMs,
  sceneCycleKey,
  isEn,
  sfx,
  onSceneMetaChange,
}: ConceptSceneProps) {
  const metas = useMemo<
    [
      { bgColor: string; mascot: { mood: 'happy'; badge: string; badgeBg: string; speech: string } },
      { bgColor: string; mascot: { mood: 'happy'; badge: string; badgeBg: string; speech: string } },
      { bgColor: string; mascot: { mood: 'happy'; badge: string; badgeBg: string; speech: string } },
    ]
  >(
    () => [
      {
        bgColor: '#5BB7DF',
        mascot: {
          mood: 'happy',
          badge: '1-LINE',
          badgeBg: '#2563eb',
          speech: isEn
            ? '3 lines of for + append compress into 1 clean list comprehension!'
            : '3줄짜리 for + append 코드가 깔끔한 한 줄로 압축돼요!',
        },
      },
      {
        bgColor: '#F4C427',
        mascot: {
          mood: 'happy',
          badge: 'x * 2',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Each item rides the belt through x * 2 into the new list!'
            : '원소가 컨베이어 벨트를 타고 x * 2 변환기를 거쳐 담겨요!',
        },
      },
      {
        bgColor: '#8BC34A',
        mascot: {
          mood: 'happy',
          badge: 'if > 2',
          badgeBg: '#059669',
          speech: isEn
            ? 'Add an if gate at the end to keep only matching items!'
            : '뒤에 if 필터 게이트를 붙이면 조건에 맞는 값만 통과해요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, 6, metas);

  const s1Phase = sceneLocalMs >= 2700 ? 2 : sceneLocalMs >= 1500 ? 1 : 0;
  const s2Phase =
    sceneLocalMs >= 4400 ? 4 : sceneLocalMs >= 3300 ? 3 : sceneLocalMs >= 2100 ? 2 : sceneLocalMs >= 900 ? 1 : 0;
  const s3Phase =
    sceneLocalMs >= 3800 ? 4 : sceneLocalMs >= 2800 ? 3 : sceneLocalMs >= 1800 ? 2 : sceneLocalMs >= 800 ? 1 : 0;

  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([523, 659, 784]);
  });
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p >= 1 && p <= 3) sfx.pop(500 + p * 90);
    if (p === 4) sfx.ding([587, 880]);
  });
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1 || p === 2) sfx.boing();
    if (p === 3) sfx.pop(680);
    if (p === 4) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={['C', 'O', 'M', 'P']}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`lc-s1-${sceneCycleKey}`} gap={12}>
        <div style={{ opacity: s1Phase >= 2 ? 0.55 : 1, transition: 'opacity 0.25s ease' }}>
          <CodeCard
            minWidth={330}
            fontSize="0.92rem"
            label="3 LINES (BEFORE)"
            lines={['res = []', 'for x in nums:', '    res.append(x * 2)']}
          />
        </div>

        {s1Phase >= 1 && (
          <StatusPill text="v  COMPRESS  v" bg="#2563eb" pulse={s1Phase === 1} />
        )}

        {s1Phase >= 2 && (
          <CodeCard
            minWidth={360}
            fontSize="1.02rem"
            dark
            label="1 LINE (LIST COMPREHENSION)"
            lines={['res = [x * 2 for x in nums]']}
            highlightLine={0}
          />
        )}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const inputs = [1, 2, 3];
    const activeIdx = s2Phase >= 1 && s2Phase <= 3 ? s2Phase - 1 : -1;
    const outputs = [2, 4, 6].slice(0, Math.min(3, s2Phase));
    const currentIn = activeIdx >= 0 ? inputs[activeIdx] : null;

    return (
      <SceneStage stageKey={`lc-s2-${sceneCycleKey}`} gap={16}>
        <CodeCard minWidth={340} fontSize="0.96rem" dark lines={['[x * 2 for x in [1, 2, 3]]']} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
          {/* Input belt */}
          <div
            style={{
              display: 'flex',
              gap: '6px',
              padding: '10px 12px',
              borderRadius: '14px',
              background: '#ffffff',
              border: '2.5px solid #0f172a',
            }}
          >
            {inputs.map((n, i) => {
              const sent = s2Phase > i;
              const curr = i === activeIdx;
              return (
                <div
                  key={n}
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '9px',
                    background: curr ? '#F4C427' : sent ? '#e2e8f0' : '#0f172a',
                    color: curr ? '#0f172a' : sent ? '#94a3b8' : '#ffffff',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {n}
                </div>
              );
            })}
          </div>

          <span style={{ fontWeight: 900, fontSize: '1.2rem', color: '#0f172a' }}>-&gt;</span>

          {/* Transform machine */}
          <div
            className={activeIdx >= 0 ? 'cm-zoom-ring' : undefined}
            style={{
              minWidth: '116px',
              padding: '10px 14px',
              borderRadius: '14px',
              background: '#7c3aed',
              color: '#ffffff',
              fontFamily: 'var(--font-mono)',
              textAlign: 'center',
              boxShadow: '0 8px 18px rgba(124,58,237,0.3)',
            }}
          >
            <div style={{ fontSize: '0.72rem', fontWeight: 800, opacity: 0.85 }}>TRANSFORM</div>
            <div style={{ fontSize: '1.05rem', fontWeight: 900 }}>
              {currentIn !== null ? `${currentIn} * 2 = ${currentIn * 2}` : 'x * 2'}
            </div>
          </div>

          <span style={{ fontWeight: 900, fontSize: '1.2rem', color: '#0f172a' }}>-&gt;</span>

          {/* Output list */}
          <div
            style={{
              minWidth: '140px',
              padding: '10px 14px',
              borderRadius: '14px',
              background: '#0f172a',
              border: s2Phase === 4 ? '3px solid #4ade80' : '2.5px solid rgba(255,255,255,0.25)',
              color: '#4ade80',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.08rem',
              fontWeight: 900,
              textAlign: 'center',
            }}
          >
            [{outputs.join(', ')}]
          </div>
        </div>
      </SceneStage>
    );
  }

  // Scene 3: Condition filter gate (if x > 2)
  const items = [1, 2, 3, 4];
  const curIdx = s3Phase >= 1 ? s3Phase - 1 : -1;
  const curVal = curIdx >= 0 ? items[curIdx] : null;
  const curPass = curVal !== null ? curVal > 2 : null;
  const passed = items.slice(0, s3Phase).filter((v) => v > 2);

  return (
    <SceneStage stageKey={`lc-s3-${sceneCycleKey}`} gap={16}>
      <CodeCard minWidth={390} fontSize="0.92rem" dark lines={['[x for x in [1, 2, 3, 4] if x > 2]']} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
        <div
          style={{
            display: 'flex',
            gap: '5px',
            padding: '10px',
            borderRadius: '14px',
            background: '#ffffff',
            border: '2.5px solid #0f172a',
          }}
        >
          {items.map((n, i) => {
            const curr = i === curIdx;
            const checked = s3Phase > i;
            const ok = n > 2;
            return (
              <div
                key={n}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: curr
                    ? ok
                      ? '#10b981'
                      : '#ef4444'
                    : checked
                      ? '#e2e8f0'
                      : '#0f172a',
                  color: checked && !curr ? '#94a3b8' : '#ffffff',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {n}
              </div>
            );
          })}
        </div>

        <span style={{ fontWeight: 900, fontSize: '1.15rem', color: '#0f172a' }}>-&gt;</span>

        <div
          className={curPass === false ? 'cm-confused-shake' : curPass === true ? 'cm-zoom-ring' : undefined}
          style={{
            minWidth: '126px',
            padding: '10px 14px',
            borderRadius: '14px',
            background: curPass === false ? '#dc2626' : '#059669',
            color: '#ffffff',
            fontFamily: 'var(--font-mono)',
            textAlign: 'center',
            boxShadow: '0 8px 18px rgba(15,23,42,0.2)',
            transition: 'background 0.2s ease',
          }}
        >
          <div style={{ fontSize: '0.7rem', fontWeight: 800, opacity: 0.9 }}>FILTER GATE</div>
          <div style={{ fontSize: '0.96rem', fontWeight: 900 }}>
            {curVal === null
              ? 'if x > 2'
              : curPass
                ? `${curVal} > 2 (OK)`
                : `${curVal} > 2 (NO)`}
          </div>
        </div>

        <span style={{ fontWeight: 900, fontSize: '1.15rem', color: '#0f172a' }}>-&gt;</span>

        <div
          style={{
            minWidth: '112px',
            padding: '10px 14px',
            borderRadius: '14px',
            background: '#0f172a',
            border: s3Phase === 4 ? '3px solid #4ade80' : '2.5px solid rgba(255,255,255,0.25)',
            color: '#4ade80',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.08rem',
            fontWeight: 900,
            textAlign: 'center',
          }}
        >
          [{passed.join(', ')}]
        </div>
      </div>
    </SceneStage>
  );
}
