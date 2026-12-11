'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, BookOpen, Crown, Flame, RefreshCw, Trophy, Zap } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { useAuth } from '@/lib/AuthContext';
import { createClient } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import type { UserProfile } from '@/lib/supabase/types';
import {
  normalizeProfileRow,
  PROGRESS_SYNCED_EVENT,
} from '@/lib/progressSync';
import { findCurriculumModuleBySlug } from '@/lib/curriculum';
import { getRepresentativeBadge } from '@/lib/badges';
import { isAdminUser } from '@/lib/admin';
import UserAvatar from '@/components/UserAvatar';
import type { SpeedCodingLanguage } from '@/data/speedCodingSnippets';

type SpeedLangFilter = 'all' | SpeedCodingLanguage;

const SPEED_FILTER_TABS: ReadonlyArray<{
  id: SpeedLangFilter;
  labelKo: string;
  labelEn: string;
}> = [
    { id: 'all', labelKo: '전체', labelEn: 'All' },
    { id: 'python', labelKo: 'Python', labelEn: 'Python' },
    { id: 'javascript', labelKo: 'JavaScript', labelEn: 'JS' },
    { id: 'c', labelKo: 'C언어', labelEn: 'C' },
    { id: 'java', labelKo: 'Java', labelEn: 'Java' },
    { id: 'sql', labelKo: 'SQL', labelEn: 'SQL' },
  ];

// Equal-size Top-3 cosmic glass cards floating cleanly above ONE unified stepped Gold / Silver / Bronze podium
const MEDAL_STYLES = [
  {
    rank: 1,
    podiumClass: 'ranking-podium-1',
    tierLabelKo: 'GOLD',
    tierLabelEn: 'GOLD',
    bg: 'rgba(250, 204, 21, 0.18)',
    border: '#facc15',
    cardBorder: '4px solid rgba(250, 204, 21, 0.85)',
    text: '#fde047',
    scoreColor: '#fde047',
    plinthHeight: '92px',
    plinthRadius: '14px 14px 0 0',
    plinthBg: 'linear-gradient(180deg, rgba(30, 41, 59, 0.96) 0%, rgba(15, 23, 42, 0.98) 100%)',
    plinthTopLine: '#facc15',
    plinthBorder: 'rgba(250, 204, 21, 0.35)',
    plinthText: '#fde047',
    plinthZ: 3,
    plinthShadow: '0 -6px 24px rgba(250, 204, 21, 0.16), 0 12px 28px -6px rgba(2, 6, 23, 0.75)',
    shadow: '0 14px 32px -8px rgba(250, 204, 21, 0.28), 0 6px 16px rgba(2, 6, 23, 0.6)',
    monitorBg: 'linear-gradient(160deg, #f5d061 0%, #d49b1a 48%, #8f5b08 100%)',
    monitorBorder: '1.5px solid rgba(254, 240, 138, 0.85)',
    standNeckBg: 'linear-gradient(180deg, #713f12 0%, #ca8a04 55%, #854d0e 100%)',
    standBaseBg: 'linear-gradient(180deg, #f5d061 0%, #b47b09 65%, #713f12 100%)',
    chinLogoBg: 'rgba(66, 32, 6, 0.45)',
  },
  {
    rank: 2,
    podiumClass: 'ranking-podium-2',
    tierLabelKo: 'SILVER',
    tierLabelEn: 'SILVER',
    bg: 'rgba(203, 213, 225, 0.16)',
    border: '#cbd5e1',
    cardBorder: '4px solid rgba(203, 213, 225, 0.78)',
    text: '#e2e8f0',
    scoreColor: '#e2e8f0',
    plinthHeight: '60px',
    plinthRadius: '14px 0 0 12px',
    plinthBg: 'linear-gradient(180deg, rgba(26, 36, 54, 0.95) 0%, rgba(12, 19, 34, 0.98) 100%)',
    plinthTopLine: '#cbd5e1',
    plinthBorder: 'rgba(203, 213, 225, 0.28)',
    plinthText: '#e2e8f0',
    plinthZ: 2,
    plinthShadow: '0 12px 24px -8px rgba(2, 6, 23, 0.7)',
    shadow: '0 12px 26px -8px rgba(148, 163, 184, 0.22), 0 6px 14px rgba(2, 6, 23, 0.6)',
    monitorBg: 'linear-gradient(160deg, #cbd5e1 0%, #94a3b8 48%, #475569 100%)',
    monitorBorder: '1.5px solid rgba(226, 232, 240, 0.8)',
    standNeckBg: 'linear-gradient(180deg, #334155 0%, #94a3b8 55%, #475569 100%)',
    standBaseBg: 'linear-gradient(180deg, #cbd5e1 0%, #64748b 65%, #334155 100%)',
    chinLogoBg: 'rgba(15, 23, 42, 0.42)',
  },
  {
    rank: 3,
    podiumClass: 'ranking-podium-3',
    tierLabelKo: 'BRONZE',
    tierLabelEn: 'BRONZE',
    bg: 'rgba(251, 146, 60, 0.18)',
    border: '#fb923c',
    cardBorder: '4px solid rgba(251, 146, 60, 0.82)',
    text: '#fdba74',
    scoreColor: '#fdba74',
    plinthHeight: '38px',
    plinthRadius: '0 14px 12px 0',
    plinthBg: 'linear-gradient(180deg, rgba(26, 36, 54, 0.95) 0%, rgba(12, 19, 34, 0.98) 100%)',
    plinthTopLine: '#fb923c',
    plinthBorder: 'rgba(251, 146, 60, 0.3)',
    plinthText: '#fdba74',
    plinthZ: 2,
    plinthShadow: '0 12px 24px -8px rgba(2, 6, 23, 0.7)',
    shadow: '0 10px 24px -8px rgba(217, 119, 6, 0.24), 0 6px 14px rgba(2, 6, 23, 0.6)',
    monitorBg: 'linear-gradient(160deg, #e59866 0%, #c25e1e 48%, #7c2d12 100%)',
    monitorBorder: '1.5px solid rgba(253, 186, 116, 0.78)',
    standNeckBg: 'linear-gradient(180deg, #5a1f0b 0%, #c25e1e 55%, #7c2d12 100%)',
    standBaseBg: 'linear-gradient(180deg, #e59866 0%, #9a3412 65%, #5a1f0b 100%)',
    chinLogoBg: 'rgba(67, 20, 7, 0.45)',
  },
] as const;

function formatSpeedLangLabel(raw: string): string {
  const lower = raw.trim().toLowerCase();
  if (lower === 'python') return 'Python';
  if (lower === 'javascript' || lower === 'js' || lower.includes('web')) return 'JavaScript';
  if (lower === 'c' || lower === 'c언어') return 'C언어';
  if (lower === 'java') return 'Java';
  if (lower === 'sql') return 'SQL';
  return raw || 'Python';
}

