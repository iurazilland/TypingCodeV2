'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Play, Terminal } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { CURRICULUM_TRACKS } from '@/lib/curriculum';
import LanguageIcon from '@/components/LanguageIcon';
import HowItWorksShowcase from '@/components/landing/HowItWorksShowcase';

interface MarqueeCardItem {
  trackId: string;
  trackName: string;
  mainTitle: string;
  subTitle: string;
  difficulty: '입문' | '중급' | '심화';
  difficultyLabel: string;
  totalLevels: number;
  practiceUrl: string;
}

const parseCardTitle = (raw: string) => {
  const match = raw.match(/^(.*?)\s*\((.*?)\)$/);
  if (match) {
    return { main: match[1].trim(), sub: match[2].trim() };
  }
  return { main: raw.trim(), sub: '' };
};

interface HeroDemoItem {
  code: string;
  output: string[];
  titleKo: string;
  titleEn: string;
}

const HERO_DEMOS: HeroDemoItem[] = [
  {
    code: 'print("Hello, Python!")',
    output: ['Hello, Python!'],
    titleKo: '한 줄씩 따라 치면 바로 실행됩니다.',
    titleEn: 'Type a line and watch it run live.',
  },
  {
    code: 'score = 100\nprint(score + 50)',
    output: ['150'],
    titleKo: '변수에 값을 담아 계산해 보세요.',
    titleEn: 'Store values in variables and compute.',
  },
  {
    code: 'for i in range(3):\n    print("Go!", i)',
    output: ['Go! 0', 'Go! 1', 'Go! 2'],
    titleKo: '반복문도 손으로 치며 자연스럽게 익혀요.',
    titleEn: 'Master loops naturally by typing real code.',
  },
];

