'use client';

import React, { useEffect, useState } from 'react';
import { Check, Play } from 'lucide-react';

interface HowItWorksShowcaseProps {
  isEn: boolean;
}

const MODES = [
  {
    id: 'concept',
    titleKo: '개념 애니메이션으로 원리 이해',
    titleEn: 'See how code works first',
    descKo:
      '변수·조건문·반복문 같은 핵심 문법을 10초 내외의 짧은 모션으로 먼저 보여줍니다.',
    descEn:
      'Short visual motion scenes show how variables, conditions, and loops work before you type.',
  },
  {
    id: 'block',
    titleKo: '블록 조립에서 파이썬 코드로 연결',
    titleEn: 'Bridge blocks directly to Python',
    descKo:
      '익숙한 블록을 조립하면 바로 옆에서 동일한 파이썬 코드가 실시간으로 완성됩니다.',
    descEn:
      'Snap visual blocks together and watch the matching Python syntax highlight side by side.',
  },
  {
    id: 'blank',
    titleKo: '빈칸 채우기와 실전 오류 수정',
    titleEn: 'Active recall with blanks and bugs',
    descKo:
      '핵심 키워드 빈칸을 채우고 자주 틀리는 버그를 직접 고치며 문법을 손으로 익힙니다.',
    descEn:
      'Fill core syntax blanks and debug real beginner mistakes instead of passive copy-typing.',
  },
  {
    id: 'run',
    titleKo: '설치 없이 브라우저에서 즉시 실행',
    titleEn: 'Run and verify right in the browser',
    descKo:
      '별도 개발 환경 없이 입력한 코드를 바로 실행하고 채점 결과를 즉시 확인합니다.',
    descEn:
      'Zero installation needed. Execute code directly in the browser terminal with instant feedback.',
  },
] as const;

type ModeId = (typeof MODES)[number]['id'];

