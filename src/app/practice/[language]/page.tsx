'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Lock,
} from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { findCurriculumModuleBySlug } from '@/lib/curriculum';
import LanguageIcon from '@/components/LanguageIcon';
import { getCourseSections, LevelSection } from '@/lib/curriculumSections';
import { getClearedLevelsLocal, PROGRESS_SYNCED_EVENT } from '@/lib/progressSync';
import { prefetchCurriculumRound } from '@/lib/contentDb';
import { useIsLocalServer } from '@/lib/localServer';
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

  // Match dark starry night sky
  useEffect(() => {
    document.body.style.backgroundColor = '#0b1222';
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
      activeLevelRowRef.current?.scrollIntoView({ behavior: 'auto', block: 'center' });
    });
    return () => cancelAnimationFrame(rafId);
  }, [isProgressLoaded, currentActiveLevel, rawLang]);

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

  const shortCourseTitle = (isEn ? matchedModule.title_en : matchedModule.title_ko)
    .replace(/\s*\([^)]*\)\s*$/, '')
    .trim();

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 68px)',
        backgroundColor: '#0b1222',
        backgroundImage:
          'radial-gradient(ellipse 60% 42% at 14% 14%, rgba(56, 189, 248, 0.16), transparent 62%), radial-gradient(ellipse 55% 42% at 86% 26%, rgba(139, 92, 246, 0.16), transparent 62%), radial-gradient(ellipse 50% 42% at 20% 84%, rgba(16, 185, 129, 0.12), transparent 62%), linear-gradient(180deg, #090f1d 0%, #0f172a 52%, #111827 100%)',
        backgroundSize: '100% 100%, 100% 100%, 100% 100%, 100% 100%',
        backgroundAttachment: 'fixed, fixed, fixed, fixed',
      }}
    >
      {/* Fixed Floating World Map + Course Title Pill */}
      <div
        style={{
          position: 'fixed',
          top: '86px',
          left: '20px',
          zIndex: 35,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding: '6px 14px 6px 6px',
          borderRadius: '999px',
          background: 'rgba(15, 23, 42, 0.94)',
          border: '1px solid rgba(51, 65, 85, 0.9)',
          boxShadow: '0 10px 26px rgba(0, 0, 0, 0.45)',
          maxWidth: 'calc(100vw - 40px)',
        }}
      >
        <Link
          href="/languages"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '6px 11px',
            borderRadius: '999px',
            background: 'rgba(30, 41, 59, 0.95)',
            border: '1px solid rgba(71, 85, 105, 0.8)',
            color: '#e2e8f0',
            fontSize: '0.78rem',
            fontWeight: 800,
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          <ArrowLeft size={14} />
          <span>{isEn ? 'World Map' : '월드맵'}</span>
        </Link>

        <div
          style={{
            width: '1px',
            height: '16px',
            background: 'rgba(71, 85, 105, 0.6)',
            flexShrink: 0,
          }}
        />

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', minWidth: 0 }}>
          <LanguageIcon language={matchedTrack.id} size={18} />
          <h1
            style={{
              margin: 0,
              fontSize: '0.86rem',
              fontWeight: 800,
              color: '#f8fafc',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {shortCourseTitle}
          </h1>
        </div>
      </div>

      <div style={{ paddingTop: '36px' }}>
        <QuestStagePath
          rawLang={rawLang}
          moduleId={matchedModule.id}
          isEn={isEn}
          isLocalServer={isLocalServer}
          sections={sections}
          clearedLevels={userProgress.clearedLevels}
          currentActiveLevel={currentActiveLevel}
          sfxEnabled={true}
          activeNodeRef={activeLevelRowRef}
        />
      </div>
    </div>
  );
}