function getLangPillStyle(lang: string): { bg: string; border: string; color: string } {
  const lower = lang.toLowerCase();
  if (lower.includes('python')) {
    return { bg: 'rgba(59, 130, 246, 0.16)', border: 'rgba(96, 165, 250, 0.42)', color: '#93c5fd' };
  }
  if (lower.includes('web') || lower.includes('js') || lower.includes('javascript')) {
    return { bg: 'rgba(234, 179, 8, 0.16)', border: 'rgba(250, 204, 21, 0.42)', color: '#fde047' };
  }
  if (lower.includes('c')) {
    return { bg: 'rgba(6, 182, 212, 0.16)', border: 'rgba(34, 211, 238, 0.42)', color: '#67e8f9' };
  }
  if (lower.includes('java')) {
    return { bg: 'rgba(249, 115, 22, 0.16)', border: 'rgba(251, 146, 60, 0.42)', color: '#fdba74' };
  }
  if (lower.includes('sql')) {
    return { bg: 'rgba(16, 185, 129, 0.16)', border: 'rgba(52, 211, 153, 0.42)', color: '#6ee7b7' };
  }
  return { bg: 'rgba(148, 163, 184, 0.16)', border: 'rgba(148, 163, 184, 0.35)', color: '#cbd5e1' };
}

const SHORT_LANG_NAMES: Record<string, string> = {
  python: 'Python',
  c: 'C',
  web: 'Web',
  javascript: 'JavaScript',
  java: 'Java',
  sql: 'SQL',
  go: 'Go',
  rust: 'Rust',
  cpp: 'C++',
  csharp: 'C#',
  swift: 'Swift',
  linux: 'Linux',
};

function getLearnerTrackProgress(
  entry: UserProfile,
  isKo: boolean
): {
  langKey: string;
  langName: string;
  courseTitle: string;
  clearedForTrack: number;
  totalLevels: number;
  pct: number;
} {
  const trackKey = entry.current_track_id || 'py-basic';
  const { track, module } = findCurriculumModuleBySlug(trackKey);
  const clearedList =
    entry.cleared_levels?.[module.id] ??
    entry.cleared_levels?.[trackKey] ??
    entry.cleared_levels?.[track.id];
  const clearedForTrack = Array.isArray(clearedList)
    ? clearedList.length
    : entry.cleared_levels_count || 0;
  const totalLevels = Math.max(1, module.totalLevels || 1);
  const pct = Math.min(100, Math.round((clearedForTrack / totalLevels) * 100));
  const rawCourseTitle = isKo ? module.title_ko : module.title_en;

  return {
    langKey: track.id,
    langName: SHORT_LANG_NAMES[track.id] || track.name.replace(/\s*\([^)]*\)\s*/g, '').trim(),
    courseTitle: rawCourseTitle.replace(/\s*\([^)]*\)\s*/g, '').trim(),
    clearedForTrack,
    totalLevels,
    pct,
  };
}

interface SpeedLeaderEntry extends UserProfile {
  display_cpm: number;
  display_accuracy: number;
  display_language: string;
}

