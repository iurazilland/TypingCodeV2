'use client';

import React, { useMemo } from 'react';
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
import type { ConceptSceneState } from './registry';

function LockIcon({ locked, color }: { locked: boolean; color: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {locked ? (
        <path
          d="M7 10V7a5 5 0 0 1 10 0v3"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M7 10V7a5 5 0 0 1 9.5-2"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      )}
      <rect x="5" y="10" width="14" height="10" rx="3" fill={color} />
      <circle cx="12" cy="15" r="1.6" fill="#ffffff" />
    </svg>
  );
}

/* ============================================================================
 * 1. Lv.58 — TupleUnpackConceptScene
 * ========================================================================== */
const TUPLE_TILES = ['T', 'U', 'P', 'L', 'E'];

export function TupleUnpackConceptScene({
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
        mascot: {
          mood: 'neutral',
          badge: '( )',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Tuples () are locked — you cannot change them!'
            : '튜플 ()은 자물쇠가 걸려 수정할 수 없어요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'happy',
          badge: 'x, y',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'Unpack tuple values into variables at once!'
            : '튜플의 값을 여러 변수에 한 번에 담을 수 있어요!',
        },
        transition: 'iris',
        irisColor: '#8B5CF6',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: '[ ] vs ( )',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Lists use [ ] (mutable), tuples use ( ) (locked)!'
            : '리스트는 [ ] 수정 가능, 튜플은 ( ) 수정 불가!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, TUPLE_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2900 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.boing();
  });

  const sc2Phase =
    sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2300 ? 1 : sceneLocalMs < 3500 ? 2 : 3;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.pop(700);
    if (p === 3) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={TUPLE_TILES}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    const listFirstVal = sc1Phase >= 1 ? '9' : '1';
    const tupleErr = sc1Phase >= 2;

    return (
      <SceneStage stageKey={`tuple-s1-${sceneCycleKey}`} gap={14}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'stretch', justifyContent: 'center' }}>
          {/* List (mutable) */}
          <div
            className="cm-card-rise"
            style={{
              width: '286px',
              borderRadius: '18px',
              background: '#ffffff',
              border: '2.5px solid #2563eb',
              boxShadow: '0 10px 24px rgba(15, 23, 42, 0.14)',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LockIcon locked={false} color="#2563eb" />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.9rem',
                  fontWeight: 900,
                  color: '#2563eb',
                }}
              >
                list [ ]
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-mono)',
                fontSize: '1.15rem',
                fontWeight: 900,
              }}
            >
              <span style={{ color: '#2563eb' }}>[</span>
              <span
                key={`lv-${listFirstVal}`}
                className={sc1Phase >= 1 ? 'cm-zoom-ring' : undefined}
                style={{
                  padding: '6px 14px',
                  borderRadius: '10px',
                  background: sc1Phase >= 1 ? '#dcfce7' : '#eff6ff',
                  border: sc1Phase >= 1 ? '2px solid #16a34a' : '2px solid #93c5fd',
                  color: '#0f172a',
                }}
              >
                {listFirstVal}
              </span>
              <span style={{ color: '#64748b' }}>,</span>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: '10px',
                  background: '#eff6ff',
                  border: '2px solid #93c5fd',
                  color: '#0f172a',
                }}
              >
                2
              </span>
              <span style={{ color: '#2563eb' }}>]</span>
            </div>

            <div
              style={{
                width: '100%',
                padding: '7px 10px',
                borderRadius: '10px',
                background: '#f8fafc',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                fontWeight: 700,
                textAlign: 'center',
                border: '1.5px solid #e2e8f0',
              }}
            >
              {renderPyCode('a[0] = 9')}
            </div>

            <div style={{ minHeight: '36px', display: 'flex', alignItems: 'center' }}>
              {sc1Phase >= 1 && <StatusPill text="OK -> [9, 2]" bg="#10b981" />}
            </div>
          </div>

          {/* Tuple (immutable) */}
          <div
            key={`tuple-box-${tupleErr ? 'err' : 'ok'}`}
            className={tupleErr ? 'cm-confused-shake' : 'cm-card-rise'}
            style={{
              width: '286px',
              borderRadius: '18px',
              background: '#ffffff',
              border: tupleErr ? '3px solid #ef4444' : '2.5px solid #7c3aed',
              boxShadow: tupleErr
                ? '0 0 0 4px rgba(239,68,68,0.22), 0 10px 24px rgba(15,23,42,0.16)'
                : '0 10px 24px rgba(15, 23, 42, 0.14)',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LockIcon locked color={tupleErr ? '#ef4444' : '#7c3aed'} />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.9rem',
                  fontWeight: 900,
                  color: tupleErr ? '#ef4444' : '#7c3aed',
                }}
              >
                tuple ( )
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-mono)',
                fontSize: '1.15rem',
                fontWeight: 900,
              }}
            >
              <span style={{ color: '#7c3aed' }}>(</span>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: '10px',
                  background: '#f5f3ff',
                  border: '2px solid #c4b5fd',
                  color: '#0f172a',
                }}
              >
                1
              </span>
              <span style={{ color: '#64748b' }}>,</span>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: '10px',
                  background: '#f5f3ff',
                  border: '2px solid #c4b5fd',
                  color: '#0f172a',
                }}
              >
                2
              </span>
              <span style={{ color: '#7c3aed' }}>)</span>
            </div>

            <div
              style={{
                width: '100%',
                padding: '7px 10px',
                borderRadius: '10px',
                background: tupleErr ? 'rgba(239, 68, 68, 0.12)' : '#f8fafc',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                fontWeight: 700,
                textAlign: 'center',
                border: tupleErr ? '1.5px solid #ef4444' : '1.5px solid #e2e8f0',
              }}
            >
              {renderPyCode('t[0] = 9')}
            </div>

            <div style={{ minHeight: '36px', display: 'flex', alignItems: 'center' }}>
              {tupleErr && <StatusPill text="TypeError!" bg="#ef4444" />}
            </div>
          </div>
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`tuple-s2-${sceneCycleKey}`} gap={10}>
        <CodeCard lines={['x, y = (10, 20)']} highlightLine={0} minWidth={270} fontSize="1.1rem" />

        {/* Source tuple */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '8px 18px',
            borderRadius: '14px',
            background: '#ffffff',
            border: '2.5px solid #7c3aed',
            boxShadow: '0 6px 16px rgba(15,23,42,0.12)',
            fontFamily: 'var(--font-mono)',
            fontWeight: 900,
            fontSize: '1.1rem',
          }}
        >
          <span style={{ color: '#7c3aed' }}>(</span>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: '8px',
              background: sc2Phase >= 1 ? '#F4C427' : '#f5f3ff',
              color: '#0f172a',
              transition: 'all 0.25s ease',
            }}
          >
            10
          </span>
          <span style={{ color: '#64748b' }}>,</span>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: '8px',
              background: sc2Phase >= 2 ? '#5BB7DF' : '#f5f3ff',
              color: sc2Phase >= 2 ? '#ffffff' : '#0f172a',
              transition: 'all 0.25s ease',
            }}
          >
            20
          </span>
          <span style={{ color: '#7c3aed' }}>)</span>
        </div>

        {/* SVG Unpacking Arrows */}
        <svg width="260" height="38" viewBox="0 0 260 38" fill="none" aria-hidden="true">
          <path
            d="M104 2 C92 18, 70 20, 62 34"
            stroke={sc2Phase >= 1 ? '#d97706' : '#cbd5e1'}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <polygon
            points="56,28 62,37 69,29"
            fill={sc2Phase >= 1 ? '#d97706' : '#cbd5e1'}
          />
          <path
            d="M156 2 C168 18, 190 20, 198 34"
            stroke={sc2Phase >= 2 ? '#0284c7' : '#cbd5e1'}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <polygon
            points="191,29 198,37 204,28"
            fill={sc2Phase >= 2 ? '#0284c7' : '#cbd5e1'}
          />
        </svg>

        {/* Destination variable boxes */}
        <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }}>
          <MemoryBox
            label="x"
            value={sc2Phase >= 1 ? '10' : '?'}
            accent="#d97706"
            active={sc2Phase === 1}
            dim={sc2Phase < 1}
          />
          <MemoryBox
            label="y"
            value={sc2Phase >= 2 ? '20' : '?'}
            accent="#0284c7"
            active={sc2Phase === 2}
            dim={sc2Phase < 2}
          />
        </div>

        <div style={{ minHeight: '34px', display: 'flex', alignItems: 'center' }}>
          {sc2Phase >= 3 && <StatusPill text="x == 10, y == 20" bg="#10b981" pulse />}
        </div>
      </SceneStage>
    );
  }

  // Scene 3: Summary contrast card — List [ ] vs Tuple ( )
  return (
    <SceneStage stageKey={`tuple-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'stretch', justifyContent: 'center' }}>
        {/* Left: List (mutable) */}
        <div
          className="cm-card-rise"
          style={{
            width: '286px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #2563eb',
            boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <LockIcon locked={false} color="#2563eb" />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.96rem',
                fontWeight: 900,
                color: '#2563eb',
              }}
            >
              List [ ]
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.16rem',
              fontWeight: 900,
            }}
          >
            <span style={{ color: '#2563eb' }}>[</span>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: '10px',
                background: '#eff6ff',
                border: '2px solid #93c5fd',
                color: '#0f172a',
              }}
            >
              10
            </span>
            <span style={{ color: '#64748b' }}>,</span>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: '10px',
                background: '#eff6ff',
                border: '2px solid #93c5fd',
                color: '#0f172a',
              }}
            >
              20
            </span>
            <span style={{ color: '#2563eb' }}>]</span>
          </div>

          <div
            style={{
              width: '100%',
              padding: '6px 10px',
              borderRadius: '10px',
              background: '#f8fafc',
              border: '1.5px solid #dbeafe',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.86rem',
              fontWeight: 700,
              textAlign: 'center',
            }}
          >
            {renderPyCode('a[0] = 99')}
          </div>

          <StatusPill
            text={isEn ? '✏️ Mutable (Editable)' : '✏️ 수정 가능'}
            bg="#2563eb"
            color="#ffffff"
          />
        </div>

        {/* Right: Tuple (immutable) */}
        <div
          className={sc3Phase >= 2 ? 'cm-zoom-ring' : 'cm-card-rise'}
          style={{
            width: '286px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #7c3aed',
            boxShadow:
              sc3Phase >= 2
                ? '0 0 0 4px rgba(124,58,237,0.22), 0 10px 24px rgba(15,23,42,0.16)'
                : '0 10px 24px rgba(15,23,42,0.14)',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <LockIcon locked color="#7c3aed" />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.96rem',
                fontWeight: 900,
                color: '#7c3aed',
              }}
            >
              Tuple ( )
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.16rem',
              fontWeight: 900,
            }}
          >
            <span style={{ color: '#7c3aed' }}>(</span>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: '10px',
                background: '#f5f3ff',
                border: '2px solid #c4b5fd',
                color: '#0f172a',
              }}
            >
              10
            </span>
            <span style={{ color: '#64748b' }}>,</span>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: '10px',
                background: '#f5f3ff',
                border: '2px solid #c4b5fd',
                color: '#0f172a',
              }}
            >
              20
            </span>
            <span style={{ color: '#7c3aed' }}>)</span>
          </div>

          <div
            style={{
              width: '100%',
              padding: '6px 10px',
              borderRadius: '10px',
              background: '#f8fafc',
              border: '1.5px solid #ede9fe',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.86rem',
              fontWeight: 700,
              textAlign: 'center',
            }}
          >
            {renderPyCode('x, y = (10, 20)')}
          </div>

          <StatusPill
            text={isEn ? '🔒 Immutable (Locked)' : '🔒 수정 불가'}
            bg="#7c3aed"
            color="#ffffff"
            pulse={sc3Phase >= 2}
          />
        </div>
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 2. Lv.60 — DictBasicConceptScene
 * ========================================================================== */
const DICT_TILES = ['D', 'I', 'C', 'T'];

export function DictBasicConceptScene({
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
        mascot: {
          mood: 'neutral',
          badge: 'k:v',
          badgeBg: '#0d9488',
          speech: isEn
            ? 'Dicts use name tags (keys) instead of numbers!'
            : '딕셔너리는 번호 대신 이름표(키)로 값을 저장해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#CCFBF1',
        mascot: {
          mood: 'happy',
          badge: '["hp"]',
          badgeBg: '#0f766e',
          speech: isEn
            ? 'Put a key inside [ ] to jump straight to its value!'
            : '대괄호에 키 이름을 넣으면 짝지어진 값이 바로 나와요!',
        },
        transition: 'iris',
        irisColor: '#14B8A6',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'in',
          badgeBg: '#d97706',
          speech: isEn
            ? 'Assign a key to add/update, and check with in!'
            : '새 키를 대입해 추가하고, in으로 키가 있는지 확인해요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, DICT_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2900 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(580);
    if (p === 2) sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2600 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(640);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2800 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={DICT_TILES}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`dict-s1-${sceneCycleKey}`} gap={14}>
        {/* List row */}
        <div
          className="cm-card-rise"
          style={{
            width: '540px',
            borderRadius: '16px',
            background: '#ffffff',
            border: '2.5px solid #2563eb',
            padding: '12px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 8px 18px rgba(15,23,42,0.12)',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#2563eb' }}>
            list [ ]
            <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700 }}>
              {isEn ? 'by number' : '번호(인덱스)'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <MemoryBox label="0" value="100" accent="#2563eb" />
            <MemoryBox label="1" value="50" accent="#2563eb" />
            <MemoryBox label="2" value="1" accent="#2563eb" />
          </div>
        </div>

        {/* Dict row */}
        {sc1Phase >= 1 && (
          <div
            className="cm-card-rise"
            style={{
              width: '540px',
              borderRadius: '16px',
              background: '#ffffff',
              border: '3px solid #0d9488',
              padding: '12px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 10px 22px rgba(13,148,136,0.2)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#0d9488' }}>
              dict {'{}'}
              <div style={{ fontSize: '0.72rem', color: '#0f766e', fontWeight: 700 }}>
                {isEn ? 'by key name' : '이름표(키)'}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <MemoryBox label='"hp"' value="100" accent="#0d9488" active={sc1Phase >= 2} />
              <MemoryBox label='"mp"' value="50" accent="#0d9488" active={sc1Phase >= 2} />
              <MemoryBox label='"lv"' value="1" accent="#0d9488" active={sc1Phase >= 2} />
            </div>
          </div>
        )}
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`dict-s2-${sceneCycleKey}`} gap={12}>
        <CodeCard
          lines={['hero = {"hp": 100, "mp": 50}', 'print(hero["hp"])']}
          highlightLine={sc2Phase >= 1 ? 1 : 0}
          minWidth={360}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <MemoryBox
            label='"hp"'
            value="100"
            accent="#0d9488"
            active={sc2Phase >= 1}
            badge={sc2Phase >= 1 ? 'MATCH' : undefined}
          />
          <MemoryBox label='"mp"' value="50" accent="#0d9488" dim={sc2Phase >= 1} />
          {sc2Phase >= 2 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.3rem',
                  fontWeight: 900,
                  color: '#0f766e',
                }}
              >
                -&gt;
              </span>
              <TerminalBox lines={['100']} minWidth={140} />
            </div>
          )}
        </div>
      </SceneStage>
    );
  }

  // Scene 3: Add/update & `in` membership
  return (
    <SceneStage stageKey={`dict-s3-${sceneCycleKey}`} gap={12}>
      <CodeCard
        lines={['hero["lv"] = 2', '"lv" in hero']}
        highlightLine={sc3Phase === 1 ? 0 : sc3Phase >= 2 ? 1 : -1}
        minWidth={300}
      />

      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <MemoryBox label='"hp"' value="100" accent="#0d9488" dim={sc3Phase >= 2} />
        <MemoryBox label='"mp"' value="50" accent="#0d9488" dim={sc3Phase >= 2} />
        {sc3Phase >= 1 && (
          <MemoryBox
            label='"lv"'
            value="2"
            accent="#d97706"
            active={sc3Phase >= 1}
            badge={sc3Phase === 1 ? 'NEW' : 'FOUND'}
          />
        )}
      </div>

      <div style={{ minHeight: '36px', display: 'flex', alignItems: 'center' }}>
        {sc3Phase >= 2 && <StatusPill text='"lv" in hero  ->  True' bg="#10b981" pulse />}
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 3. Lv.63 — SetBasicConceptScene
 * ========================================================================== */
const SET_TILES = ['S', 'E', 'T'];
const SET_INPUT = [
  { val: '1', dup: false },
  { val: '2', dup: false },
  { val: '2', dup: true },
  { val: '3', dup: false },
  { val: '1', dup: true },
];

export function SetBasicConceptScene({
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
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: 'set()',
          badgeBg: '#059669',
          speech: isEn
            ? 'set() bounces away duplicates automatically!'
            : 'set() 필터를 통과하면 중복 값이 튕겨 나가요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#E0F2FE',
        mascot: {
          mood: 'neutral',
          badge: '.add()',
          badgeBg: '#2563eb',
          speech: isEn
            ? '.add() keeps new values and ignores existing ones!'
            : '새 값은 .add()로 들어가고, 이미 있는 값은 무시돼요!',
        },
        transition: 'iris',
        irisColor: '#22C55E',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: '[ ] vs { }',
          badgeBg: '#059669',
          speech: isEn
            ? 'Lists [ ] keep duplicates, sets { } remove duplicates!'
            : '리스트 [ ]는 순서·중복 유지, 집합 { }은 중복 자동 제거!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, SET_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2700 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.boing();
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc2Phase = sceneLocalMs < 1200 ? 0 : sceneLocalMs < 2900 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(650);
    if (p === 2) sfx.boing();
  });

  const sc3Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2200 ? 1 : 2;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 0) sfx.pop(520);
    else if (p === 1) sfx.pop(640);
    else sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={SET_TILES}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`set-s1-${sceneCycleKey}`} gap={12}>
        {/* Raw list cards */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#475569' }}>
            [
          </span>
          {SET_INPUT.map((item, idx) => {
            const bounced = item.dup && sc1Phase >= 1;
            return (
              <div
                key={idx}
                className={bounced ? 'cm-confused-shake' : 'cm-bubble-pop'}
                style={{
                  position: 'relative',
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: bounced ? '#fee2e2' : '#ffffff',
                  border: bounced ? '2.5px solid #ef4444' : '2.5px solid #059669',
                  color: bounced ? '#ef4444' : '#0f172a',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.2rem',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: bounced ? 'line-through' : 'none',
                  transform: bounced ? 'translateY(-14px) rotate(14deg)' : 'none',
                  opacity: bounced ? 0.55 : 1,
                  transition: 'all 0.3s ease',
                  boxShadow: '0 6px 12px rgba(15,23,42,0.12)',
                }}
              >
                {item.val}
              </div>
            );
          })}
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 900, color: '#475569' }}>
            ]
          </span>
        </div>

        {/* Filter funnel pill */}
        <StatusPill text="v   set( )   v" bg="#059669" />

        {/* Filtered set result */}
        <div style={{ minHeight: '72px', display: 'flex', alignItems: 'center' }}>
          {sc1Phase >= 2 && (
            <div
              className="cm-zoom-ring"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 22px',
                borderRadius: '18px',
                background: '#ffffff',
                border: '3px solid #059669',
                boxShadow: '0 10px 24px rgba(5,150,105,0.22)',
                fontFamily: 'var(--font-mono)',
                fontSize: '1.25rem',
                fontWeight: 900,
                color: '#059669',
              }}
            >
              <span>{'{'}</span>
              {['1', '2', '3'].map((n) => (
                <span
                  key={n}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: '#dcfce7',
                    color: '#0f172a',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {n}
                </span>
              ))}
              <span>{'}'}</span>
            </div>
          )}
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const items = sc2Phase >= 1 ? ['1', '2', '3', '4'] : ['1', '2', '3'];
    return (
      <SceneStage stageKey={`set-s2-${sceneCycleKey}`} gap={14}>
        <CodeCard
          lines={['s = {1, 2, 3}', 's.add(4)', 's.add(2)']}
          highlightLine={sc2Phase === 0 ? 0 : sc2Phase === 1 ? 1 : 2}
          minWidth={280}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 20px',
              borderRadius: '18px',
              background: '#ffffff',
              border: '3px solid #2563eb',
              boxShadow: '0 8px 20px rgba(15,23,42,0.14)',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.2rem',
              fontWeight: 900,
            }}
          >
            <span style={{ color: '#2563eb' }}>{'{'}</span>
            {items.map((n) => {
              const isNew = n === '4' && sc2Phase === 1;
              const isDupHit = n === '2' && sc2Phase === 2;
              return (
                <span
                  key={n}
                  className={isNew ? 'cm-zoom-ring' : undefined}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: isNew ? '#F4C427' : isDupHit ? '#fef3c7' : '#eff6ff',
                    border: isDupHit ? '2px solid #f59e0b' : '2px solid transparent',
                    color: '#0f172a',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {n}
                </span>
              );
            })}
            <span style={{ color: '#2563eb' }}>{'}'}</span>
          </div>

          {sc2Phase === 2 && (
            <div className="cm-confused-shake">
              <StatusPill text="2 -> ignored" bg="#f59e0b" color="#0f172a" />
            </div>
          )}
        </div>
      </SceneStage>
    );
  }

  // Scene 3: Summary contrast card — List [ ] vs Set { }
  return (
    <SceneStage stageKey={`set-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'stretch', justifyContent: 'center' }}>
        {/* Left: List (ordered, allows duplicates) */}
        <div
          className="cm-card-rise"
          style={{
            width: '286px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #2563eb',
            boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.96rem',
              fontWeight: 900,
              color: '#2563eb',
            }}
          >
            List [ ]
          </span>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.1rem',
              fontWeight: 900,
            }}
          >
            <span style={{ color: '#2563eb' }}>[</span>
            {['1', '2', '2', '3'].map((v, idx) => {
              const isDup = v === '2';
              return (
                <span
                  key={idx}
                  style={{
                    width: '36px',
                    height: '38px',
                    borderRadius: '9px',
                    background: isDup ? '#fef3c7' : '#eff6ff',
                    border: isDup ? '2px solid #f59e0b' : '2px solid #93c5fd',
                    color: '#0f172a',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {v}
                </span>
              );
            })}
            <span style={{ color: '#2563eb' }}>]</span>
          </div>

          <div
            style={{
              width: '100%',
              padding: '6px 10px',
              borderRadius: '10px',
              background: '#f8fafc',
              border: '1.5px solid #dbeafe',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.84rem',
              fontWeight: 700,
              textAlign: 'center',
            }}
          >
            {renderPyCode('nums = [1, 2, 2, 3]')}
          </div>

          <StatusPill
            text={isEn ? 'Order O · Duplicates O' : '순서 O · 중복 O'}
            bg="#2563eb"
            color="#ffffff"
          />
        </div>

        {/* Right: Set (auto deduplicate) */}
        <div
          className={sc3Phase >= 2 ? 'cm-zoom-ring' : 'cm-card-rise'}
          style={{
            width: '286px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #059669',
            boxShadow:
              sc3Phase >= 2
                ? '0 0 0 4px rgba(5,150,105,0.22), 0 10px 24px rgba(15,23,42,0.16)'
                : '0 10px 24px rgba(15,23,42,0.14)',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.96rem',
              fontWeight: 900,
              color: '#059669',
            }}
          >
            Set {'{ }'}
          </span>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.1rem',
              fontWeight: 900,
            }}
          >
            <span style={{ color: '#059669' }}>{'{'}</span>
            {['1', '2', '3'].map((v) => (
              <span
                key={v}
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '9px',
                  background: '#dcfce7',
                  border: '2px solid #34d399',
                  color: '#0f172a',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {v}
              </span>
            ))}
            <span style={{ color: '#059669' }}>{'}'}</span>
          </div>

          <div
            style={{
              width: '100%',
              padding: '6px 10px',
              borderRadius: '10px',
              background: '#f8fafc',
              border: '1.5px solid #d1fae5',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.84rem',
              fontWeight: 700,
              textAlign: 'center',
            }}
          >
            {renderPyCode('uniq = {1, 2, 3}')}
          </div>

          <StatusPill
            text={isEn ? 'Auto Deduplicate ✨' : '중복 자동 제거 ✨'}
            bg="#059669"
            color="#ffffff"
            pulse={sc3Phase >= 2}
          />
        </div>
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 4. Lv.84 — List2DConceptScene
 * ========================================================================== */