export default function HomePage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  // Auto-cycling hero showcase: typing -> run button press -> terminal output -> next demo
  const [demoIdx, setDemoIdx] = useState(0);
  const [typedLen, setTypedLen] = useState(0);
  const [demoPhase, setDemoPhase] = useState<'typing' | 'pressing' | 'output'>('typing');
  const [visibleOutputCount, setVisibleOutputCount] = useState(0);

  const currentDemo = HERO_DEMOS[demoIdx];

  useEffect(() => {
    let timerId: number;

    if (demoPhase === 'typing') {
      if (typedLen < currentDemo.code.length) {
        const nextChar = currentDemo.code[typedLen];
        const delay = nextChar === '\n' ? 130 : nextChar === ' ' ? 28 : 44;
        timerId = window.setTimeout(() => {
          setTypedLen((prev) => prev + 1);
        }, delay);
      } else {
        timerId = window.setTimeout(() => {
          setDemoPhase('pressing');
        }, 260);
      }
    } else if (demoPhase === 'pressing') {
      timerId = window.setTimeout(() => {
        setVisibleOutputCount(1);
        setDemoPhase('output');
      }, 220);
    } else if (demoPhase === 'output') {
      if (visibleOutputCount < currentDemo.output.length) {
        timerId = window.setTimeout(() => {
          setVisibleOutputCount((prev) => prev + 1);
        }, 160);
      } else {
        timerId = window.setTimeout(() => {
          setDemoIdx((prev) => (prev + 1) % HERO_DEMOS.length);
          setTypedLen(0);
          setVisibleOutputCount(0);
          setDemoPhase('typing');
        }, 2300);
      }
    }

    return () => window.clearTimeout(timerId);
  }, [demoPhase, typedLen, visibleOutputCount, currentDemo]);

  const demoLines = useMemo(() => currentDemo.code.split('\n'), [currentDemo.code]);
  const isRunSuccess = demoPhase === 'output';

  // Row 1: Beginner modules (Right to Left)
  const BEGINNER_MODULES: MarqueeCardItem[] = useMemo(() => {
    const list: MarqueeCardItem[] = [];
    CURRICULUM_TRACKS.forEach((track) => {
      track.modules.forEach((mod) => {
        if (mod.difficulty === '입문') {
          const parsed = parseCardTitle(isEn ? mod.title_en : mod.title_ko);
          list.push({
            trackId: track.id,
            trackName: track.name.split(' (')[0],
            mainTitle: parsed.main,
            subTitle: parsed.sub,
            difficulty: mod.difficulty,
            difficultyLabel: isEn ? 'Beginner' : '초급',
            totalLevels: mod.totalLevels,
            practiceUrl: mod.isLocked
              ? '/languages'
              : mod.practiceUrl || `/practice/${track.id}/1`,
          });
        }
      });
    });
    return list;
  }, [isEn]);

  // Row 2: Intermediate & Advanced modules (Left to Right)
  const ADVANCED_MODULES: MarqueeCardItem[] = useMemo(() => {
    const list: MarqueeCardItem[] = [];
    CURRICULUM_TRACKS.forEach((track) => {
      track.modules.forEach((mod) => {
        if (mod.difficulty === '중급' || mod.difficulty === '심화') {
          const parsed = parseCardTitle(isEn ? mod.title_en : mod.title_ko);
          list.push({
            trackId: track.id,
            trackName: track.name.split(' (')[0],
            mainTitle: parsed.main,
            subTitle: parsed.sub,
            difficulty: mod.difficulty,
            difficultyLabel:
              mod.difficulty === '심화'
                ? isEn
                  ? 'Adv'
                  : '상급'
                : isEn
                  ? 'Int'
                  : '중급',
            totalLevels: mod.totalLevels,
            practiceUrl: mod.isLocked
              ? '/languages'
              : mod.practiceUrl || `/practice/${track.id}/1`,
          });
        }
      });
    });
    return list;
  }, [isEn]);

  const LINE_1_CHARS = 'JUST TYPE IT,'.split('');
  const LINE_2_PREFIX = 'THEN '.split('');
  const LINE_2_ACCENT = 'CODE IT.'.split('');

  const mascotSrc = isRunSuccess ? '/mascot/pc-happy.jpg' : '/mascot/pc-neutral.jpg';

  return (
    <div
      style={{
        background: 'transparent',
        color: '#f8fafc',
        minHeight: '100vh',
        marginTop: '-70px',
        paddingTop: '70px',
        overflowX: 'hidden',
      }}
    >
      {/* ===================================================================
          1. HERO: SLOGAN + GUIDED COPY-TYPING EDITOR & LIVE TERMINAL
          =================================================================== */}
      <section
        className="compc-screen-band"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 34%, rgba(14, 165, 233, 0.14) 0%, transparent 72%)',
          textAlign: 'center',
          paddingLeft: '24px',
          paddingRight: '24px',
        }}
      >
        <div style={{ maxWidth: '980px', width: '100%', margin: '0 auto' }}>
        {/* Kinetic 2-Line Slogan */}
        <h1
          style={{
            fontFamily: "var(--font-mono), 'JetBrains Mono', monospace",
            fontSize: 'clamp(2.2rem, 5.2vw, 4rem)',
            fontWeight: 800,
            lineHeight: 1.14,
            letterSpacing: '0.04em',
            margin: '0 0 16px 0',
            userSelect: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{ color: '#f8fafc', whiteSpace: 'nowrap' }}>
            {LINE_1_CHARS.map((char, idx) => (
              <span
                key={`l1-${idx}`}
                style={{
                  display: 'inline-block',
                  animation:
                    'kineticWaveCharLine1 3.6s cubic-bezier(0.25, 1, 0.5, 1) infinite',
                  animationDelay: `${idx * 0.03}s`,
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>

          <div style={{ whiteSpace: 'nowrap' }}>
            {LINE_2_PREFIX.map((char, idx) => (
              <span
                key={`l2a-${idx}`}
                style={{
                  display: 'inline-block',
                  color: '#f8fafc',
                  animation:
                    'kineticWaveCharLine1 3.6s cubic-bezier(0.25, 1, 0.5, 1) infinite',
                  animationDelay: `${idx * 0.03}s`,
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
            {LINE_2_ACCENT.map((char, idx) => (
              <span
                key={`l2b-${idx}`}
                style={{
                  display: 'inline-block',
                  color: '#38bdf8',
                  animation:
                    'kineticWaveCharLine2 3.6s cubic-bezier(0.25, 1, 0.5, 1) infinite',
                  animationDelay: `${(LINE_2_PREFIX.length + idx) * 0.03}s`,
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
        </h1>

        <p
          style={{
            fontSize: 'clamp(0.98rem, 1.7vw, 1.08rem)',
            color: '#94a3b8',
            lineHeight: 1.6,
            margin: '0 auto 36px',
            maxWidth: '520px',
            wordBreak: 'keep-all',
          }}
        >
          {isEn
            ? 'Learn real code one keystroke at a time.'
            : '한 글자씩 따라 치며 진짜 코드를 손으로 익혀보세요.'}
        </p>

        {/* Auto-Cycling Live Typing & Execution Preview Studio (50/50 Two Distinct Cards) */}
        <div
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            background: 'rgba(15, 23, 42, 0.84)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: isRunSuccess
              ? '1.5px solid rgba(52, 211, 153, 0.7)'
              : '1.5px solid rgba(148, 163, 184, 0.24)',
            borderRadius: '20px',
            padding: '18px',
            boxShadow: isRunSuccess
              ? '0 18px 46px -12px rgba(16, 185, 129, 0.28), 0 8px 24px rgba(2, 6, 23, 0.55)'
              : '0 18px 46px -12px rgba(2, 6, 23, 0.65)',
            textAlign: 'left',
            transition: 'border-color 0.22s ease, box-shadow 0.22s ease',
          }}
        >
          {/* Studio Top Guide Bar: Mascot + Auto Demo Caption (Left) | Start Python Free CTA (Right) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px',
              marginBottom: '16px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img
                src={mascotSrc}
                alt="TypingCode Mascot"
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '14px',
                  objectFit: 'cover',
                  border: '1.5px solid rgba(56, 189, 248, 0.45)',
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  fontSize: 'clamp(1.02rem, 1.55vw, 1.14rem)',
                  fontWeight: 800,
                  color: '#f8fafc',
                  letterSpacing: '-0.02em',
                  wordBreak: 'keep-all',
                }}
              >
                {isEn ? currentDemo.titleEn : currentDemo.titleKo}
              </div>
            </div>

            <Link
              href="/practice/python/1"
              className="mobbin-pill-primary"
              style={{
                padding: '10px 20px',
                fontSize: '0.88rem',
                flexShrink: 0,
              }}
            >
              <span>{isEn ? 'Start Python Free' : '파이썬 무료로 시작하기'}</span>
              <ArrowRight size={15} strokeWidth={2.5} />
            </Link>
          </div>

          {/* Two Distinct 50:50 Cards: Left Code Editor Card | Right Terminal Output Card */}
          <div className="compc-hero-ide-split">
            {/* Card 1: Auto-Typing Code Editor */}
            <div
              style={{
                background: '#0e121a',
                borderRadius: '14px',
                border: '1.5px solid #1e293b',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                minHeight: '146px',
              }}
            >
              <div
                style={{
                  background: '#141822',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
                  padding: '8px 12px 8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontFamily: 'var(--font-mono)',
                  minHeight: '42px',
                }}
              >
                <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#cbd5e1' }}>
                  main.py
                </span>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '5px 13px',
                    borderRadius: '8px',
                    background: demoPhase === 'pressing' ? '#059669' : '#10b981',
                    color: '#ffffff',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    fontFamily: 'var(--font-sans)',
                    userSelect: 'none',
                    transform: demoPhase === 'pressing' ? 'scale(0.92)' : 'scale(1)',
                    transition: 'background-color 0.14s ease, transform 0.14s ease',
                  }}
                >
                  <Play size={11} fill="#ffffff" />
                  <span>{isEn ? 'Run' : '실행'}</span>
                </div>
              </div>

              <div
                style={{
                  padding: '15px 15px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.92rem',
                  lineHeight: 1.55,
                  flex: 1,
                  userSelect: 'none',
                }}
              >
                {(() => {
                  let runningOffset = 0;
                  return demoLines.map((lineText, lineIdx) => {
                    const lineStart = runningOffset;
                    const lineEnd = lineStart + lineText.length;
                    runningOffset = lineEnd + 1; // +1 for '\n'

                    const isCaretAtLineEnd =
                      typedLen === lineEnd &&
                      (lineIdx === demoLines.length - 1 || currentDemo.code[lineEnd] === '\n');

                    return (
                      <div
                        key={`${demoIdx}-${lineIdx}`}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          whiteSpace: 'pre',
                        }}
                      >
                        <span
                          style={{
                            color: '#475569',
                            fontSize: '0.82rem',
                            width: '12px',
                            textAlign: 'right',
                            flexShrink: 0,
                          }}
                        >
                          {lineIdx + 1}
                        </span>
                        <div style={{ fontWeight: 600 }}>
                          {lineText.split('').map((ch, colIdx) => {
                            const globalIdx = lineStart + colIdx;
                            const isTyped = globalIdx < typedLen;
                            const isCaretHere = globalIdx === typedLen;
                            return (
                              <span
                                key={colIdx}
                                style={{
                                  position: 'relative',
                                  color: isTyped ? '#ffffff' : '#475569',
                                }}
                              >
                                {isCaretHere && (
                                  <span
                                    style={{
                                      position: 'absolute',
                                      left: '-1px',
                                      top: '1px',
                                      bottom: '1px',
                                      width: '2px',
                                      background: '#ffffff',
                                      animation: 'ideCursorBlink 1s infinite',
                                    }}
                                  />
                                )}
                                {ch}
                              </span>
                            );
                          })}
                          {isCaretAtLineEnd && (
                            <span
                              style={{
                                display: 'inline-block',
                                width: '2px',
                                height: '1.05em',
                                background: isRunSuccess ? '#10b981' : '#ffffff',
                                verticalAlign: 'text-bottom',
                                marginLeft: '1px',
                                animation: 'ideCursorBlink 1s infinite',
                              }}
                            />
                          )}
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>

            {/* Card 2: Auto-Updating Terminal Output */}
            <div
              style={{
                background: '#0b0f17',
                borderRadius: '14px',
                border: isRunSuccess ? '1.5px solid #10b981' : '1.5px solid #1e293b',
                overflow: 'hidden',
                fontFamily: 'var(--font-mono)',
                display: 'flex',
                flexDirection: 'column',
                minHeight: '146px',
                transition: 'border-color 0.2s ease',
              }}
            >
              <div
                style={{
                  background: '#131823',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  minHeight: '42px',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    color: '#94a3b8',
                  }}
                >
                  <Terminal size={12} />
                  <span>$ python main.py</span>
                </span>

                {isRunSuccess ? (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      color: '#34d399',
                      background: 'rgba(16, 185, 129, 0.16)',
                      padding: '2px 8px',
                      borderRadius: '9999px',
                    }}
                  >
                    <Check size={11} strokeWidth={3} />
                    <span>{isEn ? 'Passed' : '실행 성공'}</span>
                  </span>
                ) : (
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      color: '#64748b',
                      background: 'rgba(255, 255, 255, 0.06)',
                      padding: '2px 8px',
                      borderRadius: '9999px',
                    }}
                  >
                    {isEn ? 'Terminal' : '출력 결과'}
                  </span>
                )}
              </div>

              <div
                style={{
                  padding: '15px 15px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  lineHeight: 1.55,
                  color: isRunSuccess ? '#f8fafc' : '#475569',
                  wordBreak: 'keep-all',
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start',
                  gap: '2px',
                }}
              >
                {isRunSuccess ? (
                  currentDemo.output.slice(0, visibleOutputCount).map((line, i) => (
                    <div key={`${demoIdx}-out-${i}`} style={{ color: '#f8fafc' }}>
                      {line}
                    </div>
                  ))
                ) : (
                  <span>
                    {demoPhase === 'pressing'
                      ? isEn
                        ? 'Running main.py...'
                        : 'main.py 실행 중...'
                      : isEn
                        ? 'Output appears here...'
                        : '실행 결과가 여기에 출력됩니다...'}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* ===================================================================
          2. WHY TYPINGCODE: COSMIC NEBULA BAND + ORIGINAL ILLUSTRATIONS
          =================================================================== */}
      <section
        id="why-typingcode"
        className="compc-screen-band"
        style={{
          background: 'rgba(13, 22, 42, 0.62)',
          borderTop: '1px solid rgba(148, 163, 184, 0.14)',
          borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
          paddingLeft: '24px',
          paddingRight: '24px',
        }}
      >
        <div style={{ maxWidth: '1000px', width: '100%', margin: '0 auto', textAlign: 'center' }}>
          <h2
            style={{
              fontSize: 'clamp(1.65rem, 3.2vw, 2.25rem)',
              fontWeight: 800,
              color: '#f8fafc',
              letterSpacing: '-0.03em',
              margin: '0 0 40px 0',
              wordBreak: 'keep-all',
            }}
          >
            {isEn
              ? 'Block coding is easy. Why is real coding so hard?'
              : '블록코딩은 쉬운데, 코딩은 왜 어려울까요?'}
          </h2>

          {/* Original 2 Illustrations in Cosmic Dark Glass Frames with Cyan Arrow */}
          <div className="compc-compare-with-arrow" style={{ marginBottom: '32px' }}>
            {/* Card 1: Block Coding Illustration */}
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.86)',
                border: '1.5px solid rgba(148, 163, 184, 0.22)',
                borderRadius: '20px',
                overflow: 'hidden',
                textAlign: 'left',
                boxShadow: '0 14px 36px -12px rgba(2, 6, 23, 0.6)',
              }}
            >
              <div style={{ width: '100%', height: '240px', overflow: 'hidden', background: '#0f172a' }}>
                <img
                  src="/images/block_coding_fun.jpg"
                  alt={isEn ? 'Block coding is easy and fun' : '블록코딩은 쉽고 재밌습니다'}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <div style={{ padding: '22px 24px 24px' }}>
                <h3
                  style={{
                    fontSize: '1.14rem',
                    fontWeight: 800,
                    color: '#f8fafc',
                    margin: '0 0 8px 0',
                    letterSpacing: '-0.02em',
                    wordBreak: 'keep-all',
                  }}
                >
                  {isEn ? 'Block coding is easy and fun.' : '블록코딩은 쉽고 재밌습니다.'}
                </h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: '#94a3b8',
                    lineHeight: 1.62,
                    margin: 0,
                    wordBreak: 'keep-all',
                  }}
                >
                  {isEn
                    ? 'Snap blocks together with a mouse to learn logic intuitively and see immediate visual results without syntax errors.'
                    : '마우스로 블록을 조립하며 논리와 흐름을 직관적으로 배웁니다. 문법 오타 걱정 없이 결과를 바로 확인할 수 있습니다.'}
                </p>
              </div>
            </div>

            {/* Center Bright Cyan Arrow */}
            <div
              className="compc-bridge-arrow"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '9999px',
                  background: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 22px rgba(56, 189, 248, 0.5)',
                }}
              >
                <ArrowRight size={20} strokeWidth={2.6} />
              </div>
            </div>

            {/* Card 2: Real Coding Illustration */}
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.86)',
                border: '1.5px solid rgba(148, 163, 184, 0.22)',
                borderRadius: '20px',
                overflow: 'hidden',
                textAlign: 'left',
                boxShadow: '0 14px 36px -12px rgba(2, 6, 23, 0.6)',
              }}
            >
              <div style={{ width: '100%', height: '240px', overflow: 'hidden', background: '#0e121a' }}>
                <img
                  src="/images/real_coding_hard.jpg"
                  alt={isEn ? 'Real coding is complex and difficult' : '실전 코딩은 복잡하고 어렵습니다'}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <div style={{ padding: '22px 24px 24px' }}>
                <h3
                  style={{
                    fontSize: '1.14rem',
                    fontWeight: 800,
                    color: '#f8fafc',
                    margin: '0 0 8px 0',
                    letterSpacing: '-0.02em',
                    wordBreak: 'keep-all',
                  }}
                >
                  {isEn ? 'Real coding is complex and difficult.' : '실전 코딩은 복잡하고 어렵습니다.'}
                </h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: '#94a3b8',
                    lineHeight: 1.62,
                    margin: 0,
                    wordBreak: 'keep-all',
                  }}
                >
                  {isEn
                    ? 'Stepping into a real code editor brings unfamiliar keywords and strict syntax—a single typo halts execution.'
                    : '실제 텍스트 에디터로 넘어오는 순간 낯선 영문 키워드와 엄격한 문법에 부딪혀, 사소한 오타 하나에도 실행이 멈춥니다.'}
                </p>
              </div>
            </div>
          </div>

          <div
            style={{
              background: 'rgba(15, 23, 42, 0.86)',
              border: '1.5px solid rgba(56, 189, 248, 0.34)',
              borderRadius: '20px',
              padding: '32px 28px',
              boxShadow: '0 14px 36px -12px rgba(14, 165, 233, 0.22)',
              marginTop: '32px',
            }}
          >
            <p
              style={{
                fontSize: 'clamp(1.26rem, 2.2vw, 1.56rem)',
                fontWeight: 800,
                color: '#f8fafc',
                letterSpacing: '-0.025em',
                lineHeight: 1.4,
                margin: '0 0 10px 0',
                wordBreak: 'keep-all',
              }}
            >
              {isEn
                ? 'No thick textbooks. No heavy lectures.'
                : '두꺼운 코딩책도, 어려운 강의도 필요 없습니다.'}
            </p>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.5vw, 1.14rem)',
                fontWeight: 600,
                color: '#cbd5e1',
                lineHeight: 1.6,
                margin: 0,
                wordBreak: 'keep-all',
              }}
            >
              {isEn ? (
                <>
                  TypingCode bridges blocks and real code naturally{' '}
                  <span
                    style={{
                      color: '#38bdf8',
                      fontWeight: 800,
                      background: 'rgba(56, 189, 248, 0.16)',
                      padding: '2px 8px',
                      borderRadius: '8px',
                    }}
                  >
                    just by typing
                  </span>
                  .
                </>
              ) : (
                <>
                  블록코딩과 실전 코딩 사이의 간극을{' '}
                  <span
                    style={{
                      color: '#38bdf8',
                      fontWeight: 800,
                      background: 'rgba(56, 189, 248, 0.16)',
                      padding: '2px 9px',
                      borderRadius: '8px',
                    }}
                  >
                    타이핑만으로
                  </span>{' '}
                  자연스럽게 채워줍니다.
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================
          3. HOW YOU LEARN: TRANSPARENT STARFIELD + 4 ANIMATED CARDS ROW
          =================================================================== */}
      <section
        id="how-you-learn"
        className="compc-screen-band"
        style={{
          background: 'transparent',
          paddingLeft: '24px',
          paddingRight: '24px',
        }}
      >
        <div style={{ width: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2
              style={{
                fontSize: 'clamp(1.65rem, 3.2vw, 2.25rem)',
                fontWeight: 800,
                color: '#f8fafc',
                letterSpacing: '-0.03em',
                margin: 0,
                wordBreak: 'keep-all',
              }}
            >
              {isEn ? (
                <>
                  How You Learn on Typing<span style={{ color: '#38bdf8' }}>Code</span>
                </>
              ) : (
                <>
                  Typing<span style={{ color: '#38bdf8' }}>Code</span>는 이렇게 학습합니다
                </>
              )}
            </h2>
          </div>

          <HowItWorksShowcase isEn={isEn} />
        </div>
      </section>

      {/* ===================================================================
          4. LANGUAGES: COSMIC ORBIT BAND + SQUARE MARQUEE CARDS
          =================================================================== */}
      <section
        id="curriculum"
        className="compc-screen-band"
        style={{
          background: 'rgba(13, 22, 42, 0.62)',
          borderTop: '1px solid rgba(148, 163, 184, 0.14)',
          borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
          paddingLeft: 0,
          paddingRight: 0,
          scrollMarginTop: '70px',
        }}
      >
        <div style={{ width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '44px', padding: '0 24px' }}>
          <h2
            style={{
              fontSize: 'clamp(1.65rem, 3.2vw, 2.25rem)',
              fontWeight: 800,
              color: '#f8fafc',
              letterSpacing: '-0.03em',
              margin: 0,
              wordBreak: 'keep-all',
            }}
          >
            {isEn
              ? `${CURRICULUM_TRACKS.length} Coding Languages, Basics to Pro`
              : `${CURRICULUM_TRACKS.length}개 언어, 초급부터 심화까지`}
          </h2>
        </div>

        {/* Row 1: Beginner Square Cards (Right to Left) */}
        <div style={{ marginBottom: '26px' }}>
          <div
            style={{
              maxWidth: '1080px',
              margin: '0 auto 12px',
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#e2e8f0' }}>
              {isEn ? 'Beginner Foundation Track' : '초급 입문 트랙 · 13개 언어 기초 문법'}
            </span>
          </div>

          <div className="curriculum-marquee-row">
            <div className="curriculum-marquee-track marquee-scroll-left">
              {[...BEGINNER_MODULES, ...BEGINNER_MODULES].map((item, idx) => (
                <Link key={`b-${idx}`} href={item.practiceUrl} className="mobbin-marquee-card">
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
                    <LanguageIcon language={item.trackId} size={38} />
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: '#94a3b8',
                        letterSpacing: '0.03em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {item.trackName}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', width: '100%' }}>
                    <div
                      style={{
                        fontSize: '0.86rem',
                        fontWeight: 800,
                        color: '#f8fafc',
                        lineHeight: 1.25,
                        textAlign: 'center',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        maxWidth: '148px',
                      }}
                    >
                      {item.mainTitle}
                    </div>
                    {item.subTitle && (
                      <div
                        style={{
                          fontSize: '0.72rem',
                          color: '#94a3b8',
                          lineHeight: 1.2,
                          textAlign: 'center',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          maxWidth: '148px',
                        }}
                      >
                        {item.subTitle}
                      </div>
                    )}
                  </div>

                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '3px 9px',
                      borderRadius: '9999px',
                      background: 'rgba(52, 211, 153, 0.16)',
                      color: '#34d399',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    <span>{item.difficultyLabel}</span>
                    <span style={{ opacity: 0.45 }}>·</span>
                    <span>{item.totalLevels}L</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: Intermediate & Advanced Square Cards (Left to Right) */}
        <div>
          <div
            style={{
              maxWidth: '1080px',
              margin: '0 auto 12px',
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#e2e8f0' }}>
              {isEn
                ? 'Intermediate & Advanced Practice Track'
                : '중급 · 상급 실전 트랙 · 알고리즘 · OOP · 프레임워크'}
            </span>
          </div>

          <div className="curriculum-marquee-row">
            <div className="curriculum-marquee-track marquee-scroll-right">
              {[...ADVANCED_MODULES, ...ADVANCED_MODULES].map((item, idx) => (
                <Link key={`a-${idx}`} href={item.practiceUrl} className="mobbin-marquee-card">
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
                    <LanguageIcon language={item.trackId} size={38} />
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: '#94a3b8',
                        letterSpacing: '0.03em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {item.trackName}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', width: '100%' }}>
                    <div
                      style={{
                        fontSize: '0.86rem',
                        fontWeight: 800,
                        color: '#f8fafc',
                        lineHeight: 1.25,
                        textAlign: 'center',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        maxWidth: '148px',
                      }}
                    >
                      {item.mainTitle}
                    </div>
                    {item.subTitle && (
                      <div
                        style={{
                          fontSize: '0.72rem',
                          color: '#94a3b8',
                          lineHeight: 1.2,
                          textAlign: 'center',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          maxWidth: '148px',
                        }}
                      >
                        {item.subTitle}
                      </div>
                    )}
                  </div>

                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '3px 9px',
                      borderRadius: '9999px',
                      background:
                        item.difficulty === '심화'
                          ? 'rgba(192, 132, 252, 0.16)'
                          : 'rgba(56, 189, 248, 0.16)',
                      color: item.difficulty === '심화' ? '#d8b4fe' : '#38bdf8',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    <span>{item.difficultyLabel}</span>
                    <span style={{ opacity: 0.45 }}>·</span>
                    <span>{item.totalLevels}L</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '44px' }}>
          <Link href="/languages" className="mobbin-pill-secondary">
            <span>
              {isEn
                ? `Explore all ${CURRICULUM_TRACKS.length} curriculums`
                : `전체 ${CURRICULUM_TRACKS.length}개 언어 성도 탐색하기`}
            </span>
            <ArrowRight size={15} strokeWidth={2.4} />
          </Link>
        </div>
        </div>
      </section>

      {/* ===================================================================
          5. CLOSING CTA: COSMIC LAUNCHPAD CARD WITH MASCOT & PROOF
          =================================================================== */}
      <section
        id="free-starter"
        className="compc-screen-band-cta"
        style={{
          background: 'transparent',
          paddingLeft: '24px',
          paddingRight: '24px',
        }}
      >
        <div
          className="compc-cta-grid"
          style={{
            maxWidth: '980px',
            width: '100%',
            margin: '0 auto',
            padding: '52px 48px',
            borderRadius: '28px',
            background:
              'linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(14, 116, 144, 0.24) 65%, rgba(30, 58, 138, 0.34))',
            border: '1.5px solid rgba(56, 189, 248, 0.34)',
            boxShadow: '0 22px 54px -18px rgba(14, 165, 233, 0.32)',
          }}
        >
          {/* Left: Bold Offer + Primary & Secondary Pills */}
          <div style={{ textAlign: 'left' }}>
            <h2
              style={{
                fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)',
                fontWeight: 800,
                color: '#f8fafc',
                letterSpacing: '-0.03em',
                lineHeight: 1.24,
                margin: '0 0 14px 0',
                wordBreak: 'keep-all',
              }}
            >
              {isEn ? (
                <>
                  All beginner courses are{' '}
                  <span style={{ color: '#38bdf8' }}>100% free.</span>
                </>
              ) : (
                <>
                  모든 언어의 기초 단계는
                  <br />
                  <span style={{ color: '#38bdf8' }}>100% 무료</span>입니다.
                </>
              )}
            </h2>
            <p
              style={{
                fontSize: '0.98rem',
                color: '#cbd5e1',
                lineHeight: 1.65,
                margin: '0 0 28px 0',
                maxWidth: '480px',
                wordBreak: 'keep-all',
              }}
            >
              {isEn
                ? 'Built for students, schools, and coding academies. Start typing right in your browser with zero setup.'
                : '초·중·고 입문자부터 코딩 학원·학교 수업까지, 설치 없이 브라우저에서 바로 시작하세요.'}
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <Link href="/practice/python/1" className="mobbin-pill-primary">
                <span>{isEn ? 'Join Free' : '무료 가입 · 시작하기'}</span>
                <ArrowRight size={16} strokeWidth={2.4} />
              </Link>
              <Link href="/pricing" className="mobbin-pill-secondary">
                <span>{isEn ? 'Pricing & Schools' : '요금제 · 기관 문의'}</span>
              </Link>
            </div>
          </div>

          {/* Right: 3D Mascot + Crisp Real Capability Cards */}
          <div
            style={{
              background: 'rgba(9, 15, 30, 0.82)',
              border: '1.5px solid rgba(148, 163, 184, 0.24)',
              borderRadius: '20px',
              padding: '22px',
              boxShadow: '0 14px 32px -12px rgba(2, 6, 23, 0.6)',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img
                src="/mascot/pc-happy.jpg"
                alt="TypingCode Mascot"
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '15px',
                  objectFit: 'cover',
                  border: '1.5px solid rgba(56, 189, 248, 0.45)',
                  flexShrink: 0,
                }}
              />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.94rem', fontWeight: 800, color: '#f8fafc' }}>
                  {isEn ? 'Ready in 10 seconds' : '지금 바로 첫 레벨 시작'}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '2px' }}>
                  {isEn ? 'No card or installation required' : '결제 정보·프로그램 설치 불필요'}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                paddingTop: '12px',
                borderTop: '1px solid rgba(148, 163, 184, 0.16)',
              }}
            >
              {[
                {
                  icon: <LanguageIcon language="python" size={17} />,
                  ko: '파이썬 기초 114레벨 포함 입문 전 과정 무료',
                  en: '114 Python basic levels & all intro tracks free',
                },
                {
                  icon: <Terminal size={15} color="#38bdf8" strokeWidth={2.4} />,
                  ko: '브라우저 내 실시간 코드 실행 · 자동 채점',
                  en: 'Live in-browser execution & instant grading',
                },
                {
                  icon: <Check size={15} color="#34d399" strokeWidth={3} />,
                  ko: '학원·학교 수업용 강사 LMS 리더보드 지원',
                  en: 'Instructor LMS dashboard for schools & academies',
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    borderRadius: '10px',
                    background: 'rgba(30, 41, 59, 0.65)',
                    fontSize: '0.83rem',
                    fontWeight: 700,
                    color: '#e2e8f0',
                    textAlign: 'left',
                  }}
                >
                  <span style={{ display: 'inline-flex', width: '18px', justifyContent: 'center', flexShrink: 0 }}>
                    {item.icon}
                  </span>
                  <span>{isEn ? item.en : item.ko}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
