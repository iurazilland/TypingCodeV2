'use client';

import React, { useEffect, useState } from 'react';
import { Check, Play } from 'lucide-react';

interface HowItWorksShowcaseProps {
  isEn: boolean;
}

const MODES = [
  {
    id: 'concept',
    labelKo: '개념 애니메이션',
    labelEn: 'Concept Motion',
    titleKo: '글보다 먼저, 눈으로 원리를 이해합니다',
    titleEn: 'See how code works before typing a word',
    descKo:
      '변수·조건문·반복문 같은 핵심 문법을 10초 내외의 짧은 모션으로 먼저 보여줍니다. 추상적인 개념이 직관적으로 그려집니다.',
    descEn:
      'Short visual motion scenes show how variables, conditions, and loops behave before you write your first line.',
  },
  {
    id: 'block',
    labelKo: '블록 → 코드 연결',
    labelEn: 'Block to Code',
    titleKo: '블록 조립이 실제 파이썬 코드로 이어집니다',
    titleEn: 'Watch familiar blocks turn into real Python',
    descKo:
      '스크래치처럼 익숙한 블록을 조립하면 바로 옆에서 동일한 파이썬 코드가 완성됩니다. 블록에서 텍스트로 넘어가는 장벽을 없앱니다.',
    descEn:
      'Snap visual blocks together and see the exact Python syntax highlight side by side—bridging block coding to text effortlessly.',
  },
  {
    id: 'blank',
    labelKo: '빈칸 · 오류 수정',
    labelEn: 'Blanks & Debugging',
    titleKo: '단순 따라치기를 넘어 스스로 생각하며 채웁니다',
    titleEn: 'Go beyond copy-typing with blanks and real bugs',
    descKo:
      '핵심 키워드 빈칸을 채우고 입문자가 자주 틀리는 버그를 직접 고치면서, 문법을 눈이 아닌 손과 머리로 함께 익힙니다.',
    descEn:
      'Fill core syntax blanks and fix real beginner bugs so patterns stick through active recall, not passive reading.',
  },
  {
    id: 'run',
    labelKo: '즉시 실행 · 채점',
    labelEn: 'Live Execution',
    titleKo: '설치 없이 브라우저에서 바로 실행하고 확인합니다',
    titleEn: 'Run real code in your browser with instant feedback',
    descKo:
      '복잡한 개발 환경 설치 없이 코드를 입력하고 바로 실행 결과를 확인합니다. 한 단계씩 통과하며 실전 감각을 쌓습니다.',
    descEn:
      'Zero setup required. Type code, execute immediately in the browser terminal, and verify output step by step.',
  },
] as const;

type ModeId = (typeof MODES)[number]['id'];

