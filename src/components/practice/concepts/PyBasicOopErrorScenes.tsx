'use client';

import React, { useMemo } from 'react';
import {
  CodeCard,
  KineticTitleStage,
  MemoryBox,
  SceneStage,
  StatusPill,
  TerminalBox,
  renderPyCode,
  usePhaseSfx,
  useSceneEntry,
  type ConceptSceneProps,
} from './ConceptScenePrimitives';
import type { ConceptSceneState } from './registry';

/* ============================================================================
 * 1. ClassBasicConceptScene (Lv.73: Class Blueprint & Instances)
 * ============================================================================ */

const CLASS_TILES = ['c', 'l', 'a', 's', 's'];

export function ClassBasicConceptScene({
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
        bgColor: '#5B9BD5',
        mascot: {
          mood: 'happy',
          badge: 'CLASS',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'A class is a blueprint! Stamp out as many objects as you need!'
            : '클래스는 설계도! 하나를 만들면 여러 객체를 찍어낼 수 있어요!',
        },
      },
      {
        bgColor: '#7C69EF',
        mascot: {
          mood: 'neutral',
          badge: 'MEMORY',
          badgeBg: '#4f46e5',
          speech: isEn
            ? 'Same blueprint, but d1 and d2 live in separate memory spaces!'
            : '같은 설계도로 만들었지만 d1과 d2는 서로 다른 메모리 공간에 살아요!',
        },
      },
      {
        bgColor: '#3D9970',
        mascot: {
          mood: 'happy',
          badge: 'METHOD',
          badgeBg: '#047857',
          speech: isEn
            ? 'Use dot (.) like d1.bark() to call a method on that object!'
            : 'd1.bark()처럼 점(.)으로 객체 안의 메서드를 호출해요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, CLASS_TILES.length, metas);

  // Scene 1 phases: 0=blueprint, 1=d1 stamped, 2=d2 stamped, 3=summary pill
  const s1Phase = sceneLocalMs >= 3700 ? 3 : sceneLocalMs >= 2400 ? 2 : sceneLocalMs >= 1100 ? 1 : 0;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    else if (p === 2) sfx.pop(660);
    else if (p === 3) sfx.ding([523, 659, 784]);
  });

  // Scene 2 phases: 0=intro, 1=d1 space, 2=d2 space, 3=d1 is d2 -> False
  const s2Phase = sceneLocalMs >= 3600 ? 3 : sceneLocalMs >= 2300 ? 2 : sceneLocalMs >= 1000 ? 1 : 0;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(520);
    else if (p === 2) sfx.pop(640);
    else if (p === 3) sfx.ding([523, 659]);
  });

  // Scene 3 phases: 0=create d1, 1=call d1.bark(), 2=output Woof!, 3=summary
  const s3Phase = sceneLocalMs >= 3600 ? 3 : sceneLocalMs >= 2300 ? 2 : sceneLocalMs >= 1000 ? 1 : 0;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    else if (p === 2) sfx.ding([523, 659, 784]);
    else if (p === 3) sfx.pop(740);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={CLASS_TILES} subtitle="class Dog: -> d1, d2" cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`cls-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Blueprint Card */}
          <div
            className="cm-card-rise"
            style={{
              width: '270px',
              borderRadius: '16px',
              background: '#1e3a8a',
              border: '2.5px dashed #93c5fd',
              boxShadow: '0 10px 24px rgba(15, 23, 42, 0.24)',
              padding: '12px 16px',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <div
              style={{
                fontSize: '0.7rem',
                fontWeight: 900,
                color: '#93c5fd',
                letterSpacing: '0.08em',
                marginBottom: '6px',
              }}
            >
              BLUEPRINT (CLASS)
            </div>
            <div style={{ fontSize: '0.94rem', lineHeight: 1.55, fontWeight: 700, whiteSpace: 'pre' }}>
              <div>{renderPyCode('class Dog:', true)}</div>
              <div>{renderPyCode('    def bark(self):', true)}</div>
              <div>{renderPyCode('        print("Woof!")', true)}</div>
            </div>
          </div>

          {/* Stamping Arrows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '26px', alignItems: 'center' }}>
            <span
              style={{
                fontSize: '1.5rem',
                fontWeight: 900,
                color: s1Phase >= 1 ? '#fef08a' : 'rgba(255,255,255,0.28)',
                transition: 'color 0.2s',
              }}
            >
              --&gt;
            </span>
            <span
              style={{
                fontSize: '1.5rem',
                fontWeight: 900,
                color: s1Phase >= 2 ? '#fef08a' : 'rgba(255,255,255,0.28)',
                transition: 'color 0.2s',
              }}
            >
              --&gt;
            </span>
          </div>

          {/* Stamped Instances */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '215px' }}>
            {s1Phase >= 1 ? (
              <div
                className="cm-bubble-pop"
                style={{
                  borderRadius: '14px',
                  background: '#ffffff',
                  border: s1Phase === 1 ? '3px solid #F4C427' : '2.5px solid #2563eb',
                  padding: '9px 14px',
                  boxShadow: '0 8px 18px rgba(15, 23, 42, 0.16)',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#2563eb' }}>INSTANCE #1</div>
                <div style={{ fontSize: '1rem', fontWeight: 900, color: '#0f172a' }}>{renderPyCode('d1 = Dog()')}</div>
              </div>
            ) : (
              <div style={{ height: '58px' }} />
            )}

            {s1Phase >= 2 ? (
              <div
                className="cm-bubble-pop"
                style={{
                  borderRadius: '14px',
                  background: '#ffffff',
                  border: s1Phase === 2 ? '3px solid #F4C427' : '2.5px solid #059669',
                  padding: '9px 14px',
                  boxShadow: '0 8px 18px rgba(15, 23, 42, 0.16)',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#059669' }}>INSTANCE #2</div>
                <div style={{ fontSize: '1rem', fontWeight: 900, color: '#0f172a' }}>{renderPyCode('d2 = Dog()')}</div>
              </div>
            ) : (
              <div style={{ height: '58px' }} />
            )}
          </div>
        </div>

        {s1Phase >= 3 && (
          <StatusPill
            text={isEn ? '1 Class -> Many Objects!' : '설계도 1개 -> 객체 여러 개!'}
            bg="#0f172a"
            color="#fef08a"
            pulse
          />
        )}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`cls-s2-${sceneCycleKey}`} gap={14}>
        <StatusPill text="class Dog  (Shared Blueprint)" bg="#1e1b4b" color="#c7d2fe" />

        <div style={{ display: 'flex', alignItems: 'stretch', gap: '28px' }}>
          {/* Memory Slot d1 */}
          <div
            className={s2Phase === 1 ? 'cm-zoom-ring' : 'cm-card-rise'}
            style={{
              width: '230px',
              borderRadius: '16px',
              background: '#ffffff',
              border: s2Phase === 1 ? '3px solid #F4C427' : '2.5px solid #2563eb',
              boxShadow: '0 10px 22px rgba(15, 23, 42, 0.2)',
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <div
              style={{
                background: '#2563eb',
                color: '#ffffff',
                padding: '6px 12px',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.8rem',
                fontWeight: 900,
              }}
            >
              <span>d1</span>
              <span style={{ opacity: 0.85 }}>0x101</span>
            </div>
            <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#64748b' }}>Dog Object</div>
              <div
                style={{
                  padding: '6px 10px',
                  borderRadius: '8px',
                  background: '#eff6ff',
                  fontSize: '0.92rem',
                  fontWeight: 800,
                  color: '#1e3a8a',
                }}
              >
                {s2Phase >= 1 ? 'tag = "A"' : 'empty slot'}
              </div>
            </div>
          </div>

          {/* Memory Slot d2 */}
          <div
            className={s2Phase === 2 ? 'cm-zoom-ring' : 'cm-card-rise'}
            style={{
              width: '230px',
              borderRadius: '16px',
              background: '#ffffff',
              border: s2Phase === 2 ? '3px solid #F4C427' : '2.5px solid #db2777',
              boxShadow: '0 10px 22px rgba(15, 23, 42, 0.2)',
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <div
              style={{
                background: '#db2777',
                color: '#ffffff',
                padding: '6px 12px',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.8rem',
                fontWeight: 900,
              }}
            >
              <span>d2</span>
              <span style={{ opacity: 0.85 }}>0x208</span>
            </div>
            <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#64748b' }}>Dog Object</div>
              <div
                style={{
                  padding: '6px 10px',
                  borderRadius: '8px',
                  background: '#fdf2f8',
                  fontSize: '0.92rem',
                  fontWeight: 800,
                  color: '#831843',
                }}
              >
                {s2Phase >= 2 ? 'tag = "B"' : 'empty slot'}
              </div>
            </div>
          </div>
        </div>

        {s2Phase >= 3 && <StatusPill text="d1 is d2  ->  False" bg="#0f172a" color="#fde047" pulse />}
      </SceneStage>
    );
  }

  // Scene 3: Method call d1.bark()
  return (
    <SceneStage stageKey={`cls-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
        <CodeCard
          label="METHOD CALL"
          lines={['d1 = Dog()', 'd1.bark()']}
          highlightLine={s3Phase === 0 ? 0 : 1}
          minWidth={220}
          fontSize="1.05rem"
        />

        <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fef08a' }}>--&gt;</span>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
          <MemoryBox label="d1" value="bark()" accent="#0f766e" active={s3Phase >= 1} badge="dot (.)" />
          {s3Phase >= 2 && <TerminalBox lines={['Woof!']} minWidth={170} />}
        </div>
      </div>

      {s3Phase >= 3 && <StatusPill text="object.method()  ->  Run!" bg="#0f172a" color="#4ade80" pulse />}
    </SceneStage>
  );
}

