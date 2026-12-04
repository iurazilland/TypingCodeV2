'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Play } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { CURRICULUM_TRACKS } from '@/lib/curriculum';
import LanguageIcon from '@/components/LanguageIcon';
import HowItWorksShowcase from '@/components/landing/HowItWorksShowcase';

interface MarqueeCardItem {
  trackId: string;
  trackName: string;
  mainTitle: string;
  difficulty: '입문' | '중급' | '심화';
  difficultyLabel: string;
  totalLevels: number;
  practiceUrl: string;
}

const parseCardTitle = (raw: string) => {
  const match = raw.match(/^(.*?)\s*\((.*?)\)$/);
  if (match) return match[1].trim();
  return raw.trim();
};

const HERO_SAMPLE = 'print("Hello!")';

export default function HomePage() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  // Hero 1-line interactive Python bar
  const [heroCode, setHeroCode] = useState(HERO_SAMPLE);
  const [heroOutput, setHeroOutput] = useState<string | null>(null);
  const [heroError, setHeroError] = useState(false);

  // Synced highlight tick for Section 2 Block -> Python Bridge
  const [bridgeTick, setBridgeTick] = useState(0);

  useEffect(() => {
    document.body.style.backgroundColor = '#ffffff';
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setBridgeTick((prev) => (prev + 1) % 3);
    }, 1400);
    return () => clearInterval(id);
  }, []);

  const runHeroSample = () => {
    const src = heroCode.trim();
    const match = src.match(/^print\(\s*(["'])(.*)\1\s*\)$/);
    if (match) {
      setHeroOutput(match[2]);
      setHeroError(false);
    } else {
      setHeroOutput(
        isEn
          ? 'Try print("Hello!") format'
          : 'print("Hello!") 형식으로 입력해 보세요'
      );
      setHeroError(true);
    }
  };

  // Row 1: Beginner modules (Right to Left)
  const BEGINNER_MODULES: MarqueeCardItem[] = useMemo(() => {
    const list: MarqueeCardItem[] = [];
    CURRICULUM_TRACKS.forEach((track) => {
      track.modules.forEach((mod) => {
        if (mod.difficulty === '입문') {
          list.push({
            trackId: track.id,
            trackName: track.name.split(' (')[0],
            mainTitle: parseCardTitle(isEn ? mod.title_en : mod.title_ko),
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
          list.push({
            trackId: track.id,
            trackName: track.name.split(' (')[0],
            mainTitle: parseCardTitle(isEn ? mod.title_en : mod.title_ko),
            difficulty: mod.difficulty,
            difficultyLabel:
              mod.difficulty === '심화'
                ? isEn
                  ? 'Adv'
                  : '심화'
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

  return (
    <div
      style={{
        background: '#ffffff',
        color: '#0f172a',
        minHeight: '100vh',
        marginTop: '-70px',
        paddingTop: '70px',
        overflowX: 'hidden',
      }}
    >
      {/* ===================================================================
          1. HERO: PURE WHITE CENTERED SLOGAN + LIVE 1-LINE BAR & MASCOT
          =================================================================== */}
      <section
        style={{
          background: '#ffffff',
          textAlign: 'center',
          maxWidth: '980px',
          margin: '0 auto',
          padding: '88px 24px 80px',
        }}
      >
        {/* Kinetic 2-Line Slogan */}
        <h1
          style={{
            fontFamily: "var(--font-mono), 'JetBrains Mono', monospace",
            fontSize: 'clamp(2.2rem, 5.4vw, 4.15rem)',
            fontWeight: 800,
            lineHeight: 1.14,
            letterSpacing: '0.04em',
            margin: '0 0 18px 0',
            userSelect: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{ color: '#0f172a', whiteSpace: 'nowrap' }}>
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
                  color: '#0f172a',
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
                  color: '#06b6d4',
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
            fontSize: 'clamp(0.98rem, 1.7vw, 1.1rem)',
            color: '#475569',
            lineHeight: 1.6,
            margin: '0 auto 28px',
            maxWidth: '520px',
            wordBreak: 'keep-all',
          }}
        >
          {isEn
            ? 'Learn real code one keystroke at a time.'
            : '한 글자씩 따라 치며 진짜 코드를 손으로 익혀보세요.'}
        </p>

        {/* Primary Bright Cyan + Secondary White Pill Buttons */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            flexWrap: 'wrap',
            marginBottom: '40px',
          }}
        >
          <Link href="/practice/python/1" className="mobbin-pill-primary">
            <span>{isEn ? 'Start Python Free' : '파이썬 무료로 시작하기'}</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </Link>
          <Link href="/languages" className="mobbin-pill-secondary">
            <span>{isEn ? 'Explore Curriculums' : '전체 커리큘럼 보기'}</span>
          </Link>
        </div>

        {/* Comp C Signature: Interactive 1-Line Code Bar + Cute 3D Computer Mascot */}
        <div className="compc-hero-try-wrap">
          <div
            style={{
              flex: 1,
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: '#ffffff',
              border: '1.5px solid #e2e8f0',
              borderRadius: '16px',
              padding: '8px 8px 8px 18px',
              boxShadow: '0 8px 24px -10px rgba(15, 23, 42, 0.08)',
            }}
          >
            <input
              type="text"
              value={heroCode}
              onChange={(e) => {
                setHeroCode(e.target.value);
                setHeroOutput(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  runHeroSample();
                }
              }}
              aria-label={isEn ? 'Try typing Python code' : '파이썬 코드 직접 입력'}
              spellCheck={false}
              style={{
                flex: 1,
                minWidth: 0,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.96rem',
                fontWeight: 600,
                color: '#0f172a',
              }}
            />
            <button
              type="button"
              onClick={runHeroSample}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '9px 18px',
                borderRadius: '11px',
                background: '#10b981',
                color: '#ffffff',
                fontSize: '0.86rem',
                fontWeight: 800,
                cursor: 'pointer',
                flexShrink: 0,
                transition: 'background-color 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#059669';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#10b981';
              }}
            >
              <Play size={12} fill="#ffffff" />
              <span>{isEn ? 'Run' : '실행'}</span>
            </button>
          </div>

          <img
            src="/mascot/pc-happy.jpg"
            alt="TypingCode Mascot"
            style={{
              width: '62px',
              height: '62px',
              borderRadius: '18px',
              objectFit: 'cover',
              border: '2px solid #cffafe',
              boxShadow: '0 6px 16px -6px rgba(6, 182, 212, 0.28)',
              flexShrink: 0,
            }}
          />
        </div>

        {/* Subtle Non-Shifting Output Line */}
        <div
          style={{
            minHeight: '26px',
            marginTop: '12px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.84rem',
            fontWeight: 700,
            color: heroError ? '#dc2626' : '#059669',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
          }}
        >
          {heroOutput !== null && (
            <>
              {!heroError && <Check size={14} strokeWidth={3} />}
              <span>{heroError ? heroOutput : `→ ${heroOutput}`}</span>
            </>
          )}
        </div>
      </section>

      {/* ===================================================================
          2. WHY TYPINGCODE: PALE ICE-CYAN BAND + UNIFIED BLOCK -> PYTHON CARD
          =================================================================== */}
      <section
        id="why-typingcode"
        style={{
          background: '#f0fbfe',
          borderTop: '1px solid #dcf4fa',
          borderBottom: '1px solid #dcf4fa',
          padding: '76px 24px',
        }}
      >
        <div style={{ maxWidth: '880px', margin: '0 auto', textAlign: 'center' }}>
          <h2
            style={{
              fontSize: 'clamp(1.65rem, 3.2vw, 2.25rem)',
              fontWeight: 800,
              color: '#0f172a',
              letterSpacing: '-0.03em',
              margin: '0 0 36px 0',
              wordBreak: 'keep-all',
            }}
          >
            {isEn ? 'From Blocks to Real Code' : '블록코딩에서 실전 코딩으로'}
          </h2>

          {/* Single Unified Crisp White Bridge Card */}
          <div
            style={{
              background: '#ffffff',
              border: '1.5px solid #dbeafe',
              borderRadius: '22px',
              padding: '34px 36px',
              boxShadow: '0 10px 28px -14px rgba(6, 182, 212, 0.16)',
              marginBottom: '26px',
            }}
          >
            <div className="compc-bridge-inner">
              {/* Left: Clean Visual Scratch-Like Block Stack */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '6px',
                  margin: '0 auto',
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    padding: '7px 14px',
                    borderRadius: '14px 14px 6px 6px',
                    background: '#f59e0b',
                    color: '#ffffff',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                  }}
                >
                  {isEn ? 'when start' : '시작할 때'}
                </div>

                <div
                  style={{
                    padding: '10px 14px 12px',
                    borderRadius: '10px',
                    background: '#fbbf24',
                    color: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    minWidth: '210px',
                    outline: bridgeTick === 1 ? '2.5px solid #06b6d4' : '2.5px solid transparent',
                    outlineOffset: '2px',
                    transition: 'outline-color 0.25s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 800 }}>
                    <span>{isEn ? 'repeat' : '반복하기'}</span>
                    <span
                      style={{
                        background: '#ffffff',
                        color: '#0f172a',
                        padding: '1px 9px',
                        borderRadius: '9999px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                      }}
                    >
                      3
                    </span>
                    {!isEn && <span>번</span>}
                  </div>

                  <div
                    style={{
                      marginLeft: '14px',
                      padding: '8px 12px',
                      borderRadius: '9px',
                      background: '#6366f1',
                      color: '#ffffff',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      outline: bridgeTick === 2 ? '2.5px solid #22d3ee' : '2.5px solid transparent',
                      outlineOffset: '2px',
                      transition: 'outline-color 0.25s ease',
                    }}
                  >
                    <span>{isEn ? 'print' : '출력'}</span>
                    <span
                      style={{
                        background: '#ffffff',
                        color: '#0f172a',
                        padding: '1px 8px',
                        borderRadius: '6px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.76rem',
                      }}
                    >
                      &quot;Hello!&quot;
                    </span>
                  </div>
                </div>
              </div>

              {/* Center: Bright Cyan Connecting Arrow */}
              <div
                className="compc-bridge-arrow"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#06b6d4',
                }}
              >
                <ArrowRight size={28} strokeWidth={2.6} />
              </div>

              {/* Right: Clean Dark Python Snippet (Synced Highlight, Zero Traffic-Light Clutter) */}
              <div
                style={{
                  background: '#141822',
                  borderRadius: '14px',
                  padding: '20px 22px',
                  textAlign: 'left',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.94rem',
                  lineHeight: 1.85,
                  color: '#f8fafc',
                  width: '100%',
                  maxWidth: '300px',
                  margin: '0 auto',
                }}
              >
                <div
                  style={{
                    fontSize: '0.7rem',
                    color: '#94a3b8',
                    marginBottom: '8px',
                    fontWeight: 700,
                  }}
                >
                  Python
                </div>
                <div
                  style={{
                    padding: '3px 8px',
                    borderRadius: '6px',
                    background: bridgeTick === 1 ? 'rgba(6, 182, 212, 0.22)' : 'transparent',
                    transition: 'background-color 0.25s ease',
                  }}
                >
                  <span style={{ color: '#c084fc' }}>for</span> i <span style={{ color: '#c084fc' }}>in</span>{' '}
                  <span style={{ color: '#38bdf8' }}>range</span>(3):
                </div>
                <div
                  style={{
                    padding: '3px 8px 3px 22px',
                    borderRadius: '6px',
                    background: bridgeTick === 2 ? 'rgba(99, 102, 241, 0.28)' : 'transparent',
                    transition: 'background-color 0.25s ease',
                  }}
                >
                  <span style={{ color: '#38bdf8' }}>print</span>(
                  <span style={{ color: '#86efac' }}>&quot;Hello!&quot;</span>)
                </div>
              </div>
            </div>
          </div>

          <p
            style={{
              fontSize: '0.98rem',
              color: '#475569',
              lineHeight: 1.65,
              maxWidth: '580px',
              margin: '0 auto',
              wordBreak: 'keep-all',
            }}
          >
            {isEn ? (
              <>
                No thick textbooks or heavy lectures.
                <br />
                See how every block maps directly to real Python syntax and build muscle memory by typing.
              </>
            ) : (
              <>
                두꺼운 코딩책도, 어려운 강의도 필요 없습니다.
                <br />
                익숙한 블록이 실제 코드로 바뀌는 흐름을 따라 치며 손으로 기억합니다.
              </>
            )}
          </p>
        </div>
      </section>

      {/* ===================================================================
          3. HOW YOU LEARN: PURE WHITE BAND + 4 ANIMATED CARDS ROW
          =================================================================== */}
      <section
        id="how-you-learn"
        style={{
          background: '#ffffff',
          padding: '84px 24px',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2
            style={{
              fontSize: 'clamp(1.65rem, 3.2vw, 2.25rem)',
              fontWeight: 800,
              color: '#0f172a',
              letterSpacing: '-0.03em',
              margin: 0,
              wordBreak: 'keep-all',
            }}
          >
            {isEn ? 'How You Learn' : 'TypingCode는 이렇게 학습합니다'}
          </h2>
        </div>

        <HowItWorksShowcase isEn={isEn} />
      </section>

      {/* ===================================================================
          4. LANGUAGES: SOFT COOL-NEUTRAL BAND + DUAL-ROW FLOWING PILL MARQUEE
          =================================================================== */}
      <section
        id="curriculum"
        style={{
          background: '#f7f9fc',
          borderTop: '1px solid #e2e8f0',
          borderBottom: '1px solid #e2e8f0',
          padding: '80px 0',
          scrollMarginTop: '80px',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '40px', padding: '0 24px' }}>
          <h2
            style={{
              fontSize: 'clamp(1.65rem, 3.2vw, 2.25rem)',
              fontWeight: 800,
              color: '#0f172a',
              letterSpacing: '-0.03em',
              margin: 0,
              wordBreak: 'keep-all',
            }}
          >
            {isEn
              ? `${CURRICULUM_TRACKS.length} Coding Languages`
              : `${CURRICULUM_TRACKS.length}개 언어, 초급부터 심화까지`}
          </h2>
        </div>

        {/* Row 1: Beginner (Right to Left) */}
        <div className="curriculum-marquee-row" style={{ marginBottom: '10px' }}>
          <div className="curriculum-marquee-track marquee-scroll-left">
            {[...BEGINNER_MODULES, ...BEGINNER_MODULES].map((item, idx) => (
              <Link key={`b-${idx}`} href={item.practiceUrl} className="compc-lang-pill">
                <LanguageIcon language={item.trackId} size={24} />
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>
                  {item.trackName}
                </span>
                <span style={{ fontSize: '0.82rem', fontWeight: 500, color: '#64748b' }}>
                  {item.mainTitle}
                </span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)',
                    color: '#0891b2',
                    background: '#ecfeff',
                    padding: '2px 8px',
                    borderRadius: '9999px',
                  }}
                >
                  {item.difficultyLabel} · {item.totalLevels}L
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Row 2: Intermediate & Advanced (Left to Right) */}
        <div className="curriculum-marquee-row">
          <div className="curriculum-marquee-track marquee-scroll-right">
            {[...ADVANCED_MODULES, ...ADVANCED_MODULES].map((item, idx) => (
              <Link key={`a-${idx}`} href={item.practiceUrl} className="compc-lang-pill">
                <LanguageIcon language={item.trackId} size={24} />
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>
                  {item.trackName}
                </span>
                <span style={{ fontSize: '0.82rem', fontWeight: 500, color: '#64748b' }}>
                  {item.mainTitle}
                </span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)',
                    color: '#475569',
                    background: '#f1f5f9',
                    padding: '2px 8px',
                    borderRadius: '9999px',
                  }}
                >
                  {item.difficultyLabel} · {item.totalLevels}L
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '36px' }}>
          <Link href="/languages" className="mobbin-pill-secondary">
            <span>
              {isEn
                ? `Explore all ${CURRICULUM_TRACKS.length} curriculums`
                : `전체 ${CURRICULUM_TRACKS.length}개 언어 커리큘럼 보기`}
            </span>
            <ArrowRight size={15} strokeWidth={2.4} />
          </Link>
        </div>
      </section>

      {/* ===================================================================
          5. CLOSING CTA: SOFT CYAN-TINTED ROUNDED CARD ON PURE WHITE
          =================================================================== */}
      <section
        id="free-starter"
        style={{
          background: '#ffffff',
          padding: '72px 24px 92px',
        }}
      >
        <div
          style={{
            maxWidth: '920px',
            margin: '0 auto',
            padding: '56px 28px',
            borderRadius: '24px',
            background: '#ecfeff',
            border: '1.5px solid #a5f3fc',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(1.65rem, 3.2vw, 2.25rem)',
              fontWeight: 800,
              color: '#0f172a',
              letterSpacing: '-0.03em',
              margin: '0 0 10px 0',
              wordBreak: 'keep-all',
            }}
          >
            {isEn
              ? 'All beginner courses are free.'
              : '모든 언어의 기초 단계는 무료입니다.'}
          </h2>
          <p
            style={{
              fontSize: '0.98rem',
              color: '#475569',
              lineHeight: 1.6,
              margin: '0 auto 28px',
              maxWidth: '540px',
              wordBreak: 'keep-all',
            }}
          >
            {isEn
              ? 'Built for students, schools, and coding academies. Start right in your browser.'
              : '초·중·고 입문자부터 코딩 학원·학교 수업까지, 설치 없이 브라우저에서 바로 시작하세요.'}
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
              <span>{isEn ? 'Join Free' : '무료 가입 · 시작하기'}</span>
              <ArrowRight size={16} strokeWidth={2.4} />
            </Link>
            <Link href="/pricing" className="mobbin-pill-secondary">
              <span>{isEn ? 'Pricing & Schools' : '요금제 · 기관 문의'}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
