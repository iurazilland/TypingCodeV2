'use client';

import React, { useEffect, useState } from 'react';
import { Check, Flame, Play } from 'lucide-react';

interface HowItWorksShowcaseProps {
  isEn: boolean;
}

const CARDS = [
  {
    id: 'concept',
    titleKo: '개념 애니메이션',
    titleEn: 'Concept Motion',
    descKo: '짧은 시각 모션으로 변수·조건·반복 원리를 먼저 이해합니다.',
    descEn: 'Short visual motion explains loops and logic before you type.',
  },
  {
    id: 'block',
    titleKo: '블록 → 파이썬',
    titleEn: 'Block to Python',
    descKo: '익숙한 블록 조립이 실제 파이썬 코드로 바로 연결됩니다.',
    descEn: 'Bridge familiar visual blocks directly into typed Python syntax.',
  },
  {
    id: 'blank',
    titleKo: '빈칸 · 오류 수정',
    titleEn: 'Blank & Bug Fix',
    descKo: '핵심 문법 빈칸을 채우고 실전 버그를 직접 고치며 익힙니다.',
    descEn: 'Fill core syntax blanks and debug real beginner mistakes.',
  },
  {
    id: 'run',
    titleKo: '즉시 실행 · 출석',
    titleEn: 'Instant Run & Streak',
    descKo: '브라우저에서 바로 실행·채점하고 매일 연속 출석을 이어갑니다.',
    descEn: 'Run code live in the browser and grow your daily streak.',
  },
] as const;

type CardId = (typeof CARDS)[number]['id'];

export default function HowItWorksShowcase({ isEn }: HowItWorksShowcaseProps) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 650);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="compc-4col-grid"
      style={{
        maxWidth: '1080px',
        margin: '0 auto',
      }}
    >
      {CARDS.map((card, idx) => (
        <div key={card.id} className="compc-learn-card">
          {/* Compact Animated Preview Window */}
          <div
            style={{
              width: '100%',
              height: '126px',
              borderRadius: '14px',
              background: '#f8fafc',
              border: '1px solid #eef2f6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px',
              overflow: 'hidden',
            }}
          >
            <CardMicroAnimation id={card.id} tick={tick + idx * 2} isEn={isEn} />
          </div>

          <div>
            <h3
              style={{
                fontSize: '1.04rem',
                fontWeight: 800,
                color: '#0f172a',
                letterSpacing: '-0.02em',
                margin: '0 0 6px 0',
                wordBreak: 'keep-all',
              }}
            >
              {isEn ? card.titleEn : card.titleKo}
            </h3>
            <p
              style={{
                fontSize: '0.86rem',
                color: '#64748b',
                lineHeight: 1.55,
                margin: 0,
                wordBreak: 'keep-all',
              }}
            >
              {isEn ? card.descEn : card.descKo}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function CardMicroAnimation({
  id,
  tick,
  isEn,
}: {
  id: CardId;
  tick: number;
  isEn: boolean;
}) {
  // 1. Concept Motion: range(4) tiles lighting sequentially in bright cyan
  if (id === 'concept') {
    const active = tick % 4;
    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 700, color: '#0891b2' }}>
          range(4) → i = {active}
        </div>
        <div style={{ display: 'flex', gap: '6px', width: '100%', justifyContent: 'center' }}>
          {[0, 1, 2, 3].map((n) => {
            const on = n === active;
            return (
              <span
                key={n}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '9px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.86rem',
                  fontWeight: 800,
                  background: on ? '#06b6d4' : '#ffffff',
                  color: on ? '#ffffff' : '#64748b',
                  border: on ? '1.5px solid #06b6d4' : '1px solid #e2e8f0',
                  transform: on ? 'translateY(-3px)' : 'translateY(0)',
                  transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {n}
              </span>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. Block -> Python snap
  if (id === 'block') {
    const phase = tick % 3;
    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            borderRadius: '9px',
            background: '#f59e0b',
            color: '#ffffff',
            fontSize: '0.74rem',
            fontWeight: 800,
            transform: phase === 0 ? 'scale(1.04)' : 'scale(1)',
            transition: 'transform 0.25s ease',
          }}
        >
          <span>{isEn ? 'print' : '출력'}</span>
          <span
            style={{
              background: '#ffffff',
              color: '#0f172a',
              padding: '1px 6px',
              borderRadius: '5px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
            }}
          >
            &quot;Go&quot;
          </span>
        </div>
        <div
          style={{
            padding: '6px 12px',
            borderRadius: '8px',
            background: '#141822',
            color: '#f8fafc',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.74rem',
            fontWeight: 600,
            border: phase >= 1 ? '1px solid #06b6d4' : '1px solid #1e293b',
            transition: 'border-color 0.25s ease',
          }}
        >
          <span style={{ color: '#38bdf8' }}>print</span>(&quot;Go&quot;)
        </div>
      </div>
    );
  }

  // 3. Blank & Bug Fix live typing
  if (id === 'blank') {
    const word = 'for';
    const step = tick % 6;
    const typed = word.slice(0, Math.min(word.length, step));
    const solved = step >= word.length;
    return (
      <div
        style={{
          width: '100%',
          padding: '12px',
          borderRadius: '11px',
          background: '#141822',
          color: '#f8fafc',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.76rem',
          textAlign: 'left',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span>
            <span
              style={{
                display: 'inline-block',
                minWidth: '34px',
                padding: '1px 6px',
                borderRadius: '5px',
                background: solved ? 'rgba(16, 185, 129, 0.22)' : 'rgba(6, 182, 212, 0.22)',
                border: solved ? '1px solid #10b981' : '1px solid #06b6d4',
                color: solved ? '#34d399' : '#22d3ee',
                fontWeight: 800,
                marginRight: '5px',
              }}
            >
              {typed || '\u00A0'}
            </span>
            i in range(3):
          </span>
          {solved && <Check size={13} color="#34d399" strokeWidth={3} />}
        </div>
        <div style={{ paddingLeft: '14px', color: '#94a3b8' }}>print(i)</div>
      </div>
    );
  }

  // 4. Instant Run & Daily Streak
  const pulsing = tick % 2 === 1;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '9px 16px',
          borderRadius: '9999px',
          background: pulsing ? '#059669' : '#10b981',
          color: '#ffffff',
          fontSize: '0.82rem',
          fontWeight: 800,
          transform: pulsing ? 'scale(1.04)' : 'scale(1)',
          transition: 'all 0.25s ease',
        }}
      >
        <Play size={12} fill="#ffffff" />
        <span>{isEn ? 'Run' : '실행'}</span>
      </span>
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          padding: '8px 12px',
          borderRadius: '9999px',
          background: '#fffbeb',
          border: '1px solid #fde68a',
          color: '#d97706',
          fontSize: '0.8rem',
          fontWeight: 800,
          fontFamily: 'var(--font-mono)',
        }}
      >
        <Flame size={14} fill="#f59e0b" color="#ea580c" />
        <span>7{isEn ? 'd' : '일'}</span>
      </span>
    </div>
  );
}