/* ============================================================================
 * 2. ClassInitConceptScene (Lv.74: Constructor __init__ & self)
 * ============================================================================ */

const INIT_TILES = ['i', 'n', 'i', 't'];

export function ClassInitConceptScene({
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
        bgColor: '#E89B2D',
        mascot: {
          mood: 'happy',
          badge: '__init__',
          badgeBg: '#b45309',
          speech: isEn
            ? 'Calling Dog("Max") auto-runs __init__, and self points to the new object!'
            : 'Dog("Max")를 호출하면 __init__이 자동 실행되고 self가 새 객체를 가리켜요!',
        },
      },
      {
        bgColor: '#4F77E8',
        mascot: {
          mood: 'neutral',
          badge: 'self.attr',
          badgeBg: '#1d4ed8',
          speech: isEn
            ? 'self.name and self.hp fill each attribute slot inside the object!'
            : 'self.name과 self.hp로 객체 안의 속성 칸에 값을 차례로 채워 넣어요!',
        },
      },
      {
        bgColor: '#2F9E6E',
        mascot: {
          mood: 'happy',
          badge: 'UNIQUE',
          badgeBg: '#047857',
          speech: isEn
            ? 'd1 and d2 each get their own self, so their values never mix!'
            : 'd1과 d2는 각각 자기만의 self를 가져서 속성값이 서로 섞이지 않아요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, INIT_TILES.length, metas);

  // Scene 1 phases: 0=Dog("Max"), 1=__init__ auto-fires, 2=self -> object, 3=badge
  const s1Phase = sceneLocalMs >= 3700 ? 3 : sceneLocalMs >= 2400 ? 2 : sceneLocalMs >= 1100 ? 1 : 0;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    else if (p === 2) sfx.pop(680);
    else if (p === 3) sfx.ding([523, 659, 784]);
  });

  // Scene 2 phases: 0=empty slots, 1=self.name="Max", 2=self.hp=10, 3=ready
  const s2Phase = sceneLocalMs >= 3800 ? 3 : sceneLocalMs >= 2400 ? 2 : sceneLocalMs >= 1000 ? 1 : 0;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    else if (p === 2) sfx.pop(660);
    else if (p === 3) sfx.ding([523, 659, 784]);
  });

  // Scene 3 phases: 0=both created, 1=d1 focus, 2=d2 focus, 3=compare
  const s3Phase = sceneLocalMs >= 3500 ? 3 : sceneLocalMs >= 2200 ? 2 : sceneLocalMs >= 900 ? 1 : 0;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(520);
    else if (p === 2) sfx.pop(650);
    else if (p === 3) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={INIT_TILES} subtitle="__init__(self, name)" cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`init-s1-${sceneCycleKey}`} gap={14}>
        <CodeCard
          label="CONSTRUCTOR CALL"
          lines={['d1 = Dog("Max")', 'def __init__(self, name):']}
          highlightLine={s1Phase === 0 ? 0 : 1}
          minWidth={350}
          fontSize="1rem"
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <StatusPill
            text="self"
            bg={s1Phase >= 2 ? '#0f172a' : 'rgba(15,23,42,0.55)'}
            color="#fde047"
            pulse={s1Phase === 2}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '1.35rem',
              fontWeight: 900,
              color: s1Phase >= 2 ? '#ffffff' : 'rgba(255,255,255,0.35)',
            }}
          >
            ===&gt;
          </span>
          <MemoryBox
            label="NEW OBJECT (d1)"
            value='Dog("Max")'
            accent="#b45309"
            active={s1Phase >= 2}
            badge={s1Phase >= 3 ? 'AUTO!' : undefined}
          />
        </div>

        {s1Phase >= 3 && (
          <StatusPill
            text={isEn ? '__init__ runs automatically!' : '__init__ 자동 발동!'}
            bg="#0f172a"
            color="#4ade80"
          />
        )}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`init-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <CodeCard
            dark
            label="class Dog"
            lines={[
              'def __init__(self, name):',
              '    self.name = name',
              '    self.hp = 10',
            ]}
            highlightLine={s2Phase === 1 ? 1 : s2Phase === 2 ? 2 : 0}
            minWidth={290}
            fontSize="0.92rem"
          />

          <div
            className="cm-card-rise"
            style={{
              borderRadius: '16px',
              background: 'rgba(15, 23, 42, 0.25)',
              border: '2.5px solid rgba(255, 255, 255, 0.45)',
              padding: '12px 14px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                fontWeight: 900,
                color: '#fef08a',
              }}
            >
              self (d1)
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <MemoryBox
                label="self.name"
                value={s2Phase >= 1 ? '"Max"' : '...'}
                accent="#2563eb"
                active={s2Phase === 1}
                dim={s2Phase < 1}
              />
              <MemoryBox
                label="self.hp"
                value={s2Phase >= 2 ? '10' : '...'}
                accent="#059669"
                active={s2Phase === 2}
                dim={s2Phase < 2}
              />
            </div>
          </div>
        </div>

        {s2Phase >= 3 && (
          <StatusPill text='d1.name == "Max", d1.hp == 10' bg="#0f172a" color="#4ade80" pulse />
        )}
      </SceneStage>
    );
  }

  // Scene 3: d1("Max") vs d2("Luna") independent attributes
  return (
    <SceneStage stageKey={`init-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '24px', alignItems: 'stretch' }}>
        <div
          className={s3Phase === 1 ? 'cm-zoom-ring' : 'cm-card-rise'}
          style={{
            width: '240px',
            borderRadius: '16px',
            background: '#ffffff',
            border: s3Phase === 1 ? '3px solid #F4C427' : '2.5px solid #2563eb',
            padding: '10px 14px',
            boxShadow: '0 10px 22px rgba(15, 23, 42, 0.18)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 900, color: '#2563eb', marginBottom: '8px' }}>
            d1 = Dog("Max")
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <MemoryBox label="name" value='"Max"' accent="#2563eb" active={s3Phase === 1} />
            <MemoryBox label="hp" value="10" accent="#0284c7" />
          </div>
        </div>

        <div
          className={s3Phase === 2 ? 'cm-zoom-ring' : 'cm-card-rise'}
          style={{
            width: '240px',
            borderRadius: '16px',
            background: '#ffffff',
            border: s3Phase === 2 ? '3px solid #F4C427' : '2.5px solid #db2777',
            padding: '10px 14px',
            boxShadow: '0 10px 22px rgba(15, 23, 42, 0.18)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 900, color: '#db2777', marginBottom: '8px' }}>
            d2 = Dog("Luna")
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <MemoryBox label="name" value='"Luna"' accent="#db2777" active={s3Phase === 2} />
            <MemoryBox label="hp" value="10" accent="#9333ea" />
          </div>
        </div>
      </div>

      {s3Phase >= 3 && (
        <StatusPill
          text='d1.name ("Max")  !=  d2.name ("Luna")'
          bg="#0f172a"
          color="#fef08a"
          pulse
        />
      )}
    </SceneStage>
  );
}

/* ============================================================================
 * 3. TryExceptConceptScene (Lv.79: try - except Exception Handling)
 * ============================================================================ */

const TRY_TILES = ['t', 'r', 'y', '!'];

export function TryExceptConceptScene({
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
        bgColor: '#DC5B53',
        mascot: {
          mood: 'tired',
          badge: 'CRASH!',
          badgeBg: '#b91c1c',
          speech: isEn
            ? 'Without protection, 10 / 0 crashes and halts the entire program!'
            : '보호막 없이 10 / 0을 실행하면 에러가 터지며 프로그램이 멈춰버려요!',
        },
      },
      {
        bgColor: '#4E7DE6',
        mascot: {
          mood: 'neutral',
          badge: 'SHIELD',
          badgeBg: '#1d4ed8',
          speech: isEn
            ? 'When an error hits inside try, remaining lines are skipped to except!'
            : 'try 안에서 에러가 나면 남은 줄을 건너뛰고 즉시 except 안전망으로 점프해요!',
        },
      },
      {
        bgColor: '#2E9E72',
        mascot: {
          mood: 'happy',
          badge: 'SAFE!',
          badgeBg: '#047857',
          speech: isEn
            ? 'After except catches the error, the rest of the program keeps running!'
            : 'except가 에러를 잡아낸 덕분에 다음 코드도 멈추지 않고 계속 실행돼요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, TRY_TILES.length, metas);

  // Scene 1 phases: 0=line 0, 1=crash on 10/0, 2=program halted
  const s1Phase = sceneLocalMs >= 2500 ? 2 : sceneLocalMs >= 1100 ? 1 : 0;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.boing();
    else if (p === 2) sfx.boing();
  });

  // Scene 2 phases: 0=enter try, 1=error on 10/0, 2=jump over skip to except, 3=run except body
  const s2Phase = sceneLocalMs >= 3800 ? 3 : sceneLocalMs >= 2400 ? 2 : sceneLocalMs >= 1100 ? 1 : 0;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.boing();
    else if (p === 2) sfx.pop(620);
    else if (p === 3) sfx.ding([523, 659]);
  });

  // Scene 3 phases: 0=try error, 1=except Safe!, 2=Continue..., 3=Program Alive!
  const s3Phase = sceneLocalMs >= 3600 ? 3 : sceneLocalMs >= 2300 ? 2 : sceneLocalMs >= 1000 ? 1 : 0;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    else if (p === 2) sfx.ding([523, 659, 784]);
    else if (p === 3) sfx.pop(760);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={TRY_TILES} subtitle="try: ... except:" cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`try-s1-${sceneCycleKey}`} gap={14}>
        <CodeCard
          label="NO PROTECTION"
          lines={['print("Start")', 'x = 10 / 0', 'print("End")']}
          highlightLine={s1Phase === 0 ? 0 : -1}
          errorLine={s1Phase >= 1 ? 1 : -1}
          minWidth={300}
          fontSize="1.05rem"
        />

        {s1Phase >= 1 && (
          <div
            className="cm-confused-shake"
            style={{
              padding: '10px 18px',
              borderRadius: '14px',
              background: '#7f1d1d',
              border: '2.5px solid #fca5a5',
              color: '#fef2f2',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.95rem',
              fontWeight: 900,
              boxShadow: '0 8px 20px rgba(127, 29, 29, 0.35)',
            }}
          >
            ZeroDivisionError: division by zero
          </div>
        )}

        {s1Phase >= 2 && (
          <StatusPill
            text={isEn ? 'print("End") -> NEVER RUNS (STOPPED)' : 'print("End") -> 실행 중단!'}
            bg="#0f172a"
            color="#fca5a5"
          />
        )}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`try-s2-${sceneCycleKey}`} gap={12}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <CodeCard
            dark
            label="TRY - EXCEPT"
            lines={[
              'try:',
              '    x = 10 / 0',
              '    print("Skip")',
              'except ZeroDivisionError:',
              '    print("Safe!")',
            ]}
            highlightLine={s2Phase === 0 ? 0 : s2Phase === 2 ? 3 : s2Phase === 3 ? 4 : -1}
            errorLine={s2Phase === 1 ? 1 : -1}
            minWidth={310}
            fontSize="0.92rem"
          />

          {/* Jump Flow Indicator */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              minWidth: '180px',
            }}
          >
            <StatusPill
              text="10 / 0 -> ERROR"
              bg={s2Phase >= 1 ? '#dc2626' : 'rgba(15,23,42,0.4)'}
              color="#ffffff"
              pulse={s2Phase === 1}
            />
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.82rem',
                fontWeight: 900,
                color: s2Phase >= 2 ? '#fef08a' : 'rgba(255,255,255,0.45)',
                textDecoration: s2Phase >= 2 ? 'line-through' : 'none',
              }}
            >
              skip print("Skip")
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '1.2rem',
                fontWeight: 900,
                color: s2Phase >= 2 ? '#fef08a' : 'rgba(255,255,255,0.35)',
              }}
            >
              | JUMP! v
            </div>
            <MemoryBox
              label="SAFETY NET"
              value="except:"
              accent="#059669"
              active={s2Phase >= 2}
              dim={s2Phase < 2}
              badge={s2Phase >= 3 ? 'CATCH!' : undefined}
            />
          </div>
        </div>
      </SceneStage>
    );
  }

  // Scene 3: Recovery & continue running
  return (
    <SceneStage stageKey={`try-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <CodeCard
          dark
          label="KEEP RUNNING"
          lines={[
            'try:',
            '    x = 10 / 0',
            'except:',
            '    print("Safe!")',
            'print("Continue...")',
          ]}
          errorLine={s3Phase === 0 ? 1 : -1}
          highlightLine={s3Phase === 1 ? 3 : s3Phase >= 2 ? 4 : -1}
          minWidth={265}
          fontSize="0.92rem"
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
          <TerminalBox
            lines={
              s3Phase >= 2
                ? ['Safe!', 'Continue...']
                : s3Phase >= 1
                  ? ['Safe!']
                  : ['...']
            }
            minWidth={195}
          />
          {s3Phase >= 3 && (
            <StatusPill
              text={isEn ? 'Program Alive!' : '프로그램 정상 계속!'}
              bg="#0f172a"
              color="#4ade80"
              pulse
            />
          )}
        </div>
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 4. ClassInheritConceptScene (Lv.111: Inheritance, Overriding & super())
 * ============================================================================ */

const SUPER_TILES = ['s', 'u', 'p', 'e', 'r'];

export function ClassInheritConceptScene({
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
        bgColor: '#4A90D9',
        mascot: {
          mood: 'happy',
          badge: 'INHERIT',
          badgeBg: '#1d4ed8',
          speech: isEn
            ? 'Writing Dog(Animal) lets Dog inherit attributes and methods from Animal!'
            : 'Dog(Animal)처럼 부모를 적으면 속성과 메서드를 그대로 물려받아요!',
        },
      },
      {
        bgColor: '#8B5CF6',
        mascot: {
          mood: 'neutral',
          badge: 'OVERRIDE',
          badgeBg: '#6d28d9',
          speech: isEn
            ? 'Redefining speak() in Dog overrides Animal.speak()!'
            : '자식 클래스에 speak()를 다시 정의하면 자식 메서드가 우선 실행돼요!',
        },
      },
      {
        bgColor: '#0D9488',
        mascot: {
          mood: 'happy',
          badge: 'super()',
          badgeBg: '#0f766e',
          speech: isEn
            ? 'super().__init__(name) calls the parent constructor to set shared data!'
            : 'super().__init__(name)으로 부모 생성자를 불러 공통 속성을 채워요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, SUPER_TILES.length, metas);

  // Scene 1 phases: 0=Animal parent, 1=inherit arrow, 2=Dog child gains all + bark, 3=summary
  const s1Phase = sceneLocalMs >= 3700 ? 3 : sceneLocalMs >= 2300 ? 2 : sceneLocalMs >= 1000 ? 1 : 0;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(520);
    else if (p === 2) sfx.pop(660);
    else if (p === 3) sfx.ding([523, 659, 784]);
  });

  // Scene 2 phases: 0=both speak, 1=d.speak() called, 2=Dog.speak wins, 3=output Woof!
  const s2Phase = sceneLocalMs >= 3600 ? 3 : sceneLocalMs >= 2300 ? 2 : sceneLocalMs >= 1000 ? 1 : 0;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    else if (p === 2) sfx.pop(700);
    else if (p === 3) sfx.ding([523, 659, 784]);
  });

  // Scene 3 phases: 0=Dog init, 1=super().__init__(name) fills name, 2=self.breed fills breed, 3=complete
  const s3Phase = sceneLocalMs >= 4000 ? 3 : sceneLocalMs >= 2500 ? 2 : sceneLocalMs >= 1100 ? 1 : 0;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    else if (p === 2) sfx.pop(680);
    else if (p === 3) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={SUPER_TILES} subtitle="class Dog(Animal):" cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`inh-s1-${sceneCycleKey}`} gap={10}>
        {/* Parent Card */}
        <div
          className="cm-card-rise"
          style={{
            width: '420px',
            borderRadius: '14px',
            background: '#ffffff',
            border: '2.5px solid #1d4ed8',
            padding: '10px 16px',
            boxShadow: '0 8px 18px rgba(15, 23, 42, 0.16)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#1d4ed8', marginBottom: '6px' }}>
            PARENT: class Animal
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <StatusPill text="self.name" bg="#dbeafe" color="#1e3a8a" />
            <StatusPill text="eat()" bg="#dbeafe" color="#1e3a8a" />
            <StatusPill text="speak()" bg="#dbeafe" color="#1e3a8a" />
          </div>
        </div>

        {/* Inheritance Arrow */}
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.9rem',
            fontWeight: 900,
            color: s1Phase >= 1 ? '#fef08a' : 'rgba(255,255,255,0.35)',
          }}
        >
          | inherits v
        </div>

        {/* Child Card */}
        <div
          className={s1Phase >= 2 ? 'cm-bubble-pop' : undefined}
          style={{
            width: '420px',
            borderRadius: '14px',
            background: '#ffffff',
            border: s1Phase >= 2 ? '3px solid #F4C427' : '2.5px solid #059669',
            padding: '10px 16px',
            boxShadow: '0 8px 18px rgba(15, 23, 42, 0.16)',
            fontFamily: 'var(--font-mono)',
            opacity: s1Phase >= 1 ? 1 : 0.45,
          }}
        >
          <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#059669', marginBottom: '6px' }}>
            CHILD: class Dog(Animal)
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {s1Phase >= 1 && <StatusPill text="self.name" bg="#e0f2fe" color="#0369a1" />}
            {s1Phase >= 1 && <StatusPill text="eat()" bg="#e0f2fe" color="#0369a1" />}
            {s1Phase >= 2 && <StatusPill text="+ bark()" bg="#059669" color="#ffffff" pulse />}
          </div>
        </div>

        {s1Phase >= 3 && <StatusPill text="d.eat() & d.bark() -> Both work!" bg="#0f172a" color="#4ade80" />}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`inh-s2-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'stretch' }}>
          {/* Parent speak */}
          <div
            style={{
              width: '235px',
              borderRadius: '14px',
              background: '#ffffff',
              border: '2.5px solid #94a3b8',
              padding: '10px 14px',
              fontFamily: 'var(--font-mono)',
              opacity: s2Phase >= 2 ? 0.42 : 1,
              transition: 'opacity 0.25s',
            }}
          >
            <div style={{ fontSize: '0.74rem', fontWeight: 900, color: '#64748b', marginBottom: '6px' }}>
              Animal.speak()
            </div>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#334155' }}>
              {renderPyCode('print("...")')}
            </div>
          </div>

          {/* Child speak (override) */}
          <div
            className={s2Phase >= 2 ? 'cm-zoom-ring' : 'cm-card-rise'}
            style={{
              width: '235px',
              borderRadius: '14px',
              background: '#ffffff',
              border: s2Phase >= 2 ? '3px solid #F4C427' : '2.5px solid #7c3aed',
              padding: '10px 14px',
              boxShadow: '0 10px 22px rgba(15, 23, 42, 0.2)',
              fontFamily: 'var(--font-mono)',
            }}
          >
            <div style={{ fontSize: '0.74rem', fontWeight: 900, color: '#7c3aed', marginBottom: '6px' }}>
              Dog.speak() [OVERRIDE]
            </div>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a' }}>
              {renderPyCode('print("Woof!")')}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <StatusPill
            text="d = Dog(); d.speak()"
            bg="#0f172a"
            color="#fef08a"
            pulse={s2Phase === 1}
          />
          {s2Phase >= 3 && <TerminalBox lines={['Woof!']} minWidth={165} />}
        </div>
      </SceneStage>
    );
  }

  // Scene 3: super().__init__(name)
  return (
    <SceneStage stageKey={`inh-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
        <CodeCard
          dark
          label="class Dog(Animal)"
          lines={[
            'def __init__(self, name, breed):',
            '    super().__init__(name)',
            '    self.breed = breed',
          ]}
          highlightLine={s3Phase === 1 ? 1 : s3Phase === 2 ? 2 : 0}
          minWidth={320}
          fontSize="0.88rem"
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <MemoryBox
            label="self.name"
            value={s3Phase >= 1 ? '"Max"' : '...'}
            accent="#2563eb"
            active={s3Phase === 1}
            dim={s3Phase < 1}
            badge={s3Phase >= 1 ? 'super()' : undefined}
          />
          <MemoryBox
            label="self.breed"
            value={s3Phase >= 2 ? '"Pug"' : '...'}
            accent="#059669"
            active={s3Phase === 2}
            dim={s3Phase < 2}
            badge={s3Phase >= 2 ? 'Dog' : undefined}
          />
        </div>
      </div>

      {s3Phase >= 3 && (
        <StatusPill
          text={isEn ? 'Parent + Child attributes ready!' : '부모 + 자식 속성 모두 완성!'}
          bg="#0f172a"
          color="#4ade80"
          pulse
        />
      )}
    </SceneStage>
  );
}

/* ============================================================================
 * 5. TryElseFinallyConceptScene (Lv.112: try - except - else - finally)
 * ============================================================================ */

const FINAL_TILES = ['f', 'i', 'n', 'a', 'l'];

function FlowBlock({
  title,
  sub,
  color,
  state,
}: {
  title: string;
  sub: string;
  color: string;
  state: 'idle' | 'active' | 'done' | 'skip' | 'error';
}) {
  const isHi = state === 'active' || state === 'error';
  return (
    <div
      className={state === 'error' ? 'cm-confused-shake' : state === 'active' ? 'cm-zoom-ring' : undefined}
      style={{
        width: '122px',
        borderRadius: '14px',
        background: state === 'skip' ? 'rgba(255,255,255,0.65)' : '#ffffff',
        border:
          state === 'error'
            ? '3px solid #ef4444'
            : state === 'active'
              ? '3px solid #F4C427'
              : `2.5px solid ${color}`,
        boxShadow: isHi ? '0 8px 20px rgba(15, 23, 42, 0.25)' : '0 4px 12px rgba(15, 23, 42, 0.14)',
        overflow: 'hidden',
        opacity: state === 'skip' ? 0.38 : 1,
        transition: 'opacity 0.22s ease, transform 0.22s ease',
        fontFamily: 'var(--font-mono)',
        textAlign: 'center',
      }}
    >
      <div style={{ background: color, color: '#ffffff', padding: '5px 8px', fontSize: '0.84rem', fontWeight: 900 }}>
        {title}
      </div>
      <div style={{ padding: '8px 6px', fontSize: '0.74rem', fontWeight: 800, color: '#0f172a' }}>
        {state === 'skip' ? 'SKIP' : sub}
      </div>
    </div>
  );
}

export function TryElseFinallyConceptScene({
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
        bgColor: '#2E9E6E',
        mascot: {
          mood: 'happy',
          badge: 'SUCCESS',
          badgeBg: '#047857',
          speech: isEn
            ? 'No error: try -> else -> finally runs, and except is skipped!'
            : '에러가 없으면 try -> else -> finally 순서로 실행되고 except는 건너뛰어요!',
        },
      },
      {
        bgColor: '#DC5B53',
        mascot: {
          mood: 'tired',
          badge: 'ERROR',
          badgeBg: '#b91c1c',
          speech: isEn
            ? 'On error: try -> except -> finally runs, and else is skipped!'
            : '에러가 나면 try -> except -> finally 순서로 실행되고 else는 건너뛰어요!',
        },
      },
      {
        bgColor: '#4C6EF5',
        mascot: {
          mood: 'happy',
          badge: 'ALWAYS',
          badgeBg: '#3730a3',
          speech: isEn
            ? 'Success or error, both paths always merge at finally!'
            : '성공하든 실패하든 두 경로 모두 마지막에는 반드시 finally에서 합류해요!',
        },
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, FINAL_TILES.length, metas);

  // Scene 1 phases: 0=try OK, 1=skip except & run else, 2=run finally, 3=output
  const s1Phase = sceneLocalMs >= 3900 ? 3 : sceneLocalMs >= 2600 ? 2 : sceneLocalMs >= 1200 ? 1 : 0;
  usePhaseSfx(sceneIndex === 1, s1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    else if (p === 2) sfx.pop(680);
    else if (p === 3) sfx.ding([523, 659, 784]);
  });

  // Scene 2 phases: 0=try error, 1=run except & skip else, 2=run finally, 3=output
  const s2Phase = sceneLocalMs >= 3900 ? 3 : sceneLocalMs >= 2600 ? 2 : sceneLocalMs >= 1200 ? 1 : 0;
  usePhaseSfx(sceneIndex === 2, s2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.boing();
    else if (p === 2) sfx.pop(660);
    else if (p === 3) sfx.ding([523, 659]);
  });

  // Scene 3 phases: 0=try start, 1=top success path, 2=bottom error path, 3=both merge at finally
  const s3Phase = sceneLocalMs >= 3400 ? 3 : sceneLocalMs >= 2200 ? 2 : sceneLocalMs >= 1000 ? 1 : 0;
  usePhaseSfx(sceneIndex === 3, s3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(540);
    else if (p === 2) sfx.pop(640);
    else if (p === 3) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return <KineticTitleStage tiles={FINAL_TILES} subtitle="try / except / else / finally" cycleKey={sceneCycleKey} />;
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`fin-s1-${sceneCycleKey}`} gap={16}>
        <StatusPill text="x = 10 / 2   (OK)" bg="#064e3b" color="#6ee7b7" />

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FlowBlock title="try" sub="10 / 2" color="#2563eb" state={s1Phase === 0 ? 'active' : 'done'} />
          <span style={{ color: '#fef08a', fontWeight: 900 }}>-&gt;</span>
          <FlowBlock title="except" sub="catch" color="#dc2626" state={s1Phase >= 1 ? 'skip' : 'idle'} />
          <span style={{ color: '#fef08a', fontWeight: 900 }}>-&gt;</span>
          <FlowBlock
            title="else"
            sub='print("OK")'
            color="#059669"
            state={s1Phase === 1 ? 'active' : s1Phase >= 2 ? 'done' : 'idle'}
          />
          <span style={{ color: '#fef08a', fontWeight: 900 }}>-&gt;</span>
          <FlowBlock
            title="finally"
            sub='print("End")'
            color="#7c3aed"
            state={s1Phase >= 2 ? 'active' : 'idle'}
          />
        </div>

        {s1Phase >= 3 && <TerminalBox lines={['OK', 'End']} minWidth={200} />}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`fin-s2-${sceneCycleKey}`} gap={16}>
        <StatusPill text="x = 10 / 0   (ZeroDivisionError)" bg="#7f1d1d" color="#fecaca" />

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FlowBlock title="try" sub="10 / 0" color="#2563eb" state={s2Phase === 0 ? 'error' : 'done'} />
          <span style={{ color: '#fef08a', fontWeight: 900 }}>-&gt;</span>
          <FlowBlock
            title="except"
            sub='print("Err")'
            color="#dc2626"
            state={s2Phase === 1 ? 'active' : s2Phase >= 2 ? 'done' : 'idle'}
          />
          <span style={{ color: '#fef08a', fontWeight: 900 }}>-&gt;</span>
          <FlowBlock title="else" sub="no error" color="#059669" state={s2Phase >= 1 ? 'skip' : 'idle'} />
          <span style={{ color: '#fef08a', fontWeight: 900 }}>-&gt;</span>
          <FlowBlock
            title="finally"
            sub='print("End")'
            color="#7c3aed"
            state={s2Phase >= 2 ? 'active' : 'idle'}
          />
        </div>

        {s2Phase >= 3 && <TerminalBox lines={['Err', 'End']} minWidth={200} />}
      </SceneStage>
    );
  }

  // Scene 3: 4-block merge flowchart summary
  return (
    <SceneStage stageKey={`fin-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <FlowBlock title="try" sub="run code" color="#2563eb" state={s3Phase === 0 ? 'active' : 'done'} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontFamily: 'var(--font-mono)', fontWeight: 900 }}>
          <span style={{ color: s3Phase >= 1 ? '#86efac' : 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>OK -&gt;</span>
          <span style={{ color: s3Phase >= 2 ? '#fca5a5' : 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>ERR -&gt;</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <FlowBlock title="else" sub="on success" color="#059669" state={s3Phase === 1 ? 'active' : 'done'} />
          <FlowBlock title="except" sub="on error" color="#dc2626" state={s3Phase === 2 ? 'active' : 'done'} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontFamily: 'var(--font-mono)', fontWeight: 900 }}>
          <span style={{ color: s3Phase >= 3 ? '#fef08a' : 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>--&gt;</span>
          <span style={{ color: s3Phase >= 3 ? '#fef08a' : 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>--&gt;</span>
        </div>

        <FlowBlock title="finally" sub="ALWAYS!" color="#7c3aed" state={s3Phase >= 3 ? 'active' : 'idle'} />
      </div>

      {s3Phase >= 3 && (
        <StatusPill
          text={isEn ? 'finally: Always executes!' : 'finally: 성공/실패 상관없이 항상 실행!'}
          bg="#0f172a"
          color="#fef08a"
          pulse
        />
      )}
    </SceneStage>
  );
}