function RankingPageContent() {
  const searchParams = useSearchParams();
  const { language } = useLanguage();
  const { user, profile } = useAuth();
  const isKo = language === 'ko';

  const initialTab = searchParams.get('tab') === 'speed' ? 'speed' : 'learning';
  const [activeTab, setActiveTab] = useState<'learning' | 'speed'>(initialTab);
  const [speedLangFilter, setSpeedLangFilter] = useState<SpeedLangFilter>('all');

  const [learningLeaders, setLearningLeaders] = useState<UserProfile[]>([]);
  const [speedLeaders, setSpeedLeaders] = useState<SpeedLeaderEntry[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [dbError, setDbError] = useState<string | null>(null);

  const fetchLeaderboards = useCallback(
    async (langFilter: SpeedLangFilter, silent = false) => {
      if (!isSupabaseConfigured()) {
        setIsLoading(false);
        return;
      }

      if (silent) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setDbError(null);

      try {
        const supabase = createClient();

        const learningPromise = supabase
          .from('profiles')
          .select('*')
          .gt('activity_score', 0)
          .order('activity_score', { ascending: false })
          .order('cleared_levels_count', { ascending: false })
          .order('longest_streak', { ascending: false })
          .order('solved_problems_count', { ascending: false })
          .limit(100);

        const overallSpeedPromise = supabase
          .from('profiles')
          .select('*')
          .gt('best_typing_cpm', 0)
          .order('best_typing_cpm', { ascending: false })
          .order('best_typing_accuracy', { ascending: false })
          .limit(100);

        if (langFilter === 'all') {
          const [learningRes, speedRes] = await Promise.all([
            learningPromise,
            overallSpeedPromise,
          ]);
          if (learningRes.error) throw learningRes.error;
          if (speedRes.error) throw speedRes.error;

          setLearningLeaders(
            ((learningRes.data as Array<Record<string, unknown>>) || [])
              .map((r) => normalizeProfileRow(r))
              .filter((p) => !isAdminUser(p) && p.activity_score > 0)
              .sort(
                (a, b) =>
                  b.activity_score - a.activity_score ||
                  b.cleared_levels_count - a.cleared_levels_count ||
                  b.current_streak - a.current_streak ||
                  b.solved_problems_count - a.solved_problems_count
              )
          );

          setSpeedLeaders(
            ((speedRes.data as Array<Record<string, unknown>>) || [])
              .map((r) => {
                const p = normalizeProfileRow(r);
                return {
                  ...p,
                  display_cpm: p.best_typing_cpm,
                  display_accuracy: p.best_typing_accuracy,
                  display_language: formatSpeedLangLabel(
                    p.best_typing_language || p.primary_language
                  ),
                };
              })
              .filter((p) => !isAdminUser(p))
          );
        } else {
          const [learningRes, langSpeedRes] = await Promise.all([
            learningPromise,
            supabase
              .from('speed_language_leaderboard')
              .select('*')
              .eq('language', langFilter)
              .order('best_cpm', { ascending: false })
              .order('best_accuracy', { ascending: false })
              .limit(100),
          ]);

          if (learningRes.error) throw learningRes.error;

          setLearningLeaders(
            ((learningRes.data as Array<Record<string, unknown>>) || [])
              .map((r) => normalizeProfileRow(r))
              .filter((p) => !isAdminUser(p) && p.activity_score > 0)
              .sort(
                (a, b) =>
                  b.activity_score - a.activity_score ||
                  b.cleared_levels_count - a.cleared_levels_count ||
                  b.current_streak - a.current_streak ||
                  b.solved_problems_count - a.solved_problems_count
              )
          );

          if (!langSpeedRes.error && langSpeedRes.data) {
            setSpeedLeaders(
              (langSpeedRes.data as Array<Record<string, unknown>>)
                .map((r) => {
                  const p = normalizeProfileRow(r);
                  return {
                    ...p,
                    display_cpm: Number(r.best_cpm ?? p.best_typing_cpm ?? 0) || 0,
                    display_accuracy:
                      Number(r.best_accuracy ?? p.best_typing_accuracy ?? 0) || 0,
                    display_language: formatSpeedLangLabel(
                      typeof r.language === 'string' ? r.language : langFilter
                    ),
                  };
                })
                .filter((p) => !isAdminUser(p))
            );
          } else {
            const fallbackRes = await overallSpeedPromise;
            if (fallbackRes.error) throw fallbackRes.error;
            const targetLabel = formatSpeedLangLabel(langFilter).toLowerCase();
            const filtered = (
              (fallbackRes.data as Array<Record<string, unknown>>) || []
            )
              .map((r) => {
                const p = normalizeProfileRow(r);
                const langLabel = formatSpeedLangLabel(
                  p.best_typing_language || p.primary_language
                );
                return {
                  ...p,
                  display_cpm: p.best_typing_cpm,
                  display_accuracy: p.best_typing_accuracy,
                  display_language: langLabel,
                };
              })
              .filter(
                (entry) =>
                  !isAdminUser(entry) &&
                  entry.display_language.toLowerCase() === targetLabel
              );
            setSpeedLeaders(filtered);
          }
        }
      } catch (err: unknown) {
        const msg =
          err instanceof Error
            ? err.message
            : '리더보드 데이터를 불러오지 못했습니다.';
        setDbError(msg);
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    []
  );

  useEffect(() => {
    void fetchLeaderboards(speedLangFilter, false);
  }, [fetchLeaderboards, speedLangFilter]);

  useEffect(() => {
    if (typeof window === 'undefined' || !isSupabaseConfigured()) return;

    const handleProgressSync = () => {
      void fetchLeaderboards(speedLangFilter, true);
    };
    window.addEventListener(PROGRESS_SYNCED_EVENT, handleProgressSync);

    const supabase = createClient();
    const channel = supabase
      .channel('public-profiles-leaderboard')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'profiles' },
        () => {
          void fetchLeaderboards(speedLangFilter, true);
        }
      )
      .subscribe();

    return () => {
      window.removeEventListener(PROGRESS_SYNCED_EVENT, handleProgressSync);
      void supabase.removeChannel(channel);
    };
  }, [fetchLeaderboards, speedLangFilter]);

  const displayList: Array<UserProfile | SpeedLeaderEntry> =
    activeTab === 'learning' ? learningLeaders : speedLeaders;

  const myRankIndex = user
    ? displayList.findIndex((entry) => entry.id === user.id)
    : -1;

  const topThree = [displayList[0] || null, displayList[1] || null, displayList[2] || null];
  const restLeaders = displayList.slice(3);

  const topScore =
    activeTab === 'learning'
      ? Math.max(1, learningLeaders[0]?.activity_score || 1)
      : Math.max(1, speedLeaders[0]?.display_cpm || 1);

  const mySpeedEntry =
    activeTab === 'speed' && myRankIndex >= 0
      ? (displayList[myRankIndex] as SpeedLeaderEntry)
      : null;

  // Next rank goal calculation (100% real data from displayList)
  const nextRankInfo = (() => {
    if (!user || !profile || displayList.length === 0) {
      const benchmark = displayList[Math.min(2, displayList.length - 1)];
      if (!benchmark) return null;
      const targetVal =
        activeTab === 'learning'
          ? benchmark.activity_score
          : (benchmark as SpeedLeaderEntry).display_cpm;
      const targetRank = Math.min(3, displayList.length);
      return {
        mode: 'guest' as const,
        pct: 0,
        text: isKo
          ? `상위 ${targetRank}위 기준 ${targetVal.toLocaleString()} ${activeTab === 'learning' ? 'PT' : 'CPM'}`
          : `Top #${targetRank} benchmark: ${targetVal.toLocaleString()} ${activeTab === 'learning' ? 'PT' : 'CPM'}`,
      };
    }

    if (myRankIndex === 0) {
      return {
        mode: 'leader' as const,
        pct: 100,
        text: isKo ? '현재 1위를 지키고 있습니다.' : 'You currently hold the #1 spot.',
      };
    }

    if (myRankIndex > 0) {
      const targetEntry = displayList[myRankIndex - 1];
      const myEntry = displayList[myRankIndex];
      const targetVal =
        activeTab === 'learning'
          ? targetEntry.activity_score
          : (targetEntry as SpeedLeaderEntry).display_cpm;
      const myVal =
        activeTab === 'learning'
          ? myEntry.activity_score
          : (myEntry as SpeedLeaderEntry).display_cpm;
      const diff = Math.max(1, targetVal - myVal);
      const pct = Math.max(8, Math.min(96, Math.round((myVal / Math.max(1, targetVal)) * 100)));
      const unit = activeTab === 'learning' ? 'PT' : 'CPM';
      return {
        mode: 'chase' as const,
        pct,
        text: isKo
          ? `${myRankIndex}위까지 ${diff.toLocaleString()} ${unit} 남음`
          : `${diff.toLocaleString()} ${unit} to reach #${myRankIndex}`,
      };
    }

    // Logged in, currently unranked
    const lastEntry = displayList[displayList.length - 1];
    const targetVal =
      activeTab === 'learning'
        ? lastEntry.activity_score
        : (lastEntry as SpeedLeaderEntry).display_cpm;
    const myVal =
      activeTab === 'learning'
        ? profile.activity_score
        : speedLangFilter === 'all'
          ? profile.best_typing_cpm
          : 0;
    const diff = Math.max(1, targetVal - myVal);
    const pct = Math.max(4, Math.min(92, Math.round((myVal / Math.max(1, targetVal)) * 100)));
    const unit = activeTab === 'learning' ? 'PT' : 'CPM';
    return {
      mode: 'enter' as const,
      pct,
      text: isKo
        ? `순위 진입까지 ${diff.toLocaleString()} ${unit}`
        : `${diff.toLocaleString()} ${unit} to enter Top ${displayList.length}`,
    };
  })();

  return (
    <div style={{ background: 'transparent', minHeight: 'calc(100vh - 70px)', color: '#f8fafc' }}>
      <div
        style={{
          maxWidth: '1340px',
          margin: '0 auto',
          padding: '32px 24px 88px',
        }}
      >
        {/* Top Control Row: Title + Pill Mode Switcher + Language Filter / Refresh */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <h1
              style={{
                fontSize: '1.7rem',
                fontWeight: 800,
                color: '#f8fafc',
                margin: 0,
                letterSpacing: '-0.03em',
                wordBreak: 'keep-all',
              }}
            >
              {isKo ? '리더보드' : 'Leaderboard'}
            </h1>

            {/* Segmented Pill Switcher */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px',
                borderRadius: '9999px',
                background: 'rgba(15, 23, 42, 0.84)',
                border: '1px solid rgba(148, 163, 184, 0.24)',
                boxShadow: '0 4px 16px rgba(2, 6, 23, 0.4)',
              }}
            >
              <button
                type="button"
                onClick={() => setActiveTab('learning')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 16px',
                  borderRadius: '9999px',
                  border: 'none',
                  background: activeTab === 'learning' ? 'linear-gradient(135deg, #0ea5e9, #2563eb)' : 'transparent',
                  color: activeTab === 'learning' ? '#ffffff' : '#94a3b8',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'background-color 0.16s ease, color 0.16s ease',
                }}
              >
                <BookOpen size={14} />
                <span>{isKo ? '학습 랭킹' : 'Learning'}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('speed')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 16px',
                  borderRadius: '9999px',
                  border: 'none',
                  background: activeTab === 'speed' ? 'linear-gradient(135deg, #0ea5e9, #2563eb)' : 'transparent',
                  color: activeTab === 'speed' ? '#ffffff' : '#94a3b8',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'background-color 0.16s ease, color 0.16s ease',
                }}
              >
                <Zap size={14} />
                <span>{isKo ? '코드타자 랭킹' : 'Code Typing'}</span>
              </button>
            </div>
          </div>

          {/* Right Controls: Language Filter Pills (Speed) + Refresh */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {activeTab === 'speed' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                {SPEED_FILTER_TABS.map((item) => {
                  const active = speedLangFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSpeedLangFilter(item.id)}
                      style={{
                        padding: '7px 14px',
                        borderRadius: '9999px',
                        border: active ? '1px solid #38bdf8' : '1px solid rgba(148, 163, 184, 0.24)',
                        background: active ? 'rgba(56, 189, 248, 0.2)' : 'rgba(15, 23, 42, 0.8)',
                        color: active ? '#ffffff' : '#cbd5e1',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease',
                      }}
                    >
                      {isKo ? item.labelKo : item.labelEn}
                    </button>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={() => void fetchLeaderboards(speedLangFilter, true)}
              disabled={isLoading || isRefreshing}
              title={isKo ? '새로고침' : 'Refresh'}
              aria-label={isKo ? '새로고침' : 'Refresh'}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '9999px',
                border: '1px solid rgba(148, 163, 184, 0.26)',
                background: 'rgba(15, 23, 42, 0.82)',
                color: '#cbd5e1',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: isLoading || isRefreshing ? 'default' : 'pointer',
                opacity: isLoading || isRefreshing ? 0.55 : 1,
              }}
            >
              <RefreshCw size={15} />
            </button>
          </div>
        </div>

        {/* 2-Column Comp B Dashboard Grid */}
        <div className="ranking-b-layout">
          {/* LEFT MAIN COLUMN: Top 3 Champions Row + Full Ranked Table */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
            {/* Top 3 Champions Graduated Podium (Desktop: 2 - 1 - 3, Mobile: 1 - 2 - 3) */}
            {!isLoading && displayList.length > 0 && (
              <div className="ranking-top3-grid">
                {topThree.map((entry, idx) => {
                  const medal = MEDAL_STYLES[idx];
                  if (!entry) {
                    return (
                      <div
                        key={`empty-top-${medal.rank}`}
                        className={medal.podiumClass}
                        style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}
                      >
                        <div className="ranking-podium-card-wrap" style={{ opacity: 0.62 }}>
                          <div
                            style={{
                              background: medal.monitorBg,
                              border: medal.monitorBorder,
                              borderRadius: '13px 13px 9px 9px',
                              boxShadow: `${medal.shadow}, inset 0 1px 0 rgba(255, 255, 255, 0.45)`,
                              padding: '5px 5px 0',
                              overflow: 'hidden',
                            }}
                          >
                            <div
                              style={{
                                background: 'rgba(5, 9, 20, 0.92)',
                                border: '1px solid rgba(2, 6, 23, 0.7)',
                                borderRadius: '7px',
                                padding: '14px 12px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: '170px',
                                color: '#94a3b8',
                                fontSize: '0.86rem',
                                fontWeight: 700,
                                boxShadow: 'inset 0 2px 10px rgba(0, 0, 0, 0.65)',
                              }}
                            >
                              #{medal.rank} {isKo ? '도전 대기 중' : 'Open Spot'}
                            </div>
                            <div
                              style={{
                                height: '22px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                              }}
                            >
                              <span
                                style={{
                                  width: '24px',
                                  height: '3px',
                                  borderRadius: '999px',
                                  background: medal.chinLogoBg,
                                }}
                              />
                              <span
                                style={{
                                  position: 'absolute',
                                  right: '9px',
                                  width: '5.5px',
                                  height: '5.5px',
                                  borderRadius: '999px',
                                  background: '#64748b',
                                  border: '1px solid rgba(15, 23, 42, 0.45)',
                                }}
                              />
                            </div>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                            }}
                          >
                            <div
                              style={{
                                width: '32px',
                                height: '14px',
                                background: medal.standNeckBg,
                                borderLeft: '1px solid rgba(15, 23, 42, 0.45)',
                                borderRight: '1px solid rgba(15, 23, 42, 0.45)',
                                boxShadow: 'inset 0 4px 6px rgba(0, 0, 0, 0.35)',
                              }}
                            />
                            <div
                              style={{
                                width: '88px',
                                height: '7px',
                                borderRadius: '4px 4px 1px 1px',
                                background: medal.standBaseBg,
                                border: '1px solid rgba(15, 23, 42, 0.45)',
                                borderTop: '1px solid rgba(255, 255, 255, 0.45)',
                                borderBottom: 'none',
                              }}
                            />
                          </div>
                        </div>
                        <div
                          className="ranking-podium-plinth"
                          style={{
                            position: 'relative',
                            zIndex: medal.plinthZ,
                            height: medal.plinthHeight,
                            background: medal.plinthBg,
                            border: `1.5px solid ${medal.plinthBorder}`,
                            borderTop: `4px solid ${medal.plinthTopLine}`,
                            borderRadius: medal.plinthRadius,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            color: medal.plinthText,
                            fontFamily: 'var(--font-mono)',
                            fontWeight: 900,
                            boxShadow: medal.plinthShadow,
                            opacity: 0.78,
                          }}
                        >
                          <span style={{ fontSize: medal.rank === 1 ? '1.45rem' : medal.rank === 2 ? '1.2rem' : '1.05rem', lineHeight: 1 }}>
                            {medal.rank}
                          </span>
                          <span style={{ fontSize: '0.72rem', letterSpacing: '0.1em' }}>
                            {isKo ? medal.tierLabelKo : medal.tierLabelEn}
                          </span>
                        </div>
                      </div>
                    );
                  }

                  const isMe = Boolean(user && entry.id === user.id);
                  const repBadge = getRepresentativeBadge(entry, isKo);
                  const speedEntry = entry as SpeedLeaderEntry;
                  const trackProg = getLearnerTrackProgress(entry, isKo);

                  return (
                    <div
                      key={`${entry.id}-${medal.rank}-${speedLangFilter}`}
                      className={medal.podiumClass}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        minWidth: 0,
                      }}
                    >
                      {/* Monitor Bezel + Recessed Display + Stand Resting Flush on the Podium */}
                      <div className="ranking-podium-card-wrap">
                        <div
                          style={{
                            background: medal.monitorBg,
                            border: medal.monitorBorder,
                            borderRadius: '13px 13px 9px 9px',
                            boxShadow: `${medal.shadow}, inset 0 1px 0 rgba(255, 255, 255, 0.45)`,
                            padding: '5px 5px 0',
                            overflow: 'hidden',
                            minWidth: 0,
                          }}
                        >
                          <div
                            style={{
                              background: isMe
                                ? 'linear-gradient(180deg, rgba(14, 116, 144, 0.36) 0%, #071824 100%)'
                                : 'linear-gradient(180deg, #0b1222 0%, #050914 100%)',
                              border: isMe ? '1.5px solid #38bdf8' : '1px solid rgba(2, 6, 23, 0.7)',
                              borderRadius: '7px',
                              height: '170px',
                              padding: '12px 14px 10px',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              gap: '8px',
                              boxShadow: 'inset 0 2px 10px rgba(0, 0, 0, 0.65)',
                              minWidth: 0,
                            }}
                          >
                            {/* Rank Pill Row */}
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                              <span
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '5px',
                                  padding: '3px 10px',
                                  borderRadius: '9999px',
                                  background: medal.bg,
                                  border: `1px solid ${medal.border}`,
                                  color: medal.text,
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '0.76rem',
                                  fontWeight: 800,
                                }}
                              >
                                {medal.rank === 1 && <Crown size={13} />}
                                <span>{isKo ? `${medal.rank}위` : `#${medal.rank}`}</span>
                              </span>

                              {isMe && (
                                <span
                                  style={{
                                    fontSize: '0.64rem',
                                    padding: '2px 7px',
                                    borderRadius: '9999px',
                                    background: '#0ea5e9',
                                    color: '#ffffff',
                                    fontWeight: 800,
                                    flexShrink: 0,
                                  }}
                                >
                                  YOU
                                </span>
                              )}
                            </div>

                            {/* Middle Row: Identical Avatar Size + Points & Stats */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                              <UserAvatar
                                avatarUrl={entry.avatar_url}
                                avatarPreset={entry.avatar_preset}
                                size={46}
                                borderColor={medal.border}
                                alt={entry.display_name}
                              />

                              <div style={{ minWidth: 0, flex: 1 }}>
                                <div
                                  style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontVariantNumeric: 'tabular-nums',
                                    fontSize: '1.38rem',
                                    fontWeight: 800,
                                    color: isMe ? '#38bdf8' : medal.scoreColor,
                                    letterSpacing: '-0.02em',
                                    lineHeight: 1.12,
                                  }}
                                >
                                  {activeTab === 'learning' ? (
                                    <>
                                      {entry.activity_score.toLocaleString()}{' '}
                                      <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#94a3b8' }}>
                                        PT
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      {speedEntry.display_cpm}{' '}
                                      <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#94a3b8' }}>
                                        CPM
                                      </span>
                                    </>
                                  )}
                                </div>

                                <div
                                  style={{
                                    marginTop: '4px',
                                    fontSize: '0.76rem',
                                    fontWeight: 600,
                                    color: '#94a3b8',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {activeTab === 'learning'
                                    ? `${trackProg.langName} · Lv. ${trackProg.clearedForTrack}/${trackProg.totalLevels} · ${entry.current_streak}${isKo ? '일' : 'd'}`
                                    : isKo
                                      ? `정확도 ${Number(speedEntry.display_accuracy || 0).toFixed(1)}% · ${speedEntry.display_language}`
                                      : `${Number(speedEntry.display_accuracy || 0).toFixed(1)}% · ${speedEntry.display_language}`}
                                </div>
                              </div>
                            </div>

                            {/* Bottom Row: Display Name (ID) + Achievement Badge */}
                            <div
                              style={{
                                borderTop: '1px solid rgba(148, 163, 184, 0.16)',
                                paddingTop: '9px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'flex-start',
                                gap: '4px',
                                minWidth: 0,
                              }}
                            >
                              <span
                                style={{
                                  fontSize: '0.96rem',
                                  fontWeight: 800,
                                  color: '#f8fafc',
                                  maxWidth: '100%',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                  lineHeight: 1.25,
                                }}
                              >
                                {entry.display_name}
                              </span>

                              <span
                                style={{
                                  display: 'inline-block',
                                  fontSize: '0.7rem',
                                  fontWeight: 700,
                                  padding: '2px 8px',
                                  borderRadius: '9999px',
                                  background: `${repBadge.color}14`,
                                  border: `1px solid ${repBadge.color}38`,
                                  color: repBadge.color,
                                  maxWidth: '100%',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {repBadge.label}
                              </span>
                            </div>
                          </div>
                          {/* Monitor Chin + Power LED */}
                          <div
                            style={{
                              height: '22px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              position: 'relative',
                            }}
                          >
                            <span
                              style={{
                                width: '24px',
                                height: '3px',
                                borderRadius: '999px',
                                background: medal.chinLogoBg,
                              }}
                            />
                            <span
                              style={{
                                position: 'absolute',
                                right: '9px',
                                width: '5.5px',
                                height: '5.5px',
                                borderRadius: '999px',
                                background: isMe ? '#38bdf8' : '#4ade80',
                                border: '1px solid rgba(15, 23, 42, 0.45)',
                                boxShadow: `0 0 6px ${isMe ? '#38bdf8' : '#4ade80'}`,
                              }}
                            />
                          </div>
                        </div>
                        {/* Monitor Stand Neck + Base Foot */}
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                          }}
                        >
                          <div
                            style={{
                              width: '32px',
                              height: '14px',
                              background: medal.standNeckBg,
                              borderLeft: '1px solid rgba(15, 23, 42, 0.45)',
                              borderRight: '1px solid rgba(15, 23, 42, 0.45)',
                              boxShadow: 'inset 0 4px 6px rgba(0, 0, 0, 0.35)',
                            }}
                          />
                          <div
                            style={{
                              width: '88px',
                              height: '7px',
                              borderRadius: '4px 4px 1px 1px',
                              background: medal.standBaseBg,
                              border: '1px solid rgba(15, 23, 42, 0.45)',
                              borderTop: '1px solid rgba(255, 255, 255, 0.45)',
                              borderBottom: 'none',
                            }}
                          />
                        </div>
                      </div>

                      {/* Unified Connected Gold / Silver / Bronze Stepped Podium Stage */}
                      <div
                        className="ranking-podium-plinth"
                        style={{
                          position: 'relative',
                          zIndex: medal.plinthZ,
                          height: medal.plinthHeight,
                          width: '100%',
                          background: medal.plinthBg,
                          border: `1.5px solid ${medal.plinthBorder}`,
                          borderTop: `4px solid ${medal.plinthTopLine}`,
                          borderRadius: medal.plinthRadius,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '7px',
                          color: medal.plinthText,
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 900,
                          boxShadow: medal.plinthShadow,
                        }}
                      >
                        <span style={{ fontSize: medal.rank === 1 ? '1.5rem' : medal.rank === 2 ? '1.25rem' : '1.08rem', lineHeight: 1 }}>
                          {medal.rank}
                        </span>
                        <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', opacity: 0.92 }}>
                          {isKo ? medal.tierLabelKo : medal.tierLabelEn}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Ranked Table Card (#4+ or Loading/Empty State) */}
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.84)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(148, 163, 184, 0.22)',
                borderRadius: '18px',
                overflowX: 'auto',
                boxShadow: '0 12px 32px rgba(2, 6, 23, 0.45)',
              }}
            >
              {activeTab === 'learning' ? (
                <div style={{ minWidth: '640px' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '54px minmax(155px, 1.25fr) minmax(112px, 0.9fr) minmax(130px, 1.05fr) 76px 86px',
                      padding: '13px 22px',
                      background: 'rgba(30, 41, 59, 0.65)',
                      borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      color: '#94a3b8',
                      letterSpacing: '0.02em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <div>{isKo ? '순위' : 'Rank'}</div>
                    <div>{isKo ? '학습자' : 'Learner'}</div>
                    <div style={{ paddingLeft: '8px' }}>{isKo ? '진행 언어' : 'Course'}</div>
                    <div style={{ paddingLeft: '10px' }}>{isKo ? '진도율' : 'Progress'}</div>
                    <div style={{ textAlign: 'right' }}>{isKo ? '연속 출석' : 'Streak'}</div>
                    <div style={{ textAlign: 'right' }}>{isKo ? '점수' : 'Points'}</div>
                  </div>

                  {isLoading ? (
                    <div style={{ padding: '44px 24px', textAlign: 'center', color: '#94a3b8', fontWeight: 600 }}>
                      {isKo ? '불러오는 중...' : 'Loading...'}
                    </div>
                  ) : dbError ? (
                    <div style={{ padding: '44px 24px', textAlign: 'center', color: '#f87171', fontWeight: 600 }}>
                      {dbError}
                    </div>
                  ) : learningLeaders.length === 0 ? (
                    <div style={{ padding: '48px 24px', textAlign: 'center', color: '#94a3b8', fontWeight: 600 }}>
                      {isKo ? '등록된 학습 기록이 없습니다.' : 'No learning records yet.'}
                    </div>
                  ) : restLeaders.length === 0 ? (
                    <div style={{ padding: '26px 24px', textAlign: 'center', color: '#94a3b8', fontSize: '0.86rem', fontWeight: 600 }}>
                      {isKo
                        ? `현재 상위 ${learningLeaders.length}명이 리더보드에 등록되어 있습니다.`
                        : `Showing all ${learningLeaders.length} ranked learners above.`}
                    </div>
                  ) : (
                    (restLeaders as UserProfile[]).map((entry, idx) => {
                      const rank = idx + 4;
                      const isMe = Boolean(user && entry.id === user.id);
                      const badge = getRepresentativeBadge(entry, isKo);
                      const trackProg = getLearnerTrackProgress(entry, isKo);
                      const langPill = getLangPillStyle(trackProg.langKey);

                      return (
                        <div
                          key={entry.id}
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '54px minmax(155px, 1.25fr) minmax(112px, 0.9fr) minmax(130px, 1.05fr) 76px 86px',
                            padding: '13px 22px',
                            borderBottom:
                              idx === restLeaders.length - 1 ? 'none' : '1px solid rgba(148, 163, 184, 0.14)',
                            alignItems: 'center',
                            fontSize: '0.88rem',
                            background: isMe ? 'rgba(56, 189, 248, 0.14)' : 'transparent',
                          }}
                        >
                          <div
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontVariantNumeric: 'tabular-nums',
                              fontWeight: 800,
                              color: isMe ? '#38bdf8' : '#94a3b8',
                            }}
                          >
                            #{rank}
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '11px', minWidth: 0 }}>
                            <UserAvatar
                              avatarUrl={entry.avatar_url}
                              avatarPreset={entry.avatar_preset}
                              size={34}
                              alt={entry.display_name}
                            />
                            <div style={{ minWidth: 0 }}>
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  fontWeight: 700,
                                  color: '#f8fafc',
                                }}
                              >
                                <span
                                  style={{
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {entry.display_name}
                                </span>
                                {isMe && (
                                  <span
                                    style={{
                                      fontSize: '0.64rem',
                                      padding: '1px 7px',
                                      borderRadius: '9999px',
                                      background: '#0ea5e9',
                                      color: '#ffffff',
                                      fontWeight: 800,
                                      flexShrink: 0,
                                    }}
                                  >
                                    YOU
                                  </span>
                                )}
                              </div>
                              <div
                                style={{
                                  fontSize: '0.73rem',
                                  color: badge.color,
                                  fontWeight: 700,
                                  marginTop: '1px',
                                }}
                              >
                                {badge.label}
                              </div>
                            </div>
                          </div>

                          <div style={{ paddingLeft: '8px', paddingRight: '6px', minWidth: 0 }}>
                            <span
                              style={{
                                display: 'inline-block',
                                maxWidth: '100%',
                                padding: '3px 9px',
                                borderRadius: '9999px',
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                background: langPill.bg,
                                border: `1px solid ${langPill.border}`,
                                color: langPill.color,
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                              }}
                            >
                              {trackProg.courseTitle}
                            </span>
                          </div>

                          <div style={{ paddingLeft: '10px', paddingRight: '10px', minWidth: 0 }}>
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '6px',
                                marginBottom: '5px',
                              }}
                            >
                              <span
                                style={{
                                  fontSize: '0.75rem',
                                  fontWeight: 700,
                                  color: '#e2e8f0',
                                  fontFamily: 'var(--font-mono)',
                                  fontVariantNumeric: 'tabular-nums',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                Lv. {trackProg.clearedForTrack}
                                <span style={{ color: '#64748b', fontWeight: 600 }}>
                                  /{trackProg.totalLevels}
                                </span>
                              </span>
                              <span
                                style={{
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  color: '#38bdf8',
                                  fontFamily: 'var(--font-mono)',
                                  fontVariantNumeric: 'tabular-nums',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {trackProg.pct}%
                              </span>
                            </div>
                            <div
                              style={{
                                height: '5px',
                                borderRadius: '9999px',
                                background: 'rgba(148, 163, 184, 0.2)',
                                overflow: 'hidden',
                              }}
                            >
                              <div
                                style={{
                                  width: `${Math.max(trackProg.clearedForTrack > 0 ? 4 : 0, trackProg.pct)}%`,
                                  height: '100%',
                                  borderRadius: '9999px',
                                  background: 'linear-gradient(90deg, #0ea5e9, #38bdf8)',
                                }}
                              />
                            </div>
                          </div>

                          <div
                            style={{
                              textAlign: 'right',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'flex-end',
                              gap: '4px',
                              color: entry.current_streak > 0 ? '#fb923c' : '#64748b',
                              fontWeight: 700,
                              fontFamily: 'var(--font-mono)',
                              fontVariantNumeric: 'tabular-nums',
                            }}
                          >
                            <Flame size={13} />
                            <span>
                              {entry.current_streak}
                              {isKo ? '일' : 'd'}
                            </span>
                          </div>

                          <div
                            style={{
                              textAlign: 'right',
                              fontWeight: 800,
                              color: '#f8fafc',
                              fontFamily: 'var(--font-mono)',
                              fontVariantNumeric: 'tabular-nums',
                            }}
                          >
                            {entry.activity_score.toLocaleString()}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              ) : (
                <div style={{ minWidth: '600px' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '56px minmax(165px, 1.45fr) 96px 84px minmax(110px, 1.15fr) 96px',
                      padding: '13px 22px',
                      background: 'rgba(30, 41, 59, 0.65)',
                      borderBottom: '1px solid rgba(148, 163, 184, 0.18)',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      color: '#94a3b8',
                      letterSpacing: '0.02em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <div>{isKo ? '순위' : 'Rank'}</div>
                    <div>{isKo ? '학습자' : 'Typist'}</div>
                    <div>{isKo ? '언어' : 'Lang'}</div>
                    <div style={{ textAlign: 'right' }}>{isKo ? '정확도' : 'Acc'}</div>
                    <div style={{ paddingLeft: '16px' }}>{isKo ? '속도 비교' : 'Speed'}</div>
                    <div style={{ textAlign: 'right' }}>{isKo ? '최고 타수' : 'CPM'}</div>
                  </div>

                  {isLoading ? (
                    <div style={{ padding: '44px 24px', textAlign: 'center', color: '#94a3b8', fontWeight: 600 }}>
                      {isKo ? '불러오는 중...' : 'Loading...'}
                    </div>
                  ) : dbError ? (
                    <div style={{ padding: '44px 24px', textAlign: 'center', color: '#f87171', fontWeight: 600 }}>
                      {dbError}
                    </div>
                  ) : speedLeaders.length === 0 ? (
                    <div style={{ padding: '48px 24px', textAlign: 'center', color: '#94a3b8', fontWeight: 600 }}>
                      {isKo ? '등록된 코드타자 기록이 없습니다.' : 'No code typing records yet.'}
                    </div>
                  ) : restLeaders.length === 0 ? (
                    <div style={{ padding: '26px 24px', textAlign: 'center', color: '#94a3b8', fontSize: '0.86rem', fontWeight: 600 }}>
                      {isKo
                        ? `현재 상위 ${speedLeaders.length}명이 리더보드에 등록되어 있습니다.`
                        : `Showing all ${speedLeaders.length} ranked typists above.`}
                    </div>
                  ) : (
                    (restLeaders as SpeedLeaderEntry[]).map((entry, idx) => {
                      const rank = idx + 4;
                      const isMe = Boolean(user && entry.id === user.id);
                      const badge = getRepresentativeBadge(entry, isKo);
                      const langPill = getLangPillStyle(entry.display_language);
                      const barPct = Math.max(
                        8,
                        Math.min(100, Math.round((entry.display_cpm / topScore) * 100))
                      );

                      return (
                        <div
                          key={`${entry.id}-${entry.display_language}`}
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '56px minmax(165px, 1.45fr) 96px 84px minmax(110px, 1.15fr) 96px',
                            padding: '13px 22px',
                            borderBottom:
                              idx === restLeaders.length - 1 ? 'none' : '1px solid rgba(148, 163, 184, 0.14)',
                            alignItems: 'center',
                            fontSize: '0.88rem',
                            background: isMe ? 'rgba(56, 189, 248, 0.14)' : 'transparent',
                          }}
                        >
                          <div
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontVariantNumeric: 'tabular-nums',
                              fontWeight: 800,
                              color: isMe ? '#38bdf8' : '#94a3b8',
                            }}
                          >
                            #{rank}
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '11px', minWidth: 0 }}>
                            <UserAvatar
                              avatarUrl={entry.avatar_url}
                              avatarPreset={entry.avatar_preset}
                              size={34}
                              alt={entry.display_name}
                            />
                            <div style={{ minWidth: 0 }}>
                              <div
                                style={{
                                  fontWeight: 700,
                                  color: '#f8fafc',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                }}
                              >
                                <span
                                  style={{
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {entry.display_name}
                                </span>
                                {isMe && (
                                  <span
                                    style={{
                                      fontSize: '0.64rem',
                                      padding: '1px 7px',
                                      borderRadius: '9999px',
                                      background: '#0ea5e9',
                                      color: '#ffffff',
                                      fontWeight: 800,
                                      flexShrink: 0,
                                    }}
                                  >
                                    YOU
                                  </span>
                                )}
                              </div>
                              <div style={{ fontSize: '0.73rem', color: badge.color, fontWeight: 700 }}>
                                {badge.label}
                              </div>
                            </div>
                          </div>

                          <div>
                            <span
                              style={{
                                display: 'inline-block',
                                padding: '3px 9px',
                                borderRadius: '9999px',
                                background: langPill.bg,
                                border: `1px solid ${langPill.border}`,
                                color: langPill.color,
                                fontSize: '0.74rem',
                                fontWeight: 700,
                              }}
                            >
                              {entry.display_language}
                            </span>
                          </div>

                          <div
                            style={{
                              textAlign: 'right',
                              fontWeight: 700,
                              color: '#34d399',
                              fontFamily: 'var(--font-mono)',
                              fontVariantNumeric: 'tabular-nums',
                            }}
                          >
                            {Number(entry.display_accuracy || 0).toFixed(1)}%
                          </div>

                          <div style={{ paddingLeft: '16px', paddingRight: '8px' }}>
                            <div
                              style={{
                                height: '6px',
                                borderRadius: '9999px',
                                background: 'rgba(148, 163, 184, 0.2)',
                                overflow: 'hidden',
                              }}
                            >
                              <div
                                style={{
                                  width: `${barPct}%`,
                                  height: '100%',
                                  borderRadius: '9999px',
                                  background: 'linear-gradient(90deg, #0ea5e9, #38bdf8)',
                                }}
                              />
                            </div>
                          </div>

                          <div
                            style={{
                              textAlign: 'right',
                              fontWeight: 800,
                              color: '#f8fafc',
                              fontFamily: 'var(--font-mono)',
                              fontVariantNumeric: 'tabular-nums',
                            }}
                          >
                            {entry.display_cpm}{' '}
                            <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>CPM</span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT STICKY RAIL: Slim My Standing Card + Next Rank Goal Card */}
          <aside className="ranking-sticky-rail">
            {/* Card 1: My Standing */}
            <div
              style={{
                background: 'linear-gradient(155deg, rgba(15, 23, 42, 0.92), rgba(14, 116, 144, 0.24))',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1.5px solid rgba(56, 189, 248, 0.36)',
                borderRadius: '18px',
                padding: '17px 15px',
                display: 'flex',
                flexDirection: 'column',
                gap: '13px',
                boxShadow: '0 14px 32px rgba(2, 6, 23, 0.5)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: '0.94rem', fontWeight: 800, color: '#f8fafc' }}>
                  {isKo ? '내 순위' : 'My Standing'}
                </span>
                <Trophy size={15} color="#38bdf8" />
              </div>

              {user && profile ? (
                <>
                  {/* Identity Row */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <UserAvatar
                      avatarUrl={profile.avatar_url}
                      avatarPreset={profile.avatar_preset}
                      size={44}
                      alt={profile.display_name}
                    />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                        <span
                          style={{
                            fontSize: '0.9rem',
                            fontWeight: 800,
                            color: '#f8fafc',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {profile.display_name}
                        </span>
                        <span
                          style={{
                            fontSize: '0.7rem',
                            fontWeight: 800,
                            fontFamily: 'var(--font-mono)',
                            padding: '1px 7px',
                            borderRadius: '9999px',
                            background: myRankIndex >= 0 ? '#0ea5e9' : 'rgba(148, 163, 184, 0.22)',
                            color: myRankIndex >= 0 ? '#ffffff' : '#cbd5e1',
                          }}
                        >
                          {myRankIndex >= 0 ? `#${myRankIndex + 1}` : isKo ? '순위 외' : 'Unranked'}
                        </span>
                      </div>

                      {(() => {
                        const myBadge = getRepresentativeBadge(profile, isKo);
                        return (
                          <Link
                            href="/profile#achievements-section"
                            title={
                              isKo
                                ? '클릭하여 대표 업적(뱃지) 변경'
                                : 'Click to change representative badge'
                            }
                            style={{
                              display: 'inline-block',
                              marginTop: '4px',
                              fontSize: '0.69rem',
                              fontWeight: 700,
                              padding: '2px 8px',
                              borderRadius: '9999px',
                              background: 'rgba(15, 23, 42, 0.85)',
                              border: '1px solid rgba(56, 189, 248, 0.35)',
                              color: myBadge.color,
                              textDecoration: 'none',
                              maxWidth: '100%',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {myBadge.label}
                          </Link>
                        );
                      })()}
                    </div>
                  </div>

                  {/* 2x2 Compact Cosmic Stat Grid */}
                  {activeTab === 'learning' ? (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '8px',
                      }}
                    >
                      {[
                        {
                          label: isKo ? '완료 레벨' : 'Levels',
                          value: String(profile.cleared_levels_count),
                        },
                        {
                          label: isKo ? '연속 출석' : 'Streak',
                          value: isKo ? `${profile.current_streak}일` : `${profile.current_streak}d`,
                        },
                        {
                          label: isKo ? '문제풀이' : 'Solved',
                          value: String(profile.solved_problems_count),
                        },
                        {
                          label: isKo ? '활동 점수' : 'Points',
                          value: profile.activity_score.toLocaleString(),
                        },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          style={{
                            background: 'rgba(15, 23, 42, 0.78)',
                            border: '1px solid rgba(148, 163, 184, 0.2)',
                            borderRadius: '12px',
                            padding: '9px 10px',
                          }}
                        >
                          <div style={{ fontSize: '0.69rem', fontWeight: 600, color: '#94a3b8' }}>
                            {stat.label}
                          </div>
                          <div
                            style={{
                              marginTop: '3px',
                              fontSize: '1.08rem',
                              fontWeight: 800,
                              color: '#f8fafc',
                              fontFamily: 'var(--font-mono)',
                              fontVariantNumeric: 'tabular-nums',
                            }}
                          >
                            {stat.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '8px',
                      }}
                    >
                      {[
                        {
                          label: isKo ? '최고 타수' : 'Best CPM',
                          value: mySpeedEntry
                            ? `${mySpeedEntry.display_cpm}`
                            : profile.best_typing_cpm > 0 && speedLangFilter === 'all'
                              ? `${profile.best_typing_cpm}`
                              : '-',
                        },
                        {
                          label: isKo ? '정확도' : 'Accuracy',
                          value: mySpeedEntry
                            ? `${Number(mySpeedEntry.display_accuracy || 0).toFixed(1)}%`
                            : profile.best_typing_cpm > 0 && speedLangFilter === 'all'
                              ? `${Number(profile.best_typing_accuracy || 0).toFixed(1)}%`
                              : '-',
                        },
                        {
                          label: isKo ? '언어' : 'Lang',
                          value: mySpeedEntry
                            ? mySpeedEntry.display_language
                            : formatSpeedLangLabel(
                              speedLangFilter === 'all'
                                ? profile.best_typing_language || profile.primary_language
                                : speedLangFilter
                            ),
                        },
                        {
                          label: isKo ? '현재 순위' : 'Rank',
                          value: myRankIndex >= 0 ? `#${myRankIndex + 1}` : '-',
                        },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          style={{
                            background: 'rgba(15, 23, 42, 0.78)',
                            border: '1px solid rgba(148, 163, 184, 0.2)',
                            borderRadius: '12px',
                            padding: '9px 10px',
                          }}
                        >
                          <div style={{ fontSize: '0.69rem', fontWeight: 600, color: '#94a3b8' }}>
                            {stat.label}
                          </div>
                          <div
                            style={{
                              marginTop: '3px',
                              fontSize: '1.02rem',
                              fontWeight: 800,
                              color: '#f8fafc',
                              fontFamily: 'var(--font-mono)',
                              fontVariantNumeric: 'tabular-nums',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {stat.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <Link
                    href={activeTab === 'learning' ? '/languages' : '/code-typing'}
                    className="ranking-cta-btn"
                  >
                    <span>
                      {activeTab === 'learning'
                        ? isKo
                          ? '학습 이어가기'
                          : 'Continue Learning'
                        : isKo
                          ? '코드타자 도전하기'
                          : 'Practice Code Typing'}
                    </span>
                    <ArrowRight size={14} />
                  </Link>
                </>
              ) : (
                <>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.82rem',
                      lineHeight: 1.55,
                      color: '#cbd5e1',
                      wordBreak: 'keep-all',
                    }}
                  >
                    {isKo
                      ? '로그인하면 나의 현재 순위와 점수, 다음 순위까지의 격차를 실시간으로 확인할 수 있습니다.'
                      : 'Sign in to track your live rank, points, and progress toward the next spot.'}
                  </p>
                  <Link href="/login?next=/ranking" className="ranking-cta-btn">
                    <span>{isKo ? '로그인하고 순위 보기' : 'Sign In to Track Rank'}</span>
                    <ArrowRight size={14} />
                  </Link>
                </>
              )}
            </div>

            {/* Card 2: Next Rank Goal */}
            {nextRankInfo && (
              <div
                style={{
                  background: 'rgba(15, 23, 42, 0.84)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(148, 163, 184, 0.22)',
                  borderRadius: '16px',
                  padding: '15px 16px',
                  boxShadow: '0 10px 24px rgba(2, 6, 23, 0.45)',
                }}
              >
                <div
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 800,
                    color: '#f8fafc',
                    marginBottom: '10px',
                  }}
                >
                  {isKo ? '다음 순위 목표' : 'Next Rank'}
                </div>

                <div
                  style={{
                    height: '6px',
                    borderRadius: '9999px',
                    background: 'rgba(148, 163, 184, 0.2)',
                    overflow: 'hidden',
                    marginBottom: '8px',
                  }}
                >
                  <div
                    style={{
                      width: `${nextRankInfo.pct}%`,
                      height: '100%',
                      borderRadius: '9999px',
                      background: 'linear-gradient(90deg, #0ea5e9, #38bdf8)',
                      transition: 'width 0.25s ease',
                    }}
                  />
                </div>

                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: '#cbd5e1',
                    fontFamily: 'var(--font-mono)',
                    wordBreak: 'keep-all',
                  }}
                >
                  {nextRankInfo.text}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function RankingPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '70vh', background: '#e2eff6' }} />}>
      <RankingPageContent />
    </Suspense>
  );
}