export default function HowItWorksShowcase({ isEn }: HowItWorksShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tick, setTick] = useState(0);

  // Smooth internal animation tick (every 550ms)
  useEffect(() => {
    const id = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 550);
    return () => clearInterval(id);
  }, []);

  // Auto-advance between the 4 learning modes unless hovered/interacted
  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MODES.length);
      setTick(0);
    }, 5200);
    return () => clearInterval(id);
  }, [isPaused]);

  const current = MODES[activeIndex];

  const handleSelectMode = (idx: number) => {
    setActiveIndex(idx);
    setTick(0);
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        maxWidth: '1120px',
        margin: '0 auto',
      }}
    >
      {/* Mobbin-style Minimal Monochrome Pill Tabs */}
      <div
        role="tablist"
        aria-label={isEn ? 'Learning methods' : '학습 방식'}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '28px',
        }}
      >
        {MODES.map((mode, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectMode(idx)}
              style={{
                padding: '9px 18px',
                borderRadius: '9999px',
                fontSize: '0.88rem',
                fontWeight: active ? 700 : 600,
                background: active ? '#111111' : '#f5f5f5',
                color: active ? '#ffffff' : '#525252',
                border: active ? '1px solid #111111' : '1px solid rgba(0, 0, 0, 0.06)',
                cursor: 'pointer',
                transition: 'background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease',
              }}
            >
              {isEn ? mode.labelEn : mode.labelKo}
            </button>
          );
        })}
      </div>

      {/* Mobbin Clean Gallery Stage */}
      <div
        className="mobbin-showcase-grid"
        style={{
          background: '#f7f7f8',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          borderRadius: '24px',
          padding: '32px',
          alignItems: 'center',
        }}
      >
        {/* Left: Calm Editorial Copy */}
        <div style={{ padding: '4px 8px' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#737373',
              marginBottom: '12px',
            }}
          >
            {`0${activeIndex + 1} / 0${MODES.length}`}
          </div>
          <h3
            style={{
              fontSize: 'clamp(1.3rem, 2.3vw, 1.65rem)',
              fontWeight: 800,
              color: '#111111',
              letterSpacing: '-0.025em',
              lineHeight: 1.3,
              margin: '0 0 14px 0',
              wordBreak: 'keep-all',
            }}
          >
            {isEn ? current.titleEn : current.titleKo}
          </h3>
          <p
            style={{
              fontSize: '0.95rem',
              color: '#525252',
              lineHeight: 1.68,
              margin: '0 0 24px 0',
              wordBreak: 'keep-all',
            }}
          >
            {isEn ? current.descEn : current.descKo}
          </p>

          {/* Quiet Step Dots */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {MODES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelectMode(idx)}
                aria-label={isEn ? m.labelEn : m.labelKo}
                style={{
                  width: idx === activeIndex ? '24px' : '7px',
                  height: '7px',
                  borderRadius: '9999px',
                  background: idx === activeIndex ? '#111111' : '#d4d4d8',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  transition: 'width 0.25s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease',
                }}
              />
            ))}
          </div>
        </div>

        {/* Right: Live Animated Interactive Visual */}
        <div
          style={{
            background: '#ffffff',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            borderRadius: '18px',
            padding: '24px',
            minHeight: '268px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <AnimatedStageContent mode={current.id} tick={tick} isEn={isEn} />
        </div>
      </div>
    </div>
  );
}