export default function HowItWorksShowcase({ isEn }: HowItWorksShowcaseProps) {
  const [tick, setTick] = useState(0);

  // Smooth shared animation clock (staggered per card so motion feels organic)
  useEffect(() => {
    const id = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 620);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="mobbin-4card-grid"
      style={{
        maxWidth: '1080px',
        margin: '0 auto',
      }}
    >
      {MODES.map((mode, idx) => (
        <div
          key={mode.id}
          style={{
            background: '#f7f7f8',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            borderRadius: '22px',
            padding: '22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          {/* Live Animated Stage Frame */}
          <div
            style={{
              background: '#ffffff',
              border: '1px solid rgba(0, 0, 0, 0.07)',
              borderRadius: '16px',
              padding: '20px',
              minHeight: '214px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <AnimatedStageContent mode={mode.id} tick={tick + idx * 2} isEn={isEn} />
          </div>

          {/* Calm Mobbin Editorial Caption */}
          <div style={{ padding: '0 4px 2px' }}>
            <h3
              style={{
                fontSize: '1.12rem',
                fontWeight: 800,
                color: '#111111',
                letterSpacing: '-0.02em',
                lineHeight: 1.35,
                margin: '0 0 6px 0',
                wordBreak: 'keep-all',
              }}
            >
              {isEn ? mode.titleEn : mode.titleKo}
            </h3>
            <p
              style={{
                fontSize: '0.9rem',
                color: '#525252',
                lineHeight: 1.6,
                margin: 0,
                wordBreak: 'keep-all',
              }}
            >
              {isEn ? mode.descEn : mode.descKo}
            </p>
          </div>
        </div>
      ))}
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
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              fontWeight: 700,
              color: '#111111',
            }}
          >
            for <span style={{ color: '#06b6d4' }}>i</span> in range(5):
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 700,
              color: '#06b6d4',
              background: '#ecfeff',
              padding: '3px 9px',
              borderRadius: '9999px',
            }}
          >
            {isEn ? `Loop ${activeVal + 1}/5` : `${activeVal + 1}/5회 반복`}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          {[0, 1, 2, 3, 4].map((num) => {
            const isActive = num === activeVal;
            const isPast = num < activeVal;
            return (
              <div
                key={num}
                style={{
                  flex: 1,
                  height: '42px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.98rem',
                  fontWeight: 800,
                  background: isActive ? '#06b6d4' : isPast ? '#ecfeff' : '#f5f5f5',
                  color: isActive ? '#ffffff' : isPast ? '#0891b2' : '#737373',
                  border: isActive
                    ? '1.5px solid #06b6d4'
                    : isPast
                      ? '1px solid #a5f3fc'
                      : '1px solid rgba(0,0,0,0.06)',
                  transform: isActive ? 'translateY(-3px)' : 'translateY(0)',
                  transition: 'all 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {num}
              </div>
            );
          })}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            padding: '10px 12px',
            borderRadius: '10px',
            background: '#fafafa',
            border: '1px solid rgba(0, 0, 0, 0.06)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.82rem',
            fontWeight: 700,
          }}
        >
          <span style={{ color: '#111111' }}>
            i = <span style={{ color: '#06b6d4' }}>{activeVal}</span>
          </span>
          <span style={{ color: '#059669', fontWeight: 800 }}>→ Hello {activeVal}</span>
        </div>
      </div>
    );
  }

  // 2. BLOCK -> CODE BRIDGE
  if (mode === 'block') {
    const step = tick % 4;
    const showLine2 = step >= 1;
    const synced = step >= 2;
    return (
      <div className="mobbin-block-split">
        <div
          style={{
            padding: '14px',
            borderRadius: '12px',
            background: '#fafafa',
            border: '1px solid rgba(0, 0, 0, 0.06)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#737373' }}>
            {isEn ? 'Block Mode' : '블록 조립'}
          </div>
          <div
            style={{
              padding: '8px 10px',
              borderRadius: '9px',
              background: '#f59e0b',
              color: '#ffffff',
              fontSize: '0.76rem',
              fontWeight: 800,
              transform: step === 0 ? 'scale(1.03)' : 'scale(1)',
              transition: 'transform 0.25s ease',
            }}
          >
            {isEn ? 'repeat 3 times' : '3번 반복하기'}
          </div>
          <div
            style={{
              marginLeft: '12px',
              padding: '8px 10px',
              borderRadius: '9px',
              background: '#2563eb',
              color: '#ffffff',
              fontSize: '0.76rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              opacity: showLine2 ? 1 : 0.35,
              transform: showLine2 ? 'translateX(0)' : 'translateX(-6px)',
              transition: 'all 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <span>{isEn ? 'print' : '출력'}</span>
            <span
              style={{
                background: '#ffffff',
                color: '#111111',
                padding: '1px 6px',
                borderRadius: '5px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
              }}
            >
              &quot;Go&quot;
            </span>
          </div>
        </div>

        <div
          style={{
            padding: '14px',
            borderRadius: '12px',
            background: '#111318',
            color: '#f8fafc',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '7px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.68rem',
              color: '#94a3b8',
            }}
          >
            <span>Python</span>
            {synced && (
              <span style={{ color: '#34d399', fontWeight: 700 }}>
                {isEn ? 'Synced' : '변환 완료'}
              </span>
            )}
          </div>
          <div
            style={{
              padding: '5px 7px',
              borderRadius: '6px',
              background: step === 0 ? 'rgba(245, 158, 11, 0.2)' : 'transparent',
              transition: 'background-color 0.25s ease',
            }}
          >
            <span style={{ color: '#fbbf24' }}>for</span> i <span style={{ color: '#fbbf24' }}>in</span> range(3):
          </div>
          <div
            style={{
              padding: '5px 7px 5px 18px',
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
    const phase = tick % 8;
    const typed = word.slice(0, Math.min(word.length, phase));
    const solved = phase >= word.length;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#525252' }}>
            {isEn ? 'Fill the syntax blank' : '핵심 문법 빈칸 채우기'}
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.72rem',
              fontWeight: 700,
              color: solved ? '#047857' : '#737373',
              background: solved ? '#ecfdf5' : '#f5f5f5',
              padding: '3px 9px',
              borderRadius: '9999px',
              transition: 'all 0.2s ease',
            }}
          >
            {solved && <Check size={12} strokeWidth={3} />}
            <span>{solved ? (isEn ? 'Correct' : '정답 통과') : isEn ? 'Typing...' : '입력 중...'}</span>
          </span>
        </div>

        <div
          style={{
            padding: '16px 18px',
            borderRadius: '12px',
            background: '#111318',
            color: '#f8fafc',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.9rem',
            lineHeight: 1.8,
          }}
        >
          <div>
            <span style={{ color: '#c084fc' }}>for</span> i <span style={{ color: '#c084fc' }}>in</span>{' '}
            <span
              style={{
                display: 'inline-block',
                minWidth: '58px',
                padding: '1px 7px',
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
          <div style={{ paddingLeft: '20px', color: '#cbd5e1' }}>
            <span style={{ color: '#38bdf8' }}>print</span>(i + 1)
          </div>
        </div>
      </div>
    );
  }

  // 4. LIVE EXECUTION
  const step = tick % 6;
  const outputs = [1, 2, 3].slice(0, Math.max(0, step - 1));
  const done = step >= 4;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div
        style={{
          padding: '14px 16px',
          borderRadius: '12px',
          background: '#111318',
          color: '#f8fafc',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.84rem',
          lineHeight: 1.7,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '8px',
            paddingBottom: '7px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>main.py</span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '2px 9px',
              borderRadius: '9999px',
              background: step === 1 ? '#06b6d4' : '#1e293b',
              color: '#ffffff',
              fontSize: '0.7rem',
              fontWeight: 700,
              transition: 'background-color 0.2s ease',
            }}
          >
            <Play size={9} fill="#ffffff" />
            <span>{step === 1 ? (isEn ? 'Running' : '실행 중') : isEn ? 'Run' : '실행'}</span>
          </span>
        </div>
        <div>
          <span style={{ color: '#c084fc' }}>for</span> i <span style={{ color: '#c084fc' }}>in</span>{' '}
          <span style={{ color: '#38bdf8' }}>range</span>(3):
        </div>
        <div style={{ paddingLeft: '18px' }}>
          <span style={{ color: '#38bdf8' }}>print</span>(i + 1)
        </div>
      </div>

      <div
        style={{
          padding: '10px 14px',
          borderRadius: '10px',
          background: '#fafafa',
          border: '1px solid rgba(0,0,0,0.08)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.82rem',
          minHeight: '44px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#111111', fontWeight: 700 }}>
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
              fontSize: '0.72rem',
              fontWeight: 700,
              color: '#059669',
            }}
          >
            <Check size={12} strokeWidth={3} />
            <span>{isEn ? 'Passed' : '정답'}</span>
          </span>
        )}
      </div>
    </div>
  );
}