const GRID_TILES = ['G', 'R', 'I', 'D'];
const GRID_DATA = [
  [1, 2, 3],
  [4, 5, 6],
];

function GridTable({
  showRowIdx = true,
  showColIdx = true,
  activeRow = -1,
  activeCell = null,
  dimOtherRows = false,
  compact = false,
}: {
  showRowIdx?: boolean;
  showColIdx?: boolean;
  activeRow?: number;
  activeCell?: [number, number] | null;
  dimOtherRows?: boolean;
  compact?: boolean;
}) {
  const cellSize = compact ? 46 : 54;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {showColIdx && (
        <div
          style={{
            display: 'flex',
            gap: '8px',
            paddingLeft: showRowIdx ? '54px' : '0px',
          }}
        >
          {[0, 1, 2].map((c) => {
            const isColHi = activeCell !== null && activeCell[1] === c;
            return (
              <div
                key={c}
                className={isColHi ? 'cm-zoom-ring' : 'cm-bubble-pop'}
                style={{
                  width: `${cellSize}px`,
                  textAlign: 'center',
                  padding: '2px 0',
                  borderRadius: '999px',
                  background: isColHi ? '#F4C427' : '#ffffff',
                  color: isColHi ? '#0f172a' : '#2563eb',
                  border: '2px solid rgba(37,99,235,0.28)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                }}
              >
                c={c}
              </div>
            );
          })}
        </div>
      )}

      {GRID_DATA.map((row, r) => {
        const isRowHi = activeRow === r;
        const isRowDim = dimOtherRows && activeRow !== -1 && activeRow !== r;
        return (
          <div
            key={r}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              opacity: isRowDim ? 0.38 : 1,
              transition: 'opacity 0.25s ease',
            }}
          >
            {showRowIdx && (
              <div
                className={isRowHi ? 'cm-zoom-ring' : 'cm-bubble-pop'}
                style={{
                  width: '46px',
                  textAlign: 'center',
                  padding: '3px 0',
                  borderRadius: '999px',
                  background: isRowHi ? '#7c3aed' : '#ffffff',
                  color: isRowHi ? '#ffffff' : '#7c3aed',
                  border: '2px solid rgba(124,58,237,0.32)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                }}
              >
                r={r}
              </div>
            )}

            <div
              style={{
                display: 'flex',
                gap: '8px',
                padding: '4px',
                borderRadius: '14px',
                background: isRowHi ? 'rgba(124, 58, 237, 0.14)' : 'transparent',
                border: isRowHi ? '2px solid #7c3aed' : '2px solid transparent',
                transition: 'all 0.25s ease',
              }}
            >
              {row.map((val, c) => {
                const isCellHi = activeCell !== null && activeCell[0] === r && activeCell[1] === c;
                return (
                  <div
                    key={c}
                    className={isCellHi ? 'cm-zoom-ring' : undefined}
                    style={{
                      width: `${cellSize}px`,
                      height: `${cellSize}px`,
                      borderRadius: '12px',
                      background: isCellHi ? '#F4C427' : '#ffffff',
                      border: isCellHi ? '3px solid #0f172a' : '2.5px solid #cbd5e1',
                      color: '#0f172a',
                      fontFamily: 'var(--font-mono)',
                      fontSize: compact ? '1.1rem' : '1.25rem',
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isCellHi
                        ? '0 0 0 4px rgba(244,196,39,0.45), 0 8px 16px rgba(15,23,42,0.2)'
                        : '0 4px 10px rgba(15,23,42,0.1)',
                    }}
                  >
                    {val}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function List2DConceptScene({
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
        mascot: {
          mood: 'neutral',
          badge: '2x3',
          badgeBg: '#2563eb',
          speech: isEn
            ? 'A list of lists forms a 2D table of rows and columns!'
            : '리스트 안의 리스트는 행과 열이 있는 2차원 표가 돼요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#EDE9FE',
        mascot: {
          mood: 'happy',
          badge: '[1][2]',
          badgeBg: '#7c3aed',
          speech: isEn
            ? 'Pick row [1] first, then column [2] inside it!'
            : '먼저 행 [1]을 고르고, 그 안에서 열 [2]를 찾아요!',
        },
        transition: 'iris',
        irisColor: '#8B5CF6',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: 'for row',
          badgeBg: '#059669',
          speech: isEn
            ? 'Nested for loops visit every cell row by row!'
            : '중첩 for문으로 행마다 값을 돌며 합계를 구해요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, GRID_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    if (p === 2) sfx.ding([523, 659]);
  });

  const sc2Phase = sceneLocalMs < 1100 ? 0 : sceneLocalMs < 2500 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(600);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  // 6-cell traversal: 0..5
  const sc3Step = Math.min(5, Math.floor(sceneLocalMs / 750));
  usePhaseSfx(sceneIndex === 3, sc3Step, sceneCycleKey, (s) => {
    if (s === 2) sfx.ding([523, 659]);
    else if (s === 5) sfx.ding([523, 659, 784]);
    else sfx.pop(500 + s * 45);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={GRID_TILES}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    return (
      <SceneStage stageKey={`grid-s1-${sceneCycleKey}`} gap={14}>
        <CodeCard lines={['grid = [[1, 2, 3], [4, 5, 6]]']} highlightLine={0} minWidth={360} />

        <GridTable showRowIdx={sc1Phase >= 1} showColIdx={sc1Phase >= 2} />
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    return (
      <SceneStage stageKey={`grid-s2-${sceneCycleKey}`} gap={12}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 18px',
            borderRadius: '14px',
            background: '#ffffff',
            border: '2.5px solid #cbd5e1',
            fontFamily: 'var(--font-mono)',
            fontSize: '1.2rem',
            fontWeight: 900,
            boxShadow: '0 6px 16px rgba(15,23,42,0.12)',
          }}
        >
          <span style={{ color: '#0f172a' }}>grid</span>
          <span
            style={{
              padding: '2px 8px',
              borderRadius: '8px',
              background: sc2Phase >= 1 ? '#7c3aed' : '#f1f5f9',
              color: sc2Phase >= 1 ? '#ffffff' : '#475569',
              transition: 'all 0.25s ease',
            }}
          >
            [1]
          </span>
          <span
            style={{
              padding: '2px 8px',
              borderRadius: '8px',
              background: sc2Phase >= 2 ? '#F4C427' : '#f1f5f9',
              color: '#0f172a',
              transition: 'all 0.25s ease',
            }}
          >
            [2]
          </span>
          {sc2Phase >= 2 && (
            <span className="cm-bubble-pop" style={{ color: '#059669', marginLeft: '6px' }}>
              == 6
            </span>
          )}
        </div>

        <GridTable
          activeRow={sc2Phase >= 1 ? 1 : -1}
          activeCell={sc2Phase >= 2 ? [1, 2] : null}
          dimOtherRows={sc2Phase >= 1}
        />
      </SceneStage>
    );
  }

  // Scene 3: Nested for loop row-by-row sum
  const curR = sc3Step < 3 ? 0 : 1;
  const curC = sc3Step % 3;
  const rowTotals = [1, 3, 6, 4, 9, 15];
  const curTotal = rowTotals[sc3Step];
  const outLines: string[] = [];
  if (sc3Step >= 2) outLines.push('6');
  if (sc3Step >= 5) outLines.push('15');

  return (
    <SceneStage stageKey={`grid-s3-${sceneCycleKey}`} gap={12}>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <CodeCard
          lines={[
            'for row in grid:',
            '    total = 0',
            '    for x in row:',
            '        total += x',
            '    print(total)',
          ]}
          highlightLine={sc3Step === 2 || sc3Step === 5 ? 4 : 3}
          minWidth={240}
          fontSize="0.88rem"
        />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
          <GridTable activeRow={curR} activeCell={[curR, curC]} compact />
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <MemoryBox label="total" value={String(curTotal)} accent="#059669" active />
            <TerminalBox lines={outLines.length > 0 ? outLines : ['...']} minWidth={110} />
          </div>
        </div>
      </div>
    </SceneStage>
  );
}

/* ============================================================================
 * 5. Lv.87 — ListCopyConceptScene
 * ========================================================================== */
const COPY_TILES = ['C', 'O', 'P', 'Y'];

function ListBoxBadge({
  items,
  accent,
  highlightLast = false,
  shake = false,
}: {
  items: number[];
  accent: string;
  highlightLast?: boolean;
  shake?: boolean;
}) {
  return (
    <div
      className={shake ? 'cm-confused-shake' : 'cm-bubble-pop'}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 14px',
        borderRadius: '14px',
        background: '#ffffff',
        border: `2.5px solid ${accent}`,
        boxShadow: '0 6px 14px rgba(15,23,42,0.14)',
        fontFamily: 'var(--font-mono)',
        fontSize: '1.05rem',
        fontWeight: 900,
      }}
    >
      <span style={{ color: accent }}>[</span>
      {items.map((n, i) => {
        const isLast = highlightLast && i === items.length - 1;
        return (
          <React.Fragment key={i}>
            <span
              className={isLast ? 'cm-zoom-ring' : undefined}
              style={{
                padding: '2px 8px',
                borderRadius: '7px',
                background: isLast ? '#F4C427' : '#f1f5f9',
                color: '#0f172a',
              }}
            >
              {n}
            </span>
            {i < items.length - 1 && <span style={{ color: '#94a3b8' }}>,</span>}
          </React.Fragment>
        );
      })}
      <span style={{ color: accent }}>]</span>
    </div>
  );
}

export function ListCopyConceptScene({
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
        mascot: {
          mood: 'tired',
          badge: 'b = a',
          badgeBg: '#ef4444',
          speech: isEn
            ? 'b = a shares the SAME list — mutating a changes b too!'
            : 'b = a는 같은 리스트를 가리켜서 a를 바꾸면 b도 변해요!',
        },
        transition: 'diag',
      },
      {
        bgColor: '#DCFCE7',
        mascot: {
          mood: 'happy',
          badge: '.copy()',
          badgeBg: '#059669',
          speech: isEn
            ? '.copy() or a[:] makes an independent copy!'
            : '.copy()나 a[:]를 쓰면 독립된 새 리스트가 복제돼요!',
        },
        transition: 'iris',
        irisColor: '#22C55E',
      },
      {
        bgColor: '#FEF3C7',
        mascot: {
          mood: 'happy',
          badge: 'VS',
          badgeBg: '#d97706',
          speech: isEn
            ? 'Use .copy() whenever you want to keep the original safe!'
            : '원본을 지키고 싶다면 꼭 .copy()로 복사해서 쓰세요!',
        },
        transition: 'diag',
      },
    ],
    [isEn]
  );

  useSceneEntry(sceneIndex, sceneCycleKey, isEn, sfx, onSceneMetaChange, COPY_TILES.length, metas);

  const sc1Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2900 ? 1 : 2;
  usePhaseSfx(sceneIndex === 1, sc1Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(560);
    if (p === 2) sfx.boing();
  });

  const sc2Phase = sceneLocalMs < 1300 ? 0 : sceneLocalMs < 2900 ? 1 : 2;
  usePhaseSfx(sceneIndex === 2, sc2Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.pop(620);
    if (p === 2) sfx.ding([523, 659, 784]);
  });

  const sc3Phase = sceneLocalMs < 1400 ? 0 : 1;
  usePhaseSfx(sceneIndex === 3, sc3Phase, sceneCycleKey, (p) => {
    if (p === 1) sfx.ding([523, 659, 784]);
  });

  if (sceneIndex === 0) {
    return (
      <KineticTitleStage
        tiles={COPY_TILES}
        cycleKey={sceneCycleKey}
      />
    );
  }

  if (sceneIndex === 1) {
    const mutated = sc1Phase >= 2;
    return (
      <SceneStage stageKey={`copy-s1-${sceneCycleKey}`} gap={12}>
        <CodeCard
          lines={['a = [1, 2, 3]', 'b = a', 'a.append(4)']}
          highlightLine={sc1Phase}
          minWidth={260}
        />

        {/* Two tags pointing via SVG arrows to ONE shared list box */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <StatusPill text="a" bg="#2563eb" />
            <div style={{ opacity: sc1Phase >= 1 ? 1 : 0, transition: 'opacity 0.25s ease' }}>
              <StatusPill text="b" bg="#ef4444" />
            </div>
          </div>

          <svg width="96" height="86" viewBox="0 0 96 86" fill="none" aria-hidden="true">
            <path d="M6 20 C42 20, 52 43, 86 43" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="80,37 92,43 80,49" fill="#2563eb" />
            {sc1Phase >= 1 && (
              <>
                <path
                  d="M6 66 C42 66, 52 43, 86 43"
                  stroke="#ef4444"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <polygon points="80,37 92,43 80,49" fill="#ef4444" />
              </>
            )}
          </svg>

          <ListBoxBadge
            key={`shared-${mutated ? '4' : '3'}`}
            items={mutated ? [1, 2, 3, 4] : [1, 2, 3]}
            accent={mutated ? '#ef4444' : '#2563eb'}
            highlightLast={mutated}
            shake={mutated}
          />
        </div>

        <div style={{ minHeight: '34px', display: 'flex', alignItems: 'center' }}>
          {mutated && <StatusPill text="b == [1, 2, 3, 4] !" bg="#ef4444" />}
        </div>
      </SceneStage>
    );
  }

  if (sceneIndex === 2) {
    const mutated = sc2Phase >= 2;
    return (
      <SceneStage stageKey={`copy-s2-${sceneCycleKey}`} gap={12}>
        <CodeCard
          lines={['a = [1, 2, 3]', 'b = a.copy()  # or a[:]', 'a.append(4)']}
          highlightLine={sc2Phase}
          minWidth={320}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Row a */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <StatusPill text="a" bg="#2563eb" />
            <svg width="56" height="20" viewBox="0 0 56 20" fill="none" aria-hidden="true">
              <line x1="2" y1="10" x2="46" y2="10" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
              <polygon points="42,4 54,10 42,16" fill="#2563eb" />
            </svg>
            <ListBoxBadge
              key={`a-${mutated ? '4' : '3'}`}
              items={mutated ? [1, 2, 3, 4] : [1, 2, 3]}
              accent="#2563eb"
              highlightLast={mutated}
            />
          </div>

          {/* Row b (independent copy) */}
          {sc2Phase >= 1 && (
            <div className="cm-card-rise" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <StatusPill text="b" bg="#059669" />
              <svg width="56" height="20" viewBox="0 0 56 20" fill="none" aria-hidden="true">
                <line x1="2" y1="10" x2="46" y2="10" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
                <polygon points="42,4 54,10 42,16" fill="#059669" />
              </svg>
              <ListBoxBadge items={[1, 2, 3]} accent="#059669" />
              {mutated && <StatusPill text="SAFE" bg="#10b981" pulse />}
            </div>
          )}
        </div>
      </SceneStage>
    );
  }

  // Scene 3: Reference vs Copy summary
  return (
    <SceneStage stageKey={`copy-s3-${sceneCycleKey}`} gap={14}>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'stretch' }}>
        <div
          className="cm-card-rise"
          style={{
            width: '276px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '2.5px solid #ef4444',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 8px 20px rgba(15,23,42,0.12)',
          }}
        >
          <StatusPill text="b = a" bg="#ef4444" />
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#991b1b' }}>
            {isEn ? 'Shared reference' : '같은 리스트 공유'}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.86rem',
              fontWeight: 800,
              color: '#334155',
              background: '#fef2f2',
              padding: '8px 12px',
              borderRadius: '10px',
              textAlign: 'center',
            }}
          >
            <div>a is b -&gt; True</div>
            <div>a, b -&gt; [1, 2, 3, 4]</div>
          </div>
        </div>

        <div
          className={sc3Phase >= 1 ? 'cm-zoom-ring' : 'cm-card-rise'}
          style={{
            width: '276px',
            borderRadius: '18px',
            background: '#ffffff',
            border: '3px solid #10b981',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
            boxShadow:
              sc3Phase >= 1
                ? '0 0 0 5px rgba(16,185,129,0.22), 0 10px 24px rgba(15,23,42,0.16)'
                : '0 8px 20px rgba(15,23,42,0.12)',
          }}
        >
          <StatusPill text="b = a.copy()" bg="#10b981" />
          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#065f46' }}>
            {isEn ? 'Independent copy (a[:])' : '독립된 새 사본 (a[:])'}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.86rem',
              fontWeight: 800,
              color: '#334155',
              background: '#ecfdf5',
              padding: '8px 12px',
              borderRadius: '10px',
              textAlign: 'center',
            }}
          >
            <div>a is b -&gt; False</div>
            <div>b -&gt; [1, 2, 3]</div>
          </div>
        </div>
      </div>
    </SceneStage>
  );
}
