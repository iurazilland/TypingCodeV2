'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Lock,
  Network,
  Play,
} from 'lucide-react';
import LearningRouteTree from '@/components/LearningRouteTree';
import {
  CURRICULUM_TRACKS,
  LEARNING_ROADMAPS,
  LanguageTrack,
  CourseModule,
  DIFFICULTY_COLORS,
  DIFFICULTY_ORDER,
  findCurriculumModuleById,
} from '@/lib/curriculum';
import LanguageIcon from '@/components/LanguageIcon';
import { useLanguage } from '@/lib/LanguageContext';
import { getTrackName, getTrackBadge, getCategoryName, getSkillName } from '@/lib/curriculumTranslations';
import { useAuth } from '@/lib/AuthContext';
import {
  getActiveCurriculumLocal,
  getClearedLevelsLocal,
  getCurrentLearningPositionLocal,
  normalizeTrackKey,
  PROGRESS_SYNCED_EVENT,
  saveActiveCurriculumSelection,
} from '@/lib/progressSync';

export default function LanguagesPage() {
  const { language } = useLanguage();
  const { user, profile } = useAuth();
  const isEn = language === 'en';

  // Default to Quest World Map (zoomed into Python Basics); optional switch to classic list view
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [selectedRoadmapId, setSelectedRoadmapId] = useState<string | null>('starter');
  const [selectedTrackId, setSelectedTrackId] = useState<string>('python');
  const [progressByModule, setProgressByModule] = useState<Record<string, number>>({});
  const [nextLevelByModule, setNextLevelByModule] = useState<Record<string, number>>({});
  const [currentStudyModuleId, setCurrentStudyModuleId] = useState<string>('py-basic');

  // Restore user's active curriculum selection (or default to 'starter' 🌱 코딩 첫걸음 for first-time users)
  useEffect(() => {
    if (profile) {
      if (profile.active_curriculum_type === 'language') {
        const validTrack = CURRICULUM_TRACKS.some((t) => t.id === profile.active_curriculum_id);
        setSelectedRoadmapId(null);
        setSelectedTrackId(validTrack ? profile.active_curriculum_id : 'python');
      } else {
        const validRm = LEARNING_ROADMAPS.some((r) => r.id === profile.active_curriculum_id);
        setSelectedRoadmapId(validRm ? profile.active_curriculum_id : 'starter');
      }
      return;
    }

    const localCurr = getActiveCurriculumLocal();
    if (localCurr.type === 'language') {
      const validTrack = CURRICULUM_TRACKS.some((t) => t.id === localCurr.id);
      setSelectedRoadmapId(null);
      setSelectedTrackId(validTrack ? localCurr.id : 'python');
    } else {
      const validRm = LEARNING_ROADMAPS.some((r) => r.id === localCurr.id);
      setSelectedRoadmapId(validRm ? localCurr.id : 'starter');
    }
  }, [profile]);

  // Sync progress & next level for unlocked modules
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const recomputeProgress = () => {
      try {
        const nextProgress: Record<string, number> = {};
        const nextLevels: Record<string, number> = {};
        for (const track of CURRICULUM_TRACKS) {
          for (const mod of track.modules) {
            if (mod.isLocked || !mod.practiceUrl.startsWith('/practice/')) continue;
            const rawLang = mod.practiceUrl.replace(/^\/practice\//, '').toLowerCase();
            const clearedList = getClearedLevelsLocal(rawLang).filter(
              (lvl) => lvl >= 1 && lvl <= mod.totalLevels
            );
            const clearedSet = new Set(clearedList);
            if (clearedList.length > 0) {
              nextProgress[mod.id] = clearedList.length;
            }
            let firstUncleared = 1;
            for (let l = 1; l <= mod.totalLevels; l++) {
              if (!clearedSet.has(l)) {
                firstUncleared = l;
                break;
              }
            }
            nextLevels[mod.id] = firstUncleared;
          }
        }
        setProgressByModule(nextProgress);
        setNextLevelByModule(nextLevels);
        const trackedId = profile?.current_track_id
          ? normalizeTrackKey(profile.current_track_id)
          : getCurrentLearningPositionLocal().trackId;
        setCurrentStudyModuleId(trackedId || 'py-basic');
      } catch {
        setProgressByModule({});
        setNextLevelByModule({});
      }
    };

    recomputeProgress();
    window.addEventListener(PROGRESS_SYNCED_EVENT, recomputeProgress);
    return () => window.removeEventListener(PROGRESS_SYNCED_EVENT, recomputeProgress);
  }, [user, profile]);

  // Soft ice-cyan body background
  useEffect(() => {
    document.body.style.backgroundColor = '';
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, []);

  const getShortTrackLabel = (track: LanguageTrack) => {
    if (track.id === 'linux') return isEn ? 'Linux' : '리눅스';
    if (track.id === 'csharp') return isEn ? 'C#' : 'C# (유니티)';
    if (track.id === 'swift') return isEn ? 'Swift' : '스위프트';
    if (track.id === 'javascript') return isEn ? 'JavaScript' : '자바스크립트';
    if (track.id === 'c') return isEn ? 'C' : 'C언어';
    if (track.id === 'cpp') return 'C++';
    if (track.id === 'python') return isEn ? 'Python' : '파이썬';
    if (track.id === 'java') return isEn ? 'Java' : '자바';
    if (track.id === 'sql') return isEn ? 'SQL' : 'SQL (DB)';
    if (track.id === 'go') return isEn ? 'Go' : 'Go언어';
    if (track.id === 'rust') return isEn ? 'Rust' : '러스트';
    if (track.id === 'web') return isEn ? 'HTML/CSS' : '웹 (HTML/CSS)';
    return isEn ? getTrackName(track, true) : track.name.split(' ')[0];
  };

  const getDifficultyLabel = (diff: CourseModule['difficulty']) => {
    if (diff === '입문') return isEn ? 'Beginner' : '입문';
    if (diff === '중급') return isEn ? 'Intermediate' : '중급';
    if (diff === '심화') return isEn ? 'Advanced' : '심화';
    return diff;
  };

  const activeRoadmap = useMemo(() => {
    if (!selectedRoadmapId) return null;
    return LEARNING_ROADMAPS.find((r) => r.id === selectedRoadmapId) || LEARNING_ROADMAPS[0];
  }, [selectedRoadmapId]);

  const activeLanguageTrack = useMemo(() => {
    if (selectedRoadmapId !== null) return null;
    return CURRICULUM_TRACKS.find((t) => t.id === selectedTrackId) || CURRICULUM_TRACKS[0];
  }, [selectedRoadmapId, selectedTrackId]);

  // Normalize current view into sequential stages
  const sequentialStages = useMemo(() => {
    let runningOrder = 0;

    if (activeRoadmap) {
      return activeRoadmap.stages.map((stage) => {
        const items = stage.moduleIds
          .map((id) => {
            const resolved = findCurriculumModuleById(id);
            if (!resolved) return null;
            runningOrder += 1;
            return {
              ...resolved,
              orderNumber: runningOrder,
            };
          })
          .filter((item): item is NonNullable<typeof item> => item !== null);

        return {
          id: stage.id,
          stepNumber: stage.stepNumber,
          title: isEn ? stage.title_en : stage.title_ko,
          subtitle: isEn ? stage.subtitle_en : stage.subtitle_ko,
          items,
        };
      });
    }

    if (activeLanguageTrack) {
      const sortedModules = [...activeLanguageTrack.modules].sort(
        (a, b) => (DIFFICULTY_ORDER[a.difficulty] || 99) - (DIFFICULTY_ORDER[b.difficulty] || 99)
      );
      return sortedModules.map((mod, idx) => {
        runningOrder += 1;
        return {
          id: mod.id,
          stepNumber: idx + 1,
          title: `${idx + 1}${isEn ? ' Stage' : '단계'} · ${getCategoryName(mod.category, isEn)}`,
          subtitle: isEn ? mod.description_en : mod.description_ko,
          items: [
            {
              track: activeLanguageTrack,
              module: mod,
              orderNumber: runningOrder,
            },
          ],
        };
      });
    }

    return [];
  }, [activeRoadmap, activeLanguageTrack, isEn]);

  const renderSequentialCourseCard = (
    module: CourseModule,
    track: LanguageTrack,
    orderNumber: number,
    isSingleInStage: boolean
  ) => {
    const locked = Boolean(module.isLocked);
    const completedLevels = locked ? 0 : progressByModule[module.id] || 0;
    const progressPercent = locked
      ? 0
      : Math.min(100, Math.round((completedLevels / Math.max(1, module.totalLevels)) * 100));
    const isCompleted = !locked && completedLevels >= module.totalLevels;
    const isStarted = !locked && progressPercent > 0;
    const nextLvl = nextLevelByModule[module.id] || 1;
    const diffColor = DIFFICULTY_COLORS[module.difficulty] || '#10b981';

    if (isSingleInStage) {
      const innerHorizontal = (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            flexWrap: 'wrap',
            width: '100%',
          }}
        >
          {/* Left: Language Icon + Badges + Title + Skills */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', flex: '1 1 320px', minWidth: 0 }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '15px',
                background: locked ? 'rgba(30, 41, 59, 0.82)' : 'rgba(30, 41, 59, 0.72)',
                border: '1.5px solid rgba(148, 163, 184, 0.26)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <LanguageIcon language={track.id} size={30} />
            </div>

            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '6px' }}>
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: '6px',
                    background: locked ? 'rgba(51, 65, 85, 0.65)' : `${diffColor}18`,
                    color: locked ? '#94a3b8' : diffColor,
                    border: locked ? '1px solid rgba(148, 163, 184, 0.26)' : `1px solid ${diffColor}45`,
                    fontSize: '0.72rem',
                    fontWeight: 800,
                  }}
                >
                  {getDifficultyLabel(module.difficulty)}
                </span>
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: '6px',
                    background: 'rgba(30, 41, 59, 0.82)',
                    color: '#94a3b8',
                    border: '1px solid rgba(148, 163, 184, 0.26)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                  }}
                >
                  {getShortTrackLabel(track)} · {getCategoryName(module.category, isEn)}
                </span>
                <span style={{ fontSize: '0.74rem', color: '#94a3b8', fontWeight: 700 }}>
                  {module.totalLevels}
                  {isEn ? ' Stages' : '단계'}
                </span>
              </div>

              <h3
                style={{
                  fontSize: '1.08rem',
                  fontWeight: 800,
                  color: locked ? '#cbd5e1' : '#f8fafc',
                  margin: '0 0 6px 0',
                  lineHeight: 1.3,
                  wordBreak: 'keep-all',
                }}
              >
                {isEn ? module.title_en : module.title_ko}
              </h3>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                {module.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '4px 10px',
                      borderRadius: '8px',
                      background: locked ? 'rgba(30, 41, 59, 0.82)' : 'rgba(30, 41, 59, 0.72)',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      fontSize: '0.75rem',
                      color: locked ? '#94a3b8' : '#cbd5e1',
                      fontWeight: 600,
                    }}
                  >
                    <CheckCircle2 size={12} color={locked ? '#94a3b8' : diffColor} />
                    <span>{getSkillName(skill, isEn)}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: CTA / Progress or Sequential Lock Status */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              justifyContent: 'center',
              minWidth: '200px',
              flexShrink: 0,
              marginLeft: 'auto',
            }}
          >
            {locked ? (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 14px',
                  borderRadius: '12px',
                  background: 'rgba(30, 41, 59, 0.82)',
                  border: '1.5px solid rgba(148, 163, 184, 0.26)',
                  color: '#94a3b8',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                }}
              >
                <Lock size={14} color="#64748b" />
                <span>{isEn ? 'Sequential Release' : '순차 오픈 예정'}</span>
              </div>
            ) : (
              <div style={{ width: '100%', minWidth: '210px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.74rem',
                    color: '#94a3b8',
                    fontWeight: 700,
                    marginBottom: '5px',
                  }}
                >
                  <span>{isEn ? 'Progress' : '달성률'}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800, color: '#f8fafc' }}>
                    {completedLevels} / {module.totalLevels} ({progressPercent}%)
                  </span>
                </div>
                <div
                  style={{
                    width: '100%',
                    height: '6px',
                    borderRadius: '999px',
                    background: 'rgba(51, 65, 85, 0.65)',
                    overflow: 'hidden',
                    marginBottom: '10px',
                  }}
                >
                  <div
                    style={{
                      width: `${progressPercent}%`,
                      height: '100%',
                      borderRadius: '999px',
                      background: 'linear-gradient(90deg, #10b981 0%, #0891b2 100%)',
                    }}
                  />
                </div>
                <div
                  style={{
                    padding: '10px 16px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #059669 0%, #0891b2 100%)',
                    color: '#ffffff',
                    fontSize: '0.86rem',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    boxShadow: '0 4px 12px rgba(5, 150, 105, 0.25)',
                  }}
                >
                  <Play size={14} fill="#ffffff" />
                  <span>
                    {isCompleted
                      ? isEn
                        ? 'Course Completed (Review)'
                        : '🏆 과정 완주 (복습하기)'
                      : isStarted
                      ? isEn
                        ? `Continue Lv.${nextLvl}`
                        : `Lv.${nextLvl} 이어서 학습하기`
                      : isEn
                      ? 'Start Learning'
                      : '학습 시작하기'}
                  </span>
                  <ArrowRight size={14} />
                </div>
              </div>
            )}
          </div>
        </div>
      );

      if (locked) {
        return (
          <div
            key={module.id}
            style={{
              padding: '20px 24px',
              background: 'rgba(30, 41, 59, 0.72)',
              borderRadius: '20px',
              border: '1.5px solid rgba(148, 163, 184, 0.26)',
              opacity: 0.88,
            }}
          >
            {innerHorizontal}
          </div>
        );
      }

      return (
        <Link
          key={module.id}
          href={module.practiceUrl}
          style={{
            textDecoration: 'none',
            color: 'inherit',
            padding: '20px 24px',
            background: 'rgba(15, 23, 42, 0.88)',
            borderRadius: '20px',
            border: `2px solid ${diffColor}`,
            boxShadow: `0 8px 22px -4px ${diffColor}24, 0 2px 6px rgba(15, 23, 42, 0.04)`,
            display: 'block',
            transition: 'transform 0.18s ease, box-shadow 0.18s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          {innerHorizontal}
        </Link>
      );
    }

    const cardInner = (
      <>
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              marginBottom: '10px',
              paddingBottom: '8px',
              borderBottom: '1px solid rgba(148, 163, 184, 0.2)',
            }}
          >
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: 800,
                fontFamily: 'var(--font-mono)',
                padding: '2px 7px',
                borderRadius: '6px',
                background: locked ? 'rgba(51, 65, 85, 0.65)' : '#d1fae5',
                color: locked ? '#94a3b8' : '#34d399',
              }}
            >
              {isEn ? `STEP ${String(orderNumber).padStart(2, '0')}` : `과정 ${String(orderNumber).padStart(2, '0')}`}
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#94a3b8',
              }}
            >
              <LanguageIcon language={track.id} size={16} />
              <span>{getShortTrackLabel(track)}</span>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span
                style={{
                  padding: '2px 7px',
                  borderRadius: '6px',
                  background: locked ? 'rgba(51, 65, 85, 0.65)' : `${diffColor}18`,
                  color: locked ? '#94a3b8' : diffColor,
                  fontSize: '0.7rem',
                  fontWeight: 800,
                }}
              >
                {getDifficultyLabel(module.difficulty)}
              </span>
              <span
                style={{
                  padding: '2px 7px',
                  borderRadius: '6px',
                  background: 'rgba(30, 41, 59, 0.82)',
                  color: '#94a3b8',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                }}
              >
                {getCategoryName(module.category, isEn)}
              </span>
            </div>
            <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>
              {module.totalLevels}
              {isEn ? ' Stages' : '단계'}
            </span>
          </div>

          <h3
            style={{
              fontSize: '0.96rem',
              fontWeight: 800,
              color: locked ? '#cbd5e1' : '#f8fafc',
              marginBottom: '10px',
              lineHeight: 1.35,
              wordBreak: 'keep-all',
            }}
          >
            {isEn ? module.title_en : module.title_ko}
          </h3>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
              marginBottom: '12px',
              padding: '10px 12px',
              borderRadius: '12px',
              background: locked ? 'rgba(30, 41, 59, 0.82)' : 'rgba(30, 41, 59, 0.72)',
              border: '1px solid rgba(148, 163, 184, 0.2)',
            }}
          >
            {module.skills.map((skill, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.75rem',
                  color: locked ? '#94a3b8' : '#cbd5e1',
                  fontWeight: 500,
                }}
              >
                <CheckCircle2 size={12} color={locked ? '#94a3b8' : diffColor} style={{ flexShrink: 0 }} />
                <span>{getSkillName(skill, isEn)}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ paddingTop: '10px', borderTop: '1px solid rgba(148, 163, 184, 0.2)' }}>
          {locked ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: '#94a3b8',
                fontSize: '0.74rem',
                fontWeight: 700,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Lock size={13} />
                <span>{isEn ? 'Coming Soon' : '준비 중'}</span>
              </span>
              <span style={{ fontSize: '0.68rem', color: '#94a3b8' }}>
                {isEn ? 'Sequential Release' : '순차 오픈 예정'}
              </span>
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '0.78rem',
                fontWeight: 800,
                color: diffColor,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span>
                  {isCompleted
                    ? isEn
                      ? 'Completed (100%)'
                      : '🏆 과정 완주 (100%)'
                    : isStarted
                    ? isEn
                      ? `Continue Lv.${nextLvl} (${progressPercent}%)`
                      : `Lv.${nextLvl} 이어하기 (${progressPercent}%)`
                    : isEn
                    ? 'Start Learning'
                    : '학습 시작'}
                </span>
                <ArrowRight size={13} />
              </span>
              <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                {completedLevels}/{module.totalLevels}
              </span>
            </div>
          )}
        </div>
      </>
    );

    if (locked) {
      return (
        <div
          key={module.id}
          style={{
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: 'rgba(30, 41, 59, 0.72)',
            borderRadius: '18px',
            border: '1.5px solid rgba(148, 163, 184, 0.26)',
            opacity: 0.85,
          }}
        >
          {cardInner}
        </div>
      );
    }

    return (
      <Link
        key={module.id}
        href={module.practiceUrl}
        style={{
          textDecoration: 'none',
          color: 'inherit',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'rgba(15, 23, 42, 0.88)',
          borderRadius: '18px',
          border: `2px solid ${diffColor}`,
          boxShadow: `0 6px 18px -2px ${diffColor}22`,
        }}
      >
        {cardInner}
      </Link>
    );
  };

  const activeAccentColor = activeRoadmap
    ? activeRoadmap.color
    : activeLanguageTrack?.color || '#10b981';

  if (viewMode === 'map') {
    return (
      <LearningRouteTree
        isEn={isEn}
        selectedRoadmapId={selectedRoadmapId}
        currentModuleId={currentStudyModuleId}
        progressByModule={progressByModule}
        nextLevelByModule={nextLevelByModule}
        onSelectRoadmap={(rmId) => {
          setSelectedRoadmapId(rmId);
          void saveActiveCurriculumSelection('roadmap', rmId);
        }}
        onSwitchToList={() => setViewMode('list')}
      />
    );
  }

  return (
    <div
      style={{
        maxWidth: '1160px',
        margin: '0 auto',
        padding: '28px 20px 96px',
      }}
    >
      {/* =====================================================================
          LIST VIEW HEADER + RETURN TO QUEST WORLD MAP
          ===================================================================== */}
      <div
        style={{
          background: 'rgba(15, 23, 42, 0.88)',
          borderRadius: '24px',
          border: '1.5px solid rgba(148, 163, 184, 0.26)',
          marginBottom: '28px',
          boxShadow: '0 6px 20px -4px rgba(15, 23, 42, 0.05)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '20px 26px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            background: 'rgba(15, 23, 42, 0.88)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              flexWrap: 'wrap',
              minWidth: 0,
              flex: 1,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                padding: '9px 14px 9px 10px',
                borderRadius: '16px',
                background: `${activeAccentColor}0f`,
                border: `1.8px solid ${activeAccentColor}65`,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  background: 'rgba(15, 23, 42, 0.88)',
                  border: `1.5px solid ${activeAccentColor}45`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.22rem',
                  flexShrink: 0,
                }}
              >
                {activeRoadmap ? (
                  activeRoadmap.icon
                ) : (
                  <LanguageIcon language={activeLanguageTrack?.id || 'python'} size={22} />
                )}
              </div>

              <div style={{ textAlign: 'left' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '0.67rem',
                    fontWeight: 800,
                    color: '#34d399',
                    marginBottom: '1px',
                  }}
                >
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '999px',
                      background: '#10b981',
                    }}
                  />
                  <span>{isEn ? 'ACTIVE PATH' : '선택된 커리큘럼'}</span>
                </div>
                <div
                  style={{
                    fontSize: 'clamp(1.06rem, 1.9vw, 1.26rem)',
                    fontWeight: 900,
                    color: '#f8fafc',
                    letterSpacing: '-0.02em',
                    whiteSpace: 'nowrap',
                    lineHeight: 1.15,
                  }}
                >
                  {activeRoadmap
                    ? isEn
                      ? activeRoadmap.title_en
                      : activeRoadmap.title_ko
                    : activeLanguageTrack
                    ? getTrackName(activeLanguageTrack, isEn)
                    : ''}
                </div>
              </div>
            </div>

            <div style={{ minWidth: '220px', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                <span
                  style={{
                    padding: '2px 9px',
                    borderRadius: '999px',
                    background: `${activeAccentColor}16`,
                    color: activeAccentColor,
                    fontSize: '0.73rem',
                    fontWeight: 800,
                  }}
                >
                  {activeRoadmap
                    ? isEn
                      ? activeRoadmap.target_en
                      : activeRoadmap.target_ko
                    : activeLanguageTrack
                    ? getTrackBadge(activeLanguageTrack, isEn)
                    : ''}
                </span>
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.86rem',
                  color: '#94a3b8',
                  fontWeight: 500,
                }}
              >
                {activeRoadmap
                  ? isEn
                    ? activeRoadmap.summary_en
                    : activeRoadmap.summary_ko
                  : isEn
                  ? activeLanguageTrack?.tagline_en
                  : activeLanguageTrack?.tagline_ko}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setViewMode('map')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '11px 18px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)',
                border: 'none',
                color: '#ffffff',
                fontSize: '0.84rem',
                fontWeight: 800,
                cursor: 'pointer',
                boxShadow: '0 4px 14px -2px rgba(14, 165, 233, 0.35)',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <Compass size={16} />
              <span>{isEn ? 'Back to Quest Map' : '퀘스트 월드맵으로'}</span>
            </button>
          </div>
        </div>

        {/* Horizontal Sequential Step Summary Bar (STEP 01 -> STEP 02 -> STEP 03 -> STEP 04) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 26px 14px',
            borderTop: '1px solid rgba(148, 163, 184, 0.2)',
            background: 'rgba(15, 23, 42, 0.88)',
            overflowX: 'auto',
            scrollbarWidth: 'none',
          }}
        >
          {sequentialStages.map((stage, idx) => {
            const firstMod = stage.items[0]?.module;
            const isOpen = firstMod && !firstMod.isLocked;
            return (
              <React.Fragment key={stage.id}>
                <a
                  href={`#stage-${stage.stepNumber}`}
                  style={{
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '6px 11px',
                    borderRadius: '10px',
                    background: isOpen ? 'rgba(16, 185, 129, 0.14)' : 'rgba(30, 41, 59, 0.72)',
                    border: isOpen ? '1.5px solid rgba(52, 211, 153, 0.42)' : '1px solid rgba(148, 163, 184, 0.2)',
                    color: isOpen ? '#34d399' : '#94a3b8',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '6px',
                      background: isOpen ? '#059669' : '#cbd5e1',
                      color: '#ffffff',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    0{stage.stepNumber}
                  </span>
                  <span>
                    {stage.items.length === 1 && firstMod
                      ? getCategoryName(firstMod.category, isEn)
                      : stage.title.replace(/^\d+단계\s*·\s*/, '')}
                  </span>
                </a>
                {idx < sequentialStages.length - 1 && (
                  <ArrowRight size={14} color="#94a3b8" style={{ flexShrink: 0 }} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          MAIN SEQUENTIAL TIMELINE VIEW (STEP 01 ↓ STEP 02 ↓ STEP 03 ↓ STEP 04)
          ===================================================================== */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {sequentialStages.map((stage, idx) => {
          const isLast = idx === sequentialStages.length - 1;
          const hasOpenCourse = stage.items.some((i) => !i.module.isLocked);
          const isSingle = stage.items.length === 1;

          return (
            <div
              key={stage.id}
              id={`stage-${stage.stepNumber}`}
              style={{
                display: 'flex',
                alignItems: 'stretch',
                gap: '20px',
              }}
            >
              {/* Left Vertical Stepper Spine */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  width: '44px',
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '14px',
                    background: hasOpenCourse ? '#059669' : 'rgba(15, 23, 42, 0.88)',
                    border: hasOpenCourse ? '2px solid #059669' : '2px solid rgba(148, 163, 184, 0.26)',
                    color: hasOpenCourse ? '#ffffff' : '#94a3b8',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 900,
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: hasOpenCourse
                      ? '0 4px 12px rgba(5, 150, 105, 0.28)'
                      : '0 2px 6px rgba(15, 23, 42, 0.04)',
                    flexShrink: 0,
                  }}
                >
                  0{stage.stepNumber}
                </div>

                {!isLast && (
                  <div
                    style={{
                      width: '2.5px',
                      flex: 1,
                      minHeight: '28px',
                      background: hasOpenCourse
                        ? 'linear-gradient(180deg, #10b981 0%, #cbd5e1 100%)'
                        : '#cbd5e1',
                      margin: '6px 0',
                      borderRadius: '999px',
                    }}
                  />
                )}
              </div>

              {/* Right Stage Content + Course Cards */}
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  paddingBottom: isLast ? '0px' : '28px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '10px',
                    flexWrap: 'wrap',
                    marginBottom: '12px',
                  }}
                >
                  <h2
                    style={{
                      fontSize: '1.12rem',
                      fontWeight: 800,
                      color: '#f8fafc',
                      margin: 0,
                    }}
                  >
                    {stage.title}
                  </h2>
                  <span style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: 500 }}>
                    {stage.subtitle}
                  </span>
                </div>

                {isSingle ? (
                  renderSequentialCourseCard(
                    stage.items[0].module,
                    stage.items[0].track,
                    stage.items[0].orderNumber,
                    true
                  )
                ) : (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                      gap: '14px',
                    }}
                  >
                    {stage.items.map(({ module, track, orderNumber }) =>
                      renderSequentialCourseCard(module, track, orderNumber, false)
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Subtle Discovery Banner to Open the Full Route Map */}
      <div
        style={{
          marginTop: '34px',
          padding: '18px 24px',
          borderRadius: '20px',
          background: 'rgba(15, 23, 42, 0.88)',
          border: '1.5px solid rgba(56, 189, 248, 0.35)',
          boxShadow: '0 6px 18px -6px rgba(14, 165, 233, 0.14)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'rgba(14, 165, 233, 0.14)',
              border: '1.5px solid rgba(56, 189, 248, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Network size={20} color="#0284c7" />
          </div>
          <div>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#f8fafc' }}>
              {isEn
                ? 'Curious where these skills branch next?'
                : '다음엔 어떤 진로로 뻗어나갈 수 있을까요?'}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 500, marginTop: '2px' }}>
              {isEn
                ? 'Explore all interconnected courses and goal routes in one interactive map.'
                : 'AI·웹·백엔드·코테·게임까지 서로 연결된 전체 학습 루트를 한눈에 확인해보세요.'}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setViewMode('map')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            padding: '10px 18px',
            borderRadius: '12px',
            background: '#0ea5e9',
            border: 'none',
            color: '#ffffff',
            fontSize: '0.84rem',
            fontWeight: 800,
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(14, 165, 233, 0.28)',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          <Network size={15} />
          <span>{isEn ? 'Back to Quest Map' : '퀘스트 월드맵으로 돌아가기'}</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