function AnimatedStageContent({
  mode,
  tick,
  isEn,
}: {
  mode: ModeId;
  tick: number;
  isEn: boolean;
}) {
  // 1. CONCEPT ANIMATION: range(5) -> [0,1,2,3,4] feeding into i -> Hello i
  if (mode === 'concept') {
    const activeVal = tick % 5;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.84rem',
              fontWeight: 700,
              color: '#111111',
            }}
          >
            for <span style={{ color: '#0891b2' }}>i</span> in range(5):
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.76rem',
              fontWeight: 700,
              color: '#0891b2',
              background: '#ecfeff',
              padding: '3px 10px',
              borderRadius: '9999px',
            }}
          >
            {isEn ? `Loop ${activeVal + 1} / 5` : `${activeVal + 1} / 5회 반복`}
          </span>
        </div>

        {/* range(5) visual tiles */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {[0, 1, 2, 3, 4].map((num) => {
            const isActive = num === activeVal;
            const isPast = num < activeVal;
            return (
              <div
                key={num}
                style={{
                  flex: 1,
                  height: '46px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.05rem',
                  fontWeight: 800,
                  background: isActive ? '#111111' : isPast ? '#f0fdfa' : '#f5f5f5',
                  color: isActive ? '#ffffff' : isPast ? '#0e7490' : '#737373',
                  border: isActive
                    ? '1.5px solid #111111'
                    : isPast
                      ? '1px solid #99f6e4'
                      : '1px solid rgba(0,0,0,0.06)',
                  transform: isActive ? 'translateY(-4px)' : 'translateY(0)',
                  transition: 'all 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {num}
              </div>
            );
          })}
        </div>

        {/* Live variable assignment -> output */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            gap: '12px',
            alignItems: 'center',
            padding: '14px 16px',
            borderRadius: '12px',
            background: '#fafafa',
            border: '1px solid rgba(0, 0, 0, 0.06)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <div
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              background: '#ffffff',
              border: '1px solid rgba(0,0,0,0.1)',
              fontSize: '0.88rem',
              fontWeight: 800,
              color: '#111111',
            }}
          >
            i = <span style={{ color: '#0891b2' }}>{activeVal}</span>
          </div>
          <div
            style={{
              fontSize: '0.88rem',
              fontWeight: 700,
              color: '#171717',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span>print(&quot;Hello&quot;, i)</span>
            <span style={{ color: '#059669', fontWeight: 800 }}>→ Hello {activeVal}</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. BLOCK -> CODE BRIDGE
  if (mode === 'block') {
    const step = tick % 4; // 0: outer block, 1: inner block, 2: synced highlight, 3: hold
    const showLine1 = step >= 0;
    const showLine2 = step >= 1;
    const synced = step >= 2;
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '16px',
          alignItems: 'stretch',
        }}
      >
        {/* Left: Visual Block Stack */}
        <div
          style={{
            padding: '16px',
            borderRadius: '14px',
            background: '#fafafa',
            border: '1px solid rgba(0, 0, 0, 0.06)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#737373', marginBottom: '2px' }}>
            {isEn ? 'Block Mode' : '블록 조립'}
          </div>
          <div
            style={{
              padding: '10px 12px',
              borderRadius: '10px',
              background: '#f59e0b',
              color: '#ffffff',
              fontSize: '0.8rem',
              fontWeight: 800,
              transform: step === 0 ? 'scale(1.03)' : 'scale(1)',
              transition: 'transform 0.25s ease',
            }}
          >
            {isEn ? 'repeat 3 times' : '3번 반복하기'}
          </div>
          <div
            style={{
              marginLeft: '14px',
              padding: '9px 12px',
              borderRadius: '10px',
              background: '#2563eb',
              color: '#ffffff',
              fontSize: '0.8rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              opacity: showLine2 ? 1 : 0.35,
              transform: step === 1 ? 'translateX(0) scale(1.03)' : showLine2 ? 'translateX(0)' : 'translateX(-8px)',
              transition: 'all 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <span>{isEn ? 'print' : '출력'}</span>
            <span
              style={{
                background: '#ffffff',
                color: '#111111',
                padding: '1px 7px',
                borderRadius: '5px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
              }}
            >
              &quot;Go&quot;
            </span>
          </div>
        </div>

        {/* Right: Synced Python Code */}
        <div
          style={{
            padding: '16px',
            borderRadius: '14px',
            background: '#111318',
            color: '#f8fafc',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.84rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.7rem',
              color: '#94a3b8',
              marginBottom: '2px',
            }}
          >
            <span>Python</span>
            {synced && (
              <span style={{ color: '#34d399', fontWeight: 700 }}>
                {isEn ? 'Synced' : '코드 변환 완료'}
              </span>
            )}
          </div>
          <div
            style={{
              padding: '6px 8px',
              borderRadius: '6px',
              background: step === 0 ? 'rgba(245, 158, 11, 0.2)' : 'transparent',
              opacity: showLine1 ? 1 : 0.25,
              transition: 'all 0.25s ease',
            }}
          >
            <span style={{ color: '#fbbf24' }}>for</span> i <span style={{ color: '#fbbf24' }}>in</span> range(3):
          </div>
          <div
            style={{
              padding: '6px 8px 6px 22px',
              borderRadius: '6px',
              background: step === 1 ? 'rgba(59, 130, 246, 0.24)' : 'transparent',
              opacity: showLine2 ? 1 : 0.2,
              transition: 'all 0.25s ease',
            }}
          >
            <span style={{ color: '#60a5fa' }}>print</span>(&quot;Go&quot;)
          </div>
        </div>
      </div>
    );
  }

  // 3. FILL BLANKS & DEBUG
  if (mode === 'blank') {
    const word = 'range';
    const phase = tick % 8; // 0..5 typing 'range', 6..7 passed
    const typed = word.slice(0, Math.min(word.length, phase));
    const solved = phase >= word.length;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#525252' }}>
            {isEn ? 'Fill the syntax blank' : '핵심 문법 빈칸 채우기'}
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.76rem',
              fontWeight: 700,
              color: solved ? '#047857' : '#737373',
              background: solved ? '#ecfdf5' : '#f5f5f5',
              padding: '3px 10px',
              borderRadius: '9999px',
              transition: 'all 0.2s ease',
            }}
          >
            {solved && <Check size={13} strokeWidth={3} />}
            <span>{solved ? (isEn ? 'Correct' : '정답 통과') : isEn ? 'Typing...' : '입력 중...'}</span>
          </span>
        </div>

        <div
          style={{
            padding: '20px',
            borderRadius: '14px',
            background: '#111318',
            color: '#f8fafc',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.96rem',
            lineHeight: 1.85,
          }}
        >
          <div>
            <span style={{ color: '#c084fc' }}>for</span> i <span style={{ color: '#c084fc' }}>in</span>{' '}
            <span
              style={{
                display: 'inline-block',
                minWidth: '64px',
                padding: '1px 8px',
                borderRadius: '6px',
                background: solved ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                border: solved ? '1px solid #10b981' : '1px solid #f59e0b',
                color: solved ? '#34d399' : '#fbbf24',
                fontWeight: 800,
                transition: 'all 0.2s ease',
              }}
            >
              {typed || '\u00A0'}
              {!solved && (
                <span
                  style={{
                    display: 'inline-block',
                    width: '2px',
                    height: '1em',
                    background: '#fbbf24',
                    verticalAlign: 'middle',
                    marginLeft: '1px',
                  }}
                />
              )}
            </span>
            (4):
          </div>
          <div style={{ paddingLeft: '24px', color: '#cbd5e1' }}>
            <span style={{ color: '#38bdf8' }}>print</span>(i + 1)
          </div>
        </div>
      </div>
    );
  }

  // 4. LIVE EXECUTION
  const step = tick % 6; // 0: ready, 1: running, 2..4: outputs 1,2,3, 5: done
  const outputs = [1, 2, 3].slice(0, Math.max(0, step - 1));
  const done = step >= 4;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div
        style={{
          padding: '16px 18px',
          borderRadius: '14px',
          background: '#111318',
          color: '#f8fafc',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.88rem',
          lineHeight: 1.75,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
            paddingBottom: '8px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>main.py</span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '3px 10px',
              borderRadius: '9999px',
              background: step === 1 ? '#0891b2' : '#1e293b',
              color: '#ffffff',
              fontSize: '0.72rem',
              fontWeight: 700,
              transition: 'background-color 0.2s ease',
            }}
          >
            <Play size={10} fill="#ffffff" />
            <span>{step === 1 ? (isEn ? 'Running' : '실행 중') : isEn ? 'Run' : '실행'}</span>
          </span>
        </div>
        <div>
          <span style={{ color: '#c084fc' }}>for</span> i <span style={{ color: '#c084fc' }}>in</span>{' '}
          <span style={{ color: '#38bdf8' }}>range</span>(3):
        </div>
        <div style={{ paddingLeft: '20px' }}>
          <span style={{ color: '#38bdf8' }}>print</span>(i + 1)
        </div>
      </div>

      {/* Output Console */}
      <div
        style={{
          padding: '12px 16px',
          borderRadius: '12px',
          background: '#fafafa',
          border: '1px solid rgba(0,0,0,0.08)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.84rem',
          minHeight: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#111111', fontWeight: 700 }}>
          <span style={{ color: '#a3a3a3' }}>$</span>
          {outputs.length > 0 ? (
            <span>{outputs.join('  ')}</span>
          ) : (
            <span style={{ color: '#a3a3a3', fontWeight: 500 }}>
              {isEn ? 'Waiting to run...' : '실행 대기 중...'}
            </span>
          )}
        </div>
        {done && (
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.74rem',
              fontWeight: 700,
              color: '#059669',
            }}
          >
            <Check size={13} strokeWidth={3} />
            <span>{isEn ? 'Passed' : '정답'}</span>
          </span>
        )}
      </div>
    </div>
  );
}
