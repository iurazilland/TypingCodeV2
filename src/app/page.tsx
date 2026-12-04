'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Terminal } from 'lucide-react';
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

export default function HomePage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  // Pure white Mobbin-style editorial canvas on landing page
  useEffect(() => {
    document.body.style.backgroundColor = '#ffffff';
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, []);

  // Beginner line modules (Line 1: Right to Left)
  const BEGINNER_MODULES: MarqueeCardItem[] = React.useMemo(() => {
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

  // Intermediate & Advanced line modules (Line 2: Left to Right)
  const ADVANCED_MODULES: MarqueeCardItem[] = React.useMemo(() => {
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

  // Typewriter live typing effect
  const TYPEWRITER_TARGET = isEn
    ? 'Just type along, and code becomes second nature.'
    : '따라치다 보면 손이 먼저 코드를 기억합니다.';
  const [typewriterText, setTypewriterText] = useState('');
  const [typewriterIdx, setTypewriterIdx] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (typewriterIdx < TYPEWRITER_TARGET.length) {
      timer = setTimeout(() => {
        setTypewriterText(TYPEWRITER_TARGET.slice(0, typewriterIdx + 1));
        setTypewriterIdx((prev) => prev + 1);
      }, 75);
    } else {
      timer = setTimeout(() => {
        setTypewriterIdx(0);
        setTypewriterText('');
      }, 3500);
    }
    return () => clearTimeout(timer);
  }, [typewriterIdx, TYPEWRITER_TARGET]);

  const LINE_1_CHARS = 'JUST TYPE IT,'.split('');
  const LINE_2_CHARS = 'THEN CODE IT.'.split('');

  return (
    <div
      style={{
        background: '#ffffff',
        color: '#111111',
        minHeight: '100vh',
        marginTop: '-70px',
        paddingTop: '70px',
        overflowX: 'hidden',
      }}
    >
      {/* ===================================================================
          1. HERO SECTION: ORIGINAL KINETIC WAVE SLOGAN ON PURE MOBBIN WHITE
          =================================================================== */}
      <section
        style={{
          textAlign: 'center',
          maxWidth: '980px',
          margin: '0 auto',
          padding: '108px 24px 96px',
          minHeight: 'calc(76vh - 70px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Original 13x2 Monospace Geometric Kinetic Wave Slogan */}
        <h1
          style={{
            fontFamily: "var(--font-mono), 'JetBrains Mono', monospace",
            fontSize: 'clamp(2.3rem, 5.8vw, 4.5rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '0.06em',
            textAlign: 'center',
            margin: '0 0 28px 0',
            userSelect: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{ color: '#111111', whiteSpace: 'nowrap' }}>
            {LINE_1_CHARS.map((char, idx) => (
              <span
                key={idx}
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

          <div style={{ color: '#06b6d4', whiteSpace: 'nowrap' }}>
            {LINE_2_CHARS.map((char, idx) => (
              <span
                key={idx}
                style={{
                  display: 'inline-block',
                  animation:
                    'kineticWaveCharLine2 3.6s cubic-bezier(0.25, 1, 0.5, 1) infinite',
                  animationDelay: `${idx * 0.03}s`,
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
        </h1>

        <p
          style={{
            fontSize: 'clamp(1rem, 1.8vw, 1.14rem)',
            color: '#525252',
            lineHeight: 1.65,
            maxWidth: '540px',
            margin: '0 0 34px 0',
            wordBreak: 'keep-all',
          }}
        >
          {isEn
            ? 'Bridge block coding and real text programming—watch visual concepts, type step by step, and run live in your browser.'
            : '블록코딩에서 실전 텍스트 코딩까지, 개념 모션과 단계별 타이핑으로 브라우저에서 바로 익히세요.'}
        </p>

        {/* Mobbin Minimal Pill Actions */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <Link href="/practice/python/1" className="mobbin-pill-primary">
            <span>{isEn ? 'Start Python Free' : '무료로 시작하기'}</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </Link>
          <Link href="/languages" className="mobbin-pill-secondary">
            <span>{isEn ? 'Browse Languages' : '커리큘럼 둘러보기'}</span>
          </Link>
        </div>
      </section>

      {/* ===================================================================
          2. THE PROBLEM: BLOCK CODING VS REAL CODING (MOBBIN EDITORIAL)
          =================================================================== */}
      <section
        id="why-typingcode"
        style={{
          maxWidth: '1120px',
          margin: '0 auto',
          padding: '88px 24px 96px',
          borderTop: '1px solid rgba(0, 0, 0, 0.07)',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            maxWidth: '680px',
            margin: '0 auto 52px',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(1.75rem, 3.4vw, 2.35rem)',
              fontWeight: 800,
              color: '#111111',
              letterSpacing: '-0.03em',
              margin: '0 0 12px 0',
              wordBreak: 'keep-all',
            }}
          >
            {isEn
              ? 'Block coding is easy. Why is real coding so hard?'
              : '블록코딩은 쉬운데, 코딩은 왜 어려울까요?'}
          </h2>
          <p
            style={{
              fontSize: '1rem',
              color: '#525252',
              lineHeight: 1.65,
              margin: 0,
              wordBreak: 'keep-all',
            }}
          >
            {isEn
              ? 'The sudden wall learners hit when moving from visual blocks to real text code.'
              : '블록 맞추기에서 실제 텍스트 코드로 넘어가는 순간 마주치는 현실의 벽.'}
          </p>
        </div>

        {/* Clean Mobbin 2-Column Editorial Frames */}
        <div className="mobbin-compare-grid" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          {/* Frame 1: Block Coding */}
          <div
            style={{
              background: '#f7f7f8',
              border: '1px solid rgba(0, 0, 0, 0.08)',
              borderRadius: '20px',
              overflow: 'hidden',
            }}
          >
            <div style={{ width: '100%', height: '250px', overflow: 'hidden', background: '#f5f5f5' }}>
              <img
                src="/images/block_coding_fun.jpg"
                alt={isEn ? 'Block coding is easy and fun' : '블록코딩은 쉽고 재밌습니다'}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ padding: '24px 26px 26px', background: '#ffffff' }}>
              <h3
                style={{
                  fontSize: '1.16rem',
                  fontWeight: 800,
                  color: '#111111',
                  margin: '0 0 8px 0',
                  letterSpacing: '-0.02em',
                  wordBreak: 'keep-all',
                }}
              >
                {isEn ? 'Block coding is easy and fun.' : '블록코딩은 쉽고 재밌습니다.'}
              </h3>
              <p
                style={{
                  fontSize: '0.92rem',
                  color: '#525252',
                  lineHeight: 1.65,
                  margin: 0,
                  wordBreak: 'keep-all',
                }}
              >
                {isEn
                  ? 'Snap blocks together to learn logic intuitively and see immediate results without worrying about syntax typos.'
                  : '마우스로 블록을 조립하며 논리와 흐름을 직관적으로 배웁니다. 문법 오타 걱정 없이 결과를 바로 확인할 수 있습니다.'}
              </p>
            </div>
          </div>

          {/* Frame 2: Real Coding */}
          <div
            style={{
              background: '#f7f7f8',
              border: '1px solid rgba(0, 0, 0, 0.08)',
              borderRadius: '20px',
              overflow: 'hidden',
            }}
          >
            <div style={{ width: '100%', height: '250px', overflow: 'hidden', background: '#111318' }}>
              <img
                src="/images/real_coding_hard.jpg"
                alt={isEn ? 'Real coding is complex and difficult' : '실전 코딩은 복잡하고 어렵습니다'}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ padding: '24px 26px 26px', background: '#ffffff' }}>
              <h3
                style={{
                  fontSize: '1.16rem',
                  fontWeight: 800,
                  color: '#111111',
                  margin: '0 0 8px 0',
                  letterSpacing: '-0.02em',
                  wordBreak: 'keep-all',
                }}
              >
                {isEn ? 'Real coding is complex and difficult.' : '실전 코딩은 복잡하고 어렵습니다.'}
              </h3>
              <p
                style={{
                  fontSize: '0.92rem',
                  color: '#525252',
                  lineHeight: 1.65,
                  margin: 0,
                  wordBreak: 'keep-all',
                }}
              >
                {isEn
                  ? 'Stepping into a real text editor brings unfamiliar keywords and strict syntax—a single misplaced bracket stops execution.'
                  : '실제 텍스트 에디터로 넘어오는 순간 낯선 영문 키워드와 엄격한 문법에 부딪혀, 사소한 오타 하나에도 실행이 멈춥니다.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          2.5. EDITORIAL TYPOGRAPHY STATEMENT (STANDALONE MOBBIN STYLE)
          =================================================================== */}
      <section
        style={{
          padding: '108px 24px 116px',
          borderTop: '1px solid rgba(0, 0, 0, 0.07)',
          background: '#ffffff',
        }}
      >
        <div
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            textAlign: 'left',
          }}
        >
          {/* Beat 1: Pure Black Bold Statement */}
          <p
            style={{
              fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
              fontWeight: 700,
              color: '#111111',
              letterSpacing: '-0.032em',
              lineHeight: 1.24,
              margin: '0 0 32px 0',
              wordBreak: 'keep-all',
            }}
          >
            {isEn ? (
              <>
                No thick textbooks.
                <br />
                No intimidating lectures.
              </>
            ) : (
              <>
                두꺼운 코딩책도,
                <br />
                어려운 강의도 필요 없습니다.
              </>
            )}
          </p>

          {/* Beat 2: Same Giant Scale in Neutral Gray */}
          <p
            style={{
              fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
              fontWeight: 700,
              color: '#737373',
              letterSpacing: '-0.032em',
              lineHeight: 1.28,
              margin: '0 0 52px 0',
              wordBreak: 'keep-all',
            }}
          >
            {isEn ? (
              <>
                Every beginner hits that wall.
                <br />
                Watching tutorials alone never bridges
                <br />
                the gap from blocks to real code.
              </>
            ) : (
              <>
                블록코딩과 실전 코딩 사이의 간극,
                <br />
                눈으로만 봐서는 좁혀지지 않습니다.
                <br />
                타이핑만으로 자연스럽게 채워보세요.
              </>
            )}
          </p>

          {/* Beat 3: Icon + Giant Live Typewriter Line with Blinking Caret */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '14px',
              fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
              fontWeight: 700,
              color: '#111111',
              letterSpacing: '-0.032em',
              lineHeight: 1.25,
              minHeight: '2.6em',
              wordBreak: 'keep-all',
            }}
          >
            <Terminal
              size={34}
              strokeWidth={2.3}
              color="#06b6d4"
              style={{ flexShrink: 0, marginTop: '0.16em' }}
            />
            <span>
              {typewriterText || '\u00A0'}
              <span
                style={{
                  display: 'inline-block',
                  width: '3px',
                  height: '0.96em',
                  background: '#06b6d4',
                  marginLeft: '4px',
                  verticalAlign: 'text-bottom',
                  animation: 'blink 0.9s infinite',
                }}
              />
            </span>
          </div>
        </div>
      </section>

      {/* ===================================================================
          3. HOW YOU LEARN: LIVE ANIMATED LEARNING MODES (MOBBIN SHOWCASE)
          =================================================================== */}
      <section
        id="how-you-learn"
        style={{
          padding: '88px 24px 96px',
          borderTop: '1px solid rgba(0, 0, 0, 0.07)',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            maxWidth: '660px',
            margin: '0 auto 44px',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(1.75rem, 3.4vw, 2.35rem)',
              fontWeight: 800,
              color: '#111111',
              letterSpacing: '-0.03em',
              margin: '0 0 12px 0',
              wordBreak: 'keep-all',
            }}
          >
            {isEn ? 'How you learn on TypingCode' : 'TypingCode는 이렇게 학습합니다'}
          </h2>
          <p
            style={{
              fontSize: '1rem',
              color: '#525252',
              lineHeight: 1.65,
              margin: 0,
              wordBreak: 'keep-all',
            }}
          >
            {isEn
              ? 'Watch concepts move, connect blocks to Python, fill blanks, and execute code right in the browser.'
              : '개념 이해부터 블록 전환, 빈칸·디버깅, 실시간 실행까지 한 흐름으로 이어집니다.'}
          </p>
        </div>

        <HowItWorksShowcase isEn={isEn} />
      </section>

      {/* ===================================================================
          4. DUAL-TRACK LANGUAGE MARQUEE (ORIGINAL LEFT/RIGHT FLOW PRESERVED)
          =================================================================== */}
      <section
        id="curriculum"
        style={{
          padding: '88px 0 96px',
          borderTop: '1px solid rgba(0, 0, 0, 0.07)',
          scrollMarginTop: '80px',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            maxWidth: '720px',
            margin: '0 auto 52px',
            padding: '0 24px',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(1.75rem, 3.4vw, 2.35rem)',
              fontWeight: 800,
              color: '#111111',
              letterSpacing: '-0.03em',
              margin: '0 0 12px 0',
              wordBreak: 'keep-all',
            }}
          >
            {isEn
              ? 'Dual-Track Curriculum from Basics to Mastery'
              : '초급부터 실전 심화까지, 단계별 코딩 코스'}
          </h2>
          <p
            style={{
              color: '#525252',
              fontSize: '0.98rem',
              lineHeight: 1.6,
              margin: 0,
              wordBreak: 'keep-all',
            }}
          >
            {isEn
              ? 'Hover any card to pause. Click to jump directly into interactive code typing practice.'
              : '마우스를 올리면 흐름이 멈추고, 카드를 클릭하면 바로 실습 화면으로 이동합니다.'}
          </p>
        </div>

        {/* Marquee Row 1: Beginner Line (Right to Left) */}
        <div style={{ marginBottom: '40px' }}>
          <div
            style={{
              maxWidth: '1120px',
              margin: '0 auto 14px',
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#111111' }}>
              {isEn ? 'Beginner Foundation Track' : '초급 입문 트랙 · 13개 언어 기초 문법'}
            </span>
            <span
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#06b6d4',
                background: '#ecfeff',
                padding: '4px 10px',
                borderRadius: '9999px',
              }}
            >
              {isEn ? 'Free' : '기초 무료'}
            </span>
          </div>

          <div className="curriculum-marquee-row">
            <div className="curriculum-marquee-track marquee-scroll-left">
              {[...BEGINNER_MODULES, ...BEGINNER_MODULES].map((item, idx) => (
                <Link
                  key={`begin-${idx}`}
                  href={item.practiceUrl}
                  className="mobbin-marquee-card"
                >
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
                    <LanguageIcon language={item.trackId} size={36} />
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: '#737373',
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
                        fontWeight: 700,
                        color: '#111111',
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
                          color: '#737373',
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
                      background: '#f5f5f5',
                      color: '#404040',
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      fontFamily: 'var(--font-mono), monospace',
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

        {/* Marquee Row 2: Intermediate + Advanced Line (Left to Right) */}
        <div>
          <div
            style={{
              maxWidth: '1120px',
              margin: '0 auto 14px',
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#111111' }}>
              {isEn
                ? 'Intermediate & Advanced Practice Track'
                : '중급 · 상급 실전 트랙 · 알고리즘 · OOP · 프레임워크'}
            </span>
          </div>

          <div className="curriculum-marquee-row">
            <div className="curriculum-marquee-track marquee-scroll-right">
              {[...ADVANCED_MODULES, ...ADVANCED_MODULES].map((item, idx) => (
                <Link
                  key={`adv-${idx}`}
                  href={item.practiceUrl}
                  className="mobbin-marquee-card"
                >
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
                    <LanguageIcon language={item.trackId} size={36} />
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: '#737373',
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
                        fontWeight: 700,
                        color: '#111111',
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
                          color: '#737373',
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
                      background: '#f5f5f5',
                      color: '#404040',
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      fontFamily: 'var(--font-mono), monospace',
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

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <Link href="/languages" className="mobbin-pill-secondary">
            <span>
              {isEn
                ? `Explore all ${CURRICULUM_TRACKS.length} languages`
                : `전체 ${CURRICULUM_TRACKS.length}개 언어 커리큘럼 보기`}
            </span>
            <ArrowRight size={15} strokeWidth={2.4} />
          </Link>
        </div>
      </section>

      {/* ===================================================================
          5. ULTRA-SIMPLE MOBBIN BOTTOM CTA
          =================================================================== */}
      <section
        id="free-starter"
        style={{
          padding: '56px 24px 96px',
        }}
      >
        <div
          style={{
            maxWidth: '1080px',
            margin: '0 auto',
            padding: '76px 28px',
            borderRadius: '28px',
            background: '#f7f7f8',
            border: '1px solid rgba(0, 0, 0, 0.06)',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '580px', margin: '0 auto' }}>
            <h2
              style={{
                fontSize: 'clamp(1.85rem, 3.6vw, 2.55rem)',
                fontWeight: 800,
                color: '#111111',
                letterSpacing: '-0.03em',
                lineHeight: 1.2,
                margin: '0 0 14px 0',
                wordBreak: 'keep-all',
              }}
            >
              {isEn
                ? 'Start coding your first line today.'
                : '지금 바로 첫 줄을 입력해 보세요.'}
            </h2>
            <p
              style={{
                fontSize: '1rem',
                color: '#525252',
                lineHeight: 1.6,
                margin: '0 0 32px 0',
                wordBreak: 'keep-all',
              }}
            >
              {isEn
                ? 'Every beginner track is free. No installation required.'
                : '모든 언어의 기초 단계는 무료입니다. 설치 없이 브라우저에서 바로 시작하세요.'}
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <Link href="/practice/python/1" className="mobbin-pill-primary">
                <span>{isEn ? 'Get started free' : '무료로 시작하기'}</span>
                <ArrowRight size={16} strokeWidth={2.4} />
              </Link>
              <Link href="/pricing" className="mobbin-pill-secondary">
                <span>{isEn ? 'Pricing & Schools' : '요금제 · 기관 도입'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
