'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  Play,
  Lock,
  ChevronRight,
  Clapperboard,
  List,
  Map as MapIcon,
  Volume2,
  VolumeX,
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
import QuestStagePath from '@/components/practice/QuestStagePath';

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

  // View mode: default to RPG S-curve Quest Stage Path ('path'), 1-click switch to classic list ('list')
  const [viewMode, setViewMode] = useState<'path' | 'list'>('path');
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(true);
  // Hover state tracker for classic list level cards
  const [hoveredLevelNum, setHoveredLevelNum] = useState<number | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('quest_map_sfx');
      if (saved === '0') setSfxEnabled(false);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('quest_map_sfx', next ? '1' : '0');
      } catch {
        // ignore
      }
      return next;
    });
  };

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

  // Match dark starry night sky in 'path' mode, soft ice-cyan in 'list' mode
  useEffect(() => {
    document.body.style.backgroundColor = viewMode === 'path' ? '#0b1222' : '#e2eff6';
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, [viewMode]);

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
            background: 'rgba(15, 23, 42, 0.88)',
            borderRadius: '24px',
            border: '1.5px solid rgba(148, 163, 184, 0.26)',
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
              background: 'rgba(30, 41, 59, 0.82)',
              border: '1.5px solid rgba(148, 163, 184, 0.26)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
            }}
          >
            <Lock size={24} color="#64748b" />
          </div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#f8fafc', margin: '0 0 8px 0' }}>
            {isEn ? matchedModule.title_en : matchedModule.title_ko}
          </h1>
          <p style={{ fontSize: '0.94rem', color: '#94a3b8', margin: '0 0 24px 0', lineHeight: 1.55 }}>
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
                background: 'rgba(30, 41, 59, 0.72)',
                border: '1.5px solid rgba(148, 163, 184, 0.26)',
                color: '#f8fafc',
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

  const isDarkPath = viewMode === 'path';

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 68px)',
        backgroundColor: isDarkPath ? '#0b1222' : 'transparent',
        backgroundImage: isDarkPath
          ? 'radial-gradient(rgba(148, 163, 184, 0.22) 1px, transparent 1px), radial-gradient(ellipse 60% 42% at 14% 14%, rgba(56, 189, 248, 0.16), transparent 62%), radial-gradient(ellipse 55% 42% at 86% 26%, rgba(139, 92, 246, 0.16), transparent 62%), radial-gradient(ellipse 50% 42% at 20% 84%, rgba(16, 185, 129, 0.12), transparent 62%), linear-gradient(180deg, #090f1d 0%, #0f172a 52%, #111827 100%)'
          : 'none',
        backgroundSize: isDarkPath
          ? '32px 32px, 100% 100%, 100% 100%, 100% 100%, 100% 100%'
          : undefined,
        backgroundAttachment: isDarkPath ? 'scroll, fixed, fixed, fixed, fixed' : undefined,
      }}
    >
      {/* Sticky Unified Quest HUD Header */}
      <div
        style={{
          position: 'sticky',
          top: '68px',
          zIndex: 30,
          background: 'rgba(11, 18, 34, 0.86)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(51, 65, 85, 0.75)',
        }}
      >
        <div
          style={{
            maxWidth: '1160px',
            margin: '0 auto',
            padding: '10px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          {/* Left: Back to World Map + Course Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
            <Link
              href="/languages"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 11px',
                borderRadius: '999px',
                background: isDarkPath ? 'rgba(30, 41, 59, 0.9)' : 'rgba(15, 23, 42, 0.88)',
                border: isDarkPath ? '1px solid rgba(71, 85, 105, 0.8)' : '1px solid rgba(148, 163, 184, 0.26)',
                color: isDarkPath ? '#e2e8f0' : '#cbd5e1',
                fontSize: '0.78rem',
                fontWeight: 800,
                textDecoration: 'none',
                flexShrink: 0,
              }}
            >
              <ArrowLeft size={14} />
              <span>{isEn ? 'World Map' : '월드맵'}</span>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0 }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '10px',
                  background: isDarkPath ? 'rgba(30, 41, 59, 0.95)' : 'rgba(15, 23, 42, 0.88)',
                  border: isDarkPath ? '1.5px solid rgba(71, 85, 105, 0.85)' : '1.5px solid rgba(148, 163, 184, 0.26)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <LanguageIcon language={matchedTrack.id} size={20} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                  <h1
                    style={{
                      margin: 0,
                      fontSize: '0.96rem',
                      fontWeight: 900,
                      color: isDarkPath ? '#f8fafc' : '#f8fafc',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {isEn ? matchedModule.title_en : matchedModule.title_ko}
                  </h1>
                  <span
                    style={{
                      padding: '1px 7px',
                      borderRadius: '999px',
                      background: `${matchedModule.difficultyColor || '#10b981'}26`,
                      color: isDarkPath ? '#34d399' : matchedModule.difficultyColor || '#10b981',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      flexShrink: 0,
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
              </div>
            </div>
          </div>

          {/* Right: Progress Meter + Quick Continue + Map/List Switch + Sound */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                borderRadius: '999px',
                background: isDarkPath ? 'rgba(30, 41, 59, 0.9)' : 'rgba(15, 23, 42, 0.88)',
                border: isDarkPath ? '1px solid rgba(71, 85, 105, 0.8)' : '1px solid rgba(148, 163, 184, 0.26)',
              }}
            >
              <div
                style={{
                  width: '58px',
                  height: '6px',
                  borderRadius: '999px',
                  background: isDarkPath ? '#334155' : 'rgba(51, 65, 85, 0.65)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${progressPercent}%`,
                    height: '100%',
                    borderRadius: '999px',
                    background: progressPercent === 100 ? '#10b981' : 'linear-gradient(90deg, #38bdf8, #10b981)',
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: isDarkPath ? '#f1f5f9' : '#f8fafc',
                  whiteSpace: 'nowrap',
                }}
              >
                {clearedCount}/{totalLevelsCount} ({progressPercent}%)
              </span>
            </div>

            <Link
              href={`/practice/${rawLang}/${currentActiveLevel}`}
              onPointerDown={() => prefetchCurriculumRound(rawLang, currentActiveLevel)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 13px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
                color: '#ffffff',
                fontSize: '0.78rem',
                fontWeight: 800,
                textDecoration: 'none',
                boxShadow: '0 4px 14px -2px rgba(14, 165, 233, 0.45)',
                whiteSpace: 'nowrap',
              }}
            >
              <Play size={12} fill="#ffffff" />
              <span>
                {isEn ? `Continue LV ${currentActiveLevel}` : `${currentActiveLevel}단계 이어하기`}
              </span>
            </Link>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '3px',
                borderRadius: '999px',
                background: isDarkPath ? 'rgba(30, 41, 59, 0.95)' : 'rgba(51, 65, 85, 0.65)',
                border: isDarkPath ? '1px solid rgba(71, 85, 105, 0.7)' : 'none',
                gap: '2px',
              }}
            >
              <button
                type="button"
                onClick={() => setViewMode('path')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  border: 'none',
                  background: isDarkPath ? '#0ea5e9' : 'transparent',
                  color: isDarkPath ? '#ffffff' : '#94a3b8',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  boxShadow: isDarkPath ? '0 2px 8px rgba(14, 165, 233, 0.4)' : 'none',
                }}
              >
                <MapIcon size={12} />
                <span>{isEn ? 'Quest Map' : '퀘스트 맵'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  border: 'none',
                  background: !isDarkPath ? 'rgba(15, 23, 42, 0.88)' : 'transparent',
                  color: !isDarkPath ? '#f8fafc' : '#94a3b8',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  boxShadow: !isDarkPath ? '0 1px 4px rgba(15, 23, 42, 0.1)' : 'none',
                }}
              >
                <List size={12} />
                <span>{isEn ? 'List' : '목록'}</span>
              </button>
            </div>

            {isDarkPath && (
              <button
                type="button"
                onClick={toggleSfx}
                aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                title={sfxEnabled ? (isEn ? 'Sound On' : '효과음 켜짐') : isEn ? 'Sound Off' : '효과음 꺼짐'}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '999px',
                  border: '1px solid rgba(71, 85, 105, 0.8)',
                  background: 'rgba(30, 41, 59, 0.9)',
                  color: sfxEnabled ? '#38bdf8' : '#94a3b8',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                {sfxEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              </button>
            )}
          </div>
        </div>
      </div>

      {viewMode === 'path' ? (
        <div style={{ paddingTop: '28px' }}>
          <QuestStagePath
            rawLang={rawLang}
            moduleId={matchedModule.id}
            isEn={isEn}
            isLocalServer={isLocalServer}
            sections={sections}
            clearedLevels={userProgress.clearedLevels}
            currentActiveLevel={currentActiveLevel}
            sfxEnabled={sfxEnabled}
            activeNodeRef={activeLevelRowRef}
          />
        </div>
      ) : (
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '28px 24px 100px' }}>
          {/* Course Overview Bento Pod with Learning Progress */}
          <div
            style={{
              padding: '24px 28px',
              borderRadius: '24px',
              background: 'linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)',
              border: '2px solid rgba(56, 189, 248, 0.35)',
              boxShadow: '0 8px 24px -4px rgba(8, 145, 178, 0.08), 0 2px 8px rgba(15, 23, 42, 0.04)',
              marginBottom: '28px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '20px',
            }}
          >
            {/* Left: Language Icon + Title + Description */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flex: 1, minWidth: '280px' }}>
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '16px',
                  background: 'rgba(15, 23, 42, 0.88)',
                  border: '1.5px solid rgba(148, 163, 184, 0.26)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
                  flexShrink: 0,
                }}
              >
                <LanguageIcon language={matchedTrack.id} size={34} />
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#f8fafc' }}>
                    {isEn ? matchedModule.title_en : matchedModule.title_ko}
                  </span>
                  <span
                    style={{
                      padding: '3px 10px',
                      borderRadius: '10px',
                      background: 'rgba(15, 23, 42, 0.88)',
                      color: '#cbd5e1',
                      border: '1.5px solid rgba(148, 163, 184, 0.26)',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      letterSpacing: '0.03em',
                    }}
                  >
                    {getCategoryName(matchedModule.category, isEn)}
                  </span>
                </div>
                <p style={{
                  color: '#94a3b8',
                  fontSize: '0.9rem',
                  lineHeight: 1.55,
                  margin: 0,
                  fontWeight: 500,
                  wordBreak: 'keep-all',
                }}>
                  {isEn ? matchedModule.description_en : matchedModule.description_ko}
                </p>
              </div>
            </div>
          </div>

          {/* Curriculum Sections List */}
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
                    background: 'rgba(15, 23, 42, 0.88)',
                    borderRadius: '20px',
                    border: hasActiveLevel ? '2px solid #0284c7' : '1.5px solid rgba(148, 163, 184, 0.26)',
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
                        : 'rgba(30, 41, 59, 0.72)',
                      borderBottom: '1.5px solid rgba(148, 163, 184, 0.26)',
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
                          background: isSectionComplete ? '#dcfce7' : hasActiveLevel ? '#e0f2fe' : 'rgba(30, 41, 59, 0.82)',
                          color: isSectionComplete ? '#4ade80' : hasActiveLevel ? '#38bdf8' : '#94a3b8',
                          border: `1.5px solid ${isSectionComplete ? '#86efac' : hasActiveLevel ? '#7dd3fc' : 'rgba(148, 163, 184, 0.2)'}`,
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
                      <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#f8fafc', margin: 0 }}>
                        {isEn ? section.title_en : section.title_ko}
                      </h2>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: isSectionComplete ? '#4ade80' : '#94a3b8' }}>
                        {sectionClearedCount} / {totalSectionLevels} {isEn ? 'Cleared' : '완료'}
                      </span>
                      {isSectionComplete && (
                        <span
                          style={{
                            padding: '3px 8px',
                            borderRadius: '6px',
                            background: '#dcfce7',
                            color: '#4ade80',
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
                            borderBottom: isLast ? 'none' : '1px solid rgba(148, 163, 184, 0.14)',
                            background: isCurrent
                              ? (isHovered ? '#e0f2fe' : 'rgba(14, 165, 233, 0.14)')
                              : (isHovered && !isLocked ? 'rgba(30, 41, 59, 0.72)' : 'rgba(15, 23, 42, 0.88)'),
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
                                background: isCurrent ? '#0284c7' : isCleared ? '#e0f2fe' : 'rgba(30, 41, 59, 0.82)',
                                color: isCurrent ? '#ffffff' : isCleared ? '#38bdf8' : isLocked ? '#94a3b8' : '#cbd5e1',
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
                                color: isLocked ? '#94a3b8' : '#f8fafc',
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
                                    background: isLocked ? 'rgba(30, 41, 59, 0.82)' : '#f0fdfa',
                                    color: isLocked ? '#94a3b8' : '#2dd4bf',
                                    border: isLocked ? '1px solid rgba(148, 163, 184, 0.2)' : '1px solid #99f6e4',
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
                                  color: '#38bdf8',
                                  border: '1px solid rgba(56, 189, 248, 0.35)',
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
                                  background: 'rgba(30, 41, 59, 0.82)',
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
                                  background: 'rgba(30, 41, 59, 0.72)',
                                  color: '#38bdf8',
                                  border: '1px solid rgba(56, 189, 248, 0.35)',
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
      )}
    </div>
  );
}
