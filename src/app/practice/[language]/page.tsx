'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { 
  CheckCircle2, 
  Play, 
  Lock, 
  ChevronRight,
  Clapperboard,
} from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { findCurriculumModuleBySlug } from '@/lib/curriculum';
import LanguageIcon from '@/components/LanguageIcon';
import { getCategoryName } from '@/lib/curriculumTranslations';
import { getCourseSections, LevelSection } from '@/lib/curriculumSections';
import { getClearedLevelsLocal, PROGRESS_SYNCED_EVENT } from '@/lib/progressSync';
import { prefetchCurriculumRound } from '@/lib/contentDb';
import { useIsLocalServer } from '@/lib/localServer';
import { getConceptForLevel } from '@/components/practice/concepts/registry';

interface StageSelectPageProps {
  params: {
    language: string;
  };
}

export default function StageSelectPage({ params }: StageSelectPageProps) {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const rawLang = params.language.toLowerCase();
  const isLocalServer = useIsLocalServer();

  // Hover state tracker for level cards
  const [hoveredLevelNum, setHoveredLevelNum] = useState<number | null>(null);

  // Find matching track and module from CURRICULUM_TRACKS
  const { matchedTrack, matchedModule } = useMemo(() => {
    const { track, module } = findCurriculumModuleBySlug(rawLang);
    return { matchedTrack: track, matchedModule: module };
  }, [rawLang]);

  // Section & Level definitions for this course
  const sections: LevelSection[] = useMemo(() => {
    return getCourseSections(
      matchedTrack.id, 
      matchedModule.id, 
      matchedModule.totalLevels || 20, 
      matchedModule.skills || []
    );
  }, [matchedTrack, matchedModule]);

  // Total levels across all sections
  const totalLevelsCount = useMemo(() => {
    return sections.reduce((sum, s) => sum + s.levels.length, 0);
  }, [sections]);

  // User cleared-level progress synced with Supabase user_cleared_levels
  const [userProgress, setUserProgress] = useState<{
    clearedLevels: Set<number>;
  }>({
    clearedLevels: new Set(),
  });
  const [isProgressLoaded, setIsProgressLoaded] = useState(false);
  const activeLevelRowRef = useRef<HTMLDivElement | null>(null);
  const hasAutoScrolledRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    hasAutoScrolledRef.current = false;
    setIsProgressLoaded(false);

    const loadProgress = () => {
      try {
        const clearedList = getClearedLevelsLocal(rawLang);
        setUserProgress({
          clearedLevels: new Set(clearedList),
        });
      } catch (e) {
        console.error(e);
      } finally {
        setIsProgressLoaded(true);
      }
    };

    loadProgress();
    window.addEventListener(PROGRESS_SYNCED_EVENT, loadProgress);
    return () => window.removeEventListener(PROGRESS_SYNCED_EVENT, loadProgress);
  }, [rawLang, totalLevelsCount]);

  // Soft ice-cyan body background matching /languages page
  useEffect(() => {
    document.body.style.backgroundColor = '#e2eff6';
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, []);

  // Current active level: first uncleared level
  const currentActiveLevel = useMemo(() => {
    for (const sec of sections) {
      for (const lvl of sec.levels) {
        if (!userProgress.clearedLevels.has(lvl.levelNumber)) {
          return lvl.levelNumber;
        }
      }
    }
    return 1;
  }, [sections, userProgress]);

  // Auto-scroll once to the next active level after localStorage progress loads & prefetch only the 1 current active level
  useEffect(() => {
    if (!isProgressLoaded) return;
    prefetchCurriculumRound(rawLang, currentActiveLevel);
    if (hasAutoScrolledRef.current || !activeLevelRowRef.current) return;
    hasAutoScrolledRef.current = true;
    const rafId = requestAnimationFrame(() => {
      activeLevelRowRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    return () => cancelAnimationFrame(rafId);
  }, [isProgressLoaded, currentActiveLevel, rawLang]);

  const clearedCount = userProgress.clearedLevels.size;
  const progressPercent = totalLevelsCount > 0 ? Math.min(100, Math.round((clearedCount / totalLevelsCount) * 100)) : 0;

  if (matchedModule.isLocked) {
    return (
      <div style={{ maxWidth: '640px', margin: '0 auto', padding: '72px 24px 100px' }}>
        <div
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            border: '1.5px solid #cbd5e1',
            padding: '36px 28px',
            textAlign: 'center',
            boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
          }}
        >
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: '#f1f5f9',
              border: '1.5px solid #cbd5e1',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
            }}
          >
            <Lock size={24} color="#64748b" />
          </div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
            {isEn ? matchedModule.title_en : matchedModule.title_ko}
          </h1>
          <p style={{ fontSize: '0.94rem', color: '#475569', margin: '0 0 24px 0', lineHeight: 1.55 }}>
            {isEn
              ? 'This curriculum is currently in preparation and will open sequentially.'
              : '현재 준비 중인 커리큘럼이며 순차적으로 오픈될 예정입니다.'}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <Link
              href="/languages"
              style={{
                padding: '10px 18px',
                borderRadius: '12px',
                background: '#f8fafc',
                border: '1.5px solid #cbd5e1',
                color: '#0f172a',
                fontSize: '0.88rem',
                fontWeight: 800,
                textDecoration: 'none',
              }}
            >
              {isEn ? 'Back to Roadmaps' : '학습 로드맵으로'}
            </Link>
            <Link
              href="/practice/python_basic"
              style={{
                padding: '10px 18px',
                borderRadius: '12px',
                background: '#0891b2',
                border: '1.5px solid #0891b2',
                color: '#ffffff',
                fontSize: '0.88rem',
                fontWeight: 800,
                textDecoration: 'none',
              }}
            >
              {isEn ? 'Start Python Basics' : '파이썬 베이직 시작'}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '36px 24px 100px' }}>
      {/* Course Overview Bento Pod with Learning Progress */}
      <div
        style={{
          padding: '28px 32px',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)',
          border: '2px solid #bae6fd',
          boxShadow: '0 8px 24px -4px rgba(8, 145, 178, 0.08), 0 2px 8px rgba(15, 23, 42, 0.04)',
          marginBottom: '36px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
        }}
      >
        {/* Left: Language Icon + Title + Description */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 1, minWidth: '300px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '18px',
              background: '#ffffff',
              border: '1.5px solid #cbd5e1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
              flexShrink: 0,
            }}
          >
            <LanguageIcon language={matchedTrack.id} size={38} />
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.75rem)', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                {isEn ? matchedModule.title_en : matchedModule.title_ko}
              </h1>
              <span
                style={{
                  padding: '3px 10px',
                  borderRadius: '10px',
                  background: '#ffffff',
                  color: '#334155',
                  border: '1.5px solid #cbd5e1',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.03em',
                  boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
                }}
              >
                {getCategoryName(matchedModule.category, isEn)}
              </span>
              <span
                style={{
                  padding: '3px 10px',
                  borderRadius: '10px',
                  background: '#ffffff',
                  color: matchedModule.difficultyColor || '#10b981',
                  border: `1.5px solid ${matchedModule.difficultyColor || '#10b981'}`,
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
                }}
              >
                {isEn
                  ? matchedModule.difficulty === '입문'
                    ? 'Beginner'
                    : matchedModule.difficulty === '중급'
                    ? 'Intermediate'
                    : 'Advanced'
                  : matchedModule.difficulty}
              </span>
            </div>
            <p style={{
              color: '#475569',
              fontSize: '0.92rem',
              lineHeight: 1.55,
              margin: 0,
              fontWeight: 500,
              wordBreak: 'keep-all',
            }}>
              {isEn ? matchedModule.description_en : matchedModule.description_ko}
            </p>
          </div>
        </div>

        {/* Right: Progress Meter */}
        <div
          style={{
            background: '#ffffff',
            padding: '16px 22px',
            borderRadius: '18px',
            border: '1.5px solid #cbd5e1',
            boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
            flexShrink: 0,
            minWidth: '220px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 700, letterSpacing: '0.04em' }}>
              {isEn ? 'CURRICULUM PROGRESS' : '학습 달성률'}
            </span>
            <span style={{ fontSize: '0.88rem', color: '#0f172a', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>
              {clearedCount} / {totalLevelsCount} ({progressPercent}%)
            </span>
          </div>
          <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
            <div
              style={{
                width: `${progressPercent}%`,
                height: '100%',
                background: progressPercent === 100 ? '#10b981' : 'linear-gradient(90deg, #0284c7, #10b981)',
                borderRadius: '4px',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>
      </div>

      {/* Curriculum Sections List (Option 3 Layout) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', maxWidth: '1120px', margin: '0 auto' }}>
        {sections.map((section) => {
          const sectionClearedCount = section.levels.filter((l) => userProgress.clearedLevels.has(l.levelNumber)).length;
          const totalSectionLevels = section.levels.length;
          const isSectionComplete = sectionClearedCount === totalSectionLevels && totalSectionLevels > 0;
          const hasActiveLevel = section.levels.some((l) => l.levelNumber === currentActiveLevel);

          return (
            <div
              key={section.id}
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                border: hasActiveLevel ? '2px solid #0284c7' : '1.5px solid #cbd5e1',
                boxShadow: hasActiveLevel 
                  ? '0 10px 25px -4px rgba(2, 132, 199, 0.12), 0 4px 12px rgba(15, 23, 42, 0.05)'
                  : '0 4px 16px -2px rgba(15, 23, 42, 0.05)',
                overflow: 'hidden',
                transition: 'all 0.2s ease',
              }}
            >
              {/* Section Header Row */}
              <div
                style={{
                  padding: '16px 24px',
                  background: hasActiveLevel 
                    ? 'linear-gradient(135deg, rgba(2, 132, 199, 0.06) 0%, rgba(255, 255, 255, 0.95) 100%)' 
                    : '#f8fafc',
                  borderBottom: '1.5px solid #cbd5e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: '8px',
                      background: isSectionComplete ? '#dcfce7' : hasActiveLevel ? '#e0f2fe' : '#f1f5f9',
                      color: isSectionComplete ? '#15803d' : hasActiveLevel ? '#0284c7' : '#64748b',
                      border: `1.5px solid ${isSectionComplete ? '#86efac' : hasActiveLevel ? '#7dd3fc' : '#e2e8f0'}`,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {isEn
                      ? `SECTION ${section.sectionNumber < 10 ? `0${section.sectionNumber}` : section.sectionNumber}`
                      : `섹션 ${section.sectionNumber < 10 ? `0${section.sectionNumber}` : section.sectionNumber}`}
                  </span>
                  <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    {isEn ? section.title_en : section.title_ko}
                  </h2>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: isSectionComplete ? '#15803d' : '#64748b' }}>
                    {sectionClearedCount} / {totalSectionLevels} {isEn ? 'Cleared' : '완료'}
                  </span>
                  {isSectionComplete && (
                    <span
                      style={{
                        padding: '3px 8px',
                        borderRadius: '6px',
                        background: '#dcfce7',
                        color: '#15803d',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <CheckCircle2 size={13} />
                      {isEn ? 'Complete' : '완료'}
                    </span>
                  )}
                </div>
              </div>

              {/* Level Rows */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {section.levels.map((level, lIdx) => {
                  const isCleared = userProgress.clearedLevels.has(level.levelNumber);
                  const isCurrent = !isCleared && (level.levelNumber === currentActiveLevel);
                  const isLocked = !isLocalServer && !isCleared && !isCurrent;
                  const isLast = lIdx === section.levels.length - 1;
                  const isHovered = hoveredLevelNum === level.levelNumber;

                  const rowContent = (
                    <div
                      ref={isCurrent ? activeLevelRowRef : undefined}
                      onMouseEnter={() => setHoveredLevelNum(level.levelNumber)}
                      onMouseLeave={() => setHoveredLevelNum(null)}
                      onPointerDown={() => {
                        if (!isLocked) {
                          prefetchCurriculumRound(rawLang, level.levelNumber);
                        }
                      }}
                      style={{
                        padding: '16px 24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderBottom: isLast ? 'none' : '1px solid #f1f5f9',
                        background: isCurrent 
                          ? (isHovered ? '#e0f2fe' : '#f0f9ff') 
                          : (isHovered && !isLocked ? '#f8fafc' : '#ffffff'),
                        opacity: isLocked ? 0.6 : 1,
                        transition: 'all 0.15s ease',
                        cursor: isLocked ? 'not-allowed' : 'pointer',
                        position: 'relative',
                        flexWrap: 'wrap',
                        gap: '12px',
                      }}
                    >
                      {/* Left active marker stripe if current */}
                      {isCurrent && (
                        <div
                          style={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: '4px',
                            background: '#0284c7',
                          }}
                        />
                      )}

                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', minWidth: 0, flex: 1 }}>
                        {/* Status Icon */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '24px', flexShrink: 0 }}>
                          {isCleared ? (
                            <CheckCircle2 size={20} color="#0284c7" />
                          ) : isCurrent ? (
                            <Play size={18} color="#0284c7" fill="#0284c7" />
                          ) : isLocked ? (
                            <Lock size={16} color="#94a3b8" />
                          ) : (
                            <Play size={16} color="#64748b" />
                          )}
                        </div>

                        {/* Level badge */}
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.8rem',
                            fontWeight: 800,
                            padding: '3px 8px',
                            borderRadius: '6px',
                            background: isCurrent ? '#0284c7' : isCleared ? '#e0f2fe' : '#f1f5f9',
                            color: isCurrent ? '#ffffff' : isCleared ? '#0369a1' : isLocked ? '#94a3b8' : '#334155',
                            flexShrink: 0,
                          }}
                        >
                          {isEn
                            ? `LV ${level.levelNumber.toString().padStart(2, '0')}`
                            : `${level.levelNumber.toString().padStart(2, '0')}단계`}
                        </span>

                        {/* Title */}
                        <span
                          style={{
                            fontSize: '0.96rem',
                            fontWeight: isCurrent ? 800 : 700,
                            color: isLocked ? '#64748b' : '#0f172a',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {isEn ? level.title_en : level.title_ko}
                        </span>

                        {/* Concept Animation Indicator */}
                        {matchedModule.id === 'py-basic' &&
                          Boolean(getConceptForLevel('python', level.levelNumber)) && (
                            <span
                              title={isEn ? 'Concept animation included' : '개념 애니메이션 포함'}
                              aria-label={isEn ? 'Concept animation included' : '개념 애니메이션 포함'}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '24px',
                                height: '24px',
                                borderRadius: '7px',
                                background: isLocked ? '#f1f5f9' : '#f0fdfa',
                                color: isLocked ? '#94a3b8' : '#0d9488',
                                border: isLocked ? '1px solid #e2e8f0' : '1px solid #99f6e4',
                                flexShrink: 0,
                              }}
                            >
                              <Clapperboard size={14} />
                            </span>
                          )}
                      </div>

                      {/* Right Action */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                        {isCurrent ? (
                          <span
                            style={{
                              padding: '6px 14px',
                              borderRadius: '10px',
                              background: '#0284c7',
                              color: '#ffffff',
                              fontSize: '0.8rem',
                              fontWeight: 800,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              boxShadow: '0 2px 8px rgba(2, 132, 199, 0.35)',
                            }}
                          >
                            <Play size={13} fill="#ffffff" />
                            <span>{isEn ? 'Start Level' : '도전하기'}</span>
                          </span>
                        ) : isCleared ? (
                          <span
                            style={{
                              padding: '5px 12px',
                              borderRadius: '10px',
                              background: '#e0f2fe',
                              color: '#0284c7',
                              border: '1px solid #bae6fd',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                            }}
                          >
                            <CheckCircle2 size={13} />
                            <span>{isEn ? 'Cleared' : '완료'}</span>
                          </span>
                        ) : isLocked ? (
                          <span
                            style={{
                              padding: '5px 10px',
                              borderRadius: '10px',
                              background: '#f1f5f9',
                              color: '#94a3b8',
                              fontSize: '0.76rem',
                              fontWeight: 600,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                            }}
                          >
                            <Lock size={12} />
                            <span>{isEn ? 'Locked' : '잠김'}</span>
                          </span>
                        ) : (
                          <span
                            style={{
                              padding: '5px 12px',
                              borderRadius: '10px',
                              background: '#f8fafc',
                              color: '#0284c7',
                              border: '1px solid #bae6fd',
                              fontSize: '0.76rem',
                              fontWeight: 700,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                            }}
                          >
                            <Play size={11} />
                            <span>{isEn ? 'Open' : '이동하기'}</span>
                          </span>
                        )}

                        {!isLocked && (
                          <ChevronRight
                            size={18}
                            color={isCurrent ? '#0284c7' : '#94a3b8'}
                            style={{
                              transform: isHovered ? 'translateX(3px)' : 'none',
                              transition: 'transform 0.15s ease',
                            }}
                          />
                        )}
                      </div>
                    </div>
                  );

                  if (isLocked) {
                    return <div key={level.levelNumber}>{rowContent}</div>;
                  }

                  return (
                    <Link
                      key={level.levelNumber}
                      href={`/practice/${rawLang}/${level.levelNumber}`}
                      style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                    >
                      {rowContent}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
