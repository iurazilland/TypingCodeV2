'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Search,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import {
  fetchSolvedProblemsData,
  recordProblemSolve,
} from '@/lib/progressSync';
import {
  PROBLEMS_BANK,
  ProblemStudioContext,
  getProblemCategoryLabel,
  getProblemDifficultyLabel,
  getStarterSkeleton,
  type JudgeLanguage,
  type JudgeProblem,
} from '@/data/problemsBank';
import {
  fetchCodingProblemsFromDb,
  getCachedCodingProblemsSync,
} from '@/lib/contentDb';
import PracticePage from '@/app/practice/[language]/[level]/page';

type DifficultyFilter = 'all' | '입문' | '중급' | '심화';
type StatusFilter = 'all' | 'solved' | 'unsolved';

const PAGE_SIZE = 20;

function getDraftKey(problemId: number, lang: JudgeLanguage): string {
  return `problem_draft_v2_${problemId}_${lang}`;
}

function formatProblemCode(id: number): string {
  return `#${String(id >= 1000 ? id : 1000 + id)}`;
}

export default function ProblemsPage() {
  const { language } = useLanguage();
  const isKo = language === 'ko';

  // Directory filters & pagination state
  const [diffFilter, setDiffFilter] = useState<DifficultyFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Problem dataset (start empty for SSR/hydration parity; load localStorage cache immediately in useEffect, then refresh from Supabase)
  const [problemsList, setProblemsList] = useState<JudgeProblem[]>([]);

  // Active workspace problem (null = Directory List View, non-null = Fullscreen Coding Studio View)
  const [activeProblem, setActiveProblem] = useState<JudgeProblem | null>(null);
  const [selectedLang, setSelectedLang] = useState<JudgeLanguage>('python');

  const [solvedIds, setSolvedIds] = useState<Set<number>>(new Set());
  const [solutionsByProblem, setSolutionsByProblem] = useState<
    Record<number, Record<string, string>>
  >({});

  const resolveInitialCode = useCallback(
    (
      problemId: number,
      lang: JudgeLanguage,
      dbSolutions: Record<number, Record<string, string>>
    ): string => {
      if (typeof window !== 'undefined') {
        const draft = localStorage.getItem(getDraftKey(problemId, lang));
        if (draft && draft.trim() && !(lang === 'python' && draft.includes('import sys'))) {
          return draft;
        }
      }
      const savedAccepted = dbSolutions[problemId]?.[lang];
      if (savedAccepted && savedAccepted.trim()) {
        return savedAccepted;
      }
      return lang === 'python' ? '' : getStarterSkeleton(lang);
    },
    []
  );

  useEffect(() => {
    let mounted = true;
    const cached = getCachedCodingProblemsSync();
    if (cached.length > 0) {
      setProblemsList(cached);
    }
    Promise.all([
      fetchCodingProblemsFromDb(),
      fetchSolvedProblemsData(),
    ]).then(([dbProblems, { solvedIds: ids, solutionsByProblem: map }]) => {
      if (!mounted) return;
      const list = dbProblems.length > 0 ? dbProblems : PROBLEMS_BANK;
      setProblemsList(list);
      setActiveProblem((prev) => (prev ? list.find((p) => p.id === prev.id) || prev : prev));
      if (ids.length > 0) {
        setSolvedIds(new Set(ids));
      }
      setSolutionsByProblem(map);

      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const pid = Number(params.get('id'));
        const found = list.find((p) => p.id === pid);
        if (found) {
          setActiveProblem(found);
        }
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Support browser back/forward navigation between directory and problem studio
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      const pid = Number(params.get('id'));
      const found = problemsList.find((p) => p.id === pid) || null;
      setActiveProblem(found);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [problemsList]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const p of problemsList) {
      if (p.category) set.add(p.category);
    }
    return Array.from(set);
  }, [problemsList]);

  const filteredProblems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return problemsList.filter((p) => {
      if (diffFilter !== 'all' && p.difficulty !== diffFilter) return false;
      if (statusFilter === 'solved' && !solvedIds.has(p.id)) return false;
      if (statusFilter === 'unsolved' && solvedIds.has(p.id)) return false;
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (q) {
        const codeStr = formatProblemCode(p.id).toLowerCase();
        const idStr = String(p.id);
        const matchTitle =
          p.title.toLowerCase().includes(q) ||
          (p.title_en || '').toLowerCase().includes(q);
        const matchCat =
          p.category.toLowerCase().includes(q) ||
          getProblemCategoryLabel(p.category, true).toLowerCase().includes(q);
        const matchId = idStr === q || codeStr.includes(q);
        if (!matchTitle && !matchCat && !matchId) return false;
      }
      return true;
    });
  }, [problemsList, diffFilter, statusFilter, categoryFilter, searchQuery, solvedIds]);

  const totalPages = Math.max(1, Math.ceil(filteredProblems.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pagedProblems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProblems.slice(start, start + PAGE_SIZE);
  }, [filteredProblems, safePage]);

  const difficultyStats = useMemo(() => {
    const tiers: Array<{ id: '입문' | '중급' | '심화'; labelKo: string; labelEn: string; color: string }> = [
      { id: '입문', labelKo: 'Lv.1 입문', labelEn: 'Lv.1 Easy', color: '#34d399' },
      { id: '중급', labelKo: 'Lv.2 중급', labelEn: 'Lv.2 Medium', color: '#38bdf8' },
      { id: '심화', labelKo: 'Lv.3 심화', labelEn: 'Lv.3 Hard', color: '#c084fc' },
    ];
    return tiers.map((t) => {
      const total = problemsList.filter((p) => p.difficulty === t.id).length;
      const solved = problemsList.filter(
        (p) => p.difficulty === t.id && solvedIds.has(p.id)
      ).length;
      return { ...t, total, solved };
    });
  }, [problemsList, solvedIds]);

  const openProblemWorkspace = (p: JudgeProblem) => {
    setActiveProblem(p);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('id', String(p.id));
      window.history.pushState({}, '', url.toString());
    }
  };

  const closeProblemWorkspace = () => {
    setActiveProblem(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('id');
      window.history.pushState({}, '', url.toString());
    }
  };

  const handleDraftChange = useCallback(
    (problemId: number, code: string, lang: JudgeLanguage) => {
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(getDraftKey(problemId, lang), code);
        } catch {
          // Non-fatal
        }
      }
    },
    []
  );

  const handleProblemSolved = useCallback(
    (problemId: number, code: string, lang: JudgeLanguage) => {
      setSolvedIds((prev) => new Set(prev).add(problemId));
      setSolutionsByProblem((prev) => ({
        ...prev,
        [problemId]: {
          ...(prev[problemId] || {}),
          [lang]: code,
        },
      }));
      void recordProblemSolve(problemId, lang, code, 0);
    },
    []
  );

  // ============================================================================
  // STAGE 2: CODING STUDIO WORKSPACE (Unified with Coding Learning UI)
  // - Left: Terminal (Normal / Step-by-Step Debug + Speed + Sample IO) & Memory Visualizer
  // - Middle: Scratch-style Block Toolbox
  // - Right: Problem Prompt & [Block Mode | Typing Mode] Toggle Switch + Block Canvas / Dark IDE
  // ============================================================================
  if (activeProblem) {
    const navList = filteredProblems.length > 0 ? filteredProblems : problemsList;
    const currentIdx = Math.max(
      0,
      navList.findIndex((p) => p.id === activeProblem.id)
    );
    const prevProblem = currentIdx > 0 ? navList[currentIdx - 1] : null;
    const nextProblem =
      currentIdx >= 0 && currentIdx < navList.length - 1
        ? navList[currentIdx + 1]
        : null;

    return (
      <ProblemStudioContext.Provider
        value={{
          problem: activeProblem,
          isSolved: solvedIds.has(activeProblem.id),
          selectedLanguage: selectedLang,
          onLanguageChange: setSelectedLang,
          initialCode: resolveInitialCode(activeProblem.id, selectedLang, solutionsByProblem),
          currentIndex: currentIdx,
          totalCount: navList.length,
          hasPrev: Boolean(prevProblem),
          hasNext: Boolean(nextProblem),
          onBackToList: closeProblemWorkspace,
          onPrevProblem: () => prevProblem && openProblemWorkspace(prevProblem),
          onNextProblem: () => nextProblem && openProblemWorkspace(nextProblem),
          onSolved: handleProblemSolved,
          onDraftChange: handleDraftChange,
        }}
      >
        <PracticePage
          key={`problem-studio-${activeProblem.id}-${selectedLang}`}
          params={{ language: 'python_basic', level: '113' }}
        />
      </ProblemStudioContext.Provider>
    );
  }

  // ============================================================================
  // STAGE 1: PROBLEM DIRECTORY LIST VIEW
  // ============================================================================
  return (
    <div
      style={{
        maxWidth: '1320px',
        margin: '0 auto',
        padding: '28px 36px 80px',
        color: '#f8fafc',
      }}
    >
      {/* Top Header & Progress Dashboard */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '20px',
        }}
      >
        <div>
          <h1
            style={{
              fontSize: '1.7rem',
              fontWeight: 800,
              color: '#f8fafc',
              margin: '0 0 4px',
              letterSpacing: '-0.02em',
            }}
          >
            {isKo ? '코딩 문제풀이' : 'Coding Problems'}
          </h1>
          <p style={{ margin: 0, fontSize: '0.88rem', color: '#94a3b8', fontWeight: 600 }}>
            {isKo
              ? '문제를 선택하면 블록 조립 또는 타이핑 코딩 모드, 한 줄 디버깅, 메모리 시각화가 지원되는 풀이 스튜디오로 전환됩니다.'
              : 'Select a problem to enter the coding studio with Block/Typing mode toggle, step debugger, and memory visualizer.'}
          </p>
        </div>

        {/* Solved Summary Badges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {difficultyStats.map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => {
                setDiffFilter((prev) => (prev === tier.id ? 'all' : tier.id));
                setCurrentPage(1);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 13px',
                borderRadius: '12px',
                border:
                  diffFilter === tier.id
                    ? `2px solid ${tier.color}`
                    : '1.5px solid rgba(148, 163, 184, 0.26)',
                background: diffFilter === tier.id ? `${tier.color}12` : 'rgba(15, 23, 42, 0.88)',
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: tier.color,
                }}
              >
                {isKo ? tier.labelKo : tier.labelEn}
              </span>
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: '#f8fafc',
                  fontFamily: 'var(--font-mono), monospace',
                }}
              >
                {tier.solved}/{tier.total}
              </span>
            </button>
          ))}

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '8px 15px',
              borderRadius: '12px',
              background: 'rgba(16, 185, 129, 0.14)',
              border: '1.5px solid rgba(5, 150, 105, 0.35)',
              color: '#34d399',
              fontSize: '0.84rem',
              fontWeight: 800,
            }}
          >
            <Sparkles size={15} />
            <span>
              {isKo
                ? `총 ${solvedIds.size}문제 해결 · +${solvedIds.size * 100} PT`
                : `${solvedIds.size} Solved · +${solvedIds.size * 100} PT`}
            </span>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar Card */}
      <div
        style={{
          background: 'rgba(15, 23, 42, 0.88)',
          border: '1.5px solid rgba(148, 163, 184, 0.26)',
          borderRadius: '18px',
          padding: '16px 20px',
          marginBottom: '18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          boxShadow: '0 4px 16px -4px rgba(15, 23, 42, 0.05)',
        }}
      >
        {/* Row 1: Difficulty Tabs + Status Tabs + Search Input */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {/* Difficulty Segment */}
            <div
              style={{
                display: 'inline-flex',
                gap: '4px',
                padding: '4px',
                borderRadius: '11px',
                background: 'rgba(30, 41, 59, 0.72)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
              }}
            >
              {(
                [
                  { id: 'all', label: isKo ? '전체 난이도' : 'All Tiers' },
                  { id: '입문', label: isKo ? 'Lv.1 입문' : 'Lv.1 Easy' },
                  { id: '중급', label: isKo ? 'Lv.2 중급' : 'Lv.2 Medium' },
                  { id: '심화', label: isKo ? 'Lv.3 심화' : 'Lv.3 Hard' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setDiffFilter(tab.id);
                    setCurrentPage(1);
                  }}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    background:
                      diffFilter === tab.id ? '#0891b2' : 'transparent',
                    color: diffFilter === tab.id ? '#ffffff' : '#94a3b8',
                    fontSize: '0.81rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Solve Status Segment */}
            <div
              style={{
                display: 'inline-flex',
                gap: '4px',
                padding: '4px',
                borderRadius: '11px',
                background: 'rgba(30, 41, 59, 0.72)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
              }}
            >
              {(
                [
                  { id: 'all', label: isKo ? '전체 상태' : 'All Status' },
                  { id: 'unsolved', label: isKo ? '미해결' : 'Unsolved' },
                  { id: 'solved', label: isKo ? '해결 완료' : 'Solved' },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setStatusFilter(st.id);
                    setCurrentPage(1);
                  }}
                  style={{
                    padding: '6px 11px',
                    borderRadius: '8px',
                    border: 'none',
                    background:
                      statusFilter === st.id
                        ? 'rgba(8, 145, 178, 0.14)'
                        : 'transparent',
                    color: statusFilter === st.id ? '#38bdf8' : '#94a3b8',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search Box */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '7px 13px',
              borderRadius: '11px',
              background: 'rgba(30, 41, 59, 0.72)',
              border: '1.5px solid rgba(148, 163, 184, 0.26)',
              minWidth: '250px',
            }}
          >
            <Search size={15} color="#64748b" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={
                isKo
                  ? '문제 번호(#1001) 또는 제목 검색...'
                  : 'Search by number or title...'
              }
              style={{
                border: 'none',
                outline: 'none',
                background: 'transparent',
                color: '#f8fafc',
                fontSize: '0.84rem',
                fontWeight: 600,
                width: '100%',
              }}
            />
          </div>
        </div>

        {/* Row 2: Category Tag Filter Pills */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            flexWrap: 'wrap',
            paddingTop: '8px',
            borderTop: '1px solid rgba(148, 163, 184, 0.14)',
          }}
        >
          <span
            style={{
              fontSize: '0.76rem',
              fontWeight: 800,
              color: '#94a3b8',
              marginRight: '4px',
            }}
          >
            {isKo ? '유형 분류:' : 'Category:'}
          </span>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('all');
              setCurrentPage(1);
            }}
            style={{
              padding: '4px 10px',
              borderRadius: '999px',
              border:
                categoryFilter === 'all'
                  ? '1.5px solid #0891b2'
                  : '1px solid rgba(148, 163, 184, 0.26)',
              background:
                categoryFilter === 'all'
                  ? 'rgba(8, 145, 178, 0.12)'
                  : 'rgba(15, 23, 42, 0.88)',
              color: categoryFilter === 'all' ? '#38bdf8' : '#94a3b8',
              fontSize: '0.76rem',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {isKo ? '전체' : 'All'}
          </button>
          {categories.map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategoryFilter(active ? 'all' : cat);
                  setCurrentPage(1);
                }}
                style={{
                  padding: '4px 10px',
                  borderRadius: '999px',
                  border: active
                    ? '1.5px solid #0891b2'
                    : '1px solid rgba(148, 163, 184, 0.26)',
                  background: active
                    ? 'rgba(8, 145, 178, 0.12)'
                    : 'rgba(15, 23, 42, 0.88)',
                  color: active ? '#38bdf8' : '#94a3b8',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {getProblemCategoryLabel(cat, !isKo)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Problem Directory Table */}
      <div
        style={{
          background: 'rgba(15, 23, 42, 0.88)',
          border: '1.5px solid rgba(148, 163, 184, 0.26)',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 4px 20px -2px rgba(15, 23, 42, 0.06)',
        }}
      >
        {/* Table Header */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '90px 100px 1fr 130px 120px 130px',
            alignItems: 'center',
            padding: '13px 22px',
            background: 'rgba(30, 41, 59, 0.72)',
            borderBottom: '1.5px solid rgba(148, 163, 184, 0.2)',
            fontSize: '0.78rem',
            fontWeight: 800,
            color: '#94a3b8',
          }}
        >
          <div>{isKo ? '상태' : 'Status'}</div>
          <div>{isKo ? '번호' : 'No.'}</div>
          <div>{isKo ? '문제 제목' : 'Title'}</div>
          <div>{isKo ? '유형 분류' : 'Category'}</div>
          <div>{isKo ? '난이도' : 'Difficulty'}</div>
          <div style={{ textAlign: 'right' }}>{isKo ? '풀이' : 'Action'}</div>
        </div>

        {/* Table Body */}
        {pagedProblems.length === 0 ? (
          <div
            style={{
              padding: '48px 20px',
              textAlign: 'center',
              color: '#94a3b8',
              fontSize: '0.92rem',
              fontWeight: 700,
            }}
          >
            {isKo
              ? '선택한 필터 조건에 해당하는 문제가 없습니다.'
              : 'No problems match the selected filters.'}
          </div>
        ) : (
          pagedProblems.map((p, idx) => {
            const isSolved = solvedIds.has(p.id);
            return (
              <div
                key={p.id}
                onClick={() => openProblemWorkspace(p)}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '90px 100px 1fr 130px 120px 130px',
                  alignItems: 'center',
                  padding: '15px 22px',
                  borderBottom:
                    idx < pagedProblems.length - 1
                      ? '1px solid rgba(148, 163, 184, 0.2)'
                      : 'none',
                  background: isSolved ? 'rgba(16, 185, 129, 0.08)' : 'rgba(15, 23, 42, 0.88)',
                  cursor: 'pointer',
                  transition: 'background-color 0.12s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(56, 189, 248, 0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = isSolved
                    ? 'rgba(16, 185, 129, 0.08)'
                    : 'rgba(15, 23, 42, 0.88)';
                }}
              >
                {/* Col 1: Status */}
                <div>
                  {isSolved ? (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        color: '#34d399',
                        background: '#d1fae5',
                        padding: '3px 9px',
                        borderRadius: '999px',
                      }}
                    >
                      <CheckCircle2 size={13} />
                      <span>{isKo ? '해결' : 'Solved'}</span>
                    </span>
                  ) : (
                    <span
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        color: '#94a3b8',
                        paddingLeft: '6px',
                      }}
                    >
                      {isKo ? '미해결' : 'Unsolved'}
                    </span>
                  )}
                </div>

                {/* Col 2: Problem Number */}
                <div
                  style={{
                    fontFamily: 'var(--font-mono), monospace',
                    fontSize: '0.86rem',
                    fontWeight: 800,
                    color: '#38bdf8',
                  }}
                >
                  {formatProblemCode(p.id)}
                </div>

                {/* Col 3: Title */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    minWidth: 0,
                    paddingRight: '12px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.95rem',
                      fontWeight: 800,
                      color: '#f8fafc',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {isKo ? p.title : p.title_en || p.title}
                  </span>
                </div>

                {/* Col 4: Category */}
                <div>
                  <span
                    style={{
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '8px',
                      background: 'rgba(30, 41, 59, 0.82)',
                      color: '#94a3b8',
                    }}
                  >
                    {getProblemCategoryLabel(p.category, !isKo)}
                  </span>
                </div>

                {/* Col 5: Difficulty */}
                <div>
                  <span
                    style={{
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: '8px',
                      background: `${p.diffColor}16`,
                      color: p.diffColor,
                      border: `1px solid ${p.diffColor}40`,
                    }}
                  >
                    {getProblemDifficultyLabel(p.difficulty, !isKo)}
                  </span>
                </div>

                {/* Col 6: Action */}
                <div style={{ textAlign: 'right' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '6px 12px',
                      borderRadius: '9px',
                      border: isSolved
                        ? '1px solid rgba(148, 163, 184, 0.26)'
                        : '1.5px solid #0891b2',
                      background: isSolved
                        ? 'rgba(15, 23, 42, 0.88)'
                        : 'rgba(8, 145, 178, 0.08)',
                      color: isSolved ? '#94a3b8' : '#38bdf8',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                    }}
                  >
                    <span>
                      {isSolved
                        ? isKo
                          ? '다시 풀기'
                          : 'Review'
                        : isKo
                        ? '문제 풀기'
                        : 'Solve'}
                    </span>
                    <ChevronRight size={14} />
                  </span>
                </div>
              </div>
            );
          })
        )}

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '14px 20px',
              background: 'rgba(30, 41, 59, 0.72)',
              borderTop: '1px solid rgba(148, 163, 184, 0.2)',
            }}
          >
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              style={{
                padding: '6px 11px',
                borderRadius: '8px',
                border: '1px solid rgba(148, 163, 184, 0.26)',
                background: 'rgba(15, 23, 42, 0.88)',
                color: safePage <= 1 ? '#94a3b8' : '#f8fafc',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: safePage <= 1 ? 'not-allowed' : 'pointer',
              }}
            >
              {isKo ? '이전' : 'Prev'}
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => setCurrentPage(pageNum)}
                style={{
                  minWidth: '32px',
                  padding: '6px 10px',
                  borderRadius: '8px',
                  border:
                    pageNum === safePage
                      ? '1.5px solid #0891b2'
                      : '1px solid rgba(148, 163, 184, 0.26)',
                  background: pageNum === safePage ? '#0891b2' : 'rgba(15, 23, 42, 0.88)',
                  color: pageNum === safePage ? '#ffffff' : '#94a3b8',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                {pageNum}
              </button>
            ))}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              style={{
                padding: '6px 11px',
                borderRadius: '8px',
                border: '1px solid rgba(148, 163, 184, 0.26)',
                background: 'rgba(15, 23, 42, 0.88)',
                color: safePage >= totalPages ? '#94a3b8' : '#f8fafc',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: safePage >= totalPages ? 'not-allowed' : 'pointer',
              }}
            >
              {isKo ? '다음' : 'Next'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
